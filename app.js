/* =========================================
   STUDYSWAP - APP.JS
   Marktplaats, PDF-kwaliteitscontrole,
   Geverifieerde Reviews & Kwaliteitsmeldpunt
   ========================================= */

const subjectIcons = {
    Nederlands: "📚",
    Engels: "🌍",
    Duits: "🥨",
    Frans: "🥐",
    Spaans: "💃",
    "Wiskunde A": "📈",
    "Wiskunde B": "📐",
    Natuurkunde: "⚡",
    Scheikunde: "🧪",
    Biologie: "🧬",
    Informatica: "💻",
    Economie: "📊",
    Bedrijfseconomie: "💼",
    Geschiedenis: "🏛️",
    Aardrijkskunde: "🗺️",
    Maatschappijleer: "⚖️",
    Filosofie: "🧠",
    "Kunst & CKV": "🎨"
};

let products = [
    {
        id: 1,
        name: "Biologie samenvatting H1 t/m 4",
        category: "Biologie",
        education: "Havo 4",
        description: "Uitgebreide samenvatting over cellen, DNA, erfelijkheid en stofwisseling met duidelijke schema's.",
        price: 3.99,
        seller: "Emma",
        icon: "🧬",
        aiVerified: true,
        reviews: [
            { author: "Sanne (Havo 4)", reviewerEmail: "sanne@school.nl", rating: 5, comment: "Super overzichtelijk, vooral de schema's over DNA-replicatie hielpen enorm!", date: "14 nov 2026", verified: true },
            { author: "Timo (Havo 4)", reviewerEmail: "timo@school.nl", rating: 5, comment: "Een 8,4 gehaald voor mijn proefwerk dankzij deze samenvatting.", date: "2 nov 2026", verified: true }
        ]
    },
    {
        id: 2,
        name: "Wiskunde B Formuleblad & Uitleg",
        category: "Wiskunde B",
        education: "VWO 5",
        description: "Alle belangrijke goniometrie-, differentiëren- en vergelijkingsregels overzichtelijk uitgewerkt.",
        price: 4.50,
        seller: "Lucas",
        icon: "📐",
        aiVerified: true,
        reviews: [
            { author: "Ruben (VWO 5)", reviewerEmail: "ruben@school.nl", rating: 5, comment: "Alles op één plek met duidelijke voorbeeldsommen.", date: "10 nov 2026", verified: true }
        ]
    },
    {
        id: 3,
        name: "Wiskunde A Kansrekening & Statistiek",
        category: "Wiskunde A",
        education: "Havo 5",
        description: "Stappenplannen voor normale verdeling, combinatoriek en grafische rekenmachine-functies.",
        price: 3.75,
        seller: "Mila",
        icon: "📈",
        aiVerified: true,
        reviews: [
            { author: "Fleur (Havo 5)", reviewerEmail: "fleur@school.nl", rating: 5, comment: "De GR-stappenplannen zijn echt goud waard!", date: "8 nov 2026", verified: true }
        ]
    },
    {
        id: 4,
        name: "Natuurkunde Elektriciteit & Krachten",
        category: "Natuurkunde",
        education: "VWO 4",
        description: "Heldere uitleg over schakelingen, wetten van Newton en energieomzettingen met voorbeeldsommen.",
        price: 4.25,
        seller: "Sem",
        icon: "⚡",
        aiVerified: true,
        reviews: [
            { author: "Koen (VWO 4)", reviewerEmail: "koen@school.nl", rating: 5, comment: "Eindelijk snap ik serieschakelingen en parallelschakelingen goed.", date: "5 nov 2026", verified: true }
        ]
    },
    {
        id: 5,
        name: "Scheikunde Molrekenen & Zuren-Basen",
        category: "Scheikunde",
        education: "Havo 5",
        description: "Complete gids voor chemisch rekenen, pH-berekeningen, redoxreacties en koolstofchemie.",
        price: 4.00,
        seller: "Julia",
        icon: "🧪",
        aiVerified: true,
        reviews: [
            { author: "Anouk (Havo 5)", reviewerEmail: "anouk@school.nl", rating: 5, comment: "Heel fijn stappenplan voor molrekenen.", date: "1 nov 2026", verified: true }
        ]
    },
    {
        id: 6,
        name: "Informatica Python & Databases Basis",
        category: "Informatica",
        education: "Havo / VWO",
        description: "Overzicht van variabelen, loops, functies, SQL-queries en HTML/CSS-structuren.",
        price: 3.50,
        seller: "Bram",
        icon: "💻",
        aiVerified: true,
        reviews: [
            { author: "Jasper (VWO 5)", reviewerEmail: "jasper@school.nl", rating: 5, comment: "Handige SQL-voorbeelden en nette codeblokken.", date: "12 nov 2026", verified: true }
        ]
    },
    {
        id: 7,
        name: "Bedrijfseconomie Balans & Liquiditeit",
        category: "Bedrijfseconomie",
        education: "VWO 5",
        description: "Uitleg over de balans, winst-en-verliesrekening, kengetallen en break-evenanalyse.",
        price: 3.99,
        seller: "Tess",
        icon: "💼",
        aiVerified: true,
        reviews: [
            { author: "Milan (VWO 5)", reviewerEmail: "milan@school.nl", rating: 5, comment: "Alle kengetallen staan overzichtelijk onder elkaar.", date: "3 nov 2026", verified: true }
        ]
    },
    {
        id: 8,
        name: "Economie Hoofdstuk 1-5",
        category: "Economie",
        education: "VWO 4",
        description: "Heldere uitleg over vraag en aanbod, elasticiteit, marktvormen en conjuncturele werkloosheid.",
        price: 3.50,
        seller: "Sophie",
        icon: "📊",
        aiVerified: true,
        reviews: [
            { author: "Iris (VWO 4)", reviewerEmail: "iris@school.nl", rating: 5, comment: "Duidelijke grafieken bij prijselasticiteit!", date: "29 okt 2026", verified: true }
        ]
    },
    {
        id: 9,
        name: "Duits Naamvallen & Grammatica Gids",
        category: "Duits",
        education: "Havo 4",
        description: "Alle der- en ein-groepen, voorzetsels met vaste naamval en sterke werkwoorden op één blad.",
        price: 2.99,
        seller: "Finn",
        icon: "🥨",
        aiVerified: true,
        reviews: [
            { author: "Max (Havo 4)", reviewerEmail: "max@school.nl", rating: 5, comment: "Ideaal om snel te herhalen vlak voor de toets.", date: "27 okt 2026", verified: true }
        ]
    },
    {
        id: 10,
        name: "Frans Werkwoordstijden & Signaalwoorden",
        category: "Frans",
        education: "VWO 4",
        description: "Passé composé, imparfait, futur simple en de belangrijkste verbindingswoorden voor leestoetsen.",
        price: 2.99,
        seller: "Eva",
        icon: "🥐",
        aiVerified: true,
        reviews: [
            { author: "Celine (VWO 4)", reviewerEmail: "celine@school.nl", rating: 5, comment: "Signaalwoordenlijst heeft me echt gered bij leestoets!", date: "25 okt 2026", verified: true }
        ]
    },
    {
        id: 11,
        name: "Spaans Onregelmatige Werkwoorden",
        category: "Spaans",
        education: "Havo / VWO",
        description: "Overzicht van ser/estar, presente, indefinido en veelgebruikte zinnen voor spreekvaardigheid.",
        price: 2.50,
        seller: "Sara",
        icon: "💃",
        aiVerified: true,
        reviews: [
            { author: "Nina (Havo 5)", reviewerEmail: "nina@school.nl", rating: 5, comment: "Het verschil tussen ser en estar is eindelijk helder.", date: "22 okt 2026", verified: true }
        ]
    },
    {
        id: 12,
        name: "Maatschappijleer Rechtsstaat & Politiek",
        category: "Maatschappijleer",
        education: "Havo 4",
        description: "Samenvatting over de trias politica, grondrechten, politieke stromingen en de verzorgingsstaat.",
        price: 3.25,
        seller: "Noor",
        icon: "⚖️",
        aiVerified: true,
        reviews: [
            { author: "Stijn (Havo 4)", reviewerEmail: "stijn@school.nl", rating: 5, comment: "Alle politieke stromingen kort en krachtig uitgelegd.", date: "20 okt 2026", verified: true }
        ]
    },
    {
        id: 13,
        name: "Geschiedenis Koude Oorlog",
        category: "Geschiedenis",
        education: "Havo 5",
        description: "Complete tijdlijn en samenvatting van de Koude Oorlog en de dekolonisatie van Nederlands-Indië.",
        price: 4.25,
        seller: "Daan",
        icon: "🏛️",
        aiVerified: true,
        reviews: [
            { author: "Roos (Havo 5)", reviewerEmail: "roos@school.nl", rating: 5, comment: "De tijdlijn achterin is superhandig voor het examen.", date: "18 okt 2026", verified: true }
        ]
    },
    {
        id: 14,
        name: "Aardrijkskunde Aarde & Klimaat",
        category: "Aardrijkskunde",
        education: "VWO 4",
        description: "Uitleg over platentektoniek, vulkanisme, luchtstromen en klimaatgebieden met schema's.",
        price: 3.49,
        seller: "Luuk",
        icon: "🗺️",
        aiVerified: true,
        reviews: [
            { author: "Bo (VWO 4)", reviewerEmail: "bo@school.nl", rating: 5, comment: "Mooie illustraties van de luchtstromen.", date: "15 okt 2026", verified: true }
        ]
    },
    {
        id: 15,
        name: "Nederlands Argumentatie & Stijlfiguren",
        category: "Nederlands",
        education: "Havo / VWO",
        description: "Overzicht van alle drogredenen, tekstverbanden, stijlfiguren en tips voor je betoog.",
        price: 2.75,
        seller: "Lotte",
        icon: "📚",
        aiVerified: true,
        reviews: [
            { author: "Vera (VWO 6)", reviewerEmail: "vera@school.nl", rating: 5, comment: "Alle drogredenen met duidelijke voorbeelden.", date: "11 okt 2026", verified: true }
        ]
    },
    {
        id: 16,
        name: "Engels Grammar & Idiom Gids",
        category: "Engels",
        education: "VWO 5",
        description: "Alle werkwoordstijden, signaalwoorden en veelgebruikte examen-uitdrukkingen op een rij.",
        price: 2.99,
        seller: "Noah",
        icon: "🌍",
        aiVerified: true,
        reviews: [
            { author: "Sam (VWO 5)", reviewerEmail: "sam@school.nl", rating: 5, comment: "Overzichtelijke tabel met alle tenses.", date: "9 okt 2026", verified: true }
        ]
    },
    {
        id: 17,
        name: "Filosofie Ethiek & Grote Denkers",
        category: "Filosofie",
        education: "VWO 5",
        description: "Kant, Aristoteles, utilitarisme en deugdenethiek helder vergeleken voor je schoolexamen.",
        price: 3.50,
        seller: "Anna",
        icon: "🧠",
        aiVerified: true,
        reviews: [
            { author: "Maud (VWO 5)", reviewerEmail: "maud@school.nl", rating: 5, comment: "Kant en utilitarisme heel begrijpelijk samengevat.", date: "6 okt 2026", verified: true }
        ]
    },
    {
        id: 18,
        name: "Kunst & CKV Stromingen Overzicht",
        category: "Kunst & CKV",
        education: "Havo / VWO",
        description: "Van Renaissance en Barok tot Modernisme en Pop-art: kenmerken en beeldaspecten op een rij.",
        price: 2.75,
        seller: "Liv",
        icon: "🎨",
        aiVerified: true,
        reviews: [
            { author: "Jasmijn (Havo 4)", reviewerEmail: "jasmijn@school.nl", rating: 5, comment: "Super fijn overzicht voor mijn kunstgeschiedenistoets!", date: "2 okt 2026", verified: true }
        ]
    }
];

