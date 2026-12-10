import {
    Children,
    useCallback,
    useEffect,
    useRef,
    useState,
    type CSSProperties,
    type ReactNode,
} from "react"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

interface FilterDropdownProps {
    label: string
    children: ReactNode
    font: CSSProperties
    textColor: string
    panelWidth: number
    maxHeight: number
    style?: CSSProperties
}

const CHEVRON_PATH = "M 8 4 L 4 0 L 0 4"

/**
 * Filter Dropdown
 *
 * Trigger + scrollable options popover. Drop Filter option
 * instances into the Options slot.
 *
 * @framerIntrinsicWidth 80
 * @framerIntrinsicHeight 24
 *
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function FilterDropdown(props: FilterDropdownProps) {
    const {
        label = "Filter",
        children,
        font,
        textColor = "#102C47",
        panelWidth = 280,
        maxHeight = 350,
        style,
    } = props

    const isCanvas = RenderTarget.current() === RenderTarget.canvas
    const [open, setOpen] = useState(false)
    const [flipRight, setFlipRight] = useState(false)
    const rootRef = useRef<HTMLDivElement>(null)
    const panelRef = useRef<HTMLDivElement>(null)

    const close = useCallback(() => setOpen(false), [])
    const toggle = useCallback(() => setOpen((v) => !v), [])

    useEffect(() => {
        if (!open || typeof window === "undefined") return
        const onPointerDown = (e: PointerEvent) => {
            if (
                rootRef.current &&
                !rootRef.current.contains(e.target as Node)
            ) {
                setOpen(false)
            }
        }
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false)
        }
        document.addEventListener("pointerdown", onPointerDown, true)
        document.addEventListener("keydown", onKeyDown)
        return () => {
            document.removeEventListener("pointerdown", onPointerDown, true)
            document.removeEventListener("keydown", onKeyDown)
        }
    }, [open])

    useEffect(() => {
        if (!open || typeof window === "undefined") return
        const panel = panelRef.current
        if (!panel) return
        setFlipRight(false)
        const rect = panel.getBoundingClientRect()
        if (rect.right > window.innerWidth - 8) {
            setFlipRight(true)
        }
    }, [open])

    const onTriggerKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault()
            toggle()
        } else if (e.key === "Escape") {
            close()
        }
    }

    const items = Children.toArray(children)

    return (
        <div
            ref={rootRef}
            style={{
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                minWidth: "max-content",
                ...style,
            }}
        >
            <div
                role="button"
                tabIndex={0}
                aria-expanded={open}
                aria-haspopup="listbox"
                onClick={isCanvas ? undefined : toggle}
                onKeyDown={isCanvas ? undefined : onTriggerKeyDown}
                style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    cursor: "pointer",
                    color: textColor,
                    fontWeight: 600,
                    fontSize: 14,
                    lineHeight: "1.4em",
                    letterSpacing: 0,
                    userSelect: "none",
                    outline: "none",
                    ...(font || {}),
                    // site font wins over the font control's default family
                    fontFamily: '"Graphik Trial", sans-serif',
                }}
            >
                <span style={{ whiteSpace: "nowrap" }}>{label}</span>
                <svg
                    width={8}
                    height={4}
                    viewBox="0 0 8 4"
                    fill="none"
                    aria-hidden="true"
                    style={{
                        transform: "rotate(180deg)",
                        flexShrink: 0,
                        transition: "transform 150ms ease",
                        marginTop: 2,
                    }}
                >
                    <path
                        d={CHEVRON_PATH}
                        stroke={textColor}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        fill="transparent"
                    />
                </svg>
            </div>
            {open && (
                <div
                    ref={panelRef}
                    role="listbox"
                    className="fd-panel"
                    style={{
                        position: "absolute",
                        top: "calc(100% + 8px)",
                        left: flipRight ? "auto" : 0,
                        right: flipRight ? 0 : "auto",
                        zIndex: 100,
                        width: panelWidth,
                        maxHeight,
                        overflowY: "auto",
                        overflowX: "hidden",
                        background: "#ffffff",
                        borderRadius: 16,
                        boxShadow: "0px 10px 20px 0px rgba(0,0,0,0.05)",
                        padding: "8px",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "stretch",
                        animation: "fdFadeIn 150ms ease",
                    }}
                >
                    {items.map((child, i) => (
                        <div
                            key={i}
                            style={{
                                width: "100%",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "stretch",
                            }}
                        >
                            {child}
                        </div>
                    ))}
                </div>
            )}
            <style>{`
                @keyframes fdFadeIn {
                    from { opacity: 0; transform: translateY(-4px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @media (prefers-reduced-motion: reduce) {
                    .fd-panel { animation: none !important; }
                }
            `}</style>
        </div>
    )
}

addPropertyControls(FilterDropdown, {
    label: {
        type: ControlType.String,
        title: "Label",
        defaultValue: "Filter",
    },
    children: {
        type: ControlType.Slot,
        title: "Options",
    },
    font: {
        type: ControlType.Font,
        title: "Font",
        controls: "extended",
        defaultFontType: "sans-serif",
        defaultValue: {
            fontSize: "14px",
            variant: "Semibold",
            letterSpacing: "0px",
            lineHeight: "1.4em",
            textAlign: "left",
        },
    },
    textColor: {
        type: ControlType.Color,
        title: "Text Color",
        defaultValue: "#102C47",
    },
    panelWidth: {
        type: ControlType.Number,
        title: "Panel Width",
        defaultValue: 280,
        min: 120,
        max: 600,
        unit: "px",
    },
    maxHeight: {
        type: ControlType.Number,
        title: "Max Height",
        defaultValue: 350,
        min: 80,
        max: 800,
        unit: "px",
    },
})
