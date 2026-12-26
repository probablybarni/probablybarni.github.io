const translations = {
    en: {
        pageTitle: "probablybarni - Barnabás",
        description: "Software development student from Veszprém, Hungary. Explore my projects, programming languages, and tools.",
        ogLocale: "en_US",
        profilePic: "Profile picture",
        navAbout: "About me",
        navProjects: "Projects",
        navLanguages: "Languages",
        navOther: "Other",
        languageLabel: "Language",
        introGreeting: "Hi,",
        introName: "I'm Barnabás!",
        introDescription: "I'm a software development student from Veszprém, Hungary.",
        projectsTitle: "Projects",
        randomyzerDescription: "Minecraft minigame where players receive random items on a timer.",
        drawuthDescription: "Makes authenticating faster on laptops and devices with a touchpad while keeping the safety of a password. To log in you simply draw on your touchpad.",
        projectsWip: "I'm always working on new projects so eventually there will be more.",
        rankingTitle: "Languages I've used",
        rankingSubtitle: "Ranked by how much I like them",
        rankingDescription: "This is <i>very</i> opinionated and subjective so don't take it to heart. I spent at least 2 months learning/using each one. I know not all of them fall into the <b>programming language</b> category but I'm still ranking them.",
        rankingLoading: "Loading rankings...",
        rankingError: "Could not load rankings...",
        toolkitTitle: "Other tools & technologies"
    },
    hu: {
        pageTitle: "probablybarni - Barnabás",
        description: "Szoftverfejlesztést tanuló diák Veszprémből, Magyarországról. Ismerd meg a projektjeimet, az általam használt programozási nyelveket és eszközöket.",
        ogLocale: "hu_HU",
        profilePic: "Profilkép",
        navAbout: "Rólam",
        navProjects: "Projektjeim",
        navLanguages: "Nyelvek",
        navOther: "Egyéb",
        languageLabel: "Nyelv",
        introGreeting: "Szia,",
        introName: "Barnabás vagyok!",
        introDescription: "Szoftverfejlesztést tanuló vagyok Veszprémből.",
        projectsTitle: "Projektek",
        randomyzerDescription: "Minecraft minigame, amiben a játékosok időnként véletlenszerű tárgyakat kapnak.",
        drawuthDescription: "Gyorsabbá teszi a bejelentkezést touchpaddel rendelkező laptopokon és eszközökön, de megőrzi egy jelszó biztonságát. A bejelentkezéshez csak rajzolni kell egy alakzatot.",
        projectsWip: "Folyamatosan dolgozom új projekteken, úgyhogy még nézz vissza.",
        rankingTitle: "Programozási nyelvek",
        rankingSubtitle: "A tetszésem szerint rangsorolva",
        rankingDescription: "Ez egy <i>nagyon</i> szubjektív és teljesen a saját véleményemen alapuló értékelés, nem kell túl komolyan venni. Mindegyiket legalább két hónapig tanultam vagy használtam. Tudom, hogy nem mindegyik tartozik a <b>programozási nyelv</b> kategóriába, de ennek ellenére is értékeltem őket.",
        rankingLoading: "Tierlist betöltése...",
        rankingError: "Nem sikerült betölteni a tierlistet...",
        toolkitTitle: "Egyéb eszközök és technológiák"
    }
};

const languageSelect = document.querySelector(".language");

function translate(language) {
    const messages = translations[language];
    if (!messages) throw new Error(`Unsupported language: ${language}`);

    document.documentElement.lang = language;
    document.title = messages.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach(element =>
        element.textContent = messages[element.dataset.i18n]);
    document.querySelectorAll("[data-i18n-html]").forEach(element =>
        element.innerHTML = messages[element.dataset.i18nHtml]);
    document.querySelectorAll("[data-i18n-content]").forEach(element =>
        element.setAttribute("content", messages[element.dataset.i18nContent]));
    document.querySelectorAll("[data-i18n-alt]").forEach(element =>
        element.setAttribute("alt", messages[element.dataset.i18nAlt]));
    document.querySelectorAll("[data-i18n-aria-label]").forEach(element =>
        element.setAttribute("aria-label", messages[element.dataset.i18nAriaLabel]));
}

languageSelect.addEventListener("change", () => translate(languageSelect.value));
translate(languageSelect.value);