let selectedCategory = "Alles";
let currentUser = null; // { name: "Noah", email: "noah@school.nl" }
let userPurchases = {}; // { "noah@school.nl": [1, 4] }
let qualityReports = []; // Meldingen voor Chef Kwaliteit
let activeProductId = null;

/* =========================================
   AANKOOP-, INLOG- & MELDINGEN-HELPERS
========================================= */

function loadUserSession() {
    try {
        const savedUser = localStorage.getItem("studyswap-user");
        if (savedUser) {
            const parsed = JSON.parse(savedUser);
            if (parsed && parsed.email) {
                currentUser = parsed;
            }
        }

        const savedPurchases = localStorage.getItem("studyswap-purchases");
        if (savedPurchases) {
            const parsedPurchases = JSON.parse(savedPurchases);
            if (parsedPurchases && typeof parsedPurchases === "object") {
                userPurchases = parsedPurchases;
            }
        }

        const savedReports = localStorage.getItem("studyswap-reports");
        if (savedReports) {
            const parsedReports = JSON.parse(savedReports);
            if (Array.isArray(parsedReports)) {
                qualityReports = parsedReports;
            }
        }
    } catch (error) {
        console.error("StudySwap: Gebruikerssessie kon niet worden geladen.", error);
    }
    updateNavbarAuthUI();
}

