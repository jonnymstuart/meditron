import {
    forwardRef,
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
    type ComponentType,
    type CSSProperties,
} from "react"
import { addPropertyControls, ControlType, RenderTarget, useLocaleInfo } from "framer"
import { createPortal } from "react-dom"

const FONT_FAMILY =
    '"Graphik Trial Regular", "Graphik Trial", sans-serif'
const FONT_FAMILY_MEDIUM =
    '"Graphik Trial Medium", "Graphik Trial Regular", "Graphik Trial", sans-serif'
const FONT_FAMILY_SEMIBOLD =
    '"Graphik Trial Semibold", "Graphik Trial Medium", "Graphik Trial", sans-serif'
const DISPLAY_FONT_FAMILY =
    '"Denim INK WD-TRIAL Medium", "Denim INK WD-TRIAL Regular", "Denim INK WD-TRIAL", sans-serif'
const NAVY = "#102C47"

// ---------------------------------------------------------------------------
// Criteria snapshot — generated from the Products CMS collection (ultrasound).
// Regenerate when criteria fields change; see .gen-configurator-data notes.
// ---------------------------------------------------------------------------

interface ProductEntry {
    slug: string
    name: string
    brand: string
    sol: string
    specs: string[]
    exams: string[]
    freq: string | null // daily | weekly | occasionally
    mob: string | null // handheld | portable | cart | fixed
    ptype: "system" | "probe" | null // matrix Product Type; only complete systems are recommendable
    price: string | null // provisional Issue #27 price band key
    rank: number // manual Recommendation Rank; lower wins after Budget fit
}

const PRODUCTS: ProductEntry[] = [
    {
        slug: "samsung-hera-z20",
        name: "SAMSUNG HERA Z20",
        brand: "Samsung",
        sol: "ultrasound",
        specs: ["obstetrics-gynecology"],
        exams: [],
        freq: null,
        mob: "cart",
        ptype: "system",
        price: "b60-80",
        rank: 1,
    },
    {
        slug: "samsung-r20",
        name: "SAMSUNG R20",
        brand: "Samsung",
        sol: "ultrasound",
        specs: ["msk-orthopedics"],
        exams: [],
        freq: null,
        mob: "cart",
        ptype: "system",
        price: "gt80",
        rank: 2,
    },
    {
        slug: "samsung-v8",
        name: "SAMSUNG V8",
        brand: "Samsung",
        sol: "ultrasound",
        specs: ["msk-orthopedics", "obstetrics-gynecology"],
        exams: [],
        freq: null,
        mob: "cart",
        ptype: "system",
        price: "b40-60",
        rank: 3,
    },
    {
        slug: "samsung-v7",
        name: "SAMSUNG V7",
        brand: "Samsung",
        sol: "ultrasound",
        specs: ["msk-orthopedics", "general-imaging", "obstetrics-gynecology"],
        exams: [],
        freq: null,
        mob: "cart",
        ptype: "system",
        price: "b40-60",
        rank: 4,
    },
    {
        slug: "esaote-mylab-panther-vet",
        name: "Esaote MyLab™ Panther VET",
        brand: "Esaote VET",
        sol: "ultrasound",
        specs: ["veterinary"],
        exams: [],
        freq: null,
        mob: "cart",
        ptype: "system",
        price: "b40-60",
        rank: 5,
    },
    {
        slug: "samsung-v6",
        name: "SAMSUNG V6",
        brand: "Samsung",
        sol: "ultrasound",
        specs: ["general-imaging"],
        exams: [],
        freq: null,
        mob: "cart",
        ptype: "system",
        price: "b25-40",
        rank: 6,
    },
    {
        slug: "esaote-mylab-falcon-vet",
        name: "Esaote MyLab™ Falcon VET",
        brand: "Esaote VET",
        sol: "ultrasound",
        specs: ["veterinary"],
        exams: [],
        freq: null,
        mob: "cart",
        ptype: "system",
        price: "b25-40",
        rank: 7,
    },
    {
        slug: "samsung-v5",
        name: "SAMSUNG V5",
        brand: "Samsung",
        sol: "ultrasound",
        specs: ["general-imaging"],
        exams: [],
        freq: null,
        mob: "cart",
        ptype: "system",
        price: "b25-40",
        rank: 8,
    },
    {
        slug: "esaote-mylab-wolf-vet",
        name: "Esaote MyLab™ WOLF VET",
        brand: "Esaote VET",
        sol: "ultrasound",
        specs: ["veterinary"],
        exams: [],
        freq: null,
        mob: "cart",
        ptype: "system",
        price: "b10-25",
        rank: 9,
    },
    {
        slug: "samsung-v4",
        name: "SAMSUNG V4",
        brand: "Samsung",
        sol: "ultrasound",
        specs: ["general-imaging"],
        exams: [],
        freq: null,
        mob: "cart",
        ptype: "system",
        price: "b10-25",
        rank: 10,
    },
    {
        slug: "esaote-mylab-fox-vet",
        name: "Esaote MyLab™ FOX VET",
        brand: "Esaote VET",
        sol: "ultrasound",
        specs: ["veterinary"],
        exams: [],
        freq: null,
        mob: "portable",
        ptype: "system",
        price: "b10-25",
        rank: 11,
    },
    {
        slug: "esaote-mylab-heron-vet",
        name: "Esaote MyLab™ Heron VET",
        brand: "Esaote VET",
        sol: "ultrasound",
        specs: ["veterinary"],
        exams: [],
        freq: null,
        mob: "portable",
        ptype: "system",
        price: "b10-25",
        rank: 12,
    },
    {
        slug: "c3-hd3",
        name: "Clarius C3 HD3",
        brand: "Clarius",
        sol: "ultrasound",
        specs: ["general-imaging"],
        exams: [],
        freq: null,
        mob: "handheld",
        ptype: "system",
        price: "lt10",
        rank: 13,
    },
    {
        slug: "clarius-l15-hd3",
        name: "Clarius L15 HD3",
        brand: "Clarius",
        sol: "ultrasound",
        specs: ["msk-orthopedics"],
        exams: [],
        freq: null,
        mob: "handheld",
        ptype: "system",
        price: "lt10",
        rank: 14,
    },
    {
        slug: "esaote-mylab-x1-go-vet",
        name: "Esaote MyLab™ X1 Go VET",
        brand: "Esaote VET",
        sol: "ultrasound",
        specs: ["veterinary"],
        exams: [],
        freq: null,
        mob: "portable",
        ptype: "system",
        price: "lt10",
        rank: 15,
    },
    {
        slug: "clarius-pal-hd3",
        name: "Clarius PAL HD3",
        brand: "Clarius",
        sol: "ultrasound",
        specs: ["general-imaging"],
        exams: [],
        freq: null,
        mob: "handheld",
        ptype: "system",
        price: "lt10",
        rank: 16,
    },
    {
        slug: "esaote-q7-vet",
        name: "Esaote Q7 VET",
        brand: "Esaote VET",
        sol: "ultrasound",
        specs: ["veterinary"],
        exams: [],
        freq: null,
        mob: "portable",
        ptype: "system",
        price: "lt10",
        rank: 17,
    },
    {
        slug: "clarius-pa-hd3",
        name: "Clarius PA HD3",
        brand: "Clarius",
        sol: "ultrasound",
        specs: ["general-imaging"],
        exams: [],
        freq: null,
        mob: "handheld",
        ptype: "system",
        price: "lt10",
        rank: 18,
    },
    {
        slug: "clarius-ec7-hd3",
        name: "Clarius EC7 HD3",
        brand: "Clarius",
        sol: "ultrasound",
        specs: ["obstetrics-gynecology"],
        exams: [],
        freq: null,
        mob: "handheld",
        ptype: "system",
        price: "lt10",
        rank: 19,
    },
    {
        slug: "clarius-l7-hd3",
        name: "Clarius L7 HD3",
        brand: "Clarius",
        sol: "ultrasound",
        specs: ["msk-orthopedics"],
        exams: [],
        freq: null,
        mob: "handheld",
        ptype: "system",
        price: "lt10",
        rank: 20,
    },
    {
        slug: "clarius-l20-hd3",
        name: "Clarius L20 HD3",
        brand: "Clarius",
        sol: "ultrasound",
        specs: ["msk-orthopedics"],
        exams: [],
        freq: null,
        mob: "handheld",
        ptype: "system",
        price: "lt10",
        rank: 21,
    },
    {
        slug: "clarius-c7vet-hd3",
        name: "Clarius C7Vet HD3",
        brand: "Clarius",
        sol: "ultrasound",
        specs: ["veterinary"],
        exams: [],
        freq: null,
        mob: "handheld",
        ptype: "system",
        price: "lt10",
        rank: 22,
    },
]

const PRODUCT_BY_SLUG: Record<string, ProductEntry> = {}
for (const p of PRODUCTS) PRODUCT_BY_SLUG[p.slug] = p

const SPECIALITY_TITLES: Record<string, string> = {
    "general-imaging": "General Imaging",
    "msk-orthopedics": "MSK / Orthopedics",
    "obstetrics-gynecology": "Obstetrics / Gynecology",
    veterinary: "Veterinary",
    "quality-assurance": "Quality Assurance",
}

// A product counts as veterinary when it carries the veterinary speciality or
// any veterinary exam type.
const isVet = (p: ProductEntry) =>
    p.specs.includes("veterinary") || p.exams.some((e) => e.startsWith("vet-"))

const BUDGET_OPTIONS = ["lt10", "b10-25", "b25-40", "b40-60", "b60-80", "gt80"]
// Lower bounds are inclusive and upper bounds exclusive; gt80 is open-ended.
// These bands steer ranking only and are never rendered as product pricing.
const BUDGET_BANDS = [
    { id: "lt10", min: 0, max: 10000 },
    { id: "b10-25", min: 10000, max: 25000 },
    { id: "b25-40", min: 25000, max: 40000 },
    { id: "b40-60", min: 40000, max: 60000 },
    { id: "b60-80", min: 60000, max: 80000 },
    { id: "gt80", min: 80000, max: null },
]
const HUMAN_SPECIALITY_OPTIONS = ["general-imaging", "msk-orthopedics", "obstetrics-gynecology"]
const ELIGIBLE_SYSTEM_MOBILITY = ["handheld", "portable", "cart"]
const PRODUCT_BASES: Record<string, string> = {
    en: "/products",
    de: "/de/produkte",
    fr: "/fr/produits",
    it: "/it/prodotti",
}
const keySlug = (s: string) => s.replace(/-/g, "_")

const SOLUTION_SLUGS = new Set(PRODUCTS.map((p) => p.sol))
// Framer localizes String control props per page locale, so on non-English
// routes a preset like "ultrasound" can arrive translated ("Ultraschall").
// Map known translations back to the real solution id.
const SOLUTION_ALIASES: Record<string, string> = {
    ultraschall: "ultrasound",
    ultrasons: "ultrasound",
    echographie: "ultrasound",
    échographie: "ultrasound",
    ecografia: "ultrasound",
    ecografie: "ultrasound",
    ultrasuoni: "ultrasound",
}
const resolveSolution = (
    raw: string | null | undefined,
    unknownAsAll: boolean,
): string => {
    const s = (raw || "").trim().toLowerCase()
    if (!s) return ""
    if (SOLUTION_SLUGS.has(s)) return s
    return SOLUTION_ALIASES[s] || (unknownAsAll ? "" : s)
}

// ---------------------------------------------------------------------------
// Strings — English first; de/fr/it keys added in the localization pass.
// ---------------------------------------------------------------------------

const STR: Record<string, Record<string, string>> = {
    en: {
        step_domain: "Medicine type",
        step_spec: "Specialty",
        step_budget: "Budget",
        step_results: "Your matches",
        step_contact: "Contact details",
        choose: "Choose one option to continue.",
        next: "Next",
        skipped: "Skipped",
        more: "Show {n} more",
        progress: "Configuration progress",
        cta: "Send requirements to our specialist",
        stepOf: "Step {n} of {t}",
        qDomain:
            "Are you looking for an ultrasound system for human or veterinary medicine?",
        qDomainSub: "So we only show systems that fit your practice.",
        domain_human: "Human medicine",
        domain_human_hint: "Hospitals & practices",
        domain_vet: "Veterinary medicine",
        domain_vet_hint: "Clinics & field work",
        qSpec: "In which specialty will you be using the ultrasound system?",
        qSpecSub: "We only recommend devices that fit your field.",
        qBudget: "What budget have you planned for the purchase?",
        qBudgetSub:
            "A rough range is enough — it helps our specialist prepare.",
        budget_lt10: "Under CHF 10'000",
        budget_lt10_hint: "Entry-level systems",
        budget_b10_25: "CHF 10'000–25'000",
        budget_b10_25_hint: "Portable and entry systems",
        budget_b25_40: "CHF 25'000–40'000",
        budget_b25_40_hint: "Mid-range systems",
        budget_b40_60: "CHF 40'000–60'000",
        budget_b40_60_hint: "Advanced cart systems",
        budget_b60_80: "CHF 60'000–80'000",
        budget_b60_80_hint: "Premium systems",
        budget_gt80: "Over CHF 80'000",
        budget_gt80_hint: "Flagship systems",
        skip: "Not sure — skip",
        back: "Back",
        continue: "Continue",
        resultsTitle: "Your top matches",
        resultsSub: "Ranked by how well they fit your answers.",
        restart: "Start over",
        viewProduct: "View product",
        device: "device",
        devices: "devices",
        noMatchesTitle: "No exact matches",
        noMatchesBody:
            "We couldn't find a device for this combination — our specialist can still help.",
        wizardTitle: "Find your ultrasound system",
        wizardSub:
            "Answer a few questions and we'll point you to the right device.",
        enquiryIntro: "I'm looking for an ultrasound system.",
        enquiryDomain: "Area",
        enquirySpec: "Speciality",
        enquiryBudget: "Budget",
        enquiryMatches: "Products I'm interested in",
        enquiryTail: "My message",
    },
    de: {
        step_domain: "Medizinbereich",
        step_spec: "Fachrichtung",
        step_budget: "Budget",
        step_results: "Ihre Empfehlungen",
        step_contact: "Kontaktdaten",
        choose: "Wählen Sie eine Option, um fortzufahren.",
        next: "Weiter",
        skipped: "Übersprungen",
        more: "{n} weitere anzeigen",
        progress: "Konfigurationsfortschritt",
        stepOf: "Schritt {n} von {t}",
        qDomain:
            "Für welchen Bereich suchen Sie ein Ultraschallgerät – Human- oder Veterinärmedizin?",
        qDomainSub: "Damit wir nur passende Geräte zeigen.",
        domain_human: "Humanmedizin",
        domain_human_hint: "Spitäler & Praxen",
        domain_vet: "Veterinärmedizin",
        domain_vet_hint: "Praxen & Ausseneinsätze",
        qSpec: "In welcher Fachrichtung werden Sie das Ultraschallgerät einsetzen?",
        qSpecSub: "Wir empfehlen nur Geräte, die zu Ihrem Fachbereich passen.",
        qBudget: "Welches Budget haben Sie für die Anschaffung vorgesehen?",
        qBudgetSub:
            "Eine grobe Angabe genügt — so kann sich unser Spezialist vorbereiten.",
        budget_lt10: "Unter CHF 10'000",
        budget_lt10_hint: "Einstiegssysteme",
        budget_b10_25: "CHF 10'000–25'000",
        budget_b10_25_hint: "Mobile- und Einstiegssysteme",
        budget_b25_40: "CHF 25'000–40'000",
        budget_b25_40_hint: "Mittelklassesysteme",
        budget_b40_60: "CHF 40'000–60'000",
        budget_b40_60_hint: "Leistungsstarke Wagensysteme",
        budget_b60_80: "CHF 60'000–80'000",
        budget_b60_80_hint: "Premiumsysteme",
        budget_gt80: "Über CHF 80'000",
        budget_gt80_hint: "Flaggschiffsysteme",
        skip: "Nicht sicher — überspringen",
        back: "Zurück",
        continue: "Weiter",
        resultsTitle: "Ihre Top-Empfehlungen",
        resultsSub: "Sortiert danach, wie gut sie zu Ihren Angaben passen.",
        cta: "Meine Anforderungen an unseren Spezialisten senden",
        restart: "Neu starten",
        viewProduct: "Produkt ansehen",
        device: "Gerät",
        devices: "Geräte",
        noMatchesTitle: "Keine exakten Treffer",
        noMatchesBody:
            "Für diese Kombination konnten wir kein Gerät finden — unser Spezialist hilft Ihnen trotzdem weiter.",
        wizardTitle: "Finden Sie Ihr Ultraschallsystem",
        wizardSub:
            "Beantworten Sie ein paar Fragen und wir zeigen Ihnen das passende Gerät.",
        enquiryIntro: "Ich suche ein Ultraschallsystem.",
        enquiryDomain: "Bereich",
        enquirySpec: "Fachrichtung",
        enquiryBudget: "Budget",
        enquiryMatches: "Produkte, für die ich mich interessiere",
        enquiryTail: "Meine Nachricht",
    },
    fr: {
        step_domain: "Type de médecine",
        step_spec: "Spécialité",
        step_budget: "Budget",
        step_results: "Vos résultats",
        step_contact: "Coordonnées",
        choose: "Choisissez une option pour continuer.",
        next: "Suivant",
        skipped: "Passé",
        more: "Afficher {n} de plus",
        progress: "Progression de la configuration",
        stepOf: "Étape {n} sur {t}",
        qDomain:
            "Recherchez-vous un échographe pour la médecine humaine ou vétérinaire ?",
        qDomainSub: "Pour ne vous montrer que les appareils adaptés.",
        domain_human: "Médecine humaine",
        domain_human_hint: "Hôpitaux & cabinets",
        domain_vet: "Médecine vétérinaire",
        domain_vet_hint: "Cabinets & terrain",
        qSpec: "Dans quelle spécialité utiliserez-vous l'échographe ?",
        qSpecSub:
            "Nous ne recommandons que des appareils adaptés à votre domaine.",
        qBudget: "Quel budget avez-vous prévu pour cet achat ?",
        qBudgetSub:
            "Une fourchette approximative suffit — elle aide notre spécialiste à préparer.",
        budget_lt10: "Moins de CHF 10'000",
        budget_lt10_hint: "Systèmes d'entrée de gamme",
        budget_b10_25: "CHF 10'000–25'000",
        budget_b10_25_hint: "Systèmes portables et d'entrée de gamme",
        budget_b25_40: "CHF 25'000–40'000",
        budget_b25_40_hint: "Systèmes de milieu de gamme",
        budget_b40_60: "CHF 40'000–60'000",
        budget_b40_60_hint: "Systèmes sur chariot avancés",
        budget_b60_80: "CHF 60'000–80'000",
        budget_b60_80_hint: "Systèmes premium",
        budget_gt80: "Plus de CHF 80'000",
        budget_gt80_hint: "Systèmes phares",
        skip: "Pas sûr — passer",
        back: "Retour",
        continue: "Continuer",
        resultsTitle: "Vos meilleures correspondances",
        resultsSub: "Classées selon leur adéquation avec vos réponses.",
        cta: "Envoyer mes besoins à notre spécialiste",
        restart: "Recommencer",
        viewProduct: "Voir le produit",
        device: "appareil",
        devices: "appareils",
        noMatchesTitle: "Aucune correspondance exacte",
        noMatchesBody:
            "Nous n'avons pas trouvé d'appareil pour cette combinaison — notre spécialiste peut tout de même vous aider.",
        wizardTitle: "Trouvez votre système d'échographie",
        wizardSub:
            "Répondez à quelques questions et nous vous orienterons vers le bon appareil.",
        enquiryIntro: "Je recherche un échographe.",
        enquiryDomain: "Domaine",
        enquirySpec: "Spécialité",
        enquiryBudget: "Budget",
        enquiryMatches: "Produits qui m'intéressent",
        enquiryTail: "Mon message",
    },
    it: {
        step_domain: "Tipo di medicina",
        step_spec: "Specialità",
        step_budget: "Budget",
        step_results: "I suoi risultati",
        step_contact: "Dati di contatto",
        choose: "Scelga un’opzione per continuare.",
        next: "Avanti",
        skipped: "Saltato",
        more: "Mostra altri {n}",
        progress: "Avanzamento della configurazione",
        stepOf: "Passo {n} di {t}",
        qDomain:
            "Cerca un sistema a ultrasuoni per medicina umana o veterinaria?",
        qDomainSub: "Così possiamo mostrarle solo i dispositivi adatti.",
        domain_human: "Medicina umana",
        domain_human_hint: "Ospedali e studi",
        domain_vet: "Medicina veterinaria",
        domain_vet_hint: "Studi e lavoro sul campo",
        qSpec: "In quale specialità utilizzerà il sistema a ultrasuoni?",
        qSpecSub: "Consigliamo solo dispositivi adatti al suo ambito.",
        qBudget: "Quale budget ha previsto per l'acquisto?",
        qBudgetSub:
            "Basta una stima approssimativa — aiuta il nostro specialista a prepararsi.",
        budget_lt10: "Meno di CHF 10'000",
        budget_lt10_hint: "Sistemi entry-level",
        budget_b10_25: "CHF 10'000–25'000",
        budget_b10_25_hint: "Sistemi portatili ed entry-level",
        budget_b25_40: "CHF 25'000–40'000",
        budget_b25_40_hint: "Sistemi di fascia media",
        budget_b40_60: "CHF 40'000–60'000",
        budget_b40_60_hint: "Sistemi avanzati su carrello",
        budget_b60_80: "CHF 60'000–80'000",
        budget_b60_80_hint: "Sistemi premium",
        budget_gt80: "Oltre CHF 80'000",
        budget_gt80_hint: "Sistemi di punta",
        skip: "Non sicuro — salta",
        back: "Indietro",
        continue: "Continua",
        resultsTitle: "Le sue migliori corrispondenze",
        resultsSub: "Ordinate in base a quanto si adattano alle sue risposte.",
        cta: "Invia i miei requisiti al nostro specialista",
        restart: "Ricomincia",
        viewProduct: "Vedi il prodotto",
        device: "dispositivo",
        devices: "dispositivi",
        noMatchesTitle: "Nessuna corrispondenza esatta",
        noMatchesBody:
            "Non abbiamo trovato un dispositivo per questa combinazione — il nostro specialista può comunque aiutarla.",
        wizardTitle: "Trovi il suo sistema a ultrasuoni",
        wizardSub:
            "Risponda ad alcune domande e le indicheremo il dispositivo giusto.",
        enquiryIntro: "Sto cercando un sistema a ultrasuoni.",
        enquiryDomain: "Ambito",
        enquirySpec: "Specialità",
        enquiryBudget: "Budget",
        enquiryMatches: "Prodotti di mio interesse",
        enquiryTail: "Il mio messaggio",
    },
}

