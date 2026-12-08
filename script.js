const storePhone = "919076747788";

const ranges = [
    { key: "under-500", name: "Under ₹500" },
    { key: "500-1000", name: "₹500 to ₹1,000" },
    { key: "1000-2000", name: "₹1,000 to ₹2,000" },
    { key: "2000-3000", name: "₹2,000 to ₹3,000" },
    { key: "3000-plus", name: "₹3,000 and above" }
];

const categories = {
    appliances: "Kitchen Appliances",
    casseroles: "Casseroles & Hot Pots",
    drinkware: "Mugs, Tea & Drink Sets",
    serveware: "Bowls, Plates & Serveware",
    bottles: "Bottles, Flasks & Jugs",
    dinner: "Dinner, Soup & Pudding Sets",
    cookware: "Cookware",
    decor: "Diyas & Decor"
};

function makeLink(message) {
    return "https://wa.me/" + storePhone + "?text=" + encodeURIComponent(message);
}

function catalogueImageSrc(fileName) {
    const match = /^p(\d{3})\.webp$/i.exec(fileName);
    if (match) {
        const num = parseInt(match[1], 10);
        if (num <= 88) return "images-batch-1/" + fileName;
        if (num <= 176) return "images-batch-2/" + fileName;
        return "images-batch-3/" + fileName;
    }
    return "images-batch-1/" + fileName;
}

function formatPrice(amount) {
    const digits = "" + amount;
    if (digits.length <= 3) {
        return "₹" + digits;
    }
    let rest = digits.slice(0, digits.length - 3);
    let groups = "";
    while (rest.length > 2) {
        groups = "," + rest.slice(rest.length - 2) + groups;
        rest = rest.slice(0, rest.length - 2);
    }
    return "₹" + rest + groups + "," + digits.slice(digits.length - 3);
}

function findProduct(id) {
    for (const item of products) {
        if (item.id === id) {
            return item;
        }
    }
    return null;
}

function matches(item, text) {
    const words = item.n.toLowerCase() + " " + categories[item.c].toLowerCase();
    return words.indexOf(text) !== -1;
}

function setHidden(element, hide) {
    if (element === null) {
        return;
    }
    if (hide) {
        element.classList.add("hidden");
    } else {
        element.classList.remove("hidden");
    }
}

function countText(number) {
    if (number === 1) {
        return "1 product";
    }
    return number + " products";
}

function valueOf(id) {
    const el = document.getElementById(id);
    return el ? el.value : "";
}

function addLine(lines, label, value) {
    if (value && value.trim() !== "") {
        lines.push(label + ": " + value.trim());
    }
}

function joinLines(lines) {
    return lines.join("\n");
}

function showLines(box, lines) {
    box.textContent = "";
    for (const line of lines) {
        const p = document.createElement("p");
        p.textContent = line;
        box.appendChild(p);
    }
}

function selectedRadio(name) {
    const radios = document.querySelectorAll(`input[name="${name}"]`);
    for (const radio of radios) {
        if (radio.checked) {
            return radio.value;
        }
    }
    return "";
}

function productCard(item, extraClass) {
    const message = `Hello Home n More, I am interested in: ${item.n} (MRP ${formatPrice(item.p)}). Please share availability and price.`;
    return `
        <article class="card product-card reveal ${extraClass}">
            <div class="photo-box">
                <img src="${catalogueImageSrc(item.i)}" alt="${item.n}" data-id="${item.id}" loading="lazy">
            </div>
            <div class="product-body">
                <span class="tag">${categories[item.c]}</span>
                <h3>${item.n}</h3>
                <p class="price-text">MRP ${formatPrice(item.p)}</p>
                <a href="${makeLink(message)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-small">Ask on WhatsApp</a>
            </div>
        </article>`;
}

function revealItems() {
    const items = document.querySelectorAll(".reveal");
    for (const item of items) {
        if (item.getBoundingClientRect().top < window.innerHeight - 30) {
            item.classList.add("visible");
        }
    }
}

let revealObserver = null;

function observeReveals() {
    const items = document.querySelectorAll(".reveal:not(.visible)");
    if ("IntersectionObserver" in window) {
        if (revealObserver === null) {
            revealObserver = new IntersectionObserver(function (entries) {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        revealObserver.unobserve(entry.target);
                    }
                }
            }, { threshold: 0.08, rootMargin: "0px 0px -20px 0px" });
        }
        for (const item of items) {
            revealObserver.observe(item);
        }
    }
    revealItems();
}

function fadeIn(element) {
    element.classList.remove("visible");
    setTimeout(function () {
        element.classList.add("visible");
    }, 30);
}

function showToast(text) {
    let toast = document.getElementById("toast");
    if (toast === null) {
        toast = document.createElement("div");
        toast.setAttribute("id", "toast");
        toast.classList.add("toast");
        document.body.appendChild(toast);
    }
    toast.textContent = text;
    setTimeout(function () {
        toast.classList.add("show");
    }, 20);
    setTimeout(function () {
        toast.classList.remove("show");
    }, 2200);
}

function selectChip(box, chip) {
    const chips = box.querySelectorAll(".chip");
    for (const other of chips) {
        other.classList.remove("active");
    }
    chip.classList.add("active");
}

function setupMenu() {
    const button = document.getElementById("menu-toggle");
    const links = document.getElementById("nav-links");
    if (button === null || links === null) {
        return;
    }
    button.addEventListener("click", function () {
        const isOpen = links.classList.toggle("nav-open");
        button.setAttribute("aria-expanded", String(isOpen));
    });
    links.addEventListener("click", function (e) {
        if (e.target.tagName === "A") {
            links.classList.remove("nav-open");
            button.setAttribute("aria-expanded", "false");
        }
    });
}

let countersStarted = false;

function startCounters() {
    const stats = document.getElementById("stats");
    if (stats === null || countersStarted) {
        return;
    }
    if (stats.getBoundingClientRect().top > window.innerHeight) {
        return;
    }
    countersStarted = true;
    const numbers = document.querySelectorAll(".count-number");
    for (const number of numbers) {
        const target = parseInt(number.getAttribute("data-target"), 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 36));
        const timer = setInterval(function () {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            number.textContent = current;
        }, 28);
    }
}