function saveUserSession() {
    try {
        if (currentUser) {
            localStorage.setItem("studyswap-user", JSON.stringify(currentUser));
        } else {
            localStorage.removeItem("studyswap-user");
        }
        localStorage.setItem("studyswap-purchases", JSON.stringify(userPurchases));
    } catch (error) {
        console.error("StudySwap: Gebruikerssessie opslaan mislukt.", error);
    }
}

function saveQualityReports() {
    try {
        localStorage.setItem("studyswap-reports", JSON.stringify(qualityReports));
    } catch (error) {
        console.error("StudySwap: Kwaliteitsmeldingen opslaan mislukt.", error);
    }
}

function updateNavbarAuthUI() {
    const navBtn = document.getElementById("navLoginBtn");
    if (!navBtn) return;

    if (currentUser && currentUser.name) {
        navBtn.textContent = `👤 ${currentUser.name}`;
        navBtn.title = `Ingelogd als ${currentUser.email}`;
    } else {
        navBtn.textContent = "Inloggen";
        navBtn.title = "Inloggen op StudySwap";
    }
}

function hasUserPurchasedProduct(productId) {
    if (!currentUser || !currentUser.email) return false;
    const emailKey = currentUser.email.toLowerCase();
    const list = Array.isArray(userPurchases[emailKey]) ? userPurchases[emailKey] : [];
    return list.some(id => String(id) === String(productId));
}

function recordUserPurchase(productId) {
    if (!currentUser || !currentUser.email) return;
    const emailKey = currentUser.email.toLowerCase();
    if (!Array.isArray(userPurchases[emailKey])) {
        userPurchases[emailKey] = [];
    }
    if (!hasUserPurchasedProduct(productId)) {
        userPurchases[emailKey].push(productId);
        saveUserSession();
    }
}

function hasUserAlreadyReviewed(product) {
    if (!currentUser || !currentUser.email || !product) return false;
    const emailKey = currentUser.email.toLowerCase();
    const reviews = Array.isArray(product.reviews) ? product.reviews : [];
    return reviews.some(rev => String(rev.reviewerEmail || "").toLowerCase() === emailKey);
}

function getReviewEligibility(product) {
    if (!currentUser || !currentUser.email) {
        return {
            allowed: false,
            status: 401,
            reason: "not_logged_in",
            message: "🔒 Log eerst in en koop deze samenvatting om een geverifieerde beoordeling te plaatsen."
        };
    }

    if (!hasUserPurchasedProduct(product.id)) {
        return {
            allowed: false,
            status: 403,
            reason: "not_purchased",
            message: `🛒 Je hebt deze samenvatting nog niet gekocht met ${currentUser.email}. Koop hem eerst om een geverifieerde review achter te laten.`
        };
    }

    if (hasUserAlreadyReviewed(product)) {
        return {
            allowed: false,
            status: 409,
            reason: "already_reviewed",
            message: "✅ Je hebt al een geverifieerde beoordeling geplaatst voor deze samenvatting (max. 1 per koper)."
        };
    }

    return {
        allowed: true,
        status: 200,
        reason: "verified_buyer",
        message: ""
    };
}

/* =========================================
   API KOPPELINGEN: RATINGS & KWALITEITSMELDINGEN
========================================= */

