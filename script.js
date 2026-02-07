// --------------------------
// CART FUNCTIONALITY
// --------------------------
const cartPopup = document.getElementById('cart-popup');
const cartItems = document.getElementById('cart-items');

function closeCart() {
    cartPopup.style.display = 'none';
}

const miniCart = document.getElementById('mini-cart');
const miniCartItems = document.getElementById('mini-cart-items');
const cartTotal = document.getElementById('cart-total');

let cart = {}; // Store product name as key and quantity as value

function closeMiniCart() {
    miniCart.classList.remove('show');
}

document.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.product-card');
        const name = card.querySelector('h3').textContent;

        // Add or increment product in cart
        if(cart[name]) {
            cart[name].qty += 1;
        } else {
            cart[name] = { qty: 1 };
        }

        updateMiniCart();
        miniCart.classList.add('show');
    });
});

function updateMiniCart() {
    miniCartItems.innerHTML = '';
    let totalItems = 0;

    for(let name in cart) {
        totalItems += cart[name].qty;

        const li = document.createElement('li');
        li.innerHTML = `
            <span>${name}</span>
            <div class="cart-qty">
                <button onclick="changeQty('${name}', -1)">-</button>
                <span>${cart[name].qty}</span>
                <button onclick="changeQty('${name}', 1)">+</button>
            </div>
        `;
        miniCartItems.appendChild(li);
    }

    cartTotal.textContent = `Total Items: ${totalItems}`;

    if(totalItems === 0) miniCart.classList.remove('show');
}

function changeQty(name, delta) {
    if(cart[name]) {
        cart[name].qty += delta;
        if(cart[name].qty <= 0) delete cart[name];
        updateMiniCart();
    }
}


// --------------------------
// ORDER FORM FUNCTIONALITY
// --------------------------
const orderPopup = document.getElementById('order-popup');
const orderName = document.getElementById('order-product-name');

function closeOrder() {
    orderPopup.style.display = 'none';
}

document.querySelectorAll('.order-now').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.product-card');
        orderName.textContent = `Order: ${card.querySelector('h3').textContent}`;

        orderPopup.style.display = 'flex';
    });
});

// Close popup when clicking outside
window.addEventListener('click', (e) => {
    if(e.target === cartPopup) closeCart();
    if(e.target === orderPopup) closeOrder();
});

// Form submission demo
document.getElementById('order-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Order submitted successfully!');
    closeOrder();
});

const track = document.querySelector('.review-track');
const cards = document.querySelectorAll('.review-card');
const dotsContainer = document.querySelector('.slider-dots');

let index = 0;

// Create dots dynamically
cards.forEach((_, i) => {
    const dot = document.createElement('button');
    if(i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => {
        index = i;
        updateSlider();
    });
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.slider-dots button');

function updateSlider() {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach(dot => dot.classList.remove('active'));
    dots[index].classList.add('active');
}

// Optional: auto-slide every 5 seconds
setInterval(() => {
    index = (index + 1) % cards.length;
    updateSlider();
}, 5000);
// Verse data
// Verse data
const verses = {
    Green: {
        title: "Anxiety",
        arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
        english: "Surely, in the remembrance of Allah do hearts find peace.",
        urdu: "بیشک اللہ کی یاد میں دلوں کو سکون ملتا ہے۔"
    },
    Blue: {
        title: "Happy",
        arabic: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
        english: "So which of the favors of your Lord will you deny?",
        urdu: "پس تمہارے رب کی کون سی نعمت کو تم جھٹلاؤ گے؟"
    },
    Yellow: {
        title: "Thankful",
        arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
        english: "If you are grateful, I will surely increase you.",
        urdu: "اگر تم شکر کرو گے تو میں تمہیں بڑھا دوں گا۔"
    },
    Red: {
        title: "Sad",
        arabic: "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا",
        english: "Do not be sad; indeed, Allah is with us.",
        urdu: "غم نہ کرو، بیشک اللہ ہمارے ساتھ ہے۔"
    },
    Purple: {
        title: "Angry",
        arabic: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ",
        english: "And your Lord is going to give you, and you will be satisfied.",
        urdu: "اور عنقریب تمہارا رب تمہیں اتنا دے گا کہ تم راضی ہو جاؤ گے۔"
    },
    Pink: {
        title: "Motivated",
        arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
        english: "Indeed, with every hardship, there is an ease.",
        urdu: "بیشک ہر مشکل کے ساتھ آسانی بھی ہے۔"
    }
};

// Show popup
const buttons = document.querySelectorAll(".color-card button");
const popup = document.getElementById("verse-popup");
const verseTitle = document.getElementById("verse-title");
const verseArabic = document.getElementById("verse-arabic");
const verseEnglish = document.getElementById("verse-english");
const verseUrdu = document.getElementById("verse-urdu");

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const color = btn.dataset.color;
        const verse = verses[color];

        verseTitle.textContent = verse.title;
        verseArabic.textContent = verse.arabic;
        verseEnglish.textContent = verse.english;
        verseUrdu.textContent = verse.urdu;

        popup.style.display = "block";
    });
});

// Close popup
function closeVerse() {
    popup.style.display = "none";
}
