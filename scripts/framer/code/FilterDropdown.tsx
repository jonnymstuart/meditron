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
const PANEL_BG = "#ffffff"
const OPEN_TEXT = "#102C47"
const RADIUS = 16
// The tab is padded by PAD_Y/PAD_X and pulled back by the same negative
// margin, so opening it never moves the label or the row around it.
const PAD_Y = 8
const PAD_X = 12

/**
 * Filter Dropdown
 *
 * Trigger + scrollable options panel. Drop Filter option
 * instances into the Options slot. When open, the trigger turns
 * into a white tab and the panel hangs flush below it, so the two
 * read as one shape (Jonny, 10 Dec: "connected, not a bubble").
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
                    position: "relative",
                    zIndex: open ? 101 : "auto",
                    padding: `${PAD_Y}px ${PAD_X}px`,
                    margin: `-${PAD_Y}px -${PAD_X}px`,
                    background: open ? PANEL_BG : "transparent",
                    borderRadius: `${RADIUS}px ${RADIUS}px 0 0`,
                    transition: "background 150ms ease, color 150ms ease",
                    color: open ? OPEN_TEXT : textColor,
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
                {open && (
                    // concave fillet where the tab meets the panel's top edge
                    <span
                        aria-hidden="true"
                        style={{
                            position: "absolute",
                            bottom: 0,
                            [flipRight ? "left" : "right"]: -RADIUS,
                            width: RADIUS,
                            height: RADIUS,
                            pointerEvents: "none",
                            background: `radial-gradient(circle at ${
                                flipRight ? "0% 0%" : "100% 0%"
                            }, transparent ${RADIUS - 0.5}px, ${PANEL_BG} ${RADIUS}px)`,
                        }}
                    />
                )}
                <svg
                    width={8}
                    height={4}
                    viewBox="0 0 8 4"
                    fill="none"
                    aria-hidden="true"
                    style={{
                        transform: open ? "none" : "rotate(180deg)",
                        flexShrink: 0,
                        transition: "transform 150ms ease",
                        marginTop: 2,
                    }}
                >
                    <path
                        d={CHEVRON_PATH}
                        stroke={open ? OPEN_TEXT : textColor}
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
                        top: `calc(100% + ${PAD_Y}px)`,
                        left: flipRight ? "auto" : -PAD_X,
                        right: flipRight ? -PAD_X : "auto",
                        zIndex: 100,
                        width: panelWidth,
                        maxHeight,
                        overflowY: "auto",
                        overflowX: "hidden",
                        background: PANEL_BG,
                        borderRadius: flipRight
                            ? `${RADIUS}px 0 ${RADIUS}px ${RADIUS}px`
                            : `0 ${RADIUS}px ${RADIUS}px ${RADIUS}px`,
                        boxShadow: "0px 10px 20px 0px rgba(0,0,0,0.05)",
                        padding: "8px",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "stretch",
                        animation: "fdFadeIn 120ms ease",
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
                    from { opacity: 0; }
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
