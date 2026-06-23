// ==========================================
// MOCK DATABASE & CONSTANTS
// ==========================================

const INITIAL_ITEMS = [
    {
        id: "item-1",
        title: "OnePlus 65W Warp Charger",
        category: "electronics",
        hostelBlock: "block-a",
        room: "Room 302",
        ownerName: "Raj Patel",
        ownerAvatar: "RP",
        cost: "Free",
        duration: "2 Days",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "item-2",
        title: "Casio fx-991EX Calculator",
        category: "calculators",
        hostelBlock: "block-b",
        room: "Room 102",
        ownerName: "Ananya Roy",
        ownerAvatar: "AR",
        cost: "Free",
        duration: "1 Day",
        image: "https://images.unsplash.com/photo-1574607383476-f517f220d398?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "item-3",
        title: "Lab Coat & Safety Goggles",
        category: "lab",
        hostelBlock: "block-a",
        room: "Room 311",
        ownerName: "Dev Sen",
        ownerAvatar: "DS",
        cost: "Free",
        duration: "3 Days",
        image: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "item-4",
        title: "Windproof Umbrella (Large)",
        category: "outdoors",
        hostelBlock: "girls-hostel",
        room: "Room 405",
        ownerName: "Sneha Kapoor",
        ownerAvatar: "SK",
        cost: "Free",
        duration: "1 Day",
        image: "https://images.unsplash.com/photo-1527788263495-31a1ee83d558?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "item-5",
        title: "Cracking the Coding Interview",
        category: "books",
        hostelBlock: "block-c",
        room: "Room 112",
        ownerName: "Kabir Mehta",
        ownerAvatar: "KM",
        cost: "Free",
        duration: "1 Week",
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "item-6",
        title: "Panasonic Steam Iron",
        category: "appliances",
        hostelBlock: "block-b",
        room: "Room 208",
        ownerName: "Aditya Nair",
        ownerAvatar: "AN",
        cost: "Free",
        duration: "2 Days",
        image: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "item-7",
        title: "Xiaomi 10000mAh Powerbank",
        category: "electronics",
        hostelBlock: "block-c",
        room: "Room 304",
        ownerName: "Rohan Das",
        ownerAvatar: "RD",
        cost: "Free",
        duration: "2 Days",
        image: "https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "item-8",
        title: "Electric Kettle (1.5L)",
        category: "appliances",
        hostelBlock: "girls-hostel",
        room: "Room 118",
        ownerName: "Ritu Verma",
        ownerAvatar: "RV",
        cost: "Free",
        duration: "3 Days",
        image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80"
    }
];

const TIMELINES = {
    borrower: [
        {
            step: 1,
            title: "Find What You Need",
            desc: "Search for specific items or filter by categories and hostel blocks to find listings near you.",
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`
        },
        {
            step: 2,
            title: "Send Borrow Request",
            desc: "Choose your rental duration, explain what you need it for, and submit your request directly to the host.",
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-send"><line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`
        },
        {
            step: 3,
            title: "Coordinate Handover",
            desc: "Once accepted, connect with the lender, head over to their hostel room, and collect the item.",
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-handshake"><path d="m11 17 2 2a1 1 0 0 0 1.4 0l4-4a1 1 0 0 0 0-1.4l-2-2a1 1 0 0 0-1.4 0L14 13"/><path d="m13 11 1.5-1.5a1 1 0 0 1 1.4 0l2 2a1 1 0 0 1 0 1.4L17 14"/><path d="m12 12-2 2a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4l2-2a1 1 0 0 1 1.4 0L9 8"/><path d="m11 13-1.5-1.5a1 1 0 0 0-1.4 0l-2 2a1 1 0 0 0 0 1.4L7 16"/></svg>`
        },
        {
            step: 4,
            title: "Return on Time",
            desc: "Use the item responsibly and return it to the lender on campus at the scheduled date and time.",
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-refresh-ccw"><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/></svg>`
        }
    ],
    lender: [
        {
            step: 1,
            title: "List Your Idle Items",
            desc: "Enter details like name, category, rules, duration, and optionally photos of what you're listing.",
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus-square"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>`
        },
        {
            step: 2,
            title: "Review Requests",
            desc: "Check borrower details, review their request reasons, and accept students you feel comfortable sharing with.",
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-square"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="m9 12 2 2 4-4"/></svg>`
        },
        {
            step: 3,
            title: "Pass Over the Item",
            desc: "The student will come to your room or meet you in the common lobby to pick up the item.",
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-package-open"><path d="M12 22v-9"/><path d="M12 2 2 7l10 5 10-5Z"/><path d="M22 7v10l-10 5"/><path d="M2 7v10l10 5"/><path d="M17 14.5 12 12 7 14.5"/></svg>`
        },
        {
            step: 4,
            title: "Safely Receive Back",
            desc: "Receive your item back. Confirm it's in good condition and rate the borrower to build campus trust.",
            icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 11 2 2 4-4"/></svg>`
        }
    ]
};

