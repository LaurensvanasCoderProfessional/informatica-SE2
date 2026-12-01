console.log("StudySwap tests gestart");

console.assert(typeof renderProducts === "function", "❌ Productweergave bestaat niet");
console.assert(typeof filterCategory === "function", "❌ Categoriefilter bestaat niet");
console.assert(typeof openSell === "function", "❌ Verkoopformulier bestaat niet");
console.assert(typeof closeSell === "function", "❌ Sluiten verkoopformulier bestaat niet");
console.assert(typeof openLogin === "function", "❌ Loginfunctie bestaat niet");
console.assert(typeof buyProduct === "function", "❌ Koopfunctie bestaat niet");
console.assert(typeof saveProducts === "function", "❌ Opslagfunctie bestaat niet");
console.assert(typeof loadProducts === "function", "❌ Laadfunctie bestaat niet");
console.assert(typeof renderReviews === "function", "❌ Reviewweergave bestaat niet");
console.assert(typeof getReviewEligibility === "function", "❌ Review-verificatiefunctie bestaat niet");
console.assert(typeof hasUserPurchasedProduct === "function", "❌ Aankoopcontrole bestaat niet");
console.assert(typeof postSamenvattingRating === "function", "❌ API-koppeling POST /api/samenvattingen/{id}/ratings ontbreekt");
console.assert(typeof openReportModal === "function", "❌ Meldpuntfunctie ontbreekt");
console.assert(typeof postSamenvattingReport === "function", "❌ API-koppeling POST /api/samenvattingen/{id}/reports ontbreekt");

console.assert(Array.isArray(products), "❌ Producten moeten een array zijn");
console.assert(products.length > 0, "❌ Er zijn geen producten beschikbaar");

products.forEach((product, index) => {
    console.assert(
        (product.name || product.naam) && typeof (product.name || product.naam) === "string",
        `❌ Product ${index + 1} heeft geen geldige naam`
    );
    console.assert(
        typeof (product.price ?? product.prijs) === "number" && (product.price ?? product.prijs) > 0,
        `❌ Product ${index + 1} heeft geen geldige prijs`
    );
    console.assert(
        product.category || product.vak,
        `❌ Product ${index + 1} heeft geen categorie`
    );
    console.assert(
        Array.isArray(product.reviews),
        `❌ Product ${index + 1} heeft geen geldige reviews-lijst`
    );
});

console.assert(document.getElementById("productGrid"), "❌ Productenoverzicht ontbreekt (#productGrid)");
console.assert(document.getElementById("sellForm"), "❌ Verkoopformulier ontbreekt (#sellForm)");
console.assert(document.getElementById("searchInput"), "❌ Zoekbalk ontbreekt (#searchInput)");
console.assert(document.getElementById("loginModal"), "❌ Loginvenster ontbreekt (#loginModal)");
console.assert(document.getElementById("reviewForm"), "❌ Reviewformulier ontbreekt (#reviewForm)");
console.assert(document.getElementById("reviewGateNotice"), "❌ Review-blokkeermelding ontbreekt (#reviewGateNotice)");
console.assert(document.getElementById("reportModal"), "❌ Meldvenster ontbreekt (#reportModal)");
console.assert(document.getElementById("reportForm"), "❌ Meldformulier ontbreekt (#reportForm)");

console.log("StudySwap tests afgerond.");