function setupScroll() {
    const header = document.querySelector(".site-header");
    const backTop = document.getElementById("back-top");

    window.addEventListener("scroll", function () {
        if (header !== null) {
            if (window.scrollY > 20) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
        }
        if (backTop !== null) {
            if (window.scrollY > 400) {
                backTop.classList.add("show");
            } else {
                backTop.classList.remove("show");
            }
        }
        revealItems();
        startCounters();
    });

    if (backTop !== null) {
        backTop.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
}

function setupRotatingWord() {
    const word = document.getElementById("rotating-word");
    if (word === null) {
        return;
    }
    const words = ["dinner sets", "gift hampers", "tea sets", "kitchen appliances", "wedding trousseaus", "festive diyas"];
    let number = 0;
    setInterval(function () {
        number = (number + 1) % words.length;
        word.classList.remove("show-word");
        setTimeout(function () {
            word.textContent = words[number];
            word.classList.add("show-word");
        }, 280);
    }, 2600);
}

function setupSlider() {
    const slides = document.querySelectorAll(".slide");
    if (slides.length === 0) {
        return;
    }
    const spotlightBox = document.getElementById("spotlight-box");
    const counter = document.getElementById("slide-counter");
    const dots = document.querySelectorAll(".slider-dot");
    let current = 0;
    let paused = false;

    function showSlide(number) {
        for (const slide of slides) {
            slide.classList.remove("active");
        }
        slides[number].classList.add("active");
        slides[number].classList.add("visible");
        for (let i = 0; i < dots.length; i++) {
            dots[i].classList.toggle("active", i === number);
        }
        if (counter !== null) {
            counter.textContent = (number + 1) + " / " + slides.length;
        }
    }

    document.getElementById("prev-slide").addEventListener("click", function () {
        current = (current - 1 + slides.length) % slides.length;
        showSlide(current);
    });
    document.getElementById("next-slide").addEventListener("click", function () {
        current = (current + 1) % slides.length;
        showSlide(current);
    });

    for (const dot of dots) {
        dot.addEventListener("click", function () {
            const target = parseInt(dot.getAttribute("data-slide"), 10);
            if (!Number.isNaN(target) && target >= 0 && target < slides.length) {
                current = target;
                showSlide(current);
            }
        });
    }

    if (spotlightBox !== null) {
        spotlightBox.addEventListener("mouseenter", function () {
            paused = true;
        });
        spotlightBox.addEventListener("mouseleave", function () {
            paused = false;
        });
    }

    setInterval(function () {
        if (!paused) {
            current = (current + 1) % slides.length;
            showSlide(current);
        }
    }, 6000);
}

function setupGiftFinder() {
    const chipBox = document.getElementById("finder-chips");
    if (chipBox === null) {
        return;
    }
    const results = document.getElementById("finder-results");
    let range = "500-1000";

    function showIdeas() {
        const choices = [];
        for (const item of products) {
            if (item.b === range) {
                choices.push(item);
            }
        }
        const chosen = [];
        const limit = Math.min(3, choices.length);
        while (chosen.length < limit) {
            const pick = choices[Math.floor(Math.random() * choices.length)];
            if (chosen.includes(pick) === false) {
                chosen.push(pick);
            }
        }
        let html = "";
        for (const item of chosen) {
            html += productCard(item, "visible");
        }
        results.classList.remove("finder-pop");
        results.innerHTML = html;
        void results.offsetWidth;
        results.classList.add("finder-pop");
    }

    chipBox.addEventListener("click", function (e) {
        if (e.target.classList.contains("chip")) {
            selectChip(chipBox, e.target);
            range = e.target.getAttribute("data-band");
            showIdeas();
        }
    });
    document.getElementById("finder-shuffle").addEventListener("click", showIdeas);
    showIdeas();
}

function setupFaq() {
    const lists = document.querySelectorAll(".faq-list");
    for (const list of lists) {
        list.addEventListener("click", function (e) {
            if (e.target.classList.contains("faq-question")) {
                const isOpen = e.target.parentElement.classList.toggle("open");
                e.target.setAttribute("aria-expanded", String(isOpen));
            }
        });
    }
}

function setupCollections() {
    const searchBox = document.getElementById("collection-search");
    if (searchBox === null) {
        return;
    }
    const chipBox = document.getElementById("category-chips");
    const area = document.getElementById("collections-area");
    const modal = document.getElementById("modal");
    let category = "all";
    const limits = {};
    const shown = {};

    function resetLimits() {
        for (const range of ranges) {
            limits[range.key] = 8;
            shown[range.key] = 0;
        }
    }

    function showProducts() {
        const text = searchBox.value.trim().toLowerCase();
        const isFiltered = text !== "" || category !== "all";
        let total = 0;
        for (const range of ranges) {
            const found = [];
            for (const item of products) {
                if (item.b === range.key && matches(item, text) && (category === "all" || item.c === category)) {
                    found.push(item);
                }
            }
            let html = "";
            for (let i = 0; i < found.length && i < limits[range.key]; i++) {
                let extraClass = "";
                if (i < shown[range.key]) {
                    extraClass = "visible";
                }
                html += productCard(found[i], extraClass);
            }
            shown[range.key] = limits[range.key];
            document.getElementById("grid-" + range.key).innerHTML = html;
            const rangeCountLabel = isFiltered
                ? (found.length === 1 ? "1 matching highlight" : found.length + " matching highlights")
                : "Curated highlights";
            document.getElementById("count-" + range.key).textContent = rangeCountLabel;
            setHidden(document.getElementById("more-" + range.key), found.length <= limits[range.key]);
            setHidden(document.getElementById("range-" + range.key), found.length === 0);
            total += found.length;
        }

        const summaryEl = document.getElementById("collection-summary");
        if (!isFiltered) {
            summaryEl.textContent = "Showing curated online highlights \u2014 1,000+ products available in-store";
        } else if (total === 0) {
            summaryEl.textContent = "No online highlights match that search \u2014 message us on WhatsApp to check 1,000+ in-store items";
        } else {
            const word = total === 1 ? "highlight" : "highlights";
            summaryEl.textContent = `Showing ${total} matching ${word} (1,000+ products available in-store)`;
        }

        setHidden(document.getElementById("no-results"), total > 0);
        setTimeout(observeReveals, 50);
    }

    function openModal(item) {
        if (!item) {
            return;
        }
        const message = `Hello Home n More, I am interested in: ${item.n} (MRP ${formatPrice(item.p)}). Please share availability and price.`;
        document.getElementById("modal-content").innerHTML = `
            <div class="modal-photo"><img src="${catalogueImageSrc(item.i)}" alt="${item.n}"></div>
            <span class="tag">${categories[item.c]}</span>
            <h3>${item.n}</h3>
            <p class="price-text">MRP ${formatPrice(item.p)}</p>
            <a href="${makeLink(message)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">Ask on WhatsApp</a>`;
        modal.classList.remove("hidden");
        setTimeout(function () {
            modal.classList.add("show");
        }, 20);
    }

    function closeModal() {
        modal.classList.remove("show");
        setTimeout(function () {
            modal.classList.add("hidden");
        }, 300);
    }

    chipBox.addEventListener("click", function (e) {
        if (e.target.classList.contains("chip")) {
            selectChip(chipBox, e.target);
            category = e.target.getAttribute("data-cat");
            resetLimits();
            showProducts();
        }
    });

    searchBox.addEventListener("input", function () {
        resetLimits();
        showProducts();
    });

    document.getElementById("collection-clear").addEventListener("click", function () {
        searchBox.value = "";
        category = "all";
        selectChip(chipBox, chipBox.querySelector(".chip"));
        resetLimits();
        showProducts();
    });

    area.addEventListener("click", function (e) {
        if (e.target.classList.contains("more-btn")) {
            limits[e.target.getAttribute("data-band")] += 12;
            showProducts();
        }
        const photoBox = e.target.closest(".photo-box");
        if (photoBox !== null) {
            const img = photoBox.querySelector("img");
            if (img !== null) {
                openModal(findProduct(parseInt(img.getAttribute("data-id"), 10)));
            }
        }
    });

    document.getElementById("modal-close").addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && modal.classList.contains("show")) {
            closeModal();
        }
    });

    resetLimits();
    showProducts();
}