// State Variables
let currentItems = [...INITIAL_ITEMS];
let activeHostelFilter = "all";
let activeCategoryFilter = "all";
let searchFilterQuery = "";
let selectedBorrowItem = null;

let borrowedItems = [
    {
        id: "borrow-1",
        title: "Casio fx-991EX Calculator",
        lenderName: "Ananya Roy",
        returnDate: "Tomorrow",
        leaseStatus: "Active",
        paymentStatus: "Free",
        cost: "Free",
        image: "https://images.unsplash.com/photo-1574607383476-f517f220d398?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: "borrow-2",
        title: "Panasonic Steam Iron",
        lenderName: "Aditya Nair",
        returnDate: "In 2 Days",
        leaseStatus: "Active",
        paymentStatus: "Pending Payment",
        cost: "$2.00",
        image: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=600&q=80"
    }
];
let lentItems = [];
let selectedPaymentItem = null;

// ==========================================
// DOM SELECTIONS
// ==========================================

// Header & Navigation
const header = document.getElementById("header");
const burgerMenu = document.getElementById("burger-menu");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

// Search & Stats
const heroSearchInput = document.getElementById("hero-search-input");
const heroSearchBtn = document.getElementById("hero-search-btn");
const statItems = document.getElementById("stat-items");

// Marketplace Tabs and Filters
const hostelTabs = document.getElementById("hostel-tabs");
const categoryTags = document.getElementById("category-tags");
const inventorySearch = document.getElementById("inventory-search");
const inventoryGrid = document.getElementById("inventory-grid");

// How it Works Timeline Toggle
const toggleBorrowerBtn = document.getElementById("toggle-borrower");
const toggleLenderBtn = document.getElementById("toggle-lender");
const timelineContainer = document.getElementById("timeline-container");

// Forms
const contactForm = document.getElementById("contact-form");
const newsletterForm = document.getElementById("newsletter-form");
const borrowForm = document.getElementById("borrow-form");
const lendForm = document.getElementById("lend-form");

// Modals
const borrowModal = document.getElementById("borrow-modal");
const borrowCloseBtn = document.getElementById("borrow-close-btn");
const borrowModalOverlay = document.getElementById("borrow-modal-overlay");
const modalItemImg = document.getElementById("modal-item-img");
const modalItemTitle = document.getElementById("modal-item-title");
const modalItemCost = document.getElementById("modal-item-cost");

const lendModal = document.getElementById("lend-modal");
const lendCloseBtn = document.getElementById("lend-close-btn");
const lendModalOverlay = document.getElementById("lend-modal-overlay");
const triggerLendBtns = document.querySelectorAll(".trigger-lend-btn");

const successModal = document.getElementById("success-modal");
const successCloseBtn = document.getElementById("success-close-btn");
const successModalOverlay = document.getElementById("success-modal-overlay");
const successModalTitle = document.getElementById("success-modal-title");
const successModalDesc = document.getElementById("success-modal-desc");

