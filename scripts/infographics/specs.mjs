// Text for the in-article infographics, taken from each article's own wording (content/_drafts/aN-<lang>.html).
// format: flow | tracks | matrix (see render.mjs). Rotate formats so two neighbouring articles never share one.
export const SPECS = [
  {
    n: 19, format: "flow", ground: "#F5F0E8", accent: "#2E6E8E",
    alt: {
      de: "Grafik: die neun Punkte der Checkliste für ein Ultraschallgerät in der Gynäkologie, in vier Schritten vom Bedarf zur Offerte",
      en: "Graphic: the nine checks for a gynaecology ultrasound system, in four steps from needs to quote",
      fr: "Graphique : les neuf points de la checklist pour un échographe en gynécologie, en quatre étapes du besoin à l'offre",
      it: "Grafico: i nove punti della checklist per un ecografo in ginecologia, in quattro passi dalle esigenze all'offerta",
    },
    langs: {
      de: {
        title: "Vom Bedarf zur Offerte: die neun Punkte", sub: "Checkliste für ein Ultraschallgerät in der gynäkologischen Praxis",
        phases: [
          { name: "Bedarf klären", items: [[1, "Untersuchungsmix und Volumen", "Bestimmt Geräteklasse, Schallköpfe und Pakete"], [2, "Bildqualität bei schwierigen Bedingungen", "Adipositas, späte Schwangerschaft, tiefe Strukturen"]] },
          { name: "Funktionen prüfen", items: [[3, "Automatisierte Messungen", "Vergleichbare Resultate zwischen Untersuchenden, kürzere Untersuchungen"], [4, "3D/4D und Volumen-Werkzeuge", "Fehlbildungsdiagnostik, Uterus, Bilder für die Eltern"], [5, "Schallköpfe", "Grösster Anteil am Preis; bestimmt, was Sie untersuchen können"]] },
          { name: "Praxisalltag", items: [[6, "Ergonomie und Raum", "Lange Schalltage, mehrere Untersuchende, Platz im Raum"], [7, "Anbindung", "DICOM zur Praxissoftware, Bilder ohne Umwege in die Akte"]] },
          { name: "Entscheiden", items: [[8, "Schulung und Service in der Schweiz", "Wer schult, wer repariert, wie schnell, in welcher Sprache"], [9, "Offerte und Finanzierung", "Kauf, Leasing oder Eintausch nebeneinander vergleichen"]] },
        ],
        close: "Entscheiden Sie nach einer Demo mit Ihren eigenen Fällen, nicht nach dem Datenblatt.",
        source: "Quelle: Meditron SA, Checkliste für die gynäkologische Praxis, Dezember 2026",
      },
      en: {
        title: "From needs to quote: the nine checks", sub: "Checklist for an ultrasound system in a gynaecology practice",
        phases: [
          { name: "Define your needs", items: [[1, "Mix and volume of examinations", "Decides the system class, probes and packages"], [2, "Image quality in difficult conditions", "Obesity, late pregnancy, deep structures"]] },
          { name: "Test the features", items: [[3, "Automated measurements", "Comparable results between examiners, shorter examinations"], [4, "3D/4D and volume tools", "Anomaly scanning, uterus, images for parents"], [5, "Probes", "Largest share of the price; decide what you can examine"]] },
          { name: "Daily practice", items: [[6, "Ergonomics and room", "Long scanning days, several examiners, space in the room"], [7, "Connectivity", "DICOM to the practice software, images straight into the patient record"]] },
          { name: "Decide", items: [[8, "Training and service in Switzerland", "Who trains, who repairs, how fast, in which language"], [9, "Quote and financing", "Compare purchase, leasing or trade-in side by side"]] },
        ],
        close: "Decide after a demo with your own cases, not from the data sheet.",
        source: "Source: Meditron SA, checklist for the gynaecology practice, December 2026",
      },
      fr: {
        title: "Du besoin à l'offre : les neuf points", sub: "Checklist pour un échographe au cabinet de gynécologie",
        phases: [
          { name: "Définir le besoin", items: [[1, "Éventail et volume d'examens", "Détermine la classe d'appareil, les sondes et les packs"], [2, "Qualité d'image en conditions difficiles", "Obésité, grossesse avancée, structures profondes"]] },
          { name: "Tester les fonctions", items: [[3, "Mesures automatisées", "Résultats comparables d'un examinateur à l'autre, examens plus courts"], [4, "3D/4D et outils volumiques", "Diagnostic des malformations, utérus, images pour les parents"], [5, "Sondes", "Plus grande part du prix; déterminent ce que vous pouvez examiner"]] },
          { name: "Pratique au cabinet", items: [[6, "Ergonomie et salle", "Longues journées d'échographie, plusieurs examinateurs, place dans la salle"], [7, "Connexion", "DICOM vers le logiciel de cabinet, images directement dans le dossier"]] },
          { name: "Décider", items: [[8, "Formation et service en Suisse", "Qui forme, qui répare, en combien de temps, dans quelle langue"], [9, "Offre et financement", "Comparer achat, leasing ou reprise côte à côte"]] },
        ],
        close: "Décidez après une démonstration avec vos propres cas, pas sur la fiche technique.",
        source: "Source : Meditron SA, checklist pour le cabinet de gynécologie, décembre 2026",
      },
      it: {
        title: "Dalle esigenze all'offerta: i nove punti", sub: "Checklist per un ecografo nello studio di ginecologia",
        phases: [
          { name: "Definire le esigenze", items: [[1, "Insieme e volume degli esami", "Determina la classe dell'apparecchio, le sonde e i pacchetti"], [2, "Qualità d'immagine in condizioni difficili", "Obesità, gravidanza avanzata, strutture profonde"]] },
          { name: "Verificare le funzioni", items: [[3, "Misurazioni automatizzate", "Risultati confrontabili tra esaminatori, esami più brevi"], [4, "3D/4D e strumenti volumetrici", "Diagnostica delle malformazioni, utero, immagini per i genitori"], [5, "Sonde", "Quota maggiore del prezzo; determinano cosa potete esaminare"]] },
          { name: "Pratica in studio", items: [[6, "Ergonomia e sala", "Lunghe giornate di ecografie, più esaminatori, spazio nella sala"], [7, "Collegamento", "DICOM verso il software dello studio, immagini direttamente nella cartella"]] },
          { name: "Decidere", items: [[8, "Formazione e assistenza in Svizzera", "Chi forma, chi ripara, in quanto tempo, in quale lingua"], [9, "Offerta e finanziamento", "Confrontare acquisto, leasing o permuta fianco a fianco"]] },
        ],
        close: "Decidete dopo una demo con i vostri casi, non sulla scheda tecnica.",
        source: "Fonte: Meditron SA, checklist per lo studio di ginecologia, dicembre 2026",
      },
    },
  },
  {
    n: 21, format: "tracks", ground: "#E9F1EF", accent: "#2C7A6B",
    alt: {
      de: "Grafik: Leber-Elastographie am Samsung R20, Steifigkeit und Fett in einer Untersuchung bis zum Bericht",
      en: "Graphic: liver elastography on the Samsung R20, stiffness and fat in one examination through to the report",
      fr: "Graphique : élastographie du foie sur le Samsung R20, rigidité et graisse dans un même examen jusqu'au rapport",
      it: "Grafico: elastografia epatica sul Samsung R20, rigidità e grasso in un solo esame fino al referto",
    },
    langs: {
      de: {
        title: "Die Leber an einer Konsole: Steifigkeit und Fett", sub: "Was der Samsung R20 in einer Untersuchung misst",
        top: ["Geführte Standardebenen", "Live LiverAssist"],
        lanes: [
          { name: "Steifigkeit", steps: [["Scherwellen-Elastographie", "S-Shearwave Imaging"], ["Messregion sichtbar im B‑Bild", "Gefässe und Artefakte meiden"], ["Wert in m/s oder kPa", "Messung dokumentiert"]] },
          { name: "Fett", steps: [["Dämpfung und Streuung", "TAI, TSI"], ["Fettquantifizierung", "Deep-USFF"], ["Ein Wert für den Fettanteil", "vergleichbar über die Zeit"]] },
        ],
        end: ["Messwerte ohne Abtippen in RIS und PACS", "DICOM"],
        side: "Fokale Läsion: weitere Abklärung mit Kontrastmittel-Ultraschall am selben Gerät (MV-CEUS TOA)",
        source: "Quelle: Samsung R20 auf meditron.ch und Samsung Produktmaterial, Dezember 2026",
      },
      en: {
        title: "The liver on one console: stiffness and fat", sub: "What the Samsung R20 measures in one examination",
        top: ["Guided standard planes", "Live LiverAssist"],
        lanes: [
          { name: "Stiffness", steps: [["Shear wave elastography", "S-Shearwave Imaging"], ["Measurement region visible in B-mode", "Avoid vessels and artefacts"], ["Value in m/s or kPa", "Measurement documented"]] },
          { name: "Fat", steps: [["Attenuation and scatter", "TAI, TSI"], ["Fat quantification", "Deep-USFF"], ["One value for the fat content", "Comparable over time"]] },
        ],
        end: ["Measurements into RIS and PACS without retyping", "DICOM"],
        side: "Focal lesion: further assessment with contrast-enhanced ultrasound on the same system (MV-CEUS TOA)",
        source: "Source: Samsung R20 on meditron.ch and Samsung product material, December 2026",
      },
      fr: {
        title: "Le foie sur une console : rigidité et graisse", sub: "Ce que le Samsung R20 mesure en un seul examen",
        top: ["Plans standard guidés", "Live LiverAssist"],
        lanes: [
          { name: "Rigidité", steps: [["Élastographie par ondes de cisaillement", "S-Shearwave Imaging"], ["Région de mesure visible en mode B", "Éviter vaisseaux et artefacts"], ["Valeur en m/s ou kPa", "Mesure documentée"]] },
          { name: "Graisse", steps: [["Atténuation et diffusion", "TAI, TSI"], ["Quantification de la graisse", "Deep-USFF"], ["Une valeur pour la part de graisse", "Comparable dans le temps"]] },
        ],
        end: ["Valeurs dans le RIS et le PACS sans ressaisie", "DICOM"],
        side: "Lésion focale : bilan par échographie de contraste sur le même appareil (MV-CEUS TOA)",
        source: "Source : Samsung R20 sur meditron.ch et documentation Samsung, décembre 2026",
      },
      it: {
        title: "Il fegato su una console: rigidità e grasso", sub: "Cosa misura il Samsung R20 in un solo esame",
        top: ["Piani standard guidati", "Live LiverAssist"],
        lanes: [
          { name: "Rigidità", steps: [["Elastografia a onde di taglio", "S-Shearwave Imaging"], ["Regione di misura visibile in B-mode", "Evitare vasi e artefatti"], ["Valore in m/s o kPa", "Misura documentata"]] },
          { name: "Grasso", steps: [["Attenuazione e diffusione", "TAI, TSI"], ["Quantificazione del grasso", "Deep-USFF"], ["Un valore per la quota di grasso", "Confrontabile nel tempo"]] },
        ],
        end: ["Valori in RIS e PACS senza ricopiarli", "DICOM"],
        side: "Lesione focale: approfondimento con ecografia con mezzo di contrasto sullo stesso apparecchio (MV-CEUS TOA)",
        source: "Fonte: Samsung R20 su meditron.ch e materiale Samsung, dicembre 2026",
      },
    },
  },
  {
    n: 23, format: "matrix", ground: "#EEEBF4", accent: "#5B4E9A",
    alt: {
      de: "Grafik: welcher Schallkopf für welche Gefässe, linear, konvex oder Sektor, für die Dopplersonographie mit dem Samsung V8",
      en: "Graphic: which probe for which vessels, linear, convex or sector, for Doppler ultrasound with the Samsung V8",
      fr: "Graphique : quelle sonde pour quels vaisseaux, linéaire, convexe ou sectorielle, pour l'écho-Doppler avec le Samsung V8",
      it: "Grafico: quale sonda per quali vasi, lineare, convessa o settoriale, per l'ecografia Doppler con il Samsung V8",
    },
    langs: {
      de: {
        title: "Welcher Schallkopf für welche Gefässe", sub: "Dopplersonographie mit dem Samsung V8: linear, konvex, Sektor",
        cols: ["Linear", "Konvex", "Sektor"],
        rows: [["Karotiden", 0], ["Schilddrüse", 0], ["Periphere Arterien und Venen", 0], ["Bauchaorta", 1], ["Nierengefässe", 1], ["Pfortader", 1], ["Herz", 2], ["Tiefe Gefässe", 2]],
        note: "Die meisten Praxen starten mit linear und konvex und ergänzen je nach Patientengut.",
        source: "Quelle: Samsung V8 und S-Vue-Schallköpfe auf meditron.ch, Dezember 2026",
      },
      en: {
        title: "Which probe for which vessels", sub: "Doppler ultrasound with the Samsung V8: linear, convex, sector",
        cols: ["Linear", "Convex", "Sector"],
        rows: [["Carotids", 0], ["Thyroid", 0], ["Peripheral arteries and veins", 0], ["Abdominal aorta", 1], ["Renal vessels", 1], ["Portal vein", 1], ["Heart", 2], ["Deep vessels", 2]],
        note: "Most practices start with linear and convex and add more depending on their patient mix.",
        source: "Source: Samsung V8 and S-Vue probes on meditron.ch, December 2026",
      },
      fr: {
        title: "Quelle sonde pour quels vaisseaux", sub: "Écho-Doppler avec le Samsung V8 : linéaire, convexe, sectorielle",
        cols: ["Linéaire", "Convexe", "Sectorielle"],
        rows: [["Carotides", 0], ["Thyroïde", 0], ["Artères et veines périphériques", 0], ["Aorte abdominale", 1], ["Vaisseaux rénaux", 1], ["Veine porte", 1], ["Cœur", 2], ["Vaisseaux profonds", 2]],
        note: "La plupart des cabinets commencent avec une linéaire et une convexe, puis complètent selon leur patientèle.",
        source: "Source : Samsung V8 et sondes S-Vue sur meditron.ch, décembre 2026",
      },
      it: {
        title: "Quale sonda per quali vasi", sub: "Ecografia Doppler con il Samsung V8: lineare, convessa, settoriale",
        cols: ["Lineare", "Convessa", "Settoriale"],
        rows: [["Carotidi", 0], ["Tiroide", 0], ["Arterie e vene periferiche", 0], ["Aorta addominale", 1], ["Vasi renali", 1], ["Vena porta", 1], ["Cuore", 2], ["Vasi profondi", 2]],
        note: "La maggior parte degli studi inizia con lineare e convessa e completa in base alla propria casistica.",
        source: "Fonte: Samsung V8 e sonde S-Vue su meditron.ch, dicembre 2026",
      },
    },
  },
];