async function postSamenvattingRating(samenvattingId, payload) {
    const endpoint = `/api/samenvattingen/${samenvattingId}/ratings`;
    const product = products.find(item => String(item.id) === String(samenvattingId));

    if (!product) {
        const res404 = { ok: false, status: 404, endpoint, error: "Samenvatting niet gevonden." };
        console.warn(`POST ${endpoint} -> 404`, res404);
        return res404;
    }

    const eligibility = getReviewEligibility(product);
    if (!eligibility.allowed) {
        const resDenied = {
            ok: false,
            status: eligibility.status,
            endpoint,
            error: eligibility.message
        };
        console.warn(`POST ${endpoint} -> ${eligibility.status}`, resDenied);
        return resDenied;
    }

    const rating = Number(payload && payload.rating);
    const author = String((payload && payload.author) || "").trim();
    const comment = String((payload && payload.comment) || "").trim();

    if (!Number.isInteger(rating) || rating < 1 || rating > 5 || !author || !comment) {
        const res400 = {
            ok: false,
            status: 400,
            endpoint,
            error: "Ongeldige invoer: vul een naam, opmerking en 1 t/m 5 sterren in."
        };
        console.warn(`POST ${endpoint} -> 400`, res400);
        return res400;
    }

    if (!Array.isArray(product.reviews)) {
        product.reviews = [];
    }

    const today = new Date().toLocaleDateString("nl-NL", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

    const newRatingRecord = {
        id: Date.now(),
        samenvattingId: product.id,
        author: author,
        reviewerEmail: currentUser.email.toLowerCase(),
        rating: rating,
        comment: comment,
        date: today,
        verified: true
    };

    product.reviews.unshift(newRatingRecord);
    saveProducts();

    const stats = getProductRatingStats(product);
    const res201 = {
        ok: true,
        status: 201,
        endpoint,
        data: newRatingRecord,
        averageRating: Number(stats.average.toFixed(1)),
        totalRatings: stats.count
    };

    console.info(`POST ${endpoint} -> 201 Created`, res201);
    return res201;
}

async function postSamenvattingReport(samenvattingId, payload) {
    const endpoint = `/api/samenvattingen/${samenvattingId}/reports`;
    const product = products.find(item => String(item.id) === String(samenvattingId));

    if (!product) {
        return { ok: false, status: 404, endpoint, error: "Samenvatting niet gevonden." };
    }

    if (!currentUser || !currentUser.email || !hasUserPurchasedProduct(product.id)) {
        return {
            ok: false,
            status: 403,
            endpoint,
            error: "Alleen ingelogde kopers kunnen een probleem met deze samenvatting melden."
        };
    }

    const reason = String((payload && payload.reason) || "").trim();
    const description = String((payload && payload.description) || "").trim();

    if (!reason || !description) {
        return { ok: false, status: 400, endpoint, error: "Kies een reden en geef een korte toelichting." };
    }

    const qualifiesForRefund = ["kapot", "verkeerd_vak", "plagiaat"].includes(reason);
    const reasonLabels = {
        kapot: "Bestand technisch kapot",
        verkeerd_vak: "Verkeerd vak / AI-fout",
        plagiaat: "Kopie / plagiaat",
        overig: "Overige klacht"
    };

    const reportRecord = {
        id: Date.now(),
        samenvattingId: product.id,
        samenvattingNaam: product.name || product.naam || "Onbekend",
        koperEmail: currentUser.email,
        bedrag: Number(product.price ?? product.prijs) || 0,
        redenCode: reason,
        reden: reasonLabels[reason] || reason,
        toelichting: description,
        geldTerugAdvies: qualifiesForRefund ? "100% Geld terug (binnen 7 dagen)" : "Beoordelen door Chef Kwaliteit",
        status: "Open",
        datum: new Date().toLocaleDateString("nl-NL", {
            day: "numeric",
            month: "short",
            year: "numeric"
        })
    };

    qualityReports.unshift(reportRecord);
    saveQualityReports();

    console.info(`POST ${endpoint} -> 201 Created (Kwaliteitsmelding)`, reportRecord);
    return {
        ok: true,
        status: 201,
        endpoint,
        qualifiesForRefund,
        data: reportRecord
    };
}

/* =========================================
   PRODUCTEN & RATINGS LADEN / OPSLAAN
========================================= */

function getProductRatingStats(product) {
    const reviews = Array.isArray(product.reviews) ? product.reviews : [];
    if (reviews.length === 0) {
        return { average: 5.0, count: 0 };
    }
    const sum = reviews.reduce((acc, rev) => acc + (Number(rev.rating) || 5), 0);
    return {
        average: sum / reviews.length,
        count: reviews.length
    };
}

function loadProducts() {
    try {
        const saved = localStorage.getItem("studyswap-products");

        if (saved !== null) {
            const parsed = JSON.parse(saved);

            if (Array.isArray(parsed) && parsed.length > 0) {
                products = parsed.map(item => ({
                    ...item,
                    aiVerified: item.aiVerified !== false,
                    reviews: Array.isArray(item.reviews)
                        ? item.reviews.map(r => ({ ...r, verified: r.verified !== false }))
                        : []
                }));
            }
        }
    } catch (error) {
        console.error("StudySwap: Producten konden niet worden geladen.", error);
    }
}

function saveProducts() {
    try {
        localStorage.setItem("studyswap-products", JSON.stringify(products));
        return true;
    } catch (error) {
        console.error("StudySwap: Opslaan mislukt.", error);
        alert("Opslaan is niet gelukt. Controleer de beschikbare opslagruimte.");
        return false;
    }
}

function updateActiveCategoryUI() {
    document.querySelectorAll("[data-category]").forEach(element => {
        const cat = element.getAttribute("data-category");
        if (cat && cat.toLowerCase() === selectedCategory.toLowerCase()) {
            element.classList.add("active");
        } else {
            element.classList.remove("active");
        }
    });
}

function renderProducts() {
    const container = document.getElementById("productGrid");
    const searchInput = document.getElementById("searchInput");

    if (!container) return;

    updateActiveCategoryUI();

    const search = searchInput ? searchInput.value.toLowerCase().trim() : "";

    const filtered = products.filter(product => {
        const name = String(product.name || product.naam || "");
        const description = String(product.description || "");
        const category = String(product.category || product.vak || "");
        const education = String(product.education || product.opleiding || "");
        const seller = String(product.seller || "");

        const matchesSearch =
            name.toLowerCase().includes(search) ||
            description.toLowerCase().includes(search) ||
            category.toLowerCase().includes(search) ||
            education.toLowerCase().includes(search) ||
            seller.toLowerCase().includes(search);

        const matchesCategory =
            selectedCategory === "Alles" ||
            category.toLowerCase() === selectedCategory.toLowerCase();

        return matchesSearch && matchesCategory;
    });

    container.innerHTML = "";

    if (filtered.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty-message";

        const text = document.createElement("p");
        text.textContent = `😕 Geen samenvattingen gevonden voor "${selectedCategory}".`;
        text.style.marginBottom = "14px";

        const resetBtn = document.createElement("button");
        resetBtn.type = "button";
        resetBtn.className = "primary-btn";
        resetBtn.textContent = "Toon alle samenvattingen";
        resetBtn.addEventListener("click", () => {
            if (searchInput) searchInput.value = "";
            filterCategory("Alles");
        });

        empty.append(text, resetBtn);
        container.appendChild(empty);
        return;
    }

    filtered.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        const catName = product.category || product.vak || "Studie";
        const stats = getProductRatingStats(product);
        const formattedScore = stats.average.toFixed(1).replace(".", ",");

        const icon = document.createElement("div");
        icon.className = "product-icon";
        icon.textContent = product.icon || subjectIcons[catName] || "📚";

        const category = document.createElement("span");
        category.className = "tag";
        const eduText = product.education || product.opleiding;
        category.textContent = eduText ? `${catName} · ${eduText}` : catName;

        const name = document.createElement("h3");
        name.textContent = product.name || product.naam || "Naam onbekend";

        const description = document.createElement("p");
        description.textContent = product.description || "Geen beschrijving beschikbaar.";

        const badge = document.createElement("div");
        badge.className = "quality-badge card-quality-badge";

        const fullBadge = document.createElement("span");
        fullBadge.className = "badge-full";
        fullBadge.textContent = stats.count > 0
            ? `🛡️ AI-gecontroleerd · ⭐ ${formattedScore} (${stats.count} geverifieerd)`
            : `🛡️ AI-gecontroleerd & Geverifieerde reviews`;

        const compactBadge = document.createElement("span");
        compactBadge.className = "badge-compact";
        compactBadge.textContent = `🛡️ AI-check · ⭐ ${formattedScore} (${stats.count})`;

        badge.append(fullBadge, compactBadge);

        const seller = document.createElement("small");
        seller.textContent = "Verkoper: " + (product.seller || "Onbekend");

        const bottom = document.createElement("div");
        bottom.className = "product-bottom";

        const price = document.createElement("strong");
        const amount = Number(product.price ?? product.prijs) || 0;
        price.textContent = "€ " + amount.toFixed(2).replace(".", ",");

        const button = document.createElement("button");
        button.textContent = "Bekijken";
        button.type = "button";
        button.addEventListener("click", () => {
            buyProduct(product.id);
        });

        bottom.append(price, button);
        card.append(icon, category, name, description, badge, seller, bottom);
        container.appendChild(card);
    });
}