// Toast
const toast = document.getElementById("toast");
const toastText = document.getElementById("toast-text");

// Category Grid triggers
const categoryCards = document.querySelectorAll(".category-card");

// Dashboard Selections
const borrowedItemsList = document.getElementById("borrowed-items-list");
const lentItemsList = document.getElementById("lent-items-list");
const dashboardTotalSaved = document.getElementById("dashboard-total-saved");
const dashboardActiveBorrows = document.getElementById("dashboard-active-borrows");
const dashboardEcoPoints = document.getElementById("dashboard-eco-points");

// Payment Modal Selections
const paymentModal = document.getElementById("payment-modal");
const paymentCloseBtn = document.getElementById("payment-close-btn");
const paymentModalOverlay = document.getElementById("payment-modal-overlay");
const paymentItemImg = document.getElementById("payment-item-img");
const paymentItemTitle = document.getElementById("payment-item-title");
const paymentItemFee = document.getElementById("payment-item-fee");
const paymentForm = document.getElementById("payment-form");

// ==========================================
// CORE FUNCTIONS & IMPLEMENTATION
// ==========================================

// Scroll & Navigation Styling
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// Mobile Nav Toggle
if (burgerMenu) {
    burgerMenu.addEventListener("click", () => {
        burgerMenu.classList.toggle("active");
        navMenu.classList.toggle("active");
    });
}

// Close Mobile Menu on Link Click
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        burgerMenu.classList.remove("active");
        navMenu.classList.remove("active");
    });
});

// Category quick jump filters
categoryCards.forEach(card => {
    card.addEventListener("click", () => {
        const cat = card.getAttribute("data-category");
        
        // 1. Select the category filter tag
        const correspondingTag = categoryTags.querySelector(`[data-filter="${cat}"]`);
        if (correspondingTag) {
            categoryTags.querySelectorAll(".tag-btn").forEach(btn => btn.classList.remove("active"));
            correspondingTag.classList.add("active");
            activeCategoryFilter = cat;
        }

        // 2. Clear other filters for clean view
        activeHostelFilter = "all";
        hostelTabs.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
        hostelTabs.querySelector(`[data-hostel="all"]`).classList.add("active");

        // 3. Scroll to marketplace section
        document.getElementById("marketplace").scrollIntoView({ behavior: "smooth" });
        
        // 4. Trigger Inventory render
        filterAndRenderInventory();
    });
});

// Initialize Inventory Render
function renderInventory(itemsToRender) {
    inventoryGrid.innerHTML = "";
    
    if (itemsToRender.length === 0) {
        inventoryGrid.innerHTML = `
            <div class="no-results">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search-code"><path d="m13 13.5 2-2.5-2-2.5"/><path d="m21 21-4.3-4.3"/><path d="M9 8.5 7 11l2 2.5"/><circle cx="11" cy="11" r="8"/></svg>
                <h3>No items found</h3>
                <p>Try resetting filters or searching for something else.</p>
            </div>
        `;
        return;
    }
    
    itemsToRender.forEach(item => {
        const itemCard = document.createElement("div");
        itemCard.className = "item-card";
        itemCard.innerHTML = `
            <div class="item-image-wrapper">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
                <span class="badge badge-success item-badge">Available</span>
            </div>
            <div class="item-info">
                <div class="item-meta">
                    <span>${formatCategoryName(item.category)}</span>
                    <span style="font-weight: 700; color: var(--primary);">${item.cost} / ${item.duration}</span>
                </div>
                <h3 class="item-title">${item.title}</h3>
                <p style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.25rem;">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                    ${formatHostelName(item.hostelBlock)}, ${item.room}
                </p>
                <div class="item-owner">
                    <div class="owner-avatar">${item.ownerAvatar}</div>
                    <div class="owner-details">
                        <h5>${item.ownerName}</h5>
                        <p>Student Host</p>
                    </div>
                </div>
            </div>
            <div class="item-card-action">
                <button class="btn btn-primary borrow-btn" data-id="${item.id}">Borrow Now</button>
            </div>
        `;
        inventoryGrid.appendChild(itemCard);
    });

    // Add Borrow Listeners
    document.querySelectorAll(".borrow-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            openBorrowModal(id);
        });
    });
}