// Locale comes from Framer's useLocaleInfo (set at the top of each render), so the server-rendered HTML that
// Google reads is already in the page language. 12 Dec 2026: before, SSR was always English on /de/, /fr/, /it/.
let mountedOnce = false
let currentLocale = "en"
const getLocale = () => currentLocale

const EN = STR.en
const tr = (key: string, vars?: Record<string, string | number>) => {
    const dict = { ...EN, ...(STR[getLocale()] || {}) }
    let s = dict[key] || EN[key] || key
    if (vars)
        for (const k of Object.keys(vars))
            s = s.split("{" + k + "}").join(String(vars[k]))
    return s
}

// Speciality/exam titles — EN maps above are canonical; these overlays only
// carry the translated entries (missing keys fall back to English).
const SPEC_TITLES_L10N: Record<string, Record<string, string>> = {
    de: {
        "general-imaging": "Allgemeine Bildgebung",
        "msk-orthopedics": "MSK / Orthopädie",
        "obstetrics-gynecology": "Geburtshilfe / Gynäkologie",
        veterinary: "Veterinärmedizin",
        "quality-assurance": "Qualitätssicherung",
    },
    fr: {
        "general-imaging": "Imagerie générale",
        "msk-orthopedics": "MSK / Orthopédie",
        "obstetrics-gynecology": "Obstétrique / Gynécologie",
        veterinary: "Vétérinaire",
        "quality-assurance": "Assurance qualité",
    },
    it: {
        "general-imaging": "Imaging generale",
        "msk-orthopedics": "MSK / Ortopedia",
        "obstetrics-gynecology": "Ostetricia / Ginecologia",
        veterinary: "Veterinaria",
        "quality-assurance": "Assicurazione qualità",
    },
}

const specTitle = (s: string) =>
    (SPEC_TITLES_L10N[getLocale()] || {})[s] || SPECIALITY_TITLES[s] || s

// ---------------------------------------------------------------------------
// Matching
// ---------------------------------------------------------------------------

interface Answers {
    domain: string | null // "human" | "vet"
    spec: string | null
    budget: string | null
}

// Domain and speciality stay hard gates. Budget steers ordering only:
// exact band matches first, then increasing band distance. The manual
// Recommendation Rank is the final tie-breaker; Budget never excludes a product.
const BAND_ORDER = BUDGET_BANDS.map((band) => band.id)

function matchProducts(pool: ProductEntry[], a: Answers): ProductEntry[] {
    const bi = BAND_ORDER.indexOf(a.budget || "")
    const distance = (p: ProductEntry) => {
        if (bi < 0 || !p.price) return 999
        const pi = BAND_ORDER.indexOf(p.price)
        return pi < 0 ? 999 : Math.abs(pi - bi)
    }
    return pool
        .filter(
            (p) =>
                p.ptype === "system" &&
                p.mob !== null &&
                ELIGIBLE_SYSTEM_MOBILITY.includes(p.mob) &&
                (!a.spec || p.specs.includes(a.spec)),
        )
        .sort((x, y) => {
            if (bi >= 0) {
                const budgetOrder = distance(x) - distance(y)
                if (budgetOrder !== 0) return budgetOrder
            }
            return x.rank - y.rank || x.name.localeCompare(y.name)
        })
}

