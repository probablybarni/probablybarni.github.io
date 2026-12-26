const tiersElement = document.getElementById("rankingTiers");

if (!(tiersElement instanceof HTMLElement)) {
    throw new Error("Could not find the language ranking container.");
}

function getLangHTML(language) {
    return `
        <li class="language">
            <img class="icon" src="/icons/ranked/${language.icon}" alt="${language.name}" title="${language.name}">
        </li>
    `;
}

function getTierHTML(tier) {
    return `
    <section class="tier">
    <h2 class="tierName">${tier.name}</h2>
    <ul class="items">${tier.languages.map(getLangHTML).join("")}</ul>
    </section>
    `;
}

async function loadRankings() {
    fetch(new URL("./tierlist.json", document.baseURI))
        .then(r => { if (!r.ok) throw new Error(r.status); return r; })
        .then(data => data.json()).then(data =>
            tiersElement.innerHTML = data.map(getTierHTML).join(""))
        .catch(err => {
            console.log("ranking loading failed", err);
            const message = document.documentElement.lang === "hu"
                ? "Nem sikerült betölteni a ranglistát..."
                : "Could not load rankings...";
            tiersElement.innerHTML = `<p class="status error" data-i18n="rankingError">${message}</p>`;
        })
}

loadRankings();