function formatCategoryName(cat) {
    const formats = {
        electronics: "Electronics",
        books: "Study & Books",
        calculators: "Calculators",
        outdoors: "Weather Gear",
        lab: "Lab Equipment",
        appliances: "Appliances"
    };
    return formats[cat] || cat;
}

function formatHostelName(block) {
    const formats = {
        "block-a": "Block A",
        "block-b": "Block B",
        "block-c": "Block C",
        "girls-hostel": "Girls Hostel"
    };
    return formats[block] || block;
}

// Filtering Logic
function filterAndRenderInventory() {
    inventoryGrid.style.opacity = "0.3";
    setTimeout(() => {
        const filtered = currentItems.filter(item => {
            const matchesHostel = activeHostelFilter === "all" || item.hostelBlock === activeHostelFilter;
            const matchesCategory = activeCategoryFilter === "all" || item.category === activeCategoryFilter;
            const matchesSearch = item.title.toLowerCase().includes(searchFilterQuery.toLowerCase()) ||
                                  item.ownerName.toLowerCase().includes(searchFilterQuery.toLowerCase());
            
            return matchesHostel && matchesCategory && matchesSearch;
        });
        renderInventory(filtered);
        inventoryGrid.style.opacity = "1";
    }, 200);
}

// Hostel Tab Event Listeners
hostelTabs.addEventListener("click", (e) => {
    if (e.target.classList.contains("tab-btn")) {
        hostelTabs.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
        e.target.classList.add("active");
        activeHostelFilter = e.target.getAttribute("data-hostel");
        filterAndRenderInventory();
    }
});

// Category Tag Event Listeners
categoryTags.addEventListener("click", (e) => {
    if (e.target.classList.contains("tag-btn")) {
        categoryTags.querySelectorAll(".tag-btn").forEach(btn => btn.classList.remove("active"));
        e.target.classList.add("active");
        activeCategoryFilter = e.target.getAttribute("data-filter");
        filterAndRenderInventory();
    }
});

// Search input handling
inventorySearch.addEventListener("input", (e) => {
    searchFilterQuery = e.target.value;
    filterAndRenderInventory();
});

// Hero Search Redirect
heroSearchBtn.addEventListener("click", () => {
    const query = heroSearchInput.value.trim();
    if (query) {
        searchFilterQuery = query;
        inventorySearch.value = query;
        
        // Scroll to marketplace
        document.getElementById("marketplace").scrollIntoView({ behavior: "smooth" });
        
        // Reset subfilters to default
        activeHostelFilter = "all";
        activeCategoryFilter = "all";
        
        hostelTabs.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
        hostelTabs.querySelector(`[data-hostel="all"]`).classList.add("active");
        
        categoryTags.querySelectorAll(".tag-btn").forEach(btn => btn.classList.remove("active"));
        categoryTags.querySelector(`[data-filter="all"]`).classList.add("active");
        
        filterAndRenderInventory();
    } else {
        document.getElementById("marketplace").scrollIntoView({ behavior: "smooth" });
    }
});

heroSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        heroSearchBtn.click();
    }
});

// ==========================================
// TIMELINE TOGGLING
// ==========================================
function renderTimeline(type) {
    timelineContainer.innerHTML = "";
    const steps = TIMELINES[type];
    
    steps.forEach(step => {
        const stepElement = document.createElement("div");
        stepElement.className = "timeline-step";
        stepElement.innerHTML = `
            <div class="step-number-container">
                <div class="step-number">${step.step}</div>
                <div class="step-line"></div>
            </div>
            <div class="step-icon">${step.icon}</div>
            <h3>${step.title}</h3>
            <p>${step.desc}</p>
        `;
        timelineContainer.appendChild(stepElement);
    });
}

