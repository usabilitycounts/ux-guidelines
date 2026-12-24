// UX Guidelines — chrome translations (loaded only when ux-lang is not 'en').
// Card body content remains English in this pass; titles, taglines, subtitles,
// menus, section labels, and meta labels are localized.
(() => {
  const CHROME = {
    fr: {
      // citing, copying, sharing a list, and reading offline
      "Cite this page": "Citer cette page", "Copy as Markdown": "Copier en Markdown", "Close citations": "Fermer les citations", "This page": "Cette page",
      "Original source": "Source originale", "Key source": "Source de référence", "No single paper started this idea, but this is a good one to cite.": "Aucun article n’est à lui seul à l’origine de cette idée, mais celui-ci est une bonne référence à citer.", "This idea has no single original source. See Further Reading on the page for where to start.": "Cette idée n’a pas de source originale unique. Consultez « Pour aller plus loin » sur la page pour savoir par où commencer.",
      "Open the source": "Ouvrir la source", "Copy": "Copier", "Copy link to list": "Copier le lien vers la liste", "Shared bookmarks": "Favoris partagés",
      "Someone shared these pages with you. Save them to keep them in your own bookmarks.": "Quelqu’un a partagé ces pages avec vous. Enregistrez-les pour les garder dans vos favoris.", "Save to my bookmarks": "Enregistrer dans mes favoris", "Offline reading": "Lecture hors ligne", "Pages you have opened can be read without a connection. Save the rest to read everything offline.": "Les pages que vous avez ouvertes se lisent sans connexion. Enregistrez les autres pour tout lire hors ligne.",
      "Save all pages": "Enregistrer toutes les pages", "Saving pages": "Enregistrement des pages :", "Every page is saved on this device.": "Toutes les pages sont enregistrées sur cet appareil.", "Remove saved pages": "Supprimer les pages enregistrées",
      "Install the app": "Installer l’application", "On an iPhone or iPad, use Share, then Add to Home Screen.": "Sur iPhone ou iPad, touchez Partager, puis Sur l’écran d’accueil.", "The pages could not be saved. Check your connection and try again.": "Les pages n’ont pas pu être enregistrées. Vérifiez votre connexion et réessayez.", "Sharing bookmarks": "Partager des favoris",
      "Copy link to list, in your bookmarks, puts every page you have saved into one link. Whoever opens it sees the list and can save it to their own bookmarks.": "Dans vos favoris, « Copier le lien vers la liste » réunit toutes les pages enregistrées dans un seul lien. La personne qui l’ouvre voit la liste et peut l’ajouter à ses propres favoris.", "Citing and copying": "Citer et copier", "The quotation mark beside a page title opens citations in APA, MLA, and BibTeX, for the page and for the work behind it. The document icon beside it copies the page as Markdown, and the same icon on an illustration copies that card.": "Le guillemet à côté du titre ouvre des citations aux formats APA, MLA et BibTeX, pour la page et pour le travail qui en est à l’origine. L’icône de document voisine copie la page en Markdown, et la même icône sur une illustration copie cette carte.", "Pages you have opened can be read without a connection. Settings can save every page, and most browsers can install the site as an app.": "Les pages que vous avez ouvertes se lisent sans connexion. Les réglages permettent de toutes les enregistrer, et la plupart des navigateurs peuvent installer le site comme une application.",
      // names read by screen readers
      "Open menu": "Ouvrir le menu", "Close menu": "Fermer le menu", "Search the site": "Rechercher sur le site", "Search results": "Résultats de recherche", "Close settings": "Fermer les réglages", "Close help": "Fermer l’aide", "Bookmark this page": "Ajouter cette page aux favoris", "Share this page": "Partager cette page", "Close bookmarks": "Fermer les favoris", "Results": "Résultats", "Skip to content": "Aller au contenu", "View": "Vue", "Months": "Mois", "(opens in a new tab)": "(s’ouvre dans un nouvel onglet)", "On": "Activés", "Off": "Désactivés", "On this page": "Sur cette page", "Alphabetical navigation": "Navigation alphabétique", "Menu": "Menu",
      "The Law": "La loi", "The Model": "Le modèle", "The Effect": "L’effet", "The Threshold": "Le seuil", "The Research": "La recherche", "The Principle": "Le principe", "The Principles": "Les principes", "The Paradox": "Le paradoxe", "The Heuristics": "Les heuristiques", "The Guidelines": "Les directives", "The Framework": "Le cadre", "The Illusion": "L’illusion", "The Theory": "La théorie", "The Measure": "La mesure", "The Bias": "Le biais", "Settings": "Réglages", "Theme": "Thème", "Language": "Langue", "Font Size": "Taille du texte", "Save": "Enregistrer", "Cancel": "Annuler", "Light": "Clair", "Dark": "Sombre", "Beige": "Beige", "Blue": "Bleu", "Related": "Voir aussi", "Sister Sites": "Sites associés", "Recently viewed": "Vus récemment", "Bookmarked": "Favoris", "No bookmarks yet": "Aucun favori pour l’instant", "Copy link": "Copier le lien", "Copied": "Copié", "Copy page list": "Copier la liste des pages", "Search UX Guidelines with NotebookLM": "Explorez UX Guidelines avec NotebookLM", "Ask questions in plain language and get answers from the guidelines, with sources.": "Posez vos questions et obtenez des réponses tirées des recommandations, avec leurs sources.", "Open in NotebookLM": "Ouvrir dans NotebookLM", "Email": "E-mail", "Search": "Rechercher", "Site": "Site", "Navigate": "Naviguer", "Home": "Accueil", "About": "À propos", "Glossary": "Glossaire", "People": "Personnalités", "Site Map": "Plan du site",
      "Start Here": "Commencez Ici", "Compose Pages": "Composer Les Pages", "Explain Data": "Expliquer Les Données", "Shape Choices": "Orienter Les Choix", "Design Controls": "Concevoir Les Contrôles", "Retain Users": "Fidéliser Les Utilisateurs", "Build Systems": "Construire Des Systèmes", "Apply Standards": "Appliquer Les Normes", "Also on the site": "Aussi sur le site", "Expand all": "Tout déplier", "Collapse all": "Tout replier", "Task Type": "Type De Tâche", "Page Type": "Type De Page", "Landing Pages": "Pages D’Accueil", "Forms": "Formulaires", "Tables": "Tableaux", "Detail Pages": "Pages De Détail", "Dashboards": "Tableaux De Bord", "Other": "Autres", "The people, plans, and decisions behind the product, rather than any one screen.": "Les personnes, les plans et les décisions derrière le produit, plutôt qu’un écran en particulier.", "Navigation": "Navigation", "Flows": "Parcours", "Every Page": "Toutes Les Pages", "Copy SVG": "Copier le SVG", "Copy PNG": "Copier le PNG", "Chat": "Chat", "The rules that apply to every screen, from the first prototype to the shipped product.": "Les règles qui s’appliquent à chaque écran, du premier prototype au produit livré.", "First impressions, trust, and the pitch, judged in the fraction of a second before reading.": "Première impression, confiance et promesse, jugées en une fraction de seconde avant toute lecture.", "Asking for input without losing people, keeping the effort small and the errors forgiving.": "Demander des informations sans perdre l’utilisateur, en limitant l’effort et en pardonnant les erreurs.", "Scanning, comparing, and finding the row, where density and hierarchy matter more than decoration.": "Parcourir, comparer et trouver la ligne, où densité et hiérarchie comptent plus que l’ornement.", "One thing, fully explained, with depth available but never dumped on the reader at once.": "Une seule chose, pleinement expliquée, avec la profondeur disponible mais jamais imposée d’emblée.", "Status at a glance, honestly measured, so the numbers guide attention instead of skewing it.": "L’état en un coup d’œil, mesuré honnêtement, pour guider l’attention sans fausser les chiffres.", "Getting around without getting lost, with easy targets and labels people already know.": "Se déplacer sans se perdre, avec des cibles faciles à atteindre et des libellés connus de tous.", "Multi-step journeys that get finished, where momentum, memory, and a clear ending decide completion.": "Des parcours en plusieurs étapes menés à terme, portés par l’élan, la mémoire et une fin claire.", "Chat interfaces and AI copilots, where people weigh how much to trust the machine.": "Interfaces de chat et copilotes IA, où l’utilisateur juge la confiance à accorder à la machine.", "Where the eye goes and why, and how structure decides what gets seen first.": "Où va le regard, et pourquoi la structure décide de ce qui est vu en premier.", "Making information effortless to absorb, so understanding costs the reader as little as possible.": "Rendre l’information facile à absorber, pour que comprendre coûte le moins possible au lecteur.", "Shaping decisions people can actually make, without the paralysis that too many options bring.": "Façonner des décisions vraiment prenables, sans la paralysie qu’apportent des options trop nombreuses.", "Targets, feedback, and forgiving controls, tuned to how hands and attention actually behave.": "Cibles, retours et commandes tolérantes, réglés sur le comportement réel des mains et de l’attention.", "Delight, memory, and habit — the reasons people return long after the first visit.": "Plaisir, mémoire et habitude — les raisons du retour bien après la première visite.", "The laws behind the architecture, governing how teams, systems, and estimates really behave.": "Les lois derrière l’architecture, qui régissent équipes, systèmes et estimations.", "The canonical checklists and standards that settle arguments and keep quality from drifting.": "Les référentiels et standards qui tranchent les débats et empêchent la qualité de dériver.", "Back to top": "Haut de page", "Help": "Aide", "Keyboard shortcuts": "Raccourcis clavier", "Browsing": "Parcourir", "Searching": "Rechercher", "Reference pages": "Pages de référence", "Copying illustrations": "Copier les illustrations", "Bookmarks": "Favoris", "Keys": "Touches", "Action": "Action", "then": "puis", "(By Year page)": "(page Par année)", "Focus search": "Aller à la recherche", "Show keyboard shortcuts": "Afficher les raccourcis clavier", "Open or close the menu": "Ouvrir ou fermer le menu", "Open or close bookmarks": "Ouvrir ou fermer les favoris", "Open or close settings": "Ouvrir ou fermer les réglages", "Go to the home page": "Aller à l’accueil", "Go to People": "Aller aux Personnalités", "Go to By Year": "Aller à Par année", "Next page": "Page suivante", "Previous page": "Page précédente", "Expand all sections": "Développer toutes les sections", "Collapse all sections": "Réduire toutes les sections", "Close menus, panels, and search": "Fermer les menus, panneaux et la recherche", "The home page lists every guideline two ways: Page Type groups them by the screen you are designing, Task Type by what you are trying to do. The menu (☰) offers the same two views on every page. Your choice is remembered.": "La page d’accueil présente chaque recommandation de deux façons : Type de page les regroupe selon l’écran que vous concevez, Type de tâche selon ce que vous cherchez à faire. Le menu (☰) propose les deux mêmes vues sur chaque page. Votre choix est mémorisé.", "Search matches page titles, the cards on each page, people, and glossary terms as you type. Pick a result to open it, or press Enter to open the first match.": "La recherche porte sur les titres de pages, les cartes de chaque page, les personnalités et les termes du glossaire au fil de la saisie. Choisissez un résultat pour l’ouvrir, ou appuyez sur Entrée pour ouvrir le premier.", "Each page opens with the origin of the idea and the law stated plainly, followed by cards showing how to apply it, a section on AI interfaces, and further reading. Chips on a card link to the most relevant neighboring page.": "Chaque page s’ouvre sur l’origine de l’idée et l’énoncé de la loi, suivis de cartes montrant comment l’appliquer, d’une section sur les interfaces IA et de lectures complémentaires. Les pastilles d’une carte renvoient vers la page voisine la plus pertinente.", "Hover any illustration for a copy button that places it on your clipboard as an SVG, named after its card, ready for Figma or a document.": "Survolez une illustration pour afficher un bouton de copie qui la place dans le presse-papiers en SVG, nommée d’après sa carte, prête pour Figma ou un document.", "The bookmark button beside a page title keeps the page in this browser only. Open your list from the bookmark icon in the top bar, where you can revisit or remove pages.": "Le bouton favori à côté du titre conserve la page dans ce navigateur uniquement. Ouvrez votre liste depuis l’icône favori de la barre supérieure pour y revenir ou retirer des pages.", "Choose a theme, language, and font size, or turn keyboard shortcuts off. Changes apply when you save; a new language opens the same page at its translated address.": "Choisissez un thème, une langue et une taille de texte, ou désactivez les raccourcis clavier. Les changements s’appliquent à l’enregistrement ; une nouvelle langue ouvre la même page à son adresse traduite.", "Page": "Page", "Section": "Section", "Clear all": "Tout effacer", "Remove bookmark": "Retirer le favori", "No bookmarks yet. Use the bookmark button beside any page title to save it here.": "Aucun favori pour l’instant. Utilisez le bouton favori à côté du titre d’une page pour l’enregistrer ici.", "Results for “{q}”": "Résultats pour « {q} »", "Pages": "Pages", "Sections": "Sections", "No results found": "Aucun résultat", "Clear search": "Effacer la recherche", "The Ratio": "Le rapport", "The Rule": "La règle", "The Pattern": "Le schéma", "The Problem": "Le problème", "When to Use": "Quand l’utiliser", "How to Use": "Comment l’utiliser", "Reading and Attention": "Lecture et attention", "Visual Design": "Design visuel", "Heuristics and Principles": "Heuristiques et principes", "Cognitive Laws": "Lois cognitives",
      "Further Reading": "Pour aller plus loin", "Where to go": "Où aller", "Origin": "Origine", "The Universal Set": "Le socle universel", "Designing with Icons": "Concevoir avec des icônes",
      "The Four Principles": "Les quatre principes", "Key Success Criteria": "Critères de succès clés", "The Founders of the Laws": "Les fondateurs des lois",
      "Cited Along the Way": "Cités en chemin", "About This Site": "À propos de ce site", "Elsewhere": "Ailleurs", "Comparison": "Comparaison",
      "Relationship": "Relation", "Distribution": "Distribution", "Composition": "Composition", "Grid Systems": "Systèmes de grille", "Visual Hierarchy": "Hiérarchie visuelle",
      "Watch for": "À surveiller", "Use when": "À utiliser quand", "Best for": "Idéal pour", "Coined by": "Formulé par", "Source": "Source", "Test": "Test",
      "Avoid when": "À éviter quand", "In practice": "En pratique", "Implication": "Implication", "Means": "Signifie", "Effect": "Effet", "Context": "Contexte",
      "Shift": "Évolution", "Examples": "Exemples", "Pattern": "Modèle", "Risk": "Risque", "Counter": "Contre-mesure", "Lives": "Se place", "Defined": "Définition",
      "Pairs with": "S’associe à", "Fix": "Correctif", "Apply": "Appliquer", "Rule": "Règle", "Tactic": "Tactique", "Don't": "À ne pas faire", "Audience": "Audience",
      "Recognition": "Reconnaissance", "Show": "Montrer", "Avoid": "Éviter", "Cost": "Coût", "Tactics": "Tactiques", "Result": "Résultat", "Failure mode": "Mode d’échec",
      "Lever": "Levier", "Always": "Toujours", "Goal": "Objectif", "Fails when": "Échoue quand", "Across": "À travers", "Principle": "Principe", "Surface": "Surface",
      "Skip": "Ignorer", "Design for": "Concevoir pour", "Place here": "Placer ici", "Why": "Pourquoi", "Tools": "Outils", "Then": "Ensuite", "Original": "Original",
      "Guidelines": "Recommandations", "Default": "Défaut", "Symptoms": "Symptômes", "Symptom": "Symptôme", "Upside": "Avantage", "Contains": "Contient",
      "Channels": "Canaux", "Built from": "Construit à partir de", "Apply to": "Appliquer à", "Question": "Question", "Use": "Utiliser", "Prefer": "Préférer", "Catches": "Détecte"
    },
    de: {
      // citing, copying, sharing a list, and reading offline
      "Cite this page": "Diese Seite zitieren", "Copy as Markdown": "Als Markdown kopieren", "Close citations": "Zitate schließen", "This page": "Diese Seite",
      "Original source": "Originalquelle", "Key source": "Wichtigste Quelle", "No single paper started this idea, but this is a good one to cite.": "Diese Idee geht nicht auf eine einzelne Arbeit zurück, aber diese eignet sich gut zum Zitieren.", "This idea has no single original source. See Further Reading on the page for where to start.": "Diese Idee hat keine einzelne Originalquelle. Einen Einstieg bietet die weiterführende Literatur auf der Seite.",
      "Open the source": "Quelle öffnen", "Copy": "Kopieren", "Copy link to list": "Link zur Liste kopieren", "Shared bookmarks": "Geteilte Lesezeichen",
      "Someone shared these pages with you. Save them to keep them in your own bookmarks.": "Jemand hat diese Seiten mit Ihnen geteilt. Speichern Sie sie, um sie in Ihren eigenen Lesezeichen zu behalten.", "Save to my bookmarks": "In meinen Lesezeichen speichern", "Offline reading": "Offline lesen", "Pages you have opened can be read without a connection. Save the rest to read everything offline.": "Bereits geöffnete Seiten können Sie ohne Verbindung lesen. Speichern Sie die übrigen, um alles offline zu lesen.",
      "Save all pages": "Alle Seiten speichern", "Saving pages": "Seiten werden gespeichert:", "Every page is saved on this device.": "Alle Seiten sind auf diesem Gerät gespeichert.", "Remove saved pages": "Gespeicherte Seiten entfernen",
      "Install the app": "App installieren", "On an iPhone or iPad, use Share, then Add to Home Screen.": "Tippen Sie auf dem iPhone oder iPad auf „Teilen“ und dann auf „Zum Home-Bildschirm“.", "The pages could not be saved. Check your connection and try again.": "Die Seiten konnten nicht gespeichert werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.", "Sharing bookmarks": "Lesezeichen teilen",
      "Copy link to list, in your bookmarks, puts every page you have saved into one link. Whoever opens it sees the list and can save it to their own bookmarks.": "„Link zur Liste kopieren“ in Ihren Lesezeichen fasst alle gespeicherten Seiten in einem Link zusammen. Wer ihn öffnet, sieht die Liste und kann sie in den eigenen Lesezeichen speichern.", "Citing and copying": "Zitieren und kopieren", "The quotation mark beside a page title opens citations in APA, MLA, and BibTeX, for the page and for the work behind it. The document icon beside it copies the page as Markdown, and the same icon on an illustration copies that card.": "Das Anführungszeichen neben einem Seitentitel öffnet Zitate in APA, MLA und BibTeX, für die Seite und für die Arbeit dahinter. Das Dokumentsymbol daneben kopiert die Seite als Markdown, und dasselbe Symbol auf einer Illustration kopiert die jeweilige Karte.", "Pages you have opened can be read without a connection. Settings can save every page, and most browsers can install the site as an app.": "Bereits geöffnete Seiten können Sie ohne Verbindung lesen. In den Einstellungen lassen sich alle Seiten speichern, und die meisten Browser können die Website als App installieren.",
      // names read by screen readers
      "Open menu": "Menü öffnen", "Close menu": "Menü schließen", "Search the site": "Website durchsuchen", "Search results": "Suchergebnisse", "Close settings": "Einstellungen schließen", "Close help": "Hilfe schließen", "Bookmark this page": "Diese Seite als Lesezeichen speichern", "Share this page": "Diese Seite teilen", "Close bookmarks": "Lesezeichen schließen", "Results": "Ergebnisse", "Skip to content": "Zum Inhalt springen", "View": "Ansicht", "Months": "Monate", "(opens in a new tab)": "(öffnet in einem neuen Tab)", "On": "Ein", "Off": "Aus", "On this page": "Auf dieser Seite", "Alphabetical navigation": "Alphabetische Navigation", "Menu": "Menü",
      "The Law": "Das Gesetz", "The Model": "Das Modell", "The Effect": "Der Effekt", "The Threshold": "Die Schwelle", "The Research": "Die Forschung", "The Principle": "Das Prinzip", "The Principles": "Die Prinzipien", "The Paradox": "Das Paradox", "The Heuristics": "Die Heuristiken", "The Guidelines": "Die Richtlinien", "The Framework": "Das Framework", "The Illusion": "Die Täuschung", "The Theory": "Die Theorie", "The Measure": "Das Satzmaß", "The Bias": "Die Verzerrung", "Recently viewed": "Zuletzt angesehen", "Bookmarked": "Gemerkt", "No bookmarks yet": "Noch keine Lesezeichen", "Copy link": "Link kopieren", "Copied": "Kopiert", "Copy page list": "Seitenliste kopieren", "Search UX Guidelines with NotebookLM": "UX Guidelines mit NotebookLM durchsuchen", "Ask questions in plain language and get answers from the guidelines, with sources.": "Stellen Sie Fragen und erhalten Sie Antworten aus den Richtlinien, mit Quellenangaben.", "Open in NotebookLM": "In NotebookLM öffnen", "Email": "E-Mail", "Search": "Suchen", "Site": "Website", "Navigate": "Navigieren", "Home": "Start", "About": "Über", "Glossary": "Glossar", "People": "Personen", "Site Map": "Sitemap",
      "Start Here": "Hier Starten", "Compose Pages": "Seiten Komponieren", "Explain Data": "Daten Erklären", "Shape Choices": "Entscheidungen Lenken", "Design Controls": "Bedienelemente Gestalten", "Retain Users": "Nutzer Binden", "Build Systems": "Systeme Bauen", "Apply Standards": "Standards Anwenden", "Also on the site": "Außerdem auf der Website", "Expand all": "Alle aufklappen", "Collapse all": "Alle einklappen", "Task Type": "Aufgabentyp", "Page Type": "Seitentyp", "Landing Pages": "Landingpages", "Forms": "Formulare", "Tables": "Tabellen", "Detail Pages": "Detailseiten", "Dashboards": "Dashboards", "Other": "Sonstiges", "The people, plans, and decisions behind the product, rather than any one screen.": "Die Menschen, Pläne und Entscheidungen hinter dem Produkt statt eines bestimmten Bildschirms.", "Navigation": "Navigation", "Flows": "Abläufe", "Every Page": "Jede Seite", "Copy SVG": "SVG kopieren", "Copy PNG": "PNG kopieren", "Chat": "Chat", "The rules that apply to every screen, from the first prototype to the shipped product.": "Die Regeln, die für jeden Screen gelten, vom ersten Prototyp bis zum fertigen Produkt.", "First impressions, trust, and the pitch, judged in the fraction of a second before reading.": "Erster Eindruck, Vertrauen und Versprechen, beurteilt im Bruchteil einer Sekunde vor dem Lesen.", "Asking for input without losing people, keeping the effort small and the errors forgiving.": "Eingaben erfragen, ohne Nutzer zu verlieren, mit wenig Aufwand und nachsichtigen Fehlern.", "Scanning, comparing, and finding the row, where density and hierarchy matter more than decoration.": "Scannen, vergleichen und die Zeile finden, wo Dichte und Hierarchie mehr zählen als Dekoration.", "One thing, fully explained, with depth available but never dumped on the reader at once.": "Eine Sache, vollständig erklärt, mit Tiefe auf Abruf, aber nie alles auf einmal.", "Status at a glance, honestly measured, so the numbers guide attention instead of skewing it.": "Status auf einen Blick, ehrlich gemessen, damit Zahlen die Aufmerksamkeit lenken statt sie zu verzerren.", "Getting around without getting lost, with easy targets and labels people already know.": "Sich zurechtfinden, ohne sich zu verlieren, mit leicht treffbaren Zielen und bekannten Bezeichnungen.", "Multi-step journeys that get finished, where momentum, memory, and a clear ending decide completion.": "Mehrstufige Abläufe, die abgeschlossen werden, getragen von Schwung, Erinnerung und klarem Ende.", "Chat interfaces and AI copilots, where people weigh how much to trust the machine.": "Chat-Oberflächen und KI-Copiloten, bei denen Menschen abwägen, wie sehr sie der Maschine trauen.", "Where the eye goes and why, and how structure decides what gets seen first.": "Wohin der Blick geht, und wie Struktur entscheidet, was zuerst gesehen wird.", "Making information effortless to absorb, so understanding costs the reader as little as possible.": "Informationen mühelos erfassbar machen, damit Verstehen die Lesenden möglichst wenig kostet.", "Shaping decisions people can actually make, without the paralysis that too many options bring.": "Entscheidungen gestalten, die man treffen kann, ohne die Lähmung durch zu viele Optionen.", "Targets, feedback, and forgiving controls, tuned to how hands and attention actually behave.": "Ziele, Feedback und fehlertolerante Bedienung, abgestimmt auf reale Hände und Aufmerksamkeit.", "Delight, memory, and habit — the reasons people return long after the first visit.": "Freude, Erinnerung und Gewohnheit – die Gründe, lange nach dem ersten Besuch zurückzukehren.", "The laws behind the architecture, governing how teams, systems, and estimates really behave.": "Die Gesetze hinter der Architektur, die Teams, Systeme und Schätzungen bestimmen.", "The canonical checklists and standards that settle arguments and keep quality from drifting.": "Die maßgeblichen Checklisten und Standards, die Streit beenden und Qualität sichern.", "Back to top": "Nach oben", "Settings": "Einstellungen", "Theme": "Design", "Language": "Sprache", "Font Size": "Schriftgröße", "Save": "Speichern", "Cancel": "Abbrechen", "Light": "Hell", "Dark": "Dunkel", "Beige": "Beige", "Blue": "Blau", "Related": "Verwandt", "Sister Sites": "Schwesterseiten", "Help": "Hilfe", "Keyboard shortcuts": "Tastenkürzel", "Browsing": "Stöbern", "Searching": "Suchen", "Reference pages": "Referenzseiten", "Copying illustrations": "Illustrationen kopieren", "Bookmarks": "Lesezeichen", "Keys": "Tasten", "Action": "Aktion", "then": "dann", "(By Year page)": "(Seite Nach Jahr)", "Focus search": "Suche fokussieren", "Show keyboard shortcuts": "Tastenkürzel anzeigen", "Open or close the menu": "Menü öffnen oder schließen", "Open or close bookmarks": "Lesezeichen öffnen oder schließen", "Open or close settings": "Einstellungen öffnen oder schließen", "Go to the home page": "Zur Startseite", "Go to People": "Zu Personen", "Go to By Year": "Zu Nach Jahr", "Next page": "Nächste Seite", "Previous page": "Vorherige Seite", "Expand all sections": "Alle Abschnitte aufklappen", "Collapse all sections": "Alle Abschnitte zuklappen", "Close menus, panels, and search": "Menüs, Panels und Suche schließen", "The home page lists every guideline two ways: Page Type groups them by the screen you are designing, Task Type by what you are trying to do. The menu (☰) offers the same two views on every page. Your choice is remembered.": "Die Startseite zeigt jede Richtlinie auf zwei Arten: Seitentyp ordnet sie nach dem Screen, den Sie gestalten, Aufgabentyp nach dem, was Sie erreichen wollen. Das Menü (☰) bietet dieselben zwei Ansichten auf jeder Seite. Ihre Wahl wird gemerkt.", "Search matches page titles, the cards on each page, people, and glossary terms as you type. Pick a result to open it, or press Enter to open the first match.": "Die Suche findet Seitentitel, die Karten jeder Seite, Personen und Glossarbegriffe während der Eingabe. Wählen Sie ein Ergebnis, um es zu öffnen, oder drücken Sie die Eingabetaste für den ersten Treffer.", "Each page opens with the origin of the idea and the law stated plainly, followed by cards showing how to apply it, a section on AI interfaces, and further reading. Chips on a card link to the most relevant neighboring page.": "Jede Seite beginnt mit dem Ursprung der Idee und dem Gesetz in einfachen Worten, gefolgt von Karten zur Anwendung, einem Abschnitt zu KI-Oberflächen und weiterführender Lektüre. Chips auf einer Karte führen zur passendsten Nachbarseite.", "Hover any illustration for a copy button that places it on your clipboard as an SVG, named after its card, ready for Figma or a document.": "Fahren Sie über eine Illustration, um einen Kopierknopf zu sehen, der sie als SVG in die Zwischenablage legt, benannt nach ihrer Karte, bereit für Figma oder ein Dokument.", "The bookmark button beside a page title keeps the page in this browser only. Open your list from the bookmark icon in the top bar, where you can revisit or remove pages.": "Der Lesezeichen-Knopf neben einem Seitentitel merkt sich die Seite nur in diesem Browser. Öffnen Sie Ihre Liste über das Lesezeichen-Symbol in der oberen Leiste, um Seiten erneut aufzurufen oder zu entfernen.", "Choose a theme, language, and font size, or turn keyboard shortcuts off. Changes apply when you save; a new language opens the same page at its translated address.": "Wählen Sie Design, Sprache und Schriftgröße oder schalten Sie die Tastenkürzel aus. Änderungen gelten nach dem Speichern; eine neue Sprache öffnet dieselbe Seite unter ihrer übersetzten Adresse.", "Page": "Seite", "Section": "Bereich", "Clear all": "Alle löschen", "Remove bookmark": "Lesezeichen entfernen", "No bookmarks yet. Use the bookmark button beside any page title to save it here.": "Noch keine Lesezeichen. Nutzen Sie den Lesezeichen-Knopf neben einem Seitentitel, um die Seite hier zu speichern.", "Results for “{q}”": "Ergebnisse für „{q}“", "Pages": "Seiten", "Sections": "Abschnitte", "No results found": "Keine Ergebnisse", "Clear search": "Suche löschen", "The Ratio": "Das Verhältnis", "The Rule": "Die Regel", "The Pattern": "Das Muster", "The Problem": "Das Problem", "When to Use": "Wann anwenden", "How to Use": "Wie anwenden", "Reading and Attention": "Lesen und Aufmerksamkeit", "Visual Design": "Visuelles Design", "Heuristics and Principles": "Heuristiken und Prinzipien", "Cognitive Laws": "Kognitive Gesetze",
      "Further Reading": "Weiterführende Literatur", "Where to go": "Wohin jetzt", "Origin": "Ursprung", "The Universal Set": "Der universelle Satz", "Designing with Icons": "Gestalten mit Icons",
      "The Four Principles": "Die vier Prinzipien", "Key Success Criteria": "Zentrale Erfolgskriterien", "The Founders of the Laws": "Die Begründer der Gesetze",
      "Cited Along the Way": "Unterwegs zitiert", "About This Site": "Über diese Website", "Elsewhere": "Anderswo", "Comparison": "Vergleich",
      "Relationship": "Beziehung", "Distribution": "Verteilung", "Composition": "Zusammensetzung", "Grid Systems": "Rastersysteme", "Visual Hierarchy": "Visuelle Hierarchie",
      "Watch for": "Achtung", "Use when": "Verwenden wenn", "Best for": "Am besten für", "Coined by": "Geprägt von", "Source": "Quelle", "Test": "Test",
      "Avoid when": "Vermeiden wenn", "In practice": "In der Praxis", "Implication": "Folge", "Means": "Bedeutet", "Effect": "Wirkung", "Context": "Kontext",
      "Shift": "Wandel", "Examples": "Beispiele", "Pattern": "Muster", "Risk": "Risiko", "Counter": "Gegenmittel", "Lives": "Sitzt", "Defined": "Definiert",
      "Pairs with": "Passt zu", "Fix": "Lösung", "Apply": "Anwenden", "Rule": "Regel", "Tactic": "Taktik", "Don't": "Nicht tun", "Audience": "Zielgruppe",
      "Recognition": "Wiedererkennung", "Show": "Zeigen", "Avoid": "Vermeiden", "Cost": "Kosten", "Tactics": "Taktiken", "Result": "Ergebnis", "Failure mode": "Fehlermodus",
      "Lever": "Hebel", "Always": "Immer", "Goal": "Ziel", "Fails when": "Scheitert wenn", "Across": "Über", "Principle": "Prinzip", "Surface": "Sichtbar machen",
      "Skip": "Überspringen", "Design for": "Gestalten für", "Place here": "Hier platzieren", "Why": "Warum", "Tools": "Werkzeuge", "Then": "Dann", "Original": "Original",
      "Guidelines": "Richtlinien", "Default": "Standard", "Symptoms": "Symptome", "Symptom": "Symptom", "Upside": "Vorteil", "Contains": "Enthält",
      "Channels": "Kanäle", "Built from": "Aufgebaut aus", "Apply to": "Anwenden auf", "Question": "Frage", "Use": "Verwenden", "Prefer": "Bevorzugen", "Catches": "Erkennt"
    },
    sv: {
      // citing, copying, sharing a list, and reading offline
      "Cite this page": "Citera den här sidan", "Copy as Markdown": "Kopiera som Markdown", "Close citations": "Stäng citaten", "This page": "Den här sidan",
      "Original source": "Originalkälla", "Key source": "Viktigaste källan", "No single paper started this idea, but this is a good one to cite.": "Ingen enskild artikel ligger bakom idén, men den här är bra att citera.", "This idea has no single original source. See Further Reading on the page for where to start.": "Idén har ingen enskild originalkälla. Se Läs mer på sidan för att veta var du kan börja.",
      "Open the source": "Öppna källan", "Copy": "Kopiera", "Copy link to list": "Kopiera länk till listan", "Shared bookmarks": "Delade bokmärken",
      "Someone shared these pages with you. Save them to keep them in your own bookmarks.": "Någon har delat de här sidorna med dig. Spara dem för att behålla dem bland dina egna bokmärken.", "Save to my bookmarks": "Spara i mina bokmärken", "Offline reading": "Läsa offline", "Pages you have opened can be read without a connection. Save the rest to read everything offline.": "Sidor som du har öppnat går att läsa utan anslutning. Spara resten för att läsa allt offline.",
      "Save all pages": "Spara alla sidor", "Saving pages": "Sparar sidor:", "Every page is saved on this device.": "Alla sidor är sparade på enheten.", "Remove saved pages": "Ta bort sparade sidor",
      "Install the app": "Installera appen", "On an iPhone or iPad, use Share, then Add to Home Screen.": "På en iPhone eller iPad trycker du på Dela och sedan på Lägg till på hemskärmen.", "The pages could not be saved. Check your connection and try again.": "Sidorna kunde inte sparas. Kontrollera anslutningen och försök igen.", "Sharing bookmarks": "Dela bokmärken",
      "Copy link to list, in your bookmarks, puts every page you have saved into one link. Whoever opens it sees the list and can save it to their own bookmarks.": "”Kopiera länk till listan” bland dina bokmärken samlar alla sparade sidor i en enda länk. Den som öppnar länken ser listan och kan spara den bland sina egna bokmärken.", "Citing and copying": "Citera och kopiera", "The quotation mark beside a page title opens citations in APA, MLA, and BibTeX, for the page and for the work behind it. The document icon beside it copies the page as Markdown, and the same icon on an illustration copies that card.": "Citattecknet bredvid en sidtitel öppnar källhänvisningar i APA, MLA och BibTeX, för sidan och för arbetet bakom den. Dokumentikonen bredvid kopierar sidan som Markdown, och samma ikon på en illustration kopierar det kortet.", "Pages you have opened can be read without a connection. Settings can save every page, and most browsers can install the site as an app.": "Sidor som du har öppnat går att läsa utan anslutning. I inställningarna kan du spara alla sidor, och de flesta webbläsare kan installera webbplatsen som en app.",
      // names read by screen readers
      "Open menu": "Öppna menyn", "Close menu": "Stäng menyn", "Search the site": "Sök på webbplatsen", "Search results": "Sökresultat", "Close settings": "Stäng inställningarna", "Close help": "Stäng hjälpen", "Bookmark this page": "Bokmärk den här sidan", "Share this page": "Dela den här sidan", "Close bookmarks": "Stäng bokmärkena", "Results": "Resultat", "Skip to content": "Hoppa till innehållet", "View": "Vy", "Months": "Månader", "(opens in a new tab)": "(öppnas i en ny flik)", "On": "På", "Off": "Av", "On this page": "På den här sidan", "Alphabetical navigation": "Alfabetisk navigering", "Menu": "Meny",
      "The Law": "Lagen", "The Model": "Modellen", "The Effect": "Effekten", "The Threshold": "Tröskeln",
      "The Research": "Forskningen", "The Principle": "Principen", "The Principles": "Principerna", "The Paradox": "Paradoxen",
      "The Heuristics": "Heuristikerna", "The Guidelines": "Riktlinjerna", "The Framework": "Ramverket", "The Illusion": "Illusionen",
      "The Theory": "Teorin", "The Measure": "Satsbredden", "The Bias": "Biasen", "Recently viewed": "Senast visade",
      "Bookmarked": "Bokmärkta", "No bookmarks yet": "Inga bokmärken än", "Copy link": "Kopiera länk", "Copied": "Kopierat",
      "Copy page list": "Kopiera sidlista", "Search UX Guidelines with NotebookLM": "Sök i UX Guidelines med NotebookLM", "Ask questions in plain language and get answers from the guidelines, with sources.": "Ställ frågor med vanliga ord och få svar från riktlinjerna, med källor.", "Open in NotebookLM": "Öppna i NotebookLM",
      "Email": "E-post", "Search": "Sök", "Site": "Webbplats", "Navigate": "Navigera",
      "Home": "Start", "About": "Om", "Glossary": "Ordlista", "People": "Personer",
      "Site Map": "Webbplatskarta", "Start Here": "Börja här", "Compose Pages": "Komponera sidor", "Explain Data": "Förklara data",
      "Shape Choices": "Forma val", "Design Controls": "Designa kontroller", "Retain Users": "Behåll användare", "Build Systems": "Bygg system",
      "Apply Standards": "Tillämpa standarder", "Also on the site": "Även på webbplatsen", "Expand all": "Fäll ut alla", "Collapse all": "Fäll ihop alla",
      "Task Type": "Uppgiftstyp", "Page Type": "Sidtyp", "Landing Pages": "Landningssidor", "Forms": "Formulär",
      "Tables": "Tabeller", "Detail Pages": "Detaljsidor", "Dashboards": "Dashboards", "Other": "Övrigt",
      "The people, plans, and decisions behind the product, rather than any one screen.": "Människorna, planerna och besluten bakom produkten, snarare än en enskild skärm.", "Navigation": "Navigering", "Flows": "Flöden", "Every Page": "Alla sidor",
      "Copy SVG": "Kopiera SVG", "Copy PNG": "Kopiera PNG", "Chat": "Chatt", "The rules that apply to every screen, from the first prototype to the shipped product.": "Reglerna som gäller varje skärm, från den första prototypen till den färdiga produkten.",
      "First impressions, trust, and the pitch, judged in the fraction of a second before reading.": "Första intryck, förtroende och budskap, bedömda på bråkdelen av en sekund innan läsningen börjar.", "Asking for input without losing people, keeping the effort small and the errors forgiving.": "Be om uppgifter utan att tappa folk, med liten ansträngning och förlåtande felhantering.", "Scanning, comparing, and finding the row, where density and hierarchy matter more than decoration.": "Skumma, jämföra och hitta raden, där täthet och hierarki betyder mer än dekoration.", "One thing, fully explained, with depth available but never dumped on the reader at once.": "En sak, helt förklarad, med djup att tillgå men aldrig allt på en gång.",
      "Status at a glance, honestly measured, so the numbers guide attention instead of skewing it.": "Status i en blick, ärligt mätt, så att siffrorna styr uppmärksamheten i stället för att förvränga den.", "Getting around without getting lost, with easy targets and labels people already know.": "Hitta rätt utan att gå vilse, med lätta mål och etiketter som folk redan känner igen.", "Multi-step journeys that get finished, where momentum, memory, and a clear ending decide completion.": "Flöden i flera steg som blir klara, där fart, minne och ett tydligt slut avgör om de slutförs.", "Chat interfaces and AI copilots, where people weigh how much to trust the machine.": "Chattgränssnitt och AI-copiloter, där människor väger hur mycket de ska lita på maskinen.",
      "Where the eye goes and why, and how structure decides what gets seen first.": "Vart blicken går och varför, och hur strukturen avgör vad som syns först.", "Making information effortless to absorb, so understanding costs the reader as little as possible.": "Gör information lätt att ta till sig, så att förståelsen kostar läsaren så lite som möjligt.", "Shaping decisions people can actually make, without the paralysis that too many options bring.": "Forma beslut som folk faktiskt kan fatta, utan den förlamning som för många alternativ ger.", "Targets, feedback, and forgiving controls, tuned to how hands and attention actually behave.": "Mål, feedback och förlåtande kontroller, anpassade efter hur händer och uppmärksamhet faktiskt beter sig.",
      "Delight, memory, and habit — the reasons people return long after the first visit.": "Glädje, minne och vana – skälen till att folk kommer tillbaka långt efter första besöket.", "The laws behind the architecture, governing how teams, systems, and estimates really behave.": "Lagarna bakom arkitekturen, som styr hur team, system och uppskattningar verkligen beter sig.", "The canonical checklists and standards that settle arguments and keep quality from drifting.": "De etablerade checklistorna och standarderna som avgör diskussioner och håller kvaliteten stabil.", "Back to top": "Till toppen",
      "Settings": "Inställningar", "Theme": "Tema", "Language": "Språk", "Font Size": "Textstorlek",
      "Save": "Spara", "Cancel": "Avbryt", "Light": "Ljust", "Dark": "Mörkt",
      "Beige": "Beige", "Blue": "Blått", "Related": "Relaterat", "Sister Sites": "Systerwebbplatser",
      "Help": "Hjälp", "Keyboard shortcuts": "Kortkommandon", "Browsing": "Bläddra", "Searching": "Söka",
      "Reference pages": "Referenssidor", "Copying illustrations": "Kopiera illustrationer", "Bookmarks": "Bokmärken", "Keys": "Tangenter",
      "Action": "Åtgärd", "then": "sedan", "(By Year page)": "(sidan Per år)", "Focus search": "Gå till sökning",
      "Show keyboard shortcuts": "Visa kortkommandon", "Open or close the menu": "Öppna eller stäng menyn", "Open or close bookmarks": "Öppna eller stäng bokmärken", "Open or close settings": "Öppna eller stäng inställningar",
      "Go to the home page": "Gå till startsidan", "Go to People": "Gå till Personer", "Go to By Year": "Gå till Per år", "Next page": "Nästa sida",
      "Previous page": "Föregående sida", "Expand all sections": "Fäll ut alla avsnitt", "Collapse all sections": "Fäll ihop alla avsnitt", "Close menus, panels, and search": "Stäng menyer, paneler och sökning",
      "The home page lists every guideline two ways: Page Type groups them by the screen you are designing, Task Type by what you are trying to do. The menu (☰) offers the same two views on every page. Your choice is remembered.": "Startsidan visar varje riktlinje på två sätt: Sidtyp grupperar dem efter skärmen du designar, Uppgiftstyp efter vad du försöker göra. Menyn (☰) har samma två vyer på varje sida. Ditt val sparas.", "Search matches page titles, the cards on each page, people, and glossary terms as you type. Pick a result to open it, or press Enter to open the first match.": "Sökningen hittar sidtitlar, korten på varje sida, personer och ordlisteord medan du skriver. Välj ett resultat för att öppna det, eller tryck på Enter för att öppna den första träffen.", "Each page opens with the origin of the idea and the law stated plainly, followed by cards showing how to apply it, a section on AI interfaces, and further reading. Chips on a card link to the most relevant neighboring page.": "Varje sida börjar med idéns ursprung och lagen i klartext, följt av kort som visar hur du tillämpar den, ett avsnitt om AI-gränssnitt och lästips. Chippen på ett kort länkar till den mest relevanta närliggande sidan.", "Hover any illustration for a copy button that places it on your clipboard as an SVG, named after its card, ready for Figma or a document.": "Håll pekaren över en illustration för att visa en kopieringsknapp som lägger den i urklipp som SVG, namngiven efter sitt kort och klar för Figma eller ett dokument.",
      "The bookmark button beside a page title keeps the page in this browser only. Open your list from the bookmark icon in the top bar, where you can revisit or remove pages.": "Bokmärkesknappen bredvid en sidtitel sparar sidan bara i den här webbläsaren. Öppna din lista från bokmärkesikonen i toppfältet, där du kan återvända till eller ta bort sidor.", "Choose a theme, language, and font size, or turn keyboard shortcuts off. Changes apply when you save; a new language opens the same page at its translated address.": "Välj tema, språk och textstorlek, eller stäng av kortkommandona. Ändringarna gäller när du sparar; ett nytt språk öppnar samma sida på dess översatta adress.", "Page": "Sida", "Section": "Avsnitt",
      "Clear all": "Rensa alla", "Remove bookmark": "Ta bort bokmärke", "No bookmarks yet. Use the bookmark button beside any page title to save it here.": "Inga bokmärken än. Använd bokmärkesknappen bredvid en sidtitel för att spara sidan här.", "Results for “{q}”": "Resultat för ”{q}”",
      "Pages": "Sidor", "Sections": "Avsnitt", "No results found": "Inga resultat", "Clear search": "Rensa sökning",
      "The Ratio": "Förhållandet", "The Rule": "Regeln", "The Pattern": "Mönstret", "The Problem": "Problemet",
      "When to Use": "När den gäller", "How to Use": "Så använder du den", "Reading and Attention": "Läsning och uppmärksamhet", "Visual Design": "Visuell design",
      "Heuristics and Principles": "Heuristiker och principer", "Cognitive Laws": "Kognitiva lagar", "Further Reading": "Läs mer", "Where to go": "Vart du går härnäst",
      "Origin": "Ursprung", "The Universal Set": "Den universella uppsättningen", "Designing with Icons": "Designa med ikoner", "The Four Principles": "De fyra principerna",
      "Key Success Criteria": "Viktiga framgångskriterier", "The Founders of the Laws": "Lagarnas grundare", "Cited Along the Way": "Citerade längs vägen", "About This Site": "Om webbplatsen",
      "Elsewhere": "På andra håll", "Comparison": "Jämförelse", "Relationship": "Samband", "Distribution": "Fördelning",
      "Composition": "Sammansättning", "Grid Systems": "Rutnätssystem", "Visual Hierarchy": "Visuell hierarki", "Watch for": "Se upp för",
      "Use when": "Använd när", "Best for": "Bäst för", "Coined by": "Myntat av", "Source": "Källa",
      "Test": "Test", "Avoid when": "Undvik när", "In practice": "I praktiken", "Implication": "Följd",
      "Means": "Betyder", "Effect": "Effekt", "Context": "Kontext", "Shift": "Skifte",
      "Examples": "Exempel", "Pattern": "Mönster", "Risk": "Risk", "Counter": "Motmedel",
      "Lives": "Sitter", "Defined": "Definierad", "Pairs with": "Passar med", "Fix": "Åtgärd",
      "Apply": "Tillämpa", "Rule": "Regel", "Tactic": "Taktik", "Don't": "Gör inte",
      "Audience": "Målgrupp", "Recognition": "Igenkänning", "Show": "Visa", "Avoid": "Undvik",
      "Cost": "Kostnad", "Tactics": "Taktiker", "Result": "Resultat", "Failure mode": "Felläge",
      "Lever": "Hävstång", "Always": "Alltid", "Goal": "Mål", "Fails when": "Misslyckas när",
      "Across": "Över", "Principle": "Princip", "Surface": "Lyft fram", "Skip": "Hoppa över",
      "Design for": "Designa för", "Place here": "Placera här", "Why": "Varför", "Tools": "Verktyg",
      "Then": "Sedan", "Original": "Original", "Guidelines": "Riktlinjer", "Default": "Standard",
      "Symptoms": "Symtom", "Symptom": "Symtom", "Upside": "Fördel", "Contains": "Innehåller",
      "Channels": "Kanaler", "Built from": "Byggd av", "Apply to": "Tillämpa på", "Question": "Fråga",
      "Use": "Använd", "Prefer": "Föredra", "Catches": "Fångar"
    },
    es: {
      // citing, copying, sharing a list, and reading offline
      "Cite this page": "Citar esta página", "Copy as Markdown": "Copiar como Markdown", "Close citations": "Cerrar las citas", "This page": "Esta página",
      "Original source": "Fuente original", "Key source": "Fuente clave", "No single paper started this idea, but this is a good one to cite.": "Ningún artículo dio origen por sí solo a esta idea, pero este es bueno para citar.", "This idea has no single original source. See Further Reading on the page for where to start.": "Esta idea no tiene una única fuente original. Consulta las lecturas recomendadas de la página para saber por dónde empezar.",
      "Open the source": "Abrir la fuente", "Copy": "Copiar", "Copy link to list": "Copiar enlace a la lista", "Shared bookmarks": "Marcadores compartidos",
      "Someone shared these pages with you. Save them to keep them in your own bookmarks.": "Alguien ha compartido estas páginas contigo. Guárdalas para conservarlas en tus marcadores.", "Save to my bookmarks": "Guardar en mis marcadores", "Offline reading": "Lectura sin conexión", "Pages you have opened can be read without a connection. Save the rest to read everything offline.": "Las páginas que has abierto se pueden leer sin conexión. Guarda las demás para leerlo todo sin conexión.",
      "Save all pages": "Guardar todas las páginas", "Saving pages": "Guardando páginas:", "Every page is saved on this device.": "Todas las páginas están guardadas en este dispositivo.", "Remove saved pages": "Eliminar las páginas guardadas",
      "Install the app": "Instalar la aplicación", "On an iPhone or iPad, use Share, then Add to Home Screen.": "En un iPhone o iPad, toca Compartir y luego Añadir a pantalla de inicio.", "The pages could not be saved. Check your connection and try again.": "No se han podido guardar las páginas. Comprueba la conexión e inténtalo de nuevo.", "Sharing bookmarks": "Compartir marcadores",
      "Copy link to list, in your bookmarks, puts every page you have saved into one link. Whoever opens it sees the list and can save it to their own bookmarks.": "«Copiar enlace a la lista», en tus marcadores, reúne en un solo enlace todas las páginas que has guardado. Quien lo abra verá la lista y podrá guardarla en sus propios marcadores.", "Citing and copying": "Citar y copiar", "The quotation mark beside a page title opens citations in APA, MLA, and BibTeX, for the page and for the work behind it. The document icon beside it copies the page as Markdown, and the same icon on an illustration copies that card.": "Las comillas junto al título de una página abren citas en APA, MLA y BibTeX, tanto de la página como del trabajo en que se basa. El icono de documento que está al lado copia la página como Markdown, y el mismo icono en una ilustración copia esa tarjeta.", "Pages you have opened can be read without a connection. Settings can save every page, and most browsers can install the site as an app.": "Las páginas que has abierto se pueden leer sin conexión. En los ajustes puedes guardarlas todas, y la mayoría de los navegadores pueden instalar el sitio como una aplicación.",
      // names read by screen readers
      "Open menu": "Abrir el menú", "Close menu": "Cerrar el menú", "Search the site": "Buscar en el sitio", "Search results": "Resultados de búsqueda", "Close settings": "Cerrar los ajustes", "Close help": "Cerrar la ayuda", "Bookmark this page": "Guardar esta página en marcadores", "Share this page": "Compartir esta página", "Close bookmarks": "Cerrar los marcadores", "Results": "Resultados", "Skip to content": "Saltar al contenido", "View": "Vista", "Months": "Meses", "(opens in a new tab)": "(se abre en una pestaña nueva)", "On": "Activados", "Off": "Desactivados", "On this page": "En esta página", "Alphabetical navigation": "Navegación alfabética", "Menu": "Menú",
      "The Law": "La ley", "The Model": "El modelo", "The Effect": "El efecto", "The Threshold": "El umbral", "The Research": "La investigación", "The Principle": "El principio", "The Principles": "Los principios", "The Paradox": "La paradoja", "The Heuristics": "Las heurísticas", "The Guidelines": "Las directrices", "The Framework": "El marco", "The Illusion": "La ilusión", "The Theory": "La teoría", "The Measure": "La medida", "The Bias": "El sesgo", "Recently viewed": "Vistos recientemente", "Bookmarked": "Guardados", "No bookmarks yet": "Aún no hay marcadores", "Copy link": "Copiar enlace", "Copied": "Copiado", "Copy page list": "Copiar la lista de páginas", "Search UX Guidelines with NotebookLM": "Busca en UX Guidelines con NotebookLM", "Ask questions in plain language and get answers from the guidelines, with sources.": "Haz preguntas en lenguaje natural y obtén respuestas basadas en las guías, con sus fuentes.", "Open in NotebookLM": "Abrir en NotebookLM", "Email": "Correo", "Search": "Buscar", "Site": "Sitio", "Navigate": "Navegar", "Home": "Inicio", "About": "Acerca de", "Glossary": "Glosario", "People": "Personas", "Site Map": "Mapa del sitio",
      "Start Here": "Empieza Aquí", "Compose Pages": "Componer Páginas", "Explain Data": "Explicar Datos", "Shape Choices": "Orientar Elecciones", "Design Controls": "Diseñar Controles", "Retain Users": "Retener Usuarios", "Build Systems": "Construir Sistemas", "Apply Standards": "Aplicar Estándares", "Also on the site": "También en el sitio", "Expand all": "Expandir todo", "Collapse all": "Contraer todo", "Task Type": "Tipo De Tarea", "Page Type": "Tipo De Página", "Landing Pages": "Páginas De Inicio", "Forms": "Formularios", "Tables": "Tablas", "Detail Pages": "Páginas De Detalle", "Dashboards": "Paneles De Control", "Other": "Otros", "The people, plans, and decisions behind the product, rather than any one screen.": "Las personas, los planes y las decisiones detrás del producto, más que una pantalla concreta.", "Navigation": "Navegación", "Flows": "Flujos", "Every Page": "Todas Las Páginas", "Copy SVG": "Copiar SVG", "Copy PNG": "Copiar PNG", "Chat": "Chat", "The rules that apply to every screen, from the first prototype to the shipped product.": "Las reglas que aplican a cada pantalla, del primer prototipo al producto final.", "First impressions, trust, and the pitch, judged in the fraction of a second before reading.": "Primera impresión, confianza y promesa, juzgadas en una fracción de segundo antes de leer.", "Asking for input without losing people, keeping the effort small and the errors forgiving.": "Pedir datos sin perder a la gente, con poco esfuerzo y errores indulgentes.", "Scanning, comparing, and finding the row, where density and hierarchy matter more than decoration.": "Escanear, comparar y encontrar la fila, donde densidad y jerarquía importan más que el adorno.", "One thing, fully explained, with depth available but never dumped on the reader at once.": "Una sola cosa, bien explicada, con profundidad disponible pero nunca volcada de golpe.", "Status at a glance, honestly measured, so the numbers guide attention instead of skewing it.": "El estado de un vistazo, medido con honestidad, para guiar la atención sin distorsionar las cifras.", "Getting around without getting lost, with easy targets and labels people already know.": "Moverse sin perderse, con objetivos fáciles de alcanzar y etiquetas que ya se conocen.", "Multi-step journeys that get finished, where momentum, memory, and a clear ending decide completion.": "Recorridos de varios pasos que se completan, sostenidos por impulso, memoria y un final claro.", "Chat interfaces and AI copilots, where people weigh how much to trust the machine.": "Interfaces de chat y copilotos de IA, donde la gente calibra cuánto confiar en la máquina.", "Where the eye goes and why, and how structure decides what gets seen first.": "Adónde va la mirada, y cómo la estructura decide qué se ve primero.", "Making information effortless to absorb, so understanding costs the reader as little as possible.": "Hacer la información fácil de absorber, para que entender cueste lo mínimo posible.", "Shaping decisions people can actually make, without the paralysis that too many options bring.": "Dar forma a decisiones posibles, sin la parálisis que traen demasiadas opciones.", "Targets, feedback, and forgiving controls, tuned to how hands and attention actually behave.": "Objetivos, respuesta y controles tolerantes, ajustados a cómo actúan manos y atención.", "Delight, memory, and habit — the reasons people return long after the first visit.": "Deleite, memoria y hábito: las razones para volver mucho después de la primera visita.", "The laws behind the architecture, governing how teams, systems, and estimates really behave.": "Las leyes detrás de la arquitectura, que rigen equipos, sistemas y estimaciones.", "The canonical checklists and standards that settle arguments and keep quality from drifting.": "Las listas y estándares de referencia que zanjan discusiones y sostienen la calidad.", "Back to top": "Volver arriba", "Settings": "Ajustes", "Theme": "Tema", "Language": "Idioma", "Font Size": "Tamaño de letra", "Save": "Guardar", "Cancel": "Cancelar", "Light": "Claro", "Dark": "Oscuro", "Beige": "Beige", "Blue": "Azul", "Related": "Relacionado", "Sister Sites": "Sitios hermanos", "Help": "Ayuda", "Keyboard shortcuts": "Atajos de teclado", "Browsing": "Explorar", "Searching": "Buscar", "Reference pages": "Páginas de referencia", "Copying illustrations": "Copiar ilustraciones", "Bookmarks": "Marcadores", "Keys": "Teclas", "Action": "Acción", "then": "luego", "(By Year page)": "(página Por año)", "Focus search": "Ir a la búsqueda", "Show keyboard shortcuts": "Mostrar los atajos de teclado", "Open or close the menu": "Abrir o cerrar el menú", "Open or close bookmarks": "Abrir o cerrar los marcadores", "Open or close settings": "Abrir o cerrar los ajustes", "Go to the home page": "Ir a la página de inicio", "Go to People": "Ir a Personas", "Go to By Year": "Ir a Por año", "Next page": "Página siguiente", "Previous page": "Página anterior", "Expand all sections": "Expandir todas las secciones", "Collapse all sections": "Contraer todas las secciones", "Close menus, panels, and search": "Cerrar menús, paneles y búsqueda", "The home page lists every guideline two ways: Page Type groups them by the screen you are designing, Task Type by what you are trying to do. The menu (☰) offers the same two views on every page. Your choice is remembered.": "La página de inicio muestra cada pauta de dos maneras: Tipo de página las agrupa según la pantalla que diseñas, Tipo de tarea según lo que intentas hacer. El menú (☰) ofrece las mismas dos vistas en todas las páginas. Tu elección se recuerda.", "Search matches page titles, the cards on each page, people, and glossary terms as you type. Pick a result to open it, or press Enter to open the first match.": "La búsqueda encuentra títulos de página, las tarjetas de cada página, personas y términos del glosario mientras escribes. Elige un resultado para abrirlo o pulsa Intro para abrir el primero.", "Each page opens with the origin of the idea and the law stated plainly, followed by cards showing how to apply it, a section on AI interfaces, and further reading. Chips on a card link to the most relevant neighboring page.": "Cada página empieza con el origen de la idea y la ley en términos claros, seguidos de tarjetas que muestran cómo aplicarla, una sección sobre interfaces de IA y lecturas adicionales. Las etiquetas de una tarjeta enlazan con la página vecina más relevante.", "Hover any illustration for a copy button that places it on your clipboard as an SVG, named after its card, ready for Figma or a document.": "Pasa el cursor sobre una ilustración para ver un botón de copiar que la lleva al portapapeles como SVG, con el nombre de su tarjeta, lista para Figma o un documento.", "The bookmark button beside a page title keeps the page in this browser only. Open your list from the bookmark icon in the top bar, where you can revisit or remove pages.": "El botón de marcador junto al título guarda la página solo en este navegador. Abre tu lista desde el icono de marcador de la barra superior para volver a ellas o quitarlas.", "Choose a theme, language, and font size, or turn keyboard shortcuts off. Changes apply when you save; a new language opens the same page at its translated address.": "Elige tema, idioma y tamaño de letra, o desactiva los atajos de teclado. Los cambios se aplican al guardar; un idioma nuevo abre la misma página en su dirección traducida.", "Page": "Página", "Section": "Sección", "Clear all": "Borrar todo", "Remove bookmark": "Quitar marcador", "No bookmarks yet. Use the bookmark button beside any page title to save it here.": "Aún no hay marcadores. Usa el botón de marcador junto al título de una página para guardarla aquí.", "Results for “{q}”": "Resultados para «{q}»", "Pages": "Páginas", "Sections": "Secciones", "No results found": "Sin resultados", "Clear search": "Borrar búsqueda", "The Ratio": "La razón", "The Rule": "La regla", "The Pattern": "El patrón", "The Problem": "El problema", "When to Use": "Cuándo usarlo", "How to Use": "Cómo usarlo", "Reading and Attention": "Lectura y atención", "Visual Design": "Diseño visual", "Heuristics and Principles": "Heurísticas y principios", "Cognitive Laws": "Leyes cognitivas",
      "Further Reading": "Lecturas recomendadas", "Where to go": "Adónde ir", "Origin": "Origen", "The Universal Set": "El conjunto universal", "Designing with Icons": "Diseñar con iconos",
      "The Four Principles": "Los cuatro principios", "Key Success Criteria": "Criterios de éxito clave", "The Founders of the Laws": "Los fundadores de las leyes",
      "Cited Along the Way": "Citados en el camino", "About This Site": "Sobre este sitio", "Elsewhere": "En otros lugares", "Comparison": "Comparación",
      "Relationship": "Relación", "Distribution": "Distribución", "Composition": "Composición", "Grid Systems": "Sistemas de retícula", "Visual Hierarchy": "Jerarquía visual",
      "Watch for": "Cuidado con", "Use when": "Usar cuando", "Best for": "Ideal para", "Coined by": "Acuñado por", "Source": "Fuente", "Test": "Prueba",
      "Avoid when": "Evitar cuando", "In practice": "En la práctica", "Implication": "Implicación", "Means": "Significa", "Effect": "Efecto", "Context": "Contexto",
      "Shift": "Cambio", "Examples": "Ejemplos", "Pattern": "Patrón", "Risk": "Riesgo", "Counter": "Contramedida", "Lives": "Se ubica", "Defined": "Definición",
      "Pairs with": "Se combina con", "Fix": "Solución", "Apply": "Aplicar", "Rule": "Regla", "Tactic": "Táctica", "Don't": "No hacer", "Audience": "Audiencia",
      "Recognition": "Reconocimiento", "Show": "Mostrar", "Avoid": "Evitar", "Cost": "Coste", "Tactics": "Tácticas", "Result": "Resultado", "Failure mode": "Modo de fallo",
      "Lever": "Palanca", "Always": "Siempre", "Goal": "Objetivo", "Fails when": "Falla cuando", "Across": "A través de", "Principle": "Principio", "Surface": "Hacer visible",
      "Skip": "Omitir", "Design for": "Diseñar para", "Place here": "Colocar aquí", "Why": "Por qué", "Tools": "Herramientas", "Then": "Después", "Original": "Original",
      "Guidelines": "Pautas", "Default": "Predeterminado", "Symptoms": "Síntomas", "Symptom": "Síntoma", "Upside": "Ventaja", "Contains": "Contiene",
      "Channels": "Canales", "Built from": "Construido a partir de", "Apply to": "Aplicar a", "Question": "Pregunta", "Use": "Usar", "Prefer": "Preferir", "Catches": "Detecta"
    },
    ja: {
      // citing, copying, sharing a list, and reading offline
      "Cite this page": "このページを引用", "Copy as Markdown": "Markdownとしてコピー", "Close citations": "引用を閉じる", "This page": "このページ",
      "Original source": "原典", "Key source": "主要な文献", "No single paper started this idea, but this is a good one to cite.": "この考え方の起点となる単一の論文はありませんが、引用にはこの文献が適しています。", "This idea has no single original source. See Further Reading on the page for where to start.": "この考え方には単一の原典がありません。まずはページの参考文献をご覧ください。",
      "Open the source": "文献を開く", "Copy": "コピー", "Copy link to list": "リストのリンクをコピー", "Shared bookmarks": "共有されたブックマーク",
      "Someone shared these pages with you. Save them to keep them in your own bookmarks.": "これらのページが共有されました。保存すると、自分のブックマークに残せます。", "Save to my bookmarks": "自分のブックマークに保存", "Offline reading": "オフラインで読む", "Pages you have opened can be read without a connection. Save the rest to read everything offline.": "開いたことのあるページは、接続がなくても読めます。残りも保存すると、すべてオフラインで読めます。",
      "Save all pages": "すべてのページを保存", "Saving pages": "ページを保存中", "Every page is saved on this device.": "すべてのページをこの端末に保存しました。", "Remove saved pages": "保存したページを削除",
      "Install the app": "アプリをインストール", "On an iPhone or iPad, use Share, then Add to Home Screen.": "iPhoneやiPadでは、「共有」から「ホーム画面に追加」を選んでください。", "The pages could not be saved. Check your connection and try again.": "ページを保存できませんでした。接続を確認して、もう一度お試しください。", "Sharing bookmarks": "ブックマークの共有",
      "Copy link to list, in your bookmarks, puts every page you have saved into one link. Whoever opens it sees the list and can save it to their own bookmarks.": "ブックマークの「リストのリンクをコピー」を使うと、保存したすべてのページが1つのリンクにまとまります。リンクを開いた人はリストを見て、自分のブックマークに保存できます。", "Citing and copying": "引用とコピー", "The quotation mark beside a page title opens citations in APA, MLA, and BibTeX, for the page and for the work behind it. The document icon beside it copies the page as Markdown, and the same icon on an illustration copies that card.": "ページタイトル横の引用符から、ページとその元になった文献の引用をAPA、MLA、BibTeXの形式で開けます。隣の文書アイコンはページをMarkdownとしてコピーし、イラスト上の同じアイコンはそのカードをコピーします。", "Pages you have opened can be read without a connection. Settings can save every page, and most browsers can install the site as an app.": "開いたことのあるページは、接続がなくても読めます。設定ですべてのページを保存でき、ほとんどのブラウザーではサイトをアプリとしてインストールできます。",
      // names read by screen readers
      "Open menu": "メニューを開く", "Close menu": "メニューを閉じる", "Search the site": "サイト内を検索", "Search results": "検索結果", "Close settings": "設定を閉じる", "Close help": "ヘルプを閉じる", "Bookmark this page": "このページをブックマーク", "Share this page": "このページを共有", "Close bookmarks": "ブックマークを閉じる", "Results": "結果", "Skip to content": "本文へスキップ", "View": "表示", "Months": "月", "(opens in a new tab)": "（新しいタブで開きます）", "On": "オン", "Off": "オフ", "On this page": "このページの内容", "Alphabetical navigation": "アルファベット順ナビゲーション", "Menu": "メニュー",
      "The Law": "法則", "The Model": "モデル", "The Effect": "効果", "The Threshold": "しきい値", "The Research": "研究", "The Principle": "原則", "The Principles": "原則", "The Paradox": "パラドックス", "The Heuristics": "ヒューリスティクス", "The Guidelines": "ガイドライン", "The Framework": "フレームワーク", "The Illusion": "錯視", "The Theory": "理論", "The Measure": "行長", "The Bias": "バイアス", "Recently viewed": "最近見たページ", "Bookmarked": "ブックマーク", "No bookmarks yet": "ブックマークはまだありません", "Copy link": "リンクをコピー", "Copied": "コピーしました", "Copy page list": "ページ一覧をコピー", "Search UX Guidelines with NotebookLM": "NotebookLMでUX Guidelinesを検索", "Ask questions in plain language and get answers from the guidelines, with sources.": "ふだんの言葉で質問すると、ガイドラインに基づいた回答が出典つきで返ってくる。", "Open in NotebookLM": "NotebookLMで開く", "Email": "メール", "Search": "検索", "Site": "サイト", "Navigate": "ナビゲート", "Home": "ホーム", "About": "概要", "Glossary": "用語集", "People": "人物", "Site Map": "サイトマップ",
      "Start Here": "まずはここから", "Compose Pages": "ページを構成する", "Explain Data": "データを説明する", "Shape Choices": "選択を形づくる", "Design Controls": "操作を設計する", "Retain Users": "利用者をつなぎ留める", "Build Systems": "システムを作る", "Apply Standards": "標準を適用する", "Also on the site": "サイト内のその他", "Expand all": "すべて開く", "Collapse all": "すべて閉じる", "Task Type": "タスクタイプ", "Page Type": "ページタイプ", "Landing Pages": "ランディングページ", "Forms": "フォーム", "Tables": "テーブル", "Detail Pages": "詳細ページ", "Dashboards": "ダッシュボード", "Other": "その他", "The people, plans, and decisions behind the product, rather than any one screen.": "特定の画面ではなく、製品の背後にある人、計画、意思決定。", "Navigation": "ナビゲーション", "Flows": "フロー", "Every Page": "すべてのページ", "Copy SVG": "SVGをコピー", "Copy PNG": "PNGをコピー", "Chat": "チャット", "The rules that apply to every screen, from the first prototype to the shipped product.": "すべての画面に当てはまるルール。最初の試作から出荷後まで効く。", "First impressions, trust, and the pitch, judged in the fraction of a second before reading.": "第一印象と信頼、そして訴求。読まれる前の一瞬で判断される。", "Asking for input without losing people, keeping the effort small and the errors forgiving.": "離脱させずに入力してもらう。手間は小さく、間違いには寛容に。", "Scanning, comparing, and finding the row, where density and hierarchy matter more than decoration.": "走査し、比較し、行を見つける。装飾より密度と階層がものを言う。", "One thing, fully explained, with depth available but never dumped on the reader at once.": "ひとつの物事を余さず説明する。深さは用意しつつ、一度に浴びせない。", "Status at a glance, honestly measured, so the numbers guide attention instead of skewing it.": "状態をひと目で、正直に測る。数値が注意を導き、ゆがめないように。", "Getting around without getting lost, with easy targets and labels people already know.": "迷わずに移動できるように。狙いやすい的と、誰もが知る言葉で。", "Multi-step journeys that get finished, where momentum, memory, and a clear ending decide completion.": "完了までたどり着く複数ステップの流れ。勢いと記憶、明確な終わりが鍵。", "Chat interfaces and AI copilots, where people weigh how much to trust the machine.": "チャットUIとAIコパイロット。機械をどこまで信じるかを人が見極める場所。", "Where the eye goes and why, and how structure decides what gets seen first.": "視線はどこへ、なぜ向かうのか。構造が最初に見えるものを決める。", "Making information effortless to absorb, so understanding costs the reader as little as possible.": "情報を楽に理解できるようにする。読み手の負担を最小限に。", "Shaping decisions people can actually make, without the paralysis that too many options bring.": "決められる選択肢の設計。多すぎる選択肢による麻痺を避ける。", "Targets, feedback, and forgiving controls, tuned to how hands and attention actually behave.": "ターゲット、フィードバック、寛容な操作。手と注意の実際に合わせて。", "Delight, memory, and habit — the reasons people return long after the first visit.": "喜び、記憶、習慣。初回のずっと後に戻ってくる理由。", "The laws behind the architecture, governing how teams, systems, and estimates really behave.": "アーキテクチャを支える法則。組織も見積もりもこれに従う。", "The canonical checklists and standards that settle arguments and keep quality from drifting.": "定番のチェックリストと標準。議論を収め、品質の劣化を防ぐ。", "Back to top": "トップへ戻る", "Settings": "設定", "Theme": "テーマ", "Language": "言語", "Font Size": "文字サイズ", "Save": "保存", "Cancel": "キャンセル", "Light": "ライト", "Dark": "ダーク", "Beige": "ベージュ", "Blue": "ブルー", "Related": "関連", "Sister Sites": "姉妹サイト", "Help": "ヘルプ", "Keyboard shortcuts": "キーボードショートカット", "Browsing": "閲覧", "Searching": "検索", "Reference pages": "リファレンスページ", "Copying illustrations": "イラストのコピー", "Bookmarks": "ブックマーク", "Keys": "キー", "Action": "操作", "then": "続けて", "(By Year page)": "（年代順ページ）", "Focus search": "検索欄にフォーカス", "Show keyboard shortcuts": "キーボードショートカットを表示", "Open or close the menu": "メニューを開く／閉じる", "Open or close bookmarks": "ブックマークを開く／閉じる", "Open or close settings": "設定を開く／閉じる", "Go to the home page": "ホームへ移動", "Go to People": "人物へ移動", "Go to By Year": "年代順へ移動", "Next page": "次のページ", "Previous page": "前のページ", "Expand all sections": "すべてのセクションを展開", "Collapse all sections": "すべてのセクションを折りたたむ", "Close menus, panels, and search": "メニュー、パネル、検索を閉じる", "The home page lists every guideline two ways: Page Type groups them by the screen you are designing, Task Type by what you are trying to do. The menu (☰) offers the same two views on every page. Your choice is remembered.": "ホームページはすべてのガイドラインを2通りで一覧します。ページタイプは設計中の画面ごとに、タスクタイプはやりたいことごとにまとめます。メニュー（☰）でもどのページからでも同じ2つの見方が使えます。選択は記憶されます。", "Search matches page titles, the cards on each page, people, and glossary terms as you type. Pick a result to open it, or press Enter to open the first match.": "検索は入力に合わせてページタイトル、各ページのカード、人物、用語集の用語に一致します。結果を選んで開くか、Enter で最初の一致を開きます。", "Each page opens with the origin of the idea and the law stated plainly, followed by cards showing how to apply it, a section on AI interfaces, and further reading. Chips on a card link to the most relevant neighboring page.": "各ページは考え方の由来と法則の平易な説明から始まり、適用方法を示すカード、AIインターフェースについての節、参考文献が続きます。カードのチップは最も関連の深い隣接ページへのリンクです。", "Hover any illustration for a copy button that places it on your clipboard as an SVG, named after its card, ready for Figma or a document.": "イラストにカーソルを合わせるとコピーボタンが現れ、カード名の付いた SVG としてクリップボードに入ります。Figma や文書にそのまま使えます。", "The bookmark button beside a page title keeps the page in this browser only. Open your list from the bookmark icon in the top bar, where you can revisit or remove pages.": "ページタイトル横のブックマークボタンは、このブラウザにだけページを保存します。上部バーのブックマークアイコンから一覧を開き、再訪や削除ができます。", "Choose a theme, language, and font size, or turn keyboard shortcuts off. Changes apply when you save; a new language opens the same page at its translated address.": "テーマ、言語、文字サイズを選べます。キーボードショートカットをオフにすることもできます。変更は保存時に反映され、新しい言語では同じページが翻訳されたアドレスで開きます。", "Page": "ページ", "Section": "セクション", "Clear all": "すべて削除", "Remove bookmark": "ブックマークを削除", "No bookmarks yet. Use the bookmark button beside any page title to save it here.": "ブックマークはまだありません。ページタイトル横のブックマークボタンで保存できます。", "Results for “{q}”": "「{q}」の検索結果", "Pages": "ページ", "Sections": "セクション", "No results found": "結果が見つかりません", "Clear search": "検索をクリア", "The Ratio": "比率", "The Rule": "ルール", "The Pattern": "パターン", "The Problem": "問題", "When to Use": "使いどころ", "How to Use": "使い方", "Reading and Attention": "読みと注意", "Visual Design": "ビジュアルデザイン", "Heuristics and Principles": "ヒューリスティクスと原則", "Cognitive Laws": "認知の法則",
      "Further Reading": "参考文献", "Where to go": "次に行く先", "Origin": "起源", "The Universal Set": "ユニバーサルセット", "Designing with Icons": "アイコンを使ったデザイン",
      "The Four Principles": "4つの原則", "Key Success Criteria": "主要な達成基準", "The Founders of the Laws": "法則の創始者たち",
      "Cited Along the Way": "本文で引用された人々", "About This Site": "このサイトについて", "Elsewhere": "その他のリンク", "Comparison": "比較",
      "Relationship": "関係", "Distribution": "分布", "Composition": "構成", "Grid Systems": "グリッドシステム", "Visual Hierarchy": "視覚的階層",
      "Watch for": "注意点", "Use when": "使う場面", "Best for": "最適な用途", "Coined by": "提唱者", "Source": "出典", "Test": "テスト",
      "Avoid when": "避ける場面", "In practice": "実践では", "Implication": "示唆", "Means": "意味", "Effect": "効果", "Context": "文脈",
      "Shift": "変化", "Examples": "例", "Pattern": "パターン", "Risk": "リスク", "Counter": "対策", "Lives": "配置場所", "Defined": "定義",
      "Pairs with": "組み合わせ", "Fix": "解決策", "Apply": "適用", "Rule": "ルール", "Tactic": "戦術", "Don't": "してはいけない", "Audience": "対象",
      "Recognition": "認知度", "Show": "表示", "Avoid": "回避", "Cost": "コスト", "Tactics": "戦術", "Result": "結果", "Failure mode": "失敗モード",
      "Lever": "レバー", "Always": "常に", "Goal": "目標", "Fails when": "失敗する条件", "Across": "適用範囲", "Principle": "原則", "Surface": "可視化",
      "Skip": "スキップ", "Design for": "設計対象", "Place here": "配置位置", "Why": "理由", "Tools": "ツール", "Then": "次に", "Original": "原典",
      "Guidelines": "ガイドライン", "Default": "デフォルト", "Symptoms": "症状", "Symptom": "症状", "Upside": "利点", "Contains": "含まれるもの",
      "Channels": "チャネル", "Built from": "構成要素", "Apply to": "適用先", "Question": "問い", "Use": "使用", "Prefer": "推奨", "Catches": "検出"
    },
    zh: {
      // citing, copying, sharing a list, and reading offline
      "Cite this page": "引用此页面", "Copy as Markdown": "复制为 Markdown", "Close citations": "关闭引用", "This page": "此页面",
      "Original source": "原始文献", "Key source": "主要文献", "No single paper started this idea, but this is a good one to cite.": "这一概念并非源自某一篇论文，但这篇适合引用。", "This idea has no single original source. See Further Reading on the page for where to start.": "这一概念没有单一的原始文献。请从页面上的“延伸阅读”开始了解。",
      "Open the source": "打开文献", "Copy": "复制", "Copy link to list": "复制列表链接", "Shared bookmarks": "共享的书签",
      "Someone shared these pages with you. Save them to keep them in your own bookmarks.": "有人与您分享了这些页面。保存后即可留在您自己的书签中。", "Save to my bookmarks": "保存到我的书签", "Offline reading": "离线阅读", "Pages you have opened can be read without a connection. Save the rest to read everything offline.": "打开过的页面无需联网即可阅读。保存其余页面后，全部内容都可离线阅读。",
      "Save all pages": "保存所有页面", "Saving pages": "正在保存页面", "Every page is saved on this device.": "所有页面均已保存到此设备。", "Remove saved pages": "移除已保存的页面",
      "Install the app": "安装应用", "On an iPhone or iPad, use Share, then Add to Home Screen.": "在 iPhone 或 iPad 上，点按“共享”，然后选择“添加到主屏幕”。", "The pages could not be saved. Check your connection and try again.": "页面未能保存。请检查网络连接后重试。", "Sharing bookmarks": "分享书签",
      "Copy link to list, in your bookmarks, puts every page you have saved into one link. Whoever opens it sees the list and can save it to their own bookmarks.": "书签中的“复制列表链接”会把您保存的所有页面放进一个链接。打开链接的人可以看到列表，并保存到自己的书签中。", "Citing and copying": "引用与复制", "The quotation mark beside a page title opens citations in APA, MLA, and BibTeX, for the page and for the work behind it. The document icon beside it copies the page as Markdown, and the same icon on an illustration copies that card.": "页面标题旁的引号会打开 APA、MLA 和 BibTeX 格式的引用，包括页面本身及其依据的文献。旁边的文档图标将页面复制为 Markdown，插图上的同一图标则复制该卡片。", "Pages you have opened can be read without a connection. Settings can save every page, and most browsers can install the site as an app.": "打开过的页面无需联网即可阅读。您可以在设置中保存所有页面，大多数浏览器还可以将本站安装为应用。",
      // names read by screen readers
      "Open menu": "打开菜单", "Close menu": "关闭菜单", "Search the site": "搜索本站", "Search results": "搜索结果", "Close settings": "关闭设置", "Close help": "关闭帮助", "Bookmark this page": "收藏此页面", "Share this page": "分享此页面", "Close bookmarks": "关闭书签", "Results": "结果", "Skip to content": "跳到正文", "View": "视图", "Months": "月份", "(opens in a new tab)": "（在新标签页中打开）", "On": "开启", "Off": "关闭", "On this page": "本页内容", "Alphabetical navigation": "字母导航", "Menu": "菜单",
      "The Law": "定律", "The Model": "模型", "The Effect": "效应", "The Threshold": "阈值", "The Research": "研究", "The Principle": "原则", "The Principles": "原则", "The Paradox": "悖论", "The Heuristics": "启发式", "The Guidelines": "指南", "The Framework": "框架", "The Illusion": "错觉", "The Theory": "理论", "The Measure": "行长", "The Bias": "偏差", "Recently viewed": "最近浏览", "Bookmarked": "已收藏", "No bookmarks yet": "暂无收藏", "Copy link": "复制链接", "Copied": "已复制", "Copy page list": "复制页面列表", "Search UX Guidelines with NotebookLM": "用 NotebookLM 搜索 UX Guidelines", "Ask questions in plain language and get answers from the guidelines, with sources.": "用日常语言提问，即可获得基于这些指南、附有出处的回答。", "Open in NotebookLM": "在 NotebookLM 中打开", "Email": "邮件", "Search": "搜索", "Site": "站点", "Navigate": "导航", "Home": "首页", "About": "关于", "Glossary": "术语表", "People": "人物", "Site Map": "网站地图",
      "Start Here": "从这里开始", "Compose Pages": "编排页面", "Explain Data": "解释数据", "Shape Choices": "引导选择", "Design Controls": "设计控件", "Retain Users": "留住用户", "Build Systems": "构建系统", "Apply Standards": "应用标准", "Also on the site": "站内其他", "Expand all": "全部展开", "Collapse all": "全部折叠", "Task Type": "任务类型", "Page Type": "页面类型", "Landing Pages": "落地页", "Forms": "表单", "Tables": "表格", "Detail Pages": "详情页", "Dashboards": "仪表盘", "Other": "其他", "The people, plans, and decisions behind the product, rather than any one screen.": "产品背后的人、计划与决策，而不是某一个屏幕。", "Navigation": "导航", "Flows": "流程", "Every Page": "所有页面", "Copy SVG": "复制SVG", "Copy PNG": "复制PNG", "Chat": "聊天", "The rules that apply to every screen, from the first prototype to the shipped product.": "适用于每个界面的规则，从第一版原型到交付的产品。", "First impressions, trust, and the pitch, judged in the fraction of a second before reading.": "第一印象、信任与卖点，在阅读之前的一瞬间就被判定。", "Asking for input without losing people, keeping the effort small and the errors forgiving.": "获取输入而不流失用户：让投入更小，让出错更易挽回。", "Scanning, comparing, and finding the row, where density and hierarchy matter more than decoration.": "扫视、比较、找到那一行：密度与层级比装饰更重要。", "One thing, fully explained, with depth available but never dumped on the reader at once.": "把一件事讲透：深度随时可取，却不会一次性全部倾倒。", "Status at a glance, honestly measured, so the numbers guide attention instead of skewing it.": "一眼看清状态，诚实度量，让数字引导注意力而非被操纵。", "Getting around without getting lost, with easy targets and labels people already know.": "四处浏览而不迷路：目标易于点击，标签人人都懂。", "Multi-step journeys that get finished, where momentum, memory, and a clear ending decide completion.": "能走到终点的多步流程：靠势头、记忆和清晰的结尾。", "Chat interfaces and AI copilots, where people weigh how much to trust the machine.": "聊天界面与AI副驾：人们在此判断该在多大程度上信任机器。", "Where the eye goes and why, and how structure decides what gets seen first.": "视线去向何处，为什么；结构决定了什么会被最先看到。", "Making information effortless to absorb, so understanding costs the reader as little as possible.": "让信息毫不费力地被理解，把读者的成本降到最低。", "Shaping decisions people can actually make, without the paralysis that too many options bring.": "塑造真正能做出的决定，避免选项过多带来的瘫痪。", "Targets, feedback, and forgiving controls, tuned to how hands and attention actually behave.": "目标、反馈与宽容的控件，贴合手与注意力的真实行为。", "Delight, memory, and habit — the reasons people return long after the first visit.": "愉悦、记忆与习惯——首次访问之后仍会回来的理由。", "The laws behind the architecture, governing how teams, systems, and estimates really behave.": "架构背后的定律，支配团队、系统与估算的真实表现。", "The canonical checklists and standards that settle arguments and keep quality from drifting.": "权威清单与标准，用来平息争论、防止质量滑坡。", "Back to top": "返回顶部", "Settings": "设置", "Theme": "主题", "Language": "语言", "Font Size": "字号", "Save": "保存", "Cancel": "取消", "Light": "浅色", "Dark": "深色", "Beige": "米色", "Blue": "蓝色", "Related": "相关", "Sister Sites": "姊妹站点", "Help": "帮助", "Keyboard shortcuts": "键盘快捷键", "Browsing": "浏览", "Searching": "搜索", "Reference pages": "参考页面", "Copying illustrations": "复制插图", "Bookmarks": "书签", "Keys": "按键", "Action": "操作", "then": "然后", "(By Year page)": "（按年份页面）", "Focus search": "聚焦搜索框", "Show keyboard shortcuts": "显示键盘快捷键", "Open or close the menu": "打开或关闭菜单", "Open or close bookmarks": "打开或关闭书签", "Open or close settings": "打开或关闭设置", "Go to the home page": "前往首页", "Go to People": "前往人物", "Go to By Year": "前往按年份", "Next page": "下一页", "Previous page": "上一页", "Expand all sections": "展开所有区块", "Collapse all sections": "收起所有区块", "Close menus, panels, and search": "关闭菜单、面板和搜索", "The home page lists every guideline two ways: Page Type groups them by the screen you are designing, Task Type by what you are trying to do. The menu (☰) offers the same two views on every page. Your choice is remembered.": "首页以两种方式列出所有准则：页面类型按你正在设计的界面归类，任务类型按你要完成的目标归类。菜单（☰）在每个页面上提供同样的两种视图。你的选择会被记住。", "Search matches page titles, the cards on each page, people, and glossary terms as you type. Pick a result to open it, or press Enter to open the first match.": "搜索会在你输入时匹配页面标题、每页的卡片、人物和术语。选择一个结果打开它，或按 Enter 打开第一个匹配项。", "Each page opens with the origin of the idea and the law stated plainly, followed by cards showing how to apply it, a section on AI interfaces, and further reading. Chips on a card link to the most relevant neighboring page.": "每个页面以想法的由来和定律的直白陈述开头，随后是展示如何应用的卡片、关于 AI 界面的部分以及延伸阅读。卡片上的标签链接到最相关的相邻页面。", "Hover any illustration for a copy button that places it on your clipboard as an SVG, named after its card, ready for Figma or a document.": "悬停在任一插图上会出现复制按钮，可将其以 SVG 形式放入剪贴板，并以所属卡片命名，可直接用于 Figma 或文档。", "The bookmark button beside a page title keeps the page in this browser only. Open your list from the bookmark icon in the top bar, where you can revisit or remove pages.": "页面标题旁的书签按钮只把页面保存在此浏览器中。从顶栏的书签图标打开列表，可以重新访问或移除页面。", "Choose a theme, language, and font size, or turn keyboard shortcuts off. Changes apply when you save; a new language opens the same page at its translated address.": "选择主题、语言和字号，也可以关闭键盘快捷键。更改在保存后生效；切换语言会以翻译后的地址打开同一页面。", "Page": "页面", "Section": "分区", "Clear all": "全部清除", "Remove bookmark": "移除书签", "No bookmarks yet. Use the bookmark button beside any page title to save it here.": "还没有书签。使用页面标题旁的书签按钮即可保存到这里。", "Results for “{q}”": "“{q}”的搜索结果", "Pages": "页面", "Sections": "章节", "No results found": "没有找到结果", "Clear search": "清除搜索", "The Ratio": "比例", "The Rule": "规则", "The Pattern": "模式", "The Problem": "问题", "When to Use": "何时使用", "How to Use": "如何使用", "Reading and Attention": "阅读与注意力", "Visual Design": "视觉设计", "Heuristics and Principles": "启发式与原则", "Cognitive Laws": "认知定律",
      "Further Reading": "延伸阅读", "Where to go": "接下来去哪", "Origin": "起源", "The Universal Set": "通用图标集", "Designing with Icons": "用图标设计",
      "The Four Principles": "四大原则", "Key Success Criteria": "关键成功标准", "The Founders of the Laws": "定律的创立者",
      "Cited Along the Way": "文中引用的人物", "About This Site": "关于本站", "Elsewhere": "其他平台", "Comparison": "比较",
      "Relationship": "关系", "Distribution": "分布", "Composition": "构成", "Grid Systems": "网格系统", "Visual Hierarchy": "视觉层级",
      "Watch for": "注意事项", "Use when": "适用场景", "Best for": "最适合", "Coined by": "提出者", "Source": "来源", "Test": "检验",
      "Avoid when": "避免场景", "In practice": "实践中", "Implication": "启示", "Means": "含义", "Effect": "效果", "Context": "语境",
      "Shift": "转变", "Examples": "示例", "Pattern": "模式", "Risk": "风险", "Counter": "对策", "Lives": "位置", "Defined": "定义",
      "Pairs with": "搭配", "Fix": "修复", "Apply": "应用", "Rule": "规则", "Tactic": "策略", "Don't": "不要", "Audience": "受众",
      "Recognition": "认知度", "Show": "展示", "Avoid": "避免", "Cost": "成本", "Tactics": "策略", "Result": "结果", "Failure mode": "失败模式",
      "Lever": "杠杆", "Always": "始终", "Goal": "目标", "Fails when": "失效条件", "Across": "适用范围", "Principle": "原则", "Surface": "呈现",
      "Skip": "跳过", "Design for": "设计对象", "Place here": "放置位置", "Why": "原因", "Tools": "工具", "Then": "然后", "Original": "原文",
      "Guidelines": "指南", "Default": "默认", "Symptoms": "症状", "Symptom": "症状", "Upside": "优点", "Contains": "包含",
      "Channels": "渠道", "Built from": "构建自", "Apply to": "应用于", "Question": "问题", "Use": "使用", "Prefer": "优先", "Catches": "捕捉"
    },
    ko: {
      // citing, copying, sharing a list, and reading offline
      "Cite this page": "이 페이지 인용", "Copy as Markdown": "Markdown으로 복사", "Close citations": "인용 닫기", "This page": "이 페이지",
      "Original source": "원문 출처", "Key source": "주요 출처", "No single paper started this idea, but this is a good one to cite.": "이 개념이 논문 한 편에서 시작된 것은 아니지만, 인용하기에 알맞은 문헌입니다.", "This idea has no single original source. See Further Reading on the page for where to start.": "이 개념에는 하나로 정해진 원문 출처가 없습니다. 페이지의 ‘더 읽을거리’에서 시작해 보세요.",
      "Open the source": "출처 열기", "Copy": "복사", "Copy link to list": "목록 링크 복사", "Shared bookmarks": "공유된 북마크",
      "Someone shared these pages with you. Save them to keep them in your own bookmarks.": "누군가 이 페이지들을 공유했습니다. 저장하면 내 북마크에 남습니다.", "Save to my bookmarks": "내 북마크에 저장", "Offline reading": "오프라인 읽기", "Pages you have opened can be read without a connection. Save the rest to read everything offline.": "열어 본 페이지는 연결 없이도 읽을 수 있습니다. 나머지도 저장하면 모두 오프라인으로 읽을 수 있습니다.",
      "Save all pages": "모든 페이지 저장", "Saving pages": "페이지 저장 중", "Every page is saved on this device.": "모든 페이지가 이 기기에 저장되어 있습니다.", "Remove saved pages": "저장된 페이지 삭제",
      "Install the app": "앱 설치", "On an iPhone or iPad, use Share, then Add to Home Screen.": "iPhone이나 iPad에서는 ‘공유’를 누른 다음 ‘홈 화면에 추가’를 선택하세요.", "The pages could not be saved. Check your connection and try again.": "페이지를 저장하지 못했습니다. 연결을 확인하고 다시 시도하세요.", "Sharing bookmarks": "북마크 공유",
      "Copy link to list, in your bookmarks, puts every page you have saved into one link. Whoever opens it sees the list and can save it to their own bookmarks.": "북마크의 ‘목록 링크 복사’를 누르면 저장한 모든 페이지가 링크 하나에 담깁니다. 링크를 연 사람은 목록을 보고 자신의 북마크에 저장할 수 있습니다.", "Citing and copying": "인용과 복사", "The quotation mark beside a page title opens citations in APA, MLA, and BibTeX, for the page and for the work behind it. The document icon beside it copies the page as Markdown, and the same icon on an illustration copies that card.": "페이지 제목 옆의 따옴표를 누르면 페이지와 그 바탕이 된 문헌의 인용이 APA, MLA, BibTeX 형식으로 열립니다. 옆의 문서 아이콘은 페이지를 Markdown으로 복사하고, 일러스트의 같은 아이콘은 해당 카드를 복사합니다.", "Pages you have opened can be read without a connection. Settings can save every page, and most browsers can install the site as an app.": "열어 본 페이지는 연결 없이도 읽을 수 있습니다. 설정에서 모든 페이지를 저장할 수 있고, 대부분의 브라우저에서 사이트를 앱으로 설치할 수 있습니다.",
      "Open menu": "메뉴 열기", "Close menu": "메뉴 닫기", "Search the site": "사이트 검색", "Search results": "검색 결과",
      "Close settings": "설정 닫기", "Close help": "도움말 닫기", "Bookmark this page": "이 페이지 북마크", "Share this page": "이 페이지 공유",
      "Close bookmarks": "북마크 닫기", "Results": "결과", "Skip to content": "본문으로 건너뛰기", "View": "보기",
      "Months": "월 목록", "(opens in a new tab)": "(새 탭에서 열림)", "On": "켬", "Off": "끔",
      "On this page": "이 페이지의 내용", "Alphabetical navigation": "알파벳순 탐색", "Menu": "메뉴", "The Law": "법칙",
      "The Model": "모델", "The Effect": "효과", "The Threshold": "임계", "The Research": "연구",
      "The Principle": "원칙", "The Principles": "원칙", "The Paradox": "역설", "The Heuristics": "휴리스틱",
      "The Guidelines": "가이드라인", "The Framework": "프레임워크", "The Illusion": "착시", "The Theory": "이론",
      "The Measure": "행 길이", "The Bias": "편향", "Recently viewed": "최근 본 페이지", "Bookmarked": "북마크",
      "No bookmarks yet": "아직 북마크가 없습니다", "Copy link": "링크 복사", "Copied": "복사됨", "Copy page list": "페이지 목록 복사",
      "Search UX Guidelines with NotebookLM": "NotebookLM으로 UX Guidelines 검색하기", "Ask questions in plain language and get answers from the guidelines, with sources.": "평소 쓰는 말로 질문하면 가이드라인에 근거한 답을 출처와 함께 받을 수 있습니다.", "Open in NotebookLM": "NotebookLM에서 열기", "Email": "이메일",
      "Search": "검색", "Site": "사이트", "Navigate": "탐색", "Home": "홈",
      "About": "소개", "Glossary": "용어집", "People": "인물", "Site Map": "사이트맵",
      "Start Here": "여기서 시작", "Compose Pages": "페이지 구성", "Explain Data": "데이터 설명", "Shape Choices": "선택지 설계",
      "Design Controls": "조작 요소 설계", "Retain Users": "사용자 유지", "Build Systems": "시스템 구축", "Apply Standards": "표준 적용",
      "Also on the site": "사이트의 다른 페이지", "Expand all": "모두 펼치기", "Collapse all": "모두 접기", "Task Type": "작업 유형",
      "Page Type": "페이지 유형", "Landing Pages": "랜딩 페이지", "Forms": "폼", "Tables": "표",
      "Detail Pages": "상세 페이지", "Dashboards": "대시보드", "Other": "기타", "The people, plans, and decisions behind the product, rather than any one screen.": "특정 화면이 아니라 제품 뒤에 있는 사람, 계획, 의사결정.",
      "Navigation": "내비게이션", "Flows": "플로", "Every Page": "모든 페이지", "Copy SVG": "SVG 복사",
      "Copy PNG": "PNG 복사", "Chat": "채팅", "The rules that apply to every screen, from the first prototype to the shipped product.": "첫 프로토타입부터 출시된 제품까지, 모든 화면에 적용되는 규칙.", "First impressions, trust, and the pitch, judged in the fraction of a second before reading.": "첫인상과 신뢰, 그리고 설득. 읽기도 전, 찰나에 판단이 끝난다.",
      "Asking for input without losing people, keeping the effort small and the errors forgiving.": "이탈 없이 입력을 받는 법. 수고는 줄이고 실수에는 너그럽게.", "Scanning, comparing, and finding the row, where density and hierarchy matter more than decoration.": "훑고, 비교하고, 원하는 행을 찾는 화면. 장식보다 밀도와 위계가 중요하다.", "One thing, fully explained, with depth available but never dumped on the reader at once.": "한 가지를 빠짐없이 설명한다. 깊이는 갖추되 한꺼번에 쏟아 내지 않는다.", "Status at a glance, honestly measured, so the numbers guide attention instead of skewing it.": "한눈에 보는 현황, 정직한 측정. 숫자가 주의를 왜곡하지 않고 이끌게 한다.",
      "Getting around without getting lost, with easy targets and labels people already know.": "길을 잃지 않고 이동하는 법. 누르기 쉬운 타깃과 이미 익숙한 레이블로.", "Multi-step journeys that get finished, where momentum, memory, and a clear ending decide completion.": "끝까지 마치게 되는 여러 단계의 여정. 추진력과 기억, 분명한 마무리가 완료를 좌우한다.", "Chat interfaces and AI copilots, where people weigh how much to trust the machine.": "채팅 인터페이스와 AI 코파일럿. 기계를 얼마나 믿을지 사람이 가늠하는 곳.", "Where the eye goes and why, and how structure decides what gets seen first.": "시선은 어디로, 왜 향하는가. 무엇이 먼저 보일지는 구조가 정한다.",
      "Making information effortless to absorb, so understanding costs the reader as little as possible.": "정보를 힘들이지 않고 받아들이게 하는 법. 이해에 드는 부담을 최대한 줄인다.", "Shaping decisions people can actually make, without the paralysis that too many options bring.": "실제로 내릴 수 있는 결정을 설계하는 법. 선택지가 너무 많아 멈춰 서는 일을 막는다.", "Targets, feedback, and forgiving controls, tuned to how hands and attention actually behave.": "타깃, 피드백, 너그러운 조작 요소. 손과 주의가 실제로 움직이는 방식에 맞춘다.", "Delight, memory, and habit — the reasons people return long after the first visit.": "즐거움, 기억, 습관. 첫 방문 뒤 오랜 시간이 지나도 다시 찾는 이유.",
      "The laws behind the architecture, governing how teams, systems, and estimates really behave.": "아키텍처 뒤에 있는 법칙. 팀과 시스템, 일정 추정이 실제로 어떻게 움직이는지 말해 준다.", "The canonical checklists and standards that settle arguments and keep quality from drifting.": "논쟁을 매듭짓고 품질이 흔들리지 않게 잡아 주는 대표 체크리스트와 표준.", "Back to top": "맨 위로", "Settings": "설정",
      "Theme": "테마", "Language": "언어", "Font Size": "글자 크기", "Save": "저장",
      "Cancel": "취소", "Light": "라이트", "Dark": "다크", "Beige": "베이지",
      "Blue": "블루", "Related": "관련 항목", "Sister Sites": "자매 사이트", "Help": "도움말",
      "Keyboard shortcuts": "키보드 단축키", "Browsing": "둘러보기", "Searching": "검색하기", "Reference pages": "레퍼런스 페이지",
      "Copying illustrations": "일러스트 복사", "Bookmarks": "북마크", "Keys": "키", "Action": "동작",
      "then": "다음에", "(By Year page)": "(연도별 페이지)", "Focus search": "검색창으로 이동", "Show keyboard shortcuts": "키보드 단축키 보기",
      "Open or close the menu": "메뉴 열기 또는 닫기", "Open or close bookmarks": "북마크 열기 또는 닫기", "Open or close settings": "설정 열기 또는 닫기", "Go to the home page": "홈으로 이동",
      "Go to People": "인물 페이지로 이동", "Go to By Year": "연도별 페이지로 이동", "Next page": "다음 페이지", "Previous page": "이전 페이지",
      "Expand all sections": "모든 섹션 펼치기", "Collapse all sections": "모든 섹션 접기", "Close menus, panels, and search": "메뉴, 패널, 검색 닫기", "The home page lists every guideline two ways: Page Type groups them by the screen you are designing, Task Type by what you are trying to do. The menu (☰) offers the same two views on every page. Your choice is remembered.": "홈페이지에서는 모든 가이드라인을 두 가지 방식으로 볼 수 있습니다. 페이지 유형은 디자인하는 화면별로, 작업 유형은 하려는 일별로 묶습니다. 메뉴(☰)를 열면 어느 페이지에서나 같은 두 가지 보기를 쓸 수 있습니다. 선택한 보기는 기억됩니다.",
      "Search matches page titles, the cards on each page, people, and glossary terms as you type. Pick a result to open it, or press Enter to open the first match.": "입력하는 대로 페이지 제목, 각 페이지의 카드, 인물, 용어집의 용어를 찾아 줍니다. 결과를 골라 열거나 Enter 키를 눌러 첫 번째 결과를 여세요.", "Each page opens with the origin of the idea and the law stated plainly, followed by cards showing how to apply it, a section on AI interfaces, and further reading. Chips on a card link to the most relevant neighboring page.": "각 페이지는 개념의 유래와 쉽게 풀어 쓴 법칙으로 시작해 적용 방법을 보여 주는 카드, AI 인터페이스를 다룬 섹션, 더 읽을거리로 이어집니다. 카드에 있는 칩은 가장 관련 깊은 이웃 페이지로 연결됩니다.", "Hover any illustration for a copy button that places it on your clipboard as an SVG, named after its card, ready for Figma or a document.": "일러스트에 마우스를 올리면 복사 버튼이 나타납니다. 버튼을 누르면 카드 이름이 붙은 SVG가 클립보드에 복사되어 Figma나 문서에 바로 붙여 넣을 수 있습니다.", "The bookmark button beside a page title keeps the page in this browser only. Open your list from the bookmark icon in the top bar, where you can revisit or remove pages.": "페이지 제목 옆의 북마크 버튼을 누르면 이 브라우저에만 페이지가 저장됩니다. 상단 바의 북마크 아이콘으로 목록을 열어 페이지를 다시 찾아가거나 삭제할 수 있습니다.",
      "Choose a theme, language, and font size, or turn keyboard shortcuts off. Changes apply when you save; a new language opens the same page at its translated address.": "테마, 언어, 글자 크기를 고르거나 키보드 단축키를 끌 수 있습니다. 변경 사항은 저장하면 적용됩니다. 언어를 바꾸면 같은 페이지가 번역된 주소로 열립니다.", "Page": "페이지", "Section": "섹션", "Clear all": "모두 지우기",
      "Remove bookmark": "북마크 삭제", "No bookmarks yet. Use the bookmark button beside any page title to save it here.": "아직 북마크가 없습니다. 페이지 제목 옆의 북마크 버튼을 누르면 여기에 저장됩니다.", "Results for “{q}”": "“{q}” 검색 결과", "Pages": "페이지",
      "Sections": "섹션", "No results found": "검색 결과가 없습니다", "Clear search": "검색어 지우기", "The Ratio": "비율",
      "The Rule": "법칙", "The Pattern": "패턴", "The Problem": "문제", "When to Use": "언제 쓰는가",
      "How to Use": "어떻게 쓰는가", "Reading and Attention": "읽기와 주의", "Visual Design": "시각 디자인", "Heuristics and Principles": "휴리스틱과 원칙",
      "Cognitive Laws": "인지 법칙", "Further Reading": "더 읽을거리", "Where to go": "갈 만한 곳", "Origin": "유래",
      "The Universal Set": "유니버설 세트", "Designing with Icons": "아이콘을 활용한 디자인", "The Four Principles": "네 가지 원칙", "Key Success Criteria": "주요 성공 기준",
      "The Founders of the Laws": "법칙을 세운 사람들", "Cited Along the Way": "본문에 인용된 사람들", "About This Site": "이 사이트 소개", "Elsewhere": "다른 채널",
      "Comparison": "비교", "Relationship": "관계", "Distribution": "분포", "Composition": "구성",
      "Grid Systems": "그리드 시스템", "Visual Hierarchy": "시각적 위계", "Watch for": "주의할 점", "Use when": "쓸 때",
      "Best for": "적합한 곳", "Coined by": "제안자", "Source": "출처", "Test": "점검",
      "Avoid when": "피할 때", "In practice": "실무에서는", "Implication": "시사점", "Means": "의미",
      "Effect": "효과", "Context": "맥락", "Shift": "변화", "Examples": "예시",
      "Pattern": "패턴", "Risk": "위험", "Counter": "대책", "Lives": "위치",
      "Defined": "정의", "Pairs with": "함께 쓸 것", "Fix": "해결책", "Apply": "적용",
      "Rule": "규칙", "Tactic": "실행 방법", "Don't": "하지 말 것", "Audience": "대상",
      "Recognition": "인지도", "Show": "보여 줄 것", "Avoid": "피할 것", "Cost": "비용",
      "Tactics": "실행 방법", "Result": "결과", "Failure mode": "실패 유형", "Lever": "지렛대",
      "Always": "항상", "Goal": "목표", "Fails when": "실패할 때", "Across": "적용 범위",
      "Principle": "원칙", "Surface": "드러낼 것", "Skip": "건너뛸 것", "Design for": "설계 대상",
      "Place here": "배치할 것", "Why": "이유", "Tools": "도구", "Then": "그다음",
      "Original": "원전", "Guidelines": "가이드라인", "Default": "기본값", "Symptoms": "증상",
      "Symptom": "증상", "Upside": "장점", "Contains": "포함 내용", "Channels": "채널",
      "Built from": "바탕", "Apply to": "적용 대상", "Question": "질문", "Use": "사용",
      "Prefer": "권장", "Catches": "걸러 내는 것"
    }
  };

  // titles[page-h1] = [fr, de, es, ja, zh, sv, ko]
  const TITLES = {
    "Doherty Threshold": ["Seuil de Doherty", "Doherty-Schwelle", "Umbral de Doherty", "ドハティのしきい値", "多尔蒂阈值", "Dohertytröskeln", "도허티 임계"],
    "Serial Position Effect": ["Effet de position sérielle", "Serieller Positionseffekt", "Efecto de posición serial", "系列位置効果", "系列位置效应", "Seriepositionseffekten", "서열 위치 효과"],
    "IKEA Effect": ["Effet IKEA", "IKEA-Effekt", "Efecto IKEA", "イケア効果", "宜家效应", "IKEA-effekten", "이케아 효과"],
    "Labor Illusion": ["Illusion du travail", "Arbeitsillusion", "Ilusión del esfuerzo", "労働の錯覚", "劳动错觉", "Arbetsillusionen", "노동 착각"],
    "Endowed Progress Effect": ["Effet de progression offerte", "Endowed-Progress-Effekt", "Efecto del progreso dotado", "エンダウド・プログレス効果", "禀赋进度效应", "Effekten av givet framsteg", "부여된 진행 효과"],
    "Goal-Gradient Effect": ["Effet de gradient d’objectif", "Zielgradienteneffekt", "Efecto del gradiente de meta", "目標勾配効果", "目标梯度效应", "Målgradienteffekten", "목표 기울기 효과"],
    "Spacing Effect": ["Effet d’espacement", "Spacing-Effekt", "Efecto de espaciamiento", "間隔効果", "间隔效应", "Spacingeffekten", "간격 효과"],
    "Contour Bias": ["Biais des contours", "Kontur-Bias", "Sesgo de contorno", "輪郭バイアス", "轮廓偏好", "Konturbias", "윤곽 편향"],
    "Automation Bias": ["Biais d’automatisation", "Automation Bias", "Sesgo de automatización", "自動化バイアス", "自动化偏差", "Automationsbias", "자동화 편향"],
    "Algorithm Aversion": ["Aversion aux algorithmes", "Algorithmus-Aversion", "Aversión a los algoritmos", "アルゴリズム嫌悪", "算法厌恶", "Algoritmaversion", "알고리즘 회피"],
    "Release Log": ["Journal des versions", "Versionsverlauf", "Registro de cambios", "リリースログ", "更新日志", "Versionslogg", "릴리스 로그"],
    "By Year": ["Par année", "Nach Jahr", "Por año", "年代順", "按年份", "Per år", "연도별"],
    "Uncanny Valley": ["Vallée de l’étrange", "Uncanny Valley", "Valle inquietante", "不気味の谷", "恐怖谷", "Kusliga dalen", "불쾌한 골짜기"],
    "Von Restorff Effect": ["Effet von Restorff", "Von-Restorff-Effekt", "Efecto von Restorff", "フォン・レストルフ効果", "冯·雷斯托夫效应", "Von Restorff-effekten", "폰 레스토프 효과"],
    "Zeigarnik Effect": ["Effet Zeigarnik", "Zeigarnik-Effekt", "Efecto Zeigarnik", "ツァイガルニク効果", "蔡格尼克效应", "Zeigarnikeffekten", "자이가르닉 효과"],
    "Flow": ["Flow", "Flow", "Flow", "フロー", "心流", "Flow", "몰입"],
    "Peak-End Rule": ["Règle pic-fin", "Peak-End-Regel", "Regla del pico y final", "ピーク・エンドの法則", "峰终定律", "Peak-end-regeln", "피크엔드 법칙"],
    "Aesthetic-Usability Effect": ["Effet esthétique-utilisabilité", "Ästhetik-Usability-Effekt", "Efecto estética-usabilidad", "美的ユーザビリティ効果", "美即好用效应", "Estetik-användbarhetseffekten", "심미적 사용성 효과"],
    "Mere-Exposure Effect": ["Effet de simple exposition", "Mere-Exposure-Effekt", "Efecto de mera exposición", "単純接触効果", "单纯曝光效应", "Exponeringseffekten", "단순 노출 효과"],
    "Shneiderman's Eight Golden Rules": ["Les huit règles d’or de Shneiderman", "Shneidermans acht goldene Regeln", "Las ocho reglas de oro de Shneiderman", "シュナイダーマンの8つの黄金律", "施耐德曼八大黄金法则", "Shneidermans åtta gyllene regler", "슈나이더만의 8가지 황금률"],
    "Progressive Disclosure": ["Divulgation progressive", "Progressive Offenlegung", "Divulgación progresiva", "段階的開示", "渐进式披露", "Stegvis visning", "점진적 공개"],
    "Steering Law": ["Loi du pilotage", "Steering-Gesetz", "Ley de conducción", "ステアリングの法則", "转向定律", "Styrningslagen", "조향 법칙"],
    "Stimulus-Response Compatibility": ["Compatibilité stimulus-réponse", "Reiz-Reaktions-Kompatibilität", "Compatibilidad estímulo-respuesta", "刺激反応適合性", "刺激-反应相容性", "Stimulus-respons-kompatibilitet", "자극-반응 양립성"],
    "Cognitive Load Theory": ["Théorie de la charge cognitive", "Cognitive-Load-Theorie", "Teoría de la carga cognitiva", "認知負荷理論", "认知负荷理论", "Teorin om kognitiv belastning", "인지 부하 이론"],
    "Chesterton's Fence": ["La clôture de Chesterton", "Chestertons Zaun", "La valla de Chesterton", "チェスタトンのフェンス", "切斯特顿的栅栏", "Chestertons staket", "체스터턴의 울타리"],
    "Curse of Knowledge": ["Malédiction du savoir", "Fluch des Wissens", "Maldición del conocimiento", "知識の呪い", "知识的诅咒", "Kunskapens förbannelse", "지식의 저주"],
    "Mental Models": ["Modèles mentaux", "Mentale Modelle", "Modelos mentales", "メンタルモデル", "心智模型", "Mentala modeller", "멘탈 모델"],
    "Hick's Law": ["Loi de Hick", "Hicksches Gesetz", "Ley de Hick", "ヒックの法則", "希克定律", "Hicks lag", "힉의 법칙"],
    "Fitts's Law": ["Loi de Fitts", "Fitts’ Gesetz", "Ley de Fitts", "フィッツの法則", "菲茨定律", "Fitts lag", "피츠의 법칙"],
    "Conway's Law": ["Loi de Conway", "Conways Gesetz", "Ley de Conway", "コンウェイの法則", "康威定律", "Conways lag", "콘웨이의 법칙"],
    "Jakob's Law": ["Loi de Jakob", "Jakobs Gesetz", "Ley de Jakob", "ヤコブの法則", "雅各布定律", "Jakobs lag", "제이콥의 법칙"],
    "Microsoft’s 18 AI Guidelines": ["Les 18 règles d’IA de Microsoft", "Microsofts 18 KI-Richtlinien", "Las 18 directrices de IA de Microsoft", "マイクロソフトの18のAIガイドライン", "微软的 18 条 AI 准则", "Microsofts 18 riktlinjer för AI", "마이크로소프트의 18가지 AI 가이드라인"],
    "Ebbinghaus Illusion": ["Illusion d’Ebbinghaus", "Ebbinghaus-Täuschung", "Ilusión de Ebbinghaus", "エビングハウス錯視", "艾宾浩斯错觉", "Ebbinghausillusionen", "에빙하우스 착시"],
    "Survivorship Bias": ["Biais du survivant", "Survivorship Bias", "Sesgo de supervivencia", "生存者バイアス", "幸存者偏差", "Överlevnadsbias", "생존자 편향"],
    "Change Blindness": ["Cécité au changement", "Veränderungsblindheit", "Ceguera al cambio", "変化盲", "变化盲视", "Förändringsblindhet", "변화맹"],
    "Inattentional Blindness": ["Cécité d’inattention", "Unaufmerksamkeitsblindheit", "Ceguera por falta de atención", "非注意性盲目", "非注意盲视", "Ouppmärksamhetsblindhet", "무주의 맹시"],
    "Principle of Least Astonishment": ["Principe de moindre surprise", "Prinzip der geringsten Überraschung", "Principio de menor sorpresa", "驚き最小の原則", "最小惊讶原则", "Principen om minsta överraskning", "최소 놀람의 원칙"],
    "Dark Patterns": ["Dark patterns", "Dark Patterns", "Patrones oscuros", "ダークパターン", "暗黑模式", "Mörka mönster", "다크 패턴"],
    "Silver Ratio": ["Nombre d’argent", "Silberner Schnitt", "Número de plata", "白銀比", "白银比例", "Silversnittet", "은비"],
    "Aspect Ratio": ["Format d’image", "Seitenverhältnis", "Relación de aspecto", "アスペクト比", "宽高比", "Bildförhållande", "화면비"],
    "Line Length": ["Longueur de ligne", "Zeilenlänge", "Longitud de línea", "行長", "行长", "Radlängd", "행 길이"],
    "Negative Space": ["Espace négatif", "Negativraum", "Espacio negativo", "ネガティブスペース", "负空间", "Negativt utrymme", "네거티브 스페이스"],
    "Satisficing": ["Satisficing", "Satisficing", "Satisfacción suficiente", "満足化", "满意即可原则", "Satisficing", "만족화"],
    "Choice Architecture": ["Architecture du choix", "Entscheidungsarchitektur", "Arquitectura de la elección", "選択アーキテクチャ", "选择架构", "Valarkitektur", "선택 설계"],
    "Nudge Theory": ["Théorie du nudge", "Nudge-Theorie", "Teoría del empujón", "ナッジ理論", "助推理论", "Nudgeteorin", "넛지 이론"],
    "Psychological Reactance": ["Réactance psychologique", "Psychologische Reaktanz", "Reactancia psicológica", "心理的リアクタンス", "心理抗拒", "Psykologisk reaktans", "심리적 반발"],
    "Default Effect": ["Effet de défaut", "Default-Effekt", "Efecto predeterminado", "デフォルト効果", "默认效应", "Standardvalseffekten", "기본값 효과"],
    "Social Proof": ["Preuve sociale", "Sozialer Beweis", "Prueba social", "社会的証明", "社会认同", "Socialt bevis", "사회적 증거"],
    "Scarcity Effect": ["Effet de rareté", "Knappheitseffekt", "Efecto de escasez", "希少性効果", "稀缺效应", "Knapphetseffekten", "희소성 효과"],
    "Alarm Fatigue": ["Fatigue des alarmes", "Alarmmüdigkeit", "Fatiga de alarmas", "アラーム疲労", "警报疲劳", "Larmtrötthet", "알람 피로"],
    "Anchoring Effect": ["Effet d’ancrage", "Ankereffekt", "Efecto ancla", "アンカリング効果", "锚定效应", "Ankringseffekten", "앵커링 효과"],
    "Decoy Effect": ["Effet de leurre", "Decoy-Effekt", "Efecto señuelo", "おとり効果", "诱饵效应", "Lockbeteseffekten", "미끼 효과"],
    "Framing Effect": ["Effet de cadrage", "Framing-Effekt", "Efecto de encuadre", "フレーミング効果", "框架效应", "Inramningseffekten", "프레이밍 효과"],
    "Curb Cut Effect": ["Effet bateau de trottoir", "Curb-Cut-Effekt", "Efecto rampa", "カーブカット効果", "路缘坡效应", "Trottoarkantseffekten", "커브컷 효과"],
    "Lindy Effect": ["Effet Lindy", "Lindy-Effekt", "Efecto Lindy", "リンディ効果", "林迪效应", "Lindyeffekten", "린디 효과"],
    "Müller-Lyer Illusion": ["Illusion de Müller-Lyer", "Müller-Lyer-Täuschung", "Ilusión de Müller-Lyer", "ミュラー・リヤー錯視", "缪勒-莱尔错觉", "Müller-Lyer-illusionen", "뮐러-라이어 착시"],
    "Visual Search": ["Recherche visuelle", "Visuelle Suche", "Búsqueda visual", "視覚探索", "视觉搜索", "Visuell sökning", "시각 탐색"],
    "Denomination Effect": ["Effet de dénomination", "Stückelungseffekt", "Efecto denominación", "額面効果", "面额效应", "Valöreffekten", "액면가 효과"],
    "Ambiguity Effect": ["Effet d’ambiguïté", "Ambiguitätseffekt", "Efecto de ambigüedad", "曖昧さ効果", "模糊效应", "Tvetydighetseffekten", "모호성 효과"],
    "Hyperbolic Discounting": ["Actualisation hyperbolique", "Hyperbolisches Diskontieren", "Descuento hiperbólico", "双曲割引", "双曲贴现", "Hyperbolisk diskontering", "과도한 가치 폄하"],
    "Banner Blindness": ["Cécité aux bannières", "Bannerblindheit", "Ceguera a los banners", "バナー・ブラインドネス", "横幅盲视", "Bannerblindhet", "배너 맹시"],
    "Picture Superiority Effect": ["Effet de supériorité de l’image", "Bildüberlegenheitseffekt", "Efecto de superioridad de la imagen", "画像優位性効果", "图片优势效应", "Bildöverlägsenhetseffekten", "그림 우월성 효과"],
    "Processing Fluency": ["Fluidité de traitement", "Verarbeitungsflüssigkeit", "Fluidez de procesamiento", "処理流暢性", "加工流畅性", "Bearbetningsflyt", "처리 유창성"],
    "Chartjunk": ["Chartjunk", "Chartjunk", "Chartjunk", "チャートジャンク", "图表垃圾", "Diagramskräp", "차트정크"],
    "Explainability": ["Explicabilité", "Erklärbarkeit", "Explicabilidad", "説明可能性", "可解释性", "Förklarbarhet", "설명 가능성"],
    "Trust Calibration": ["Calibration de la confiance", "Vertrauenskalibrierung", "Calibración de la confianza", "信頼の較正", "信任校准", "Förtroendekalibrering", "신뢰 보정"],
    "Decision Fatigue": ["Fatigue décisionnelle", "Entscheidungsmüdigkeit", "Fatiga de decisión", "決断疲れ", "决策疲劳", "Beslutströtthet", "결정 피로"],
    "Principle of Least Privilege": ["Principe du moindre privilège", "Prinzip der minimalen Rechte", "Principio de mínimo privilegio", "最小権限の原則", "最小权限原则", "Principen om minsta behörighet", "최소 권한의 원칙"],
    "Cognitive Models of Information Retrieval": ["Modèles cognitifs de la recherche d’information", "Kognitive Modelle des Information Retrieval", "Modelos cognitivos de recuperación de información", "情報検索の認知モデル", "信息检索的认知模型", "Kognitiva modeller för informationssökning", "정보 검색의 인지 모델"],
    "Information Foraging Theory": ["Théorie du fourragement informationnel", "Information-Foraging-Theorie", "Teoría del forrajeo de información", "情報採餌理論", "信息觅食理论", "Teorin om informationsfödosök", "정보 채집 이론"],
    "Miller's Law": ["Loi de Miller", "Millers Gesetz", "Ley de Miller", "ミラーの法則", "米勒定律", "Millers lag", "밀러의 법칙"],
    "Recognition Over Recall": ["Reconnaissance plutôt que rappel", "Wiedererkennen statt Erinnern", "Reconocimiento antes que recuerdo", "想起より認識", "识别优于回忆", "Igenkänning framför återkallning", "회상보다 재인"],
    "Gall's Law": ["Loi de Gall", "Galls Gesetz", "Ley de Gall", "ゴールの法則", "加尔定律", "Galls lag", "갈의 법칙"],
    "Goodhart's Law": ["Loi de Goodhart", "Goodharts Gesetz", "Ley de Goodhart", "グッドハートの法則", "古德哈特定律", "Goodharts lag", "굿하트의 법칙"],
    "Hofstadter's Law": ["Loi de Hofstadter", "Hofstadters Gesetz", "Ley de Hofstadter", "ホフスタッターの法則", "侯世达定律", "Hofstadters lag", "호프스태터의 법칙"],
    "Postel's Law": ["Loi de Postel", "Postels Gesetz", "Ley de Postel", "ポステルの法則", "波斯特尔定律", "Postels lag", "포스텔의 법칙"],
    "Tesler's Law": ["Loi de Tesler", "Teslers Gesetz", "Ley de Tesler", "テスラーの法則", "特斯勒定律", "Teslers lag", "테슬러의 법칙"],
    "Weber-Fechner Law": ["Loi de Weber-Fechner", "Weber-Fechner-Gesetz", "Ley de Weber-Fechner", "ウェーバー・フェヒナーの法則", "韦伯-费希纳定律", "Weber-Fechners lag", "베버-페히너의 법칙"],
    "Yerkes-Dodson Law": ["Loi de Yerkes-Dodson", "Yerkes-Dodson-Gesetz", "Ley de Yerkes-Dodson", "ヤーキーズ・ドットソンの法則", "耶基斯-多德森定律", "Yerkes-Dodsons lag", "여키스-도슨 법칙"],
    "Human-in-the-Loop": ["Humain dans la boucle", "Human-in-the-Loop", "Humano en el bucle", "ヒューマン・イン・ザ・ループ", "人在回路中", "Människan i loopen", "휴먼 인 더 루프"],
    "Out-of-the-Loop Problem": ["Problème de sortie de boucle", "Out-of-the-Loop-Problem", "Problema de estar fuera del bucle", "アウト・オブ・ザ・ループ問題", "脱离回路问题", "Problemet utanför loopen", "아웃 오브 더 루프 문제"],
    "Stroop Effect": ["Effet Stroop", "Stroop-Effekt", "Efecto Stroop", "ストループ効果", "斯特鲁普效应", "Stroopeffekten", "스트루프 효과"],
    "Zipf’s Law": ["Loi de Zipf", "Zipfsches Gesetz", "Ley de Zipf", "ジップの法則", "齐普夫定律", "Zipfs lag", "지프의 법칙"],
    "Pareto Principle": ["Principe de Pareto", "Pareto-Prinzip", "Principio de Pareto", "パレートの法則", "帕累托法则", "Paretoprincipen", "파레토 법칙"],
    "Paradox of Choice": ["Paradoxe du choix", "Paradox der Wahl", "Paradoja de la elección", "選択のパラドックス", "选择悖论", "Valets paradox", "선택의 역설"],
    "Power Law of Practice": ["Loi de puissance de la pratique", "Potenzgesetz der Übung", "Ley de potencia de la práctica", "練習の冪法則", "练习幂定律", "Övningens potenslag", "연습의 멱법칙"],
    "Fogg Behavior Model": ["Modèle comportemental de Fogg", "Fogg-Verhaltensmodell", "Modelo de conducta de Fogg", "フォッグ行動モデル", "福格行为模型", "Foggs beteendemodell", "포그 행동 모델"],
    "Self-Determination Theory": ["Théorie de l’autodétermination", "Selbstbestimmungstheorie", "Teoría de la autodeterminación", "自己決定理論", "自我决定理论", "Självbestämmandeteorin", "자기결정성 이론"],
    "Hook Model": ["Modèle Hook", "Hook-Modell", "Modelo Hook", "フックモデル", "上瘾模型", "Hook-modellen", "훅 모델"],
    "Variable Rewards": ["Récompenses variables", "Variable Belohnungen", "Recompensas variables", "変動報酬", "多变奖励", "Variabla belöningar", "가변적 보상"],
    "Gestalt Principles": ["Principes de la Gestalt", "Gestaltprinzipien", "Principios de la Gestalt", "ゲシュタルトの原則", "格式塔原则", "Gestaltprinciperna", "게슈탈트 원리"],
    "Gutenberg Principle": ["Principe de Gutenberg", "Gutenberg-Prinzip", "Principio de Gutenberg", "グーテンベルクの原則", "古腾堡原则", "Gutenbergprincipen", "구텐베르크 원리"],
    "Eye Scanning Patterns": ["Schémas de lecture visuelle", "Blickmuster", "Patrones de escaneo visual", "視線走査パターン", "视觉扫描模式", "Blickmönster", "시선 스캔 패턴"],
    "Eye-Scanning Patterns": ["Schémas de lecture visuelle", "Blickmuster", "Patrones de escaneo visual", "視線走査パターン", "视觉扫描模式", "Blickmönster", "시선 스캔 패턴"],
    "Data Visualization": ["Visualisation de données", "Datenvisualisierung", "Visualización de datos", "データビジュアライゼーション", "数据可视化", "Datavisualisering", "데이터 시각화"],
    "Grid and Hierarchy": ["Grille et hiérarchie", "Raster und Hierarchie", "Retícula y jerarquía", "グリッドと階層", "网格与层级", "Rutnät och hierarki", "그리드와 위계"],
    "Golden Ratio": ["Nombre d’or", "Goldener Schnitt", "Proporción áurea", "黄金比", "黄金比例", "Gyllene snittet", "황금비"],
    "Rule of Thirds": ["Règle des tiers", "Drittelregel", "Regla de los tercios", "三分割法", "三分法", "Tredjedelsregeln", "삼분할 법칙"],
    "Rule of Odds": ["Règle des nombres impairs", "Regel der ungeraden Zahl", "Regla de los impares", "奇数の法則", "奇数法则", "Regeln om udda antal", "홀수의 법칙"],
    "Canons of Page Construction": ["Canons de construction de la page", "Kanons des Seitenaufbaus", "Cánones de construcción de página", "ページ構成のカノン", "版面构成法则", "Kanoner för sidans uppbyggnad", "페이지 구성의 캐논"],
    "Navigation Patterns": ["Modèles de navigation", "Navigationsmuster", "Patrones de navegación", "ナビゲーションパターン", "导航模式", "Navigeringsmönster", "내비게이션 패턴"],
    "Universal Icons": ["Icônes universelles", "Universelle Icons", "Iconos universales", "ユニバーサルアイコン", "通用图标", "Universella ikoner", "유니버설 아이콘"],
    "Nielsen's 10 Heuristics": ["Les 10 heuristiques de Nielsen", "Nielsens 10 Heuristiken", "Las 10 heurísticas de Nielsen", "ニールセンの10ヒューリスティクス", "尼尔森十大启发式原则", "Nielsens 10 heuristiker", "닐슨의 10가지 휴리스틱"],
    "Nielsen's 10 Usability Heuristics": ["Les 10 heuristiques de Nielsen", "Nielsens 10 Heuristiken", "Las 10 heurísticas de Nielsen", "ニールセンの10ヒューリスティクス", "尼尔森十大启发式原则", "Nielsens 10 heuristiker", "닐슨의 10가지 휴리스틱"],
    "Norman's Principles": ["Principes de Norman", "Normans Prinzipien", "Principios de Norman", "ノーマンの原則", "诺曼原则", "Normans principer", "노먼의 원칙"],
    "Dieter Rams' 10 Principles": ["Les 10 principes de Dieter Rams", "Dieter Rams’ 10 Prinzipien", "Los 10 principios de Dieter Rams", "ディーター・ラムスの10原則", "迪特·拉姆斯十大原则", "Dieter Rams 10 principer", "디터 람스의 10가지 원칙"],
    "Dieter Rams' 10 Principles of Good Design": ["Les 10 principes de Dieter Rams", "Dieter Rams’ 10 Prinzipien", "Los 10 principios de Dieter Rams", "ディーター・ラムスの10原則", "迪特·拉姆斯十大原则", "Dieter Rams 10 principer", "디터 람스의 10가지 원칙"],
    "Rams' 10 Principles": ["Les 10 principes de Rams", "Rams’ 10 Prinzipien", "Los 10 principios de Rams", "ラムスの10原則", "拉姆斯十大原则", "Rams 10 principer", "람스의 10가지 원칙"],
    "Tognazzini's First Principles": ["Premiers principes de Tognazzini", "Tognazzinis Grundprinzipien", "Primeros principios de Tognazzini", "トグナッツィーニの第一原則", "托格纳齐尼第一原则", "Tognazzinis grundprinciper", "토그나치니의 제1원칙"],
    "WCAG and POUR": ["WCAG et POUR", "WCAG und POUR", "WCAG y POUR", "WCAGとPOUR", "WCAG与POUR", "WCAG och POUR", "WCAG와 POUR"],
    "UX Guidelines": ["UX Guidelines", "UX Guidelines", "UX Guidelines", "UX Guidelines", "UX Guidelines", "UX Guidelines", "UX Guidelines"],
    "Design System": ["Système de design", "Designsystem", "Sistema de diseño", "デザインシステム", "设计系统", "Designsystem", "디자인 시스템"],
    "Glossary": ["Glossaire", "Glossar", "Glosario", "用語集", "术语表", "Ordlista", "용어집"],
    "People": ["Personnalités", "Personen", "Personas", "人物", "人物", "Personer", "인물"],
    "Privacy Policy": ["Politique de confidentialité", "Datenschutzerklärung", "Política de privacidad", "プライバシーポリシー", "隐私政策", "Integritetspolicy", "개인정보 처리방침"],
    "About": ["À propos", "Über", "Acerca de", "概要", "关于", "Om", "소개"],
    "Site Map": ["Plan du site", "Sitemap", "Mapa del sitio", "サイトマップ", "网站地图", "Webbplatskarta", "사이트맵"]
  };

  // per-page tagline and subtitle: PAGE[data-page or filename] = { tag: {...}, sub: {...} }
  const HEAD = {
    "index": { sub: {
      fr: "Une bibliothèque grandissante de 104 références UX fondées sur la recherche, pour les designers, chercheurs et ingénieurs.",
      de: "Eine wachsende Bibliothek von 104 forschungsbasierten UX-Referenzen für Designer, Forschende und Entwickler.",
      es: "Una biblioteca creciente de 104 referencias de UX basadas en la investigación para diseñadores, investigadores e ingenieros.",
      ja: "研究に裏付けられた104件のUXリファレンスからなる、デザイナー、リサーチャー、エンジニアのための成長し続けるライブラリ。",
      zh: "一个不断成长的资料库，收录104篇以研究为依据的UX参考，为设计师、研究者和工程师而建。",
      sv: "Ett växande bibliotek med 104 forskningsbaserade UX-referenser för designer, forskare och utvecklare.",
      ko: "디자이너, 리서처, 엔지니어를 위해 연구로 뒷받침된 UX 레퍼런스 104가지를 모은, 계속 늘어나는 라이브러리." } },
    "hick": { tag: {
      fr: "Plus de choix, des décisions plus longues.", de: "Mehr Auswahl, längere Entscheidungen.", es: "Más opciones, decisiones más largas.", ja: "選択肢が増えるほど、決定は遅くなる。", zh: "选择越多，决定越慢。",
      sv: "Fler val, längre beslut.",
      ko: "선택지가 많을수록 결정은 느려진다." }, sub: {
      fr: "Plus vous présentez de choix, plus chaque décision prend du temps. La loi de Hick façonne les menus, les réglages et l’onboarding — ainsi que les techniques pour la contourner.",
      de: "Je mehr Auswahl Sie anbieten, desto länger dauert jede Entscheidung. Das Hicksche Gesetz prägt Menüs, Einstellungen und Onboarding – und die Techniken, die es umgehen.",
      es: "Cuantas más opciones presentas, más tarda cada decisión. La ley de Hick da forma a menús, ajustes y onboarding — junto con las técnicas para sortearla.",
      ja: "提示する選択肢が多いほど、あらゆる決定に時間がかかる。ヒックの法則はメニュー、設定、オンボーディングの設計と、その回避テクニックを形づくる。",
      zh: "呈现的选择越多，每个决定花的时间就越长。希克定律塑造着菜单、设置和新手引导——以及绕过它的各种技巧。",
      sv: "Ju fler val du visar, desto längre tar varje beslut. Hicks lag formar menyer, inställningar och onboarding – liksom de tekniker som kringgår den.",
      ko: "선택지를 늘릴수록 결정에 걸리는 시간도 길어진다. 힉의 법칙은 메뉴와 설정, 온보딩은 물론 이 법칙을 우회하는 기법에도 영향을 준다." } },
    "fitts": { tag: {
      fr: "Grand et proche.", de: "Groß und nah.", es: "Grande y cerca.", ja: "大きく、近くに。", zh: "又大又近。",
      sv: "Ju större och närmare målet är, desto snabbare träffar du.",
      ko: "타깃이 크고 가까울수록 더 빨리 누른다." }, sub: {
      fr: "Le temps pour atteindre une cible dépend de sa taille et de sa distance. La loi de Fitts régit chaque bouton, lien et zone tactile — et explique pourquoi les bords et les coins semblent si rapides.",
      de: "Die Zeit zum Treffen eines Ziels hängt von Größe und Entfernung ab. Fitts’ Gesetz bestimmt jeden Button, Link und jedes Tippziel – und erklärt, warum sich Ränder und Ecken so schnell anfühlen.",
      es: "El tiempo para alcanzar un objetivo depende de su tamaño y distancia. La ley de Fitts gobierna cada botón, enlace y zona táctil — y explica por qué los bordes y esquinas se sienten tan rápidos.",
      ja: "ターゲットに到達する時間は、その大きさと距離で決まる。フィッツの法則はすべてのボタン、リンク、タップ領域を支配し、画面の端や角がなぜ速く感じられるかを説明する。",
      zh: "命中目标所需的时间取决于它的大小和距离。菲茨定律支配着每个按钮、链接和触控目标——也解释了为什么屏幕边缘和角落用起来特别快。",
      sv: "Tiden det tar att träffa ett mål beror på dess storlek och avstånd. Fitts lag styr varje knapp, länk och tryckyta – och förklarar varför kanter och hörn känns så snabba.",
      ko: "타깃을 누르는 데 걸리는 시간은 크기와 거리에 달려 있다. 피츠의 법칙은 모든 버튼과 링크, 탭 영역에 적용되며, 화면의 가장자리와 모서리가 왜 그토록 빠르게 느껴지는지도 설명해 준다." } },
    "conway": { tag: {
      fr: "Toute organisation qui conçoit un système produit un design qui copie son organigramme.", de: "Jede Organisation, die ein System entwirft, erzeugt ein Design, das ihr Organigramm kopiert.", es: "Toda organización que diseña un sistema produce un diseño que copia su organigrama.", ja: "システムを設計する組織は、組織図を写し取った設計を生み出す。", zh: "设计系统的组织，其产出必然复制该组织的沟通结构。",
      sv: "Varje organisation som designar ett system skapar en design som kopierar organisationsschemat.",
      ko: "시스템을 설계하는 조직은 조직도를 그대로 베낀 설계를 내놓는다." }, sub: {
      fr: "L’observation de Melvin Conway (1967) sur la programmation — et la règle la plus fiable pour prédire où un produit aura des coutures. Partout où l’équipe doit passer le relais, le produit le fait aussi.",
      de: "Melvin Conways Beobachtung von 1967 über das Programmieren – und die zuverlässigste Regel, um vorherzusagen, wo ein Produkt Nähte haben wird. Wo immer das Team übergeben muss, tut es das Produkt auch.",
      es: "La observación de Melvin Conway (1967) sobre la programación — y la regla más fiable para predecir dónde tendrá costuras un producto. Donde el equipo tiene que pasar el trabajo, el producto también.",
      ja: "1967年のメルヴィン・コンウェイの観察——プロダクトの「継ぎ目」がどこにできるかを予測する最も確実なルール。チームが仕事を引き継ぐ場所には、プロダクトにも継ぎ目ができる。",
      zh: "梅尔文·康威1967年对编程的观察——预测产品会在哪里出现接缝的最可靠规则。团队需要交接的地方，产品也会有接缝。",
      sv: "Melvin Conways iakttagelse om programmering från 1968 – och den mest pålitliga regeln för att förutsäga var en produkt får skarvar. Där teamet måste lämna över arbete gör produkten det också.",
      ko: "멜빈 콘웨이가 1968년 프로그래밍을 두고 남긴 관찰이자, 제품의 어디에 이음매가 생길지 예측하는 가장 믿을 만한 규칙이다. 팀이 일을 넘겨주는 지점마다 제품도 끊긴다." } },
    "jakob": { tag: {
      fr: "Les utilisateurs passent le plus clair de leur temps sur d’autres sites.", de: "Nutzer verbringen die meiste Zeit auf anderen Websites.", es: "Los usuarios pasan la mayor parte del tiempo en otros sitios.", ja: "ユーザーは他のサイトで大半の時間を過ごしている。", zh: "用户的大部分时间花在其他网站上。",
      sv: "Användarna tillbringar större delen av sin tid på andra webbplatser.",
      ko: "사용자는 대부분의 시간을 다른 사이트에서 보낸다." }, sub: {
      fr: "Les gens passent le plus clair de leur temps sur d’autres sites, donc ils s’attendent à ce que le vôtre fonctionne pareil. Suivez les conventions — et restez attentif, car l’IA est en train de les réécrire.",
      de: "Menschen verbringen die meiste Zeit auf anderen Websites und erwarten, dass Ihre genauso funktioniert. Folgen Sie den Konventionen – und bleiben Sie wachsam, denn KI schreibt gerade um, was Konvention bedeutet.",
      es: "La gente pasa la mayor parte del tiempo en otros sitios, así que espera que el tuyo funcione igual. Sigue las convenciones — y presta atención, porque la IA está reescribiendo lo que significan.",
      ja: "人々は他のサイトで大半の時間を過ごすため、あなたのサイトも同じように動くことを期待する。慣習に従うこと——そしてAIが慣習を書き換えつつある今、注意深く見守ること。",
      zh: "人们的大部分时间花在其他网站上，所以他们期望你的网站也一样运作。遵循惯例——并保持关注，因为AI正在改写惯例的定义。",
      sv: "Människor tillbringar större delen av sin tid på andra webbplatser, så de förväntar sig att din fungerar på samma sätt. Följ konventionerna – och håll ögonen öppna, för AI skriver om vad konvention betyder.",
      ko: "사람들은 대부분의 시간을 다른 사이트에서 보내므로 우리 사이트도 똑같이 작동하리라 기대한다. 관습을 따르되 눈여겨봐야 한다. AI가 관습의 의미를 새로 쓰고 있기 때문이다." } },
    "miller": { tag: {
      fr: "Environ sept éléments, plus ou moins deux.", de: "Etwa sieben Dinge, plus oder minus zwei.", es: "Unas siete cosas, más o menos dos.", ja: "およそ7つ、プラスマイナス2。", zh: "大约七件事，上下浮动两件。",
      sv: "Ungefär sju saker, plus minus två.",
      ko: "대략 일곱 개, 플러스마이너스 둘." }, sub: {
      fr: "L’article de George Miller (1956) a chiffré la mémoire de travail — environ sept blocs. Le chiffre est flou ; la leçon est que la mémoire est limitée, et que le design doit regrouper l’information pour qu’on la retienne sans effort.",
      de: "George Millers Aufsatz von 1956 bezifferte das Arbeitsgedächtnis – etwa sieben Einheiten. Die Zahl ist unscharf; die Lehre ist, dass das Gedächtnis klein ist und Design Informationen so gruppieren muss, dass man sie mühelos halten kann.",
      es: "El artículo de George Miller (1956) puso número a la memoria de trabajo — unos siete bloques. El número es difuso; la lección es que la memoria es pequeña y el diseño debe agrupar la información para retenerla sin esfuerzo.",
      ja: "1956年のジョージ・ミラーの論文はワーキングメモリに数字を与えた——約7チャンク。数字自体は曖昧だが、教訓は明確だ。記憶は小さく、デザインの仕事は情報をまとめて負担なく保持できるようにすることである。",
      zh: "乔治·米勒1956年的论文为工作记忆给出了一个数字——约七个组块。数字本身是模糊的；真正的教训是记忆容量很小，设计的职责是将信息分组，让用户毫不费力地记住。",
      sv: "George Millers artikel från 1956 satte en siffra på arbetsminnet – ungefär sju block. Själva siffran är vag. Lärdomen är att minnet är litet, och designens uppgift är att gruppera information så att användarna kan hålla den i huvudet utan ansträngning.",
      ko: "조지 A. 밀러는 1956년 논문에서 작업 기억의 용량을 약 일곱 청크라는 숫자로 제시했다. 숫자 자체는 정확하지 않다. 중요한 교훈은 기억이 작다는 것, 그리고 사용자가 부담 없이 기억할 수 있도록 정보를 묶어 주는 일이 디자인의 몫이라는 것이다." } },
    "gall": { tag: {
      fr: "Les systèmes complexes qui fonctionnent ont évolué à partir de systèmes simples qui fonctionnaient.", de: "Komplexe Systeme, die funktionieren, entstanden aus einfachen Systemen, die funktionierten.", es: "Los sistemas complejos que funcionan evolucionaron de sistemas simples que funcionaban.", ja: "機能する複雑なシステムは、機能していた単純なシステムから進化したものだ。", zh: "能运作的复杂系统，都是从能运作的简单系统演化而来。",
      sv: "Komplexa system som fungerar har vuxit fram ur enkla system som fungerade.",
      ko: "제대로 작동하는 복잡한 시스템은 제대로 작동하던 단순한 시스템에서 진화한 것이다." }, sub: {
      fr: "L’observation de John Gall (1975), tirée de Systemantics : on ne peut pas concevoir un système complexe de zéro et le faire fonctionner. Les systèmes complexes descendent de systèmes simples livrés et utilisés. Sautez l’ancêtre simple et le descendant ne respire jamais.",
      de: "John Galls Beobachtung von 1975 aus Systemantics: Man kann kein komplexes System von Grund auf entwerfen und erwarten, dass es funktioniert. Die komplexen stammen von einfachen ab, die ausgeliefert und genutzt wurden. Überspringt man den einfachen Vorfahren, atmet der Nachkomme nie.",
      es: "La observación de John Gall (1975), de Systemantics: no puedes diseñar un sistema complejo desde cero y que funcione. Los complejos descienden de sistemas simples que se entregaron y usaron. Sáltate el ancestro simple y el descendiente nunca respira.",
      ja: "1975年、ジョン・ゴールが『Systemantics』で述べた観察——複雑なシステムをゼロから設計して機能させることはできない。機能する複雑なシステムは、実際に使われた単純なシステムの子孫である。単純な祖先を飛ばせば、子孫は決して息をしない。",
      zh: "约翰·加尔1975年在《系统学》中的观察：你无法从零设计一个复杂系统并让它运作。复杂系统都是已交付、已使用的简单系统的后代。跳过简单的祖先，后代就永远无法存活。",
      sv: "John Galls iakttagelse från 1975, i Systemantics: du kan inte designa ett komplext system från grunden och få det att fungera. De komplexa systemen härstammar från enkla som levererades och användes. Hoppa över den enkla föregångaren så får efterföljaren aldrig liv.",
      ko: "존 갈이 1975년 Systemantics에서 남긴 통찰이다. 복잡한 시스템을 처음부터 설계해서 작동하게 만들 수는 없다. 작동하는 복잡한 시스템은 실제로 출시되어 쓰이던 단순한 시스템의 후손이다. 단순한 조상을 건너뛰면 후손은 숨 한 번 쉬지 못한다." } },
    "goodhart": { tag: {
      fr: "Quand une mesure devient un objectif, elle cesse d’être une bonne mesure.", de: "Wird eine Messgröße zum Ziel, hört sie auf, eine gute Messgröße zu sein.", es: "Cuando una medida se convierte en objetivo, deja de ser una buena medida.", ja: "指標が目標になったとき、それは良い指標であることをやめる。", zh: "当一个指标成为目标，它就不再是好指标。",
      sv: "När ett mått blir ett mål slutar det att vara ett bra mått.",
      ko: "지표가 목표가 되는 순간, 더는 좋은 지표가 아니다." }, sub: {
      fr: "L’observation de Charles Goodhart (1975), affûtée par Marilyn Strathern : dès qu’un chiffre sert à juger des personnes, il dérive de ce qu’il mesurait. KPIs, OKRs et signaux d’entraînement d’IA s’y heurtent de plein fouet.",
      de: "Charles Goodharts Beobachtung von 1975, geschärft von Marilyn Strathern: Sobald eine Zahl benutzt wird, um Menschen zu beurteilen, entfernt sie sich von dem, was sie maß. KPIs, OKRs und KI-Trainingssignale laufen frontal dagegen.",
      es: "La observación de Charles Goodhart (1975), afinada por Marilyn Strathern: en cuanto un número se usa para juzgar a las personas, se aleja de lo que medía. KPIs, OKRs y señales de entrenamiento de IA chocan de frente con esto.",
      ja: "1975年のチャールズ・グッドハートの観察を、マリリン・ストラザーンが研ぎ澄ました——数字が人を評価するために使われた瞬間、その数字は本来測っていたものから乖離していく。KPI、OKR、AIの訓練シグナルはすべてこの問題に正面から突き当たる。",
      zh: "查尔斯·古德哈特1975年的观察，经玛丽莲·斯特拉森提炼：一旦某个数字被用来评判人，它就会偏离原本要衡量的东西。KPI、OKR和AI训练信号都正面撞上这条定律。",
      sv: "Charles Goodharts iakttagelse från 1975, skärpt av Marilyn Strathern: i samma ögonblick som en siffra används för att bedöma människor glider den bort från det den mätte. KPI:er, OKR:er och träningssignaler för AI krockar alla rakt in i detta.",
      ko: "찰스 굿하트가 1975년에 관찰하고 메릴린 스트래선이 날카롭게 다듬은 법칙이다. 숫자로 사람을 평가하는 순간, 그 숫자는 원래 재던 것에서 멀어지기 시작한다. KPI, OKR, AI 학습 신호는 모두 이 문제에 정면으로 부딪힌다." } },
    "hofstadter": { tag: {
      fr: "Cela prend toujours plus de temps que prévu — même en tenant compte de cette loi.", de: "Es dauert immer länger als erwartet – selbst wenn man dieses Gesetz einberechnet.", es: "Siempre tarda más de lo que esperas — incluso teniendo en cuenta esta ley.", ja: "常に予想より時間がかかる——この法則を織り込んでいても。", zh: "事情总比你预期的更花时间——即使你已考虑到这条定律。",
      sv: "Det tar alltid längre tid än du tror – även när du tar hänsyn till den här lagen.",
      ko: "일은 언제나 예상보다 오래 걸린다. 이 법칙을 감안하더라도." }, sub: {
      fr: "Tirée du livre de Douglas Hofstadter (1979) Gödel, Escher, Bach. La blague autoréférentielle qui est aussi une règle de travail pour l’estimation logicielle : chaque projet prend plus de temps que votre estimation honnête, et gonfler l’estimation n’y change rien.",
      de: "Aus Douglas Hofstadters Buch Gödel, Escher, Bach (1979). Der selbstbezügliche Witz, der zugleich eine Arbeitsregel für Softwareschätzung ist: Jedes Projekt dauert länger als die ehrliche Schätzung, und Puffer beheben das nicht.",
      es: "Del libro de Douglas Hofstadter (1979) Gödel, Escher, Bach. El chiste autorreferencial que también es una regla práctica de estimación de software: cada proyecto tarda más que tu estimación honesta, y acolchar la estimación no lo arregla.",
      ja: "1979年、ダグラス・ホフスタッターの『ゲーデル、エッシャー、バッハ』より。自己言及的なジョークでありながら、ソフトウェア見積もりの実用則でもある——あらゆるプロジェクトは正直な見積もりより長くかかり、見積もりを水増ししても解決しない。",
      zh: "出自侯世达1979年的著作《哥德尔、艾舍尔、巴赫》。这个自指的玩笑也是软件估算的实用规则：每个项目都比你诚实的估计更耗时，而加大估计值也无济于事。",
      sv: "Från Douglas Hofstadters bok Gödel, Escher, Bach från 1979. Ett självrefererande skämt som också är en fungerande tumregel för tidsuppskattning i mjukvaruprojekt: varje projekt tar längre tid än din ärliga uppskattning, och att lägga på marginal löser inte problemet. Lagen har blivit grundläggande för hur team levererar – och för förloppsindikatorerna som användare stirrar på.",
      ko: "더글러스 호프스태터가 1979년 저서 Gödel, Escher, Bach에서 내놓은 법칙. 자기 자신을 가리키는 농담이면서 소프트웨어 일정 추정에 실제로 통하는 규칙이기도 하다. 아무리 솔직하게 추정해도 프로젝트는 그보다 오래 걸리고, 여유분을 얹어도 해결되지 않는다. 팀이 제품을 출시하는 방식은 물론, 사용자가 하염없이 바라보는 진행률 표시줄을 이해하는 데도 기본이 되는 법칙이다." } },
    "postel": { tag: {
      fr: "Soyez conservateur dans ce que vous envoyez, libéral dans ce que vous acceptez.", de: "Sei konservativ in dem, was du sendest, liberal in dem, was du akzeptierst.", es: "Sé conservador en lo que envías, liberal en lo que aceptas.", ja: "送信するものには厳格に、受信するものには寛容に。", zh: "发送时保守，接收时宽容。",
      sv: "Var strikt i det du skickar och generös i det du tar emot.",
      ko: "보낼 때는 엄격하게, 받을 때는 너그럽게." }, sub: {
      fr: "Le principe de robustesse de Jon Postel (1980) est né de la spécification TCP — une règle pour que les réseaux tolèrent des pairs négligents sans le devenir eux-mêmes. La même règle s’applique aux interfaces : soyez strict sur ce que vous produisez, indulgent avec ce que les utilisateurs vous donnent.",
      de: "Jon Postels Robustheitsprinzip von 1980 stammt aus der TCP-Spezifikation – eine Regel, damit Netzwerke schlampige Gegenstellen tolerieren, ohne selbst schlampig zu werden. Dieselbe Regel gilt für Interfaces: streng bei dem, was man erzeugt, nachsichtig mit dem, was Nutzer liefern.",
      es: "El principio de robustez de Jon Postel (1980) salió de la especificación TCP — una regla para que las redes toleren pares descuidados sin volverse descuidadas. La misma regla aplica a las interfaces: estricto con lo que produces, tolerante con lo que te dan los usuarios.",
      ja: "1980年、ジョン・ポステルの堅牢性原則はTCP仕様から生まれた——ネットワークが雑な相手を許容しながら、自らは雑にならないためのルール。同じルールはインターフェースにもきれいに当てはまる。生成するものには厳格に、ユーザーが渡してくるものには寛容に。",
      zh: "乔恩·波斯特尔1980年的健壮性原则源自TCP规范——让网络容忍马虎的对端而自身不变马虎的规则。同样的规则完美映射到界面上：对你输出的严格，对用户给你的宽容。",
      sv: "Jon Postels robusthetsprincip från 1980 kom ur TCP-specifikationen – en regel som lät nätverk tåla slarviga motparter utan att själva bli slarviga. Samma regel passar perfekt på gränssnitt: var strikt i det du producerar och förlåtande mot det användarna ger dig.",
      ko: "존 포스텔이 1980년에 내놓은 견고성 원칙은 TCP 명세에서 나왔다. 네트워크가 허술한 상대를 받아 주면서도 스스로는 허술해지지 않게 하는 규칙이다. 인터페이스에도 그대로 들어맞는다. 내보내는 것에는 엄격하고, 사용자가 건네는 것에는 관대해야 한다." } },
    "tesler": { tag: {
      fr: "Tout système a une complexité qu’on ne peut pas supprimer — seulement déplacer.", de: "Jedes System hat eine Komplexität, die sich nicht entfernen lässt – nur verschieben.", es: "Todo sistema tiene una complejidad que no se puede eliminar — solo mover.", ja: "あらゆるシステムには、取り除けず移動しかできない複雑さがある。", zh: "每个系统都有无法消除、只能转移的复杂性。",
      sv: "Varje system har en komplexitet som inte kan tas bort – bara flyttas.",
      ko: "모든 시스템에는 없앨 수 없는 복잡성이 있다. 옮길 수 있을 뿐이다." }, sub: {
      fr: "Tout système porte une part irréductible de complexité. La seule question est de savoir qui l’absorbe — le système ou l’utilisateur. Un bon design en prend discrètement autant qu’il peut.",
      de: "Jedes System trägt ein irreduzibles Maß an Komplexität. Die einzige Frage ist, wer sie absorbiert – das System oder der Nutzer. Gutes Design übernimmt still so viel wie möglich.",
      es: "Todo sistema carga una cantidad irreducible de complejidad. La única pregunta es quién la absorbe — el sistema o el usuario. El buen diseño asume silenciosamente toda la que puede.",
      ja: "あらゆるシステムには削減できない複雑さがある。問題はそれを誰が引き受けるかだ——システムか、ユーザーか。良いデザインは、できる限り多くを静かに引き受ける。",
      zh: "每个系统都承载着不可削减的复杂性。唯一的问题是谁来消化它——系统还是用户。好的设计会默默承担尽可能多的部分。",
      sv: "Varje system bär på en viss mängd komplexitet som inte går att minska. Frågan är bara vem som tar hand om den – systemet eller användaren. Bra design tar i det tysta på sig så mycket som möjligt.",
      ko: "모든 시스템은 더 줄일 수 없는 복잡성을 지닌다. 남는 질문은 누가 떠안느냐, 시스템이냐 사용자냐뿐이다. 좋은 디자인은 떠안을 수 있는 만큼 조용히 떠안는다." } },
    "weber-fechner": { tag: {
      fr: "Le plus petit changement perceptible est proportionnel à l’original.", de: "Die kleinste wahrnehmbare Änderung skaliert mit dem Ausgangswert.", es: "El cambio más pequeño perceptible escala con el original.", ja: "気づける最小の変化は、元の大きさに比例する。", zh: "可察觉的最小变化与原始量成正比。",
      sv: "Den minsta märkbara förändringen växer med utgångsläget.",
      ko: "알아챌 수 있는 최소한의 변화는 원래 크기에 비례한다." }, sub: {
      fr: "Ernst Weber (1834) et Gustav Fechner (1860) ont formalisé la relation entre stimulus physique et intensité perçue. Le plus petit changement détectable n’est pas une quantité fixe — c’est une proportion fixe de ce qui existe déjà. La loi apparaît dans le volume, la luminosité, les prix, le poids, le timing d’animation et le contraste.",
      de: "Ernst Weber (1834) und Gustav Fechner (1860) formalisierten die Beziehung zwischen physischem Reiz und wahrgenommener Intensität. Die kleinste erkennbare Änderung ist kein fester Betrag – sondern ein fester Anteil des Vorhandenen. Das Gesetz zeigt sich bei Lautstärke, Helligkeit, Preis, Gewicht, Animationstiming und Kontrast.",
      es: "Ernst Weber (1834) y Gustav Fechner (1860) formalizaron la relación entre estímulo físico e intensidad percibida. El cambio detectable más pequeño no es una cantidad fija — es una proporción fija de lo que ya existe. La ley aparece en volumen, brillo, precio, peso, tiempos de animación y contraste.",
      ja: "エルンスト・ウェーバー（1834）とグスタフ・フェヒナー（1860）は、物理的刺激と知覚される強度の関係を定式化した。検知できる最小の変化は固定量ではなく、すでにある量に対する固定比率である。この法則は音量、明るさ、価格、重さ、アニメーションのタイミング、コントラストに現れる。",
      zh: "恩斯特·韦伯（1834）和古斯塔夫·费希纳（1860）formalized了物理刺激与感知强度的关系。可察觉的最小变化不是固定量——而是既有量的固定比例。这条定律出现在音量、亮度、价格、重量、动画时长和设计对比度中。",
      sv: "Ernst Weber (1834) och Gustav Fechner (1860) formaliserade sambandet mellan fysisk stimulus och upplevd intensitet. Den minsta förändring vi kan upptäcka är inte en fast mängd – den är en fast andel av det som redan finns. Lagen syns i ljudvolym, ljusstyrka, pris, vikt, animationstider och kontrast i design.",
      ko: "에른스트 베버(1834)와 구스타프 페히너(1860)는 물리적 자극과 사람이 느끼는 강도의 관계를 공식으로 정리했다. 감지할 수 있는 최소한의 변화는 고정된 양이 아니라 이미 있는 양에 대한 고정된 비율이다. 이 법칙은 음량, 밝기, 가격, 무게, 애니메이션 타이밍, 디자인의 대비에서 두루 나타난다." } },
    "yerkes-dodson": { tag: {
      fr: "La performance monte avec l’activation — jusqu’à un point — puis chute.", de: "Leistung steigt mit Erregung – bis zu einem Punkt – dann fällt sie.", es: "El rendimiento sube con la activación — hasta un punto — y luego cae.", ja: "パフォーマンスは覚醒とともに上がり——ある点を境に——下がる。", zh: "表现随唤醒度上升——到达顶点后——开始下降。",
      sv: "Prestationen stiger med aktiveringen – upp till en viss gräns – och sjunker sedan.",
      ko: "각성이 높아지면 수행도 오른다. 단, 어느 지점까지만. 그 뒤로는 떨어진다." }, sub: {
      fr: "La découverte de Robert Yerkes et John Dodson (1908) : la performance s’améliore avec un niveau modéré de stress ou de stimulation, mais seulement jusqu’à un certain point. Au-delà, elle chute. La courbe est un U inversé — et les tâches complexes ont un optimum plus étroit que les simples.",
      de: "Der Befund von Robert Yerkes und John Dodson (1908): Leistung verbessert sich mit moderatem Stress oder Stimulation, aber nur bis zu einem Punkt. Danach fällt sie. Die Form ist ein umgekehrtes U – und komplexe Aufgaben haben ein engeres Optimum als einfache.",
      es: "El hallazgo de Robert Yerkes y John Dodson (1908): el rendimiento mejora con un nivel moderado de estrés o estimulación, pero solo hasta un punto. Pasado ese punto, cae. La forma es una U invertida — y las tareas complejas tienen un óptimo más estrecho que las simples.",
      ja: "1908年、ロバート・ヤーキーズとジョン・ドットソンの発見——適度なストレスや刺激はパフォーマンスを向上させるが、それはある点までのこと。それを超えると低下する。形は逆U字型で、複雑なタスクほど最適域は狭い。",
      zh: "罗伯特·耶基斯和约翰·多德森1908年的发现：适度的压力或刺激能提升任务表现，但仅到某个点为止。超过之后，表现下降。曲线呈倒U形——且复杂任务的最佳区间比简单任务更窄。",
      sv: "Robert Yerkes och John Dodsons upptäckt från 1908: prestationen i en uppgift förbättras med en måttlig nivå av stress eller stimulans, men bara upp till en viss gräns. Därefter sjunker den. Kurvan har formen av ett upp och nedvänt U – och komplexa uppgifter har ett snävare optimum än enkla.",
      ko: "로버트 여키스와 존 도슨이 1908년에 발견한 법칙이다. 적당한 스트레스나 자극은 과제 수행을 끌어올리지만 어디까지나 일정 수준까지다. 그 선을 넘으면 수행은 떨어진다. 그래프로 그리면 뒤집힌 U자가 되며, 복잡한 과제일수록 최적 구간이 좁다." } },
    "pareto": { tag: {
      fr: "Environ 80 % des effets proviennent de 20 % des causes.", de: "Rund 80 % der Wirkungen stammen aus 20 % der Ursachen.", es: "Aproximadamente el 80 % de los efectos viene del 20 % de las causas.", ja: "結果の約8割は、2割の原因から生まれる。", zh: "大约80%的结果来自20%的原因。",
      sv: "Ungefär 80 % av effekterna kommer från 20 % av orsakerna.",
      ko: "결과의 약 80%는 원인의 20%에서 나온다." }, sub: {
      fr: "Vilfredo Pareto a remarqué en 1906 que 80 % des terres d’Italie appartenaient à 20 % de sa population. Le motif se répète dans le logiciel, le support, la performance et la stratégie produit — l’essentiel de la valeur vient d’une petite fraction de l’effort. Savoir lequel des 20 % : tout est là.",
      de: "Vilfredo Pareto bemerkte 1906, dass 80 % des Landes in Italien 20 % der Menschen gehörten. Das Muster wiederholt sich in Software, Support, Performance und Produktstrategie – der Großteil des Werts kommt aus einem kleinen Teil des Inputs. Zu wissen, welche 20 %, ist das ganze Spiel.",
      es: "Vilfredo Pareto notó en 1906 que el 80 % de la tierra de Italia pertenecía al 20 % de su gente. El patrón se repite en software, soporte, rendimiento y estrategia de producto — la mayor parte del valor viene de una pequeña fracción del esfuerzo. Saber cuál 20 % es todo el juego.",
      ja: "1906年、ヴィルフレド・パレートはイタリアの土地の8割が2割の人々に所有されていることに気づいた。このパターンはソフトウェア、サポート、パフォーマンス、プロダクト戦略で繰り返される——価値の大半はごく一部の入力から生まれる。どの2割かを知ることがすべてだ。",
      zh: "维尔弗雷多·帕累托在1906年注意到意大利80%的土地属于20%的人。这一模式在软件、客服、性能和产品战略中不断重现——大部分价值来自一小部分投入。知道是哪20%，就是全部要义。",
      sv: "Vilfredo Pareto märkte 1896 att 80 % av Italiens mark ägdes av 20 % av befolkningen. Mönstret återkommer i mjukvara, support, prestanda och produktstrategi – det mesta av värdet kommer från en liten del av insatsen. Att veta vilka 20 % det gäller är hela poängen.",
      ko: "1896년 빌프레도 파레토는 이탈리아 토지의 80%를 인구의 20%가 소유하고 있다는 사실에 주목했다. 같은 패턴이 소프트웨어, 고객 지원, 성능, 제품 전략에서도 되풀이된다. 가치의 대부분은 투입한 것 중 일부에서 나온다. 그 20%가 무엇인지 아는 것이 전부다." } },
    "choice-overload": { tag: {
      fr: "Quand plus d’options signifie moins de décisions.", de: "Wenn mehr Optionen weniger Entscheidungen bedeuten.", es: "Cuando más opciones significan menos decisiones.", ja: "選択肢が増えると、決定が減る。", zh: "选项越多，决定越少。",
      sv: "När fler alternativ betyder färre beslut.",
      ko: "선택지가 많을수록 결정은 줄어든다." }, sub: {
      fr: "Plus d’options peut signifier moins de décisions. La recherche derrière la surcharge de choix — et les patterns qui aident à sortir de la paralysie décisionnelle.",
      de: "Mehr Optionen können weniger Entscheidungen bedeuten. Die Forschung hinter Choice Overload – und die Muster, die Menschen aus der Entscheidungslähmung führen.",
      es: "Más opciones puede significar menos decisiones. La investigación detrás de la sobrecarga de elección — y los patrones que sacan a la gente de la parálisis de decisión.",
      ja: "選択肢が増えると、かえって決定が減ることがある。選択過多の研究と、決定麻痺から人々を導くパターンを紹介する。",
      zh: "更多选项可能意味着更少决定。这里是选择过载背后的研究——以及帮助人们走出决策瘫痪的设计模式。",
      sv: "Fler alternativ kan betyda färre beslut. Forskningen bakom valöverflöd – och mönstren som hjälper människor förbi beslutsförlamningen.",
      ko: "선택지가 많아지면 오히려 결정을 덜 하게 될 수 있다. 선택 과부하를 밝힌 연구와, 결정 마비를 넘어서게 해 주는 패턴을 소개한다." } },
    "power-law": { tag: {
      fr: "Le temps d’exécution d’une tâche décroît en puissance des répétitions.", de: "Die Zeit für eine Aufgabe sinkt als Potenz der Wiederholungen.", es: "El tiempo de una tarea cae como potencia de las repeticiones.", ja: "タスクの所要時間は、反復回数の冪乗で減少する。", zh: "完成任务的时间随重复次数呈幂律下降。",
      sv: "Tiden för en uppgift minskar som en potens av antalet upprepningar.",
      ko: "작업에 걸리는 시간은 반복 횟수의 거듭제곱에 따라 줄어든다" }, sub: {
      fr: "Snoddy (1926) l’a observé et Newell et Rosenbloom (1981) l’ont formalisé : à mesure qu’on répète une tâche, son temps suit une courbe en loi de puissance. Gains rapides au début, plus doux ensuite, et une longue traîne où la pratique paie encore — juste moins.",
      de: "Snoddy (1926) beobachtete es, Newell und Rosenbloom (1981) formalisierten es: Wiederholt man eine Aufgabe, folgt die Zeit einer Potenzkurve. Starke frühe Gewinne, sanftere später, und ein langer Schwanz, in dem Übung sich noch lohnt – nur weniger.",
      es: "Snoddy (1926) lo observó y Newell y Rosenbloom (1981) lo formalizaron: al repetir una tarea, el tiempo sigue una curva de ley de potencia. Ganancias fuertes al principio, más suaves después, y una larga cola donde la práctica aún paga — solo menos.",
      ja: "スノディ（1926）が観察し、ニューウェルとローゼンブルーム（1981）が定式化した——タスクを繰り返すほど、所要時間は冪法則の曲線に従って減る。序盤の急激な向上、その後の緩やかな改善、そして練習がまだ報われる長い尾。ただし、報酬は小さくなっていく。",
      zh: "斯诺迪（1926）观察到、纽厄尔和罗森布鲁姆（1981）formalized：随着任务的重复，所需时间遵循幂律曲线。早期收益显著，后期趋缓，长尾阶段练习仍有回报——只是越来越少。",
      sv: "Snoddy (1926) observerade det och Newell och Rosenbloom (1981) formaliserade det: när du upprepar en uppgift följer tiden den tar en potenslagskurva. Stora vinster i början, mindre längre fram och en lång svans där mer övning fortfarande lönar sig – bara mindre.",
      ko: "스노디(Snoddy)가 1926년에 관찰하고 뉴얼과 로젠블룸이 1981년에 정식화한 법칙이다. 같은 작업을 되풀이하면 걸리는 시간이 멱법칙 곡선을 따라 줄어든다. 초반에는 가파르게, 나중에는 완만하게 줄고, 긴 꼬리 구간에서도 연습은 여전히 효과가 있다. 다만 그 폭이 작아질 뿐이다." } },
    "fogg": { tag: {
      fr: "Le comportement survient quand trois choses convergent au même moment.", de: "Verhalten entsteht, wenn drei Dinge im selben Moment zusammenkommen.", es: "La conducta ocurre cuando tres cosas convergen en el mismo momento.", ja: "行動は、3つの要素が同じ瞬間に揃ったときに起こる。", zh: "行为发生在三个要素同时汇聚的那一刻。",
      sv: "Beteenden uppstår när tre saker sammanfaller i samma ögonblick.",
      ko: "행동은 세 가지가 같은 순간에 만날 때 일어난다." }, sub: {
      fr: "Le modèle de BJ Fogg (2009) : un comportement ne se produit que lorsque Motivation, Capacité et Déclencheur se rejoignent. Retirez-en un et l’action n’a pas lieu — même si les deux autres sont au maximum. Le modèle fonde le behavior design, la technologie persuasive et la méthode Tiny Habits.",
      de: "BJ Foggs Modell von 2009: Verhalten tritt nur auf, wenn Motivation, Fähigkeit und Auslöser zusammentreffen. Fehlt eines, passiert nichts – selbst wenn die anderen maximal sind. Das Modell ist die Grundlage von Behavior Design, persuasiver Technologie und der Tiny-Habits-Methode.",
      es: "El modelo de BJ Fogg (2009): una conducta ocurre solo cuando Motivación, Capacidad y Disparador coinciden. Quita uno y la acción no sucede — aunque los otros dos estén al máximo. El modelo es la base del diseño de conducta, la tecnología persuasiva y el método Tiny Habits.",
      ja: "BJフォッグの2009年のモデル——行動はモチベーション、能力、プロンプトが同時に揃ったときにのみ起こる。どれか一つを取り除けば、他の二つが最大でも行動は起こらない。このモデルは行動デザイン、説得的テクノロジー、タイニー・ハビットの基盤である。",
      zh: "BJ福格2009年的模型：只有当动机、能力和提示同时出现，行为才会发生。缺少任何一个，行动就不会发生——即使另外两个已达到最大值。该模型是行为设计、说服性技术和微习惯方法的基础。",
      sv: "BJ Foggs modell från 2009 säger att ett beteende bara uppstår när motivation, förmåga och en prompt (hans ursprungliga ord var trigger) sammanfaller. Ta bort en av dem så blir handlingen inte av – även om de andra två är på max. Modellen är grunden för beteendedesign, övertygande teknik och metoden Tiny Habits.",
      ko: "BJ 포그가 2009년에 발표한 모델에 따르면, 행동은 동기, 능력, 프롬프트(처음에 쓴 용어는 계기)가 한꺼번에 갖춰질 때만 일어난다. 나머지 둘이 최고조여도 하나가 빠지면 행동은 없다. 행동 설계와 설득 기술, Tiny Habits 방법론이 모두 이 모델을 토대로 한다." } },
    "hook": { tag: {
      fr: "Déclencheur · Action · Récompense variable · Investissement.", de: "Auslöser · Aktion · Variable Belohnung · Investition.", es: "Disparador · Acción · Recompensa variable · Inversión.", ja: "トリガー · アクション · 変動報酬 · 投資。", zh: "触发 · 行动 · 多变奖励 · 投入。",
      sv: "Trigger · handling · variabel belöning · investering.",
      ko: "계기 · 행동 · 가변적 보상 · 투자." }, sub: {
      fr: "Le cadre de Nir Eyal (2014) pour créer des produits générateurs d’habitudes. Quatre phases que l’utilisateur traverse, encore et encore, jusqu’à ce que le produit devienne un réflexe. Son livre suivant trace la ligne entre les hooks dont l’utilisateur est reconnaissant et ceux qu’il regrette.",
      de: "Nir Eyals Framework von 2014 für gewohnheitsbildende Produkte. Vier Phasen, die der Nutzer wieder und wieder durchläuft, bis das Produkt zum Reflex wird. Das Folgebuch zieht die Linie zwischen Hooks, für die Nutzer dankbar sind, und solchen, die sie bereuen.",
      es: "El marco de Nir Eyal (2014) para crear productos que forman hábitos. Cuatro fases que el usuario recorre, una y otra vez, hasta que el producto se vuelve un reflejo. Su siguiente libro traza la línea entre hooks que el usuario agradece y los que lamenta.",
      ja: "2014年、ニール・イヤールが提唱した習慣形成プロダクトのフレームワーク。ユーザーが繰り返し通過する4つのフェーズを経て、プロダクトは反射になる。続編の著書は、ユーザーが感謝するフックと後悔するフックの境界線を引いている。",
      zh: "尼尔·埃亚尔2014年提出的习惯养成产品框架。用户反复经历四个阶段，直到产品成为条件反射。他的后续著作划清了用户庆幸你构建的钩子与他们后悔的钩子之间的界线。",
      sv: "Nir Eyals ramverk från 2014 för att bygga vanebildande produkter. Fyra faser som användaren går igenom, om och om igen, tills produkten blir en reflex. Boken drar också gränsen mellan krokar som användaren är glad att du byggde och krokar som hen ångrar.",
      ko: "니르 이얄이 2014년에 내놓은, 습관을 만드는 제품의 프레임워크다. 사용자는 네 단계를 거듭 거치고, 어느새 제품은 반사적으로 쓰는 것이 된다. 책은 사용자가 고마워할 훅과 후회할 훅의 경계도 짚는다." } },
    "gestalt": { tag: {
      fr: "Comment l’esprit regroupe ce qu’il voit.", de: "Wie der Geist gruppiert, was er sieht.", es: "Cómo la mente agrupa lo que ve.", ja: "心は見たものをどうグループ化するか。", zh: "心智如何组织所见之物。",
      sv: "Hur hjärnan grupperar det den ser",
      ko: "마음은 눈에 보이는 것을 어떻게 묶는가" }, sub: {
      fr: "L’esprit regroupe automatiquement ce qu’il voit. Ces dix principes de perception expliquent comment les gens lisent une structure dans une mise en page avant de lire un seul mot.",
      de: "Der Geist gruppiert automatisch, was er sieht. Diese zehn Wahrnehmungsprinzipien erklären, wie Menschen Struktur in ein Layout lesen, bevor sie ein einziges Wort lesen.",
      es: "La mente agrupa automáticamente lo que ve. Estos diez principios de percepción explican cómo la gente lee estructura en un diseño antes de leer una sola palabra.",
      ja: "心は見たものを自動的にグループ化する。この10の知覚原則は、人が一語も読む前にレイアウトから構造を読み取る仕組みを説明する。",
      zh: "心智会自动组织所见的一切。这十条知觉原则解释了人们如何在读懂一个字之前，先读出版面的结构。",
      sv: "Hjärnan grupperar automatiskt det den ser. De här tio perceptionsprinciperna förklarar hur människor läser in struktur i en layout innan de har läst ett enda ord.",
      ko: "마음은 눈에 보이는 것을 저절로 묶는다. 이 열 가지 지각 원리는 사람이 단어 하나 읽기도 전에 레이아웃에서 어떻게 구조를 읽어 내는지 설명한다." } },
    "gutenberg": { tag: {
      fr: "Du haut-gauche au bas-droite.", de: "Von oben links nach unten rechts.", es: "De arriba-izquierda a abajo-derecha.", ja: "左上から右下へ。", zh: "从左上到右下。",
      sv: "Från övre vänstra till nedre högra hörnet.",
      ko: "왼쪽 위에서 오른쪽 아래로" }, sub: {
      fr: "Sur les pages au poids uniforme, l’œil balaie du haut-gauche au bas-droite. Le principe de Gutenberg cartographie cette gravité de lecture — et où placer ce qui compte.",
      de: "Auf gleichmäßig gewichteten Seiten schweift das Auge von oben links nach unten rechts. Das Gutenberg-Prinzip kartiert diese Leseschwerkraft – und wo das Wichtige hingehört.",
      es: "En páginas de peso uniforme, el ojo barre de arriba-izquierda a abajo-derecha. El principio de Gutenberg mapea esa gravedad de lectura — y dónde poner lo que importa.",
      ja: "要素の重みが均等なページでは、視線は左上から右下へと流れる。グーテンベルクの原則はこの「読みの重力」を地図化し、重要なものをどこに置くべきかを示す。",
      zh: "在视觉重量均匀的页面上，视线从左上扫向右下。古腾堡原则描绘了这种阅读重力——以及重要内容应放的位置。",
      sv: "På jämnt viktade sidor sveper blicken från övre vänstra till nedre högra hörnet. Gutenbergprincipen kartlägger den lästyngdkraften – och var du ska placera det som är viktigt.",
      ko: "시각적 무게가 고른 페이지에서 시선은 왼쪽 위에서 오른쪽 아래로 흐른다. 구텐베르크 원리는 이 읽기 중력을 지도로 그려, 중요한 것을 어디에 두어야 하는지 알려 준다." } },
    "guidelines": { tag: {
      fr: "Comment les utilisateurs lisent vraiment votre interface.", de: "Wie Nutzer Ihr Interface wirklich lesen.", es: "Cómo leen realmente tu interfaz los usuarios.", ja: "ユーザーは実際どのように画面を読むのか。", zh: "用户究竟如何阅读你的界面。" }, sub: {
      fr: "Des décennies de recherche en oculométrie montrent que les gens ne lisent pas les interfaces — ils les balaient selon des formes prévisibles. Voici les six schémas et où chacun apparaît.",
      de: "Jahrzehnte der Eye-Tracking-Forschung zeigen: Menschen lesen Interfaces nicht – sie scannen sie in vorhersehbaren Formen. Hier sind die sechs Muster und wo jedes auftaucht.",
      es: "Décadas de investigación con eye-tracking muestran que la gente no lee las interfaces — las escanea en formas predecibles. Aquí están los seis patrones y dónde aparece cada uno.",
      ja: "数十年のアイトラッキング研究が示すのは、人はインターフェースを読まず、予測可能な形で走査するということ。ここでは6つのパターンと、それぞれが現れる場面を紹介する。",
      zh: "数十年的眼动研究表明，人们并不阅读界面——而是以可预测的形状扫视它。这里是六种扫描模式，以及它们各自出现的场景。" } },
    "dataviz": { tag: {
      fr: "Des graphiques qui communiquent vraiment.", de: "Diagramme, die wirklich kommunizieren.", es: "Gráficos que realmente comunican.", ja: "本当に伝わるチャート。", zh: "真正能传达信息的图表。",
      sv: "Diagram som faktiskt kommunicerar",
      ko: "제대로 전달하는 차트" }, sub: {
      fr: "Seize types de graphiques regroupés par la question à laquelle ils répondent — comparaison, relation, distribution et composition. Choisissez le graphique qui correspond à la question, pas celui qui impressionne.",
      de: "Sechzehn Diagrammtypen, gruppiert nach der Frage, die sie beantworten – Vergleich, Beziehung, Verteilung und Zusammensetzung. Wählen Sie das Diagramm, das zur Frage passt, nicht das beeindruckendste.",
      es: "Dieciséis tipos de gráficos agrupados por la pregunta que responden — comparación, relación, distribución y composición. Elige el gráfico que encaja con la pregunta, no el que parece impresionante.",
      ja: "答える問いごとに分類された16のチャートタイプ——比較、関係、分布、構成。見栄えのするチャートではなく、問いに合ったチャートを選ぼう。",
      zh: "十六种图表类型，按它们回答的问题分组——比较、关系、分布和构成。选择匹配问题的图表，而不是看起来最炫的那个。",
      sv: "Sexton diagramtyper grupperade efter frågan de besvarar – jämförelse, samband, fördelning och sammansättning. Välj diagrammet som passar frågan, inte det som ser imponerande ut.",
      ko: "차트 16가지를 비교, 관계, 분포, 구성이라는 네 가지 질문에 따라 묶었다. 멋있어 보이는 차트가 아니라 질문에 맞는 차트를 고른다." } },
    "grid": { tag: {
      fr: "L’échafaudage invisible.", de: "Das unsichtbare Gerüst.", es: "El andamiaje invisible.", ja: "見えない足場。", zh: "看不见的脚手架。",
      sv: "Den osynliga ställningen",
      ko: "보이지 않는 비계" }, sub: {
      fr: "Les grilles organisent l’espace et la hiérarchie dirige l’attention. Ensemble, elles forment la couche silencieuse sous chaque interface bien résolue — la partie que les utilisateurs ne remarquent jamais quand elle est juste.",
      de: "Raster ordnen den Raum, Hierarchie lenkt die Aufmerksamkeit. Zusammen bilden sie die stille Ebene unter jedem gut aufgelösten Interface – den Teil, den Nutzer nie bemerken, wenn er stimmt.",
      es: "Las retículas organizan el espacio y la jerarquía dirige la atención. Juntas forman la capa silenciosa bajo cada interfaz bien resuelta — la parte que los usuarios nunca notan cuando está bien.",
      ja: "グリッドは空間を整え、階層は注意を導く。両者は、よく設計されたインターフェースの下にある静かな層をなす——正しくできているとき、ユーザーが決して気づかない部分だ。",
      zh: "网格组织空间，层级引导注意力。两者共同构成每个优秀界面之下的无声层——做对了，用户永远不会注意到的那部分。",
      sv: "Rutnät organiserar ytan och hierarki styr uppmärksamheten. Tillsammans bildar de det tysta lagret under varje genomarbetat gränssnitt – den del användarna aldrig märker när den är rätt.",
      ko: "그리드는 공간을 정리하고 위계는 주의를 이끈다. 둘은 함께 잘 다듬어진 모든 인터페이스의 바탕에 조용히 깔려 있다. 제대로 되어 있으면 사용자가 결코 알아채지 못하는 층이다." } },
    "golden-ratio": { tag: {
      fr: "L’équilibre par la proportion, pas à l’œil.", de: "Balance durch Proportion, nicht nach Augenmaß.", es: "Equilibrio por proporción, no a ojo.", ja: "目分量ではなく比率で釣り合わせる。", zh: "靠比例取得平衡，而不是靠目测。",
      sv: "Balans genom proportioner, inte på känn.",
      ko: "눈대중이 아니라 비율로 잡는 균형." }, sub: {
      fr: "Un rapport d’environ 1,618 qui divise une longueur de sorte que la petite partie soit à la grande ce que la grande est au tout. Les designers s’en servent pour dimensionner colonnes, échelles typographiques et recadrages qui paraissent posés — tant qu’il reste un outil, pas une règle.",
      de: "Ein Verhältnis von etwa 1,618, das eine Strecke so teilt, dass sich der kleine Teil zum großen verhält wie der große zum Ganzen. Designer nutzen es für Spalten, Schriftgrößen und Bildausschnitte, die ruhig wirken – solange es ein Werkzeug bleibt und keine Regel.",
      es: "Una razón de aproximadamente 1,618 que divide una longitud de modo que la parte pequeña es a la grande como la grande al todo. Los diseñadores la usan para dimensionar columnas, escalas tipográficas y recortes que se sienten asentados — mientras siga siendo una herramienta y no una regla.",
      ja: "約1.618の比率。小さい部分と大きい部分の関係が、大きい部分と全体の関係に等しくなるように線分を分ける。デザイナーはこれを使って、落ち着いて見えるカラム幅、文字サイズの段階、トリミングを決める——ルールではなく道具にとどめている限り。",
      zh: "约为 1.618 的比例：把一段长度分成两部分，使小段与大段之比等于大段与整体之比。设计师用它来确定栏宽、字号阶梯和裁切，让画面显得稳定——前提是把它当工具，而不是当规则。",
      sv: "Ett förhållande på ungefär 1,618 som delar en linje så att den mindre delen förhåller sig till den större som den större till helheten. Designer använder det för att dimensionera kolumner, typografiska skalor och beskärningar som känns stabila – så länge det förblir ett verktyg och inte en regel.",
      ko: "약 1.618의 비율로, 작은 부분과 큰 부분의 관계가 큰 부분과 전체의 관계와 같도록 선을 나눈다. 디자이너는 단의 너비, 글자 크기 체계, 이미지 자르기를 안정감 있게 잡을 때 이 비율을 쓴다. 규칙이 아니라 도구로 쓰는 한에서 그렇다." } },
    "rule-of-thirds": { tag: {
      fr: "Hors du centre, volontairement.", de: "Bewusst außerhalb der Mitte.", es: "Fuera del centro, a propósito.", ja: "あえて中心を外す。", zh: "有意偏离中心。",
      sv: "Utanför mitten, med avsikt.",
      ko: "중심에서 일부러 비켜나기" }, sub: {
      fr: "Divisez le cadre en trois colonnes et trois rangées, et placez ce qui compte sur les lignes et leurs quatre croisements. La plus vieille règle de composition de la photographie fonctionne aussi bien pour les images hero, les recadrages et le premier écran d’une page.",
      de: "Teilen Sie den Rahmen in drei Spalten und drei Zeilen, und setzen Sie das Wichtige auf die Linien und ihre vier Kreuzungen. Die älteste Kompositionsregel der Fotografie funktioniert genauso gut für Hero-Bilder, Ausschnitte und den ersten Screen einer Seite.",
      es: "Divide el encuadre en tres columnas y tres filas, y pon lo que importa sobre las líneas y sus cuatro cruces. La regla de composición más antigua de la fotografía funciona igual de bien para imágenes hero, recortes y la primera pantalla de una página.",
      ja: "フレームを3列3段に分け、大事なものを線とその4つの交点の上に置く。写真における最古の構図ルールは、ヒーロー画像やトリミング、ページの最初の画面にもそのまま効く。",
      zh: "把画面分成三列三行，把重要的东西放在线上和四个交点上。摄影中最古老的构图法则，同样适用于首屏图片、裁切和页面的第一屏。",
      sv: "Dela bildytan i tre kolumner och tre rader, och placera det viktiga på linjerna och deras fyra skärningspunkter. Fotografins äldsta kompositionsregel fungerar lika bra för herobilder, beskärningar och sidans första skärm.",
      ko: "프레임을 가로세로 세 칸으로 나누고, 중요한 것을 선과 네 교차점에 둔다. 사진에서 가장 오래된 이 구도 규칙은 히어로 이미지, 크롭, 페이지의 첫 화면에도 똑같이 잘 통한다." } },
    "rule-of-odds": { tag: {
      fr: "Trois paraît posé ; quatre paraît rangé.", de: "Drei wirkt ruhig, vier wirkt sortiert.", es: "Tres se siente asentado; cuatro, ordenado.", ja: "3つは落ち着き、4つは整列に見える。", zh: "三个显得安定，四个显得排列。",
      sv: "Tre känns samlat, fyra känns sorterat.",
      ko: "셋은 안정되어 보이고, 넷은 정리되어 보인다." }, sub: {
      fr: "Les groupes de trois ou de cinq paraissent plus naturels que les groupes pairs, ce qui compte pour les cartes de fonctionnalités et les images. Un nombre impair offre à l’œil un milieu où se poser ; un nombre pair se scinde en paires et demande à être comparé.",
      de: "Gruppen von drei oder fünf wirken natürlicher als gerade Gruppen, was für Feature-Karten und Bilder zählt. Eine ungerade Zahl gibt dem Auge eine Mitte zum Ausruhen; eine gerade zerfällt in Paare und verlangt einen Vergleich.",
      es: "Los grupos de tres o cinco se sienten más naturales que los grupos pares, lo que importa para tarjetas de funciones e imágenes. Un número impar le da al ojo un centro donde descansar; uno par se divide en pares y pide ser comparado.",
      ja: "3つや5つの群は偶数の群より自然に見え、機能カードや画像で効いてくる。奇数は視線に休める中心を与え、偶数は対に分かれて比較を求める。",
      zh: "三个或五个一组比偶数一组更自然，这对功能卡片和图片很重要。奇数给视线一个可以停留的中心；偶数则分成一对对，要求被比较。",
      sv: "Grupper om tre eller fem känns mer naturliga än grupper med jämnt antal, vilket spelar roll för funktionskort och bildspråk. Ett udda antal ger ögat en mitt att vila på. Ett jämnt antal delas upp i par och ber om att jämföras.",
      ko: "셋이나 다섯으로 된 묶음은 짝수 묶음보다 자연스럽게 느껴지며, 이는 기능 카드와 이미지에서 중요하다. 홀수는 눈이 머물 가운데를 내주고, 짝수는 짝으로 갈라져 서로 비교하게 만든다." } },
    "canons-of-page-construction": { tag: {
      fr: "Les marges que les scribes mesuraient.", de: "Die Ränder, die Schreiber maßen.", es: "Los márgenes que medían los escribas.", ja: "写字生が測った余白。", zh: "抄写员量出的页边。",
      sv: "Marginalerna som skrivarna mätte upp.",
      ko: "필경사가 재어 둔 여백." }, sub: {
      fr: "Les rapports classiques de marges et de bloc de texte derrière les mises en page lisibles. Un bloc de texte dans la proportion même de la page, une marge intérieure plus étroite que l’extérieure, un pied plus profond que la tête : des règles reconstruites à partir de manuscrits médiévaux qui donnent encore à un écran de lecture un air composé.",
      de: "Die klassischen Rand- und Satzspiegelverhältnisse hinter lesbaren Seitenlayouts. Ein Satzspiegel in der Proportion der Seite, ein innerer Rand schmaler als der äußere, ein Fuß tiefer als der Kopf: Regeln, aus mittelalterlichen Handschriften rekonstruiert, die einen Lesebildschirm noch immer komponiert wirken lassen.",
      es: "Las proporciones clásicas de márgenes y bloque de texto detrás de las maquetas legibles. Un bloque de texto en la misma proporción que la página, un margen interior más estrecho que el exterior, un pie más hondo que la cabeza: reglas reconstruidas a partir de manuscritos medievales que aún hacen que una pantalla de lectura se sienta compuesta.",
      ja: "読みやすいページレイアウトを支える、余白と版面の古典的な比率。ページと同じ比率の版面、外側より狭い内側の余白、天より深い地——中世の写本から再構成されたルールは、今も読むための画面に整った印象を与える。",
      zh: "可读版面背后的经典页边与版心比例。版心与页面同比例，内边距窄于外边距，地脚深于天头：这些从中世纪手抄本中重建的规则，至今仍能让阅读屏幕显得从容有序。",
      sv: "De klassiska förhållandena mellan marginaler och textblock bakom läsbara sidlayouter. Ett textblock i sidans egen proportion, en innermarginal smalare än yttermarginalen, en fotmarginal djupare än huvudmarginalen: regler rekonstruerade ur medeltida handskrifter som fortfarande får en läsvy på skärmen att kännas genomarbetad.",
      ko: "읽기 좋은 페이지 레이아웃을 떠받치는 여백과 본문 영역의 고전적 비율이다. 페이지와 같은 비율의 본문 영역, 바깥쪽보다 좁은 안쪽 여백, 위쪽보다 깊은 아래쪽 여백. 중세 필사본에서 복원한 이 규칙은 지금도 읽기 화면을 짜임새 있게 만든다." } },
    "human-in-the-loop": { tag: {
      fr: "Le système propose ; une personne décide.", de: "Das System schlägt vor; ein Mensch entscheidet.", es: "El sistema propone; una persona decide.", ja: "システムが提案し、人が決める。", zh: "系统提议，人拍板。",
      sv: "Systemet föreslår, en människa bestämmer.",
      ko: "시스템은 제안하고, 사람이 확정한다." }, sub: {
      fr: "Garder une personne au cœur d’une décision automatisée par conception, et non par hasard. Le modèle précise où se situe le jugement humain — valider chaque action, superviser un flux d’actions ou ne pas intervenir du tout — et ce que coûte chaque choix.",
      de: "Einen Menschen bewusst statt zufällig in einer automatisierten Entscheidung halten. Das Muster benennt, wo das menschliche Urteil sitzt – jede Aktion freigeben, einen Strom von Aktionen überwachen oder ganz fehlen – und was jede Wahl kostet.",
      es: "Mantener a una persona dentro de una decisión automatizada por diseño y no por casualidad. El patrón señala dónde se sitúa el criterio humano — aprobar cada acción, supervisar un flujo de ellas o no intervenir en absoluto — y lo que cuesta cada opción.",
      ja: "自動化された判断の中に人を残すことを、偶然ではなく設計として行う。このパターンは、人の判断がどこに置かれるのか——すべての操作を承認するのか、流れを監督するのか、まったく関与しないのか——と、それぞれの選択が何を代償にするのかを示す。",
      zh: "让人留在自动化决策之中，靠的是设计而不是偶然。这一模式指明人的判断落在哪里——逐条批准、监督一整串动作，还是完全不参与——以及每种选择各自的代价。",
      sv: "Att hålla en människa kvar i ett automatiserat beslut genom design snarare än av en slump. Mönstret anger var det mänskliga omdömet finns – att godkänna varje handling, övervaka ett flöde av dem eller inte vara med alls – och vad varje val kostar.",
      ko: "자동화된 의사 결정 안에 우연이 아니라 설계로 사람을 두는 방식이다. 사람의 판단이 어디에 놓이는지, 곧 모든 동작을 승인하는지, 흐름을 감독하는지, 아예 빠져 있는지를 밝히고 각 선택의 비용을 따진다." } },
    "out-of-the-loop-problem": { tag: {
      fr: "Plus il fonctionne bien, moins vous pouvez reprendre la main.", de: "Je besser es läuft, desto weniger können Sie übernehmen.", es: "Cuanto mejor funciona, menos capaz eres de tomar el mando.", ja: "うまく動くほど、引き継げなくなる。", zh: "它运行得越好，你越接不上手。",
      sv: "Ju bättre det går, desto sämre kan du ta över.",
      ko: "잘 돌아갈수록 넘겨받기는 어려워진다." }, sub: {
      fr: "Le problème de performance lié à la sortie de boucle : surveiller une automatisation érode justement les compétences nécessaires pour reprendre la main quand elle échoue. Plus le système fonctionne longtemps sans incident, moins la personne qui l’observe s’exerce — et la reprise en main survient toujours au moment le plus difficile.",
      de: "Das Out-of-the-Loop-Leistungsproblem: Wer Automatisierung nur überwacht, verliert genau die Fähigkeiten, die zum Übernehmen nötig sind, wenn sie versagt. Je länger das System störungsfrei läuft, desto weniger Übung hat die beobachtende Person – und die Übergabe kommt immer im schwierigsten Moment.",
      es: "El problema de rendimiento por quedarse fuera del bucle: supervisar la automatización erosiona justo las habilidades necesarias para tomar el mando cuando falla. Cuanto más tiempo funciona bien el sistema, menos practica quien lo vigila, y el traspaso llega siempre en el momento más difícil.",
      ja: "アウト・オブ・ザ・ループのパフォーマンス問題。自動化を監視していると、いざ失敗したときに引き継ぐために必要な能力そのものが失われていく。システムが順調に動き続けるほど、見ている人が実際に手を動かす機会は減り、しかも引き継ぎはいつも最も難しい瞬間に訪れる。",
      zh: "脱离回路的绩效问题：监督自动化会侵蚀在自动化失效时接手所需要的那些能力。系统平稳运行的时间越长，盯着它的人练习的机会就越少——而交接总是在最艰难的时刻到来。",
      sv: "Prestationsproblemet utanför loopen: att övervaka automation nöter ner just de färdigheter som krävs för att ta över när den fallerar. Ju längre systemet går bra, desto mindre övning får personen som övervakar det – och överlämningen kommer alltid i det svåraste ögonblicket.",
      ko: "아웃 오브 더 루프 수행 문제란, 자동화를 지켜보기만 하다 보면 정작 자동화가 실패했을 때 넘겨받는 데 필요한 능력이 무뎌지는 현상이다. 시스템이 오래 잘 돌아갈수록 지켜보는 사람은 연습할 기회가 줄고, 인계는 언제나 가장 어려운 순간에 찾아온다." } },
    "stroop-effect": { tag: {
      fr: "Quand le libellé et la couleur se contredisent.", de: "Wenn die Beschriftung und die Farbe sich widersprechen.", es: "Cuando la etiqueta y el color se contradicen.", ja: "ラベルと色が食い違うとき。", zh: "当标签与颜色互相矛盾时。",
      sv: "När etiketten och färgen säger emot varandra.",
      ko: "레이블과 색이 서로 다른 말을 할 때." }, sub: {
      fr: "La lecture est automatique ; nommer une couleur ne l’est pas. Quand un libellé et sa couleur portent deux sens différents — un bouton Supprimer en vert, un badge de réussite en rouge — les deux lectures entrent en collision : la personne ralentit, hésite et se trompe de clic plus souvent.",
      de: "Lesen läuft automatisch ab, eine Farbe zu benennen nicht. Wenn eine Beschriftung und ihre Farbe unterschiedliche Bedeutungen tragen – ein grüner Löschen-Button, ein rotes Erfolgs-Badge —, prallen beide Lesarten aufeinander: Menschen werden langsamer, zögern und verklicken sich häufiger.",
      es: "Leer es automático; nombrar un color no lo es. Cuando una etiqueta y su color transmiten significados distintos — un botón Eliminar en verde, una insignia de éxito en rojo —, las dos lecturas chocan: la persona se ralentiza, duda y falla el clic con más frecuencia.",
      ja: "読むことは自動的に起きるが、色の名前を答えることはそうではない。ラベルとその色が違う意味を伝えるとき——緑色の「削除」ボタン、赤色の成功バッジ——二つの読み取りが衝突し、人は動作が遅くなり、ためらい、押し間違いが増える。",
      zh: "阅读是自动发生的，说出颜色的名字却不是。当一个标签和它的颜色传达出不同的含义——绿色的“删除”按钮、红色的成功标识——两种解读就会相撞，人会慢下来、犹豫，并且更容易点错。",
      sv: "Att läsa sker automatiskt, att benämna en färg gör det inte. När en etikett och dess färg bär olika betydelser – en grön Radera-knapp, en röd märkning för lyckat – krockar de två tolkningarna, och personen saktar in, tvekar och klickar fel oftare.",
      ko: "글자를 읽는 일은 저절로 일어나지만 색의 이름을 말하는 일은 그렇지 않다. 초록색 삭제 버튼이나 빨간색 성공 배지처럼 레이블과 색의 의미가 다르면 두 해석이 충돌한다. 그러면 사용자는 느려지고 머뭇거리며 더 자주 잘못 클릭한다." } },
    "zipf": { tag: {
      fr: "Quelques éléments concentrent l’essentiel des usages.", de: "Wenige Elemente tragen den Großteil der Nutzung.", es: "Unos pocos elementos concentran la mayor parte del uso.", ja: "ごく一部の項目が利用の大半を占める。", zh: "少数项目承担了大部分使用量。",
      sv: "Ett fåtal saker står för det mesta av användningen.",
      ko: "소수의 항목이 사용량의 대부분을 차지한다." }, sub: {
      fr: "Classez n’importe quel ensemble selon la fréquence d’utilisation et les chiffres s’effondrent sur une courbe raide et prévisible : le deuxième élément reçoit environ la moitié du trafic du premier, le troisième environ un tiers. La navigation, le classement des résultats de recherche et la priorité des fonctionnalités se placent tous sur cette courbe.",
      de: "Ordnen Sie beliebige Elemente nach ihrer Nutzungshäufigkeit, und die Werte fallen auf einer steilen, vorhersagbaren Kurve ab: Das zweite Element erhält etwa die Hälfte des Traffics des ersten, das dritte etwa ein Drittel. Navigation, Suchranking und Feature-Priorität liegen alle auf dieser Kurve.",
      es: "Ordena cualquier conjunto por su frecuencia de uso y las cifras caen en una curva pronunciada y predecible: el segundo elemento recibe cerca de la mitad del tráfico del primero, y el tercero cerca de un tercio. La navegación, el orden de los resultados de búsqueda y la prioridad de funcionalidades se sitúan en esa curva.",
      ja: "何であれ利用頻度で並べ替えると、件数は急で予測可能な曲線に沿って落ちていく。2位の項目は1位のおよそ半分、3位はおよそ3分の1のトラフィックになる。ナビゲーション、検索結果の順位、機能の優先順位は、いずれもこの曲線の上にある。",
      zh: "把任何一组项目按使用频率排序，数量就会沿着一条陡峭且可预测的曲线下降：第二名的流量约为第一名的一半，第三名约为三分之一。导航、搜索排序和功能优先级都落在这条曲线上。",
      sv: "Rangordna vad som helst efter hur ofta det används så faller siffrorna längs en brant, förutsägbar kurva: det andra objektet får ungefär hälften så mycket trafik som det första, det tredje ungefär en tredjedel. Navigering, sökrankning och prioritering av funktioner ligger alla på den kurvan.",
      ko: "무엇이든 사용 빈도순으로 줄을 세우면 횟수는 가파르고 예측 가능한 곡선을 그리며 떨어진다. 두 번째 항목의 트래픽은 첫 번째의 절반쯤, 세 번째는 3분의 1쯤이다. 내비게이션, 검색 순위, 기능 우선순위가 모두 이 곡선 위에 있다." } },
    "microsoft-ai-guidelines": { tag: {
      fr: "Une checklist pour les parties de l’IA qui <em>font face à l’utilisateur</em>.", de: "Eine Checkliste für die Teile der KI, die <em>dem Nutzer zugewandt sind</em>.", es: "Una lista de comprobación para las partes de la IA que <em>dan la cara al usuario</em>.", ja: "<em>ユーザーに面する</em>AIの部分のためのチェックリスト。", zh: "一份针对 AI 中<em>面向用户</em>那部分的检查清单。",
      sv: "En checklista för de delar av AI som möter användaren.",
      ko: "AI에서 사용자와 맞닿는 부분을 위한 체크리스트." }, sub: {
      fr: "Dix-huit règles pour concevoir des produits enrichis par l’IA, regroupées selon le moment où elles mordent : ce que vous promettez au départ, comment vous vous comportez pendant l’usage, ce qui se passe quand le système se trompe, et comment il change avec le temps. Le quatrième groupe est celui que la plupart des équipes sautent.",
      de: "Achtzehn Richtlinien für die Gestaltung KI-gestützter Produkte, gruppiert danach, wann sie greifen: was Sie vorab versprechen, wie Sie sich während der Nutzung verhalten, was passiert, wenn das System falsch liegt, und wie es sich über die Zeit verändert. Die vierte Gruppe überspringen die meisten Teams.",
      es: "Dieciocho directrices para diseñar productos con IA, agrupadas según cuándo aprietan: lo que prometes de entrada, cómo te comportas durante el uso, qué pasa cuando el sistema se equivoca y cómo cambia con el tiempo. El cuarto grupo es el que casi todos los equipos se saltan.",
      ja: "AIを組み込んだプロダクトを設計するための18のガイドライン。効いてくるタイミングごとに分けてある。最初に何を約束するか、利用中にどう振る舞うか、システムが間違ったときに何が起きるか、そして時間とともにどう変わるか。4つ目のグループは、多くのチームが飛ばすところだ。",
      zh: "设计 AI 驱动产品的十八条指南，按它们发挥作用的时机分组：你在一开始作出什么承诺，使用过程中如何表现，系统出错时会发生什么，以及它随时间如何变化。第四组是大多数团队会跳过的一组。",
      sv: "Arton riktlinjer för att designa AI-drivna produkter, grupperade efter när de gör skillnad: vad du lovar från början, hur systemet beter sig under användning, vad som händer när det har fel och hur det förändras över tid. Den fjärde gruppen är den som de flesta team hoppar över.",
      ko: "AI를 접목한 제품을 디자인하기 위한 열여덟 가지 가이드라인을 문제가 드러나는 시점에 따라 묶었다. 처음에 무엇을 약속하는가, 사용하는 동안 어떻게 행동하는가, 시스템이 틀렸을 때 무슨 일이 일어나는가, 시간이 흐르며 어떻게 달라지는가. 대부분의 팀이 건너뛰는 것은 네 번째 묶음이다." } },
    "ebbinghaus-illusion": { tag: {
      fr: "Une taille se juge à ce qui l’entoure.", de: "Größe wird an ihrer Umgebung gemessen.", es: "Un tamaño se juzga por lo que lo rodea.", ja: "大きさは周りにあるもので判断される。", zh: "大小取决于周围的参照。",
      sv: "En storlek bedöms efter sitt sällskap.",
      ko: "크기는 곁에 있는 것이 정한다." }, sub: {
      fr: "Deux cercles identiques semblent de tailles différentes quand l’un est entouré de grands cercles et l’autre de petits. Chaque taille à l’écran se lit par rapport à son entourage : un bouton, une icône ou une bulle de graphique peut paraître plus grand ou plus petit qu’il ne l’est.",
      de: "Zwei gleich große Kreise wirken unterschiedlich groß, wenn der eine von großen und der andere von kleinen Kreisen umgeben ist. Jede Größe auf dem Bildschirm wird im Verhältnis zu ihrer Umgebung gelesen, sodass ein Button, ein Icon oder eine Blase in einem Diagramm größer oder kleiner wirken kann, als sie ist.",
      es: "Dos círculos idénticos parecen de tamaños distintos cuando uno está rodeado de círculos grandes y el otro de círculos pequeños. Cada tamaño en pantalla se lee en relación con su entorno, así que un botón, un icono o una burbuja de un gráfico pueden parecer más grandes o más pequeños de lo que son.",
      ja: "同じ大きさの円でも、一方を大きな円で、もう一方を小さな円で囲むと、違う大きさに見える。画面上の大きさはすべて周囲との関係で読まれるため、ボタンやアイコン、グラフのバブルは実際より大きくも小さくも見えうる。",
      zh: "两个一样大的圆，一个被大圆环绕，一个被小圆环绕，看起来就大小不同。屏幕上的每个尺寸都是相对周围来读的，所以按钮、图标或图表里的气泡，看起来可能比实际更大或更小。",
      sv: "Två identiska cirklar ser olika stora ut när den ena omges av stora cirklar och den andra av små. Varje storlek på en skärm läses av mot sin omgivning, så en knapp, en ikon eller en bubbla i ett diagram kan se större eller mindre ut än den är.",
      ko: "똑같은 원 두 개라도 하나는 큰 원에, 다른 하나는 작은 원에 둘러싸이면 크기가 달라 보인다. 화면의 모든 크기는 주변과 견주어 읽히므로, 버튼이나 아이콘, 차트의 버블도 실제보다 크거나 작아 보일 수 있다." } },
    "survivorship-bias": { tag: {
      fr: "Les preuves que vous voyez sont celles qui ont survécu.", de: "Was Sie sehen, ist das, was überlebt hat.", es: "Las pruebas que ves son las que sobrevivieron.", ja: "目に見える証拠は、生き残ったものだ。", zh: "你看到的证据，是幸存下来的。",
      sv: "Det du ser är det som överlevde.",
      ko: "눈에 보이는 증거는 살아남은 것뿐이다." }, sub: {
      fr: "Des conclusions tirées uniquement des cas qui ont passé le filtre, comme les utilisateurs actifs, les produits à succès ou les avions revenus, ignorent tout ce qui a été éliminé en route. Elles sont trop optimistes et peuvent attribuer le succès à la mauvaise cause.",
      de: "Schlüsse, die nur aus den Fällen gezogen werden, die es durchgeschafft haben, etwa aktive Nutzer, erfolgreiche Produkte oder zurückgekehrte Flugzeuge, übersehen alles, was unterwegs aussortiert wurde. Sie fallen zu optimistisch aus und können den Erfolg der falschen Ursache zuschreiben.",
      es: "Las conclusiones sacadas solo de los casos que pasaron el filtro, como los usuarios activos, los productos exitosos o los aviones que regresaron, ignoran todo lo que se quedó por el camino. Salen demasiado optimistas y pueden atribuir el éxito a la causa equivocada.",
      ja: "アクティブユーザーや成功した製品、帰還した飛行機のように、選別を通り抜けたケースだけから引き出した結論は、途中でふるい落とされたものをすべて見落とす。結論は楽観的になりすぎ、成功を間違った原因のおかげにしかねない。",
      zh: "只从通过筛选的案例中得出结论，比如活跃用户、成功的产品或返航的飞机，就会忽略途中被淘汰的一切。这样的结论过于乐观，还可能把成功归于错误的原因。",
      sv: "Slutsatser som bara bygger på fallen som tog sig igenom, som aktiva användare, framgångsrika produkter eller flygplan som kom tillbaka, bortser från allt som sållades bort på vägen. De blir för optimistiska, och de kan peka ut fel orsak.",
      ko: "활성 사용자, 성공한 제품, 돌아온 비행기처럼 끝까지 통과한 사례만 보고 결론을 내리면 도중에 걸러진 모든 것을 놓치게 된다. 그런 결론은 지나치게 낙관적이고, 엉뚱한 원인에 공을 돌리기 쉽다." } },
    "change-blindness": { tag: {
      fr: "Si l’attention est ailleurs, le changement n’a jamais eu lieu.", de: "Ist die Aufmerksamkeit woanders, hat die Änderung nie stattgefunden.", es: "Si la atención está en otra parte, el cambio nunca ocurrió.", ja: "注意がよそにあれば、変化は起きなかったのと同じ。", zh: "注意力不在，变化就等于没发生。",
      sv: "Om uppmärksamheten är någon annanstans har förändringen aldrig hänt.",
      ko: "주의가 다른 곳에 있으면 변화는 없었던 일이 된다." }, sub: {
      fr: "On rate des changements étonnamment importants lorsqu’ils surviennent pendant un clignement, un rechargement, une coupe ou une distraction. Une interface qui change sur place sans montrer ce qui a changé laisse l’utilisateur devant un nouvel écran qu’il croit être l’ancien.",
      de: "Menschen übersehen erstaunlich große Änderungen, wenn sie während eines Blinzelns, eines Neuladens, eines Schnitts oder einer Ablenkung geschehen. Oberflächen, die sich an Ort und Stelle ändern, ohne zu zeigen, was sich geändert hat, lassen Nutzer auf einen neuen Bildschirm blicken, den sie für den alten halten.",
      es: "La gente pasa por alto cambios sorprendentemente grandes cuando ocurren durante un parpadeo, una recarga, un corte o una distracción. Las interfaces que cambian en el sitio sin mostrar qué cambió dejan al usuario ante una pantalla nueva que cree que es la anterior.",
      ja: "瞬き、再読み込み、カット、気をそらすものの最中に起きた変化は、驚くほど大きくても見落とされる。何が変わったかを示さずにその場で変わる画面は、ユーザーに新しい画面を古い画面だと思わせたままにする。",
      zh: "在眨眼、重新加载、镜头切换或分心时发生的变化，即使大得惊人也会被忽略。界面在原地变化却不显示改了什么，用户看着新屏幕，却以为还是旧的。",
      sv: "Människor missar förvånansvärt stora förändringar när de sker under en blinkning, en omladdning, ett klipp eller en distraktion. Gränssnitt som ändras på plats utan att visa vad som ändrats låter användaren titta på en ny skärm i tron att det är den gamla.",
      ko: "눈을 깜박이거나, 화면이 새로고침되거나, 장면이 바뀌거나, 잠시 한눈을 파는 사이에 일어난 변화는 놀랄 만큼 커도 놓치기 쉽다. 무엇이 바뀌었는지 알리지 않고 제자리에서 바뀌는 인터페이스 앞에서 사용자는 새 화면을 보면서도 이전 화면이라고 믿는다." } },
    "principle-of-least-astonishment": { tag: {
      fr: "Faites ce que les gens attendent.", de: "Tun Sie, was Menschen erwarten.", es: "Haz lo que la gente espera.", ja: "人が期待するとおりに動かす。", zh: "按人们预期的方式运行。",
      sv: "Gör det som människor förväntar sig.",
      ko: "사람들이 기대하는 대로 동작하게 한다." }, sub: {
      fr: "Un composant doit se comporter comme la plupart de ses utilisateurs s’y attendent. Chaque surprise coûte de l’attention et de la confiance : suivez les conventions que les gens connaissent déjà, choisissez des valeurs par défaut sensées et faites en sorte que chaque commande fasse ce qu’elle semble faire.",
      de: "Eine Komponente sollte sich so verhalten, wie die meisten ihrer Nutzer es erwarten. Jede Überraschung kostet Aufmerksamkeit und Vertrauen. Folgen Sie also den Konventionen, die Menschen bereits kennen, wählen Sie sinnvolle Standardwerte und lassen Sie jedes Bedienelement das tun, wonach es aussieht.",
      es: "Un componente debe comportarse como espera la mayoría de sus usuarios. Cada sorpresa cuesta atención y confianza, así que sigue las convenciones que la gente ya conoce, elige valores predeterminados sensatos y haz que cada control haga lo que parece que hace.",
      ja: "コンポーネントは、大多数のユーザーが期待するとおりに振る舞うべきだ。驚きのたびに注意と信頼が失われる。人がすでに知っている慣習に従い、妥当な初期値を選び、どの操作も見た目どおりに動くようにしよう。",
      zh: "组件的行为应当符合大多数用户的预期。每一次意外都会消耗注意力和信任，所以要遵循人们已经熟悉的惯例，选择合理的默认值，并让每个控件做它看起来会做的事。",
      sv: "En komponent ska bete sig så som de flesta av dess användare förväntar sig. Varje överraskning kostar uppmärksamhet och förtroende, så följ konventioner som människor redan känner till, välj rimliga standardval och låt varje kontroll göra det den ser ut att göra.",
      ko: "구성 요소는 사용자 대부분이 기대하는 대로 동작해야 한다. 놀랄 때마다 주의와 신뢰가 깎인다. 그러니 사람들이 이미 아는 관례를 따르고, 합리적인 기본값을 고르고, 모든 컨트롤이 보이는 그대로 동작하게 한다." } },
    "dark-patterns": { tag: {
      fr: "Gagner le clic, perdre la confiance.", de: "Den Klick gewinnen, das Vertrauen verlieren.", es: "Gana el clic, pierde la confianza.", ja: "クリックを得て、信頼を失う。", zh: "赢得点击，失去信任。",
      sv: "Vinn klicket, förlora förtroendet.",
      ko: "클릭을 얻고 신뢰를 잃는다." }, sub: {
      fr: "Des interfaces conçues pour pousser les gens à acheter, s’abonner ou partager plus qu’ils ne le voulaient. Elles font grimper un indicateur pendant un trimestre, puis coûtent la confiance de ceux qui ont été piégés, et attirent de plus en plus d’amendes.",
      de: "Oberflächen, die darauf angelegt sind, Menschen zum Kaufen, Abonnieren oder Teilen von mehr zu verleiten, als sie wollten. Sie heben eine Kennzahl für ein Quartal und kosten danach das Vertrauen der Getäuschten, und immer öfter ziehen sie Bußgelder nach sich.",
      es: "Interfaces diseñadas para engañar a la gente para que compre, se suscriba o comparta más de lo que quería. Suben una métrica durante un trimestre, luego cuestan la confianza de quienes fueron engañados y, cada vez más, acarrean multas.",
      ja: "購入、登録、情報の共有を、本人の意図以上にさせるよう仕組まれたインターフェース。四半期の間は指標を押し上げるが、その後はだまされた人々の信頼を失い、罰金を招くことも増えている。",
      zh: "为了诱使人们购买、订阅或分享超出本意的内容而精心设计的界面。它们能让某个指标好看一个季度，随后却会失去被欺骗者的信任，而且越来越多地招致罚款。",
      sv: "Gränssnitt som är utformade för att lura människor att köpa, prenumerera eller dela mer än de tänkt sig. De lyfter ett mått under ett kvartal, kostar sedan förtroendet hos dem som blev lurade och leder allt oftare till böter.",
      ko: "사람을 속여 의도한 것보다 더 많이 사고, 구독하고, 공유하게 만드는 인터페이스다. 한 분기 동안은 지표를 끌어올리지만 속은 사람들의 신뢰를 잃게 하고, 이제는 과징금으로 이어지는 일도 늘고 있다." } },
    "silver-ratio": { tag: {
      fr: "Un pour deux virgule quatre un quatre.", de: "Eins zu zwei Komma vier eins vier.", es: "Uno a dos coma cuatro uno cuatro.", ja: "1対2.414。", zh: "一比二点四一四。",
      sv: "Ett till två komma fyra ett fyra.",
      ko: "1 대 2.414." }, sub: {
      fr: "Le nombre d’argent, 1 + √2, soit environ 2,414, divise l’espace de façon plus tranchée que le nombre d’or. On le trouve dans l’octogone et le format A4, et il donne aux mises en page une proportion allongée et calme, avec une partie nettement dominante.",
      de: "Der Silberne Schnitt, 1 + √2 oder etwa 2,414, teilt Flächen entschiedener als der Goldene Schnitt. Er steckt im Achteck und im A4-Papier und gibt Layouts eine lange, ruhige Proportion mit einem klar dominierenden Teil.",
      es: "El número de plata, 1 + √2 o unos 2,414, divide el espacio con más decisión que el número áureo. Aparece en el octógono y en el papel A4, y da a los diseños una proporción alargada y tranquila con una parte claramente dominante.",
      ja: "白銀比（1 + √2、約2.414）は、黄金比よりもはっきりと空間を分ける。八角形やA4用紙に現れ、レイアウトに、一方が明確に主となる横長で落ち着いたプロポーションを与える。",
      zh: "白银比例（1 + √2，约 2.414）分割空间比黄金比例更果断。它出现在八边形和 A4 纸中，让版面拥有修长而沉静的比例，并有一个明确的主体部分。",
      sv: "Silversnittet, 1 + √2 eller ungefär 2,414, delar upp ytan mer beslutsamt än gyllene snittet. Det dyker upp i oktagoner och A4-papper, och det ger layouter en lång, lugn proportion med en tydligt dominerande del.",
      ko: "은비는 1 + √2, 곧 약 2.414로, 황금비보다 공간을 더 과감하게 나눈다. 정팔각형과 A4 용지에서 찾아볼 수 있으며, 한 부분이 분명히 주도하는 길고 차분한 비례를 레이아웃에 준다." } },
    "aspect-ratio": { tag: {
      fr: "La forme du cadre façonne le contenu.", de: "Die Form des Rahmens formt den Inhalt.", es: "La forma del marco da forma al contenido.", ja: "枠の形が内容を形づくる。", zh: "画框的形状决定内容的形状。",
      sv: "Ramens form formar innehållet.",
      ko: "프레임의 모양이 콘텐츠의 모양을 정한다." }, sub: {
      fr: "Le rapport entre la largeur et la hauteur d’une image, noté largeur:hauteur. Il décide de ce qui tient dans le cadre, de la façon dont le contenu s’adapte d’un grand écran à un téléphone tenu droit, et de si la page saute pendant le chargement.",
      de: "Die Breite eines Bildes im Verhältnis zu seiner Höhe, geschrieben als Breite:Höhe. Das Verhältnis entscheidet, was in den Rahmen passt, wie sich Inhalte vom breiten Monitor bis zum hochkant gehaltenen Smartphone anpassen und ob die Seite beim Laden springt.",
      es: "La anchura de una imagen comparada con su altura, escrita como ancho:alto. La relación decide qué cabe en el marco, cómo se adapta el contenido desde un monitor ancho hasta un móvil en vertical y si la página salta mientras carga.",
      ja: "画像の幅と高さの比で、幅:高さと書く。この比が、枠に何が収まるか、横長のモニターから縦に持ったスマートフォンまでコンテンツがどう適応するか、読み込み中にページがずれるかどうかを決める。",
      zh: "图像宽度与高度之比，写作宽:高。它决定了画框里能放下什么、内容如何从宽屏显示器适配到竖握的手机，以及页面加载时是否会跳动。",
      sv: "En bilds bredd i förhållande till dess höjd, skrivet bredd:höjd. Förhållandet avgör vad som ryms i ramen, hur innehållet anpassas från breda skärmar till stående mobiler och om sidan hoppar medan den laddas.",
      ko: "이미지의 너비를 높이와 비교한 값으로, 너비:높이로 적는다. 이 비율에 따라 프레임에 무엇이 들어가는지, 넓은 모니터에서 세로로 든 휴대폰까지 콘텐츠가 어떻게 맞춰지는지, 로딩 중에 페이지가 출렁이는지가 달라진다." } },
    "line-length": { tag: {
      fr: "Ni trop longue, ni trop courte.", de: "Nicht zu lang, nicht zu kurz.", es: "Ni demasiado larga, ni demasiado corta.", ja: "長すぎず、短すぎず。", zh: "不太长，也不太短。",
      sv: "Inte för lång, inte för kort.",
      ko: "너무 길지도, 너무 짧지도 않게." }, sub: {
      fr: "La largeur d’une ligne de texte détermine la facilité avec laquelle l’œil trouve la ligne suivante. Des lignes trop longues égarent le lecteur au retour, des lignes trop courtes cassent le rythme. Pour le texte courant, 45 à 75 caractères est la plage confortable.",
      de: "Die Breite einer Textzeile entscheidet, wie leicht das Auge die nächste Zeile findet. Zu lange Zeilen verlieren den Leser auf dem Rückweg, zu kurze brechen den Rhythmus. Für Fließtext sind 45 bis 75 Zeichen der angenehme Bereich.",
      es: "La anchura de una línea de texto decide lo fácil que es para el ojo encontrar la siguiente. Las líneas demasiado largas pierden al lector en el regreso, y las demasiado cortas rompen el ritmo. Para el texto corrido, de 45 a 75 caracteres es el rango cómodo.",
      ja: "1行の幅は、目が次の行をどれだけ楽に見つけられるかを左右する。長すぎる行は戻る途中で読み手を迷わせ、短すぎる行はリズムを壊す。本文なら、45〜75文字が快適な範囲だ。",
      zh: "一行文字的宽度，决定了眼睛找到下一行有多容易。行太长，读者在折返时会迷失；行太短，阅读节奏会被打断。正文以每行 45 到 75 个字符最为舒适。",
      sv: "Bredden på en textrad avgör hur lätt ögat hittar nästa rad. För långa rader tappar läsaren på vägen tillbaka, och för korta rader bryter rytmen. För brödtext är 45 till 75 tecken det bekväma intervallet.",
      ko: "텍스트 한 행의 너비는 눈이 다음 행을 얼마나 쉽게 찾는지를 좌우한다. 행이 너무 길면 돌아오는 길에 독자를 잃고, 너무 짧으면 리듬이 끊긴다. 본문은 45~75자가 편안한 범위다." } },
    "negative-space": { tag: {
      fr: "Le vide fait le travail d’organisation.", de: "Die leere Fläche übernimmt das Ordnen.", es: "El vacío es el que organiza.", ja: "何もない部分が整理を担う。", zh: "留白承担了组织工作。",
      sv: "Det tomma står för ordningen.",
      ko: "비어 있는 부분이 질서를 만든다." }, sub: {
      fr: "L’espace négatif est la zone vide autour et entre les éléments. Ce n’est pas de la place perdue : il regroupe et sépare les contenus, signale ce qui compte et offre à l’œil un lieu de repos, sans une seule ligne ni un seul cadre.",
      de: "Negativraum ist die leere Fläche um Elemente herum und zwischen ihnen. Er ist kein übrig gebliebener Platz: Er gruppiert und trennt Inhalte, zeigt, was wichtig ist, und gibt dem Auge einen Ruhepunkt, ganz ohne Linien oder Kästen.",
      es: "El espacio negativo es la zona vacía alrededor y entre los elementos. No es espacio sobrante: agrupa y separa el contenido, indica lo que importa y da al ojo un lugar donde descansar, sin una sola línea ni un solo recuadro.",
      ja: "ネガティブスペースとは、要素の周りや間にある空白のことだ。余った場所ではない。線や枠を一本も使わずに、コンテンツをまとめて分け、何が大事かを示し、目に休む場所を与える。",
      zh: "负空间是元素周围和元素之间的空白区域。它不是剩余的空间：不用一根线、一个框，它就能分组和分隔内容，表明什么重要，并让眼睛有地方休息。",
      sv: "Negativt utrymme är den tomma ytan runt och mellan element. Det är inte överblivet utrymme: det grupperar och separerar innehåll, signalerar vad som är viktigt och ger ögat en plats att vila – utan en enda linje eller ruta.",
      ko: "네거티브 스페이스는 요소의 둘레와 사이에 있는 빈 영역이다. 쓰고 남은 자리가 아니다. 선이나 상자 하나 없이도 콘텐츠를 묶고 나누며, 무엇이 중요한지 알려 주고, 눈이 쉴 곳을 준다." } },
    "satisficing": { tag: {
      fr: "On prend la première option qui convient.", de: "Menschen nehmen die erste Option, die reicht.", es: "La gente toma la primera opción que le sirve.", ja: "人は十分な最初の選択肢を選ぶ。", zh: "人们会选第一个够用的选项。",
      sv: "Folk tar det första alternativet som duger.",
      ko: "사람은 쓸 만한 첫 번째 옵션을 고른다" }, sub: {
      fr: "Plutôt que de chercher la meilleure option, on prend la première qui passe la barre. En ligne, les utilisateurs cliquent sur le premier lien plausible : le bon choix doit donc ressembler au premier choix raisonnable.",
      de: "Statt nach der besten Option zu suchen, nehmen Menschen die erste, die ihre Messlatte überspringt. Online klicken Nutzer auf den ersten plausiblen Link, also muss die richtige Wahl wie die erste vernünftige aussehen.",
      es: "En lugar de buscar la mejor opción, la gente toma la primera que supera su listón. En línea, eso significa que los usuarios hacen clic en el primer enlace que parece plausible, así que la opción correcta tiene que parecer la primera razonable.",
      ja: "人は最善の選択肢を探すのではなく、自分の基準を満たした最初のものを選ぶ。オンラインでは、ユーザーはもっともらしく見える最初のリンクをクリックする。だから正しい選択肢は、最初の妥当な選択肢に見えなければならない。",
      zh: "人们不会去寻找最好的选项，而是选第一个达到自己标准的选项。在网上，这意味着用户会点击第一个看起来说得通的链接，所以正确的选项必须看起来像第一个合理的选项。",
      sv: "I stället för att leta efter det bästa alternativet tar folk det första som når upp till deras ribba. På nätet betyder det att användare klickar på den första länk som verkar rimlig, så det rätta valet måste se ut som det första rimliga.",
      ko: "사람은 최선의 옵션을 찾아 헤매는 대신 기준을 넘는 첫 번째 옵션을 고른다. 온라인에서는 그럴듯해 보이는 첫 링크를 클릭한다는 뜻이다. 그러니 올바른 선택지가 처음 만나는 그럴듯한 선택지로 보여야 한다." } },
    "choice-architecture": { tag: {
      fr: "Il n’existe aucune façon neutre de présenter un choix.", de: "Es gibt keine neutrale Art, eine Wahl zu präsentieren.", es: "No hay forma neutral de presentar una elección.", ja: "選択肢を示すのに、中立なやり方はない。", zh: "呈现选择没有中立的方式。",
      sv: "Det finns inget neutralt sätt att presentera ett val.",
      ko: "선택지를 제시하는 중립적인 방법은 없다." }, sub: {
      fr: "La façon de présenter les options, de celle qui est présélectionnée à l’ordre d’affichage, influence ce que les gens choisissent. Une part de design est inévitable : faites-la volontairement, et dans l’intérêt des gens.",
      de: "Wie Optionen präsentiert werden, von der vorausgewählten bis zur Reihenfolge, prägt, was Menschen wählen. Etwas Gestaltung ist unvermeidlich, also gestalten Sie bewusst und im Interesse der Menschen.",
      es: "La forma de presentar las opciones, desde cuál viene preseleccionada hasta el orden en que aparecen, condiciona lo que la gente elige. Algo de diseño es inevitable, así que hazlo a propósito y en interés de las personas.",
      ja: "どれをあらかじめ選んでおくか、どの順に並べるかといった選択肢の見せ方が、人の選ぶものを左右する。デザインは避けられないのだから、意図をもって、人のために設計しよう。",
      zh: "选项的呈现方式，从预先选中哪一项到排列顺序，都会影响人们的选择。设计无法避免，那就有意识地设计，并为人们的利益而设计。",
      sv: "Hur alternativen presenteras, från vilket som är förvalt till i vilken ordning de visas, påverkar vad människor väljer. En viss design går inte att undvika, så gör den medvetet och i människors intresse.",
      ko: "무엇이 미리 선택되어 있는지부터 어떤 순서로 나오는지까지, 선택지를 제시하는 방식은 사람들이 무엇을 고르는지에 영향을 준다. 어떤 식으로든 설계는 피할 수 없으니, 의도를 갖고 사용자에게 이롭게 설계한다." } },
    "nudge-theory": { tag: {
      fr: "Faire du meilleur choix le plus facile.", de: "Die bessere Wahl zur leichteren machen.", es: "Haz que la mejor opción sea la más fácil.", ja: "より良い選択を、より簡単な選択に。", zh: "让更好的选择成为更容易的选择。",
      sv: "Gör det bättre valet till det enklare.",
      ko: "더 나은 선택을 더 쉬운 선택으로 만든다." }, sub: {
      fr: "Un nudge modifie le contexte d’une décision pour que le choix facile et automatique soit le meilleur, tout en laissant chaque option ouverte. Il agit sur l’habitude plutôt que sur l’argument, ce qui le rend efficace, peu coûteux et facile à détourner.",
      de: "Ein Nudge verändert den Rahmen einer Entscheidung so, dass die bequeme, automatische Wahl die bessere ist, während alle Optionen offen bleiben. Er wirkt auf Gewohnheiten statt auf Argumente, was ihn wirksam, billig und leicht missbrauchbar macht.",
      es: "Un empujón (nudge) cambia el contexto de una decisión para que la opción fácil y automática sea la mejor, mientras todas las opciones siguen abiertas. Actúa sobre el hábito y no sobre el argumento, lo que lo hace eficaz, barato y fácil de usar mal.",
      ja: "ナッジは、すべての選択肢を残したまま、楽で自動的な選択がより良い選択になるよう、意思決定の状況を変える。議論ではなく習慣に働きかけるので、効果的で安価だが、悪用もしやすい。",
      zh: "助推在保留所有选项的同时改变决策情境，让轻松、自动的选择恰好是更好的选择。它作用于习惯而不是说理，因此有效、成本低，也容易被滥用。",
      sv: "En nudge förändrar sammanhanget kring ett beslut så att det enkla, automatiska valet blir det bättre, medan alla alternativ förblir öppna. Den verkar genom vanor snarare än argument, vilket gör den effektiv, billig och lätt att missbruka.",
      ko: "넛지는 모든 선택지를 열어 둔 채 결정이 이루어지는 환경을 바꿔, 쉽고 자동적인 선택이 더 나은 선택이 되게 한다. 논리로 설득하지 않고 습관에 작용하기 때문에 효과적이고 저렴하며, 그만큼 악용하기도 쉽다." } },
    "default-effect": { tag: {
      fr: "La plupart des gens gardent ce qu’on leur donne.", de: "Die meisten behalten, was man ihnen gibt.", es: "La mayoría se queda con lo que le dan.", ja: "ほとんどの人は与えられたものをそのまま使う。", zh: "大多数人会接受给定的东西。",
      sv: "De flesta behåller det de får.",
      ko: "대부분은 주어진 대로 쓴다." }, sub: {
      fr: "Ce qui arrive quand on ne fait rien est l’option que la plupart des gens finissent par avoir. Choisir une valeur par défaut, c’est choisir pour la majorité : elle mérite autant de soin que la fonctionnalité elle-même.",
      de: "Was passiert, wenn Menschen nichts tun, ist die Option, bei der die meisten landen. Eine Voreinstellung zu wählen heißt, für die Mehrheit zu wählen, also verdient sie so viel Sorgfalt wie die Funktion selbst.",
      es: "Lo que ocurre cuando la gente no hace nada es la opción con la que acaba la mayoría. Elegir un valor predeterminado es elegir por la mayoría, así que merece tanto cuidado como la propia función.",
      ja: "人が何もしなかったときに起きることが、大多数の人が最終的に選ぶ選択肢になる。デフォルトを選ぶことは大多数のために選ぶことであり、機能そのものと同じくらいの注意を払うべきだ。",
      zh: "人们什么都不做时会发生的事，就是大多数人最终得到的选项。选择默认值就是在替大多数人做选择，所以它值得像功能本身一样被认真对待。",
      sv: "Det som händer när folk inte gör någonting är det alternativ de flesta till slut får. Att välja ett standardval är att välja åt majoriteten, så det förtjänar lika mycket omsorg som själva funktionen.",
      ko: "아무것도 하지 않았을 때 정해지는 선택지가 결국 대다수의 선택이 된다. 기본값을 고르는 일은 다수를 대신해 고르는 일이므로 기능 자체만큼 공을 들일 만하다." } },
    "social-proof": { tag: {
      fr: "Dans le doute, on fait comme les autres.", de: "Im Zweifel tun, was andere tun.", es: "Ante la duda, haz lo que hacen los demás.", ja: "迷ったら、他の人と同じことをする。", zh: "拿不准时，就照别人那样做。",
      sv: "När du tvekar, gör som andra gör.",
      ko: "잘 모르겠으면 남들이 하는 대로 한다" }, sub: {
      fr: "Quand on ne sait pas quoi faire, on copie ce que font les autres en supposant que c’est juste. Avis, notes et chiffres d’usage exploitent cet instinct, à condition que la preuve soit réelle et que la norme mérite d’être suivie.",
      de: "Wenn Menschen nicht wissen, was sie tun sollen, machen sie nach, was andere tun, und halten es für richtig. Bewertungen, Sterne und Nutzungszahlen machen sich diesen Instinkt zunutze, solange der Beweis echt ist und die Norm es wert ist, ihr zu folgen.",
      es: "Cuando la gente no sabe qué hacer, copia lo que hacen otros y da por hecho que es lo correcto. Las reseñas, las valoraciones y las cifras de uso aprovechan ese instinto, siempre que la prueba sea real y la norma merezca seguirse.",
      ja: "人はどうすべきか分からないとき、他の人の行動をまね、それが正しいと考える。レビュー、評価、利用者数はこの本能を活かす。ただし、証拠が本物であり、従う価値のある規範である場合に限る。",
      zh: "人们不知道该怎么做时，会模仿别人的做法，并认为那是对的。评论、评分和使用人数正是利用了这种本能，前提是证据真实，而且这个规范值得遵循。",
      sv: "När människor är osäkra på vad de ska göra härmar de vad andra gör och antar att det är rätt. Recensioner, betyg och användarsiffror sätter den instinkten i arbete, så länge beviset är äkta och normen är värd att följa.",
      ko: "어떻게 해야 할지 확신이 없으면 사람은 남들이 하는 대로 따라 하고 그것이 옳다고 여긴다. 리뷰, 평점, 이용자 수는 이 본능을 활용한다. 단, 증거가 진짜이고 따를 만한 규범일 때만 통한다." } },
    "alarm-fatigue": { tag: {
      fr: "Quand tout est urgent, plus rien ne l’est.", de: "Wenn alles dringend ist, ist nichts dringend.", es: "Cuando todo es urgente, nada lo es.", ja: "すべてが緊急なら、何も緊急ではない。", zh: "当一切都紧急时，就没有什么是紧急的。",
      sv: "När allt är akut är ingenting det.",
      ko: "모든 것이 긴급하면 아무것도 긴급하지 않다." }, sub: {
      fr: "Exposées à des alertes fréquentes, pour la plupart fausses ou mineures, les personnes cessent d’y réagir. Elles les ferment, les coupent ou les contournent, et la rare alerte critique subit le même sort que les autres.",
      de: "Wer häufigen Alarmen ausgesetzt ist, die meist falsch oder unwichtig sind, reagiert irgendwann nicht mehr. Man schließt, stummschaltet oder umgeht Alarme, und der seltene kritische wird genauso behandelt wie die übrigen.",
      es: "Quien recibe alertas frecuentes, casi todas falsas o menores, deja de responder a ellas. Las descarta, las silencia o las esquiva, y la rara alerta crítica recibe el mismo trato que las demás.",
      ja: "大半が誤報や些細なものである頻繁な警報にさらされると、人は反応しなくなる。警報を閉じ、消音し、回避するようになり、まれな重大警報も同じ扱いを受けてしまう。",
      zh: "频繁接收警报，而其中大多是误报或小事，人们就会不再理会。他们关掉、静音或绕开警报，偶尔出现的严重警报也会遭到同样的对待。",
      sv: "Människor som utsätts för täta larm, där de flesta är falska eller oviktiga, slutar reagera på dem. De avfärdar, tystar eller kringgår larmen, och det sällsynta kritiska larmet behandlas likadant som resten.",
      ko: "대부분 거짓이거나 사소한 알림에 자주 노출되면 사람은 더 이상 반응하지 않는다. 알림을 닫고, 끄고, 피해 간다. 드물게 오는 치명적인 알림도 나머지와 똑같은 취급을 받는다." } },
    "anchoring-effect": { tag: {
      fr: "Le premier chiffre fixe le cadre.", de: "Die erste Zahl setzt den Rahmen.", es: "El primer número marca el marco.", ja: "最初の数字が枠を決める。", zh: "第一个数字定下框架。",
      sv: "Den första siffran sätter ramen.",
      ko: "첫 숫자가 기준을 정한다." }, sub: {
      fr: "On juge une valeur en partant du premier chiffre vu, puis en s’en écartant trop peu. Prix, valeurs préremplies, références et estimations portent tous une ancre, qu’on la choisisse ou non.",
      de: "Menschen beurteilen einen Wert, indem sie von der zuerst gesehenen Zahl ausgehen und sich zu wenig davon entfernen. Preise, Voreinstellungen, Vergleichswerte und Schätzungen tragen alle einen Anker, ob Sie ihn wählen oder nicht.",
      es: "La gente juzga un valor partiendo del primer número que vio y alejándose demasiado poco de él. Los precios, los valores predeterminados, las referencias y las estimaciones llevan todos un ancla, la elijas o no.",
      ja: "人は、最初に見た数字を出発点にして値を判断し、そこから十分に離れない。価格、初期値、比較の基準、見積もりには、選んだかどうかにかかわらず、すべてアンカーがある。",
      zh: "人们判断一个数值时，会从最先看到的数字出发，而且调整得不够。价格、预设值、比较基准和估算都带着锚点，不管你是否有意选择。",
      sv: "Vi bedömer ett värde genom att utgå från den siffra vi såg först och justerar för lite. Priser, förval, utgångsvärden och uppskattningar bär alla på ett ankare, oavsett om du väljer det eller inte.",
      ko: "사람은 처음 본 숫자에서 출발해 값을 판단하고, 조정은 너무 적게 한다. 가격, 미리 설정된 값, 기준선, 추정치에는 의도했든 아니든 모두 앵커가 담겨 있다." } },
    "curb-cut-effect": { tag: {
      fr: "Concevez pour le handicap, et tout le monde en profite.", de: "Für Behinderung gestalten, und alle profitieren.", es: "Diseña para la discapacidad y todos salen ganando.", ja: "障害のためにデザインすれば、誰もが恩恵を受ける。", zh: "为残障而设计，人人都会受益。",
      sv: "Designa för funktionsnedsättning, så gynnas alla.",
      ko: "장애를 고려해 디자인하면 모두가 혜택을 본다." }, sub: {
      fr: "Les fonctionnalités conçues pour les personnes handicapées finissent par servir bien plus de monde que prévu. Bateaux de trottoir, sous-titres et synthèse vocale sont nés comme aménagements et sont devenus indispensables à tous.",
      de: "Funktionen für Menschen mit Behinderung werden am Ende von weit mehr Menschen genutzt, als vorgesehen war. Bordsteinabsenkungen, Untertitel und Sprachausgabe begannen als Hilfen und wurden zu etwas, auf das sich alle verlassen.",
      es: "Las funciones creadas para personas con discapacidad acaban usándolas muchas más personas de las previstas. Las rampas en las aceras, los subtítulos y la lectura en voz alta empezaron como adaptaciones y se volvieron imprescindibles para todos.",
      ja: "障害のある人のために作られた機能は、想定よりはるかに多くの人に使われるようになる。歩道の段差解消、字幕、読み上げは配慮として始まり、誰もが頼るものになった。",
      zh: "为残障人士打造的功能，最终使用的人远远多于原本的设计对象。路缘坡、字幕和文字转语音起初都是无障碍设施，后来成了人人依赖的东西。",
      sv: "Funktioner som byggs för personer med funktionsnedsättning används till slut av betydligt fler än de var tänkta för. Nedsänkta trottoarkanter, undertexter och talsyntes började som anpassningar och blev sådant som alla förlitar sig på.",
      ko: "장애인을 위해 만든 기능은 결국 애초의 대상보다 훨씬 많은 사람이 쓰게 된다. 커브컷(보도 턱 낮춤), 자막, 텍스트 음성 변환은 모두 편의 제공에서 출발해 누구나 의지하는 것이 되었다." } },
    "lindy-effect": { tag: {
      fr: "Ce qui a duré a des chances de durer.", de: "Was lange bestand, wird wahrscheinlich weiter bestehen.", es: "Lo que ha durado probablemente durará.", ja: "長く続いたものは、これからも続く。", zh: "存在越久的，越可能继续存在。",
      sv: "Det som har bestått kommer troligen att bestå.",
      ko: "오래 버틴 것은 앞으로도 오래 버틴다" }, sub: {
      fr: "Pour les idées, les technologies et les conventions, plus une chose a déjà survécu longtemps, plus elle a de chances de continuer à survivre. Chaque année qui passe prouve sa solidité.",
      de: "Bei Ideen, Technologien und Konventionen gilt: Je länger etwas schon überlebt hat, desto länger wird es wahrscheinlich weiter überleben. Jedes Jahr, das es besteht, belegt seine Robustheit.",
      es: "En las ideas, las tecnologías y las convenciones, cuanto más tiempo ha sobrevivido algo, más probable es que siga sobreviviendo. Cada año que dura es una prueba de su solidez.",
      ja: "アイデア、技術、慣習では、すでに長く生き残ってきたものほど、この先も長く生き残る可能性が高い。存続した1年1年が、その頑健さの証拠になる。",
      zh: "对于思想、技术和惯例来说，一样东西已经存续得越久，就越可能继续存续下去。它每多存在一年，都是其稳健性的证明。",
      sv: "För idéer, tekniker och konventioner gäller att ju längre något redan har överlevt, desto längre kommer det troligen att fortsätta överleva. Varje år det består är ett belägg för att det är robust.",
      ko: "아이디어, 기술, 관례는 지금까지 오래 살아남았을수록 앞으로도 오래 살아남을 가능성이 크다. 한 해를 더 버틸 때마다 그만큼 튼튼하다는 증거가 쌓인다." } },
    "muller-lyer-illusion": { tag: {
      fr: "Les extrémités d’une ligne changent sa longueur.", de: "Die Enden einer Linie verändern ihre Länge.", es: "Los extremos de una línea cambian su longitud.", ja: "線の端が長さを変える。", zh: "线条的末端改变了它的长度。",
      sv: "En linjes ändar ändrar dess längd.",
      ko: "선의 끝 모양이 길이를 바꾼다." }, sub: {
      fr: "Deux lignes de même longueur paraissent différentes quand l’une se termine par des pointes de flèche et l’autre par des empennages. Dans les interfaces, chevrons, barres pointues et icônes anguleuses modifient discrètement la longueur ou la largeur perçue.",
      de: "Zwei gleich lange Linien wirken unterschiedlich, wenn die eine in Pfeilspitzen und die andere in Pfeilfedern endet. In Oberflächen verändern Chevrons, spitze Balken und kantige Icons unbemerkt, wie lang oder breit Dinge wirken.",
      es: "Dos líneas de la misma longitud parecen distintas cuando una termina en puntas de flecha y la otra en colas. En las interfaces, los chevrones, las barras puntiagudas y los iconos angulosos cambian sin que se note lo largo o ancho que parece algo.",
      ja: "同じ長さの2本の線も、一方が矢じり、もう一方が矢羽で終わると違って見える。インターフェースでは、シェブロン、とがったバー、角のあるアイコンが、物の長さや幅の見え方をひそかに変える。",
      zh: "两条一样长的线，一条末端是箭头、另一条是箭尾时，看起来就不一样长。在界面中，V 形箭头、尖头条形和带棱角的图标会悄悄改变物体看起来的长度或宽度。",
      sv: "Två lika långa linjer ser olika ut när den ena slutar i pilspetsar och den andra i fjädrar. I gränssnitt påverkar vinkelpilar, spetsiga staplar och vinklade ikoner i det tysta hur långa eller breda saker ser ut.",
      ko: "길이가 같은 두 선도 한쪽은 끝이 화살촉이고 다른 쪽은 꼬리 모양이면 길이가 달라 보인다. 인터페이스에서도 셰브런, 끝이 뾰족한 막대, 각진 아이콘이 사물의 길이와 너비를 은근히 다르게 보이게 한다." } },
    "visual-search": { tag: {
      fr: "Certaines choses sautent aux yeux. D’autres se cherchent.", de: "Manches springt ins Auge. Anderes muss man suchen.", es: "Algunas cosas saltan a la vista. Otras hay que buscarlas.", ja: "すぐに目に飛び込むものもあれば、探さないと見つからないものもある。", zh: "有些东西一眼跳出，有些得慢慢找。",
      sv: "Vissa saker sticker ut. Andra får dig att leta.",
      ko: "어떤 것은 눈에 확 띄고, 어떤 것은 찾아 헤매게 한다" }, sub: {
      fr: "Trouver un élément à l’écran est rapide quand il se distingue de tout ce qui l’entoure par une seule caractéristique, comme la couleur ou la forme. Quand il partage des caractéristiques avec ses voisins, on examine les éléments un par un, et chaque élément de plus ajoute du temps.",
      de: "Etwas auf dem Bildschirm zu finden geht schnell, wenn es sich durch ein einziges Merkmal wie Farbe oder Form von allem ringsum unterscheidet. Teilt es Merkmale mit seinen Nachbarn, prüfen Menschen Element für Element, und jedes weitere Element kostet Zeit.",
      es: "Encontrar algo en una pantalla es rápido cuando se distingue de todo lo que lo rodea por un solo rasgo, como el color o la forma. Cuando comparte rasgos con sus vecinos, la gente revisa los elementos uno a uno, y cada elemento extra suma tiempo.",
      ja: "画面上で何かを見つけるのは、それが色や形など一つの特徴で周囲のすべてと違うときは速い。周囲と特徴を共有していると、人は一つずつ確かめるので、項目が一つ増えるたびに時間がかかる。",
      zh: "当某个目标在颜色或形状等某一个特征上与周围所有东西都不同时，在屏幕上找到它会很快。当它与周围元素共享特征时，人们就得逐个查看，每多一个元素就多花一些时间。",
      sv: "Att hitta något på en skärm går snabbt när det skiljer sig från allt runt omkring genom en enda egenskap, som färg eller form. När det delar egenskaper med sina grannar går människor igenom objekten ett i taget, och varje extra objekt tar mer tid.",
      ko: "색이나 모양처럼 단 하나의 특징이라도 주변과 확연히 다르면 화면에서 금세 찾을 수 있다. 이웃한 항목과 특징이 겹치면 하나씩 확인해야 하고, 항목이 늘어날 때마다 시간이 더 걸린다." } },
    "denomination-effect": { tag: {
      fr: "La petite monnaie se dépense plus facilement.", de: "Kleingeld gibt man leichter aus.", es: "El suelto se gasta más fácil.", ja: "小銭は使いやすい。", zh: "零钱更容易花出去。",
      sv: "Småpengar är lättare att göra av med.",
      ko: "잔돈은 쓰기 쉽다." }, sub: {
      fr: "On se sépare plus facilement de son argent en petites coupures qu’en une seule grosse, même à montant égal. La façon dont un prix, un solde ou des crédits sont fractionnés change la facilité avec laquelle on les dépense.",
      de: "Menschen trennen sich leichter von Geld in kleinen Einheiten als von einer großen, selbst wenn der Betrag gleich ist. Wie ein Preis, ein Guthaben oder Credits gestückelt sind, verändert, wie bereitwillig sie ausgegeben werden.",
      es: "La gente se desprende del dinero con más facilidad en unidades pequeñas que en una grande, aunque la cantidad sea la misma. Cómo se fracciona un precio, un saldo o unos créditos cambia lo fácil que resulta gastarlos.",
      ja: "同じ金額でも、人は一つの大きな単位より、小さな単位のほうがお金を手放しやすい。価格、残高、クレジットをどう分けて見せるかで、使われやすさが変わる。",
      zh: "即使金额相同，人们也更容易花掉小面额的钱，而不是一张大面额的钱。价格、余额或积分如何拆分呈现，会改变人们花钱的意愿。",
      sv: "Människor gör lättare av med pengar i små enheter än i en stor, även när beloppen är lika stora. Hur ett pris, ett saldo eller en kredit delas upp påverkar hur gärna människor spenderar det.",
      ko: "같은 금액이라도 큰 단위 하나보다 작은 단위 여럿일 때 돈을 더 쉽게 쓴다. 가격이나 잔액, 크레딧을 어떻게 쪼개느냐에 따라 얼마나 선뜻 쓰는지가 달라진다." } },
    "ambiguity-effect": { tag: {
      fr: "On préfère les chances connues aux inconnues.", de: "Menschen ziehen bekannte Chancen unbekannten vor.", es: "La gente prefiere probabilidades conocidas a las desconocidas.", ja: "人は未知の確率より既知の確率を選ぶ。", zh: "人们更喜欢已知的概率，而不是未知的。",
      sv: "Människor föredrar kända odds framför okända.",
      ko: "사람은 모르는 확률보다 아는 확률을 좋아한다." }, sub: {
      fr: "Face à un choix, on prend l’option dont on peut estimer l’issue plutôt qu’une option à laquelle il manque des informations, même quand l’inconnue est tout aussi bonne. Prix cachés, estimations vagues et résultats flous font fuir.",
      de: "Vor die Wahl gestellt, nehmen Menschen die Option, deren Ausgang sie einschätzen können, statt einer mit fehlenden Informationen, selbst wenn die unbekannte genauso gut ist. Versteckte Preise, vage Schätzungen und unklare Ergebnisse schrecken ab.",
      es: "Ante una elección, la gente se queda con la opción cuyo resultado puede estimar en lugar de una a la que le falta información, aunque la desconocida sea igual de buena. Los precios ocultos, las estimaciones vagas y los resultados poco claros ahuyentan.",
      ja: "選択を迫られると、人は情報の欠けた選択肢より、結果を見積もれる選択肢を選ぶ。未知の選択肢が同じくらい良くても変わらない。隠れた価格、あいまいな見込み、不明確な結果は人を遠ざける。",
      zh: "面对选择时，人们会选结果能够估计的选项，而不是信息缺失的选项，即使未知的选项同样好。隐藏的价格、含糊的预估和不明确的结果都会把人推开。",
      sv: "När människor får välja tar de alternativet vars utfall de kan uppskatta framför ett där information saknas, även när det okända alternativet är lika bra. Dolda priser, vaga uppskattningar och oklara resultat stöter bort människor.",
      ko: "선택할 때 사람은 정보가 빠진 쪽보다 결과를 가늠할 수 있는 쪽을 고른다. 알 수 없는 쪽이 똑같이 좋더라도 그렇다. 숨겨진 가격, 모호한 예상치, 불분명한 결과는 사람을 밀어낸다." } },
    "banner-blindness": { tag: {
      fr: "Ce qui ressemble à une pub est ignoré.", de: "Was wie Werbung aussieht, wird ignoriert.", es: "Si parece un anuncio, se ignora.", ja: "広告に見えるものは、無視される。", zh: "看起来像广告的，都会被忽略。",
      sv: "Ser det ut som en annons blir det ignorerat.",
      ko: "광고처럼 보이면 무시당한다." }, sub: {
      fr: "On a appris à sauter tout ce qui ressemble à une publicité, se trouve à côté d’une publicité ou apparaît là où vont d’habitude les publicités. Un contenu important présenté comme une bannière disparaît avec les pubs.",
      de: "Menschen haben gelernt, alles zu überspringen, was wie Werbung aussieht, neben Werbung steht oder dort erscheint, wo üblicherweise Werbung ist. Wichtige Inhalte im Bannerstil verschwinden zusammen mit den Anzeigen.",
      es: "La gente ha aprendido a saltarse todo lo que parece publicidad, está junto a anuncios o aparece donde suelen ir los anuncios. El contenido importante con aspecto de banner desaparece junto con la publicidad.",
      ja: "人は、広告のように見えるもの、広告の隣にあるもの、いつも広告がある場所に現れるものを読み飛ばすことを学んでいる。バナー風に見せた重要なコンテンツは、広告と一緒に消えてしまう。",
      zh: "人们已经学会跳过任何看起来像广告、紧挨着广告，或出现在广告常见位置的内容。做成横幅样式的重要内容，会和广告一起消失。",
      sv: "Människor har lärt sig att hoppa över allt som ser ut som en annons, ligger bredvid annonser eller dyker upp där annonser brukar finnas. Viktigt innehåll som är utformat som en banner försvinner tillsammans med annonserna.",
      ko: "사람들은 광고처럼 생겼거나, 광고 옆에 있거나, 광고가 흔히 놓이는 자리에 있는 것을 건너뛰는 법을 익혔다. 배너처럼 꾸민 중요한 콘텐츠는 광고와 함께 시야에서 사라진다." } },
    "picture-superiority-effect": { tag: {
      fr: "Une image se retient mieux qu’un mot.", de: "Ein Bild bleibt besser im Gedächtnis als ein Wort.", es: "Una imagen se recuerda mejor que una palabra.", ja: "絵は言葉より記憶に残る。", zh: "图片比文字更容易被记住。",
      sv: "En bild minns bättre än ett ord.",
      ko: "그림은 단어보다 오래 기억된다" }, sub: {
      fr: "On se souvient des images et on les reconnaît plus sûrement que les mêmes idées écrites en texte. Des images concrètes et distinctes font retenir fonctionnalités, étapes et consignes, à condition qu’elles portent le sens.",
      de: "Menschen erinnern und erkennen Bilder zuverlässiger als dieselben Ideen als Text. Konkrete, unterscheidbare Bilder lassen Funktionen, Schritte und Anleitungen haften, sofern die Bilder die Bedeutung tragen.",
      es: "La gente recuerda y reconoce las imágenes con más fiabilidad que las mismas ideas escritas. Las imágenes concretas y distintas hacen que funciones, pasos e instrucciones se queden, siempre que transmitan el significado.",
      ja: "人は、同じ内容を文章で読むより、画像のほうが確実に思い出し、見分けられる。具体的で区別しやすい画像は、機能、手順、説明を記憶に残す。ただし、画像が意味を伝えていることが条件だ。",
      zh: "比起以文字写出的同样内容，人们能更可靠地回忆和认出图片。具体、易区分的图片能让功能、步骤和说明被记住，前提是图片承载了意义。",
      sv: "Människor minns och känner igen bilder mer tillförlitligt än samma idéer i text. Konkreta, distinkta bilder får funktioner, steg och instruktioner att fastna – så länge bilderna bär betydelsen.",
      ko: "사람은 같은 내용을 글로 볼 때보다 그림으로 볼 때 더 확실하게 떠올리고 알아본다. 구체적이고 서로 뚜렷이 다른 그림은 기능, 단계, 안내를 머릿속에 남긴다. 단, 그림이 의미를 담고 있어야 한다." } },
    "processing-fluency": { tag: {
      fr: "Ce qui est facile à traiter semble vrai.", de: "Was leicht zu verarbeiten ist, wirkt wahr.", es: "Lo que es fácil de procesar parece verdad.", ja: "処理しやすいものは、正しく感じられる。", zh: "容易加工的信息，感觉更真实。",
      sv: "Det som är lätt att bearbeta känns sant.",
      ko: "처리하기 쉬운 것은 사실처럼 느껴진다." }, sub: {
      fr: "La facilité avec laquelle on lit, voit ou se rappelle quelque chose colore la façon dont on le juge. Un contenu facile à traiter paraît plus vrai, plus familier et plus sympathique, qu’il le mérite ou non.",
      de: "Wie leicht sich etwas lesen, sehen oder erinnern lässt, färbt das Urteil darüber. Leicht verarbeitbare Inhalte wirken wahrer, vertrauter und sympathischer, ob sie es verdienen oder nicht.",
      es: "La facilidad con que se lee, se ve o se recuerda algo tiñe cómo se juzga. El contenido fácil de procesar parece más cierto, más familiar y más agradable, lo merezca o no.",
      ja: "何かを読む、見る、思い出すときの楽さが、その判断を左右する。処理しやすいコンテンツは、それにふさわしいかどうかに関係なく、より正しく、なじみ深く、好ましく感じられる。",
      zh: "阅读、观看或回忆某样东西的难易程度，会影响人们对它的判断。容易加工的内容会显得更真实、更熟悉、更讨人喜欢，无论它是否配得上。",
      sv: "Hur lätt något är att läsa, se eller minnas färgar hur människor bedömer det. Innehåll som är lätt att bearbeta känns mer sant, mer bekant och mer tilltalande, oavsett om det förtjänar det eller inte.",
      ko: "무언가를 쉽게 읽고, 보고, 떠올릴 수 있는지는 그것에 대한 판단까지 물들인다. 처리하기 쉬운 콘텐츠는 실제로 그럴 만하든 아니든 더 사실 같고, 더 익숙하고, 더 호감 가게 느껴진다." } },
    "chartjunk": { tag: {
      fr: "L’encre qui ne montre pas de données encombre.", de: "Tinte, die keine Daten zeigt, steht im Weg.", es: "La tinta que no muestra datos estorba.", ja: "データを示さないインクは邪魔になる。", zh: "不展示数据的墨水只会碍事。",
      sv: "Bläck som inte visar data står i vägen.",
      ko: "데이터를 보여주지 않는 잉크는 방해가 된다." }, sub: {
      fr: "Quadrillages épais, axes ornés, fonds texturés, 3D gratuite et images décoratives ajoutent de l’encre sans ajouter d’information. Une partie gaspille l’attention ; une autre déforme les données elles-mêmes.",
      de: "Dicke Gitternetzlinien, verzierte Achsen, gemusterte Hintergründe, unnötiges 3D und dekorative Bilder fügen Tinte hinzu, aber keine Information. Manches verschwendet Aufmerksamkeit, manches verzerrt die Daten selbst.",
      es: "Las cuadrículas gruesas, los ejes ornamentados, los fondos con textura, el 3D gratuito y las imágenes decorativas añaden tinta sin añadir información. Parte de ella malgasta atención; otra parte distorsiona los propios datos.",
      ja: "太いグリッド線、装飾された軸、模様のある背景、不要な3D、飾りの絵は、情報を増やさずにインクだけを増やす。注意を無駄にするものもあれば、データそのものをゆがめるものもある。",
      zh: "粗重的网格线、花哨的坐标轴、带纹理的背景、多余的 3D 效果和装饰性图片，增加了墨水却没有增加信息。有些只是浪费注意力，有些则会扭曲数据本身。",
      sv: "Kraftiga stödlinjer, utsmyckade axlar, texturerade bakgrunder, onödig 3D och dekorativa bilder lägger till bläck utan att tillföra information. En del av det slösar uppmärksamhet; en del förvränger själva datan.",
      ko: "굵은 격자선, 장식된 축, 질감 있는 배경, 쓸데없는 3D, 꾸밈용 그림은 정보 없이 잉크만 늘린다. 일부는 주의를 낭비하게 하고, 일부는 데이터 자체를 왜곡한다." } },
    "explainability": { tag: {
      fr: "Montrez pourquoi, pas seulement quoi.", de: "Zeigen Sie warum, nicht nur was.", es: "Muestra por qué, no solo qué.", ja: "何をしたかだけでなく、なぜかを示す。", zh: "不只展示结果，更要说明原因。",
      sv: "Visa varför, inte bara vad.",
      ko: "무엇만이 아니라 왜를 보여 주기" }, sub: {
      fr: "L’IA explicable montre aux gens pourquoi un système a produit un résultat, pour qu’ils puissent le juger, le contester et décider jusqu’où s’y fier. Le but n’est pas plus de confiance, mais la juste dose.",
      de: "Erklärbare KI zeigt Menschen, warum ein System ein Ergebnis geliefert hat, damit sie es beurteilen, anfechten und entscheiden können, wie weit sie sich darauf verlassen. Ziel ist nicht mehr Vertrauen, sondern das richtige Maß.",
      es: "La IA explicable muestra a las personas por qué un sistema produjo un resultado, para que puedan juzgarlo, cuestionarlo y decidir hasta qué punto confiar en él. El objetivo no es más confianza, sino la justa.",
      ja: "説明可能なAIは、システムがなぜその結果を出したのかを人に示し、判断し、異議を唱え、どこまで頼るかを決められるようにする。目指すのは信頼を増やすことではなく、適切な量の信頼だ。",
      zh: "可解释的 AI 让人们看到系统为什么得出某个结果，从而能够判断它、质疑它，并决定在多大程度上依赖它。目标不是更多的信任，而是恰当的信任。",
      sv: "Förklarbar AI ger människor insyn i varför ett system gav ett visst resultat, så att de kan bedöma det, ifrågasätta det och avgöra hur mycket de ska lita på det. Målet är inte mer förtroende, utan lagom mycket.",
      ko: "설명 가능한 AI는 시스템이 왜 그런 결과를 냈는지 들여다보게 해 준다. 그래야 사람이 결과를 판단하고, 이의를 제기하고, 어디까지 의지할지 정할 수 있다. 목표는 더 많은 신뢰가 아니라 알맞은 신뢰다." } },
    "decision-fatigue": { tag: {
      fr: "Chaque choix dégrade le suivant.", de: "Jede Wahl verschlechtert die nächste.", es: "Cada elección empeora la siguiente.", ja: "選ぶたびに、次の選択が悪くなる。", zh: "每做一个选择，下一个就更糟。",
      sv: "Varje val gör nästa sämre.",
      ko: "선택을 거듭할수록 다음 선택은 나빠진다" }, sub: {
      fr: "Après une longue série de décisions, on choisit moins soigneusement : on prend l’option par défaut, on remet à plus tard ou on saisit ce qui est le plus simple. Organisez la séquence pour que les décisions importantes arrivent pendant que l’attention est encore fraîche.",
      de: "Nach einer langen Reihe von Entscheidungen wählen Menschen weniger sorgfältig: Sie nehmen die Voreinstellung, schieben auf oder greifen zum Einfachsten. Gestalten Sie die Abfolge so, dass die wichtigen Entscheidungen kommen, solange die Aufmerksamkeit noch frisch ist.",
      es: "Tras una larga serie de decisiones, la gente elige con menos cuidado: acepta lo predeterminado, lo deja para luego o toma lo más fácil. Diseña la secuencia para que las decisiones importantes lleguen mientras la atención sigue fresca.",
      ja: "長く決断を続けると、人は選び方が雑になる。初期設定を受け入れ、先送りし、いちばん楽なものを選ぶ。重要な決断が、注意力がまだ新鮮なうちに来るように順序を設計しよう。",
      zh: "连续做了很多决定之后，人们会选得越来越草率：接受默认选项、往后拖，或者挑最省事的。把顺序设计好，让重要的决定出现在注意力还充沛的时候。",
      sv: "Efter en lång rad beslut väljer människor mindre noggrant: de tar standardvalet, skjuter upp saker eller tar det som är enklast. Lägg upp ordningen så att de beslut som spelar roll kommer medan uppmärksamheten fortfarande är pigg.",
      ko: "결정을 오래 이어 가다 보면 선택이 점점 허술해진다. 기본값을 그대로 받아들이거나, 미루거나, 가장 쉬운 것을 집어 든다. 중요한 결정이 아직 주의가 또렷할 때 오도록 순서를 설계해야 한다." } },
    "principle-of-least-privilege": { tag: {
      fr: "N’accordez que ce que la tâche exige.", de: "Nur gewähren, was die Aufgabe braucht.", es: "Concede solo lo que la tarea necesita.", ja: "作業に必要なものだけを与える。", zh: "只授予任务所需的权限。",
      sv: "Ge bara det uppgiften kräver.",
      ko: "작업에 필요한 만큼만 허용한다." }, sub: {
      fr: "Chaque personne, programme et agent d’IA ne devrait obtenir que l’accès dont sa tâche a besoin, et seulement le temps nécessaire. Moins d’accès, c’est moins de dégâts quand quelque chose tourne mal, et moins de choix inquiétants pour ceux à qui on le demande.",
      de: "Jede Person, jedes Programm und jeder KI-Agent sollte nur den Zugriff erhalten, den die Aufgabe erfordert, und nur so lange wie nötig. Weniger Zugriff bedeutet weniger Schaden, wenn etwas schiefgeht, und weniger beängstigende Entscheidungen für die Menschen, die ihn gewähren sollen.",
      es: "Cada persona, programa y agente de IA debería obtener solo el acceso que su tarea requiere, y solo durante el tiempo necesario. Menos acceso significa menos daño cuando algo falla, y menos decisiones inquietantes para quienes deben concederlo.",
      ja: "人もプログラムもAIエージェントも、その仕事に必要なアクセスだけを、必要な間だけ持つべきだ。アクセスが少なければ、問題が起きたときの被害は小さくなり、許可を求められる人が直面する不安な選択も減る。",
      zh: "每个人、每个程序和每个 AI 代理，都只应获得完成工作所需的访问权限，而且只在需要的时间内持有。访问越少，出问题时的影响范围就越小，被要求授权的人面对的令人不安的选择也越少。",
      sv: "Varje person, program och AI-agent ska bara få den åtkomst uppgiften kräver, och bara så länge den behövs. Mindre åtkomst betyder mindre skada när något går fel, och färre skrämmande val för dem som ombeds bevilja den.",
      ko: "사람이든 프로그램이든 AI 에이전트든, 맡은 일에 필요한 접근 권한만 필요한 동안만 가져야 한다. 권한이 적으면 문제가 생겨도 피해 범위가 작고, 권한을 허용할 사람이 겁나는 선택 앞에 설 일도 줄어든다." } },
    "cognitive-models-of-information-retrieval": { tag: {
      fr: "La recherche est un chemin, pas une seule requête.", de: "Suche ist ein Weg, keine einzelne Anfrage.", es: "Buscar es un camino, no una sola consulta.", ja: "検索は一度のクエリではなく、道のりだ。", zh: "搜索是一条路径，而不是一次查询。",
      sv: "Sökning är en väg, inte en enda fråga.",
      ko: "검색은 하나의 길이지, 단 한 번의 검색어가 아니다." }, sub: {
      fr: "Les gens tapent rarement une requête parfaite pour obtenir une réponse parfaite. Ils partent d’un besoin flou, apprennent de ce qu’ils trouvent, changent de mots et rassemblent des éléments en chemin. La conception de la recherche fonctionne quand elle accompagne ce chemin.",
      de: "Menschen tippen selten eine perfekte Anfrage und erhalten eine perfekte Antwort. Sie beginnen mit einem vagen Bedürfnis, lernen aus dem Gefundenen, ändern ihre Begriffe und sammeln unterwegs Teile ein. Suchgestaltung funktioniert, wenn sie diesen Weg unterstützt.",
      es: "La gente rara vez escribe una consulta perfecta y obtiene una respuesta perfecta. Empieza con una necesidad vaga, aprende de lo que encuentra, cambia sus palabras y reúne piezas por el camino. El diseño de búsqueda funciona cuando acompaña ese camino.",
      ja: "人が完璧なクエリを一度入力して、完璧な答えを得ることはまれだ。漠然としたニーズから始まり、見つけたものから学び、言葉を変え、途中で断片を集めていく。検索のデザインは、その道のりを支えるときにうまく機能する。",
      zh: "人们很少输入一个完美的查询就得到一个完美的答案。他们从模糊的需求出发，从找到的内容中学习，调整用词，并在途中收集零散的信息。搜索设计只有支持这条路径，才能真正奏效。",
      sv: "Människor skriver sällan en perfekt sökfråga och får ett perfekt svar. De börjar med ett vagt behov, lär sig av det de hittar, byter ord och samlar ihop bitar på vägen. Sökdesign fungerar när den stöder den vägen.",
      ko: "완벽한 검색어 하나로 완벽한 답 하나를 얻는 일은 드물다. 사람들은 막연한 필요에서 출발해 찾은 것에서 배우고, 검색어를 바꾸고, 가는 길에 조각을 모은다. 검색 디자인은 이 여정을 뒷받침할 때 제 역할을 한다." } },
    "goal-gradient-effect": { tag: {
      fr: "Plus l’arrivée est proche, plus on fait d’efforts.", de: "Je näher das Ziel, desto größer der Einsatz.", es: "Cuanto más cerca está la meta, más se esfuerza la gente.", ja: "ゴールが近いほど、人は頑張る。", zh: "离终点越近，人们越努力。", sv: "Ju närmare målet, desto större ansträngning.", ko: "끝이 가까울수록 더 애쓴다." }, sub: {
      fr: "L’effet de gradient d’objectif est l’augmentation de l’effort à mesure qu’on approche d’un objectif. Une progression visible rapproche l’arrivée et aide les gens à terminer la tâche.",
      de: "Der Zielgradienteneffekt beschreibt, dass der Einsatz steigt, je näher Menschen einem Ziel kommen. Sichtbarer Fortschritt rückt das Ziel näher und hilft Menschen, die Aufgabe abzuschließen.",
      es: "El efecto del gradiente de meta es el aumento del esfuerzo a medida que la gente se acerca a un objetivo. El progreso que la gente puede ver acerca la meta y la ayuda a completar la tarea.",
      ja: "目標勾配効果とは、目標に近づくにつれて人の努力が増すことだ。進捗が目に見えると、ゴールが近づき、人は作業を終えやすくなる。",
      zh: "目标梯度效应是指人们越接近目标，付出的努力就越多。看得见的进度会拉近终点，帮助人们完成任务。",
      sv: "Målgradienteffekten är den ökade ansträngningen när människor kommer närmare ett mål. Framsteg som människor kan se för slutet närmare och hjälper dem att slutföra uppgiften.",
      ko: "목표 기울기 효과란 목표에 가까워질수록 더 많이 노력하는 현상이다. 진행 상황이 눈에 보이면 끝이 더 가까워지고 과제를 마치기도 쉬워진다." } },
    "self-determination-theory": { tag: {
      fr: "La motivation dure quand elle vient de l’intérieur.", de: "Motivation hält an, wenn sie von innen kommt.", es: "La motivación dura cuando viene de dentro.", ja: "意欲は内側から生まれるとき、長続きする。", zh: "发自内心的动机会持久。", sv: "Motivation varar när den kommer inifrån.", ko: "동기는 안에서 나올 때 오래간다." }, sub: {
      fr: "Selon la théorie de l’autodétermination, les gens ont besoin d’autonomie, de compétence et d’appartenance sociale. Les produits qui soutiennent ces trois besoins entretiennent la motivation sans pression.",
      de: "Die Selbstbestimmungstheorie besagt, dass Menschen Autonomie, Kompetenz und soziale Eingebundenheit brauchen. Produkte, die diese drei Bedürfnisse unterstützen, halten Menschen ohne Druck motiviert.",
      es: "La teoría de la autodeterminación dice que las personas necesitan autonomía, competencia y vinculación. Los productos que apoyan estas tres necesidades mantienen motivada a la gente sin presión.",
      ja: "自己決定理論は、人には自律性、有能感、関係性が必要だとする。この3つの欲求を支える製品は、圧力をかけずに人の意欲を保つ。",
      zh: "自我决定理论认为，人们需要自主、胜任和归属。支持这三种需要的产品，不用施加压力就能让人们保持动机。",
      sv: "Självbestämmandeteorin säger att människor behöver autonomi, kompetens och samhörighet. Produkter som stöder de tre behoven håller människor motiverade utan press.",
      ko: "자기결정성 이론에 따르면 사람에게는 자율성, 유능감, 관계성이 필요하다. 이 세 가지 욕구를 뒷받침하는 제품은 압박 없이도 동기를 유지하게 한다." } },
    "flow": { tag: {
      fr: "La concentration totale, quand défi et compétence s’accordent.", de: "Voller Fokus, wenn Herausforderung und Können zusammenpassen.", es: "Concentración total, cuando el reto encaja con la habilidad.", ja: "挑戦が技能に見合うとき、完全に集中できる。", zh: "全神贯注，当挑战与能力相匹配。", sv: "Fullt fokus, när utmaningen matchar förmågan.", ko: "도전과 실력이 맞을 때 온전히 집중한다." }, sub: {
      fr: "Le flow est un état de concentration profonde dans lequel on perd la notion du temps. Il est le plus probable quand une tâche est assez difficile pour être intéressante et assez claire pour être suivie.",
      de: "Flow ist ein Zustand tiefer Konzentration, in dem Menschen das Zeitgefühl verlieren. Er ist am wahrscheinlichsten, wenn eine Aufgabe schwer genug ist, um interessant zu sein, und klar genug, um ihr zu folgen.",
      es: "El flow es un estado de concentración profunda en el que la gente pierde la noción del tiempo. Es más probable cuando una tarea es lo bastante difícil para interesar y lo bastante clara para seguirla.",
      ja: "フローとは、時間がたつのを忘れるほど深く集中した状態だ。タスクが興味を引くだけの難しさと、迷わず進められる明確さを備えているときに、最も起こりやすい。",
      zh: "心流是一种高度专注的状态，人们会在其中忘记时间。当任务的难度足以引起兴趣，又清晰得足以让人跟上时，心流最可能出现。",
      sv: "Flow är ett tillstånd av djupt fokus där människor tappar tidsuppfattningen. Det är mest sannolikt när en uppgift är svår nog att vara intressant och tydlig nog att följa.",
      ko: "몰입은 시간 가는 줄 모를 만큼 깊이 집중한 상태다. 과제가 흥미로울 만큼 어렵고 따라가기 쉬울 만큼 분명할 때 일어날 가능성이 가장 높다." } },
    "spacing-effect": { tag: {
      fr: "Un peu, souvent, vaut mieux que beaucoup d’un coup.", de: "Oft ein wenig schlägt viel auf einmal.", es: "Un poco a menudo supera a mucho de una vez.", ja: "少しずつ何度も学ぶほうが、一度に詰め込むより効く。", zh: "少量多次，胜过一次学很多。", sv: "Lite och ofta slår mycket på en gång.", ko: "조금씩 자주가 한꺼번에 많이보다 낫다." }, sub: {
      fr: "L’effet d’espacement signifie qu’on retient mieux quand on apprend en plusieurs séances séparées dans le temps. Il s’applique aux leçons, à l’onboarding et aux fonctionnalités que les gens utilisent rarement.",
      de: "Der Spacing-Effekt bedeutet, dass Menschen mehr behalten, wenn sie in mehreren Einheiten mit zeitlichem Abstand lernen. Er gilt für Lektionen, Onboarding und Funktionen, die Menschen selten nutzen.",
      es: "El efecto de espaciamiento significa que la gente recuerda más cuando aprende en varias sesiones separadas en el tiempo. Se aplica a las lecciones, al onboarding y a las funciones que la gente usa pocas veces.",
      ja: "間隔効果とは、間を空けて何回かに分けて学ぶと、人はより多くを覚えているというものだ。レッスン、オンボーディング、めったに使わない機能に当てはまる。",
      zh: "间隔效应是指人们分几次学习、每次之间留出时间时，会记住更多内容。它适用于课程、新手引导和人们很少使用的功能。",
      sv: "Spacingeffekten innebär att människor minns mer när de lär sig i flera pass med tid emellan. Den gäller lektioner, onboarding och funktioner som människor sällan använder.",
      ko: "간격 효과란 시간 간격을 두고 여러 번에 나누어 배우면 더 많이 기억하는 현상이다. 수업과 온보딩, 드물게 쓰는 기능에 적용된다." } },
    "stimulus-response-compatibility": { tag: {
      fr: "Placez la commande là où se produit l’effet.", de: "Das Bedienelement gehört dorthin, wo die Wirkung ist.", es: "Pon el control donde está el efecto.", ja: "コントロールは効果が現れる場所に置く。", zh: "把控件放在效果发生的地方。", sv: "Placera reglaget där effekten är.", ko: "조작부는 효과가 나타나는 곳에 둔다." }, sub: {
      fr: "La compatibilité stimulus-réponse décrit à quel point une commande correspond à ce que les gens voient et à ce qu’elle modifie. Une bonne correspondance rend les gens plus rapides et les erreurs plus rares.",
      de: "Reiz-Reaktions-Kompatibilität beschreibt, wie gut ein Bedienelement zu dem passt, was Menschen sehen, und zu dem, was es ändert. Passt es gut, werden Menschen schneller und Fehler seltener.",
      es: "La compatibilidad estímulo-respuesta describe hasta qué punto un control se corresponde con lo que la gente ve y con lo que cambia. Una buena correspondencia hace que la gente sea más rápida y que los errores sean menos frecuentes.",
      ja: "刺激反応適合性とは、コントロールが、人の見ているものやそれが変えるものとどれだけ合っているかを表す。よく合っていれば、人は速くなり、ミスは少なくなる。",
      zh: "刺激-反应相容性描述一个控件与人们看到的内容、与它所改变的内容有多匹配。匹配得好，人们会更快，错误也更少。",
      sv: "Stimulus-respons-kompatibilitet beskriver hur väl ett reglage matchar det människor ser och det reglaget ändrar. En bra matchning gör människor snabbare och misstagen färre.",
      ko: "자극-반응 양립성은 조작부가 눈에 보이는 것, 그리고 조작부가 바꾸는 것과 얼마나 잘 맞는지를 나타낸다. 잘 맞으면 더 빨라지고 실수가 줄어든다." } },
    "trust-calibration": { tag: {
      fr: "S’y fier exactement autant qu’il le mérite.", de: "Vertrauen Sie ihm genau so viel, wie es verdient.", es: "Confiar exactamente lo que se merece.", ja: "信頼はそれに見合うぶんだけ。", zh: "信任它，恰如它应得的程度。",
      sv: "Lita på den precis så mycket som den förtjänar.",
      ko: "믿을 만한 만큼만 믿는다." }, sub: {
      fr: "On se repose bien sur l’automatisation quand sa confiance correspond à ses capacités réelles. Trop de confiance, et on rate ses erreurs ; trop peu, et on se prive de son aide.",
      de: "Menschen verlassen sich gut auf Automatisierung, wenn ihr Vertrauen deren tatsächlichen Fähigkeiten entspricht. Vertrauen sie zu sehr, übersehen sie ihre Fehler; vertrauen sie zu wenig, verschenken sie ihre Hilfe.",
      es: "La gente se apoya bien en la automatización cuando su confianza coincide con las capacidades reales del sistema. Si confía demasiado, pasa por alto sus errores; si confía demasiado poco, desaprovecha su ayuda.",
      ja: "人が自動化をうまく頼れるのは、信頼がその実際の能力に見合っているときだ。信頼しすぎれば誤りを見逃し、信頼しなさすぎれば助けを捨ててしまう。",
      zh: "当人们的信任与自动化的真实能力相符时，才能用好自动化。信任过度，就会漏掉它的错误；信任不足，就会白白放弃它的帮助。",
      sv: "Människor använder automation väl när deras förtroende matchar dess verkliga förmåga. Litar de för mycket missar de dess misstag. Litar de för lite kastar de bort dess hjälp.",
      ko: "신뢰가 실제 능력과 맞을 때 사람은 자동화에 제대로 의지한다. 너무 믿으면 실수를 놓치고, 너무 못 믿으면 도움을 버린다." } },
    "algorithm-aversion": { tag: {
      fr: "Une erreur, et la machine est écartée.", de: "Ein Fehler, und die Maschine ist raus.", es: "Un error, y la máquina queda descartada.", ja: "一度の誤りで、機械は見限られる。", zh: "错一次，机器就出局。",
      sv: "Ett enda fel, och maskinen åker ut.",
      ko: "한 번 틀리면 기계는 퇴장이다." }, sub: {
      fr: "On perd confiance dans un algorithme plus vite que dans une personne qui commet la même erreur, et on choisit souvent un jugement humain moins bon. Donner un peu de contrôle fait revenir les gens.",
      de: "Menschen verlieren das Vertrauen in einen Algorithmus schneller als in einen Menschen, der denselben Fehler macht, und wählen oft das schlechtere menschliche Urteil. Etwas Kontrolle holt sie zurück.",
      es: "La gente pierde la confianza en un algoritmo más rápido que en una persona que comete el mismo error, y a menudo prefiere un juicio humano peor. Darle algo de control la hace volver.",
      ja: "人は、同じ誤りをする人間よりもアルゴリズムに対して早く信頼を失い、より劣る人間の判断を選ぶことが多い。少しのコントロールを与えれば、人は戻ってくる。",
      zh: "面对同样的错误，人们对算法失去信心的速度比对人更快，还常常转而选择更差的人类判断。给他们一些控制权，就能把他们拉回来。",
      sv: "Människor tappar förtroendet för en algoritm snabbare än för en person som gör samma misstag, och väljer ofta sämre mänskligt omdöme i stället. Att ge dem lite kontroll får dem att komma tillbaka.",
      ko: "사람들은 똑같은 실수를 해도 사람보다 알고리즘에 대한 신뢰를 더 빨리 거두고, 더 부정확한 사람의 판단을 택하곤 한다. 어느 정도 통제권을 주면 다시 돌아온다." } },
    "psychological-reactance": { tag: {
      fr: "Poussez trop fort, et les gens résistent.", de: "Wer zu sehr drängt, stößt auf Gegenwehr.", es: "Presiona demasiado y la gente se resiste.", ja: "押しすぎれば、人は押し返す。", zh: "逼得太紧，人们就会反抗。",
      sv: "Pressa för hårt, så pressar folk tillbaka.",
      ko: "너무 세게 밀면 사람은 되밀어 낸다" }, sub: {
      fr: "Quand on sent sa liberté de choisir menacée, on résiste, souvent en faisant le contraire de ce qu’on nous demande. Les invites insistantes, les relances et les choix forcés se retournent contre leurs auteurs.",
      de: "Wenn Menschen ihre Entscheidungsfreiheit bedroht sehen, wehren sie sich, oft indem sie das Gegenteil dessen tun, was man ihnen sagt. Aufdringliche Aufforderungen, ständiges Nachhaken und erzwungene Entscheidungen gehen nach hinten los.",
      es: "Cuando la gente siente amenazada su libertad de elegir, se resiste, a menudo haciendo lo contrario de lo que se le dijo. Los avisos contundentes, la insistencia y las elecciones forzadas son contraproducentes.",
      ja: "選ぶ自由が脅かされていると感じると、人は抵抗し、しばしば言われたことと反対のことをする。強引なプロンプト、しつこい催促、強制的な選択は裏目に出る。",
      zh: "当人们感到自己的选择自由受到威胁时，就会抗拒，常常反其道而行之。强硬的提示、反复的催促和强迫的选择都会适得其反。",
      sv: "När folk känner att deras valfrihet hotas gör de motstånd, ofta genom att göra precis tvärtom. Påträngande uppmaningar, tjat och tvingande val slår tillbaka.",
      ko: "선택의 자유가 위협받는다고 느끼면 사람은 저항하고, 흔히 하라는 것과 정반대로 행동한다. 강압적인 안내, 끈질긴 재촉, 강요된 선택은 역효과를 낸다." } },
    "scarcity-effect": { tag: {
      fr: "Moins il y en a, plus on en veut.", de: "Je weniger es gibt, desto mehr wollen es die Menschen.", es: "Cuanto menos hay, más se desea.", ja: "少ないほど、欲しくなる。", zh: "越少，人们越想要。",
      sv: "Mindre av något får människor att vilja ha det mer.",
      ko: "적을수록 더 갖고 싶어진다." }, sub: {
      fr: "On accorde plus de valeur à ce qui semble rare, limité ou sur le point de manquer. Une rareté honnête aide à agir à temps ; une rareté inventée est l’un des dark patterns les plus courants.",
      de: "Menschen schätzen Dinge höher, wenn sie selten, begrenzt oder bald vergriffen wirken. Ehrliche Knappheit hilft Menschen, rechtzeitig zu handeln; erfundene Knappheit ist eines der häufigsten Dark Patterns.",
      es: "La gente valora más las cosas cuando parecen raras, limitadas o a punto de agotarse. La escasez honesta ayuda a actuar a tiempo; la escasez inventada es uno de los patrones oscuros más comunes.",
      ja: "人は、珍しい、限られている、あるいはもうすぐなくなりそうに見えるものに、より高い価値を感じる。正直な希少性は人が間に合うよう行動する助けになるが、でっち上げの希少性は最もよく見られるダークパターンの一つだ。",
      zh: "东西看起来越稀有、越有限、越快要没有，人们就越看重它。诚实的稀缺能帮人们及时行动；捏造的稀缺则是最常见的暗黑模式之一。",
      sv: "Människor värderar saker högre när de verkar sällsynta, begränsade eller på väg att ta slut. Ärlig knapphet hjälper människor att agera i tid – påhittad knapphet är ett av de vanligaste mörka mönstren.",
      ko: "사람들은 드물거나, 한정되었거나, 곧 없어질 것 같은 것을 더 가치 있게 여긴다. 정직한 희소성은 제때 행동하도록 돕지만, 지어낸 희소성은 가장 흔한 다크 패턴 가운데 하나다." } },
    "hyperbolic-discounting": { tag: {
      fr: "Une récompense aujourd’hui l’emporte sur une plus grosse à venir.", de: "Eine Belohnung heute wiegt mehr als eine größere später.", es: "Una recompensa hoy pesa más que una mayor después.", ja: "今日の報酬は、後のより大きな報酬に勝る。", zh: "今天的奖励，胜过以后更大的奖励。",
      sv: "En belöning i dag väger tyngre än en större senare.",
      ko: "오늘의 보상이 나중의 더 큰 보상을 이긴다." }, sub: {
      fr: "Plus une récompense est lointaine, plus sa valeur chute fortement : on choisit donc de petites récompenses immédiates plutôt que de plus grandes plus tard, avant de le regretter. Rapprochez les bénéfices et laissez les gens s’engager à l’avance.",
      de: "Menschen bewerten Belohnungen umso geringer, je weiter sie entfernt sind, und wählen daher kleine sofortige Belohnungen statt größerer späterer, um es dann zu bereuen. Rücken Sie Vorteile näher, und lassen Sie Menschen sich im Voraus festlegen.",
      es: "La gente valora mucho menos las recompensas cuanto más lejanas están, así que elige pequeñas recompensas inmediatas en lugar de otras mayores más tarde, y luego se arrepiente. Acerca los beneficios y deja que la gente se comprometa de antemano.",
      ja: "人は報酬が遠くにあるほど、その価値を急激に低く見積もる。そのため、後の大きな報酬より目先の小さな報酬を選び、後で後悔する。利益を近づけ、前もってコミットできるようにしよう。",
      zh: "奖励离得越远，人们对它的估值就下降得越厉害，所以人们会选择眼前的小奖励，而不是以后更大的奖励，然后又后悔。把好处拉近，并让人们提前做出承诺。",
      sv: "Människor värderar belöningar brant lägre ju längre bort de ligger, så de väljer små omedelbara belöningar framför större senare – och ångrar sig sedan. För fördelarna närmare och låt människor binda sig i förväg.",
      ko: "사람들은 보상이 멀어질수록 그 가치를 가파르게 낮춰 본다. 그래서 나중의 큰 보상보다 당장의 작은 보상을 고르고, 이내 후회한다. 혜택을 가까이 끌어오고, 미리 약속해 둘 수 있게 한다." } },
    "mere-exposure-effect": { tag: {
      fr: "Déjà vu, davantage aimé.", de: "Schon gesehen, lieber gemocht.", es: "Visto antes, gusta más.", ja: "見たことがあるほど、好きになる。", zh: "见过的，更喜欢。",
      sv: "Sett förut, omtyckt mer.",
      ko: "본 적이 있으면 더 좋아진다." }, sub: {
      fr: "On finit par aimer les choses simplement parce qu’on les a déjà vues, même sans s’en rendre compte. La familiarité crée la préférence : c’est pourquoi la cohérence paie et les refontes rencontrent de la résistance.",
      de: "Menschen mögen Dinge allein deshalb, weil sie sie schon einmal gesehen haben, selbst ohne es zu bemerken. Vertrautheit erzeugt Vorliebe, deshalb zahlt sich Konsistenz aus, und Redesigns stoßen auf Widerstand.",
      es: "A la gente le gustan las cosas simplemente porque ya las ha visto, incluso sin darse cuenta. La familiaridad genera preferencia, y por eso la coherencia compensa y los rediseños encuentran resistencia.",
      ja: "人は、以前に見たことがあるというだけで、それを好きになる。気づいていなくてもだ。なじみは好みを生む。だからこそ一貫性は報われ、リデザインは抵抗にあう。",
      zh: "人们会仅仅因为以前见过某样东西而喜欢它，甚至自己都没有察觉。熟悉感会形成偏好，这就是为什么一致性会带来回报，而改版会遭到抵触。",
      sv: "Människor börjar tycka om saker bara för att de har sett dem förut, även utan att märka det. Förtrogenhet skapar preferens, och det är därför konsekvens lönar sig och omdesigner möter motstånd.",
      ko: "사람들은 단지 본 적이 있다는 이유만으로, 심지어 본 줄도 모른 채 무언가를 좋아하게 된다. 친숙함은 선호를 만든다. 일관성이 보답받고 리디자인이 저항에 부딪히는 이유다." } },
    "variable-rewards": { tag: {
      fr: "« Peut-être cette fois » fait revenir encore et encore.", de: "„Vielleicht diesmal“ lässt Menschen immer wieder nachsehen.", es: "El «quizá esta vez» hace que la gente siga mirando.", ja: "「今度こそ」が人を確認し続けさせる。", zh: "“也许就是这次”，让人们不停查看。",
      sv: "Kanske den här gången får oss att fortsätta kolla.",
      ko: "‘이번에는 혹시’가 계속 확인하게 만든다." }, sub: {
      fr: "Les récompenses imprévisibles entretiennent un comportement plus tenace que celles qui arrivent à chaque fois. Elles alimentent les fils d’actualité, les notifications et les jeux, et se retournent facilement contre les gens.",
      de: "Belohnungen, die unvorhersehbar kommen, erzeugen beharrlicheres Verhalten als Belohnungen, die jedes Mal kommen. Sie treiben Feeds, Benachrichtigungen und Spiele an, und sie lassen sich leicht gegen Menschen wenden.",
      es: "Las recompensas que llegan de forma imprevisible impulsan una conducta más persistente que las que llegan siempre. Mueven los feeds, las notificaciones y los juegos, y es fácil volverlas contra las personas.",
      ja: "予測できないタイミングで届く報酬は、毎回届く報酬よりも粘り強い行動を引き出す。フィード、通知、ゲームを動かしているのはこの仕組みであり、人に不利な方向へ簡単に向けられてしまう。",
      zh: "不可预测的奖励，比每次都出现的奖励更能驱动持久的行为。它们是信息流、通知和游戏的动力，也很容易被用来对付人。",
      sv: "Belöningar som kommer oförutsägbart driver ett mer ihärdigt beteende än belöningar som kommer varje gång. De driver flöden, notiser och spel, och de är lätta att vända mot användarna.",
      ko: "언제 올지 모르는 보상은 매번 오는 보상보다 행동을 더 끈질기게 이어 가게 한다. 피드와 알림, 게임을 움직이는 힘이며, 사람에게 해로운 쪽으로 돌리기도 쉽다." } },
    "framing-effect": { tag: {
      fr: "Les mêmes faits, un autre choix.", de: "Dieselben Fakten, eine andere Wahl.", es: "Mismos hechos, distinta elección.", ja: "同じ事実でも、選択は変わる。", zh: "同样的事实，不同的选择。",
      sv: "Samma fakta, ett annat val.",
      ko: "사실은 같아도 선택은 달라진다." }, sub: {
      fr: "On ne décide pas de la même façon selon qu’une même option est présentée comme un gain ou une perte, comme un taux de réussite ou un taux d’échec. Aucune formulation n’est neutre : choisissez donc le cadrage délibérément, et honnêtement.",
      de: "Menschen entscheiden anders, wenn dieselbe Option als Gewinn oder als Verlust beschrieben wird, als Erfolgsquote oder als Misserfolgsquote. Neutrale Formulierungen gibt es nicht, also wählen Sie den Rahmen bewusst und ehrlich.",
      es: "La gente decide de forma distinta cuando la misma opción se describe como una ganancia o una pérdida, como una tasa de éxito o una tasa de fracaso. No existe una redacción neutral, así que elige el encuadre de forma deliberada y honesta.",
      ja: "同じ選択肢でも、利益として示すか損失として示すか、成功率で示すか失敗率で示すかで、人の決め方は変わる。中立な言い回しは存在しない。だからこそフレームは意図して、誠実に選ぶ。",
      zh: "同一个选项被描述为收益还是损失、成功率还是失败率，人们会做出不同的决定。不存在中性的措辞，所以要有意识地、诚实地选择框架。",
      sv: "Människor fattar olika beslut när samma alternativ beskrivs som en vinst eller en förlust, som andel lyckade eller andel misslyckade. Det finns inga neutrala formuleringar, så välj inramningen medvetet och ärligt.",
      ko: "같은 선택지라도 이득으로 말하느냐 손실로 말하느냐, 성공률로 말하느냐 실패율로 말하느냐에 따라 결정이 달라진다. 중립적인 문구는 없으니 프레임을 의도적으로, 정직하게 고른다." } },
    "mental-models": { tag: {
      fr: "On utilise le produit que l’on imagine.", de: "Menschen nutzen das Produkt, das sie sich vorstellen.", es: "La gente usa el producto que imagina.", ja: "人は頭の中に思い描いたプロダクトを使っている。", zh: "人们使用的是他们想象中的产品。",
      sv: "Människor använder den produkt de föreställer sig.",
      ko: "사람은 자신이 상상하는 제품을 쓴다." }, sub: {
      fr: "Chacun se fait une idée du fonctionnement d’un produit, construite à partir de ce qu’il voit et de ce qu’il a déjà utilisé. Quand le produit se comporte comme ce modèle le prévoit, il paraît intuitif.",
      de: "Jeder Mensch trägt ein Modell davon in sich, wie ein Produkt funktioniert, gebaut aus dem, was er sehen kann, und dem, was er schon genutzt hat. Verhält sich das Produkt so, wie dieses Modell es vorhersagt, wirkt es intuitiv.",
      es: "Todo el mundo tiene un modelo de cómo funciona un producto, construido a partir de lo que ve y de lo que ha usado antes. Cuando el producto se comporta como ese modelo predice, resulta intuitivo.",
      ja: "誰もが、プロダクトがどう動くかについてのモデルを持っている。それは目に見えるものと、以前に使ったものから作られる。プロダクトがそのモデルの予測どおりに動くと、直感的に感じられる。",
      zh: "每个人心中都有一个关于产品如何运作的模型，它来自人们能看到的东西和以前用过的产品。当产品的行为符合这个模型的预测时，它就显得直观。",
      sv: "Alla bär på en modell av hur en produkt fungerar, byggd av det de kan se och det de har använt tidigare. När produkten beter sig som modellen förutsäger känns den intuitiv.",
      ko: "누구나 제품이 어떻게 작동하는지에 대한 모델을 머릿속에 지니고 있다. 눈에 보이는 것과 전에 써 본 것으로 만든 모델이다. 제품이 그 모델의 예측대로 움직이면 직관적이라고 느낀다." } },
    "inattentional-blindness": { tag: {
      fr: "Regarder, ce n’est pas voir.", de: "Hinsehen ist nicht dasselbe wie Sehen.", es: "Mirar no es lo mismo que ver.", ja: "目を向けることは、見えることと同じではない。", zh: "看了不等于看见了。",
      sv: "Att titta är inte detsamma som att se.",
      ko: "본다고 해서 보이는 것은 아니다." }, sub: {
      fr: "Concentré sur une tâche, on passe souvent à côté d’un élément inattendu juste sous ses yeux. Ce que l’on voit dépend de ce que l’on cherche, pas seulement de ce qui est à l’écran.",
      de: "Wer sich auf eine Aufgabe konzentriert, übersieht oft etwas Unerwartetes direkt vor sich. Was gesehen wird, hängt davon ab, wonach Menschen suchen, nicht nur davon, was auf dem Bildschirm ist.",
      es: "La gente concentrada en una tarea a menudo no nota algo inesperado que tiene justo delante. Lo que se ve depende de lo que la gente busca, no solo de lo que hay en la pantalla.",
      ja: "作業に集中している人は、目の前にある予期しないものに気づかないことが多い。何が見えるかは、画面に何があるかだけでなく、人が何を探しているかで決まる。",
      zh: "专注于某项任务的人，常常注意不到就在眼前的意外事物。人们能看见什么，取决于他们在寻找什么，而不只是屏幕上有什么。",
      sv: "Människor som är fokuserade på en uppgift missar ofta något oväntat mitt framför ögonen. Vad som syns beror på vad människor letar efter, inte bara på vad som finns på skärmen.",
      ko: "한 가지 일에 집중한 사람은 바로 눈앞에 나타난 뜻밖의 것을 알아채지 못할 때가 많다. 무엇이 보이는지는 화면에 무엇이 있느냐만이 아니라 무엇을 찾고 있느냐에 달려 있다." } },
    "endowed-progress-effect": { tag: {
      fr: "Une longueur d’avance porte jusqu’à l’arrivée.", de: "Ein Vorsprung zieht Menschen ins Ziel.", es: "Una ventaja inicial empuja a la gente hasta la meta.", ja: "一歩先のスタートが人をゴールへ引き寄せる。", zh: "领先一步，拉着人们走到终点。",
      sv: "Ett försprång drar människor mot målet.",
      ko: "먼저 출발한 만큼 끝까지 가게 된다." }, sub: {
      fr: "Les personnes à qui l’on accorde une part de progression vers un objectif sont plus susceptibles de l’atteindre, et plus vite, que celles qui partent de zéro, même quand l’effort restant est le même.",
      de: "Wer schon etwas Fortschritt auf ein Ziel hin geschenkt bekommt, erreicht es eher, und schneller, als wer bei null beginnt, selbst wenn der verbleibende Aufwand gleich ist.",
      es: "Las personas que reciben cierto progreso hacia un objetivo tienen más probabilidades de completarlo, y de hacerlo antes, que las que empiezan de cero, aunque el esfuerzo restante sea el mismo.",
      ja: "目標に向けていくらかの進捗を与えられた人は、ゼロから始める人より、目標を達成する可能性が高く、達成も早い。残りの労力が同じであってもそうだ。",
      zh: "获得了一些朝向目标的进度的人，比从零开始的人更可能完成目标，而且完成得更快，即使剩余的努力完全相同。",
      sv: "Människor som får ett visst framsteg mot ett mål är mer benägna att slutföra det, och gör det snabbare, än de som börjar från noll, även när den återstående ansträngningen är densamma.",
      ko: "목표를 향해 조금 나아간 상태로 시작한 사람은 0에서 시작한 사람보다 끝까지 해낼 가능성이 높고 더 빨리 끝낸다. 남은 노력이 똑같아도 그렇다." } },
    "information-foraging-theory": { tag: {
      fr: "Les gens suivent le parfum de l’information.", de: "Menschen folgen dem Duft der Information.", es: "La gente sigue el rastro de la información.", ja: "人は情報の匂いをたどる。", zh: "人们追随信息的气味。",
      sv: "Människor följer informationens doft.",
      ko: "사람은 정보의 냄새를 따라간다." }, sub: {
      fr: "On cherche l’information comme un animal cherche sa nourriture : on suit les indices qui promettent un gain, et on s’en va quand le rendement baisse. Donnez à chaque lien un parfum fort, et les gens trouvent ce qu’ils sont venus chercher.",
      de: "Menschen suchen Informationen so, wie Tiere nach Nahrung suchen: Sie folgen Hinweisen, die Ertrag versprechen, und ziehen weiter, wenn der Ertrag nachlässt. Geben Sie jedem Link einen starken Duft, und Menschen finden, weswegen sie gekommen sind.",
      es: "La gente busca información como los animales buscan comida: sigue las pistas que prometen una recompensa y se marcha cuando el rendimiento cae. Da a cada enlace un rastro fuerte y la gente encontrará lo que vino a buscar.",
      ja: "人は、動物が餌を探すように情報を探す。見返りを約束する手がかりをたどり、収穫が減れば立ち去る。すべてのリンクに強い匂いを持たせれば、人は目当てのものを見つけられる。",
      zh: "人们寻找信息，就像动物觅食一样：追随预示着收获的线索，收益下降时便转身离开。让每个链接都散发出强烈的气味，人们就能找到想要的东西。",
      sv: "Människor letar efter information på samma sätt som djur letar efter föda: de följer ledtrådar som lovar utdelning och går vidare när utbytet sjunker. Ge varje länk en stark doft så hittar folk det de kom för.",
      ko: "사람은 동물이 먹이를 찾듯 정보를 찾는다. 보상이 있을 것 같은 단서를 따라가고, 얻는 것이 줄면 자리를 뜬다. 링크마다 냄새를 강하게 남기면 사람들은 찾던 것에 도달한다." } },
    "recognition-over-recall": { tag: {
      fr: "Montrez-le, ne les forcez pas à s’en souvenir.", de: "Zeigen Sie es, statt es merken zu lassen.", es: "Muéstralo, no obligues a recordarlo.", ja: "見せる。覚えさせない。", zh: "展示出来，别让人们去记。",
      sv: "Visa det, tvinga dem inte att minnas det.",
      ko: "보여 준다. 기억하게 하지 않는다." }, sub: {
      fr: "Reconnaître quelque chose est bien plus facile que le tirer de sa mémoire. Gardez options, commandes et contexte sous les yeux, pour que les gens choisissent parmi ce qu’ils voient au lieu de se rappeler ce qu’ils ont appris un jour.",
      de: "Etwas wiederzuerkennen ist weit leichter, als es aus dem Gedächtnis abzurufen. Halten Sie Optionen, Befehle und Kontext sichtbar, damit Menschen aus dem wählen, was sie sehen, statt sich an das zu erinnern, was sie einmal gelernt haben.",
      es: "Reconocer algo es mucho más fácil que sacarlo de la memoria. Mantén a la vista las opciones, los comandos y el contexto, para que la gente elija entre lo que ve en lugar de recordar lo que aprendió en su día.",
      ja: "何かを見て分かるのは、記憶から引き出すよりはるかに易しい。選択肢、コマンド、文脈を見える場所に置き、かつて覚えたことを思い出すのではなく、目の前にあるものから選べるようにしよう。",
      zh: "认出一样东西，远比从记忆中把它想出来容易。让选项、命令和上下文保持在视野之中，让人们从眼前所见中选择，而不是回想曾经学过的东西。",
      sv: "Att känna igen något är mycket lättare än att plocka fram det ur minnet. Håll alternativ, kommandon och sammanhang synliga, så att folk väljer bland det de ser i stället för att minnas det de en gång lärde sig.",
      ko: "무언가를 알아보는 일은 기억에서 끄집어내는 일보다 훨씬 쉽다. 옵션과 명령, 맥락을 눈앞에 두면 예전에 배운 것을 떠올리는 대신 보이는 것 중에서 고를 수 있다." } },
    "labor-illusion": { tag: {
      fr: "Montrez le travail, et l’attente en vaut la peine.", de: "Zeigen Sie die Arbeit, und das Warten scheint sich zu lohnen.", es: "Muestra el trabajo y la espera parecerá valer la pena.", ja: "働く姿を見せれば、待つ価値があると感じる。", zh: "展示工作过程，等待就显得值得。",
      sv: "Visa arbetet, så känns väntan värd det.",
      ko: "일하는 모습을 보여 주면 기다린 보람이 느껴진다." }, sub: {
      fr: "On accorde plus de valeur à un résultat quand on voit l’effort qu’il a demandé. Montrer le travail pendant une attente peut rendre un service plus lent préférable à un service instantané, à condition que ce travail soit réel.",
      de: "Menschen schätzen ein Ergebnis höher, wenn sie den Aufwand sehen, der darin steckt. Die Arbeit während einer Wartezeit zu zeigen, kann einen langsameren Dienst besser wirken lassen als einen sofortigen, solange die Arbeit echt ist.",
      es: "La gente valora más un resultado cuando ve el esfuerzo que hay detrás. Mostrar el trabajo durante una espera puede hacer que un servicio más lento parezca mejor que uno instantáneo, siempre que el trabajo sea real.",
      ja: "人は、結果にかけられた手間が見えると、その結果をより高く評価する。待ち時間に作業の様子を見せると、遅いサービスのほうが即座に終わるサービスより良く感じられることがある。ただし、その作業が本物である限りにおいてだ。",
      zh: "当人们能看到结果背后付出的努力时，会更看重这个结果。在等待期间展示工作过程，能让较慢的服务感觉比即时的服务更好，前提是这些工作是真实的。",
      sv: "Människor värderar ett resultat högre när de kan se ansträngningen bakom det. Att visa arbetet under en väntan kan få en långsammare tjänst att kännas bättre än en omedelbar, så länge arbetet är verkligt.",
      ko: "사람들은 결과에 들어간 노력이 눈에 보일 때 그 결과를 더 높이 평가한다. 기다리는 동안 작업 과정을 보여 주면 느린 서비스가 즉시 끝나는 서비스보다 더 좋게 느껴질 수 있다. 단, 그 작업이 진짜여야 한다." } },
    "decoy-effect": { tag: {
      fr: "Une option moins bonne en fait paraître une autre meilleure.", de: "Eine schlechtere Option lässt eine andere besser aussehen.", es: "Una opción peor hace que otra parezca mejor.", ja: "劣った選択肢が別の選択肢を良く見せる。", zh: "一个更差的选项，让另一个显得更好。",
      sv: "Ett sämre alternativ får ett annat att se bättre ut.",
      ko: "더 나쁜 선택지가 다른 선택지를 돋보이게 한다." }, sub: {
      fr: "Ajouter une option dont personne ne veut peut changer celle que les gens choisissent parmi les autres. Quand un leurre est nettement moins bon qu’une option mais pas que l’autre, il fait de cette option le choix évident.",
      de: "Eine Option hinzuzufügen, die niemand will, kann verändern, welche der anderen Menschen wählen. Ist ein Köder klar schlechter als die eine Option, aber nicht als die andere, lässt er diese eine Option wie die offensichtliche Wahl aussehen.",
      es: "Añadir una opción que nadie quiere puede cambiar cuál de las otras elige la gente. Cuando un señuelo es claramente peor que una opción pero no que la otra, hace que esa opción parezca la elección obvia.",
      ja: "誰も欲しがらない選択肢を加えると、ほかのどれが選ばれるかが変わることがある。おとりが一方の選択肢より明らかに劣り、もう一方よりはそうでないとき、その一方が当然の選択に見えるようになる。",
      zh: "加入一个没人想要的选项，可能改变人们在其他选项中的选择。当诱饵明显不如其中一个选项、却不明显差于另一个时，它会让前者显得是不二之选。",
      sv: "Att lägga till ett alternativ som ingen vill ha kan ändra vilket av de andra som människor väljer. När ett lockbete är tydligt sämre än ett alternativ men inte än det andra, får det det första alternativet att se ut som det självklara valet.",
      ko: "아무도 원하지 않는 선택지를 하나 더하는 것만으로 사람들이 나머지 중 무엇을 고르는지가 달라질 수 있다. 미끼가 한 선택지보다는 분명히 못하지만 다른 선택지보다는 그렇지 않을 때, 미끼를 이긴 쪽이 당연한 선택처럼 보인다." } },
    "navigation": { tag: {
      fr: "Aidez les gens à savoir où ils sont, où ils peuvent aller et comment revenir.", de: "Hilf Menschen zu wissen, wo sie sind, wohin sie können und wie sie zurückkommen.", es: "Ayuda a la gente a saber dónde está, adónde puede ir y cómo volver.", ja: "今どこにいて、どこへ行けて、どう戻れるかを伝える。", zh: "让人们知道自己在哪、能去哪、怎么回来。",
      sv: "Hjälp människor att veta var de är, vart de kan gå och hur de kommer tillbaka.",
      ko: "지금 어디에 있는지, 어디로 갈 수 있는지, 어떻게 돌아가는지 알게 한다." }, sub: {
      fr: "La navigation est le tissu conjonctif d’un produit. Chaque couche a un rôle différent — donnez-leur le bon poids et la structure devient invisible.",
      de: "Navigation ist das Bindegewebe eines Produkts. Jede Ebene hat eine andere Aufgabe – gibt man ihnen das richtige Gewicht, wird die Struktur unsichtbar.",
      es: "La navegación es el tejido conectivo de un producto. Cada capa hace un trabajo distinto — dales el peso correcto y la estructura se vuelve invisible.",
      ja: "ナビゲーションはプロダクトの結合組織である。各レイヤーは異なる役割を持つ——適切な重みを与えれば、構造は見えなくなる。",
      zh: "导航是产品的结缔组织。每一层承担不同的职责——赋予恰当的权重，结构就会隐于无形。",
      sv: "Navigeringen är produktens bindväv. Varje lager gör ett eget jobb – ge dem rätt tyngd så blir strukturen osynlig.",
      ko: "내비게이션은 제품을 이어 주는 결합 조직이다. 층마다 맡은 일이 다르다. 저마다 알맞은 비중을 주면 구조는 눈에 띄지 않게 된다." } },
    "icons": { tag: {
      fr: "Une poignée de glyphes que le monde entier sait déjà lire.", de: "Eine Handvoll Glyphen, die die ganze Welt schon liest.", es: "Un puñado de glifos que el mundo entero ya sabe leer.", ja: "世界中がすでに読める、ひと握りのグリフ。", zh: "全世界都已认得的一小组图形。",
      sv: "En handfull symboler som hela världen redan kan läsa.",
      ko: "온 세상이 이미 읽을 줄 아는 몇 안 되는 글리프." }, sub: {
      fr: "Un petit ensemble de glyphes est devenu un langage quasi universel. Utilisez-les tels qu’ils sont compris, associez-les à des libellés et gardez un seul jeu cohérent.",
      de: "Ein kleiner Satz von Glyphen ist zu einer fast universellen Sprache geworden. Verwenden Sie sie, wie sie verstanden werden, kombinieren Sie sie mit Beschriftungen und bleiben Sie bei einem konsistenten Satz.",
      es: "Un pequeño conjunto de glifos se ha vuelto un lenguaje casi universal. Úsalos como se entienden, acompáñalos de etiquetas y mantén un solo set consistente.",
      ja: "少数のグリフが、ほぼ世界共通の言語になった。理解されている通りに使い、ラベルを添え、一貫したセットを保とう。",
      zh: "一小组图形已成为近乎通用的语言。按人们理解的方式使用它们，配上文字标签，并保持一套一致的图标。",
      sv: "En liten uppsättning symboler har blivit ett nästan universellt språk. Använd dem så som de uppfattas, para ihop dem med etiketter och håll dig till en enhetlig uppsättning.",
      ko: "몇 안 되는 글리프가 거의 만국 공통어가 되었다. 사람들이 이해하는 뜻 그대로 쓰고, 레이블을 함께 붙이고, 일관된 세트 하나를 유지한다." } },
    "nielsen": { tag: {
      fr: "Dix règles empiriques pour repérer ce qui cloche.", de: "Zehn Faustregeln, um Fehler zu erkennen.", es: "Diez reglas prácticas para detectar lo que falla.", ja: "問題を見つけるための10の経験則。", zh: "发现问题的十条经验法则。",
      sv: "Tio tumregler för att hitta det som är fel",
      ko: "문제를 찾아내는 열 가지 경험칙" }, sub: {
      fr: "Les dix heuristiques d’utilisabilité de Jakob Nielsen restent la liste la plus utilisée pour trouver les problèmes d’interface — chacune expliquée avec un exemple moderne et concret.",
      de: "Jakob Nielsens zehn Usability-Heuristiken sind noch immer die meistgenutzte Checkliste, um Interface-Probleme zu finden – jede mit einem modernen, praktischen Beispiel erklärt.",
      es: "Las diez heurísticas de usabilidad de Jakob Nielsen siguen siendo la lista más usada para encontrar problemas de interfaz — cada una explicada con un ejemplo moderno y práctico.",
      ja: "ヤコブ・ニールセンの10のユーザビリティヒューリスティクスは、今もインターフェースの問題発見に最も広く使われるチェックリストだ——それぞれを現代的で実践的な例とともに解説する。",
      zh: "雅各布·尼尔森的十大可用性启发式原则至今仍是发现界面问题最常用的清单——每一条都配有现代实用的示例。",
      sv: "Jakob Nielsens tio heuristiker för användbarhet är fortfarande den mest använda checklistan för att hitta problem i gränssnitt – här förklaras var och en med ett modernt, praktiskt exempel.",
      ko: "제이콥 닐슨의 10가지 사용성 휴리스틱은 지금도 인터페이스의 문제를 찾을 때 가장 널리 쓰이는 체크리스트다. 항목마다 요즘 제품에서 볼 수 있는 실용적인 예를 붙여 설명한다." } },
    "norman": { tag: {
      fr: "L’interface parle d’elle-même — ou elle ne fonctionne pas.", de: "Das Interface spricht für sich – oder es funktioniert nicht.", es: "La interfaz habla por sí misma — o no funciona.", ja: "インターフェースは自ら語る——さもなければ機能しない。", zh: "界面不言自明——否则就是失败的。",
      sv: "Gränssnittet talar för sig självt – annars fungerar det inte.",
      ko: "인터페이스는 스스로 말해야 한다. 그러지 못하면 제구실을 못 하는 것이다." }, sub: {
      fr: "« The Design of Everyday Things » de Don Norman (1988) a posé un petit ensemble de principes devenus la fondation de l’IHM. Le postulat : un objet bien conçu vous dit ce qu’il fait, comment l’utiliser et si vous avez réussi — sans manuel.",
      de: "Don Normans „The Design of Everyday Things“ (1988) legte einen kleinen Satz von Prinzipien fest, die zur Grundlage der HCI wurden. Die Prämisse: Ein gut gestaltetes Objekt sagt Ihnen, was es tut, wie man es benutzt und ob es geklappt hat – ohne Handbuch.",
      es: "«The Design of Everyday Things» de Don Norman (1988) estableció un pequeño conjunto de principios que se volvieron la base de la HCI. La premisa: un objeto bien diseñado te dice qué hace, cómo usarlo y si lo lograste — sin manual.",
      ja: "ドン・ノーマンの『誰のためのデザイン？』（1988）は、HCIの基盤となる少数のデザイン原則を示した。前提はこうだ——良くデザインされたものは、何をするのか、どう使うのか、うまくいったのかを、説明書なしに教えてくれる。",
      zh: "唐·诺曼的《设计心理学》（1988）提出了一小组设计原则，成为人机交互的基石。前提是：设计良好的物品会告诉你它做什么、怎么用、是否成功——无需说明书。",
      sv: "Don Normans ”The Design of Everyday Things” (1988) lade fram ett litet antal designprinciper som blev grunden för MDI (människa–datorinteraktion). Grundtanken: ett väldesignat föremål berättar vad det gör, hur du använder det och om du gjorde rätt – utan bruksanvisning.",
      ko: "도널드 노먼은 The Design of Everyday Things(1988)에서 몇 가지 디자인 원칙을 제시했고, 이는 HCI의 토대가 되었다. 전제는 단순하다. 잘 디자인된 물건은 무엇을 하는 물건인지, 어떻게 쓰는지, 제대로 썼는지를 설명서 없이도 알려 준다." } },
    "rams": { tag: {
      fr: "« Moins, mais mieux. »", de: "„Weniger, aber besser.“", es: "«Menos, pero mejor.»", ja: "「より少なく、しかしより良く。」", zh: "“少，却更好。”",
      sv: "”Mindre, men bättre.”",
      ko: "“적게, 하지만 더 좋게.”" }, sub: {
      fr: "Dieter Rams a écrit ces principes du bon design dans les années 1970 chez Braun. Cinquante ans plus tard, ils décrivent toujours ce qui rend un produit numérique authentiquement bon.",
      de: "Dieter Rams schrieb diese Prinzipien guten Designs in den 1970ern bei Braun. Fünfzig Jahre später beschreiben sie noch immer, was ein digitales Produkt wirklich gut macht.",
      es: "Dieter Rams escribió estos principios del buen diseño en los años 70 en Braun. Cincuenta años después, siguen describiendo lo que hace genuinamente bueno a un producto digital.",
      ja: "ディーター・ラムスは1970年代、ブラウン社でこの良いデザインの原則を書いた。50年経った今も、デジタルプロダクトを本当に良いものにする条件を言い当てている。",
      zh: "迪特·拉姆斯于1970年代在博朗写下这些好设计的原则。五十年后，它们依然定义着真正优秀的数字产品。",
      sv: "Dieter Rams skrev de här principerna för god design på 1970-talet hos Braun. Femtio år senare beskriver de fortfarande vad som gör en digital produkt verkligt bra.",
      ko: "디터 람스는 1970년대 브라운에서 일하며 좋은 디자인의 원칙을 정리했다. 50년이 지난 지금도 이 원칙은 진정으로 좋은 디지털 제품이 무엇인지 말해 준다." } },
    "tognazzini": { tag: {
      fr: "Seize règles de travail pour concevoir des logiciels qui respectent l’utilisateur.", de: "Sechzehn Arbeitsregeln für Software, die den Nutzer respektiert.", es: "Dieciséis reglas de trabajo para diseñar software que respeta al usuario.", ja: "ユーザーを尊重するソフトウェアのための16の実践則。", zh: "设计尊重用户的软件的十六条工作准则。",
      sv: "Nitton praktiska regler för att designa programvara som respekterar användaren.",
      ko: "사용자를 존중하는 소프트웨어를 만들기 위한 열아홉 가지 실전 규칙" }, sub: {
      fr: "Les First Principles of Interaction Design de Bruce « Tog » Tognazzini, écrits et affinés sur AskTog.com au fil de décennies chez Apple, Sun et Nielsen Norman Group. Moins un catéchisme qu’un ensemble de règles de travail — chacune tirée de produits livrés et de patterns qui ont tenu à l’échelle.",
      de: "Bruce „Tog“ Tognazzinis First Principles of Interaction Design, über Jahrzehnte bei Apple, Sun und der Nielsen Norman Group auf AskTog.com geschrieben und verfeinert. Weniger Katechismus als Arbeitsregeln – jede aus ausgelieferten Produkten und skalierten Mustern gewonnen.",
      es: "Los First Principles of Interaction Design de Bruce «Tog» Tognazzini, escritos y refinados en AskTog.com durante décadas en Apple, Sun y Nielsen Norman Group. Menos un catecismo que un conjunto de reglas de trabajo — cada una ganada en productos entregados y patrones que escalaron.",
      ja: "ブルース・「トグ」・トグナッツィーニのインタラクションデザイン第一原則。Apple、Sun、ニールセン・ノーマン・グループでの数十年にわたり、AskTog.comで書かれ磨かれてきた。教理問答というより実践則の集まりで、どれも実際に出荷されたプロダクトとスケールしたパターンから得られたものだ。",
      zh: "布鲁斯·“托格”·托格纳齐尼的交互设计第一原则，在苹果、Sun和尼尔森诺曼集团工作的数十年间于AskTog.com上写就并打磨。与其说是教条，不如说是一套工作准则——每一条都来自真正交付的产品和经过规模验证的模式。",
      sv: "Bruce ”Tog” Tognazzinis First Principles of Interaction Design, skrivna och finslipade på AskTog.com under decennier på Apple, Sun och Nielsen Norman Group. Mindre en katekes än en uppsättning arbetsregler – var och en förtjänad genom produkter som lanserats och mönster som skalats upp.",
      ko: "브루스 ‘토그’ 토그나치니가 애플, 썬, Nielsen Norman Group을 거치며 수십 년에 걸쳐 AskTog.com에 쓰고 다듬어 온 인터랙션 디자인의 제1원칙이다. 외워야 할 교리라기보다 현장에서 쓰는 규칙 모음에 가깝다. 하나하나가 실제로 출시된 제품과 규모를 견뎌 낸 패턴에서 나왔다." } },
    "wcag": { tag: {
      fr: "Perceptible · Utilisable · Compréhensible · Robuste", de: "Wahrnehmbar · Bedienbar · Verständlich · Robust", es: "Perceptible · Operable · Comprensible · Robusto", ja: "知覚可能 · 操作可能 · 理解可能 · 堅牢", zh: "可感知 · 可操作 · 可理解 · 健壮",
      sv: "Möjlig att uppfatta · Hanterbar · Begriplig · Robust",
      ko: "인식의 용이성 · 운용의 용이성 · 이해의 용이성 · 견고성" }, sub: {
      fr: "L’accessibilité repose sur quatre principes — Perceptible, Utilisable, Compréhensible, Robuste. Voici ce que chacun signifie et les critères de succès que chaque équipe devrait connaître.",
      de: "Barrierefreiheit ruht auf vier Prinzipien – Wahrnehmbar, Bedienbar, Verständlich, Robust. Hier ist, was jedes bedeutet, und die Erfolgskriterien, die jedes Team kennen sollte.",
      es: "La accesibilidad descansa en cuatro principios — Perceptible, Operable, Comprensible, Robusto. Esto es lo que significa cada uno y los criterios de éxito que todo equipo debería conocer.",
      ja: "アクセシビリティは4つの原則の上に成り立つ——知覚可能、操作可能、理解可能、堅牢。それぞれの意味と、すべてのチームが知っておくべき達成基準を解説する。",
      zh: "无障碍建立在四大原则之上——可感知、可操作、可理解、健壮。这里解释每条原则的含义，以及每个团队都该了解的成功标准。",
      sv: "Tillgänglighet vilar på fyra principer – möjlig att uppfatta, hanterbar, begriplig och robust. Här är vad var och en betyder och vilka framgångskriterier varje team bör känna till.",
      ko: "접근성은 인식의 용이성, 운용의 용이성, 이해의 용이성, 견고성이라는 네 가지 원칙 위에 서 있다. 각 원칙의 의미와 모든 팀이 알아야 할 성공 기준을 정리했다." } },
    "about": { sub: {
      fr: "Qui fait ce site, et pourquoi il existe.", de: "Wer diese Website macht und warum es sie gibt.", es: "Quién hace este sitio y por qué existe.", ja: "このサイトを作っている人と、その理由。", zh: "谁在做这个网站，以及它为何存在。",
      sv: "Vem som gör webbplatsen, och varför den finns.",
      ko: "이 사이트를 만드는 사람, 그리고 이 사이트가 있는 이유." } },
    "glossary": { sub: {
      fr: "Tous les termes utilisés sur UX Guidelines, en une référence alphabétique.", de: "Jeder Begriff auf UX Guidelines, in einer alphabetischen Referenz.", es: "Cada término usado en UX Guidelines, en una referencia alfabética.", ja: "UX Guidelinesで使われるすべての用語を、アルファベット順に。", zh: "UX Guidelines中使用的所有术语，按字母排序的完整参考。",
      sv: "Alla begrepp som används på UX Guidelines, samlade i ett alfabetiskt uppslagsverk.",
      ko: "UX Guidelines에서 쓰는 모든 용어를 영어 이름의 알파벳순으로 한곳에 모았다." } },
    "people": { sub: {
      fr: "Les chercheurs, designers et ingénieurs derrière chaque loi et principe de ce site.", de: "Die Forschenden, Designer und Ingenieure hinter jedem Gesetz und Prinzip auf dieser Website.", es: "Los investigadores, diseñadores e ingenieros detrás de cada ley y principio de este sitio.", ja: "このサイトのすべての法則と原則の背後にいる研究者、デザイナー、エンジニアたち。", zh: "本站每条定律与原则背后的研究者、设计师和工程师。",
      sv: "Forskarna, designerna och ingenjörerna bakom varje lag och princip på den här webbplatsen.",
      ko: "이 사이트의 모든 법칙과 원칙 뒤에 있는 연구자, 디자이너, 엔지니어를 소개한다." } },
    "release-log": { sub: {
      fr: "Chaque nouvelle page et chaque amélioration notable de UX Guidelines, des plus récentes aux plus anciennes.", de: "Jede neue Seite und jede nennenswerte Verbesserung an UX Guidelines, die neuesten zuerst.", es: "Cada página nueva y cada mejora destacada de UX Guidelines, de la más reciente a la más antigua.", ja: "UX Guidelinesの新しいページと主な改善を、新しい順に。", zh: "UX Guidelines 的每个新页面和重要改进，按时间倒序排列。" } },
    "sitemap": { sub: {
      fr: "Toutes les pages de UX Guidelines, groupées par section.", de: "Jede Seite auf UX Guidelines, nach Abschnitten gruppiert.", es: "Cada página de UX Guidelines, agrupada por sección.", ja: "UX Guidelinesの全ページを、セクションごとに。", zh: "UX Guidelines的所有页面，按栏目分组。",
      sv: "Alla sidor på UX Guidelines, grupperade efter avsnitt.",
      ko: "UX Guidelines의 모든 페이지를 섹션별로 묶었다." } }
  };

  const LANG_IDX = { fr: 0, de: 1, es: 2, ja: 3, zh: 4, sv: 5, ko: 6 };
  const lang = localStorage.getItem('ux-lang');
  if (!lang || !LANG_IDX.hasOwnProperty(lang)) { if (window.uxNewTabs) window.uxNewTabs(); return; }
  const idx = LANG_IDX[lang];
  // Lookup keys fold whitespace and apostrophes: the pages print titles with a
  // curly apostrophe (Jakob’s Law) while many table rows were typed with a
  // straight one (Jakob's Law), and either spelling must find the same row.
  const norm = s => s.replace(/\s+/g, ' ').trim().replace(/[‘’ʼ]/g, "'");
  const fold = o => { const m = {}; for (const k in o) m[norm(k)] = o[k]; return m; };
  const D = fold(CHROME[lang]);
  const TI = fold(TITLES);
  const t = s => D[norm(s)];
  window.uxT = s => t(s);
  const title = s => { const row = TI[norm(s)]; return row ? row[idx] : undefined; };
  window.uxTitle = s => title(s);

  // Pages under /sv/ and the other language folders arrive already translated
  // (py/gen_pages.py builds them). Only the parts scripts add afterwards, such as
  // the settings sheet and the menu's tabs, still need their labels here.
  const ready = document.documentElement.dataset.prerendered === lang;

  // Names only a screen reader or a tooltip shows. Scripts set these in English,
  // some of them again each time a panel opens, so every change is looked at.
  const NAMES = ['aria-label', 'title'];
  const nameIn = el => NAMES.forEach(a => {
    const v = el.getAttribute(a);
    if (!v) return;
    let tr = t(v);
    if (!tr) { const m = v.match(/^([^:]+)(: .+)$/); if (m && t(m[1])) tr = t(m[1]) + m[2]; }   // "Copy SVG: card title"
    if (tr && tr !== v) el.setAttribute(a, tr);
  });
  const names = root => {
    nameIn(root);
    root.querySelectorAll('[aria-label], [title]').forEach(nameIn);
  };
  const watchNames = () => {
    names(document.body);
    new MutationObserver(list => list.forEach(m => {
      if (m.type === 'attributes') nameIn(m.target);
      else m.addedNodes.forEach(n => { if (n.nodeType === 1) names(n); });
    })).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: NAMES });
  };

  const apply = () => {
    if (!ready) document.documentElement.lang = lang;
    // chrome strings
    document.querySelectorAll('.notebook-title, .notebook-text, .notebook-cta-label, .related-label, .card .related a, .sheet-title, .sheet-label, .sheet-option, .btn-save, .btn-cancel, .footer-head, .footer-col a, .feature-label, .examples-head, .skip-link, .menu-label, .menu-group-label h3, .menu-link, .section-heading, .glossary-group h2, .people-group h2, .about-section h2, .sitemap-group h2, .meta .label, .references-heading, .eyeline, .category-label, .page-type-desc, .menu-view-tab, .sheet-tab, .help-item h3, .help-item p, .keys-col, .keys-then, .keys-action, .bookmarks-column, .bookmarks-clear, .bookmarks-empty, .bookmark-section, .view-tab, .year-control, .theme-tab, .theme-select option, .share-label, .bookmarks-label, .bookmarks-empty, .search-recent-label').forEach(el => {
      const tr = t(el.textContent) || title(el.textContent);
      if (tr) el.textContent = tr;
    });
    const si = document.querySelector('.search-input');
    if (si && D['Search']) si.placeholder = D['Search'];
    if (ready) return;
    // page h1
    const h1 = document.querySelector('header h1');
    if (h1) { const tr = title(h1.textContent); if (tr) h1.textContent = tr; }
    // tagline + subtitle
    const page = document.documentElement.getAttribute('data-page') || (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
    const head = HEAD[page];
    if (head) {
      const tag = document.querySelector('header .tagline');
      const sub = document.querySelector('header .subtitle');
      if (tag && head.tag && head.tag[lang]) tag.textContent = head.tag[lang];
      if (sub && head.sub && head.sub[lang]) sub.textContent = head.sub[lang];
    }
    // document title + breadcrumb
    const parts = document.title.split(' — ');
    const trTitle = title(parts[0]);
    if (trTitle) {
      parts[0] = trTitle;
      document.title = parts.join(' — ');
    }
  };

  // Deep-content overlay: per-page translation files (i18n/<lang>/<page>.json).
  // Applied by selector + index; any selector whose element count doesn't match
  // the overlay falls back to English silently.
  const applyOverlay = data => {
    Object.entries(data).forEach(([sel, arr]) => {
      let els;
      try { els = document.querySelectorAll(sel); } catch (e) { return; }
      if (els.length !== arr.length) return;
      els.forEach((el, i) => { if (typeof arr[i] === 'string' && arr[i]) el.innerHTML = arr[i]; });
    });
  };
  const loadOverlay = () => {
    let page = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
    if (page === lang) page = 'index';   // /fr with no trailing slash is the home page
    // The not-found page is served at whatever address failed, so the path says
    // nothing about which overlay it needs. It declares itself instead.
    if (document.documentElement.getAttribute('data-page') === '404') page = '404';
    // Localized URLs (/fr/loi-de-fitts.html) carry the translated slug; the overlay
    // files are named by the English one, so map it back through the slug table.
    const S = window.UX_SLUGS && window.UX_SLUGS[lang];
    if (S) { for (const en in S) { if (S[en] === page) { page = en; break; } } }
    // Whatever happens, let the text show again: the skeletons are a stand-in
    // for this fetch, not a state the page should be able to get stuck in.
    const done = () => {
      document.documentElement.classList.remove('i18n-wait');
      if (window.uxNewTabs) window.uxNewTabs();   // the overlay just replaced some of the links
    };
    fetch('i18n/' + lang + '/' + page + '.json?v=63')
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (d) applyOverlay(d); done(); })
      .catch(done);
  };
  const run = () => { apply(); watchNames(); if (window.uxNewTabs) window.uxNewTabs(); if (!ready) loadOverlay(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