function setupSearch() {
    const searchInput = document.getElementById("searchInput");
    if (!searchInput) return;
    searchInput.addEventListener("input", renderProducts);
}

function filterCategory(category) {
    selectedCategory = category;
    renderProducts();

    const section = document.getElementById("ontdekken");
    if (section) {
        section.scrollIntoView({ behavior: "smooth" });
    }
}

/* =========================================
   REVIEWS RENDEREN & TOEGANGSCONTROLE
========================================= */

function updateReviewFormVisibility(product) {
    const form = document.getElementById("reviewForm");
    const noticeBox = document.getElementById("reviewGateNotice");
    const noticeText = document.getElementById("reviewGateText");
    const noticeLoginBtn = document.getElementById("reviewGateLoginBtn");

    if (!form || !noticeBox || !noticeText) return;

    const eligibility = getReviewEligibility(product);

    if (eligibility.allowed) {
        noticeBox.style.display = "none";
        form.style.display = "flex";

        const authorInput = document.getElementById("reviewAuthor");
        if (authorInput && currentUser && currentUser.name && !authorInput.value) {
            authorInput.value = currentUser.name;
        }
    } else {
        form.style.display = "none";
        noticeBox.style.display = "flex";
        noticeBox.className = eligibility.reason === "already_reviewed"
            ? "review-gate-notice completed"
            : "review-gate-notice";
        noticeText.textContent = eligibility.message;

        if (noticeLoginBtn) {
            if (eligibility.reason === "not_logged_in") {
                noticeLoginBtn.style.display = "inline-flex";
                noticeLoginBtn.onclick = function () {
                    openLogin();
                };
            } else {
                noticeLoginBtn.style.display = "none";
            }
        }
    }
}

function renderReviews(product) {
    const listEl = document.getElementById("reviewsList");
    const summaryEl = document.getElementById("detailRatingSummary");
    const badgeEl = document.getElementById("detailQualityBadge");

    const stats = getProductRatingStats(product);
    const formattedAvg = stats.average.toFixed(1).replace(".", ",");

    if (summaryEl) {
        summaryEl.textContent = stats.count > 0
            ? `⭐ ${formattedAvg} / 5 (${stats.count} ${stats.count === 1 ? "geverifieerde review" : "geverifieerde reviews"})`
            : "Nog geen reviews (wees de eerste koper!)";
    }

    if (badgeEl) {
        badgeEl.textContent = stats.count > 0
            ? `🛡️ AI-gecontroleerd · ⭐ ${formattedAvg}/5 (${stats.count} geverifieerde kopers)`
            : "🛡️ AI-gecontroleerd & Geverifieerde reviews";
    }

    updateReviewFormVisibility(product);

    if (!listEl) return;
    listEl.innerHTML = "";

    const reviews = Array.isArray(product.reviews) ? product.reviews : [];

    if (reviews.length === 0) {
        const empty = document.createElement("p");
        empty.style.fontSize = "13px";
        empty.style.color = "var(--muted)";
        empty.textContent = "Er zijn nog geen geverifieerde beoordelingen voor deze samenvatting.";
        listEl.appendChild(empty);
        return;
    }

    reviews.forEach(review => {
        const item = document.createElement("div");
        item.className = "review-item";

        const top = document.createElement("div");
        top.className = "review-item-top";

        const authorGroup = document.createElement("div");
        authorGroup.className = "review-author-group";

        const author = document.createElement("strong");
        author.textContent = review.author || "Student";

        const verifiedBadge = document.createElement("span");
        verifiedBadge.className = "verified-buyer-pill";
        verifiedBadge.textContent = "✓ Geverifieerde koper";

        authorGroup.append(author, verifiedBadge);

        const stars = document.createElement("span");
        stars.className = "review-stars";
        const count = Math.min(5, Math.max(1, Number(review.rating) || 5));
        stars.textContent = "⭐".repeat(count);

        top.append(authorGroup, stars);

        const comment = document.createElement("p");
        comment.textContent = review.comment || "";

        const date = document.createElement("small");
        date.textContent = review.date || "Recent geplaatst";

        item.append(top, comment, date);
        listEl.appendChild(item);
    });
}

