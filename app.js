/**
 * Harda Mart Site Configuration
 * Update your contact details, Play Store link, and social media URLs below.
 */
const SITE_CONFIG = {
  phone: "XXXXXXXXXX",
  email: "XXXX@gmail.com",
  address: "XXXXXXXXXXXXXXXXXXXXXXXXX",
  playStoreUrl: "PASTE_YOUR_PLAY_STORE_APP_LINK_HERE",
  socialLinks: {
    facebook: "",
    youtube: "",
    whatsapp: ""
  }
};

function getPages() {
  const { phone, email, address } = SITE_CONFIG;
  return {
    privacy: [
      "Privacy Policy",
      `
        <p><strong>Harda Mart</strong> respects your privacy. This policy explains what information may be collected when you visit our website, create an account, place an order, or contact our team.</p>
        <h3>1. Information we collect</h3>
        <p>We may collect information you provide, such as your name, mobile number, email address, delivery address, and order details. Basic technical information such as device type, browser, and website usage may also be collected.</p>
        <h3>2. How we use information</h3>
        <ul>
          <li>To process and deliver orders.</li>
          <li>To contact you about orders, support requests, or important service updates.</li>
          <li>To improve our website, products, and customer experience.</li>
          <li>To prevent misuse, fraud, and unauthorized activity.</li>
        </ul>
        <h3>3. Sharing of information</h3>
        <p>We do not sell your personal information. Information may be shared with delivery, payment, technology, or support partners only where reasonably required to provide the service, or where required by law.</p>
        <h3>4. Cookies and security</h3>
        <p>Our website may use cookies or similar technologies for essential functions and to understand website usage. We use reasonable safeguards, but no internet transmission or storage method can be guaranteed completely secure.</p>
        <h3>5. Your choices and contact</h3>
        <p>You may contact us to request access, correction, or deletion of eligible personal information. Some records may need to be retained for legal, accounting, or order-related purposes.</p>
        <p><strong>Privacy contact:</strong> ${phone} · ${email}</p>
      `
    ],
    terms: [
      "Terms & Conditions",
      `
        <p>Welcome to Harda Mart. By accessing this website or using our services, you agree to these Terms &amp; Conditions. Please read them before placing an order.</p>
        <h3>1. Use of the service</h3>
        <p>You agree to provide accurate information and use the website only for lawful purposes. You are responsible for keeping your account credentials and contact details up to date.</p>
        <h3>2. Products and availability</h3>
        <p>Product images are for representation. Fresh produce may naturally vary in size, colour, shape, and weight. Product availability, prices, offers, and substitutions may change without prior notice. The final order details shown at checkout will apply.</p>
        <h3>3. Orders and payment</h3>
        <p>An order request is subject to acceptance and product availability. We may contact you to confirm an order or resolve an issue. Payment options, applicable charges, and the order total will be displayed during checkout.</p>
        <h3>4. Delivery</h3>
        <p>Delivery estimates are indicative and may be affected by location, weather, traffic, product availability, or other circumstances. Please provide a complete delivery address and an accessible contact number.</p>
        <h3>5. Cancellations, refunds and returns</h3>
        <p>Requests are handled under the Cancellation Policy and Refund Policy displayed on this website. Perishable products may have special eligibility conditions.</p>
        <h3>6. Website content</h3>
        <p>Website text, branding, graphics, and other materials may not be copied or used commercially without permission. We may update, suspend, or modify website features when necessary.</p>
        <h3>7. Limitation and changes</h3>
        <p>To the extent permitted by applicable law, Harda Mart is not responsible for indirect losses arising from temporary website unavailability or circumstances outside reasonable control. These terms may be updated from time to time.</p>
        <h3>8. Contact</h3>
        <p>For questions about these terms: ${phone} · ${email}</p>
      `
    ],
    about: [
      "About Us",
      `
        <p><strong>Harda Mart – Freshness at your Doorstep.</strong></p>
        <p>Harda Mart is presented as a convenient destination for fresh fruits, vegetables, and everyday grocery essentials. Our aim is to make everyday shopping simple, convenient, and reliable.</p>
        <h3>What we focus on</h3>
        <ul>
          <li>Freshness: helping customers shop for everyday fresh essentials.</li>
          <li>Convenience: a simple online shopping experience.</li>
          <li>Delivery: bringing orders to the address provided, subject to service availability.</li>
          <li>Customer support: helping customers with order and service questions.</li>
        </ul>
        <p>Product range, delivery availability, prices, and offers may vary by location and current stock.</p>
        <p><strong>Contact:</strong> ${phone} · ${email}</p>
      `
    ],
    contact: [
      "Contact Us",
      `
        <p>We are here to help with orders, products, delivery questions, payments, and feedback.</p>
        <h3>Customer care</h3>
        <p><strong>Phone / WhatsApp:</strong> ${phone}<br><strong>Email:</strong> ${email}</p>
        <h3>Business details</h3>
        <p><strong>Business name:</strong> Harda Mart<br><strong>Address:</strong> ${address}</p>
        <h3>When you contact us</h3>
        <p>Please share your name and order ID (if applicable). Do not share your password, OTP, card PIN, or other confidential payment credentials.</p>
      `
    ],
    refund: [
      "Refund Policy",
      `
        <p>This policy explains how Harda Mart handles eligible refund requests.</p>
        <h3>1. When to contact us</h3>
        <p>Contact us as soon as possible if an item is missing, damaged, incorrect, spoiled on arrival, or if you believe you were charged incorrectly. Please provide your order ID and a clear description; photographs may help us review a product issue.</p>
        <h3>2. Review</h3>
        <p>Each request is reviewed against the order details and the nature of the issue. We may ask for additional information before deciding whether a refund or another resolution is appropriate.</p>
        <h3>3. Approved refunds</h3>
        <p>Where a refund is approved, it will generally be initiated to the original payment method where possible. The time taken for the amount to appear depends on the bank, payment provider, and payment method.</p>
        <h3>4. Not eligible</h3>
        <p>Requests may be declined where the issue is not supported by the available order information, the product has been mishandled after delivery, or the request falls outside applicable policy or law.</p>
        <h3>5. How to request</h3>
        <p>Contact ${phone} or ${email} with your order ID, registered phone number, and details of the issue.</p>
      `
    ],
    cancellation: [
      "Cancellation Policy",
      `
        <p>We understand that plans can change. Please contact Harda Mart as quickly as possible if you need to cancel an order.</p>
        <h3>1. Before dispatch</h3>
        <p>Cancellation requests made before an order is prepared or dispatched may be accepted, subject to order status and operational feasibility.</p>
        <h3>2. After preparation or dispatch</h3>
        <p>Once an order has been prepared or handed to a delivery partner, cancellation may not be possible. Please contact support for assistance.</p>
        <h3>3. Cancellation by Harda Mart</h3>
        <p>An order may be cancelled if products are unavailable, the delivery location cannot be served, payment is not confirmed where required, or an operational issue prevents fulfilment. Any eligible payment refund will be handled under the Refund Policy.</p>
        <h3>4. Request a cancellation</h3>
        <p>Call or message ${phone}, or email ${email}. Share your order ID and registered phone number.</p>
      `
    ],
    disclaimer: [
      "Disclaimer",
      `
        <p>Information on the Harda Mart website is provided for general shopping and service information.</p>
        <h3>Products and images</h3>
        <p>Images are illustrative. Fresh fruits and vegetables are natural products and may vary in appearance, size, colour, and weight. Descriptions and availability are subject to change.</p>
        <h3>Prices and offers</h3>
        <p>Prices, discounts, stock, and promotional offers may change. Applicable prices and charges will be shown during the order process.</p>
        <h3>External services</h3>
        <p>Links to third-party services, including app stores or payment providers, are provided for convenience. Their services are governed by their own terms and privacy policies.</p>
        <h3>Contact</h3>
        <p>For clarification, contact ${phone} or ${email}.</p>
      `
    ],
    deletion: [
      "Data Deletion Policy",
      `
        <p>You may contact Harda Mart to request deletion of personal information associated with your account, subject to applicable law and legitimate record-retention requirements.</p>
        <h3>How to request deletion</h3>
        <ol>
          <li>Email ${email} or call ${phone}.</li>
          <li>Use the subject line “Data Deletion Request”.</li>
          <li>Provide your registered phone number or email so we can identify the relevant account. Do not send passwords or OTPs.</li>
        </ol>
        <h3>Verification and processing</h3>
        <p>We may take reasonable steps to verify the request. We will review it and delete or anonymize eligible information where appropriate. Certain order, transaction, fraud-prevention, or legally required records may need to be retained for the required period.</p>
        <h3>Effect of deletion</h3>
        <p>Deleting account data may affect your ability to access order history or use account-based features.</p>
      `
    ],
    community: [
      "Community Guidelines",
      `
        <p>Harda Mart aims to maintain a respectful and safe experience for customers and visitors.</p>
        <ul>
          <li>Provide genuine and accurate account, delivery, and order information.</li>
          <li>Communicate respectfully with customer support and delivery personnel.</li>
          <li>Do not post abusive, threatening, discriminatory, misleading, or unlawful content.</li>
          <li>Do not misuse promotions, payment methods, accounts, or website features.</li>
          <li>Do not attempt unauthorized access, disrupt the website, or share harmful links or files.</li>
          <li>Use reviews and feedback to describe genuine experiences.</li>
        </ul>
        <p>We may review reported misuse and take reasonable action, including removing content or restricting access where appropriate and permitted by law.</p>
        <p>Report a concern: ${phone} · ${email}</p>
      `
    ],
    support: [
      "24×7 Support",
      `
        <p>Need help with Harda Mart? Contact our support team for order, product, delivery, payment, or account-related questions.</p>
        <p><strong>Phone / WhatsApp:</strong> ${phone}<br><strong>Email:</strong> ${email}</p>
        <p>Please include your order ID (if you have one), registered phone number, and a short description of the issue. Never share your password, OTP, PIN, or full card details.</p>
      `
    ]
  };
}