function setupCorporate() {
    const tabs = document.querySelectorAll(".choice-btn");
    if (tabs.length === 0) {
        return;
    }
    const panels = document.querySelectorAll(".option-panel");

    function activateTab(target) {
        for (const tab of tabs) {
            if (tab.getAttribute("data-target") === target) {
                tab.classList.add("active");
            } else {
                tab.classList.remove("active");
            }
        }
        for (const panel of panels) {
            if (panel.id === target) {
                panel.classList.remove("hidden");
                fadeIn(panel);
            } else {
                panel.classList.add("hidden");
            }
        }
    }

    for (const tab of tabs) {
        tab.addEventListener("click", function (e) {
            activateTab(e.currentTarget.getAttribute("data-target"));
        });
    }

    if (window.location.hash === "#option-pick") {
        activateTab("option-pick");
    }

    const writeForm = document.getElementById("form-write");
    const writePreview = document.getElementById("preview-write");
    const writeLink = document.getElementById("wa-write");

    function updateWriteMessage() {
        const lines = ["Hello Home n More, I would like to make a bulk / corporate enquiry."];
        addLine(lines, "Name", valueOf("a-name"));
        addLine(lines, "Phone", valueOf("a-phone"));
        addLine(lines, "Email", valueOf("a-email"));
        addLine(lines, "Company", valueOf("a-company"));
        addLine(lines, "Occasion", selectedRadio("occasion"));
        addLine(lines, "Quantity", valueOf("a-quantity"));
        addLine(lines, "Budget per gift (₹)", valueOf("a-budget"));
        addLine(lines, "Looking for", valueOf("a-need"));
        showLines(writePreview, lines);
        writeLink.setAttribute("href", makeLink(joinLines(lines)));
    }

    writeForm.addEventListener("input", updateWriteMessage);
    writeForm.addEventListener("change", updateWriteMessage);
    writeLink.addEventListener("click", function (e) {
        if (!writeForm.reportValidity()) {
            e.preventDefault();
        }
    });
    updateWriteMessage();

    const picked = [];
    let band = "all";
    let limit = 8;
    const searchBox = document.getElementById("picker-search");
    const chipBox = document.getElementById("picker-chips");
    const pickerList = document.getElementById("picker-list");
    const pickedBox = document.getElementById("picked-list");
    const pickForm = document.getElementById("form-pick");
    const pickLink = document.getElementById("wa-pick");

    function pickedIndex(id) {
        for (let i = 0; i < picked.length; i++) {
            if (picked[i].id === id) {
                return i;
            }
        }
        return -1;
    }

    function showPicker() {
        const text = searchBox.value.trim().toLowerCase();
        const isFiltered = text !== "" || band !== "all";
        const found = [];
        for (const item of products) {
            if ((band === "all" || item.b === band) && matches(item, text)) {
                found.push(item);
            }
        }
        let html = "";
        const shown = Math.min(found.length, limit);
        for (let i = 0; i < shown; i++) {
            const item = found[i];
            let label = "Add";
            let extraClass = "";
            if (pickedIndex(item.id) !== -1) {
                label = "Added ✓";
                extraClass = "is-added";
            }
            html += `
                <div class="pick-row">
                    <div class="pick-thumb"><img src="${catalogueImageSrc(item.i)}" alt="${item.n}" loading="lazy"></div>
                    <div class="pick-info">
                        <p class="pick-name">${item.n}</p>
                        <p class="pick-price">${formatPrice(item.p)}</p>
                    </div>
                    <button type="button" class="btn btn-outline btn-small add-btn ${extraClass}" data-id="${item.id}">${label}</button>
                </div>`;
        }
        pickerList.innerHTML = html;
        const countEl = document.getElementById("picker-count");
        if (found.length === 0) {
            countEl.textContent = "No matching highlights \u2014 try another keyword or ask us on WhatsApp for 1,000+ in-store options";
        } else if (!isFiltered) {
            countEl.textContent = `Showing ${shown} curated highlights (ask us for 1,000+ in-store options)`;
        } else {
            countEl.textContent = `Showing ${shown} of ${found.length} matching highlights (1,000+ available in-store)`;
        }
        setHidden(document.getElementById("picker-more"), found.length <= limit);
    }

    function updatePickMessage() {
        const lines = ["Hello Home n More, I would like a bulk quote for these items from your website:"];
        let pieces = 0;
        let total = 0;
        const summaryParts = [];
        for (let i = 0; i < picked.length; i++) {
            const item = findProduct(picked[i].id);
            if (!item) {
                continue;
            }
            pieces += picked[i].qty;
            total += item.p * picked[i].qty;
            lines.push(`${i + 1}. ${item.n} x ${picked[i].qty} (MRP ${formatPrice(item.p)} each)`);
            summaryParts.push(`${item.n} x ${picked[i].qty}`);
        }
        if (picked.length === 0) {
            document.getElementById("picked-total").textContent = "Select at least one product to continue.";
            lines.push("(No products selected yet)");
        } else {
            document.getElementById("picked-total").textContent = `${countText(picked.length)}, ${pieces} pieces. Estimated total at MRP: ${formatPrice(total)}`;
            lines.push("Estimated total at MRP: " + formatPrice(total));
        }
        addLine(lines, "Name", valueOf("b-name"));
        addLine(lines, "Phone", valueOf("b-phone"));
        addLine(lines, "Email", valueOf("b-email"));
        addLine(lines, "Company", valueOf("b-company"));
        addLine(lines, "Note", valueOf("b-note"));
        showLines(document.getElementById("preview-pick"), lines);
        pickLink.setAttribute("href", makeLink(joinLines(lines)));
        document.getElementById("b-summary").value = summaryParts.join("; ");
    }

    function showPicked() {
        let html = "";
        if (picked.length === 0) {
            html = `<p class="empty-note">No products selected yet. Add products from the list.</p>`;
        }
        for (const entry of picked) {
            const item = findProduct(entry.id);
            if (!item) {
                continue;
            }
            html += `
                <div class="pick-row">
                    <div class="pick-thumb"><img src="${catalogueImageSrc(item.i)}" alt="${item.n}"></div>
                    <div class="pick-info">
                        <p class="pick-name">${item.n}</p>
                        <p class="pick-price">${formatPrice(item.p)} each</p>
                    </div>
                    <div class="qty-box">
                        <button type="button" class="btn btn-outline btn-small qty-minus" data-id="${item.id}" aria-label="Decrease quantity">−</button>
                        <input type="number" class="text-field qty-input" data-id="${item.id}" min="1" value="${entry.qty}" aria-label="Quantity for ${item.n}">
                        <button type="button" class="btn btn-outline btn-small qty-plus" data-id="${item.id}" aria-label="Increase quantity">+</button>
                    </div>
                    <button type="button" class="btn btn-outline btn-small remove-btn" data-id="${item.id}">Remove</button>
                </div>`;
        }
        pickedBox.innerHTML = html;
        updatePickMessage();
    }

    chipBox.addEventListener("click", function (e) {
        if (e.target.classList.contains("chip")) {
            selectChip(chipBox, e.target);
            band = e.target.getAttribute("data-band");
            limit = 8;
            showPicker();
        }
    });

    searchBox.addEventListener("input", function () {
        limit = 8;
        showPicker();
    });

    document.getElementById("picker-more").addEventListener("click", function () {
        limit += 10;
        showPicker();
    });

    pickerList.addEventListener("click", function (e) {
        if (e.target.classList.contains("add-btn")) {
            const id = parseInt(e.target.getAttribute("data-id"), 10);
            const position = pickedIndex(id);
            if (position === -1) {
                picked.push({ id: id, qty: 1 });
                showToast("Added to your selection");
            } else {
                picked.splice(position, 1);
                showToast("Removed from your selection");
            }
            showPicker();
            showPicked();
        }
    });

    pickedBox.addEventListener("click", function (e) {
        const position = pickedIndex(parseInt(e.target.getAttribute("data-id"), 10));
        if (position === -1) {
            return;
        }
        if (e.target.classList.contains("qty-plus")) {
            picked[position].qty += 1;
        }
        if (e.target.classList.contains("qty-minus") && picked[position].qty > 1) {
            picked[position].qty -= 1;
        }
        if (e.target.classList.contains("remove-btn")) {
            picked.splice(position, 1);
            showPicker();
            showToast("Removed from your selection");
        }
        showPicked();
    });

    pickedBox.addEventListener("input", function (e) {
        if (e.target.classList.contains("qty-input")) {
            const position = pickedIndex(parseInt(e.target.getAttribute("data-id"), 10));
            const val = parseInt(e.target.value, 10);
            if (position !== -1 && val > 0) {
                picked[position].qty = val;
                updatePickMessage();
            }
        }
    });

    pickedBox.addEventListener("change", function (e) {
        if (e.target.classList.contains("qty-input")) {
            const position = pickedIndex(parseInt(e.target.getAttribute("data-id"), 10));
            if (position !== -1 && (!e.target.value || parseInt(e.target.value, 10) < 1)) {
                picked[position].qty = 1;
                e.target.value = "1";
                updatePickMessage();
            }
        }
    });

    pickForm.addEventListener("input", updatePickMessage);
    pickForm.addEventListener("change", updatePickMessage);
    pickForm.addEventListener("submit", function (e) {
        if (picked.length === 0) {
            e.preventDefault();
            showToast("Please select at least one product first.");
        }
    });
    pickLink.addEventListener("click", function (e) {
        if (picked.length === 0) {
            e.preventDefault();
            showToast("Please select at least one product first.");
            return;
        }
        if (!pickForm.reportValidity()) {
            e.preventDefault();
        }
    });

    showPicker();
    showPicked();
}

function setupQuickMessage() {
    const box = document.getElementById("quick-message");
    if (box === null) {
        return;
    }
    const link = document.getElementById("quick-wa");
    const ideas = document.getElementById("quick-ideas");

    function updateLink() {
        let text = box.value.trim();
        if (text === "") {
            text = "Hello Home n More, I would like to know more about your products.";
        }
        link.setAttribute("href", makeLink(text));
    }

    box.addEventListener("input", updateLink);
    ideas.addEventListener("click", function (e) {
        if (e.target.classList.contains("chip")) {
            box.value = e.target.getAttribute("data-text");
            updateLink();
        }
    });
    updateLink();
}