interface ProductPresentation {
    image: string
    description: string
    descriptions: Record<string, string>
}
// Generated from the same CMS snapshot as PRODUCTS, including localized card copy.
const PRODUCT_PRESENTATION: Record<string, ProductPresentation> = {
    "pro-us-uniform": {
        image: "https://framerusercontent.com/images/SQf0YrnPETpawFSUC0zPttntk.png",
        description:
            "The homogenous, tissue-mimicking phantom for use in routine technical quality assurance (TQA). The PVA based material mimics the sound velocity and acoustic attenuation of the human tissue, is nontoxic, durable and easy to handle and maintain. Comparable and reproducible results can be achieved from a single image, making this a perfect daily QA tool.",
        descriptions: {
            de: "Das homogene, gewebeähnliche Phantom für die routinemäßige technische Qualitätssicherung (TQA). Das PVA-basierte Material bildet die Schallgeschwindigkeit und akustische Dämpfung von menschlichem Gewebe nach, ist ungiftig, langlebig sowie einfach zu handhaben und zu pflegen. Aus einem einzigen Bild lassen sich vergleichbare und reproduzierbare Ergebnisse erzielen, was es zu einem perfekten Werkzeug für die tägliche Qualitätssicherung macht.",
            fr: "Fantôme homogène simulant les tissus biologiques, conçu pour l'assurance qualité technique (AQT) de routine. Le matériau à base de PVA simule la vitesse de propagation du son et l'atténuation acoustique des tissus humains ; il est non toxique, durable, facile à manipuler et à entretenir. L'obtention de résultats comparables et reproductibles à partir d'une seule image en fait un outil idéal pour l'assurance qualité quotidienne.",
            it: "Il fantoccio omogeneo tessuto-equivalente per l'uso nella garanzia di qualità tecnica (TQA) di routine. Il materiale a base di PVA simula la velocità del suono e l'attenuazione acustica del tessuto umano, è atossico, durevole e facile da maneggiare e mantenere. È possibile ottenere risultati comparabili e riproducibili da una singola immagine, rendendolo uno strumento perfetto per il controllo di qualità quotidiano.",
        },
    },
    "pro-us-mtf": {
        image: "https://framerusercontent.com/images/Iw7GbLdreAj7o2zeXcS8lmYC4.png",
        description:
            "The tissue-mimicking phantom for use in routine technical quality assurance (TQA). The PVA based material mimics the sound velocity and acoustic attenuation of the human tissue, is nontoxic, durable and easy to handle and maintain. Comparable and reproducible results can be achieved from a single image, making this a perfect daily QA tool. To determine the spatial resolution of phantom images, a modulation transfer function (MTF) is calculated by the Diagnomatic software using radial MTF algorithm. In addition radial MTF test object the phantom also contains structures for geometry assessment.",
        descriptions: {
            de: "Das gewebeähnliche Phantom für die Anwendung in der routinemäßigen technischen Qualitätssicherung (TQA). Das Material auf PVA-Basis simuliert die Schallgeschwindigkeit und akustische Dämpfung von menschlichem Gewebe, ist ungiftig, langlebig sowie einfach zu handhaben und zu pflegen. Vergleichbare und reproduzierbare Ergebnisse können mit nur einem einzigen Bild erzielt werden, was dieses Phantom zu einem perfekten Werkzeug für die tägliche Qualitätssicherung macht. Zur Bestimmung der räumlichen Auflösung von Phantombildern wird von der Diagnomatic-Software mithilfe eines radialen MTF-Algorithmus eine Modulationsübertragungsfunktion (MTF) berechnet. Neben dem Testobjekt für die radiale MTF enthält das Phantom auch Strukturen zur Beurteilung der Geometrie.",
            fr: "Fantôme d'équivalent-tissu destiné au contrôle de qualité technique (CQT) de routine. Ce matériau à base de PVA simule la vitesse de propagation du son et l'atténuation acoustique des tissus humains, tout en étant non toxique, durable et simple à manipuler et à entretenir. L'obtention de résultats comparables et reproductibles à partir d'une seule image en fait un outil idéal pour le contrôle de qualité quotidien. Afin de déterminer la résolution spatiale des images du fantôme, une fonction de transfert de modulation (FTM) est calculée par le logiciel Diagnomatic à l'aide d'un algorithme de FTM radiale. En plus de l'objet test de FTM radiale, le fantôme intègre également des structures permettant l'évaluation géométrique.",
            it: "Il fantoccio tessuto-equivalente per l'uso nella garanzia di qualità tecnica (TQA) di routine. Il materiale a base di PVA simula la velocità del suono e l'attenuazione acustica del tessuto umano, è atossico, durevole e facile da maneggiare e mantenere. È possibile ottenere risultati comparabili e riproducibili da una singola immagine, rendendolo uno strumento perfetto per il controllo di qualità quotidiano. Per determinare la risoluzione spaziale delle immagini del fantoccio, il software Diagnomatic calcola una funzione di trasferimento della modulazione (MTF) utilizzando un algoritmo MTF radiale. Oltre all'oggetto di prova MTF radiale, il fantoccio contiene anche strutture per la valutazione della geometria.",
        },
    },
    "esaote-mylab-panther-vet": {
        image: "https://framerusercontent.com/images/0pgRRsZwDwGar2NyJpqq9uQE2c.jpg",
        description:
            "Veterinary Ultrasound Platform at the Highest Level\n\nJust as the panther embodies grace, precision, and unmatched power, the new MyLab™Panther delivers exceptional quality, reliability, and efficiency in veterinary diagnostic imaging. MyLab™Panther effortlessly adapts to different clinical settings and animal types, addressing the unique challenges of veterinary diagnostics with unparalleled excellence. Elevate your practice with our high-end veterinary ultrasound platform—where performance meets productivity and diagnostic confidence becomes second nature!",
        descriptions: {
            de: "Veterinäres Ultraschall-System auf höchstem Niveau\n\nSo wie der Panther für Anmut, Präzision und unübertroffene Kraft steht, so bietet das neue MyLab™Panther außergewöhnliche Qualität, Zuverlässigkeit und Effizienz in der veterinärmedizinischen bildgebenden Diagnostik. Das MyLab™Panther passt sich mühelos an verschiedene klinische Umgebungen und Tierarten an. Es meistert die besonderen Herausforderungen der Veterinärdiagnostik mit beispielloser Exzellenz. Heben Sie Ihre Praxis auf ein neues Niveau mit unserer High-End-Ultraschallplattform für die Tiermedizin: Hier trifft Leistung auf Produktivität und diagnostische Sicherheit wird zur Selbstverständlichkeit.",
            fr: "Plateforme d'échographie vétérinaire de pointe\n\nTout comme la panthère incarne la grâce, la précision et une puissance inégalée, le nouveau MyLab™Panther offre une qualité, une fiabilité et une efficacité exceptionnelles en imagerie diagnostique vétérinaire. Le MyLab™Panther s'adapte sans effort aux différents contextes cliniques et types d'animaux, répondant aux défis uniques du diagnostic vétérinaire avec une excellence inégalée. Élevez votre pratique grâce à notre plateforme d'échographie vétérinaire haut de gamme — là où la performance rencontre la productivité et où la certitude diagnostique devient une seconde nature !",
            it: "Piattaforma ecografica veterinaria ai massimi livelli\n\nProprio come la pantera incarna grazia, precisione e potenza impareggiabile, il nuovo MyLab™Panther offre qualità, affidabilità ed efficienza eccezionali nella diagnostica per immagini veterinaria. MyLab™Panther si adatta senza sforzo a diversi contesti clinici e specie animali, affrontando le sfide uniche della diagnostica veterinaria con un'eccellenza senza pari. Elevate il livello della vostra attività professionale con la nostra piattaforma ecografica veterinaria di fascia alta: dove le prestazioni incontrano la produttività e la sicurezza diagnostica diventa una certezza quotidiana!",
        },
    },
    "esaote-mylab-wolf-vet": {
        image: "https://framerusercontent.com/images/1AFTWq2oL7VybXO5GiAaOcGQw0.jpg",
        description:
            "The intuitive VET ultrasound system\n\nMyLab™Wolf brings the instinctive intelligence of the wolf to veterinary ultrasound, transforming the way you detect, decide, and care. Engineered to respond as intuitively as you do, it delivers sharp, immediate imaging and fluid interaction—capturing the details that matter, the moment they appear. With its user-friendly design and robust functionality, MyLab™Wolf is your ultimate ally in providing outstanding care for every animal, from household pets to exotic species. ",
        descriptions: {
            de: "Das intuitive VET-Ultraschallsystem\n\nMyLab™Wolf bringt die instinktive Intelligenz des Wolfes in den tierärztlichen Ultraschall und verändert die Art und Weise, wie Sie Befunde erheben, Entscheidungen treffen und behandeln. Das System wurde so entwickelt, dass es so intuitiv reagiert wie Sie selbst. Es liefert gestochen scharfe, sofortige Bilder und eine flüssige Interaktion. So werden die entscheidenden Details genau in dem Moment erfasst, in dem sie auftreten. Mit seinem benutzerfreundlichen Design und seiner robusten Funktionalität ist das MyLab™Wolf Ihr idealer Partner für eine hervorragende Versorgung aller Tiere, vom Haustier bis hin zu exotischen Arten.",
            fr: "Le système d'échographie vétérinaire intuitif\n\nLe MyLab™Wolf apporte l'intelligence instinctive du loup à l'échographie vétérinaire, transformant votre façon de détecter, de décider et de soigner. Conçu pour répondre de manière aussi intuitive que vous, il offre une imagerie nette et immédiate ainsi qu'une interaction fluide, capturant les détails essentiels dès qu'ils apparaissent. Grâce à sa conception conviviale et à sa robustesse fonctionnelle, le MyLab™Wolf est votre allié ultime pour prodiguer des soins exceptionnels à chaque animal, des animaux de compagnie aux espèces exotiques.",
            it: "Il sistema ecografico VET intuitivo\n\nMyLab™Wolf porta l'intelligenza istintiva del lupo nell'ecografia veterinaria, trasformando il modo di rilevare, decidere e curare. Progettato per rispondere in modo intuitivo come l'operatore, offre un'imaging nitida e immediata e un'interazione fluida, catturando i dettagli rilevanti nel momento stesso in cui compaiono. Grazie al suo design intuitivo e alla sua robusta funzionalità, MyLab™Wolf è l'alleato definitivo per fornire cure eccellenti a tutti gli animali, dagli animali domestici alle specie esotiche.",
        },
    },
    "esaote-mylab-fox-vet": {
        image: "https://framerusercontent.com/images/cQZkgZSlWGAwtYVqrMMBbnz2Q.jpg",
        description:
            "Multidisciplinary ultrasound system for veterinarians\n\nThe fox is naturally clever, fast, and intelligent. It is a resourceful animal that adapts easily to different environments. Equipped with these same qualities, the MyLab™FOX is a multidisciplinary and adaptable scanning partner for all your diagnostic needs.\n\nThanks to the latest technological advancements and a fast, intuitive workflow, MyLab™FOX enhances diagnostic confidence in every ultrasound examination across a wide range of applications and for all animal species.",
        descriptions: {
            de: "Multidisziplinäres Ultraschallsystem für Tierärzte\n\nDer Fuchs ist von Natur aus schlau, schnell und intelligent. Er ist ein anpassungsfähiges Tier, das sich mühelos auf verschiedene Umgebungen einstellt. Ausgestattet mit genau diesen Eigenschaften ist das MyLab™FOX ein vielseitiger und anpassungsfähiger Partner für all Ihre diagnostischen Anforderungen.\n\nDank modernster technologischer Entwicklungen und eines schnellen, intuitiven Workflows erhöht das MyLab™FOX die diagnostische Sicherheit bei jeder Ultraschalluntersuchung über ein breites Anwendungsspektrum und für alle Tierarten.",
            fr: "Système d'échographie pluridisciplinaire pour vétérinaires\n\nLe renard est naturellement agile, rapide et intelligent. C'est un animal plein de ressources qui s'adapte facilement à différents environnements. Doté de ces mêmes qualités, le MyLab™FOX est un partenaire d'imagerie pluridisciplinaire et évolutif pour tous vos besoins diagnostiques.\n\nGrâce aux dernières avancées technologiques et à un flux de travail rapide et intuitif, le MyLab™FOX améliore la précision diagnostique de chaque examen échographique, pour un large éventail d'applications et pour toutes les espèces animales.",
            it: "Sistema ecografico multidisciplinare per medici veterinari\n\nLa volpe è per natura astuta, veloce e intelligente. È un animale pieno di risorse che si adatta facilmente a contesti diversi. Dotato di queste stesse qualità, MyLab™FOX è un partner ecografico multidisciplinare e adattabile per tutte le vostre esigenze diagnostiche.\n\nGrazie ai più recenti progressi tecnologici e a un flusso di lavoro rapido e intuitivo, MyLab™FOX aumenta l'affidabilità diagnostica in ogni esame ecografico, in un'ampia gamma di applicazioni e per tutte le specie animali.",
        },
    },
    "esaote-mylab-falcon-vet": {
        image: "https://framerusercontent.com/images/wdIDCVVG1nd3twDSYv1iwSOY1Lw.png",
        description:
            "The precise VET ultrasound portable system\n\nIts strength, durability, and precision make the MyLab™Falcon portable veterinary ultrasound system a powerful tool for healthcare professionals, capable of delivering diagnostic solutions in any environment. It leads the way in cutting-edge medical technology, giving you the freedom and power to diagnose with unmatched accuracy and speed, anywhere. MyLab™Falcon offers advanced features for fast, reliable diagnoses. Its intuitive, cleanable interface ensures ease of use, while full connectivity allows seamless integration into any workflow.",
        descriptions: {
            de: "Das präzise portable Veterinär-Ultraschallsystem\n\nSeine Robustheit, Langlebigkeit und Präzision machen das portable Veterinär-Ultraschallsystem MyLab™Falcon zu einem leistungsstarken Werkzeug für Tiermediziner, das in jeder Umgebung diagnostische Lösungen liefert. Es ist wegweisend in modernster Medizintechnik und gibt Ihnen die Freiheit und Flexibilität, überall mit unübertroffener Genauigkeit und Geschwindigkeit zu diagnostizieren. Das MyLab™Falcon bietet fortschrittliche Funktionen für schnelle, zuverlässige Diagnosen. Seine intuitive, leicht zu reinigende Benutzeroberfläche sorgt für eine einfache Bedienung, während die vollständige Konnektivität eine nahtlose Integration in jeden Arbeitsablauf ermöglicht.",
            fr: "Le système d'échographie portable vétérinaire de haute précision\n\nGrâce à sa robustesse, sa durabilité et sa précision, le système d'échographie portable vétérinaire MyLab™Falcon constitue un outil puissant pour les professionnels de la santé, capable de fournir des solutions diagnostiques dans n'importe quel environnement. À la pointe de la technologie médicale, il offre la liberté et la puissance nécessaires pour poser des diagnostics avec une précision et une rapidité inégalées, où que vous soyez. Le MyLab™Falcon propose des fonctionnalités avancées pour des diagnostics rapides et fiables. Son interface intuitive et facile à désinfecter garantit une grande simplicité d'utilisation, tandis que sa connectivité complète permet une intégration harmonieuse dans tout flux de travail.",
            it: "Il sistema ecografico portatile VET ad alta precisione\n\nGrazie a robustezza, durabilità e precisione, il sistema ecografico veterinario portatile MyLab™Falcon rappresenta uno strumento potente per i professionisti del settore sanitario, in grado di fornire soluzioni diagnostiche in qualsiasi ambiente. All'avanguardia nella tecnologia medica di ultima generazione, offre la libertà e la potenza necessarie per formulare diagnosi con accuratezza e rapidità senza pari, ovunque ci si trovi. MyLab™Falcon dispone di funzionalità avanzate per diagnosi rapide e affidabili. L'interfaccia intuitiva e facilmente igienizzabile garantisce la massima semplicità d'uso, mentre la connettività completa consente un'integrazione fluida in qualsiasi flusso di lavoro.",
        },
    },
    "esaote-mylab-heron-vet": {
        image: "https://framerusercontent.com/images/oDQfAsiPorJNDj7CltTRIyBypao.png",
        description:
            "The versatile portable VET ultrasound system\n\nPrecision, adaptability, and efficiency define the design and performance of the MyLab™X1 Go VET portable ultrasound system. Engineered to perform reliably in a wide range of clinical environments, it delivers clear imaging, seamless operation, and dependable results. Its versatility makes it suitable for diverse veterinary applications, ensuring confidence and accuracy in every diagnosis.",
        descriptions: {
            de: "Das vielseitige tragbare VET-Ultraschallsystem\n\nPräzision, Anpassungsfähigkeit und Effizienz zeichnen das Design und die Leistung des tragbaren Ultraschallsystems MyLab™X1 Go VET aus. Es wurde für den zuverlässigen Einsatz in unterschiedlichsten klinischen Umgebungen entwickelt und bietet klare Bilder, eine nahtlose Bedienung und verlässliche Ergebnisse. Seine Vielseitigkeit macht es für diverse veterinärmedizinische Anwendungen geeignet und sorgt für Vertrauen und Genauigkeit bei jeder Diagnose.",
            fr: "L'échographe portable VET polyvalent\n\nPrécision, adaptabilité et efficacité définissent la conception et les performances de l'échographe portable MyLab™X1 Go VET. Conçu pour fonctionner de manière fiable dans une grande variété d'environnements cliniques, il offre une imagerie claire, un fonctionnement fluide et des résultats fiables. Sa polyvalence le rend adapté à diverses applications vétérinaires, garantissant confiance et précision dans chaque diagnostic.",
            it: "Il sistema ecografico portatile VET versatile\n\nPrecisione, adattabilità ed efficienza definiscono il design e le prestazioni del sistema ecografico portatile MyLab™X1 Go VET. Progettato per operare in modo affidabile in un'ampia gamma di ambienti clinici, offre un'imaging chiaro, un funzionamento fluido e risultati attendibili. La sua versatilità lo rende adatto a diverse applicazioni veterinarie, garantendo sicurezza e accuratezza in ogni diagnosi.",
        },
    },
    "esaote-mylab-x1-go-vet": {
        image: "https://framerusercontent.com/images/hoSEqiTprQWBktCwOJzjymUB0M4.png",
        description:
            "The ultra-slim ultrasound system for veterinarians\n\nThe MyLab™X1 Go VET is your ideal companion for fast, reliable, and mobile veterinary diagnostics. Thanks to its unmatched portability and user-friendly handling, you can perform ultrasound examinations quickly and easily—wherever and whenever you need.",
        descriptions: {
            de: "Das ultraschlanke Ultraschallsystem für Tierärzte\n\nDas MyLab™X1 Go VET ist Ihr idealer Begleiter für die schnelle, zuverlässige und mobile veterinärmedizinische Diagnostik. Dank seiner unübertroffenen Portabilität und der benutzerfreundlichen Handhabung können Sie Ultraschalluntersuchungen schnell und einfach durchführen, wo und wann immer Sie möchten.",
            fr: "L'échographe ultra-plat pour les vétérinaires\n\nLe MyLab™X1 Go VET est votre compagnon idéal pour des diagnostics vétérinaires rapides, fiables et mobiles. Grâce à sa portabilité inégalée et sa manipulation intuitive, vous pouvez réaliser des examens échographiques rapidement et en toute simplicité, où et quand vous en avez besoin.",
            it: "Il sistema ecografico ultra-sottile per medici veterinari\n\nIl sistema MyLab™X1 Go VET è il compagno ideale per una diagnostica veterinaria rapida, affidabile e in mobilità. Grazie a una portabilità senza pari e a una gestione estremamente intuitiva, consente di eseguire esami ecografici in modo rapido e semplice, ovunque e in qualsiasi momento ne abbiate bisogno.",
        },
    },
    "esaote-q7-vet": {
        image: "https://framerusercontent.com/images/Az9UYw9VOt1Cp04YJ7EFsDicfw.png",
        description:
            "The Ultra-Compact Ultrasound System for Veterinarians\n\nThe wireless Q7 VET ultrasound system offers maximum mobility and convenience. Thanks to its compact size, it can easily be carried in a pocket, making it ideal for mobile use – whether in the clinic, out in the field, or in the stable. Affordable and user-friendly, the Q7 VET delivers reliable imaging results and expands your diagnostic capabilities.",
        descriptions: {
            de: "Das ultrakompakte Ultraschallsystem für Tierärzte\n\nDas kabellose Ultraschallsystem Q7 VET bietet maximale Mobilität und Komfort. Dank seiner kompakten Größe lässt es sich problemlos in einer Tasche transportieren und ist somit ideal für den mobilen Einsatz: ob in der Klinik, auf dem Feld oder im Stall. Das erschwingliche und benutzerfreundliche Q7 VET liefert zuverlässige Bildgebungsergebnisse und erweitert Ihre diagnostischen Möglichkeiten.",
            fr: "Le système d'échographie ultra-compact pour les vétérinaires\n\nLe système d'échographie sans fil Q7 VET offre une mobilité et un confort d'utilisation maximaux. Grâce à son format compact, il se glisse facilement dans une poche, ce qui le rend idéal pour une utilisation mobile – que ce soit en clinique, sur le terrain ou à l'écurie. Abordable et simple d'utilisation, le Q7 VET fournit des résultats d'imagerie fiables et élargit vos capacités de diagnostic.",
            it: "Il sistema ecografico ultracompatto per veterinari\n\nIl sistema ecografico wireless Q7 VET offre la massima mobilità e praticità. Grazie alle sue dimensioni compatte, può essere facilmente trasportato in tasca, rendendolo ideale per l'uso in mobilità: in clinica, sul campo o nella stalla. Conveniente e intuitivo, il Q7 VET fornisce risultati diagnostici per immagini affidabili e amplia le vostre capacità di diagnosi.",
        },
    },
    "samsung-r20": {
        image: "https://framerusercontent.com/images/V7zssvYGa4au4gTXDb1PAwnP40w.png",
        description:
            "The Samsung R20 is the premium radiology and general imaging system in Samsung's range. It is built for hospitals and imaging centres that need one console from screening to intervention: abdominal, liver, breast, thyroid, vascular, MSK and contrast studies, with the AI tools to make the measurements reproducible.\n\nThe R20 carries Samsung's current image technologies: HQ-Vision to correct signal distortion in tissue, ShadowHDR to suppress shadows, A-Focus for sharpness across the field without manual focal zones, and MV-Flow for slow microvascular flow. For the liver it offers quantitative ultrasound (TAI and TSI) and Deep USFF fat-fraction measurement; Live LiverAssist and Live BreastAssist guide the standard views. The 27\" OLED monitor and 15.6\" tilting touchscreen are the same as on the HERA Z20.\n\nMeditron has supplied Samsung ultrasound systems in Switzerland since 2012. We configure the R20 for your department, install it, train the team and service it from Rolle and Frauenfeld in German, French and Italian.",
        descriptions: {
            de: "Das Samsung R20 ist das Premium-System für Radiologie und allgemeine Bildgebung im Sortiment von Samsung. Es wurde für Spitäler und Bildgebungszentren entwickelt, die eine einzige Konsole vom Screening bis zur Intervention benötigen: Abdomen, Leber, Brust, Schilddrüse, Gefässe, MSK und Kontrastmitteluntersuchungen, ergänzt durch KI-Tools für reproduzierbare Messungen.\n\nDas R20 verfügt über die aktuellen Bildgebungstechnologien von Samsung: HQ-Vision zur Korrektur von Signalverzerrungen im Gewebe, ShadowHDR zur Schattenunterdrückung, A-Focus für durchgehende Schärfe ohne manuelle Fokuszonen und MV-Flow für langsamen mikrovaskulären Fluss. Für die Leber bietet es quantitative Ultraschallmessungen (TAI und TSI) sowie die Deep-USFF-Fettanteilmessung. Live LiverAssist und Live BreastAssist unterstützen bei den Standardansichten. Der 27-Zoll-OLED-Monitor und der neigbare 15,6-Zoll-Touchscreen entsprechen der Ausstattung des HERA Z20.\n\nMeditron vertreibt Samsung-Ultraschallsysteme in der Schweiz seit 2012. Wir konfigurieren das R20 für Ihre Abteilung, installieren es, schulen Ihr Team und bieten Service von Rolle und Frauenfeld aus auf Deutsch, Französisch und Italienisch.",
            fr: "Le Samsung R20 est l'échographe haut de gamme de Samsung dédié à la radiologie et à l'imagerie générale. Il a été conçu pour les centres hospitaliers et les cabinets d'imagerie médicale nécessitant une console unique, du dépistage aux actes interventionnels : explorations abdominales, hépatiques, sénologiques, thyroïdiennes, vasculaires, ostéo-articulaires (MSK) et examens avec produit de contraste, le tout intégrant des outils d'IA garantissant la reproductibilité des mesures.\n\nLe R20 intègre les technologies d'imagerie Samsung les plus avancées : HQ-Vision pour corriger la distorsion du signal dans les tissus, ShadowHDR pour atténuer les cônes d'ombre, A-Focus pour une netteté homogène sur l'ensemble du champ sans réglage manuel des zones focales, ainsi que MV-Flow pour l'analyse des flux microvasculaires lents. Pour l'exploration hépatique, il propose l'échographie quantitative (TAI et TSI) ainsi que la mesure de la fraction graisseuse Deep USFF ; Live LiverAssist et Live BreastAssist guident l'acquisition des coupes standardisées. Le moniteur OLED de 27\" et l'écran tactile inclinable de 15,6\" sont identiques à ceux du HERA Z20.\n\nMeditron distribue les systèmes d'échographie Samsung en Suisse depuis 2012. Nous configurons le R20 selon les exigences de votre service, en assurons l'installation, la formation de vos équipes ainsi que la maintenance depuis nos sites de Rolle et Frauenfeld, en français, allemand et italien.",
            it: "Il Samsung R20 è l'ecografo di fascia alta di Samsung per radiologia e imaging generale. È pensato per ospedali e centri di imaging che vogliono una sola consolle dallo screening all'intervento: addome, fegato, seno, tiroide, vasi, apparato muscolo-scheletrico ed ecografia con contrasto, con gli strumenti IA che rendono le misure riproducibili.\n\nL'R20 monta le tecnologie d'immagine attuali di Samsung: HQ-Vision per correggere la distorsione del segnale nei tessuti, ShadowHDR per attenuare le ombre, A-Focus per la nitidezza su tutto il campo senza zone focali manuali, e MV-Flow per i flussi microvascolari lenti. Per il fegato offre l'ecografia quantitativa (TAI e TSI) e la misura della frazione di grasso Deep USFF; Live LiverAssist e Live BreastAssist guidano i piani standard. Il monitor OLED 27\" e il touchscreen inclinabile 15,6\" sono gli stessi dell'HERA Z20.\n\nMeditron distribuisce ecografi Samsung in Svizzera dal 2012. Configuriamo l'R20 per il vostro reparto, lo installiamo, formiamo il team e ne curiamo l'assistenza da Rolle e Frauenfeld, in italiano, tedesco e francese.",
        },
    },
    "samsung-hera-z20": {
        image: "https://framerusercontent.com/images/W04z8iuPkLqwftSfus1A7MVeQ.png",
        description:
            "The HERA Z20 is Samsung's premium ultrasound system for gynaecology and obstetrics. It is built for practices and clinics that scan women's health all day: fertility work-ups, first-trimester screening, detailed fetal anatomy, fetal heart, and gynaecological and breast exams on the same system.\n\nIt is the top of Samsung's women's health range in Switzerland. Compared with the V8, which Meditron recommends when one system has to cover general imaging and OB/GYN, the HERA Z20 adds Samsung's second-generation Crystal Architecture, a 27-inch OLED monitor and the full set of automated OB/GYN tools: Live ViewAssist, BiometryAssist, HeartAssist and 5D CNS+. Compared with the earlier HERA W10, it is the newer platform with the current AI workflow.\n\nMeditron has installed Samsung ultrasound systems in Swiss practices and hospitals since 2012. We configure the HERA Z20 for your specialty, install it, train your team on it, and service it from Rolle and Frauenfeld in German, French and Italian.",
        descriptions: {
            de: "Das HERA Z20 ist das Premium-Ultraschallsystem von Samsung für Gynäkologie und Geburtshilfe. Es wurde für Praxen und Kliniken entwickelt, die sich voll und ganz auf die Frauengesundheit konzentrieren: Fertilitätsabklärungen, Ersttrimester-Screenings, detaillierte fetale Anatomie, fetale Echokardiographie sowie gynäkologische und Mammosonographien auf einem einzigen System.\n\nEs bildet die Spitze der Women's-Health-Produktlinie von Samsung in der Schweiz. Im Vergleich zum V8, das Meditron empfiehlt, wenn ein System sowohl die allgemeine Bildgebung als auch Gynäkologie und Geburtshilfe abdecken soll, bietet das HERA Z20 die Crystal Architecture der zweiten Generation, einen 27-Zoll-OLED-Monitor und die komplette Auswahl an automatisierten Tools für die Geburtshilfe: Live ViewAssist, BiometryAssist, HeartAssist und 5D CNS+. Gegenüber dem früheren HERA W10 verfügt es über eine modernere Plattform mit den neuesten KI-gestützten Arbeitsabläufen.\n\nMeditron installiert seit 2012 Ultraschallsysteme von Samsung in Schweizer Praxen und Spitälern. Wir konfigurieren das HERA Z20 passend für Ihre Fachdisziplin, übernehmen die Installation, schulen Ihr Team und sichern den Service über unsere Standorte in Rolle und Frauenfeld auf Deutsch, Französisch und Italienisch.",
            fr: "L'HERA Z20 est le système d'échographie haut de gamme de Samsung dédié à la gynécologie et à l'obstétrique. Il est conçu pour les cabinets et cliniques spécialisés dans la santé de la femme à flux continu : bilans d'infertilité, dépistage du premier trimestre, morphologie fœtale détaillée, échocardiographie fœtale, ainsi qu'examens gynécologiques et sénologiques, le tout sur une plateforme unique.\n\nIl représente le fleuron de la gamme de santé féminine de Samsung en Suisse. Par rapport au V8, préconisé par Meditron pour une utilisation polyvalente combinant imagerie générale et gynécologie-obstétrique, l'HERA Z20 bénéficie de la Crystal Architecture de deuxième génération de Samsung, d'un moniteur OLED de 27 pouces et de la suite complète d'outils automatisés pour la gynécologie-obstétrique : Live ViewAssist, BiometryAssist, HeartAssist et 5D CNS+. En comparaison avec l'ancien HERA W10, il s'agit d'une plateforme plus récente intégrant le flux de travail actuel basé sur l'IA.\n\nMeditron assure l'installation des échographes Samsung dans les cabinets et hôpitaux suisses depuis 2012. Nous personnalisons l'HERA Z20 selon votre spécialité, prenons en charge son installation, formons vos équipes et en assurons la maintenance depuis Rolle et Frauenfeld, en français, allemand et italien.",
            it: "L'HERA Z20 è l'ecografo di fascia alta di Samsung per ginecologia e ostetricia. È pensato per studi medici e reparti che fanno ecografia ginecologica tutto il giorno: percorsi di fertilità, screening del primo trimestre, morfologica, cuore fetale, esami ginecologici e del seno su un solo sistema.\n\nÈ il modello più completo della gamma Samsung per ginecologia e ostetricia in Svizzera. Rispetto al V8, che Meditron consiglia quando un solo sistema deve coprire imaging generale e ginecologia, l'HERA Z20 porta la seconda generazione della Crystal Architecture, un monitor OLED da 27 pollici e il set completo di strumenti OB/GYN automatici: Live ViewAssist, BiometryAssist, HeartAssist e 5D CNS+. Rispetto al precedente HERA W10 è la piattaforma più recente, con gli assistenti attuali basati sull'IA.\n\nMeditron installa ecografi Samsung in studi medici e ospedali svizzeri dal 2012. Configuriamo l'HERA Z20 per la vostra specialità, lo installiamo, formiamo il vostro team e ne curiamo l'assistenza da Rolle e Frauenfeld, in italiano, tedesco e francese.",
        },
    },
    "samsung-v8": {
        image: "https://framerusercontent.com/images/XcCKecrJlbmU8dThy6XSeidOYM.png",
        description:
            "The Samsung V8 is the high-end system in Samsung's V series: one platform for general imaging, women's health, musculoskeletal and vascular work. It is the system Meditron recommends when a practice or department needs premium image quality across several specialties rather than a dedicated OB/GYN or radiology console.\n\nThe V8 is built on Samsung's Crystal Architecture: CrystalBeam beamforming, CrystalLive image processing and S-Vue single-crystal transducers. On top of that sit the Intelligent Assist tools that cut exam time, such as ViewAssist for automatic labelling of anatomy, NerveTrack for locating nerves during live scanning and UterineAssist for uterine measurements. S-Shearwave Imaging quantifies tissue stiffness for breast and liver; MV-Flow shows slow microvascular flow; S-Fusion aligns live ultrasound with MRI or CT.\n\nMeditron has supplied Samsung ultrasound systems in Switzerland since 2012. We configure the V8 for your mix of examinations, install it, train your team and service it from Rolle and Frauenfeld in German, French and Italian.",
        descriptions: {
            de: "Das Samsung V8 ist das High-End-System der V-Serie von Samsung: eine Plattform für allgemeine Bildgebung, Frauengesundheit, Bewegungsapparat und Gefässdiagnostik. Meditron empfiehlt dieses System Praxen und Abteilungen, die fachbereichsübergreifend erstklassige Bildqualität statt einer reinen Gynäkologie- oder Radiologie-Konsole benötigen.\n\nDas V8 basiert auf Samsungs Crystal Architecture: CrystalBeam-Strahlformung, CrystalLive-Bildverarbeitung und S-Vue-Einkristall-Sonden. Hinzu kommen Intelligent-Assist-Funktionen, die Untersuchungszeiten verkürzen: ViewAssist für die automatische Beschriftung von Anatomien, NerveTrack zur Nervenlokalisierung beim Live-Scan und UterineAssist für Uterusmessungen. S-Shearwave Imaging quantifiziert die Gewebesteifigkeit von Brust und Leber, MV-Flow visualisiert langsame mikrovaskuläre Strömungen und S-Fusion gleicht Live-Ultraschall mit MRT- oder CT-Bildern ab.\n\nMeditron vertreibt Ultraschallsysteme von Samsung in der Schweiz seit 2012. Wir konfigurieren das V8 passend für Ihr Untersuchungsspektrum, installieren es, schulen Ihr Team und bieten Service von Rolle und Frauenfeld aus auf Deutsch, Französisch und Italienisch.",
            fr: "Le Samsung V8 est le système haut de gamme de la série V de Samsung : une plateforme unique dédiée à l'imagerie générale, à la santé de la femme, ainsi qu'aux applications ostéoarticulaires et vasculaires. C'est le système préconisé par Meditron lorsqu'un cabinet ou un service requiert une qualité d'image d'excellence à travers plusieurs spécialités, plutôt qu'une console exclusivement réservée à la radiologie ou à la gynécologie-obstétrique.\n\nLe V8 repose sur l'architecture Crystal de Samsung : la formation de faisceau CrystalBeam, le traitement d'image CrystalLive et les sondes monocristallines S-Vue. S'y ajoutent les outils d'assistance intelligente (Intelligent Assist) qui réduisent le temps d'examen, tels que ViewAssist pour l'annotation anatomique automatique, NerveTrack pour le repérage des structures nerveuses en temps réel et UterineAssist pour la biométrie utérine. L'élastographie S-Shearwave quantifie la dureté tissulaire pour le sein et le foie ; MV-Flow visualise la microvascularisation à faible débit ; S-Fusion assure le recalage de l'échographie en temps réel avec l'IRM ou le scanner.\n\nMeditron distribue les échographes Samsung en Suisse depuis 2012. Nous configurons le V8 selon votre panel d'examens, assurons son installation, la formation de vos équipes ainsi que la maintenance technique depuis Rolle et Frauenfeld, en français, allemand et italien.",
            it: "Il Samsung V8 è il top della serie V di Samsung: una sola piattaforma per imaging generale, ginecologia e ostetricia, apparato muscolo-scheletrico e vasi. È il sistema che Meditron consiglia quando uno studio o un reparto vuole qualità d'immagine premium su più specialità invece di una consolle dedicata alla ginecologia o alla radiologia.\n\nIl V8 si basa sulla Crystal Architecture di Samsung: beamforming CrystalBeam, elaborazione d'immagine CrystalLive e sonde monocristallo S-Vue. Sopra ci sono gli strumenti Intelligent Assist che accorciano l'esame, come ViewAssist per l'annotazione automatica dell'anatomia, NerveTrack per individuare i nervi durante la scansione e UterineAssist per le misure uterine. S-Shearwave Imaging quantifica la rigidità dei tessuti di seno e fegato; MV-Flow mostra i flussi microvascolari lenti; S-Fusion sovrappone l'ecografia in tempo reale alle immagini RM o TC.\n\nMeditron distribuisce ecografi Samsung in Svizzera dal 2012. Configuriamo il V8 per il vostro mix di esami, lo installiamo, formiamo il vostro team e ne curiamo l'assistenza da Rolle e Frauenfeld, in italiano, tedesco e francese.",
        },
    },
    "samsung-v7": {
        image: "https://framerusercontent.com/images/XcCKecrJlbmU8dThy6XSeidOYM.png",
        description:
            'The Samsung V7 sits below the V8 in Samsung\'s V series and shares its Crystal Architecture: CrystalBeam beamforming, CrystalLive image processing and S-Vue single-crystal transducers. It is the system for practices and departments that want high-end image quality and the liver and tissue-stiffness tools without the full V8 configuration.\n\nIts strengths are quantification: S-Shearwave Imaging for breast and liver stiffness, EzHRI, TAI and TSI for liver fat assessment in real time, and S-Flow for peripheral vessels. The V7 covers abdominal, general imaging, MSK, vascular and women\'s health examinations on one console with a 21.5" monitor, upgradeable to 23.8" or 27" OLED.\n\nMeditron has supplied Samsung ultrasound systems in Switzerland since 2012. We configure the V7 for your examinations, install it, train your team and service it from Rolle and Frauenfeld in German, French and Italian.',
        descriptions: {
            de: 'Das Samsung V7 reiht sich in Samsungs V-Serie unterhalb des V8 ein und teilt dessen Crystal Architecture: CrystalBeam-Beamforming, CrystalLive-Bildverarbeitung und S-Vue-Einkristall-Sonden. Es eignet sich ideal für Praxen und Abteilungen, die erstklassige Bildqualität sowie Funktionen zur Leber- und Gewebesteifigkeitsmessung ohne die vollständige V8-Konfiguration wünschen.\n\nSeine Stärken liegen in der Quantifizierung: S-Shearwave Imaging zur Beurteilung der Brust- und Lebersteifigkeit, EzHRI, TAI und TSI zur Leberfettbestimmung in Echtzeit sowie S-Flow für periphere Gefässe. Das V7 deckt Abdomen-, Allgemein-, MSK-, Gefäss- und gynäkologische Untersuchungen ab – auf einer Konsole mit 21,5"-Monitor, optional aufrüstbar auf 23,8" oder 27" OLED.\n\nMeditron vertreibt Samsung-Ultraschallsysteme in der Schweiz seit 2012. Wir konfigurieren das V7 für Ihre Untersuchungen, installieren es, schulen Ihr Team und bieten Service von Rolle und Frauenfeld aus auf Deutsch, Französisch und Italienisch.',
            fr: "Positionné juste en dessous du V8 au sein de la gamme V de Samsung, le Samsung V7 intègre la même Crystal Architecture : la formation de faisceau CrystalBeam, le traitement d'image CrystalLive et les sondes monocristallines S-Vue. Ce système s'adresse aux cabinets et services hospitaliers recherchant une qualité d'image haut de gamme ainsi que des outils d'évaluation de l'élasticité tissulaire et hépatique, sans nécessiter l'ensemble des configurations du V8.\n\nSes points forts résident dans la quantification : S-Shearwave Imaging pour l'élastographie mammaire et hépatique, EzHRI, TAI et TSI pour la quantification de la stéatose hépatique en temps réel, ainsi que le S-Flow pour la microvascularisation périphérique. Polyvalent, le V7 prend en charge les examens abdominaux, de radiologie générale, ostéoarticulaires, vasculaires et de santé de la femme sur une console équipée d'un moniteur 21,5\", évolutif vers un écran de 23,8\" ou OLED 27\".\n\nMeditron distribue les échographes Samsung en Suisse depuis 2012. Nous configurons le V7 selon vos besoins cliniques, assurons son installation, la formation de vos équipes ainsi que la maintenance technique depuis Rolle et Frauenfeld, en français, en allemand et en italien.",
            it: "Il Samsung V7 sta sotto il V8 nella serie V di Samsung e ne condivide la Crystal Architecture: beamforming CrystalBeam, elaborazione d'immagine CrystalLive e sonde monocristallo S-Vue. È l'ecografo per studi e reparti che vogliono qualità d'immagine di fascia alta e gli strumenti per fegato e rigidità tissutale senza la configurazione completa del V8.\n\nIl suo punto di forza è la quantificazione: S-Shearwave Imaging per la rigidità di seno e fegato, EzHRI, TAI e TSI per il grasso epatico in tempo reale, e S-Flow per i vasi periferici. Il V7 copre addome, imaging generale, apparato muscolo-scheletrico, vasi e ginecologia e ostetricia su una sola consolle, con monitor da 21,5\" ampliabile a 23,8\" o OLED da 27\".\n\nMeditron distribuisce ecografi Samsung in Svizzera dal 2012. Configuriamo il V7 per i vostri esami, lo installiamo, formiamo il vostro team e ne curiamo l'assistenza da Rolle e Frauenfeld, in italiano, tedesco e francese.",
        },
    },
    "c3-hd3": {
        image: "https://framerusercontent.com/images/o2PyK7jXlBZlRaTSJiLNUfphhM.png",
        description:
            "High-resolution imaging for deep structures up to 40 cm, ideal for point-of-care assessments in primary care. Quickly evaluate the abdomen, lungs, heart, and more with a compact, wireless scanner powered by Clarius Intelligence to streamline workflows in your practice.",
        descriptions: {
            de: "Hochauflösende Bildgebung für tiefe Strukturen bis zu 40 cm, ideal für Point-of-Care-Beurteilungen in der Primärversorgung. Beurteilen Sie Abdomen, Lunge, Herz und mehr schnell mit einem kompakten, kabellosen Scanner, der durch Clarius Intelligence unterstützt wird, um die Arbeitsabläufe in Ihrer Praxis zu optimieren.",
            fr: "Imagerie haute résolution pour les structures profondes jusqu'à 40 cm, idéale pour les examens cliniques immédiats en soins primaires. Évaluez rapidement l'abdomen, les poumons, le cœur et bien plus encore grâce à un échographe sans fil compact, optimisé par Clarius Intelligence pour simplifier les flux de travail au sein de votre cabinet.",
            it: "Imaging ad alta risoluzione per strutture profonde fino a 40 cm, ideale per valutazioni point-of-care nella medicina generale. Valuta rapidamente addome, polmoni, cuore e altro ancora con uno scanner wireless compatto, supportato dall'intelligenza Clarius per ottimizzare i flussi di lavoro nel tuo studio.",
        },
    },
    "clarius-l15-hd3": {
        image: "https://framerusercontent.com/images/Y70uxqjTUnTHCshxw5CYaowte50.png",
        description:
            "High-resolution imaging for detailed assessment of muscles, tendons, joints, and nerves. With a maximum depth of 7 cm, this scanner is ideal for diagnosing injuries and guiding procedures with confidence.",
        descriptions: {
            de: "Hochauflösende Bildgebung für die detaillierte Beurteilung von Muskeln, Sehnen, Gelenken und Nerven. Mit einer maximalen Tiefe von 7 cm ist dieser Scanner ideal, um Verletzungen zu diagnostizieren und Eingriffe sicher durchzuführen.",
            fr: "Imagerie à haute résolution pour l'évaluation détaillée des muscles, des tendons, des articulations et des nerfs. Avec une profondeur maximale de 7 cm, ce scanneur est idéal pour diagnostiquer les lésions et guider les interventions en toute confiance.",
            it: "Imaging ad alta risoluzione per una valutazione dettagliata di muscoli, tendini, articolazioni e nervi. Con una profondità massima di 7 cm, questo ecografo è ideale per diagnosticare lesioni e guidare procedure con la massima sicurezza.",
        },
    },
    "clarius-pal-hd3": {
        image: "https://framerusercontent.com/images/iRbcbuxze5SWIBYIdTXWsmp3E.png",
        description:
            "Delivering versatile imaging for everyday care, this multipurpose scanner lets you switch seamlessly between abdominal, vascular, and cardiac views. Diagnose a wide range of conditions, guide procedures, and elevate care with one portable, easy-to-use device.",
        descriptions: {
            de: "Dieser vielseitige Mehrzweck-Scanner liefert präzise Bilder für die tägliche Versorgung und ermöglicht den nahtlosen Wechsel zwischen Abdomen-, Gefäß- und Kardiologie-Ansichten. Diagnostizieren Sie eine Vielzahl von Erkrankungen, leiten Sie Behandlungen an und verbessern Sie die Patientenversorgung mit einem einzigen tragbaren, benutzerfreundlichen Gerät.",
            fr: "Offrant une imagerie polyvalente pour les soins quotidiens, cet échographe multidisciplinaire vous permet de passer en toute fluidité des examens abdominaux aux examens vasculaires et cardiaques. Diagnostiquez un large éventail d'affections, guidez les interventions et optimisez la qualité des soins grâce à un seul appareil portable et intuitif.",
            it: "Progettato per offrire un'imaging versatile nella pratica clinica quotidiana, questo ecografo multidisciplinare consente di passare senza soluzione di continuità dalle scansioni addominali a quelle vascolari e cardiache. Permette di diagnosticare un'ampia gamma di condizioni cliniche, guidare le procedure interventistiche e migliorare lo standard di cura con un unico dispositivo portatile e intuitivo.",
        },
    },
    "clarius-l20-hd3": {
        image: "https://framerusercontent.com/images/xaEzhVkRiUxnTiOQhHFdUJMIC4.png",
        description:
            "High-resolution, ultra-portable ultrasound designed specifically for aesthetics. Visualize superficial anatomy, vessels, and tissue layers with 20 MHz imaging—perfect for guiding facial injections, skin rejuvenation treatments, and managing complications with confidence.",
        descriptions: {
            de: "Hochauflösender, ultra-portabler Ultraschall, speziell für die Ästhetik entwickelt. Visualisieren Sie oberflächliche Anatomie, Gefäße und Gewebeschichten mit einer 20-MHz-Bildgebung. Perfekt für die sichere Steuerung von Gesichtsinjektionen, Hautverjüngungsbehandlungen und das Komplikationsmanagement.",
            fr: "Échographe ultra-portable à haute résolution, conçu spécifiquement pour l'esthétique. Visualisez l'anatomie superficielle, les vaisseaux et les couches tissulaires grâce à une imagerie de 20 MHz — idéal pour guider les injections faciales, les traitements de rajeunissement cutané et gérer les complications en toute confiance.",
            it: "Ecografo ad alta risoluzione e ultra-portatile, progettato specificamente per la medicina estetica. Consente di visualizzare l'anatomia superficiale, i vasi e gli strati tissutali grazie a un'imaging a 20 MHz, ideale per guidare con sicurezza le iniezioni facciali, i trattamenti di ringiovanimento cutaneo e la gestione delle complicanze.",
        },
    },
    "clarius-c7vet-hd3": {
        image: "https://framerusercontent.com/images/J6fSn6oFXtix364evfqej7YnpbU.jpg",
        description:
            "High-quality imaging designed for small animal care. Ideal for abdominal, cardiac, and reproductive exams in dogs and cats—helping you deliver faster, more confident diagnoses and treatment.",
        descriptions: {
            de: "Hochwertige Bildgebung, speziell entwickelt für die Kleintierpraxis. Ideal für abdominelle, kardiologische und reproduktive Untersuchungen bei Hunden und Katzen, damit Sie schnellere und sicherere Diagnosen stellen und Behandlungen einleiten können.",
            fr: "Une imagerie de haute qualité conçue pour les soins des petits animaux. Idéale pour les examens abdominaux, cardiaques et reproducteurs chez les chiens et les chats, elle vous aide à établir des diagnostics et des traitements plus rapides et plus sûrs.",
            it: "Imaging di alta qualità progettato per la cura dei piccoli animali. Ideale per esami addominali, cardiaci e riproduttivi in cani e gatti, per aiutarvi a formulare diagnosi e trattamenti più rapidi e sicuri.",
        },
    },
    "samsung-v4": {
        image: "https://framerusercontent.com/images/t6SJcgOektUpvghcdYXY6CadY.png",
        description:
            "The Samsung V4 delivers premium imaging performance in a remarkably compact design. Engineered for versatility across multiple specialties, it combines excellent image clarity with AI-powered workflow tools to enhance diagnostic confidence and efficiency.\n\nIts world-first fanless architecture reduces maintenance requirements while ensuring quiet and reliable operation. Designed for modern clinical environments, the V4 offers a smart balance of performance, mobility, and everyday usability.",
        descriptions: {
            de: "Das Samsung V4 liefert erstklassige Bildgebungsleistung in einem bemerkenswert kompakten Design. Entwickelt für die Vielseitigkeit in verschiedenen Fachbereichen, kombiniert es exzellente Bildklarheit mit KI-gestützten Assistenzfunktionen, um die Diagnosesicherheit und Effizienz zu steigern.\n\nSeine weltweit erste lüfterlose Architektur reduziert den Wartungsaufwand und sorgt gleichzeitig für einen leisen und zuverlässigen Betrieb. Das V4 wurde für moderne klinische Umgebungen entwickelt und bietet eine intelligente Balance aus Leistung, Mobilität und alltäglicher Benutzerfreundlichkeit.",
            fr: "Le Samsung V4 offre des performances d'imagerie de premier plan dans un design remarquablement compact. Conçu pour une grande polyvalence à travers de multiples spécialités, il associe une excellente clarté d'image à des outils de protocole d'examen assistés par IA, afin d'optimiser la confiance diagnostique et l'efficacité clinique.\n\nSa première architecture mondiale sans ventilateur réduit les contraintes de maintenance tout en garantissant un fonctionnement silencieux et fiable. Conçu pour les environnements cliniques modernes, le V4 offre un équilibre intelligent entre performance, mobilité et praticité au quotidien.",
            it: "Il Samsung V4 offre prestazioni di imaging di livello premium in un design straordinariamente compatto. Progettato per garantire la massima versatilità in molteplici specialità cliniche, combina un'eccellente nitidezza d'immagine con strumenti di assistenza all'esame basati sull'intelligenza artificiale, al fine di ottimizzare l'efficienza e la sicurezza diagnostica.\n\nLa sua architettura fanless, prima al mondo nel suo genere, riduce le esigenze di manutenzione assicurando al contempo un funzionamento silenzioso e affidabile. Sviluppato per i moderni ambienti clinici, il sistema V4 offre un perfetto equilibrio tra prestazioni, mobilità e usabilità quotidiana.",
        },
    },
    "samsung-v5": {
        image: "https://framerusercontent.com/images/t6SJcgOektUpvghcdYXY6CadY.png",
        description:
            "The Samsung V5 combines outstanding imaging quality with advanced AI diagnostic support across general imaging, women’s health, cardiovascular, and musculoskeletal applications.\n\nIntelligent automation streamlines examinations, enabling faster and more consistent assessments. Despite its slim and mobile design, the V5 delivers powerful performance, intuitive controls, and optimized workflow — making it a reliable partner for busy healthcare professionals.",
        descriptions: {
            de: "Der Samsung V5 kombiniert hervorragende Bildqualität mit fortschrittlicher KI-Diagnoseunterstützung für Anwendungen in der allgemeinen Bildgebung, Gynäkologie und Geburtshilfe, Kardiologie und im Bewegungsapparat.\n\nIntelligente Automatisierung rationalisiert Untersuchungen und ermöglicht schnellere und konsistentere Bewertungen. Trotz seines schlanken und mobilen Designs bietet der V5 eine starke Leistung, intuitive Bedienelemente und einen optimierten Arbeitsablauf. Das macht ihn zu einem zuverlässigen Partner für vielbeschäftigte medizinische Fachkräfte.",
            fr: "Le Samsung V5 associe une qualité d'imagerie exceptionnelle à une assistance diagnostique avancée par intelligence artificielle, couvrant l'imagerie générale, la gynécologie-obstétrique, ainsi que les applications cardiovasculaires et musculosquelettiques.\n\nL'automatisation intelligente simplifie les examens, permettant des évaluations plus rapides et homogènes. Malgré son design fin et mobile, le V5 offre des performances puissantes, des commandes intuitives et un protocole d'examen optimisé, s'imposant ainsi comme un partenaire fiable pour les médecins et hôpitaux exigeants.",
            it: "Il Samsung V5 combina una qualità d'immagine eccezionale con un'assistenza diagnostica avanzata basata su intelligenza artificiale per applicazioni di imaging generale, ginecologia e ostetricia, cardiovascolari e muscoloscheletriche.\n\nL'automazione intelligente ottimizza l'esecuzione degli esami, consentendo valutazioni più rapide e uniformi. Nonostante il design sottile e mobile, il V5 offre prestazioni elevate, controlli intuitivi e un percorso d'esame ottimizzato, confermandosi un partner affidabile per i medici e ospedali.",
        },
    },
    "samsung-v6": {
        image: "https://framerusercontent.com/images/XcCKecrJlbmU8dThy6XSeidOYM.png",
        description:
            "The Samsung V6 is built for dependable performance in general imaging and routine diagnostics. Powered by Crystal Architecture™, it delivers clear, consistent image quality supported by automated workflow features that simplify daily operation.\n\nIts ergonomic design, intuitive interface, and optional battery capability enhance flexibility and ease of use. The V6 is a practical, efficient solution designed to meet the demands of modern healthcare settings.",
        descriptions: {
            de: "Das Samsung V6 wurde für eine zuverlässige Leistung in der allgemeinen Bildgebung und der Routinediagnostik entwickelt. Basierend auf der Crystal Architecture™ liefert es eine klare, konsistente Bildqualität, unterstützt durch automatisierte Arbeitsablauf-Funktionen, die den täglichen Betrieb vereinfachen. Das ergonomische Design, die intuitive Benutzeroberfläche und der optionale Akkubetrieb erhöhen die Flexibilität und Benutzerfreundlichkeit. Das V6 ist eine praktische und effiziente Lösung, die den Anforderungen moderner medizinischer Einrichtungen gerecht wird.",
            fr: "Le Samsung V6 est conçu pour offrir des performances fiables en imagerie générale et en diagnostic de routine. Propulsé par la Crystal Architecture™, il délivre une qualité d'image claire et constante, soutenue par des fonctionnalités de protocole d'examen automatisées qui simplifient la pratique quotidienne.\n\nSon design ergonomique, son interface intuitive et son option sur batterie renforcent sa flexibilité et sa simplicité d'utilisation. Le V6 constitue une solution pratique et efficace, développée pour répondre aux exigences des environnements de soins modernes.",
            it: "Il Samsung V6 è progettato per offrire prestazioni affidabili nell'imaging generale e nella diagnostica di routine. Alimentato da Crystal Architecture™, fornisce una qualità d'immagine chiara e costante, supportata da funzioni di percorso d'esame automatizzate che semplificano l'operatività quotidiana.\n\nIl suo design ergonomico, l'interfaccia intuitiva e l'opzione di alimentazione a batteria migliorano la flessibilità e la facilità d'uso. Il V6 rappresenta una soluzione pratica ed efficiente, sviluppata per soddisfare le esigenze dei moderni ambienti sanitari.",
        },
    },
    "clarius-ec7-hd3": {
        image: "https://framerusercontent.com/images/TOYtD8wDhBr9QGa4LO1NTtYT2w.png",
        description:
            "The only wireless handheld endocavity scanner built for comprehensive care in men’s and women’s health. Perform complete exams in minutes—from early pregnancy to prostate assessments with automated measurements. Compact and cable-free, it’s easy to move between rooms and take on the go.",
        descriptions: {
            de: "Der einzige kabellose Handheld-Endokavitätsscanner, der für die umfassende Versorgung in der Männer- und Frauengesundheit entwickelt wurde. Führen Sie vollständige Untersuchungen in wenigen Minuten durch, von der Frühschwangerschaft bis zur Prostatabewertung mit automatisierten Messungen. Kompakt und kabellos ist er leicht zwischen Räumen zu bewegen und ideal für unterwegs.",
            fr: "Le seul échographe endocavitaire portable et sans fil conçu pour une prise en charge globale de la santé des hommes et des femmes. Réalisez des examens complets en quelques minutes, du début de la grossesse aux évaluations de la prostate, grâce à des mesures automatisées. Compact et sans câble, il se transporte facilement d'une salle à l'autre et vous accompagne dans tous vos déplacements.",
            it: "L'unico ecografo endocavitario portatile wireless progettato per un'assistenza completa nella salute dell'uomo e della donna. Esegua esami completi in pochi minuti: dalle prime fasi della gravidanza alle valutazioni della prostata con misurazioni automatizzate. Compatto e senza cavi, è facile da spostare tra i vari ambulatori e da portare sempre con sé.",
        },
    },
    "clarius-pa-hd3": {
        image: "https://framerusercontent.com/images/G5wyiLlVIjh4xJxqWEGl4jR4.png",
        description:
            "High-performance imaging for cardiac and deep structures. Ideal for cardiac assessments, trauma exams, and rapid diagnostics at the bedside or in the field.",
        descriptions: {
            de: "Leistungsstarke Bildgebung für kardiale und tiefliegende Strukturen. Ideal für kardiologische Beurteilungen, Traumauntersuchungen und schnelle Diagnosen am Krankenbett oder im Feld.",
            fr: "Imagerie haute performance pour les structures cardiaques et profondes. Idéal pour les évaluations cardiaques, les examens de traumatologie et les diagnostics rapides au chevet du patient ou sur le terrain.",
            it: "Imaging ad alte prestazioni per strutture cardiache e profonde. Ideale per valutazioni cardiologiche, esami traumatologici e diagnostica rapida al letto del paziente o sul campo.",
        },
    },
    "clarius-l7-hd3": {
        image: "https://framerusercontent.com/images/WHWeC3WxjaQtMjFD0mzfDO7Z8s.png",
        description:
            "High-definition imaging designed for surgery and musculoskeletal care. Visualize soft tissue, vessels, and nerves to guide procedures, evaluate injuries, and support confident pre- and post-operative care.",
        descriptions: {
            de: "Hochauflösende Bildgebung für Chirurgie und Muskel-Skelett-Behandlungen. Visualisieren Sie Weichgewebe, Gefäße und Nerven zur präzisen Durchführung von Eingriffen, Bewertung von Verletzungen und sicheren Begleitung vor und nach Operationen.",
            fr: "Imagerie haute définition conçue pour la chirurgie et les soins musculosquelettiques. Visualisez les tissus mous, les vaisseaux et les nerfs pour guider les interventions, évaluer les lésions et étayer les décisions avec assurance lors des phases pré- et postopératoires.",
            it: "Imaging ad alta definizione progettato per la chirurgia e la cura dell'apparato muscolo-scheletrico. Visualizza tessuti molli, vasi e nervi per guidare le procedure, valutare le lesioni e supportare con sicurezza la gestione pre- e post-operatoria.",
        },
    },
    "samsung-ca1-7sv2": {
        image: "https://framerusercontent.com/images/e1klTRP40ApV6Vs9uLV5V9Adba4.jpg",
        description:
            "The CA1-7Sv2 is Samsung's wide-band S-Vue convex transducer for abdominal and obstetric scanning. Its low-frequency end gives depth for larger patients and later pregnancy; the single-crystal design keeps detail at the near field. On the HERA Z20 it is the standard abdominal and obstetric probe.",
        descriptions: {
            de: "Die CA1-7Sv2 ist Samsungs breitbandige S-Vue-Konvexsonde für abdominale und geburtshilfliche Untersuchungen. Der niedrige Frequenzbereich sorgt für die nötige Eindringtiefe bei adipösen Patienten und in späten Schwangerschaftswochen; das Single-Crystal-Design gewährleistet eine hohe Detailgenauigkeit im Nahfeld. Am HERA Z20 ist sie die Standardsonde für Abdomen und Geburtshilfe.",
            fr: "La CA1-7Sv2 est la sonde convexe S-Vue à large bande de Samsung, conçue pour les examens abdominaux et obstétricaux. Ses basses fréquences assurent une pénétration optimale en profondeur chez les patients de forte corpulence et aux stades avancés de la grossesse, tandis que sa technologie monocristal préserve une excellente résolution dans le champ proche. Sur le système HERA Z20, elle constitue la sonde de référence pour l'imagerie abdominale et obstétricale.",
            it: "La CA1-7Sv2 è la sonda convex a banda larga S-Vue di Samsung per addome e ostetricia. Le frequenze basse danno penetrazione nelle pazienti robuste e a fine gravidanza; la costruzione monocristallo mantiene il dettaglio nel campo vicino. Sull'HERA Z20 è la sonda addominale standard per il controllo di routine in gravidanza.",
        },
    },
    "samsung-ca3-10a": {
        image: "https://framerusercontent.com/images/GghAc1SpyvtbUPFFvXKgyAHKZ4.jpg",
        description:
            "The CA3-10A is a higher-frequency convex transducer for detailed anatomy where penetration is less of a constraint: first and second trimester obstetrics, gynaecology, paediatric and thoracic work. It is one of the most widely shared probes in the Samsung range.",
        descriptions: {
            de: "Der CA3-10A ist ein hochfrequenter Konvexschallkopf für detaillierte anatomische Darstellungen bei geringeren Eindringtiefen: Geburtshilfe im ersten und zweiten Trimenon, Gynäkologie, Pädiatrie und Thoraxuntersuchungen. Er gehört zu den vielseitig einsetzbaren Sonden im Samsung-Sortiment.",
            fr: "La sonde convexe haute fréquence CA3-10A est conçue pour l'exploration anatomique détaillée lorsque la pénétration est une contrainte moindre : obstétrique des premier et deuxième trimestres, gynécologie, pédiatrie et imagerie thoracique. Il s'agit de l'une des sondes les plus polyvalentes et couramment utilisées de la gamme Samsung.",
            it: "La CA3-10A è una sonda convex a frequenza più alta per l'anatomia di dettaglio quando la penetrazione limita meno: ostetricia del primo e secondo trimestre, ginecologia, pediatria e torace. È una delle sonde più versatili della gamma Samsung, condivisa da più sistemi.",
        },
    },
    "samsung-cv1-8a": {
        image: "https://framerusercontent.com/images/6KLmKiDjUfWGR7pzXVOMKyaCs.jpg",
        description:
            "The CV1-8A is the 3D/4D volume convex transducer for fetal imaging. It drives the HERA Z20's volume tools, including RealisticVue, CrystalVue and the 5D applications, and covers routine 2D abdominal and obstetric scanning as well.",
        descriptions: {
            de: "Die CV1-8A ist eine 3D/4D-Volumen-Konvexsonde für die fetale Bildgebung. Sie unterstützt die Volumentools des HERA Z20, einschließlich RealisticVue, CrystalVue und der 5D-Anwendungen, und eignet sich ebenso für routinemäßige abdominelle und geburtshilfliche 2D-Untersuchungen.",
            fr: "La CV1-8A est une sonde convexe volumique 3D/4D dédiée à l'imagerie fœtale. Elle prend en charge les outils volumiques de l'HERA Z20, notamment RealisticVue, CrystalVue ainsi que les applications 5D, tout en assurant les examens échographiques 2D abdominaux et obstétricaux de routine.",
            it: "La CV1-8A è la sonda convex volumetrica 3D/4D per l'imaging fetale. Alimenta gli strumenti volumetrici dell'HERA Z20, tra cui RealisticVue, CrystalVue e le applicazioni 5D, e copre anche la routine 2D in addome e ostetricia.",
        },
    },
    "samsung-ea2-11ar": {
        image: "https://framerusercontent.com/images/X2kNCH6tpu7CNUaOqnD367eir88.jpg",
        description:
            "The EA2-11AR is a slim endocavity transducer for gynaecological and early-pregnancy examinations. The 2D probe of the pair; the EA2-11AV adds volume imaging.",
        descriptions: {
            de: "Die EA2-11AR ist eine schlanke Endokavitätssonde für gynäkologische Untersuchungen und Frühschwangerschaften. Sie ist die 2D-Sonde des Paares, während die EA2-11AV zusätzlich Volumenbildgebung bietet.",
            fr: "L'EA2-11AR est une sonde endocavitaire fine conçue pour les examens gynécologiques et du premier trimestre de grossesse. Il s'agit de la version 2D de cette gamme, l'EA2-11AV y ajoutant quant à elle l'imagerie volumique.",
            it: "L'EA2-11AR è una sonda endocavitaria sottile per gli esami ginecologici e l'inizio della gravidanza. È la sonda 2D della coppia; l'EA2-11AV aggiunge l'imaging volumetrico.",
        },
    },
    "samsung-ea2-11av": {
        image: "https://framerusercontent.com/images/hTAsxX7WFUCaWqZXMMyAnazV2A.jpg",
        description:
            "The EA2-11AV is the 3D/4D endocavity transducer for early pregnancy, fetal neurosonography and gynaecological volume imaging. It pairs with the HERA Z20's 5D CNS+ and volume tools.",
        descriptions: {
            de: "Die EA2-11AV ist die 3D/4D-Endokavitätssonde für die Frühschwangerschaft, die fetale Neurosonographie und die gynäkologische Volumenbildgebung. Sie ist mit den 5D CNS+- und Volumen-Tools des HERA Z20 kompatibel.",
            fr: "L'EA2-11AV est la sonde endocavitaire 3D/4D dédiée au début de grossesse, à la neurosonographie fœtale et à l'imagerie volumique gynécologique. Elle s'associe aux outils volumiques et à la technologie 5D CNS+ de l'HERA Z20.",
            it: "L'EA2-11AV è la sonda endocavitaria 3D/4D per l'inizio della gravidanza, la neurosonografia fetale e l'imaging volumetrico ginecologico. Lavora con 5D CNS+ e con gli strumenti volumetrici dell'HERA Z20.",
        },
    },
    "samsung-ev2-12": {
        image: "https://framerusercontent.com/images/6VuKIRsK65bfIuJreArV7McZ86w.jpg",
        description:
            "The EV2-12 is Samsung's S-Vue volume endocavity transducer. Single-crystal material and a wider bandwidth than the EA2-11 series make it the premium choice for 3D/4D gynaecology and early obstetrics on the HERA Z20.",
        descriptions: {
            de: "Die EV2-12 ist die S-Vue-Volumen-Endokavitätssonde von Samsung. Einkristall-Material und eine größere Bandbreite im Vergleich zur EA2-11-Serie machen sie zur erstklassigen Wahl für die 3D/4D-Gynäkologie und frühe Geburtshilfe auf dem HERA Z20.",
            fr: "L'EV2-12 est la sonde endocavitaire volumique S-Vue de Samsung. Sa technologie monocristalline et sa bande passante plus large que celle de la série EA2-11 en font la solution de référence pour les examens 3D/4D en gynécologie et en obstétrique précoce sur l'HERA Z20.",
            it: "L'EV2-12 è la sonda endocavitaria volumetrica S-Vue di Samsung. Il materiale monocristallo e una banda più larga della serie EA2-11 la rendono la scelta premium per la ginecologia 3D/4D e l'inizio della gravidanza sull'HERA Z20.",
        },
    },
    "samsung-lm2-18": {
        image: "https://framerusercontent.com/images/pGH6gdcwvEEPtCt3hurvDCygHo.jpg",
        description:
            "The LM2-18 is a high-frequency S-Vue linear transducer for breast, thyroid and small-parts imaging. On a women's health system like the HERA Z20 it covers breast examinations without changing system.",
        descriptions: {
            de: "Der LM2-18 ist ein hochfrequenter S-Vue-Linearschallkopf für die Bildgebung von Brust, Schilddrüse und Small Parts. Auf einem System für die Frauengesundheit wie dem HERA Z20 deckt er Brustuntersuchungen ab, ohne dass ein Systemwechsel erforderlich ist.",
            fr: "La LM2-18 est une sonde linéaire haute fréquence S-Vue dédiée à l'imagerie mammaire, thyroïdienne et des petites structures. Sur un système de santé de la femme tel que l'HERA Z20, elle assure la prise en charge des examens sénologiques sans changement de plateforme.",
            it: "La LM2-18 è una sonda lineare ad alta frequenza S-Vue per seno, tiroide e piccoli organi. Su un ecografo per ginecologia e ostetricia come l'HERA Z20 copre gli esami del seno senza cambiare sistema.",
        },
    },
}
const ADVISOR_IMAGE =
    "https://framerusercontent.com/images/LUdY5e1D24wQfXvPbgyLGDEQVQ.jpg"