// Toggle Event Listeners
toggleBorrowerBtn.addEventListener("click", () => {
    toggleBorrowerBtn.classList.add("active");
    toggleLenderBtn.classList.remove("active");
    renderTimeline("borrower");
});

toggleLenderBtn.addEventListener("click", () => {
    toggleLenderBtn.classList.add("active");
    toggleBorrowerBtn.classList.remove("active");
    renderTimeline("lender");
});

// ==========================================
// FAQ ACCORDIONS
// ==========================================
document.querySelectorAll(".faq-question").forEach(q => {
    q.addEventListener("click", () => {
        const faqItem = q.parentElement;
        const isActive = faqItem.classList.contains("active");
        
        // Close all other FAQ items
        document.querySelectorAll(".faq-item").forEach(item => {
            item.classList.remove("active");
        });
        
        // Toggle selected FAQ item
        if (!isActive) {
            faqItem.classList.add("active");
        }
    });
});

// ==========================================
// MODAL WORKFLOWS & FORM ACTIONS
// ==========================================

// Borrow Modal Actions
function openBorrowModal(id) {
    selectedBorrowItem = currentItems.find(item => item.id === id);
    if (!selectedBorrowItem) return;
    
    modalItemImg.src = selectedBorrowItem.image;
    modalItemTitle.textContent = selectedBorrowItem.title;
    modalItemCost.textContent = `${selectedBorrowItem.cost} / ${selectedBorrowItem.duration}`;
    
    borrowModal.classList.add("active");
}

function closeBorrowModal() {
    borrowModal.classList.remove("active");
    borrowForm.reset();
}

borrowCloseBtn.addEventListener("click", closeBorrowModal);
borrowModalOverlay.addEventListener("click", closeBorrowModal);

borrowForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const duration = document.getElementById("borrow-duration").value;
    const location = document.getElementById("borrower-hostel").value.trim();
    
    if (!location) {
        showToast("Please enter your hostel and room number.");
        return;
    }
    
    // Add to borrowedItems state
    const isFree = selectedBorrowItem.cost.toLowerCase() === "free";
    const durationMapping = {
        "few-hours": "Today",
        "1-day": "Tomorrow",
        "2-days": "In 2 Days",
        "3-days": "In 3 Days",
        "1-week": "In 1 Week"
    };
    const returnText = durationMapping[duration] || duration;
    
    const newBorrow = {
        id: `borrow-${Date.now()}`,
        title: selectedBorrowItem.title,
        lenderName: selectedBorrowItem.ownerName,
        returnDate: returnText,
        leaseStatus: "Active",
        paymentStatus: isFree ? "Free" : "Pending Payment",
        cost: selectedBorrowItem.cost,
        image: selectedBorrowItem.image
    };
    borrowedItems.unshift(newBorrow);
    renderDashboard();
    
    // Close borrow modal
    closeBorrowModal();
    
    // Open custom success modal
    successModalTitle.textContent = "Borrow Request Sent!";
    successModalDesc.textContent = `Your request to borrow "${selectedBorrowItem.title}" has been successfully forwarded to ${selectedBorrowItem.ownerName}. They will connect with you at your room (${location}) or phone shortly.`;
    successModal.classList.add("active");
});

// Lend Modal Actions
function openLendModal() {
    lendModal.classList.add("active");
}

function closeLendModal() {
    lendModal.classList.remove("active");
    lendForm.reset();
}

triggerLendBtns.forEach(btn => btn.addEventListener("click", openLendModal));
lendCloseBtn.addEventListener("click", closeLendModal);
lendModalOverlay.addEventListener("click", closeLendModal);

lendForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const title = document.getElementById("lend-title").value.trim();
    const category = document.getElementById("lend-category").value;
    const hostel = document.getElementById("lend-hostel").value.trim();
    const duration = document.getElementById("lend-duration").value.trim();
    const cost = document.getElementById("lend-cost").value.trim();
    let image = document.getElementById("lend-image").value.trim();
    
    if (!title || !hostel || !duration || !cost) {
        showToast("Please fill in all required fields.");
        return;
    }
    
    // Image fallback placeholder
    if (!image) {
        const fallbacks = {
            electronics: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80",
            books: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
            calculators: "https://images.unsplash.com/photo-1574607383476-f517f220d398?auto=format&fit=crop&w=600&q=80",
            outdoors: "https://images.unsplash.com/photo-1527788263495-31a1ee83d558?auto=format&fit=crop&w=600&q=80",
            lab: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=600&q=80",
            appliances: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80"
        };
        image = fallbacks[category] || fallbacks.electronics;
    }
    
    // Create new item object
    const newItem = {
        id: `item-${Date.now()}`,
        title,
        category,
        hostelBlock: hostel.toLowerCase().replace(/[\s\.]+/g, "-"),
        room: hostel,
        ownerName: "You (Verified Student)",
        ownerAvatar: "ME",
        cost,
        duration,
        image
    };
    
    // Add to state and render
    currentItems.unshift(newItem);
    filterAndRenderInventory();
    
    // Add to user's lentItems list in Dashboard
    lentItems.unshift({
        id: newItem.id,
        title: newItem.title,
        borrowerName: "None Yet",
        duration: newItem.duration,
        leaseStatus: "Listed",
        cost: newItem.cost
    });
    renderDashboard();
    
    // Update Stats count
    statItems.textContent = `${currentItems.length}+`;
    
    // Close modal
    closeLendModal();
    
    // Open Success Modal
    successModalTitle.textContent = "Item Listed!";
    successModalDesc.textContent = `"${title}" has been successfully added to the live catalog. Hostel mates in your block can now find and request to borrow it.`;
    successModal.classList.add("active");
});

// Success Modal Close
function closeSuccessModal() {
    successModal.classList.remove("active");
}
successCloseBtn.addEventListener("click", closeSuccessModal);
successModalOverlay.addEventListener("click", closeSuccessModal);

// ==========================================
// TOAST NOTIFICATIONS
// ==========================================
function showToast(message) {
    toastText.textContent = message;
    toast.classList.add("active");
    
    setTimeout(() => {
        toast.classList.remove("active");
    }, 4000);
}

// ==========================================
// FORM SUBMISSION HANDLERS
// ==========================================

// Contact Form Submit Handler
contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();
    const submitBtn = document.getElementById("contact-submit-btn");
    
    if (!name || !email || !message) {
        showToast("Please fill out all the fields in the contact form.");
        return;
    }
    
    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;
    
    setTimeout(() => {
        submitBtn.textContent = "Send Message";
        submitBtn.disabled = false;
        contactForm.reset();
        
        // Success Modal
        successModalTitle.textContent = "Message Sent!";
        successModalDesc.textContent = `Thank you, ${name}! Your inquiry has been received. Our campus lead team will reach out to you at ${email} within 24 hours.`;
        successModal.classList.add("active");
    }, 1500);
});

// Newsletter Form Submit Handler
newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = newsletterForm.querySelector(".newsletter-input");
    const emailVal = emailInput.value.trim();
    
    if (emailVal) {
        showToast("Thank you for joining our newsletter!");
        emailInput.value = "";
    }
});

// ==========================================
// SCROLL REVEAL OBSERVER
// ==========================================
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target); // Reveal only once
        }
    });
}, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
});

revealElements.forEach(el => revealObserver.observe(el));

// ==========================================
// STUDENT DASHBOARD & PAYMENT LOGIC
// ==========================================