document.addEventListener("DOMContentLoaded", function () {
    setupMenu();
    setupScroll();
    setupRotatingWord();
    setupSlider();
    setupGiftFinder();
    setupFaq();
    setupCollections();
    setupCorporate();
    setupQuickMessage();
    observeReveals();
    startCounters();
});

const products = [
    {id: 1, n: "Kool Serene 1100 Bottle MIL", p: 270, b: "under-500", c: "bottles", i: "p001.webp"},
    {id: 2, n: "LARAH 2pc Multipurpose Bowl", p: 265, b: "under-500", c: "serveware", i: "p002.webp"},
    {id: 3, n: "SE 4151 Cuba 1000 1000 Set of 2", p: 345, b: "under-500", c: "casseroles", i: "p003.webp"},
    {id: 4, n: "Premium Kadhai 1500 BC", p: 313, b: "under-500", c: "casseroles", i: "p004.webp"},
    {id: 5, n: "JPP Palazio-600", p: 408, b: "under-500", c: "casseroles", i: "p005.webp"},
    {id: 6, n: "JPP Palazio 800", p: 446, b: "under-500", c: "casseroles", i: "p006.webp"},
    {id: 7, n: "MIL Viva 500", p: 435, b: "under-500", c: "casseroles", i: "p007.webp"},
    {id: 8, n: "Orchid 1500 MIL", p: 475, b: "under-500", c: "casseroles", i: "p008.webp"},
    {id: 9, n: "ROXX 9280 Clara MUG 2PC SET", p: 455, b: "under-500", c: "drinkware", i: "p009.webp"},
    {id: 10, n: "JPP Palazio-1200", p: 499, b: "under-500", c: "casseroles", i: "p010.webp"},
    {id: 11, n: "Elite-3000 BC", p: 511, b: "under-500", c: "casseroles", i: "p011.webp"},
    {id: 12, n: "JPP Palazio-1500", p: 533, b: "under-500", c: "casseroles", i: "p012.webp"},
    {id: 13, n: "Sleek-500 EST", p: 510, b: "under-500", c: "casseroles", i: "p013.webp"},
    {id: 14, n: "3732 Stackable Bowl 17CM Tempered LUM", p: 515, b: "under-500", c: "serveware", i: "p014.webp"},
    {id: 15, n: "Evoke 1500 MIL", p: 500, b: "under-500", c: "casseroles", i: "p015.webp"},
    {id: 16, n: "6620 Adara Round Server Set LUM", p: 515, b: "under-500", c: "serveware", i: "p016.webp"},
    {id: 17, n: "Viva Tuf 1000 Jug MIL 30", p: 490, b: "under-500", c: "bottles", i: "p017.webp"},
    {id: 18, n: "LARAH 6pc Chai Nasta Set", p: 680, b: "under-500", c: "drinkware", i: "p018.webp"},
    {id: 19, n: "JPP Kofika Steel INS Kettle-1000", p: 573, b: "under-500", c: "bottles", i: "p019.webp"},
    {id: 20, n: "SE 3538 Snack Set W/Bowl 8pc Set", p: 565, b: "under-500", c: "serveware", i: "p020.webp"},
    {id: 21, n: "2692 Serafina Gold Rim Bowl Set Roxx", p: 575, b: "under-500", c: "serveware", i: "p021.webp"},
    {id: 22, n: "Aurum-1500 Assorted", p: 598, b: "under-500", c: "casseroles", i: "p022.webp"},
    {id: 23, n: "NP Saffron 1500", p: 679, b: "under-500", c: "casseroles", i: "p023.webp"},
    {id: 24, n: "Starwood 1200 SEL", p: 746, b: "under-500", c: "casseroles", i: "p024.webp"},
    {id: 25, n: "JPP Palazio Twin SET 450 450", p: 695, b: "under-500", c: "casseroles", i: "p025.webp"},
    {id: 26, n: "ROXX 5637 Denali Amber/Grey Footed Bowl 21CM", p: 615, b: "under-500", c: "serveware", i: "p026.webp"},
    {id: 27, n: "Pearl 1000 MIL", p: 550, b: "under-500", c: "casseroles", i: "p027.webp"},
    {id: 28, n: "2690 Serafina Gold Rim Bowl 2Pcs Set Roxx", p: 625, b: "under-500", c: "serveware", i: "p028.webp"},
    {id: 29, n: "AI Cutlery + Napkin Holder 3 Divider Full Glaze", p: 1000, b: "500-1000", c: "serveware", i: "p029.webp"},
    {id: 30, n: "LARAH 4pc Breakfast Set", p: 730, b: "500-1000", c: "dinner", i: "p030.webp"},
    {id: 31, n: "3487 Mystic Mug 6pc Set Roxx", p: 675, b: "500-1000", c: "drinkware", i: "p031.webp"},
    {id: 32, n: "ROXX 6352 Kara Dinner Platter", p: 685, b: "500-1000", c: "serveware", i: "p032.webp"},
    {id: 33, n: "LARAH BH 7pc Pudding Set Sq.", p: 950, b: "500-1000", c: "dinner", i: "p033.webp"},
    {id: 34, n: "6352 Kara Dinner Platter Roxx (Design 2)", p: 685, b: "500-1000", c: "serveware", i: "p034.webp"},
    {id: 35, n: "Promix Shake 750", p: 760, b: "500-1000", c: "appliances", i: "p035.webp"},
    {id: 36, n: "ROXX 6354 Kara Round Platter Set", p: 695, b: "500-1000", c: "serveware", i: "p036.webp"},
    {id: 37, n: "Velvetto-1500 Assorted", p: 749, b: "500-1000", c: "casseroles", i: "p037.webp"},
    {id: 38, n: "Sleek-1000 EST", p: 720, b: "500-1000", c: "casseroles", i: "p038.webp"},
    {id: 39, n: "Premium Kadhai Mini Set (1500/2000 BC)", p: 924, b: "500-1000", c: "casseroles", i: "p039.webp"},
    {id: 40, n: "JPP Unison Combo SET", p: 833, b: "500-1000", c: "casseroles", i: "p040.webp"},
    {id: 41, n: "LARAH 12pc Soup Set", p: 730, b: "500-1000", c: "dinner", i: "p041.webp"},
    {id: 42, n: "NI RE1245 2PC MUG SET", p: 1180, b: "500-1000", c: "drinkware", i: "p042.webp"},
    {id: 43, n: "2694 Patricia Gold Rim Bowl 2pc Set LUM", p: 735, b: "500-1000", c: "serveware", i: "p043.webp"},
    {id: 44, n: "NP Marriot DLX 1500", p: 849, b: "500-1000", c: "casseroles", i: "p044.webp"},
    {id: 45, n: "ROXX 9357 Heritage MUG 6PC SET", p: 745, b: "500-1000", c: "drinkware", i: "p045.webp"},
    {id: 46, n: "ROXX 9249 Annie MUG 6PC SET", p: 745, b: "500-1000", c: "drinkware", i: "p046.webp"},
    {id: 47, n: "ROXX 9357 Heritage MUG 6PC SET (Design 2)", p: 745, b: "500-1000", c: "drinkware", i: "p047.webp"},
    {id: 48, n: "Pearl 1500 MIL", p: 675, b: "500-1000", c: "casseroles", i: "p048.webp"},
    {id: 49, n: "2250 Cookware 2Pcs Set ROXX", p: 625, b: "500-1000", c: "cookware", i: "p049.webp"},
    {id: 50, n: "ROXX 6318 2 Pcs Bowl Set", p: 775, b: "500-1000", c: "serveware", i: "p050.webp"},
    {id: 51, n: "Rachel-1500ml", p: 1349, b: "500-1000", c: "casseroles", i: "p051.webp"},
    {id: 52, n: "Hot Chef-2700 BC", p: 761, b: "500-1000", c: "casseroles", i: "p052.webp"},
    {id: 53, n: "PRO MIX Ultra 600 200", p: 865, b: "500-1000", c: "appliances", i: "p053.webp"},
    {id: 54, n: "JPP Palazio-2500", p: 849, b: "500-1000", c: "casseroles", i: "p054.webp"},
    {id: 55, n: "Curve 2000 MIL", p: 700, b: "500-1000", c: "casseroles", i: "p055.webp"},
    {id: 56, n: "Elite-Twin Set (2000/2000 BC)", p: 833, b: "500-1000", c: "casseroles", i: "p056.webp"},
    {id: 57, n: "CC MUG BIG Hilton SRS GP FG007070", p: 819, b: "500-1000", c: "drinkware", i: "p057.webp"},
    {id: 58, n: "JPP Luxura 1500", p: 876, b: "500-1000", c: "casseroles", i: "p058.webp"},
    {id: 59, n: "ROXX 6387 Aviana Gold Bowl 2 Pcs Set", p: 825, b: "500-1000", c: "serveware", i: "p059.webp"},
    {id: 60, n: "N1318 Islande HB Tumbler 33CL LUM", p: 825, b: "500-1000", c: "drinkware", i: "p060.webp"},
    {id: 61, n: "GW 6021 D6 Positano Petals 9 inch Snack Plate Round", p: 745, b: "500-1000", c: "serveware", i: "p061.webp"},
    {id: 62, n: "GW 6021 D1 Blumora 9 inch Snack Plate Round", p: 745, b: "500-1000", c: "serveware", i: "p062.webp"},
    {id: 63, n: "GW 6021 D3 Mandala 9 inch Snack Plate Round", p: 745, b: "500-1000", c: "serveware", i: "p063.webp"},
    {id: 64, n: "GW 6021 D9 English Rose 9 inch Snack Plate Round", p: 745, b: "500-1000", c: "serveware", i: "p064.webp"},
    {id: 65, n: "GW 6020 D9 English Rose 9 inch Snack Plate Sq 1pc", p: 745, b: "500-1000", c: "serveware", i: "p065.webp"},
    {id: 66, n: "GW 6020 D6 Positano Petals 9 inch Snack Plate Sq 1pc", p: 745, b: "500-1000", c: "serveware", i: "p066.webp"},
    {id: 67, n: "GW 6020 D3 Mandala 9 inch Snack Plate Sq 1pc", p: 745, b: "500-1000", c: "serveware", i: "p067.webp"},
    {id: 68, n: "JPP Boxi 2", p: 896, b: "500-1000", c: "casseroles", i: "p068.webp"},
    {id: 69, n: "Gaj Platinum Rim Mug 230ml 2PC SET", p: 899, b: "500-1000", c: "drinkware", i: "p069.webp"},
    {id: 70, n: "JPP Kingston 1500", p: 928, b: "500-1000", c: "casseroles", i: "p070.webp"},
    {id: 71, n: "Flora 2500 MIL", p: 845, b: "500-1000", c: "casseroles", i: "p071.webp"},
    {id: 72, n: "Orchid 2500 MIL", p: 845, b: "500-1000", c: "casseroles", i: "p072.webp"},
    {id: 73, n: "Sleek-1500 EST", p: 850, b: "500-1000", c: "casseroles", i: "p073.webp"},
    {id: 74, n: "JPP Luxura 2000", p: 942, b: "500-1000", c: "casseroles", i: "p074.webp"},
    {id: 75, n: "JPP Palazio-3200", p: 943, b: "500-1000", c: "casseroles", i: "p075.webp"},
    {id: 76, n: "Velvetto-2500 Assorted", p: 926, b: "500-1000", c: "casseroles", i: "p076.webp"},
    {id: 77, n: "JPP Perfecto Combo SET", p: 1022, b: "500-1000", c: "casseroles", i: "p077.webp"},
    {id: 78, n: "ROXX 6399 Adele Gold Bowl 2 Pc", p: 895, b: "500-1000", c: "serveware", i: "p078.webp"},
    {id: 79, n: "Curve 2500 MIL", p: 790, b: "500-1000", c: "casseroles", i: "p079.webp"},
    {id: 80, n: "CC Milk Mug 2pc Royal Velvet 361227", p: 899, b: "500-1000", c: "drinkware", i: "p080.webp"},
    {id: 81, n: "Hot Flavour Casserole 3pc Set", p: 939, b: "500-1000", c: "casseroles", i: "p081.webp"},
    {id: 82, n: "Thermosteel-500 Flip Lid Bottle MIL", p: 885, b: "500-1000", c: "bottles", i: "p082.webp"},
    {id: 83, n: "Rachel-2000ml", p: 1624, b: "500-1000", c: "casseroles", i: "p083.webp"},
    {id: 84, n: "JPP Kingston 2000", p: 999, b: "500-1000", c: "casseroles", i: "p084.webp"},
    {id: 85, n: "Petra Casserole 3pc Set", p: 1100, b: "500-1000", c: "casseroles", i: "p085.webp"},
    {id: 86, n: "ROXX 2691 Serafina Gold Rim Bowl 2Pcs Set", p: 945, b: "500-1000", c: "serveware", i: "p086.webp"},
    {id: 87, n: "JPP Kingston Klass 2000", p: 1107, b: "500-1000", c: "casseroles", i: "p087.webp"},
    {id: 88, n: "NP Saffron DLX 1500", p: 1099, b: "500-1000", c: "casseroles", i: "p088.webp"},
    {id: 89, n: "ROXX 2106 3Pcs Cookware Set 3pc", p: 965, b: "500-1000", c: "cookware", i: "p089.webp"},
    {id: 90, n: "JPP Kingston Klass 1500", p: 1036, b: "500-1000", c: "casseroles", i: "p090.webp"},
    {id: 91, n: "JPP Luxura 2500", p: 1038, b: "500-1000", c: "casseroles", i: "p091.webp"},
    {id: 92, n: "R Super Antique Set 2", p: 982, b: "500-1000", c: "serveware", i: "p092.webp"},
    {id: 93, n: "Gaj Gold Rim Mug 230ml 2PC SET", p: 1049, b: "500-1000", c: "drinkware", i: "p093.webp"},
    {id: 94, n: "ROXX 5793 Preseley Goldrim Bowl 180ML", p: 995, b: "500-1000", c: "serveware", i: "p094.webp"},
    {id: 95, n: "Turkish 2200 Glass Lid SEL", p: 1241, b: "500-1000", c: "casseroles", i: "p095.webp"},
    {id: 96, n: "SK RW 4043 Square Serving Dish / SET OF 6", p: 1600, b: "500-1000", c: "serveware", i: "p096.webp"},
    {id: 97, n: "SK RW 4069 Square Serving Dish / SET OF 6", p: 1600, b: "500-1000", c: "serveware", i: "p097.webp"},
    {id: 98, n: "JPP Luxura Klass 1500", p: 1036, b: "500-1000", c: "casseroles", i: "p098.webp"},
    {id: 99, n: "JPP Luxura Klass 2000", p: 1044, b: "500-1000", c: "casseroles", i: "p099.webp"},
    {id: 100, n: "MIL Galaxia Casserole 1000", p: 1080, b: "500-1000", c: "casseroles", i: "p100.webp"},
    {id: 101, n: "ADX JYW02 L7 Amber Pudding Set 7pc Sq", p: 1250, b: "500-1000", c: "dinner", i: "p101.webp"},
    {id: 102, n: "ADX JYW02 L7 Grey Pudding Set 7pc Sq", p: 1250, b: "500-1000", c: "dinner", i: "p102.webp"},
    {id: 103, n: "34013 Elite Boro Gl. Bottle", p: 1210, b: "500-1000", c: "bottles", i: "p103.webp"},
    {id: 104, n: "JPP Elegant 750 Matt", p: 1220, b: "500-1000", c: "casseroles", i: "p104.webp"},
    {id: 105, n: "GW 8077 Bowl Set", p: 1240, b: "500-1000", c: "serveware", i: "p105.webp"},
    {id: 106, n: "ROXX 9244 Nova TEA SET 7PC", p: 1095, b: "500-1000", c: "drinkware", i: "p106.webp"},
    {id: 107, n: "MIL Marvel Mighty 600", p: 1055, b: "500-1000", c: "casseroles", i: "p107.webp"},
    {id: 108, n: "JPP Kingston Klass 2000 (Design 2)", p: 1107, b: "500-1000", c: "casseroles", i: "p108.webp"},
    {id: 109, n: "Marvel JR SET", p: 1120, b: "500-1000", c: "casseroles", i: "p109.webp"},
    {id: 110, n: "9267 Clara Tea Set (7pc Set) Roxx", p: 1135, b: "500-1000", c: "drinkware", i: "p110.webp"},
    {id: 111, n: "3486 Mystic Tea Set (7pc Set) Roxx", p: 1135, b: "500-1000", c: "drinkware", i: "p111.webp"},
    {id: 112, n: "JPP Kingston Klass 2500", p: 1201, b: "500-1000", c: "casseroles", i: "p112.webp"},
    {id: 113, n: "JPP Galaxy 1000 3PC Gift SET", p: 1295, b: "500-1000", c: "casseroles", i: "p113.webp"},
    {id: 114, n: "V2260 Alvis Red Amst+Tivoli 7pc Drink", p: 1135, b: "500-1000", c: "drinkware", i: "p114.webp"},
    {id: 115, n: "Flora JR Gift Set MIL", p: 1285, b: "500-1000", c: "casseroles", i: "p115.webp"},
    {id: 116, n: "MIL Evoke Jr. Set 500 1000 1500", p: 1120, b: "500-1000", c: "casseroles", i: "p116.webp"},
    {id: 117, n: "JPP Supremo Combo SET", p: 1340, b: "500-1000", c: "casseroles", i: "p117.webp"},
    {id: 118, n: "GW 6022 D3 Mandala 9 inch Snack Plate Sq 2pc set", p: 1170, b: "500-1000", c: "serveware", i: "p118.webp"},
    {id: 119, n: "JPP Luxura Klass 2500", p: 1201, b: "500-1000", c: "casseroles", i: "p119.webp"},
    {id: 120, n: "JPP Luxura Klass 2500 (Design 2)", p: 1201, b: "500-1000", c: "casseroles", i: "p120.webp"},
    {id: 121, n: "CC 271028 MUG BIG PP Ebony", p: 1218, b: "500-1000", c: "drinkware", i: "p121.webp"},
    {id: 122, n: "JPP Smartfeast DUO Fine Dine 1000, HOME Pack Carrier 3", p: 1400, b: "500-1000", c: "casseroles", i: "p122.webp"},
    {id: 123, n: "ROXX 9245 Annie TEA SET 7PC", p: 1235, b: "500-1000", c: "drinkware", i: "p123.webp"},
    {id: 124, n: "ROXX 5691 AVA Rect. Serving SET 7PC Tempered", p: 1235, b: "500-1000", c: "serveware", i: "p124.webp"},
    {id: 125, n: "ROXX 5692 LIA Rect Serving SET 7PC Tempered", p: 1235, b: "500-1000", c: "serveware", i: "p125.webp"},
    {id: 126, n: "Roxx 3486 Mystic Tea Set 7pc Set", p: 1235, b: "500-1000", c: "drinkware", i: "p126.webp"},
    {id: 127, n: "P6431 Trompette Red Amst+Tivoli 7pc Drink", p: 1235, b: "500-1000", c: "drinkware", i: "p127.webp"},
    {id: 128, n: "V4744 Floral MIX 7PC Drink SET LUM", p: 1235, b: "500-1000", c: "drinkware", i: "p128.webp"},
    {id: 129, n: "JPP Metro Meal Combo Set", p: 1278, b: "500-1000", c: "casseroles", i: "p129.webp"},
    {id: 130, n: "ROXX 5779 Arlo Amber Stem Bowl 240ML", p: 1245, b: "500-1000", c: "serveware", i: "p130.webp"},
    {id: 131, n: "ROXX 9293 Bristol Tea/Coffee SET", p: 1255, b: "1000-2000", c: "drinkware", i: "p131.webp"},
    {id: 132, n: "R Sefora Vintage 2", p: 1263, b: "1000-2000", c: "serveware", i: "p132.webp"},
    {id: 133, n: "MIL Crave Jr Set 500 1000 1500", p: 1200, b: "1000-2000", c: "casseroles", i: "p133.webp"},
    {id: 134, n: "Medusa C.Roll Set (500/1000/1500)", p: 1739, b: "1000-2000", c: "casseroles", i: "p134.webp"},
    {id: 135, n: "CT Jaju Bowl SET 2PC TTBS2 120", p: 1299, b: "1000-2000", c: "serveware", i: "p135.webp"},
    {id: 136, n: "CT Doha Bowl SET 2PC TTBS2 117", p: 1299, b: "1000-2000", c: "serveware", i: "p136.webp"},
    {id: 137, n: "6434 Cherry Blossoms Soup SET 12PC Roxx", p: 1295, b: "1000-2000", c: "dinner", i: "p137.webp"},
    {id: 138, n: "MIL Royal Junior Set", p: 1300, b: "1000-2000", c: "casseroles", i: "p138.webp"},
    {id: 139, n: "GW 6022 D6 Positano Petals 9 inch Snack Plate Sq 2pc set", p: 1170, b: "1000-2000", c: "serveware", i: "p139.webp"},
    {id: 140, n: "GW 6022 D1 Blumora 9 inch Snack Plate Sq 2pc set", p: 1170, b: "1000-2000", c: "serveware", i: "p140.webp"},
    {id: 141, n: "SK RW 4034 Single Handle Serving Platter", p: 2100, b: "1000-2000", c: "serveware", i: "p141.webp"},
    {id: 142, n: "SK RW 4060 Single Handle Serving Platter", p: 2100, b: "1000-2000", c: "serveware", i: "p142.webp"},
    {id: 143, n: "Aura 1000", p: 1270, b: "1000-2000", c: "casseroles", i: "p143.webp"},
    {id: 144, n: "JJ 1.8LTR Crystal Dispenser", p: 1600, b: "1000-2000", c: "bottles", i: "p144.webp"},
    {id: 145, n: "KC HRCA 9331 Fruit Bowl Golden", p: 1650, b: "1000-2000", c: "serveware", i: "p145.webp"},
    {id: 146, n: "Thermosteel-1000 Flip Lid Bottle MIL", p: 1315, b: "1000-2000", c: "bottles", i: "p146.webp"},
    {id: 147, n: "JPP E Tron 3", p: 1475, b: "1000-2000", c: "appliances", i: "p147.webp"},
    {id: 148, n: "MIL Sphere Casserole 1500", p: 1415, b: "1000-2000", c: "casseroles", i: "p148.webp"},
    {id: 149, n: "CT SQ Pasta Plate SET TPS2 005 D2", p: 1399, b: "1000-2000", c: "serveware", i: "p149.webp"},
    {id: 150, n: "CC MUG MED Ebony FB FG003077", p: 1399, b: "1000-2000", c: "drinkware", i: "p150.webp"},
    {id: 151, n: "AI Tray Rectangular 3pc Set Full Glaze", p: 2250, b: "1000-2000", c: "serveware", i: "p151.webp"},
    {id: 152, n: "SK RW 4033 Round Serving Platter With Set", p: 2300, b: "1000-2000", c: "serveware", i: "p152.webp"},
    {id: 153, n: "SK RW 4037 Round Serving With Handle Set", p: 2300, b: "1000-2000", c: "serveware", i: "p153.webp"},
    {id: 154, n: "SK RW 4032 Square Serving Platter With Handle", p: 2300, b: "1000-2000", c: "serveware", i: "p154.webp"},
    {id: 155, n: "SK RW 4036 Rectangle Platter With Handle", p: 2300, b: "1000-2000", c: "serveware", i: "p155.webp"},
    {id: 156, n: "SK RW 4058 Square Serving With Handle Set", p: 2300, b: "1000-2000", c: "serveware", i: "p156.webp"},
    {id: 157, n: "SK RW 4062 Rectangle Platter With Handle", p: 2300, b: "1000-2000", c: "serveware", i: "p157.webp"},
    {id: 158, n: "SK RW 4063 Round Serving With Handle Set", p: 2300, b: "1000-2000", c: "serveware", i: "p158.webp"},
    {id: 159, n: "MIL Galaxia Casserole 2500", p: 1485, b: "1000-2000", c: "casseroles", i: "p159.webp"},
    {id: 160, n: "MIL Marvel Mighty 900", p: 1415, b: "1000-2000", c: "casseroles", i: "p160.webp"},
    {id: 161, n: "CT Bowl SET 2 PC D11 2 TBS2 015 D11 2", p: 1499, b: "1000-2000", c: "serveware", i: "p161.webp"},
    {id: 162, n: "Bethany Cass. Set Big (1000/1500/2000)", p: 2095, b: "1000-2000", c: "casseroles", i: "p162.webp"},
    {id: 163, n: "SK RW 4038 Oval Platter / SET OF 3", p: 2500, b: "1000-2000", c: "serveware", i: "p163.webp"},
    {id: 164, n: "SK RW 4064 Oval Platter / SET OF 3", p: 2500, b: "1000-2000", c: "serveware", i: "p164.webp"},
    {id: 165, n: "Borosil Vandana Diya Brass Medium", p: 1395, b: "1000-2000", c: "decor", i: "p165.webp"},
    {id: 166, n: "JPP Lakrysta 2pc Set W/Tray", p: 1650, b: "1000-2000", c: "serveware", i: "p166.webp"},
    {id: 167, n: "MIL Sphere Casserole 2500", p: 1635, b: "1000-2000", c: "casseroles", i: "p167.webp"},
    {id: 168, n: "JPP Galaxy 1000 4PC SET", p: 1835, b: "1000-2000", c: "casseroles", i: "p168.webp"},
    {id: 169, n: "WMC L4 01 Candy 3PC Rath", p: 2500, b: "1000-2000", c: "decor", i: "p169.webp"},
    {id: 170, n: "ROXX 5702 Trinity Footed Platter 25cm", p: 1645, b: "1000-2000", c: "serveware", i: "p170.webp"},
    {id: 171, n: "JPP Camellia Klass 2000", p: 1755, b: "1000-2000", c: "casseroles", i: "p171.webp"},
    {id: 172, n: "PH GC 157 DRY Iron", p: 1495, b: "1000-2000", c: "appliances", i: "p172.webp"},
    {id: 173, n: "SK RW 4031 Snack Plate SET OF 3", p: 2700, b: "1000-2000", c: "serveware", i: "p173.webp"},
    {id: 174, n: "R Sefora Vintage 3", p: 1694, b: "1000-2000", c: "serveware", i: "p174.webp"},
    {id: 175, n: "MIL Pearl Jr. 3pc Set 500 1000 1500", p: 1525, b: "1000-2000", c: "casseroles", i: "p175.webp"},
    {id: 176, n: "MIL Oyster JR Gift Set", p: 1525, b: "1000-2000", c: "casseroles", i: "p176.webp"},
    {id: 177, n: "SK RW 3037 6 PCS Small Bowls SET LT 25", p: 2000, b: "1000-2000", c: "serveware", i: "p177.webp"},
    {id: 178, n: "Harmony 2200 HCH 22 MIN", p: 1749, b: "1000-2000", c: "casseroles", i: "p178.webp"},
    {id: 179, n: "Sandwich Toaster Psmfb", p: 1795, b: "1000-2000", c: "appliances", i: "p179.webp"},
    {id: 180, n: "JPP E Tron 4", p: 1865, b: "1000-2000", c: "appliances", i: "p180.webp"},
    {id: 181, n: "SK RW 3018 6 PCS Small Bowls SET LT 18", p: 2000, b: "1000-2000", c: "serveware", i: "p181.webp"},
    {id: 182, n: "SK RW 3017 6 PCS Small Bowls SET LT 18", p: 2000, b: "1000-2000", c: "serveware", i: "p182.webp"},
    {id: 183, n: "SK RW 3016 6 PCS Small Bowls SET LT 18", p: 2000, b: "1000-2000", c: "serveware", i: "p183.webp"},
    {id: 184, n: "ROXX 9248 Blaze Jar With Wood Lid Serving Set", p: 1785, b: "1000-2000", c: "serveware", i: "p184.webp"},
    {id: 185, n: "CT Bowl SET 2PC D11 3 TBS2 017 D11 3", p: 1799, b: "1000-2000", c: "serveware", i: "p185.webp"},
    {id: 186, n: "6429 Aria Soup SET 12 PCS Roxx", p: 1795, b: "1000-2000", c: "dinner", i: "p186.webp"},
    {id: 187, n: "Ambience Hot Pot 2pc Set (SDAG 02 MIN)", p: 1759, b: "1000-2000", c: "casseroles", i: "p187.webp"},
    {id: 188, n: "Electric Chopper PEC 4 New (45.76)", p: 1795, b: "1000-2000", c: "appliances", i: "p188.webp"},
    {id: 189, n: "MIL Microwow One Touch Set 500 1000 1500", p: 1995, b: "1000-2000", c: "casseroles", i: "p189.webp"},
    {id: 190, n: "Harmony 2700 HCH 27 MIN", p: 1849, b: "1000-2000", c: "casseroles", i: "p190.webp"},
    {id: 191, n: "GW 6025 D3 Mandala 7pc Pudding Set", p: 1649, b: "1000-2000", c: "dinner", i: "p191.webp"},
    {id: 192, n: "NP Saffron SET 1500 2000 2500", p: 2129, b: "1000-2000", c: "casseroles", i: "p192.webp"},
    {id: 193, n: "Bloom Casserole Set 1000 1500 2000", p: 2475, b: "1000-2000", c: "casseroles", i: "p193.webp"},
    {id: 194, n: "ROXX 9292 Hollis Tea/Coffee SET", p: 1895, b: "1000-2000", c: "drinkware", i: "p194.webp"},
    {id: 195, n: "MIL Curve Regular Gift Set 1000 1500 2000", p: 1680, b: "1000-2000", c: "casseroles", i: "p195.webp"},
    {id: 196, n: "SK RW 4029 Snack Plate SET OF 3", p: 3100, b: "1000-2000", c: "serveware", i: "p196.webp"},
    {id: 197, n: "6357 Whitley Soup SET 12 PCS Roxx", p: 1945, b: "1000-2000", c: "dinner", i: "p197.webp"},
    {id: 198, n: "Dolphin Hot Pot 2700 MIN", p: 1949, b: "1000-2000", c: "casseroles", i: "p198.webp"},
    {id: 199, n: "2607 Amira Beverage Set Roxx", p: 1995, b: "1000-2000", c: "drinkware", i: "p199.webp"},
    {id: 200, n: "JPP Victorian 3PC SET 1000/1500/2000", p: 2438, b: "1000-2000", c: "casseroles", i: "p200.webp"},
    {id: 201, n: "Prestige Waffle Maker PWM01", p: 2045, b: "1000-2000", c: "appliances", i: "p201.webp"},
    {id: 202, n: "DC 159 6pc Plate Set", p: 2298, b: "1000-2000", c: "serveware", i: "p202.webp"},
    {id: 203, n: "DC 154 6pc Plate Set", p: 2298, b: "1000-2000", c: "serveware", i: "p203.webp"},
    {id: 204, n: "DC 172 6pc Plate Set", p: 2298, b: "1000-2000", c: "serveware", i: "p204.webp"},
    {id: 205, n: "NP Divine 3PC SET 1500 2000 2500", p: 2699, b: "1000-2000", c: "casseroles", i: "p205.webp"},
    {id: 206, n: "Bethany Cass. Set Big (1000/1500/2000)", p: 3135, b: "1000-2000", c: "casseroles", i: "p206.webp"},
    {id: 207, n: "JPP Zetron Gift SET", p: 2395, b: "1000-2000", c: "bottles", i: "p207.webp"},
    {id: 208, n: "Borosil Vandana Diya Brass Large", p: 1895, b: "1000-2000", c: "decor", i: "p208.webp"},
    {id: 209, n: "JPP Cook Smart", p: 2650, b: "1000-2000", c: "appliances", i: "p209.webp"},
    {id: 210, n: "2471 Area Tea Set W/Tray 8pc Roxx", p: 2175, b: "1000-2000", c: "drinkware", i: "p210.webp"},
    {id: 211, n: "Venice Reg 3pc Set MIL 1000 1500 2000", p: 1925, b: "1000-2000", c: "casseroles", i: "p211.webp"},
    {id: 212, n: "NY Rachel Casserole Small 500 1000 1500 Set", p: 4194, b: "1000-2000", c: "casseroles", i: "p212.webp"},
    {id: 213, n: "PRI MEP 1001 Multi Electric PAN", p: 2480, b: "1000-2000", c: "appliances", i: "p213.webp"},
    {id: 214, n: "JPP E Warmer 1150 1150 ML", p: 2585, b: "1000-2000", c: "appliances", i: "p214.webp"},
    {id: 215, n: "AVC 2239 Alpha Tray 3pcs Set", p: 2270, b: "1000-2000", c: "serveware", i: "p215.webp"},
    {id: 216, n: "Bloom Casserole Set 1000 1500 2000 (Design 2)", p: 2739, b: "1000-2000", c: "casseroles", i: "p216.webp"},
    {id: 217, n: "Insignia JR SET", p: 2375, b: "1000-2000", c: "casseroles", i: "p217.webp"},
    {id: 218, n: "JPP Aralia Klass SET Casserole", p: 2525, b: "1000-2000", c: "casseroles", i: "p218.webp"},
    {id: 219, n: "Glory Thali Set Rosegold Laser (TSGR07) MIN", p: 2399, b: "1000-2000", c: "serveware", i: "p219.webp"},
    {id: 220, n: "JPP E Warmer 1150 1150 ML (Design 2)", p: 2585, b: "1000-2000", c: "appliances", i: "p220.webp"},
    {id: 221, n: "Coral Casserole Set (1500/2500/3500)", p: 3499, b: "1000-2000", c: "casseroles", i: "p221.webp"},
    {id: 222, n: "JPP Crinkle Klass Casserole Set", p: 2622, b: "1000-2000", c: "casseroles", i: "p222.webp"},
    {id: 223, n: "JPP Luxe 4pc Jar Set W/Tray", p: 2995, b: "2000-3000", c: "decor", i: "p223.webp"},
    {id: 224, n: "JPP Regalia Klass 3SET 1000, 1500, 2000", p: 3003, b: "2000-3000", c: "casseroles", i: "p224.webp"},
    {id: 225, n: "Rachel Casserole 3pc Set (1000/1500/2000)", p: 5074, b: "2000-3000", c: "casseroles", i: "p225.webp"},
    {id: 226, n: "JJ 2236 Pudding SET", p: 3260, b: "2000-3000", c: "dinner", i: "p226.webp"},
    {id: 227, n: "Sleek-3 Pcs Gift Set EST", p: 2730, b: "2000-3000", c: "casseroles", i: "p227.webp"},
    {id: 228, n: "34328 Regal Mini Garments Steamer", p: 3499, b: "2000-3000", c: "appliances", i: "p228.webp"},
    {id: 229, n: "Prestige Xpress Induction Cooktop", p: 2885, b: "2000-3000", c: "appliances", i: "p229.webp"},
    {id: 230, n: "Prestige Versa 500W 3J Mixer Grinder", p: 3135, b: "2000-3000", c: "appliances", i: "p230.webp"},
    {id: 231, n: "Nakshtra Serving Bowl & Tray Set (SSBN 5)", p: 2899, b: "2000-3000", c: "serveware", i: "p231.webp"},
    {id: 232, n: "MIL Insignia Regular SET 1000 1500 2000", p: 2695, b: "2000-3000", c: "casseroles", i: "p232.webp"},
    {id: 233, n: "SK Induction Cooker VTL 5030", p: 2999, b: "2000-3000", c: "appliances", i: "p233.webp"},
    {id: 234, n: "34228 Delite Vegetable & Meat Chopper", p: 2995, b: "2000-3000", c: "appliances", i: "p234.webp"},
    {id: 235, n: "Regalia Casserole 3pc Set (1000/1500/2000)", p: 2730, b: "2000-3000", c: "casseroles", i: "p235.webp"},
    {id: 236, n: "Regalia Casserole 3pc Set (1000/1500/2000) (Design 2)", p: 2730, b: "2000-3000", c: "casseroles", i: "p236.webp"},
    {id: 237, n: "BJ 500W Notch F. Blue", p: 4590, b: "2000-3000", c: "appliances", i: "p237.webp"},
    {id: 238, n: "JPP Twin Power Casserole", p: 3478, b: "2000-3000", c: "casseroles", i: "p238.webp"},
    {id: 239, n: "JPP Elara Premium Set", p: 3195, b: "2000-3000", c: "casseroles", i: "p239.webp"},
    {id: 240, n: "34011 Regal 3Jar Personal Blender 400W", p: 3490, b: "2000-3000", c: "appliances", i: "p240.webp"},
    {id: 241, n: "HV Vortex 500W", p: 4360, b: "2000-3000", c: "appliances", i: "p241.webp"},
    {id: 242, n: "JPP Luxura Klass SET 1500/2000/2500", p: 3550, b: "2000-3000", c: "casseroles", i: "p242.webp"},
    {id: 243, n: "JPP Kingston Klass Set", p: 3550, b: "2000-3000", c: "casseroles", i: "p243.webp"},
    {id: 244, n: "PRI AF Airlite", p: 3990, b: "2000-3000", c: "appliances", i: "p244.webp"},
    {id: 245, n: "JPP E3 Electric Casserole", p: 3845, b: "2000-3000", c: "appliances", i: "p245.webp"},
    {id: 246, n: "Prestige Superb Plus Mixer Grinder 500W", p: 3665, b: "2000-3000", c: "appliances", i: "p246.webp"},
    {id: 247, n: "JPP Princetone Klass SET Casserole", p: 3870, b: "2000-3000", c: "casseroles", i: "p247.webp"},
    {id: 248, n: "ROXX 2672 Charisma Crystal Decanter SET 7PC", p: 3395, b: "2000-3000", c: "drinkware", i: "p248.webp"},
    {id: 249, n: "Usha MG 3750 3 JAR 500W", p: 4390, b: "2000-3000", c: "appliances", i: "p249.webp"},
    {id: 250, n: "Bellon 3Pcs Set (1200/2200/3200 EST)", p: 3490, b: "2000-3000", c: "casseroles", i: "p250.webp"},
    {id: 251, n: "BG 2155 4PC Cookware SET Press ALU", p: 3495, b: "2000-3000", c: "cookware", i: "p251.webp"},
    {id: 252, n: "BG 6640 Tripro 3PC Cookware Triply SET", p: 4999, b: "2000-3000", c: "cookware", i: "p252.webp"},
    {id: 253, n: "Saffron Serving Bowl & Tray Set SSBS 5", p: 3799, b: "3000-plus", c: "serveware", i: "p253.webp"},
    {id: 254, n: "PRI FW 1807 DUO Slow Cooker 4PC", p: 4817, b: "3000-plus", c: "appliances", i: "p254.webp"},
    {id: 255, n: "JPP Camellia SET", p: 5390, b: "3000-plus", c: "casseroles", i: "p255.webp"},
    {id: 256, n: "JPP Camellia Klass SET", p: 5390, b: "3000-plus", c: "casseroles", i: "p256.webp"},
    {id: 257, n: "LARAH 37PC D/SET Premia Kosmia", p: 7290, b: "3000-plus", c: "dinner", i: "p257.webp"},
    {id: 258, n: "LARAH 37PC D/SET Premia Amora", p: 7290, b: "3000-plus", c: "dinner", i: "p258.webp"},
    {id: 259, n: "Prestige Sleeq Induction 2300W HVSP", p: 5695, b: "3000-plus", c: "appliances", i: "p259.webp"},
    {id: 260, n: "PCWSET1 HA Triniti Kitchen Set 1 HAW", p: 5500, b: "3000-plus", c: "cookware", i: "p260.webp"},
    {id: 261, n: "PH NA 120/00 Air Fryer 4.2 Ltr. MA", p: 5995, b: "3000-plus", c: "appliances", i: "p261.webp"},
    {id: 262, n: "PRI FW 1806 Triple Slow Cooker", p: 7560, b: "3000-plus", c: "appliances", i: "p262.webp"},
    {id: 263, n: "Sujata AF 11 Fryomatic Air Fryer 5L", p: 9270, b: "3000-plus", c: "appliances", i: "p263.webp"},
    {id: 264, n: "Sujata Dynamix Mixer Grinder", p: 10197, b: "3000-plus", c: "appliances", i: "p264.webp"}
];