const backdrop = document.getElementById("modalBackdrop");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeBtn = document.getElementById("closeModal");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

// Populate footer contact details from SITE_CONFIG
document.getElementById("footerPhone").textContent = SITE_CONFIG.phone;
document.getElementById("footerEmail").textContent = SITE_CONFIG.email;
document.getElementById("footerAddress").textContent = SITE_CONFIG.address;

function setMobileMenu(open) {
  if (!menuToggle || !mobileNav) return;
  menuToggle.setAttribute("aria-expanded", String(open));
  mobileNav.hidden = !open;
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    setMobileMenu(!isExpanded);
  });
}

if (mobileNav) {
  mobileNav.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => setMobileMenu(false));
  });
}

function openPage(key) {
  if (key === "home") {
    closePage();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (key === "app") {
    const url = SITE_CONFIG.playStoreUrl;
    if (url && url !== "PASTE_YOUR_PLAY_STORE_APP_LINK_HERE") {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    modalTitle.textContent = "Download Harda Mart App";
    modalBody.innerHTML = `
      <p>Get the Harda Mart app from Google Play Store for fast ordering of fresh fruits, vegetables, and groceries.</p>
      <p><strong>Google Play URL:</strong> <code>${url}</code></p>
      <p>Update <code>SITE_CONFIG.playStoreUrl</code> in <code>app.js</code> with your live Google Play Store link when the app is published.</p>
    `;
  } else if (key === "social") {
    modalTitle.textContent = "Social Media";
    modalBody.innerHTML = `
      <p>Connect with Harda Mart on Facebook, YouTube, and WhatsApp.</p>
      <p>Update <code>SITE_CONFIG.socialLinks</code> inside <code>app.js</code> with your official profile URLs when ready.</p>
    `;
  } else {
    const pages = getPages();
    const page = pages[key];
    if (!page) return;
    modalTitle.textContent = page[0];
    modalBody.innerHTML = page[1];
  }

  backdrop.hidden = false;
  backdrop.classList.add("open");
  document.body.style.overflow = "hidden";
  closeBtn.focus();
}

function closePage() {
  backdrop.classList.remove("open");
  backdrop.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-page]").forEach((el) => {
  el.addEventListener("click", (event) => {
    if (el.tagName === "A" && el.dataset.page === "home") {
      event.preventDefault();
    }
    openPage(el.dataset.page);
  });
});

document.querySelectorAll("[data-social]").forEach((el) => {
  el.addEventListener("click", () => {
    const network = el.dataset.social;
    const targetUrl = SITE_CONFIG.socialLinks[network];
    if (targetUrl) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    } else if (network === "whatsapp") {
      openPage("support");
    } else {
      openPage("social");
    }
  });
});

closeBtn.addEventListener("click", closePage);

backdrop.addEventListener("click", (event) => {
  if (event.target === backdrop) {
    closePage();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (backdrop.classList.contains("open")) {
      closePage();
    }
    setMobileMenu(false);
  }
});

// Support direct policy links via URL hash (e.g., #privacy, #terms, #deletion)
function handleHashRoute() {
  const hash = window.location.hash.replace(/^#/, "").trim();
  const pages = getPages();
  if (hash && (pages[hash] || hash === "app")) {
    openPage(hash);
  }
}

window.addEventListener("hashchange", handleHashRoute);
handleHashRoute();