function renderDashboard() {
    if (!borrowedItemsList || !lentItemsList) return;

    // Render Borrowed Items Table
    borrowedItemsList.innerHTML = "";
    if (borrowedItems.length === 0) {
        borrowedItemsList.innerHTML = `
            <tr>
                <td colspan="6" style="padding: 2.5rem 1rem; color: var(--text-light); text-align: center;">
                    You haven't borrowed any items yet. Explore the Marketplace above to start!
                </td>
            </tr>
        `;
    } else {
        borrowedItems.forEach(item => {
            const tr = document.createElement("tr");
            tr.style.borderBottom = "1px solid var(--border)";
            
            // Payment badge classes & text
            let payBadgeClass = "badge-free";
            let payText = "Free";
            let actionBtnHtml = `<span style="font-size: 0.85rem; color: var(--text-light);">No action needed</span>`;
            
            if (item.paymentStatus === "Pending Payment") {
                payBadgeClass = "badge-pending";
                payText = "Pending Payment";
                actionBtnHtml = `<button class="btn btn-secondary pay-btn" data-id="${item.id}" style="padding: 0.35rem 0.75rem; font-size: 0.8rem;">Pay Now</button>`;
            } else if (item.paymentStatus === "Paid") {
                payBadgeClass = "badge-paid";
                payText = "Paid";
            }
            
            tr.innerHTML = `
                <td style="padding: 1rem; display: flex; align-items: center; gap: 0.75rem; font-weight: 600;">
                    <img src="${item.image}" alt="${item.title}" style="width: 40px; height: 40px; border-radius: var(--radius-sm); object-fit: cover;">
                    <span>${item.title}</span>
                </td>
                <td style="padding: 1rem; color: var(--text-dark);">${item.lenderName}</td>
                <td style="padding: 1rem; color: var(--text-light);">${item.returnDate}</td>
                <td style="padding: 1rem;"><span class="badge badge-primary">${item.leaseStatus}</span></td>
                <td style="padding: 1rem;"><span class="badge ${payBadgeClass}">${payText}</span></td>
                <td style="padding: 1rem;">${actionBtnHtml}</td>
            `;
            borrowedItemsList.appendChild(tr);
        });
    }

    // Render Lent Items Table
    lentItemsList.innerHTML = "";
    if (lentItems.length === 0) {
        lentItemsList.innerHTML = `
            <tr>
                <td colspan="6" style="padding: 2.5rem 1rem; color: var(--text-light); text-align: center;">
                    You aren't lending any items currently. Click "Lend an Item" above to list one!
                </td>
            </tr>
        `;
    } else {
        lentItems.forEach(item => {
            const tr = document.createElement("tr");
            tr.style.borderBottom = "1px solid var(--border)";
            tr.innerHTML = `
                <td style="padding: 1rem; font-weight: 600;">${item.title}</td>
                <td style="padding: 1rem; color: var(--text-dark);">${item.borrowerName}</td>
                <td style="padding: 1rem; color: var(--text-light);">${item.duration}</td>
                <td style="padding: 1rem;"><span class="badge badge-success">${item.leaseStatus}</span></td>
                <td style="padding: 1rem; font-weight: 700; color: var(--primary);">${item.cost}</td>
                <td style="padding: 1rem;"><button class="btn btn-secondary cancel-lend-btn" data-id="${item.id}" style="padding: 0.35rem 0.75rem; font-size: 0.8rem; border-color: #ef4444; color: #ef4444; background: transparent;">Cancel</button></td>
            `;
            lentItemsList.appendChild(tr);
        });
    }

    // Update Stats Summary
    const activeBorrowsCount = borrowedItems.filter(item => item.leaseStatus === "Active").length;
    dashboardActiveBorrows.textContent = `${activeBorrowsCount} Item${activeBorrowsCount !== 1 ? 's' : ''}`;
    
    // Total saved is $85 base + $12.50 for every borrow item
    const savedAmount = 85.00 + (borrowedItems.length * 12.50);
    dashboardTotalSaved.textContent = `$${savedAmount.toFixed(2)}`;
    
    // Eco points = 120 + 20 for each borrow / lend action
    const ecoPointsVal = 120 + (borrowedItems.length * 20) + (lentItems.length * 30);
    dashboardEcoPoints.textContent = `${ecoPointsVal} pts`;

    // Hook up Pay Button Listeners
    document.querySelectorAll(".pay-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const borrowId = btn.getAttribute("data-id");
            openPaymentModal(borrowId);
        });
    });

    // Hook up Cancel Lend Button Listeners
    document.querySelectorAll(".cancel-lend-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const lendId = btn.getAttribute("data-id");
            lentItems = lentItems.filter(item => item.id !== lendId);
            // Also remove from current catalog if it was listed there
            currentItems = currentItems.filter(item => item.id !== lendId);
            filterAndRenderInventory();
            renderDashboard();
            showToast("Item listing cancelled successfully.");
        });
    });
}