// ---------------------------------------------------------------------------
// Option artwork supplied by the design team (configurator/*.svg).
// Single-path line illustrations; stroke uses currentColor so options tint
// with the accent color. viewBox is kept per icon - the SVGs are not square.
// ---------------------------------------------------------------------------
const SPINE_ICON_D = "M23.7244 17.6885C21.9545 17.6885 17.0937 17.3836 15.874 17.0786C14.6543 16.7736 14.5319 15.5537 13.251 14.2728C11.97 12.9919 9.8962 12.138 7.63937 12.8089C5.38254 13.4799 3.61387 12.5649 2.45496 11.406C1.29604 10.2471 0.0762163 6.3434 2.02802 3.72059C3.97982 1.09778 7.14323 2.29779 8.24985 3.72059C9.10378 4.81851 10.2014 5.91643 12.1533 5.55045C14.1052 5.18448 13.8612 3.41564 15.874 1.64679C17.8868 -0.122067 20.0867 2.29779 23.7244 2.29779C27.3622 2.29779 29.5621 -0.121943 31.5749 1.64691C33.5877 3.41576 33.3437 5.1846 35.2956 5.55058C37.2474 5.91655 38.3451 4.81863 39.199 3.72071C40.3056 2.29791 43.469 1.0979 45.4208 3.72071C47.3727 6.34352 46.1528 10.2472 44.9939 11.4061C43.835 12.5651 42.0663 13.48 39.8095 12.809C37.5527 12.1381 35.4788 12.992 34.1979 14.2729C32.917 15.5538 32.7946 16.7737 31.5749 17.0787M20.1486 33.182C18.2603 33.0695 16.6008 32.9072 15.874 32.7254C14.6543 32.4205 14.5319 31.2006 13.251 29.9196C11.97 28.6387 9.8962 27.7848 7.63937 28.4558C5.38254 29.1267 3.61387 28.2118 2.45496 27.0529C1.29604 25.894 0.0762163 21.9903 2.02802 19.3674C3.97982 16.7446 7.14323 17.9447 8.24985 19.3674C9.10378 20.4654 10.2014 21.5633 12.1533 21.1973C14.1052 20.8313 13.8612 18.8474 15.874 17.0786M23.7244 17.6885C25.4944 17.6885 30.3552 17.3837 31.5749 17.0787M23.7244 17.6885L23.7249 19.4284M31.5749 17.0787C32.6068 17.9856 33.0456 18.9489 33.4911 19.7218M15.874 32.7254C13.8612 34.4943 14.1056 36.2305 12.1537 36.5965C10.2019 36.9625 9.10422 35.8646 8.25028 34.7666C7.14366 33.3438 3.98025 32.1438 2.02845 34.7666C0.0766478 37.3895 1.29647 41.2932 2.45539 42.4521C3.6143 43.611 5.38297 44.5259 7.6398 43.855C9.89663 43.184 11.9705 44.0379 13.2514 45.3188C14.5323 46.5998 14.6547 47.8197 15.8744 48.1246C17.0941 48.4296 21.9549 48.7346 23.7249 48.7346M23.7249 48.7346C25.4948 48.7346 30.3556 48.4298 31.5753 48.1248C32.795 47.8198 32.9174 46.5999 34.1983 45.319C35.4793 44.0381 37.5531 43.1841 39.8099 43.8551C42.0668 44.526 43.8354 43.6111 44.9943 42.4522C46.1533 41.2933 47.3731 37.3896 45.4213 34.7668C43.4695 32.144 40.3061 33.344 39.1995 34.7668C38.3455 35.8647 36.6564 37.7599 34.6434 35.917M23.7249 48.7346V47.2333M23.7244 44.3944L23.7249 43.0978M23.7249 23.7006L23.7244 22.48M23.7249 34.7668L23.7244 30.2535V26.7798M23.7244 30.2535L49.9818 14.7751C50.4538 14.4968 51.0618 14.6502 51.3454 15.119L52.4896 17.011C52.7724 17.4787 52.6274 18.0868 52.1639 18.3765L39.5433 26.2651C38.1063 27.0947 37.3938 27.7344 37.2418 29.1531C35.7724 30.3692 29.7434 33.803 28.2629 34.7668C26.9456 35.6243 24.6807 35.6585 23.7249 34.7668M23.7249 39.934V34.7668"