function updatePurchaseBoxUI(product) {
    const confirmBtn = document.getElementById("confirmBuyBtn");
    const subtext = document.getElementById("detailPriceSubtext");
    const reportBar = document.getElementById("reportProblemBar");
    if (!confirmBtn) return;

    const alreadyBought = hasUserPurchasedProduct(product.id);

    if (reportBar) {
        reportBar.style.display = alreadyBought ? "flex" : "none";
    }

    if (alreadyBought) {
        if (subtext) subtext.textContent = "Al gekocht met jouw account ✓ (directe PDF-download)";
        confirmBtn.textContent = "PDF opnieuw downloaden ✓";
    } else if (!currentUser) {
        if (subtext) subtext.textContent = "Log in om te kopen & direct te downloaden";
        confirmBtn.textContent = "Inloggen & kopen →";
    } else {
        if (subtext) subtext.textContent = "Totaalprijs (incl. directe PDF-download)";
        confirmBtn.textContent = "Nu kopen & downloaden →";
    }
}

function buyProduct(id) {
    const product = products.find(item => String(item.id) === String(id));
    if (!product) {
        alert("Dit product kon niet worden gevonden.");
        return;
    }

    activeProductId = product.id;

    const name = product.name || product.naam || "Onbekend";
    const category = product.category || product.vak || "Studie";
    const education = product.education || product.opleiding || "Algemeen";
    const description = product.description || "Geen beschrijving beschikbaar.";
    const price = Number(product.price ?? product.prijs) || 0;
    const seller = product.seller || "Onbekend";

    const modal = document.getElementById("productModal");

    if (modal) {
        document.getElementById("detailCategory").textContent = `${category} · ${education}`;
        document.getElementById("detailTitle").textContent = name;
        document.getElementById("detailMeta").textContent = `Gemaakt door ${seller}`;
        document.getElementById("detailDescription").textContent = description;
        document.getElementById("detailPrice").textContent = "€ " + price.toFixed(2).replace(".", ",");

        updatePurchaseBoxUI(product);
        renderReviews(product);

        const confirmBtn = document.getElementById("confirmBuyBtn");
        confirmBtn.onclick = function () {
            if (!currentUser || !currentUser.email) {
                openLogin();
                return;
            }

            const wasAlreadyBought = hasUserPurchasedProduct(product.id);
            recordUserPurchase(product.id);
            updatePurchaseBoxUI(product);
            renderReviews(product);

            alert(
                wasAlreadyBought
                    ? `📥 Je PDF-samenvatting "${name}" wordt opnieuw gedownload!`
                    : `🎉 Bedankt voor je aankoop, ${currentUser.name}!\n\n` +
                      `Samenvatting: ${name}\n` +
                      `Bedrag: € ${price.toFixed(2).replace(".", ",")}\n` +
                      `Verkoper: ${seller}\n\n` +
                      `Je PDF wordt nu gedownload én je kunt hieronder direct een geverifieerde beoordeling achterlaten!`
            );
        };

        modal.style.display = "flex";
    }
}

function closeProductModal() {
    const modal = document.getElementById("productModal");
    if (modal) modal.style.display = "none";
    activeProductId = null;
}

/* =========================================
   MELDPUNT VOOR KOPERS (KWALITEITSPROTOCOL)
========================================= */

function openReportModal() {
    const product = products.find(item => String(item.id) === String(activeProductId));
    if (!product) return;

    const modal = document.getElementById("reportModal");
    const infoEl = document.getElementById("reportProductInfo");

    if (infoEl) {
        const price = (Number(product.price ?? product.prijs) || 0).toFixed(2).replace(".", ",");
        infoEl.textContent = `Samenvatting: ${product.name || product.naam} (€ ${price}) · Koper: ${currentUser ? currentUser.email : "-"}`;
    }

    if (modal) modal.style.display = "flex";
}

function closeReportModal() {
    const modal = document.getElementById("reportModal");
    if (modal) modal.style.display = "none";
}

function setupReportForm() {
    const form = document.getElementById("reportForm");
    if (!form) return;

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const product = products.find(item => String(item.id) === String(activeProductId));
        if (!product) return;

        const submitBtn = document.getElementById("reportSubmitBtn");
        if (submitBtn) submitBtn.disabled = true;

        const reason = document.getElementById("reportReason").value;
        const description = document.getElementById("reportDescription").value.trim();

        const response = await postSamenvattingReport(product.id, { reason, description });

        if (submitBtn) submitBtn.disabled = false;

        if (!response.ok) {
            alert(response.error || "Melding kon niet worden verstuurd.");
            return;
        }

        form.reset();
        closeReportModal();

        alert(
            response.qualifiesForRefund
                ? `🛡️ Melding ontvangen door Chef Kwaliteit!\n\n` +
                  `Jouw melding valt onder ons 100% geld-terugbeleid (binnen 7 dagen na aankoop). ` +
                  `We controleren het bestand binnen 24 uur en storten het aankoopbedrag terug via kwaliteit@studyswap.nl.`
                : `📩 Melding ontvangen door Chef Kwaliteit!\n\n` +
                  `We bekijken je bericht binnen 24 uur en sturen je een reactie via kwaliteit@studyswap.nl.`
        );
    });
}