// Payment Modal Logic
function openPaymentModal(borrowId) {
    selectedPaymentItem = borrowedItems.find(item => item.id === borrowId);
    if (!selectedPaymentItem) return;

    paymentItemImg.src = selectedPaymentItem.image;
    paymentItemTitle.textContent = selectedPaymentItem.title;
    paymentItemFee.textContent = `${selectedPaymentItem.cost} Total`;

    paymentModal.classList.add("active");
}

// Handle payment option toggles
const paymentOptions = document.querySelectorAll(".payment-method-option");
paymentOptions.forEach(opt => {
    opt.addEventListener("click", () => {
        paymentOptions.forEach(o => {
            o.classList.remove("active");
            o.style.borderColor = "var(--border)";
            o.style.backgroundColor = "transparent";
            o.querySelector("span").style.color = "var(--text-light)";
        });
        opt.classList.add("active");
        opt.style.borderColor = "var(--primary)";
        opt.style.backgroundColor = "var(--primary-light)";
        opt.querySelector("span").style.color = "var(--primary)";
    });
});

function closePaymentModal() {
    paymentModal.classList.remove("active");
    paymentForm.reset();
    selectedPaymentItem = null;
}

if (paymentCloseBtn) {
    paymentCloseBtn.addEventListener("click", closePaymentModal);
}
if (paymentModalOverlay) {
    paymentModalOverlay.addEventListener("click", closePaymentModal);
}

if (paymentForm) {
    paymentForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        if (!selectedPaymentItem) return;

        // Simulate payment validation processing
        const submitBtn = document.getElementById("payment-submit-btn");
        submitBtn.textContent = "Processing Payment...";
        submitBtn.disabled = true;

        setTimeout(() => {
            // Update payment status in state
            selectedPaymentItem.paymentStatus = "Paid";
            
            // Reset button state
            submitBtn.textContent = "Pay & Confirm Lease";
            submitBtn.disabled = false;
            
            // Close modal
            closePaymentModal();
            
            // Re-render dashboard
            renderDashboard();
            
            // Toast notification
            showToast("Payment successful! Transaction ID: TXN" + Math.floor(Math.random() * 900000 + 100000));
        }, 1200);
    });
}

// Dashboard Tabs Switch Listener
const dashTabBtns = document.querySelectorAll(".dash-tab-btn");
const dashPanels = document.querySelectorAll(".dashboard-panel");

dashTabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        dashTabBtns.forEach(b => {
            b.classList.remove("active");
            b.style.color = "var(--text-light)";
            b.style.borderBottomColor = "transparent";
        });
        btn.classList.add("active");
        btn.style.color = "var(--text-dark)";
        btn.style.borderBottomColor = "var(--primary)";

        const tabName = btn.getAttribute("data-dash-tab");
        dashPanels.forEach(panel => {
            if (panel.id === `panel-${tabName}`) {
                panel.style.display = "block";
                panel.classList.add("active");
            } else {
                panel.style.display = "none";
                panel.classList.remove("active");
            }
        });
    });
});

// ==========================================
// INITIAL SETUP
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    renderInventory(currentItems);
    renderTimeline("borrower");
    renderDashboard();
});