const OPTION_ICONS: Record<string, { d: string; viewBox: string }> = {
    "human": { viewBox: "0 0 50 50", d: "M36.9806 48.448V45.244C36.9806 42.3706 34.6512 40.0412 31.7777 40.0412H18.8066C15.9331 40.0412 13.6038 42.3706 13.6038 45.244V48.448M1 40.8296V37.993C1 35.1196 3.32938 32.7902 6.20282 32.7902H14.871M49 40.8296V37.993C49 35.1196 46.6706 32.7902 43.7972 32.7902H35.129M28.4488 7.44109H34.8821L34.8847 14.3312H28.4488V20.7671H21.5509V14.3312H15.1176L15.115 7.44109H21.5509V1H28.4488V7.44109ZM30.6453 30.7419C30.6453 33.8598 28.1178 36.3874 24.9998 36.3874C21.8819 36.3874 19.3544 33.8598 19.3544 30.7419C19.3544 27.6239 21.8819 25.0964 24.9998 25.0964C28.1178 25.0964 30.6453 27.6239 30.6453 30.7419ZM16.4201 24.0527C16.4201 26.6252 14.3347 28.7106 11.7623 28.7106C9.18977 28.7106 7.10436 26.6252 7.10436 24.0527C7.10436 21.4802 9.18977 19.3948 11.7623 19.3948C14.3347 19.3948 16.4201 21.4802 16.4201 24.0527ZM33.5799 24.0527C33.5799 26.6252 35.6653 28.7106 38.2378 28.7106C40.8102 28.7106 42.8956 26.6252 42.8956 24.0527C42.8956 21.4802 40.8102 19.3948 38.2378 19.3948C35.6653 19.3948 33.5799 21.4802 33.5799 24.0527Z" },
    "vet": { viewBox: "0 0 54 43", d: "M41.567 18.0054C39.952 15.1552 38.4317 7.7449 33.3965 4.13472C28.3614 0.524538 22.1861 0.144519 18.4809 2.42463C14.7758 4.70474 13.1606 7.55489 12.5905 10.595C8.79037 12.4951 3.1851 15.5353 1 16.7703C2.99532 20.0005 6.89075 24.2757 9.74064 24.4657C12.5905 24.6557 17.0557 23.0406 18.4809 25.1307C20.9453 28.7449 14.6809 33.2061 15.9159 41.9465M22.8513 4.13472C19.7161 8.21992 18.6711 14.5852 20.7612 20.5705C26.1764 20.5705 33.3965 16.2003 34.4418 10.595M15.4995 10.7245C16.3942 10.7245 16.9173 10.4396 17.1005 10.7245C17.3456 11.1056 17.0332 11.4644 16.2989 11.4644M47.2926 29.0226H52.9977L53 35.1328H47.2926V40.8403H41.1755V35.1328H35.4703L35.468 29.0226H41.1755V23.3106H47.2926V29.0226Z" },
    "quality-assurance": { viewBox: "0 0 54 52", d: "M43.9494 17.2777V11.3218L33.7754 1H6.86148C6.30919 1 5.86148 1.44771 5.86148 2V45.3602C5.86148 45.9125 6.30919 46.3602 6.86148 46.3602H42.9494C43.5017 46.3602 43.9494 45.9125 43.9494 45.3602V43.6022M33.7754 1V10.3218C33.7754 10.8741 34.2231 11.3218 34.7754 11.3218H43.9494M24.9788 11.9501H14.7685M14.7685 20.9823H30.8694M30.8694 26.7158H14.7685M14.7685 32.4493H30.8694M39.9609 29.4492L42.8575 31.9403L48.5928 26.2051M3.55011 5.36447H2C1.44772 5.36447 1 5.81218 1 6.36447V49.7877C1 50.34 1.44771 50.7877 38.1452 50.7877 39.1452 50.34 39.1452 49.7877V48.3573M43.9492 20.3312H36.0235C35.4712 20.3312 35.0235 20.7784 35.0153 21.3306C34.9696 24.3926 34.7577 28.2859 35.0235 30.1146C35.6275 34.2708 38.7102 39.3809 43.9492 40.8162C49.2081 39.2976 52.3464 33.9375 52.8749 30.1146C53.1279 28.2841 52.9261 24.3923 52.8826 21.3306C52.8748 20.7784 52.4271 20.3312 51.8749 20.3312H43.9492Z" },
    "msk-orthopedics": { viewBox: "0 0 54 50", d: SPINE_ICON_D },
    "obstetrics-gynecology": { viewBox: "0 0 54 50", d: SPINE_ICON_D },
    "general-imaging": { viewBox: "0 0 51 54", d: "M49.5075 30.7732V3C49.5075 1.89543 48.6121 1 47.5075 1H3C1.89543 1 1 1.89543 1 3V32.3743C1 33.4789 1.89543 34.3743 3 34.3743H44.192C47.1277 34.3743 49.5075 36.7541 49.5075 39.6898C49.5075 42.6255 47.1277 45.0053 44.192 45.0053H38.3204M40.7752 5.66341H45.6758M40.7752 9.19998H45.6758M21.8431 52.1786H17.3713C16.6675 52.1786 16.0065 51.813 15.6861 51.1864C14.5237 48.9131 14.2295 46.9961 14.1133 45.0791C14.2292 43.1668 14.5222 41.6237 15.6776 39.4512C16.008 38.8298 16.6675 38.4636 17.3713 38.4636H21.8431C22.4134 39.7242 24.6945 41.5551 26.2552 41.5551H36.9708C37.7174 41.5551 38.321 42.1604 38.321 42.907V47.7352C38.321 48.4818 37.7174 49.0871 36.9708 49.0871H26.2552C24.6945 49.0871 22.4134 50.918 21.8431 52.1786ZM21.8431 38.4636L21.8431 52.1786M9.57671 48.5032C8.09307 46.9041 8.01645 43.6605 9.57671 41.959M6.55711 50.6188C4.16197 48.0373 4.03828 42.8009 6.55711 40.0541M3.70659 53C0.209092 49.2303 0.0284708 41.5839 3.7066 37.5729M25.2541 10.9017C23.8095 10.9017 22.466 10.6986 21.0267 10.2508C20.1294 9.97156 19.1342 10.2578 18.6028 11.0329L11.1739 21.8687C10.5623 22.7607 10.7673 23.9851 11.6871 24.5538C16.3131 27.4141 21.3164 28.4558 25.2541 28.4558C29.1918 28.4558 34.1951 27.4141 38.8211 24.5539C39.7409 23.9851 39.9459 22.7607 39.3343 21.8687L31.9054 11.0329C31.374 10.2579 30.3788 9.97162 29.4815 10.2508C28.0422 10.6986 26.6987 10.9017 25.2541 10.9017Z" },
    "budget": { viewBox: "0 0 54 54", d: "M45.4377 21.1309V2.18346C45.4377 1.52985 44.9078 1 44.2542 1H7.56373C6.91013 1 6.38027 1.52985 6.38027 2.18346V14.8144M45.4377 21.1309H51.2282C51.8818 21.1309 52.4117 21.6608 52.4117 22.3144V49.513C52.4117 51.4388 50.8505 53 48.9247 53M45.4377 21.1309V49.513C45.4377 51.4388 46.9988 53 48.9247 53M48.9247 53H32.3046M12.9823 11.4965H38.4524M28.0108 20.572H38.4524M28.0108 29.7451H38.4524M30.3528 39.0158H38.4524M18.5975 28.6137L21.8866 22.3024C22.2972 21.5145 21.7256 20.572 20.8371 20.572H8.0227C7.12336 20.572 6.55266 21.5355 6.98486 22.3242L10.4315 28.6137M17.6216 37.7014C17.6216 36.6263 16.8551 35.2865 15.2281 35.2865H14.4944M14.4944 46.0058C17.6216 46.0058 17.6216 44.8251 17.5715 42.9156C17.5079 40.4873 15.2281 40.9969 13.4416 40.9969C11.6551 40.9969 10.9852 40.0581 10.9852 38.1827C10.9852 36.3073 12.2931 35.2865 13.6649 35.2865H14.4944M14.4944 46.0058C13.0269 46.0057 11.2085 46.0057 11.2085 44.187M14.4944 46.0058V47.7919M14.4944 35.2865V33.7552M1.01437 51.2506C1.22391 52.9361 2.32267 52.9998 3.5101 52.9998L25.4166 52.9997C26.604 52.9997 27.7028 52.936 27.9123 51.2506C28.1219 49.5651 26.0453 48.4505 26.0453 46.0058V38.1827C26.0452 32.8043 21.779 28.6395 17.0878 28.6395L11.8389 28.6395C7.14771 28.6395 2.88151 32.8043 2.88134 38.1827V46.0058C2.88134 48.4505 0.804821 49.5651 1.01437 51.2506Z" },
}

