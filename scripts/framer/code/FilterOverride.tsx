import React, { useEffect, useRef, useState } from "react"
import type { ComponentType } from "react"

// Slimmed-down companion to the native CMS filters on /products.
// Responsibilities: DOM-level A–Z / Z–A sorting driven by the `?sort=`
// page variable, and the custom Load More pagination UX.
// All faceting is handled natively by the collection list.

const FONT_FAMILY = "Graphik Trial, Inter, sans-serif"
const BORDER_RADIUS = "50px"
const ITEMS_PER_PAGE = 16

const LOAD_MORE_BUTTON_STYLES = {
    borderRadius: BORDER_RADIUS,
    padding: "18px 40px",
    border: "2px solid #102C47",
    background: "transparent",
    color: "#102C47",
    fontFamily: FONT_FAMILY,
    fontSize: "16px",
    minWidth: "200px",
    whiteSpace: "nowrap" as const,
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
}

const HIDDEN_CLASS = "hidden-by-pagination"

// Mirrors the translations already used by the "Load More" /
// "Load More V1" components (localization groups uOUtUlW7Q / FSqM_q168).
const LOAD_MORE_LABELS = {
    en: "Load More",
    de: "Mehr laden",
    fr: "Afficher plus",
    it: "Mostra altri",
}

const getLocale = () => {
    if (typeof window === "undefined") return "en"
    const seg = window.location.pathname.split("/")[1]
    return seg === "de" || seg === "fr" || seg === "it" ? seg : "en"
}

const getSortParam = () => {
    if (typeof window === "undefined") return null
    const v = new URLSearchParams(window.location.search)
        .get("sort")
        ?.replace(/^"|"$/g, "")
    return v === "az" || v === "za" ? v : null
}

const getCardTitle = (card: Element): string => {
    const p = card.querySelector("p")
    return (p?.textContent || "").trim().toLowerCase()
}

const readQuery = () =>
    typeof window === "undefined" ? "" : window.location.search

export function SortCMS(Component: ComponentType): ComponentType {
    return function SortableList(props: any) {
        const [itemsToShow, setItemsToShow] = useState(ITEMS_PER_PAGE)
        const [total, setTotal] = useState(0)
        const [label, setLabel] = useState(LOAD_MORE_LABELS.en)
        const itemsToShowRef = useRef(ITEMS_PER_PAGE)
        const lastQueryRef = useRef<string | null>(null)
        itemsToShowRef.current = itemsToShow

        useEffect(() => {
            setLabel(LOAD_MORE_LABELS[getLocale()])
        }, [])

        useEffect(() => {
            const root = document.querySelector(`.${props.className}`)
            if (!root) return

            const apply = () => {
                const cards = Array.from(
                    root.querySelectorAll("[aria-label='cmsitem']")
                ) as HTMLElement[]
                setTotal(cards.length)
                if (!cards.length) return

                // Filter param changed → collapse back to first page.
                const q = readQuery()
                if (lastQueryRef.current !== q) {
                    lastQueryRef.current = q
                    if (itemsToShowRef.current !== ITEMS_PER_PAGE) {
                        itemsToShowRef.current = ITEMS_PER_PAGE
                        setItemsToShow(ITEMS_PER_PAGE)
                    }
                }

                // Sort via CSS `order` — never reparent nodes. Moving DOM
                // nodes during React hydration can detach the list subtree
                // and freeze the native CMS filters in their SSR state.
                const sort = getSortParam()
                const limit = itemsToShowRef.current
                if (sort) {
                    const dir = sort === "az" ? 1 : -1
                    const sorted = [...cards].sort(
                        (a, b) =>
                            dir *
                            getCardTitle(a).localeCompare(getCardTitle(b))
                    )
                    sorted.forEach((c, i) => {
                        c.style.order = String(i)
                        c.classList.toggle(HIDDEN_CLASS, i >= limit)
                    })
                } else {
                    cards.forEach((c, i) => {
                        if (c.style.order) c.style.order = ""
                        c.classList.toggle(HIDDEN_CLASS, i >= limit)
                    })
                }
            }

            const observer = new MutationObserver(() => {
                apply()
            })
            observer.observe(root, { childList: true, subtree: true })
            apply()

            // `?sort=` changes don't mutate the list DOM — poll cheaply.
            const poll = window.setInterval(() => {
                if (readQuery() !== lastQueryRef.current) apply()
            }, 300)

            return () => {
                observer.disconnect()
                window.clearInterval(poll)
            }
        }, [])

        useEffect(() => {
            // Re-apply pagination after Load More without waiting for a mutation.
            const root = document.querySelector(`.${props.className}`)
            if (!root) return
            const cards = Array.from(
                root.querySelectorAll("[aria-label='cmsitem']")
            ) as HTMLElement[]
            const sort = getSortParam()
            const ordered = sort
                ? [...cards].sort(
                      (a, b) =>
                          (sort === "az" ? 1 : -1) *
                          getCardTitle(a).localeCompare(getCardTitle(b))
                  )
                : cards
            ordered.forEach((c, i) =>
                c.classList.toggle(HIDDEN_CLASS, i >= itemsToShow)
            )
        }, [itemsToShow])

        return (
            <>
                <Component {...props} />
                {total > itemsToShow && (
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            marginTop: "20px",
                            width: "100%",
                        }}
                    >
                        <button
                            type="button"
                            onClick={() =>
                                setItemsToShow((v) => v + ITEMS_PER_PAGE)
                            }
                            style={LOAD_MORE_BUTTON_STYLES}
                            className="load-more-button"
                        >
                            {label}
                        </button>
                    </div>
                )}
                <style>{`
                    .${props.className} .${HIDDEN_CLASS} { display: none !important; }
                    .load-more-button:hover {
                        background-color: #102C47 !important;
                        color: #FFFFFF !important;
                    }
                `}</style>
            </>
        )
    }
}