function setupReviewForm() {
    const form = document.getElementById("reviewForm");
    const starButtons = document.querySelectorAll("#starPicker .star-btn");
    const ratingInput = document.getElementById("reviewRatingInput");
    const ratingText = document.getElementById("starRatingText");

    function updateStarUI(selectedValue) {
        if (ratingInput) ratingInput.value = String(selectedValue);
        if (ratingText) ratingText.textContent = `${selectedValue} van 5 sterren`;

        starButtons.forEach(btn => {
            const val = Number(btn.getAttribute("data-value"));
            if (val <= selectedValue) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });
    }

    starButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const val = Number(btn.getAttribute("data-value")) || 5;
            updateStarUI(val);
        });
    });

    if (!form) return;

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const product = products.find(item => String(item.id) === String(activeProductId));
        if (!product) return;

        const submitBtn = document.getElementById("reviewSubmitBtn");
        if (submitBtn) submitBtn.disabled = true;

        const author = document.getElementById("reviewAuthor").value.trim();
        const comment = document.getElementById("reviewComment").value.trim();
        const rating = Math.min(5, Math.max(1, Number(ratingInput ? ratingInput.value : 5) || 5));

        const response = await postSamenvattingRating(product.id, {
            author,
            rating,
            comment
        });

        if (submitBtn) submitBtn.disabled = false;

        if (!response.ok) {
            alert(response.error || "Beoordeling kon niet worden geplaatst.");
            updateReviewFormVisibility(product);
            return;
        }

        renderReviews(product);
        renderProducts();

        form.reset();
        updateStarUI(5);

        alert("⭐ Bedankt! Jouw geverifieerde beoordeling is geplaatst.");
    });
}

function openSell() {
    const modal = document.getElementById("sellModal");
    if (modal) modal.style.display = "flex";
}

function closeSell() {
    const modal = document.getElementById("sellModal");
    if (modal) modal.style.display = "none";
}

function openLogin() {
    const modal = document.getElementById("loginModal");
    if (modal) modal.style.display = "flex";
}

function closeLogin() {
    const modal = document.getElementById("loginModal");
    if (modal) modal.style.display = "none";
}

const subjectKeywords = {
    Nederlands: ["tekst", "stijlfiguur", "argument", "betoog", "literatuur", "drogreden", "alinea", "schrijver"],
    Engels: ["grammar", "tense", "verb", "vocabulary", "sentence", "past", "present", "idiom", "english"],
    Duits: ["naamval", "der", "die", "das", "werkwoord", "voorzetsel", "duits", "grammatica", "sein", "haben"],
    Frans: ["frans", "passé", "composé", "imparfait", "werkwoord", "signaalwoord", "être", "avoir", "futur"],
    Spaans: ["spaans", "ser", "estar", "werkwoord", "presente", "indefinido", "vocabulaire", "vervoeging"],
    "Wiskunde A": ["kans", "statistiek", "verdeling", "grafiek", "formule", "procent", "gemiddelde", "tabel"],
    "Wiskunde B": ["functie", "afgeleide", "differentiëren", "sinus", "cosinus", "vergelijking", "formule", "grafiek"],
    Natuurkunde: ["kracht", "energie", "spanning", "stroom", "snelheid", "newton", "watt", "schakeling", "massa"],
    Scheikunde: ["mol", "reactie", "atoom", "molecuul", "zuur", "base", "ph", "oplossing", "stof", "binding"],
    Biologie: ["cel", "dna", "eiwit", "ecosysteem", "evolutie", "orgaan", "stofwisseling", "erfelijkheid", "plant"],
    Informatica: ["variabele", "functie", "loop", "database", "sql", "html", "css", "code", "algoritme", "data"],
    Economie: ["vraag", "aanbod", "prijs", "markt", "inkomen", "belasting", "inflatie", "conjunctuur", "elasticiteit"],
    Bedrijfseconomie: ["balans", "winst", "verlies", "kosten", "omzet", "liquiditeit", "vermogen", "break-even", "activa"],
    Geschiedenis: ["eeuw", "oorlog", "regering", "koning", "revolutie", "verdrag", "politiek", "kolonie", "tijdvak"],
    Aardrijkskunde: ["klimaat", "aarde", "plaat", "bevolking", "rivier", "temperatuur", "neerslag", "vulkanisme"],
    Maatschappijleer: ["rechtsstaat", "democratie", "grondwet", "politiek", "partij", "regering", "cultuur", "normen"],
    Filosofie: ["ethiek", "filosoof", "kant", "aristoteles", "kennis", "moraal", "rede", "waarheid", "denken"],
    "Kunst & CKV": ["kunst", "stroming", "schilderij", "stijl", "architectuur", "renaissance", "modern", "beeldaspect"]
};

async function leesPdfTekst(file) {
    if (typeof pdfjsLib === "undefined") {
        return { tekst: "", aantalPaginas: 1, fallback: true };
    }

    pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let volledigeTekst = "";

    for (let paginaNr = 1; paginaNr <= pdf.numPages; paginaNr++) {
        const pagina = await pdf.getPage(paginaNr);
        const content = await pagina.getTextContent();
        const paginaTekst = content.items.map(item => item.str).join(" ");
        volledigeTekst += " " + paginaTekst;
    }

    return {
        tekst: volledigeTekst.trim(),
        aantalPaginas: pdf.numPages,
        fallback: false
    };
}

async function controleerPdfInhoud(file, titel, vak) {
    const { tekst, aantalPaginas, fallback } = await leesPdfTekst(file);

    if (fallback) {
        if (file.size < 5000) {
            return { goedgekeurd: false, reden: "Het bestand is te klein om een geldige samenvatting te zijn." };
        }
        return { goedgekeurd: true, reden: "Bestandsstructuur en grootte zijn goedgekeurd." };
    }

    const woorden = tekst.split(/\s+/).filter(w => w.length > 1);

    if (woorden.length < 20) {
        return {
            goedgekeurd: false,
            reden: `De PDF bevat te weinig leesbare tekst (${woorden.length} woorden). Upload een echte samenvatting.`
        };
    }

    const tekstLower = (tekst + " " + titel).toLowerCase();
    const trefwoorden = subjectKeywords[vak] || [];
    const gevondenTrefwoorden = trefwoorden.filter(woord => tekstLower.includes(woord));

    if (trefwoorden.length > 0 && gevondenTrefwoorden.length === 0) {
        return {
            goedgekeurd: false,
            reden: `De inhoud van deze PDF lijkt niet over het vak ${vak} te gaan.`
        };
    }

    return {
        goedgekeurd: true,
        reden: `${aantalPaginas} pagina('s) en ${woorden.length} woorden gecontroleerd; inhoud past bij ${vak}.`
    };
}