const COMPACT_ICONS: Record<string, string> = {
    "arrow": "M4 12h16m-6-6 6 6-6 6",
    "back": "M20 12H4m6-6-6 6 6 6",
    "check": "m5 12 4 4L19 6",
    "restart": "M4 4v6h6M4 10a8 8 0 1 1 0 5",
}

function ConfiguratorIcon({ kind }: { kind: string }) {
    const compact = kind in COMPACT_ICONS
    const icon = compact
        ? null
        : OPTION_ICONS[kind === "veterinary" ? "vet" : kind] ||
            OPTION_ICONS["general-imaging"]
    return (
        <svg
            viewBox={compact ? "0 0 24 24" : icon.viewBox}
            fill="none"
            stroke="currentColor"
            strokeWidth={compact ? 1.5 : 2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d={compact ? COMPACT_ICONS[kind] : icon.d} />
        </svg>
    )
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

interface SolutionConfiguratorProps {
    title: string
    subtitle: string
    presetSolution: string
    presetSpeciality: string
    matchPageSlug: boolean
    advisorName: string
    advisorImage?: { src: string; srcSet?: string; alt?: string }
    advisorEmail: string
    productBasePath: string
    maxResults: number
    accentColor: string
    textColor: string
    font: CSSProperties
    style?: CSSProperties
}

type QuestionId = "domain" | "spec" | "budget"
type StepId = QuestionId | "results" | "contact"

/**
 * Solution Configurator
 *
 * Medicine type -> Speciality -> Budget -> product recommendations. Dispatches
 * "meditron:enquiry" with a prefilled message for an on-page form
 * (see withEnquiryPrefill in this file); falls back to mailto.
 *
 * @framerSupportedLayoutWidth fill
 * @framerSupportedLayoutHeight auto
 */
export default function SolutionConfigurator(props: SolutionConfiguratorProps) {
    const {
        title = "Find your ultrasound system",
        subtitle = "Answer a few questions and we'll point you to the right device.",
        presetSolution = "ultrasound",
        presetSpeciality = "",
        matchPageSlug = false,
        advisorName = "Nikita Müller",
        advisorImage,
        advisorEmail = "nikita.mueller@meditron.ch",
        productBasePath = "/products",
        maxResults = 3,
        accentColor = NAVY,
        textColor = NAVY,
        font,
        style,
    } = props

    const { activeLocale } = useLocaleInfo()
    const lc = String(activeLocale?.code || "en").slice(0, 2).toLowerCase()
    currentLocale = lc === "de" || lc === "fr" || lc === "it" ? lc : "en"

    const headingRef = useRef<HTMLHeadingElement>(null)
    const previousStep = useRef<StepId | null>(null)
    const autoAdvanceTimer = useRef<number | null>(null)
    const isCanvas = RenderTarget.current() === RenderTarget.canvas

    const [, setTick] = useState(0)
    useEffect(() => {
        mountedOnce = true
        setTick(1)
    }, [])

    useEffect(
        () => () => {
            if (autoAdvanceTimer.current !== null)
                window.clearTimeout(autoAdvanceTimer.current)
        },
        [],
    )

    // String props can also arrive localized/mangled; keep the functional
    // ones sane.
    const safeEmail = /@/.test(advisorEmail)
        ? advisorEmail
        : "nikita.mueller@meditron.ch"
    const basePath = productBasePath.trim().startsWith("/")
        ? productBasePath.trim()
        : "/products"

    // Localized defaults for the title/subtitle props — a customized value
    // wins over the dictionary translation.
    const titleText = title === EN.wizardTitle ? tr("wizardTitle") : title
    const subtitleText = subtitle === EN.wizardSub ? tr("wizardSub") : subtitle

    const pageSlug = useMemo(() => {
        if (!matchPageSlug || typeof window === "undefined") return null
        const m = window.location.pathname.match(/\/solutions\/([^/?#]+)/)
        return m ? decodeURIComponent(m[1]).toLowerCase() : null
    }, [matchPageSlug])

    const effectiveSolution = pageSlug
        ? resolveSolution(pageSlug, false)
        : resolveSolution(presetSolution, true)

    const pool = useMemo(
        () =>
            PRODUCTS.filter(
                (p) =>
                    p.ptype === "system" &&
                    p.mob !== null &&
                    ELIGIBLE_SYSTEM_MOBILITY.includes(p.mob) &&
                    (!effectiveSolution || p.sol === effectiveSolution),
            ),
        [effectiveSolution],
    )

    const poolSpecs = useMemo(() => {
        const seen = new Set<string>()
        for (const p of pool) for (const s of p.specs) seen.add(s)
        return [...seen]
    }, [pool])

    const initialSpec = useMemo(() => {
        const v = (presetSpeciality || "").toLowerCase().trim()
        if (!v) return null
        const hit = poolSpecs.find(
            (s) =>
                s === v ||
                specTitle(s).toLowerCase() === v ||
                (SPECIALITY_TITLES[s] || "").toLowerCase() === v ||
                Object.values(SPEC_TITLES_L10N).some(
                    (m) => (m[s] || "").toLowerCase() === v,
                ),
        )
        return hit || null
    }, [presetSpeciality, poolSpecs])

    // A preset speciality implies its domain: "veterinary" → vet, anything
    // else → human.
    const initialDomain = initialSpec
        ? initialSpec === "veterinary"
            ? "vet"
            : "human"
        : null

    const [stepIdx, setStepIdx] = useState(0)
    const [answers, setAnswers] = useState<Answers>({
        domain: initialDomain,
        spec: initialSpec,
        budget: null,
    })

    const domainPool = useMemo(() => {
        if (answers.domain === "vet") return pool.filter(isVet)
        if (answers.domain === "human") return pool.filter((p) => !isVet(p))
        return pool
    }, [pool, answers.domain])

    const specOptions = useMemo(() => {
        const seen = new Set<string>()
        for (const p of domainPool) for (const s of p.specs) seen.add(s)
        return [...seen]
    }, [domainPool])

    const steps = useMemo<QuestionId[]>(() => {
        const list: QuestionId[] = []
        if (!initialDomain) list.push("domain")
        if (!initialSpec && answers.domain !== "vet") list.push("spec")
        list.push("budget")
        return list
    }, [initialDomain, initialSpec, answers.domain])

    useEffect(() => {
        if (initialSpec && !answers.spec) {
            setAnswers((a) => ({
                ...a,
                spec: initialSpec,
                domain: a.domain || initialDomain,
            }))
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [initialSpec])

    const step: StepId =
        stepIdx > steps.length
            ? "contact"
            : stepIdx >= steps.length
              ? "results"
              : steps[stepIdx]
    const resultsMode = step === "results"
    useEffect(() => {
        if (
            previousStep.current !== null &&
            previousStep.current !== step &&
            !isCanvas
        ) {
            headingRef.current?.focus({ preventScroll: true })
        }
        previousStep.current = step
    }, [step, isCanvas])

    // Announce wizard completion so on-page enquiry forms (wrapped with
    // withEnquiryReveal) can fade in once results are shown and fade back
    // out if the user navigates away from the results step.
    useEffect(() => {
        if (typeof window === "undefined" || isCanvas) return
        window.dispatchEvent(
            new CustomEvent("meditron:wizard-state", {
                detail: {
                    completed: resultsMode || step === "contact",
                    contact: step === "contact",
                },
            }),
        )
    }, [resultsMode, step, isCanvas])

    const scored = useMemo(
        () => (resultsMode ? matchProducts(domainPool, answers) : []),
        [resultsMode, domainPool, answers],
    )
    const limit = Math.min(3, Math.max(1, Math.floor(maxResults || 3)))
    const results = scored.slice(0, limit)

    const clearAutoAdvance = () => {
        if (autoAdvanceTimer.current !== null) {
            window.clearTimeout(autoAdvanceTimer.current)
            autoAdvanceTimer.current = null
        }
    }
    const goNext = () => {
        clearAutoAdvance()
        setStepIdx((i) => Math.min(i + 1, steps.length))
    }
    const goBack = () => {
        clearAutoAdvance()
        setStepIdx((i) => Math.max(i - 1, 0))
    }
    const restart = () => {
        clearAutoAdvance()
        setAnswers({
            domain: initialDomain,
            spec: initialSpec,
            budget: null,
        })
        setStepIdx(0)
    }

    const pickSingle = (key: QuestionId, value: string) => {
        if (isCanvas) return
        setAnswers((a) => ({
            ...a,
            [key]: value,
            ...(key === "domain" && a.domain !== value ? { spec: null } : {}),
        }))
        clearAutoAdvance()
        autoAdvanceTimer.current = window.setTimeout(() => {
            autoAdvanceTimer.current = null
            setStepIdx((i) => Math.min(i + 1, steps.length))
        }, 180)
    }
    const skip = () => {
        if (isCanvas || step === "results") return
        setAnswers((a) => ({
            ...a,
            [step]: null,
            ...(step === "domain" ? { spec: null } : {}),
        }))
        goNext()
    }

    // -- enquiry hand-off ----------------------------------------------------

    const buildMessage = () => {
        const lines: string[] = [tr("enquiryIntro"), ""]
        if (answers.domain)
            lines.push(
                tr("enquiryDomain") + ": " + tr("domain_" + answers.domain),
            )
        if (answers.spec)
            lines.push(tr("enquirySpec") + ": " + specTitle(answers.spec))
        if (answers.budget)
            lines.push(
                tr("enquiryBudget") +
                    ": " +
                    tr("budget_" + keySlug(answers.budget)),
            )
        const top = results.map((p) => p.name)
        if (top.length)
            lines.push("", tr("enquiryMatches") + ": " + top.join(", "))
        lines.push("", tr("enquiryTail") + ":")
        return lines.join(String.fromCharCode(10))
    }

    const sendRequirements = () => {
        const message = buildMessage()
        if (typeof window === "undefined") return
        const hasForm = Boolean(document.querySelector("[data-sc-enquiry]"))
        if (hasForm) {
            setStepIdx(steps.length + 1)
            window.dispatchEvent(
                new CustomEvent("meditron:enquiry", { detail: { message } }),
            )
            window.setTimeout(() => {
                const target =
                    document.querySelector("[data-sc-form-slot]") ||
                    document.querySelector("[data-sc-enquiry]")
                if (target)
                    target.scrollIntoView({ behavior: "smooth", block: "center" })
            }, 80)
            return
        }
        window.location.href =
            "mailto:" +
            safeEmail +
            "?subject=" +
            encodeURIComponent("Solution Configurator enquiry") +
            "&body=" +
            encodeURIComponent(message)
    }

    // Container queries follow the embedded component width, including Framer's canvas.
    const canContinue = step !== "results" && Boolean(answers[step])
    const progressSteps: StepId[] = [...steps, "results", "contact"]
    const answerLabel = (id: StepId) => {
        if (id === "domain")
            return answers.domain
                ? tr("domain_" + answers.domain)
                : tr("skipped")
        if (id === "spec")
            return answers.spec ? specTitle(answers.spec) : tr("skipped")
        if (id === "budget")
            return answers.budget
                ? tr("budget_" + keySlug(answers.budget))
                : tr("skipped")
        return ""
    }
    const option = (
        key: QuestionId,
        value: string,
        label: string,
        hint: string,
        icon: string,
    ) => (
        <button
            type="button"
            key={value}
            className="sc-option"
            aria-pressed={answers[key] === value}
            onClick={() => pickSingle(key, value)}
        >
            <ConfiguratorIcon kind={icon} />
            <span className="sc-option-label">{label}</span>
            <span className="sc-option-hint">{hint}</span>
        </button>
    )
    const questionKey =
        step === "domain" ? "qDomain" : step === "spec" ? "qSpec" : "qBudget"
    const orderedSpecs = HUMAN_SPECIALITY_OPTIONS.filter((s) =>
        specOptions.includes(s),
    )
    const portrait =
        advisorImage?.src ||
        (advisorName === "Nikita Müller" ? ADVISOR_IMAGE : "")

    if (pool.length === 0) {
        return isCanvas ? (
            <div style={{ fontFamily: FONT_FAMILY, padding: 32, ...style }}>
                Solution Configurator has no products for this solution yet.
            </div>
        ) : null
    }

    return (
        <section
            className="sc-root"
            style={
                {
                    position: "relative",
                    width: "100%",
                    minWidth: 0,
                    color: textColor,
                    fontFamily: font?.fontFamily || FONT_FAMILY,
                    ...style,
                    "--sc-accent": accentColor,
                    "--sc-text": textColor,
                } as CSSProperties
            }
        >
            <header className="sc-header">
                <h2>
                    {titleText === EN.wizardTitle ? (
                        <>
                            Find your
                            <br />
                            ultrasound system
                        </>
                    ) : (
                        titleText
                    )}
                </h2>
                <p>{subtitleText}</p>
            </header>
            <div className="sc-layout">
                <nav aria-label={tr("progress")} className="sc-progress">
                    <ol>
                        {progressSteps.map((id, i) => {
                            const complete = i < stepIdx
                            const active = id === step
                            return (
                                <li
                                    key={id}
                                    className={
                                        complete
                                            ? "is-complete"
                                            : active
                                              ? "is-active"
                                              : ""
                                    }
                                >
                                    <button
                                        type="button"
                                        className="sc-step"
                                        disabled={i >= stepIdx}
                                        aria-current={
                                            active ? "step" : undefined
                                        }
                                        onClick={() => {
                                            if (!isCanvas) {
                                                clearAutoAdvance()
                                                setStepIdx(i)
                                            }
                                        }}
                                    >
                                        <span className="sc-step-number">
                                            {complete ? (
                                                <ConfiguratorIcon kind="check" />
                                            ) : (
                                                i + 1
                                            )}
                                        </span>
                                        <span className="sc-step-copy">
                                            <span>{tr("step_" + id)}</span>
                                            {complete && (
                                                <small>{answerLabel(id)}</small>
                                            )}
                                        </span>
                                    </button>
                                </li>
                            )
                        })}
                    </ol>
                </nav>
                <div className="sc-content">
                    {step === "contact" ? null : resultsMode ? (
                        <>
                            <div className="sc-results-heading">
                                <div>
                                    <h3 tabIndex={-1} ref={headingRef}>
                                        {tr(
                                            scored.length
                                                ? "resultsTitle"
                                                : "noMatchesTitle",
                                        )}
                                    </h3>
                                    <p>
                                        {tr(
                                            scored.length
                                                ? "resultsSub"
                                                : "noMatchesBody",
                                        )}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    className="sc-button sc-restart"
                                    onClick={isCanvas ? undefined : restart}
                                >
                                    <ConfiguratorIcon kind="restart" />
                                    {tr("restart")}
                                </button>
                            </div>
                            <div className="sc-products">
                                {results.map((p) => {
                                    const detail = PRODUCT_PRESENTATION[p.slug]
                                    const description =
                                        detail?.descriptions[getLocale()] ||
                                        detail?.description ||
                                        ""
                                    const base =
                                        getLocale() === "en"
                                            ? basePath
                                            : PRODUCT_BASES[getLocale()] || basePath
                                    return (
                                        <a
                                            key={p.slug}
                                            href={
                                                isCanvas
                                                    ? undefined
                                                    : base + "/" + p.slug
                                            }
                                            className="sc-product"
                                        >
                                            <div className="sc-product-image">
                                                {detail?.image && (
                                                    <img
                                                        src={
                                                            detail.image +
                                                            "?scale-down-to=512"
                                                        }
                                                        alt={p.name}
                                                        loading="lazy"
                                                        width={320}
                                                        height={240}
                                                    />
                                                )}
                                            </div>
                                            <h4>{p.name}</h4>
                                            <p>{description}</p>
                                        </a>
                                    )
                                })}
                            </div>
                            <div className="sc-advisor">
                                <div className="sc-advisor-person">
                                    {portrait && (
                                        <img
                                            src={portrait}
                                            srcSet={advisorImage?.srcSet}
                                            alt=""
                                            width={48}
                                            height={48}
                                        />
                                    )}
                                    <strong>{advisorName}</strong>
                                </div>
                                <button
                                    type="button"
                                    className="sc-button sc-primary"
                                    onClick={
                                        isCanvas ? undefined : sendRequirements
                                    }
                                >
                                    {tr("cta")}
                                    <ConfiguratorIcon kind="arrow" />
                                </button>
                            </div>
                        </>
                    ) : (
                        <>
                            <h3 tabIndex={-1} ref={headingRef}>
                                {tr(questionKey)}
                            </h3>
                            <p className="sc-question-sub">
                                {tr(questionKey + "Sub")}
                            </p>
                            <div
                                className="sc-options"
                                role="group"
                                aria-label={tr(questionKey)}
                            >
                                {step === "domain" &&
                                    ["human", "vet"].map((d) =>
                                        option(
                                            "domain",
                                            d,
                                            tr("domain_" + d),
                                            tr("domain_" + d + "_hint"),
                                            d,
                                        ),
                                    )}
                                {step === "spec" &&
                                    orderedSpecs.map((s) => {
                                        const count = domainPool.filter((p) =>
                                            p.specs.includes(s),
                                        ).length
                                        return option(
                                            "spec",
                                            s,
                                            specTitle(s),
                                            count +
                                                " " +
                                                tr(
                                                    count === 1
                                                        ? "device"
                                                        : "devices",
                                                ),
                                            s,
                                        )
                                    })}
                                {step === "budget" &&
                                    BUDGET_OPTIONS.map((b) =>
                                        option(
                                            "budget",
                                            b,
                                            tr("budget_" + keySlug(b)),
                                            tr(
                                                "budget_" +
                                                    keySlug(b) +
                                                    "_hint",
                                            ),
                                            "budget",
                                        ),
                                    )}
                            </div>
                            <p className="sc-choice-hint">{tr("choose")}</p>
                            <div className="sc-nav">
                                <button
                                    type="button"
                                    className="sc-button sc-back"
                                    disabled={stepIdx === 0}
                                    onClick={isCanvas ? undefined : goBack}
                                >
                                    <ConfiguratorIcon kind="back" />
                                    {tr("back")}
                                </button>
                                {step === "budget" && (
                                    <button
                                        type="button"
                                        className="sc-skip"
                                        onClick={skip}
                                    >
                                        {tr("skip")}
                                    </button>
                                )}
                                <button
                                    type="button"
                                    className="sc-button sc-primary"
                                    disabled={!canContinue}
                                    onClick={isCanvas ? undefined : goNext}
                                >
                                    {tr("next")}
                                    <ConfiguratorIcon kind="arrow" />
                                </button>
                            </div>
                        </>
                    )}
                    <div
                        className="sc-form-slot"
                        data-sc-form-slot=""
                        hidden={step !== "contact"}
                    />
                </div>
            </div>
            <style>{`
                .sc-root { container-type: inline-size; box-sizing: border-box; }
                .sc-root *, .sc-root *::before, .sc-root *::after { box-sizing: border-box; }
                .sc-root button, .sc-root a { font: inherit; color: inherit; -webkit-tap-highlight-color: transparent; }
                .sc-root button { cursor: pointer; }
                .sc-root button:disabled { cursor: default; }
                .sc-root h2, .sc-root h3, .sc-root h4, .sc-root p { margin: 0; }
                .sc-header { text-align: center; margin: 0 auto 120px; }
                .sc-header h2 { font-family: ${DISPLAY_FONT_FAMILY}; font-size: 80px; font-weight: 500; line-height: 1.1; letter-spacing: -0.03em; }
                .sc-header p { font-size: 20px; line-height: 1.5; margin-top: 24px; }
                .sc-layout { display: grid; grid-template-columns: 240px minmax(0, 700px); gap: 52px; max-width: 992px; margin: auto; align-items: start; }
                .sc-progress ol { list-style: none; padding: 0; margin: 0; }
                .sc-progress li { position: relative; min-height: 80px; }
                .sc-progress li:not(:last-child)::after { content: ''; position: absolute; width: 1px; top: 40px; bottom: 0; left: 20px; border-left: 1px dashed #bcc3c9; }
                .sc-progress li.is-complete::after { border-left-style: solid; border-left-color: var(--sc-accent); }
                .sc-step { display: flex; align-items: flex-start; gap: 12px; padding: 0; border: 0; background: transparent; text-align: left; width: 100%; }
                .sc-step-number { flex-shrink: 0; width: 40px; height: 40px; border: 1px solid #d8dbdf; background: #faf9f9; color: #7c8793; display: flex; justify-content: center; align-items: center; border-radius: 50%; font-size: 16px; }
                .sc-step-number svg { width: 20px; height: 20px; }
                .is-active .sc-step-number, .is-complete .sc-step-number { background: var(--sc-accent); border-color: var(--sc-accent); color: white; }
                .sc-step-copy { display: flex; flex-direction: column; gap: 6px; padding-top: 10px; font-size: 16px; line-height: 1.25; color: #7c8793; overflow-wrap: anywhere; }
                .is-active .sc-step-copy, .is-complete .sc-step-copy { color: var(--sc-text); }
                .is-active .sc-step-copy > span { font-family: ${FONT_FAMILY_SEMIBOLD}; font-weight: 600; }
                .sc-step-copy small { font-size: 12px; line-height: 1.4; color: #687582; padding-bottom: 16px; }
                .sc-content { min-width: 0; }
                .sc-form-slot { width: 100%; min-width: 0; }
                .sc-content h3 { font-family: ${DISPLAY_FONT_FAMILY}; font-size: 30px; line-height: 1.3; letter-spacing: -0.03em; font-weight: 500; outline: none; }
                .sc-question-sub, .sc-results-heading p { margin-top: 20px !important; font-size: 16px; line-height: 1.5; }
                .sc-options { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 32px; margin-top: 40px; }
                .sc-option { position: relative; display: flex; flex-direction: column; align-items: flex-start; text-align: left; min-width: 0; min-height: 178px; padding: 32px; border: 1px solid transparent; border-radius: 16px; background: rgba(255,255,255,.86); transition: box-shadow .15s, border-color .15s; }
                .sc-option:hover { border-color: #d8d5d2; box-shadow: 0 5px 12px #102c470c; }
                .sc-option[aria-pressed=true] { border-color: var(--sc-accent); box-shadow: 0 0 0 1px var(--sc-accent), 0 5px 12px #102c470c; }
                .sc-option > svg { width: 52px; height: 52px; margin-bottom: 12px; }
                .sc-option-label { font-family: ${FONT_FAMILY_MEDIUM}; font-size: 20px; line-height: 1.3; letter-spacing: -.02em; font-weight: 500; }
                .sc-option-hint { margin-top: 8px; font-size: 14px; line-height: 1.4; }
                .sc-choice-hint { font-size: 12px; line-height: 1.5; margin-top: 16px !important; }
                .sc-nav { display: flex; align-items: center; gap: 24px; margin-top: 100px; }
                .sc-button { display: inline-flex; align-items: center; justify-content: center; gap: 12px; min-height: 60px; padding: 16px 28px; border: 2px solid var(--sc-accent); border-radius: 50px; background: transparent; font-size: 16px !important; line-height: 1.4 !important; }
                .sc-button svg { flex-shrink: 0; width: 24px; height: 24px; }
                .sc-nav .sc-button { min-width: 158px; }
                .sc-primary { background: var(--sc-accent); color: white !important; }
                .sc-primary:hover:not(:disabled) { filter: brightness(1.2); }
                .sc-button:disabled { opacity: .45; }
                .sc-skip { margin-left: auto; border: 0; background: transparent; padding: 12px 0; font-size: 16px !important; }
                .sc-root button:focus-visible, .sc-root a:focus-visible { outline: 2px solid var(--sc-accent); outline-offset: 5px; }
                .sc-results-heading { display: flex; justify-content: space-between; align-items: start; gap: 24px; margin-bottom: 36px; }
                .sc-results-heading p { margin-top: 10px !important; }
                .sc-restart { flex-shrink: 0; min-height: 44px; padding: 10px 20px; font-size: 14px !important; }
                .sc-restart svg { width: 20px; height: 20px; }
                .sc-products { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 40px 24px; }
                .sc-product { min-width: 0; text-decoration: none; }
                .sc-product-image { display: flex; align-items: center; justify-content: center; aspect-ratio: 4/3; background: #fff; border-radius: 16px; overflow: hidden; }
                .sc-product-image img { width: 100%; height: 100%; object-fit: contain; padding: 24px; transition: transform .2s; }
                .sc-product:hover img { transform: scale(1.04); }
                .sc-product h4 { font-family: ${FONT_FAMILY_MEDIUM}; font-size: 16px; line-height: 1.4; font-weight: 500; margin-top: 20px; }
                .sc-product p { margin-top: 4px; font-size: 14px; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
                .sc-product .sc-compat { margin-top: 6px; font-size: 12px; color: #687582; }
                .sc-more { display: flex; margin: 32px auto 0; min-height: 44px; font-size: 14px !important; }
                .sc-advisor { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-top: 80px; padding: 18px; border-radius: 60px; background: #fff; box-shadow: 0 4px 12px #102c4726; }
                .sc-advisor-person { display: flex; align-items: center; gap: 12px; padding-left: 16px; }
                .sc-advisor-person img { border-radius: 50%; object-fit: cover; flex-shrink: 0; }
                .sc-advisor-person strong { font-family: ${FONT_FAMILY_MEDIUM}; font-size: 20px; font-weight: 500; line-height: 1.3; }
                .sc-advisor .sc-button { font-size: 14px !important; padding: 14px 24px; }
                @container (max-width: 900px) {
                    .sc-header { margin-bottom: 80px; }
                    .sc-header h2 { font-size: 64px; }
                    .sc-layout { grid-template-columns: 180px minmax(0,1fr); gap: 32px; }
                    .sc-options { gap: 16px; }
                    .sc-option { padding: 24px; }
                    .sc-option-label { font-size: 18px; }
                    .sc-nav { gap: 16px; margin-top: 64px; flex-wrap: wrap; }
                    .sc-nav .sc-button { min-width: 120px; padding: 14px 20px; }
                    .sc-advisor { border-radius: 28px; flex-direction: column; align-items: stretch; }
                    .sc-advisor-person { padding: 0; }
                    .sc-results-heading { flex-wrap: wrap; }
                }
                @container (max-width: 600px) {
                    .sc-header { margin-bottom: 48px; }
                    .sc-header h2 { font-size: 42px; }
                    .sc-header p { font-size: 16px; margin-top: 20px; }
                    .sc-layout { display: flex; flex-direction: column; gap: 36px; }
                    .sc-progress { width: 100%; }
                    .sc-progress ol { display: grid; grid-template-columns: repeat(${progressSteps.length},minmax(0,1fr)); gap: 8px; }
                    .sc-progress li { min-height: 0; }
                    .sc-progress li:not(:last-child)::after { top: 17px; bottom: auto; left: 38px; width: calc(100% - 38px); border-left: 0; border-top: 1px dashed #bcc3c9; }
                    .sc-progress li.is-complete::after { border-top-style: solid; border-top-color: var(--sc-accent); }
                    .sc-step { flex-direction: column; gap: 8px; }
                    .sc-step-number { width: 34px; height: 34px; font-size: 14px; }
                    .sc-step-copy { padding-top: 0; font-size: 12px; line-height: 1.4; }
                    .sc-step-copy small { display: none; }
                    .sc-content { width: 100%; }
                    .sc-content h3 { font-size: 25px; }
                    .sc-question-sub { margin-top: 16px !important; font-size: 15px; }
                    .sc-options { margin-top: 28px; gap: 12px; }
                    .sc-option { padding: 20px 16px; min-height: 165px; border-radius: 14px; }
                    .sc-option > svg { width: 44px; height: 44px; }
                    .sc-option-label { font-size: 17px; }
                    .sc-option-hint { font-size: 12px; }
                    .sc-nav { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 40px; }
                    .sc-nav .sc-button { width: 100%; min-width: 0; min-height: 52px; }
                    .sc-skip { grid-row: 2; grid-column: 1 / -1; margin: 0; text-align: center; }
                    .sc-products { gap: 28px 16px; }
                    .sc-product-image img { padding: 12px; }
                    .sc-product h4 { margin-top: 12px; font-size: 15px; }
                    .sc-product p { font-size: 12px; }
                    .sc-advisor { margin-top: 48px; }
                    .sc-advisor .sc-button { white-space: normal; }
                }
                @container (max-width: 340px) { .sc-options, .sc-products { grid-template-columns: 1fr; } .sc-header h2 { font-size: 36px; } }
                @media (prefers-reduced-motion: reduce) { .sc-root *, .sc-root *::before, .sc-root *::after { transition: none !important; scroll-behavior: auto !important; } }
            `}</style>
        </section>
    )
}

addPropertyControls(SolutionConfigurator, {
    title: {
        type: ControlType.String,
        title: "Title",
        defaultValue: "Find your ultrasound system",
    },
    subtitle: {
        type: ControlType.String,
        title: "Subtitle",
        defaultValue:
            "Answer a few questions and we'll point you to the right device.",
        displayTextArea: true,
    },
    presetSolution: {
        type: ControlType.String,
        title: "Preset solution",
        defaultValue: "ultrasound",
    },
    presetSpeciality: {
        type: ControlType.String,
        title: "Preset speciality",
        defaultValue: "",
    },
    matchPageSlug: {
        type: ControlType.Boolean,
        title: "Match page solution",
        defaultValue: false,
    },
    advisorName: {
        type: ControlType.String,
        title: "Advisor name",
        defaultValue: "Nikita Müller",
    },
    advisorImage: { type: ControlType.ResponsiveImage, title: "Advisor photo" },
    advisorEmail: {
        type: ControlType.String,
        title: "Advisor email",
        defaultValue: "nikita.mueller@meditron.ch",
    },
    productBasePath: {
        type: ControlType.String,
        title: "Product base path",
        defaultValue: "/products",
    },
    maxResults: {
        type: ControlType.Number,
        title: "Max results",
        defaultValue: 3,
        min: 1,
        max: 3,
    },
    accentColor: {
        type: ControlType.Color,
        title: "Accent",
        defaultValue: NAVY,
    },
    textColor: { type: ControlType.Color, title: "Text", defaultValue: NAVY },
    font: {
        type: ControlType.Font,
        title: "Font",
        controls: "extended",
        defaultFontType: "sans-serif",
    },
})

// ---------------------------------------------------------------------------
// Override: attach to a native form (or its wrapper) that receives the
// wizard's prefilled message. Listens for "meditron:enquiry", marks itself
// with data-sc-enquiry so the CTA can find it, fills the first textarea.
// ---------------------------------------------------------------------------

export function withEnquiryPrefill(
    Component: ComponentType<any>,
): ComponentType<any> {
    return forwardRef<any, any>(function EnquiryPrefill(props, forwardedRef) {
        const localRef = useRef<HTMLElement | null>(null)
        const latestMessage = useRef("")
        const setRefs = (el: HTMLElement | null) => {
            localRef.current = el
            if (el) el.setAttribute("data-sc-enquiry", "")
            if (typeof forwardedRef === "function") forwardedRef(el)
            else if (forwardedRef) (forwardedRef as any).current = el
        }

        const resizeTextarea = (ta: HTMLTextAreaElement) => {
            ta.style.height = "auto"
            ta.style.height = Math.max(180, ta.scrollHeight + 2) + "px"
        }
        const scheduleTextareaResize = (ta: HTMLTextAreaElement) => {
            window.setTimeout(() => resizeTextarea(ta), 0)
            window.requestAnimationFrame(() => resizeTextarea(ta))
        }

        const fillMessage = (message: string) => {
            const el = localRef.current
            if (!el) return
            const ta = el.querySelector(
                "textarea",
            ) as HTMLTextAreaElement | null
            if (!ta || !message) return
            const setter = Object.getOwnPropertyDescriptor(
                window.HTMLTextAreaElement.prototype,
                "value",
            )?.set
            if (setter) {
                setter.call(ta, message)
                ta.dispatchEvent(new Event("input", { bubbles: true }))
            } else {
                ta.value = message
            }
            scheduleTextareaResize(ta)
        }

        useEffect(() => {
            const el = localRef.current
            if (!el) return
            el.setAttribute("data-sc-enquiry", "")

            const styleId = "meditron-enquiry-step-styles"
            if (!document.getElementById(styleId)) {
                const styleEl = document.createElement("style")
                styleEl.id = styleId
                styleEl.textContent = [
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell]{box-sizing:border-box;width:100%!important;max-width:100%!important;display:flex!important;flex-direction:column!important;gap:32px!important;font-family:'Graphik Trial Regular','Graphik Trial',sans-serif;color:#102C47}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] *,[data-sc-enquiry-shell][data-sc-enquiry-shell] *::before,[data-sc-enquiry-shell][data-sc-enquiry-shell] *::after{box-sizing:border-box}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell]>[data-framer-component-type='RichTextContainer']:first-child .framer-text{font-family:'Denim INK WD-TRIAL Medium','Denim INK WD-TRIAL Regular','Denim INK WD-TRIAL',sans-serif!important;font-size:30px!important;font-weight:500!important;line-height:1.3!important;letter-spacing:-.03em!important;color:#102C47!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form[data-sc-enquiry]{width:100%!important;max-width:100%!important;height:auto!important;min-height:0!important;display:flex!important;flex-direction:column!important;gap:24px!important;margin:0!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form label{width:100%!important;height:auto!important;min-height:0!important;display:flex!important;flex-direction:column!important;overflow:visible!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form label>[data-framer-component-type='RichTextContainer']{position:relative!important;top:auto!important;left:auto!important;right:auto!important;bottom:auto!important;transform:none!important;width:auto!important;height:auto!important;margin:0 0 8px 20px!important;padding:0!important;z-index:1!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form label p,[data-sc-enquiry-shell][data-sc-enquiry-shell] form label p span{font-family:'Graphik Trial Medium','Graphik Trial Regular','Graphik Trial',sans-serif!important;font-size:13px!important;font-weight:500!important;line-height:1.3!important;letter-spacing:-.01em!important;color:rgba(16,44,71,.78)!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form .framer-form-input-wrapper{width:100%!important;height:auto!important;min-height:60px!important;padding:0!important;border-radius:16px!important;background:rgba(255,255,255,.86)!important;overflow:hidden!important;-webkit-mask-image:none!important;mask-image:none!important;transition:box-shadow .15s ease}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form .framer-form-input-wrapper::after{border:1px solid #d8d5d2!important;border-radius:16px!important;transition:border-color .15s ease}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form label:has(textarea){height:auto!important;min-height:0!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form label:has(textarea) .framer-form-input-wrapper{height:auto!important;min-height:180px!important;flex:0 0 auto!important;align-items:stretch!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form label:has(textarea) textarea{flex:0 0 auto!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form .framer-form-input-wrapper:focus-within{box-shadow:0 0 0 1px #102C47,0 5px 12px rgba(16,44,71,.05)!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form .framer-form-input-wrapper:focus-within::after{border-color:#102C47!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form input,[data-sc-enquiry-shell][data-sc-enquiry-shell] form textarea{font-family:'Graphik Trial Regular','Graphik Trial',sans-serif!important;font-size:16px!important;font-weight:400!important;line-height:1.5!important;letter-spacing:-.01em!important;color:#102C47!important;caret-color:#102C47;padding:18px 20px!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form input{height:60px!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form textarea{display:block!important;width:100%!important;height:auto;min-height:180px!important;resize:vertical!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form input::placeholder,[data-sc-enquiry-shell][data-sc-enquiry-shell] form textarea::placeholder{color:rgba(16,44,71,.45)!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form button[type='submit']{width:auto!important;min-width:220px!important;height:60px!important;min-height:60px!important;align-self:flex-start;padding:0 28px!important;border:2px solid #102C47!important;border-radius:50px!important;background:#102C47!important;transition:filter .15s ease,opacity .15s ease}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form button[type='submit'] p,[data-sc-enquiry-shell][data-sc-enquiry-shell] form button[type='submit'] p span{font-family:'Graphik Trial Medium','Graphik Trial Regular','Graphik Trial',sans-serif!important;font-size:16px!important;font-weight:500!important;line-height:1.4!important;letter-spacing:0!important;color:#fff!important}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form button[type='submit'] [data-framer-name^='solar:']{filter:brightness(0) invert(1)}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form button[type='submit']:hover{filter:brightness(1.2)}",
                    "[data-sc-enquiry-shell][data-sc-enquiry-shell] form button[type='submit']:focus-visible{outline:2px solid #102C47!important;outline-offset:5px!important}",
                    "@media(max-width:600px){[data-sc-enquiry-shell][data-sc-enquiry-shell]{gap:24px!important}[data-sc-enquiry-shell][data-sc-enquiry-shell]>[data-framer-component-type='RichTextContainer']:first-child .framer-text{font-size:25px!important}[data-sc-enquiry-shell][data-sc-enquiry-shell] form[data-sc-enquiry]{gap:20px!important}[data-sc-enquiry-shell][data-sc-enquiry-shell] form input,[data-sc-enquiry-shell][data-sc-enquiry-shell] form textarea{padding-right:16px!important;padding-left:16px!important}[data-sc-enquiry-shell][data-sc-enquiry-shell] form label>[data-framer-component-type='RichTextContainer']{margin-left:16px!important}}"
                ].join(String.fromCharCode(10))
                document.head.appendChild(styleEl)
            }

            const onEnquiry = (e: Event) => {
                const detail = (e as CustomEvent).detail || {}
                const message = detail.message || ""
                latestMessage.current = message
                fillMessage(message)
            }
            const onInput = (e: Event) => {
                const target = e.target as HTMLTextAreaElement | null
                if (
                    target instanceof HTMLTextAreaElement &&
                    target.closest("[data-sc-enquiry]")
                ) {
                    scheduleTextareaResize(target)
                }
            }
            window.addEventListener("meditron:enquiry", onEnquiry)
            document.addEventListener("input", onInput, true)
            const firstTa = el.querySelector(
                "textarea",
            ) as HTMLTextAreaElement | null
            if (firstTa) scheduleTextareaResize(firstTa)

            return () => {
                window.removeEventListener("meditron:enquiry", onEnquiry)
                document.removeEventListener("input", onInput, true)
            }
        }, [])

        return <Component {...props} ref={setRefs} />
    })
}

/**
 * Reveal: keeps the wrapped frame hidden until the wizard on the same page
 * receives the advisor enquiry action, then fades it in; fades it out if the
 * wizard leaves results (Back / Start over). Applied to the enquiry form
 * card so the section only appears once the wizard is completed.
 *
 * Behaviour notes:
 * - On /solutions/<slug> pages for solutions other than "ultrasound" the
 *   frame stays hidden permanently.
 * - If no configurator (.sc-root) is mounted on the page, the frame is
 *   shown so the form still works when embedded on its own.
 * - On the Framer canvas the frame stays visible so it can be edited.
 */
export function withEnquiryReveal(
    Component: ComponentType<any>,
): ComponentType<any> {
    return forwardRef<any, any>(function EnquiryReveal(props, forwardedRef) {
        const localRef = useRef<HTMLElement | null>(null)
        const shownRef = useRef(false)
        const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null)
        const setRefs = (el: HTMLElement | null) => {
            localRef.current = el
            if (el) el.setAttribute("data-sc-enquiry-shell", "")
            if (typeof forwardedRef === "function") forwardedRef(el)
            else if (forwardedRef) (forwardedRef as any).current = el
        }

        const isCanvas = RenderTarget.current() === RenderTarget.canvas

        useEffect(() => {
            if (isCanvas) return
            const findSlot = () =>
                document.querySelector("[data-sc-form-slot]") as HTMLElement | null
            const first = findSlot()
            if (first) {
                setPortalTarget(first)
                return
            }
            const observer = new MutationObserver(() => {
                const target = findSlot()
                if (target) {
                    setPortalTarget(target)
                    observer.disconnect()
                }
            })
            observer.observe(document.documentElement, {
                childList: true,
                subtree: true,
            })
            return () => observer.disconnect()
        }, [isCanvas])

        const show = (el: HTMLElement) => {
            if (shownRef.current) return
            shownRef.current = true
            el.style.display = ""
            el.style.opacity = "0"
            el.style.transform = "translateY(12px)"
            const anim = el.animate(
                [
                    { opacity: 0, transform: "translateY(12px)" },
                    { opacity: 1, transform: "translateY(0)" },
                ],
                { duration: 350, easing: "ease-out" },
            )
            window.setTimeout(() => {
                if (!shownRef.current) return
                anim.cancel()
                el.style.opacity = ""
                el.style.transform = ""
            }, 450)
        }
        const hide = (el: HTMLElement) => {
            if (!shownRef.current) return
            shownRef.current = false
            const anim = el.animate([{ opacity: 1 }, { opacity: 0 }], {
                duration: 250,
                easing: "ease-in",
            })
            window.setTimeout(() => {
                if (shownRef.current) return
                anim.cancel()
                el.style.opacity = ""
                el.style.transform = ""
                el.style.display = "none"
            }, 300)
        }

        useLayoutEffect(() => {
            if (isCanvas) return
            const el = localRef.current
            if (!el) return
            if (portalTarget) {
                el.style.display = ""
                el.style.opacity = ""
                el.style.transform = ""
            } else {
                el.style.display = "none"
            }
        }, [isCanvas, portalTarget])

        useEffect(() => {
            if (isCanvas || portalTarget) return
            const el = localRef.current
            if (!el) return

            const m = window.location.pathname.match(/\/solutions\/([^/?#]+)/)
            if (m && decodeURIComponent(m[1]).toLowerCase() !== "ultrasound") {
                return
            }

            const onState = (e: Event) => {
                const completed = !!((e as CustomEvent).detail || {}).completed
                if (!completed) hide(el)
            }
            const onEnquiry = () => show(el)
            window.addEventListener("meditron:wizard-state", onState)
            window.addEventListener("meditron:enquiry", onEnquiry)

            const t = window.setTimeout(() => {
                if (!document.querySelector(".sc-root")) show(el)
            }, 400)

            return () => {
                window.clearTimeout(t)
                window.removeEventListener("meditron:wizard-state", onState)
                window.removeEventListener("meditron:enquiry", onEnquiry)
            }
        }, [isCanvas, portalTarget])

        const content = <Component {...props} ref={setRefs} />
        return !isCanvas && portalTarget
            ? createPortal(content, portalTarget)
            : content
    })
}