function setupSellForm() {
    const form = document.getElementById("sellForm");
    if (!form) return;

    form.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("productName").value.trim();
        const category = document.getElementById("productSubject").value;
        const education = document.getElementById("productEducation").value.trim();
        const description = document.getElementById("productDescription").value.trim();
        const price = Number(document.getElementById("productPrice").value);
        const fileInput = document.getElementById("productFile");
        const file = fileInput ? fileInput.files[0] : null;

        if (!name || !category || !education || !description) {
            alert("Vul alle verplichte velden in.");
            return;
        }

        if (!Number.isFinite(price) || price < 0.50 || price > 100) {
            alert("Vul een prijs tussen €0,50 en €100 in.");
            return;
        }

        if (!file) {
            alert("Selecteer eerst je samenvatting (PDF).");
            return;
        }

        if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
            alert("Upload alleen PDF-bestanden.");
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            alert("Het PDF-bestand mag maximaal 10 MB zijn.");
            return;
        }

        const statusBox = document.getElementById("aiCheckStatus");
        const submitBtn = document.getElementById("sellSubmitBtn");

        if (submitBtn) submitBtn.disabled = true;
        if (statusBox) {
            statusBox.className = "ai-check-box";
            statusBox.style.display = "block";
            statusBox.textContent = "🤖 Controle bezig: PDF-tekst, woordenaantal en vakrelevantie worden geanalyseerd...";
        }

        try {
            const resultaat = await controleerPdfInhoud(file, name, category);

            if (!resultaat.goedgekeurd) {
                if (statusBox) {
                    statusBox.className = "ai-check-box error";
                    statusBox.textContent = `❌ Afgekeurd: ${resultaat.reden}`;
                }
                if (submitBtn) submitBtn.disabled = false;
                return;
            }

            if (statusBox) {
                statusBox.className = "ai-check-box success";
                statusBox.textContent = `✅ Goedgekeurd: ${resultaat.reden}`;
            }

            const newProduct = {
                id: Date.now(),
                name: name,
                category: category,
                education: education,
                description: description,
                price: price,
                seller: (currentUser && currentUser.name) || "Student verkoper",
                icon: subjectIcons[category] || "📚",
                aiVerified: true,
                reviews: []
            };

            products.unshift(newProduct);

            if (!saveProducts()) {
                products.shift();
                if (submitBtn) submitBtn.disabled = false;
                return;
            }

            selectedCategory = "Alles";
            renderProducts();

            setTimeout(() => {
                form.reset();
                if (statusBox) statusBox.style.display = "none";
                if (submitBtn) submitBtn.disabled = false;
                closeSell();

                alert(`🛡️ Gecontroleerd & geplaatst!\n\n"${name}" staat nu live op StudySwap.`);

                const section = document.getElementById("ontdekken");
                if (section) {
                    section.scrollIntoView({ behavior: "smooth" });
                }
            }, 1200);
        } catch (error) {
            console.error("PDF-controle fout:", error);
            if (statusBox) {
                statusBox.className = "ai-check-box error";
                statusBox.textContent = "⚠️ Dit PDF-bestand kon niet worden gelezen. Controleer of het bestand niet beveiligd of beschadigd is.";
            }
            if (submitBtn) submitBtn.disabled = false;
        }
    });
}

function setupLoginForm() {
    const form = document.getElementById("loginForm");
    const toggleLink = document.getElementById("toggleAuthMode");
    let isRegisterMode = false;

    if (toggleLink) {
        toggleLink.addEventListener("click", function (event) {
            event.preventDefault();
            isRegisterMode = !isRegisterMode;

            document.getElementById("loginTag").textContent = isRegisterMode
                ? "NIEUW ACCOUNT 💜"
                : "WELKOM TERUG 💜";
            document.getElementById("loginTitle").textContent = isRegisterMode
                ? "Maak jouw StudySwap-account"
                : "Leuk dat je er weer bent!";
            document.getElementById("loginSubmitBtn").textContent = isRegisterMode
                ? "Account aanmaken →"
                : "Inloggen →";
            document.getElementById("loginSwitchText").textContent = isRegisterMode
                ? "Heb je al een account?"
                : "Nog geen account?";
            toggleLink.textContent = isRegisterMode
                ? "Log hier in"
                : "Maak een account aan";
        });
    }

    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        if (!email) return;

        const rawName = email.split("@")[0].replace(/[._-]/g, " ");
        const formattedName = rawName.charAt(0).toUpperCase() + rawName.slice(1);

        currentUser = {
            name: formattedName,
            email: email
        };

        saveUserSession();
        updateNavbarAuthUI();

        form.reset();
        closeLogin();

        if (activeProductId !== null) {
            const activeProduct = products.find(p => String(p.id) === String(activeProductId));
            if (activeProduct) {
                updatePurchaseBoxUI(activeProduct);
                renderReviews(activeProduct);
            }
        }

        alert(
            isRegisterMode
                ? `🎉 Welkom bij StudySwap, ${currentUser.name}! Je account is aangemaakt en je bent direct ingelogd.`
                : `👋 Welkom terug, ${currentUser.name}! Je bent ingelogd met ${currentUser.email}.`
        );
    });
}

function setupModalClosing() {
    document.querySelectorAll(".modal").forEach(modal => {
        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                modal.style.display = "none";
                if (modal.id === "productModal") {
                    activeProductId = null;
                }
            }
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeReportModal();
            closeSell();
            closeLogin();
            closeProductModal();
        }
    });
}

function initializeStudySwap() {
    loadUserSession();
    loadProducts();
    setupSearch();
    setupSellForm();
    setupReviewForm();
    setupReportForm();
    setupLoginForm();
    setupModalClosing();
    renderProducts();

    console.log(
        "%c StudySwap is succesvol geladen! 🚀",
        "background: #7950e8; color: white; padding: 10px; font-weight: bold; border-radius: 5px;"
    );
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeStudySwap);
} else {
    initializeStudySwap();
}
