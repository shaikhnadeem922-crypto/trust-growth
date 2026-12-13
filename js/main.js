function trackEvent(name, params){try{if(typeof gtag==='function')gtag('event',name,params||{});}catch(e){}}

document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenuPanel = document.getElementById("mobileMenuPanel");

  // Mobile menu toggle
  if (mobileMenuBtn && mobileMenuPanel) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenuPanel.classList.toggle("hidden");
    });

    mobileMenuPanel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenuPanel.classList.add("hidden");
      });
    });
  }

  // Active nav link highlighting
  const currentPath = normalizePath(window.location.pathname);
  const navLinks = document.querySelectorAll(
    "a.nav-link, a.mobile-nav-link, footer a"
  );

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("http")) return;

    const linkPath = normalizePath(new URL(href, window.location.origin).pathname);
    const isActive =
      linkPath === currentPath ||
      (currentPath === "/" && linkPath === "/index.html") ||
      linkPath === currentPath + "/index.html" ||
      (linkPath === "/blog/index.html" && currentPath.startsWith("/blog"));

    if (isActive) {
      link.classList.add("active");
      if (link.classList.contains("mobile-nav-link")) {
        link.classList.add("text-[#2c5e2f]", "font-semibold");
      }
    }
  });

function initProductFilters() {
  const tabs = Array.from(document.querySelectorAll('.filter-tab[data-filter]'));
  const cards = Array.from(document.querySelectorAll('[data-category]'));
  if (!tabs.length || !cards.length) return;

  function applyFilter(filter) {
    tabs.forEach((tab) => {
      const active = tab.dataset.filter === filter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    cards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !show);
    });
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => applyFilter(tab.dataset.filter));
  });
}

  // FAQ accordion
  initFaqAccordion();

  // Product category filters
  initProductFilters();

  // Basic conversion tracking
  document.querySelectorAll('a[href*="wa.me"]').forEach((a) => {
    a.addEventListener('click', () => trackEvent('whatsapp_click', { link_url: a.href, page: window.location.pathname }));
  });
  document.querySelectorAll('a[href*="rzp.io"]').forEach((a) => {
    a.addEventListener('click', () => trackEvent('buy_click', { link_url: a.href, page: window.location.pathname }));
  });

  // Homepage customer feedback carousel
  initReviewCarousel();
  initReviewListing();
});

// Approved customer reviews may use an image containing the feedback and leave the text field empty.
// Set published: true only after approval; dates are optional and must be verified.
const reviewEntries = [
  { name: "Adv Suhail Shekason", product: "Ultimate Combo Pack", image: "images/products/one.jpg", description: "", rating: 5, date: "", feedback: "Here comes my feedback, after a genuine usage of approx 4 months, I am very delighted by the effects of this oil. It has really boosted my hair growth and made it healthier than before. I have purchased three bottles of the oil now and even recommended it to my friends. Thank you so much, and also thanks for the complimentary soap.", published: true, isExample: false },
  { name: "Shumaiza khan", product: "Ultimate Combo Pack", image: "images/products/two.jpg", description: "", rating: 4, date: "", feedback: "I purchased the hair oil and shampoo from Trust Growth on August 6, and I'm really happy with the results. The products are good quality and made my hair feel softer, smoother and healthier. I genuinely liked using them and had a very good experience. I would definitely recommend these products to others. Thank you, Trust Growth!", published: true, isExample: false },
  { name: "Aiman Shaikh", product: "Herbal Hair Oil, 100 ml", image: "images/products/three.jpg", description: "", rating: 5, date: "", feedback: "Tel bahut achcha hai aur baal ke liye bahut sahi hai. Mujhe bahut fayda hua hai, do mahina se istemal kar rahi hun.", published: true, isExample: false },
  { name: "Khlida", product: "Herbal Hair Oil, 100 ml", image: "images/products/four.jpg", description: "", rating: 4, date: "", feedback: "Bahut acha hai. Ma sha allah, meri hair growth hui hai. Thank you so much.", published: true, isExample: false },
  { name: "Gunchan", product: "Ultimate Combo Pack", image: "images/products/five.jpg", description: "", rating: 5, date: "", feedback: "Assalam alaikum. Mujhe 4 bottle oil chahiye. 1 bottle oil use karne ke baad asar malum pada hai. Meri neighbour ko bhi fayda hua hai. Mere baal bhi jhadne kam hue hain. Main proper use nahi kar paati hun, nahi to aur bhi fark malum padta.", published: true, isExample: false },
  { name: "Rizwana ", product: "2X Hair Care Combo", image: "images/products/six.jpg", description: "", rating: 5, date: "", feedback: "Ek bottle khatam ho gayi hai. Baal jhadna kuch kam hua hai. Wakai oil bahut acha hai. Mujhe aur mangana hai.", published: true, isExample: false },
  { name: "Sajiya parween", product: "Herbal Hair Oil, 100 ml", image: "images/products/seven.jpg", description: "", rating: 4, date: "", feedback: "Aaj hi dono use ki hun. Shampoo bahut acha hai, same conditioner ki tarah.", published: true, isExample: false },
  { name: "Muhammad Osama", product: "2X Hair Care Combo", image: "images/products/eight.jpg", description: "", rating: 5, date: "", feedback: "Parcel received.", published: true, isExample: false },
  { name: "Rashmi", product: "2X Hair Care Combo", image: "images/products/nine.jpg", description: "", rating: 4, date: "", feedback: "", published: true, isExample: false },
  { name: "Abhilasha Mhatre", product: "Ultimate Combo Pack", image: "images/products/ten.jpg", description: "", rating: 5, date: "", feedback: "", published: true, isExample: false }
];

function isLocalReviewPreview() {
  return window.location.protocol === "file:" ||
    ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname);
}

function isCompleteReview(review) {
  return typeof review.name === "string" && review.name.trim() &&
    typeof review.product === "string" && review.product.trim() &&
    typeof review.image === "string" && review.image.trim() &&
    Number.isInteger(review.rating) && review.rating >= 1 && review.rating <= 5 &&
    typeof review.feedback === "string";
}

function getReviewsForDisplay() {
  const examples = reviewEntries.filter((review) => review.isExample === true && isCompleteReview(review));
  const genuineReviews = reviewEntries.filter((review) =>
    review.isExample !== true && review.published === true && isCompleteReview(review)
  );
  return {
    examples: isLocalReviewPreview() ? examples : [],
    genuineReviews
  };
}


function openReviewLightbox(src, alt) {
  let lb = document.getElementById('reviewLightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'reviewLightbox';
    lb.className = 'review-lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Customer review image');
    lb.innerHTML = '<button type="button" class="review-lightbox__close" aria-label="Close image">&times;</button><img alt="">';
    document.body.appendChild(lb);
    lb.addEventListener('click', () => lb.classList.remove('is-open'));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lb.classList.remove('is-open'); });
  }
  const img = lb.querySelector('img');
  img.src = src;
  img.alt = alt || '';
  lb.classList.add('is-open');
  const btn = lb.querySelector('.review-lightbox__close');
  if (btn) btn.focus();
}

function buildReviewCard(review) {
  const card = document.createElement("article");
  card.className = "review-slide";
  card.setAttribute("role", "group");
  card.setAttribute("aria-roledescription", "slide");
  card.setAttribute("aria-label", `${review.name}, ${review.product}`);

  const media = document.createElement("div");
  media.className = "review-slide-media";

  const hasTextFeedback = typeof review.feedback === "string" && review.feedback.trim().length > 0;
  const image = document.createElement("img");
  image.className = hasTextFeedback
    ? "review-slide-image"
    : "review-slide-image review-slide-image--feedback";
  image.src = review.image;
  image.alt = hasTextFeedback
    ? `Product photo for ${review.product}`
    : `Customer feedback image for ${review.product}`;
  image.loading = "lazy";
  media.appendChild(image);
  media.setAttribute('tabindex', '0');
  media.setAttribute('role', 'button');
  media.setAttribute('aria-label', 'View larger review image');
  const openLb = () => openReviewLightbox(review.image, image.alt);
  media.addEventListener('click', openLb);
  media.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(); } });

  const content = document.createElement("div");
  content.className = "review-slide-content";

  const product = document.createElement("p");
  product.className = "review-slide-product";
  product.textContent = review.product;

  const name = document.createElement("h3");
  name.className = "text-xl font-serif font-bold mt-2";
  name.textContent = review.name;

  const meta = document.createElement("div");
  meta.className = "review-slide-meta";
  const stars = document.createElement("span");
  stars.className = "review-slide-stars";
  stars.setAttribute("aria-label", `${review.rating} out of 5 stars`);
  stars.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  meta.appendChild(stars);
  if (typeof review.date === "string" && review.date.trim()) {
    const date = document.createElement("time");
    date.textContent = review.date;
    meta.appendChild(date);
  }

  const feedback = document.createElement("p");
  feedback.className = "review-slide-feedback";
  feedback.textContent = review.feedback;

  content.append(product, name, meta);
  if (hasTextFeedback) content.appendChild(feedback);
  card.append(media, content);
  return card;
}

function initReviewCarousel() {
  const section = document.querySelector("[data-customer-feedback]");
  const carousel = document.querySelector("[data-review-carousel]");
  if (!section || !carousel) return;

  const { examples, genuineReviews } = getReviewsForDisplay();
  const displayedReviews = [...genuineReviews, ...examples];
  if (!displayedReviews.length) return;

  const viewport = carousel.querySelector("[data-review-viewport]");
  const track = carousel.querySelector("[data-review-track]");
  const dots = carousel.querySelector("[data-review-dots]");
  const previousButton = carousel.querySelector("[data-review-prev]");
  const nextButton = carousel.querySelector("[data-review-next]");
  if (!viewport || !track || !dots || !previousButton || !nextButton) return;

  let currentIndex = 0;
  let visibleCount = getReviewVisibleCount();
  let touchStartX = null;

  displayedReviews.forEach((review) => {
    track.appendChild(buildReviewCard(review));
  });
  section.hidden = false;

  function getReviewVisibleCount() {
    if (window.matchMedia("(min-width: 1024px)").matches) return 3;
    if (window.matchMedia("(min-width: 768px)").matches) return 2;
    return 1;
  }

  function getMaxIndex() {
    return Math.max(0, displayedReviews.length - visibleCount);
  }

  function renderDots() {
    dots.innerHTML = "";
    for (let index = 0; index <= getMaxIndex(); index += 1) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "review-dot";
      dot.setAttribute("aria-label", `Show review position ${index + 1}`);
      dot.setAttribute("aria-current", index === currentIndex ? "true" : "false");
      dot.addEventListener("click", () => {
        currentIndex = index;
        updateCarousel();
      });
      dots.appendChild(dot);
    }
  }

  function updateCarousel() {
    currentIndex = Math.min(currentIndex, getMaxIndex());
    const slide = track.querySelector(".review-slide");
    if (!slide) return;
    const trackStyle = window.getComputedStyle(track);
    const gap = parseFloat(trackStyle.columnGap || trackStyle.gap) || 0;
    const step = slide.getBoundingClientRect().width + gap;
    track.style.transform = `translateX(-${currentIndex * step}px)`;
    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === getMaxIndex();
    dots.querySelectorAll(".review-dot").forEach((dot, index) => {
      dot.setAttribute("aria-current", index === currentIndex ? "true" : "false");
    });
  }

  previousButton.addEventListener("click", () => {
    currentIndex = Math.max(0, currentIndex - 1);
    updateCarousel();
  });

  nextButton.addEventListener("click", () => {
    currentIndex = Math.min(getMaxIndex(), currentIndex + 1);
    updateCarousel();
  });

  viewport.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previousButton.click();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      nextButton.click();
    }
  });

  viewport.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });

  viewport.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(deltaX) > 45) {
      (deltaX < 0 ? nextButton : previousButton).click();
    }
    touchStartX = null;
  }, { passive: true });

  function handleResize() {
    const nextVisibleCount = getReviewVisibleCount();
    if (nextVisibleCount !== visibleCount) {
      visibleCount = nextVisibleCount;
      renderDots();
    }
    updateCarousel();
  }

  window.addEventListener("resize", handleResize);
  renderDots();
  updateCarousel();
}

function initReviewListing() {
  const list = document.querySelector("[data-review-list]");
  if (!list) return;

  const { examples, genuineReviews } = getReviewsForDisplay();
  const displayedReviews = [...genuineReviews, ...examples];
  const section = document.querySelector("[data-review-list-section]");
  const emptyState = document.querySelector("[data-review-empty]");
  if (!displayedReviews.length) return;

  displayedReviews.forEach((review) => {
    const card = buildReviewCard(review);
    card.removeAttribute("role");
    card.removeAttribute("aria-roledescription");
    card.removeAttribute("aria-label");
    list.appendChild(card);
  });
  if (emptyState) emptyState.hidden = true;
  if (section) section.hidden = false;
}

function normalizePath(path) {
  if (!path) return "/";
  const cleanPath = path.replace(/\/+$/, "");
  return cleanPath === "" ? "/" : cleanPath;
}

function initFaqAccordion() {
  const faqButtons = document.querySelectorAll(".faq-question-btn");
  if (!faqButtons.length) return;

  faqButtons.forEach((button) => {
    const panel = button.nextElementSibling;
    if (!panel) return;

    panel.style.maxHeight = "0px";
    panel.style.borderTopColor = "transparent";
  });

  faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const panel = button.nextElementSibling;
      const icon = button.querySelector(".faq-icon");
      if (!panel) return;

      const isOpen = panel.style.maxHeight && panel.style.maxHeight !== "0px";

      faqButtons.forEach((otherButton) => {
        if (otherButton === button) return;
        const otherPanel = otherButton.nextElementSibling;
        const otherIcon = otherButton.querySelector(".faq-icon");
        if (!otherPanel) return;

        otherPanel.style.maxHeight = "0px";
        otherPanel.style.borderTopColor = "transparent";
        if (otherIcon) otherIcon.style.transform = "rotate(0deg)";
      });

      if (isOpen) {
        panel.style.maxHeight = "0px";
        panel.style.borderTopColor = "transparent";
        if (icon) icon.style.transform = "rotate(0deg)";
      } else {
        panel.style.maxHeight = panel.scrollHeight + "px";
        panel.style.borderTopColor = "#ede6dd";
        if (icon) icon.style.transform = "rotate(180deg)";
      }
    });
  });
}
function initHairAdvisor() {
  const fab = document.getElementById('advisorFab');
  const panel = document.getElementById('advisorPanel');
  const closeBtn = document.getElementById('advisorClose');
  const messages = document.getElementById('advisorMessages');
  const actions = document.getElementById('advisorActions');
  if (!fab || !panel || !messages || !actions) return;

  const WA = 'https://wa.me/919768244679';
  const sub = panel.querySelector('.advisor-panel__sub');
  if (sub) sub.textContent = 'Ask about products, prices, shipping & more';

  const PRODUCTS = {
    oil:        { name: 'Herbal Hair Oil',        price: '₹349', was: '',      link: 'https://rzp.io/rzp/qvbXqNGf', detail: '/product-hair-oil.html' },
    shampoo:    { name: 'Herbal Shampoo',         price: '₹299', was: '',      link: 'https://rzp.io/rzp/AkCKSkI', detail: '/product-shampoo.html' },
    combo:      { name: 'Ultimate Combo Pack',    price: '₹549', was: '₹648',  link: 'https://rzp.io/rzp/SVVHpEZ', detail: '/product-ultimate-combo.html' },
    doubleOil:  { name: 'Double Hair Oil Combo',  price: '₹599', was: '₹698',  link: 'https://rzp.io/rzp/HicBCJv', detail: '/product-double-oil.html' },
    doubleShampoo: { name: 'Double Shampoo Combo', price: '₹499', was: '₹598', link: 'https://rzp.io/rzp/cQG4PyH', detail: '/product-double-shampoo.html' },
    x2:         { name: '2X Hair Care Combo',     price: '₹999', was: '₹1,296', link: 'https://rzp.io/rzp/nxRkXcey', detail: '/product-2x-hair-care.html' }
  };

  /* ---- inject chat input bar (keeps existing page markup untouched) ---- */
  let form = panel.querySelector('.advisor-chatbar');
  if (!form) {
    form = document.createElement('form');
    form.className = 'advisor-chatbar';
    form.setAttribute('aria-label', 'Ask the Hair Advisor a question');
    form.innerHTML =
      '<input type="text" class="advisor-input" autocomplete="off" maxlength="300" placeholder="Ask about price, shipping, usage..." aria-label="Type your question">' +
      '<button type="submit" class="advisor-send" aria-label="Send question"><span class="material-symbols-outlined">send</span></button>';
    const note = panel.querySelector('.advisor-panel__note');
    if (note) panel.insertBefore(form, note); else panel.appendChild(form);
  }
  const input = form.querySelector('.advisor-input');

  const openButtons = [fab, ...Array.from(document.querySelectorAll('#openAdvisorFromPage, [data-open-advisor]'))];
  const state = { concern: null, goal: null, preference: null };

  function track(eventName, params) {
    try { if (typeof gtag === 'function') gtag('event', eventName, params || {}); } catch (e) {}
  }

  function scrollMsgs() {
    requestAnimationFrame(() => { messages.scrollTop = messages.scrollHeight; });
  }

  function openPanel() {
    panel.hidden = false;
    fab.setAttribute('aria-expanded', 'true');
    fab.style.display = 'none';
    if (!messages.dataset.started) {
      messages.dataset.started = '1';
      start();
    }
    track('advisor_open', { page: window.location.pathname });
    if (window.innerWidth > 767 && input) setTimeout(() => { try { input.focus({ preventScroll: true }); } catch (e) { input.focus(); } }, 60);
  }
  function closePanel() {
    panel.hidden = true;
    fab.setAttribute('aria-expanded', 'false');
    fab.style.display = '';
  }

  openButtons.forEach((btn) => btn.addEventListener('click', (e) => {
    if (btn.id === 'advisorFab') { e.preventDefault(); panel.hidden ? openPanel() : closePanel(); return; }
    e.preventDefault();
    openPanel();
  }));
  if (closeBtn) closeBtn.addEventListener('click', closePanel);

  /* ---------------- message helpers ---------------- */
  function addMsg(text, who) {
    const div = document.createElement('div');
    div.className = 'advisor-msg ' + (who === 'user' ? 'advisor-msg--user' : 'advisor-msg--bot');
    if (who === 'user') div.textContent = text; else div.innerHTML = text;
    messages.appendChild(div);
    scrollMsgs();
    return div;
  }

  function showTyping() {
    const div = document.createElement('div');
    div.className = 'advisor-msg advisor-msg--bot advisor-typing';
    div.setAttribute('aria-label', 'Advisor is typing');
    div.innerHTML = '<span></span><span></span><span></span>';
    messages.appendChild(div);
    scrollMsgs();
    return div;
  }

  function setActions(options) {
    actions.innerHTML = '';
    options.forEach((opt) => {
      let el;
      if (opt.href) {
        el = document.createElement('a');
        el.href = opt.href;
        el.className = 'advisor-chip';
        if (opt.external) { el.target = '_blank'; el.rel = 'noopener'; }
      } else {
        el = document.createElement('button');
        el.type = 'button';
        el.className = 'advisor-chip';
        el.addEventListener('click', opt.onClick);
      }
      el.textContent = opt.label;
      actions.appendChild(el);
    });
    scrollMsgs();
  }
  function clearActions() { actions.innerHTML = ''; }

  function showProductCard(key, reason, label, showRestart) {
    const p = PRODUCTS[key];
    if (!p) return;
    const card = document.createElement('div');
    card.className = 'advisor-result-card';
    const wasHtml = p.was ? ' <span class="advisor-result-card__was">' + p.was + '</span>' : '';
    card.innerHTML =
      '<div class="advisor-result-card__label">' + (label || 'Recommended for you') + '</div>' +
      '<div class="advisor-result-card__title"></div>' +
      '<div class="advisor-result-card__price">' + p.price + wasHtml + '</div>' +
      (reason ? '<div class="advisor-result-card__reason"></div>' : '') +
      '<div class="advisor-result-card__actions">' +
        '<a class="advisor-result-card__btn advisor-result-card__btn--primary" target="_blank" rel="noopener">Buy Now</a>' +
        '<a class="advisor-result-card__btn advisor-result-card__btn--secondary" href="' + p.detail + '">View details</a>' +
      '</div>' +
      (showRestart ? '<button type="button" class="advisor-restart">Start over</button>' : '');
    card.querySelector('.advisor-result-card__title').textContent = p.name;
    if (reason) card.querySelector('.advisor-result-card__reason').textContent = reason;
    const buy = card.querySelector('.advisor-result-card__btn--primary');
    buy.href = p.link;
    buy.addEventListener('click', () => track('advisor_buy_click', { product: p.name }));
    const restartBtn = card.querySelector('.advisor-restart');
    if (restartBtn) restartBtn.addEventListener('click', start);
    messages.appendChild(card);
    scrollMsgs();
  }

  function botReply(html, cardKey, reason, cardLabel) {
    const t = showTyping();
    setTimeout(() => {
      t.remove();
      addMsg(html, 'bot');
      if (cardKey) showProductCard(cardKey, reason, cardLabel || 'Related product', false);
      setFollowups();
    }, 520);
  }

  function setFollowups() {
    setActions([
      { label: 'Find my product', onClick: () => { addMsg('Find my product', 'user'); askConcern(); } },
      { label: 'Prices & combos', onClick: () => chipAnswer('prices', 'Show me prices') },
      { label: 'Shipping & delivery', onClick: () => chipAnswer('shipping', 'Shipping & delivery') },
      { label: 'Talk to team', href: WA, external: true }
    ]);
  }

  function setHomeChips() {
    setActions([
      { label: 'Find my product', onClick: () => { addMsg('Find my product', 'user'); askConcern(); } },
      { label: 'Prices & combos', onClick: () => chipAnswer('prices', 'Show me prices') },
      { label: 'Shipping & delivery', onClick: () => chipAnswer('shipping', 'Shipping & delivery') },
      { label: 'How to use oil', onClick: () => chipAnswer('use_oil', 'How do I use the oil?') },
      { label: 'Talk to team', href: WA, external: true }
    ]);
  }

  function chipAnswer(id, label) {
    addMsg(label, 'user');
    clearActions();
    runIntent(id, label.toLowerCase());
  }

  /* ---------------- greeting / quiz ---------------- */
  function start() {
    state.concern = null; state.goal = null; state.preference = null;
    messages.innerHTML = '';
    messages.dataset.started = '1';
    addMsg("Hi! I'm the <strong>Trust Growth Hair Advisor</strong>. You can <strong>ask me anything</strong> — prices, shipping, how to use our oil, or which product suits your hair. Or tap a shortcut below.", 'bot');
    setHomeChips();
  }

  function askConcern() {
    clearActions();
    addMsg("What's your main hair concern right now?", 'bot');
    setActions([
      { label: 'Hair fall / weak roots', onClick: () => pickConcern('fall') },
      { label: 'Dandruff / itchy scalp', onClick: () => pickConcern('dandruff') },
      { label: 'Oily / greasy scalp', onClick: () => pickConcern('oily') },
      { label: 'Dry, dull or frizzy hair', onClick: () => pickConcern('dry') },
      { label: 'General hair care', onClick: () => pickConcern('general') }
    ]);
  }
  function pickConcern(v) {
    state.concern = v;
    const labels = { fall: 'Hair fall / weak roots', dandruff: 'Dandruff / itchy scalp', oily: 'Oily / greasy scalp', dry: 'Dry, dull or frizzy hair', general: 'General hair care' };
    addMsg(labels[v], 'user');
    clearActions();
    askGoal();
  }
  function askGoal() {
    addMsg("What are you looking for?", 'bot');
    setActions([
      { label: 'A complete routine', onClick: () => pickGoal('complete') },
      { label: 'Just an oil', onClick: () => pickGoal('oil') },
      { label: 'Just a shampoo', onClick: () => pickGoal('shampoo') }
    ]);
  }
  function pickGoal(v) {
    state.goal = v;
    const labels = { complete: 'A complete routine', oil: 'Just an oil', shampoo: 'Just a shampoo' };
    addMsg(labels[v], 'user');
    clearActions();
    askPreference();
  }
  function askPreference() {
    addMsg("Last one — what matters most to you?", 'bot');
    setActions([
      { label: 'Best results (recommended)', onClick: () => pickPreference('results') },
      { label: 'Best value / bundle', onClick: () => pickPreference('value') },
      { label: 'Lowest price to start', onClick: () => pickPreference('starter') }
    ]);
  }
  function pickPreference(v) {
    state.preference = v;
    const labels = { results: 'Best results', value: 'Best value / bundle', starter: 'Lowest price to start' };
    addMsg(labels[v], 'user');
    clearActions();
    recommend();
  }

  function recommend() {
    const r = getRecommendation(state);
    const t = showTyping();
    setTimeout(() => {
      t.remove();
      addMsg("Based on your answers, here's my recommendation:", 'bot');
      showProductCard(r.key, r.reason, 'Recommended for you', true);
      track('advisor_recommendation', { product: PRODUCTS[r.key].name, concern: state.concern, goal: state.goal, preference: state.preference });
      setFollowups();
    }, 480);
  }

  function getRecommendation(s) {
    if (s.preference === 'value') {
      if (s.goal === 'oil') return { key: 'doubleOil', reason: 'Two bottles of herbal hair oil give you a longer, consistent routine and save ₹99 compared to buying separately.' };
      if (s.goal === 'shampoo') return { key: 'doubleShampoo', reason: 'Two shampoo bottles keep your gentle cleansing routine going longer and save you ₹99.' };
      return { key: 'x2', reason: 'The best-value full ritual: 2 oils + 2 shampoos. Ideal for consistent care with the biggest savings (₹297).' };
    }
    if (s.preference === 'starter') {
      if (s.goal === 'shampoo' || s.concern === 'dandruff' || s.concern === 'oily') return { key: 'shampoo', reason: 'A gentle sulphate-free cleanser — a great low-risk way to start. For scalp dryness, pair with oil later for best results.' };
      if (s.goal === 'oil' || s.concern === 'fall') return { key: 'oil', reason: 'A nourishing herbal oil focused on scalp massage and root care — the best single-product start. You can add the shampoo anytime for the complete ritual.' };
      return { key: 'oil', reason: 'A simple, affordable way to begin your herbal hair-care routine. You can add the shampoo anytime for the complete ritual.' };
    }
    if (s.goal === 'oil') return { key: 'oil', reason: 'Perfect if you want to focus on scalp nourishment. Massage 2–3 times a week for best consistency.' };
    if (s.goal === 'shampoo') return { key: 'shampoo', reason: 'A gentle cleanser for regular use. For stronger results, consider pairing it with our Herbal Hair Oil.' };
    return { key: 'combo', reason: 'Our most recommended choice. Oil nourishes the scalp, shampoo cleanses gently — together they form a complete, consistent ritual. You also save ₹99 with free shipping.' };
  }

  /* ---------------- smart recommendation from free text ---------------- */
  function detectConcern(t) {
    if (/(hair\s*fall|hairfall|baal jhad|baal gir|shedding|weak root|thinning)/.test(t)) return 'fall';
    if (/(dandruff|ruusi|rusi|flak|itch)/.test(t)) return 'dandruff';
    if (/(oily|greasy|chikna)/.test(t)) return 'oily';
    if (/(dry|friz|dull|rough|damage|split)/.test(t)) return 'dry';
    return null;
  }
  function detectGoal(t) {
    if (/(combo|bundle|both|complete|routine|kit|pack)/.test(t) && !/(double|2x|two)/.test(t)) return 'complete';
    if (/(double|2x|two).*(oil|tel)/.test(t) || /oil.*(double|2x|two)/.test(t)) return 'oil';
    if (/(double|2x|two).*(shampoo)/.test(t) || /shampoo.*(double|2x|two)/.test(t)) return 'shampoo';
    if (/(2x|400\s*ml)/.test(t)) return 'complete';
    if (/shampoo|wash|cleanse/.test(t)) return 'shampoo';
    if (/oil|tel/.test(t)) return 'oil';
    return null;
  }

  /* ---------------- knowledge base answers ---------------- */
  const L = {
    products: '<a class="advisor-link" href="/products.html">See all products</a>',
    ship: '<a class="advisor-link" href="/shipping-returns.html">Shipping &amp; Returns</a>',
    faq: '<a class="advisor-link" href="/faq.html">FAQ page</a>',
    contact: '<a class="advisor-link" href="/contact.html">Contact page</a>',
    guideFall: '<a class="advisor-link" href="/blog/why-hair-falls-out.html">Why hair falls out</a>',
    guideOil: '<a class="advisor-link" href="/blog/how-to-oil-your-hair.html">How to oil your hair</a>',
    guideScalp: '<a class="advisor-link" href="/blog/scalp-health.html">Scalp health basics</a>',
    reviews: '<a class="advisor-link" href="/reviews.html">Customer reviews</a>'
  };

  const ANSWERS = {
    greeting: "Hello! Great to see you. Ask me about <strong>prices, shipping, how to use our products</strong>, or tell me your hair concern — for example <em>“hair fall, which product?”</em> — and I'll recommend the right one.",
    prices: "Here are our current prices (free shipping across India on every order):<br>• <strong>Herbal Hair Oil 100ml — ₹349</strong><br>• <strong>Herbal Shampoo 100ml — ₹299</strong><br>• <strong>Ultimate Combo (Oil + Shampoo) — ₹549</strong> <s>₹648</s> — save ₹99<br>• Double Hair Oil Combo — ₹599 (save ₹99)<br>• Double Shampoo Combo — ₹499 (save ₹99)<br>• <strong>2X Hair Care Combo — ₹999</strong> <s>₹1,296</s> — biggest saving, ₹297<br>Best value for a complete routine is the Ultimate Combo. " + L.products + ".",
    combo: "Our combos are the best way to save:<br>• <strong>Ultimate Combo Pack — ₹549</strong> (Oil + Shampoo, save ₹99) — most popular<br>• Double Hair Oil — ₹599 (save ₹99)<br>• Double Shampoo — ₹499 (save ₹99)<br>• <strong>2X Hair Care Combo — ₹999</strong> (2 Oils + 2 Shampoos, save ₹297) — best value<br>All include free shipping. " + L.products + ".",
    shipping: "We ship <strong>free across India</strong>.<br>• <strong>Dispatch:</strong> within 24–48 hours on working days<br>• <strong>Delivery:</strong> usually 2–4 working days in metro cities, 3–7 working days for other cities after dispatch<br>• <strong>Tracking:</strong> shared on WhatsApp or email once dispatched<br>Full details: " + L.ship + ".",
    international: "Our website currently ships <strong>free across India only</strong>.<br>For a delivery outside India, please message us on WhatsApp at +91 97682 44679 and we'll confirm whether it's possible for your country before you order — we don't want to promise something we can't fulfil.",
    track: "I can't look up live orders from here, but our team can check instantly on WhatsApp.<br>Please share your <strong>order/payment reference</strong> on <a class=\"advisor-link\" href=\"" + WA + "\" target=\"_blank\" rel=\"noopener\">WhatsApp</a> at +91 97682 44679.<br>If you haven't received tracking within 3 working days of ordering, message us with your order details and we'll check right away.",
    payment: "Payments are 100% secure through <strong>Razorpay</strong>.<br>• UPI, cards, netbanking and wallets accepted<br>Just tap <strong>Buy Now</strong> on any product — you'll go straight to Razorpay's secure checkout. No account needed. Or message us on WhatsApp if you'd like help ordering.",
    cod: "Orders on this website are <strong>prepaid via Razorpay</strong> (UPI, cards, netbanking).<br>Cash on Delivery depends on your pin code and courier coverage — if you'd like COD, please confirm with us on WhatsApp <em>before</em> ordering and we'll tell you if it's possible for your address. " + L.ship + ".",
    how_order: "Ordering takes under a minute:<br>1. Pick a product and tap <strong>Buy Now</strong><br>2. Pay securely on Razorpay (UPI / card / netbanking)<br>3. We dispatch within 24–48 working hours with tracking on WhatsApp<br>Prefer help? Message us on WhatsApp at +91 97682 44679 and we'll place it for you. " + L.products + ".",
    coupon: "We don't run coupon codes, but you don't need one:<br>• <strong>Free shipping</strong> on every order<br>• Combos save ₹99–₹297 vs buying separately (Ultimate Combo ₹549, 2X Combo ₹999)<br>That way the saving is always on. " + L.products + ".",
    returns: "Here's our policy:<br>• Opened/used bottles can't be returned (hygiene), but if your order arrives <strong>damaged, leaking or wrong</strong>, message us on WhatsApp <strong>within 48 hours</strong> with photos of the packaging + product — we'll send a <strong>replacement or refund</strong>, your choice.<br>• Approved refunds go to your original payment method within <strong>5–7 working days</strong>.<br>Full details: " + L.ship + ".",
    cancel: "You can cancel <strong>free of charge any time before dispatch</strong> — just message us on WhatsApp with your order details and we'll confirm.<br>Once dispatched, delivery confirmation rules apply. " + L.ship + ".",
    use_oil: "Here's the simple oil routine:<br>1. Warm a little oil between your palms<br>2. Apply to the <strong>scalp along the partings</strong> (not just the hair)<br>3. Massage gently with fingertips for 5–10 minutes<br>4. Leave on 30 minutes–2 hours (overnight is fine), then wash with our Herbal Shampoo<br><strong>Frequency:</strong> 2–3 times a week. A teaspoon or two is enough for most hair.<br>Step-by-step guide: " + L.guideOil + ".",
    use_shampoo: "For best results:<br>• Wet hair thoroughly, then massage a coin-sized amount into the <strong>scalp</strong> (the ends get cleaned as it rinses through)<br>• Rinse well with lukewarm water<br>• <strong>How often:</strong> every 2–3 days for most people; daily washing is fine with our gentle sulphate-free formula if your scalp needs it<br>Pair with oiling 2–3 times a week for the full routine.",
    together: "Yes — they're designed to work together:<br>• <strong>Oil night:</strong> massage Herbal Hair Oil into the scalp, leave 30 min–2 hours<br>• <strong>Wash day:</strong> cleanse with the sulphate-free Herbal Shampoo<br>Repeat 2–3 times a week. The Ultimate Combo gives you both bottles for ₹549 (save ₹99, free shipping).",
    ingredients: "Our formulas are herbal-inspired and free from sulphates &amp; parabens:<br>• <strong>Hair Oil:</strong> Bhringraj, Amla, Methi, Reetha, Shikakai<br>• <strong>Shampoo:</strong> Reetha, Shikakai, Amla, Methi, Aloe<br>These are botanicals traditionally valued in Indian hair care. Cosmetic herbal care — results vary by individual. Full details are on each product page. " + L.products + ".",
    sulphate: "Yes — our shampoo is <strong>sulphate-free and paraben-free</strong>.<br>Sulphates are strong cleansers that can strip natural oils and leave the scalp tight. Our gentler cleansers lift dirt and buildup without that tight feeling, so it's kind for regular washing, dry scalps and colour-treated hair.<br>It lathers less than harsh shampoos, but cleans just as well — massage a little longer and rinse thoroughly.",
    fall: "I'm sorry you're dealing with that — it's very common. Shedding 50–100 strands a day is normal.<br><strong>What helps:</strong> keep the scalp clean and comfortable, reduce breakage (no tight styles, gentle detangling), and stay consistent with a gentle routine.<br>Our Oil + Shampoo ritual is designed exactly for scalp nourishment and weaker-feeling hair. Give it <strong>8–12 weeks</strong> and judge with photos.<br>Honest guide: " + L.guideFall + ".<br><em>If shedding is sudden, patchy or heavy for 3+ months, please see a dermatologist — cosmetic products can't treat medical hair loss.</em>",
    dandruff: "For flakes and an itchy/dry-feeling scalp, focus on a calm, clean routine:<br>• Wash gently and rinse thoroughly — residue itself can cause itch<br>• Massage oil into the scalp 1–2 times a week<br>• Avoid scratching with nails and very hot water<br>Our sulphate-free shampoo is gentle for regular use and supports a healthier-feeling scalp. If flaking is persistent or severe, an anti-dandruff treatment/dermatologist is the right next step. " + L.guideScalp + ".",
    oily: "For an oily/greasy scalp:<br>• Focus shampoo on the <strong>scalp</strong> and rinse really well<br>• Wash as often as your scalp needs (daily is okay with our gentle sulphate-free formula)<br>• Use oil lightly and mostly on the scalp 1x/week — a little goes a long way<br>The Herbal Shampoo is a good fit for regular cleansing.",
    dry: "For dry, dull or frizzy hair:<br>• Oil the scalp and run the remainder through the lengths, 2–3x a week<br>• Wash with lukewarm (not hot) water and detangle gently from the ends up<br>• Avoid tight styles and frequent heat styling<br>The Ultimate Combo covers both steps — nourish + gentle cleanse. " + L.guideOil + ".",
    results: "Realistic timelines:<br>• <strong>3–4 weeks:</strong> hair usually feels softer, less dry, with less breakage<br>• <strong>8–12 weeks:</strong> judge density/fullness — take a photo in the same light now and again at week 12<br>Hair grows slowly, so consistency matters far more than any single use. Results vary by person.",
    lasts: "With use 2–3 times a week, a 100ml bottle typically lasts around <strong>4–6 weeks</strong> (a teaspoon or two per use).<br>Our combo packs are sized so you're not reordering every month — the 2X Combo (400ml total) is the longest-lasting option.",
    shelf: "Our products have a shelf life of <strong>24 months from the manufacturing date</strong>. Please store in a cool, dry place away from direct sunlight, and check the label on your bottle for the exact expiry.",
    patch: "Yes, we recommend a <strong>patch test</strong>, especially if your skin/scalp is sensitive:<br>Apply a small amount behind the ear or on the inner arm and wait 24 hours. If there's no irritation, you're good to use it.<br>If you ever feel burning or irritation, stop use and rinse. For persistent skin concerns, please consult a doctor.",
    coloured: "Yes — our sulphate-free, paraben-free formulas are gentle and suitable for chemically treated and coloured hair. Sulphate-free cleansing also helps your colour feel less stripped after washing. As with any product, results vary — patch-test first if your scalp is sensitive.",
    men_women: "Our products are suitable for <strong>men and women</strong>, and for all hair types.<br>For children, they're not specifically made for kids — please check with us on WhatsApp first so we can guide you properly.",
    medical: "Important, honest answer: our products are <strong>herbal cosmetics, not medicines</strong>. They support a healthy-looking scalp and hair, but they can't diagnose or treat medical conditions, and no outcome (including regrowth) is guaranteed.<br>If you're pregnant/breastfeeding, have a scalp condition, or hair loss is sudden/patchy, please consult a qualified doctor first. " + L.guideFall + ".",
    greasy_oil: "If oil feels heavy, you've probably used a bit much — next time try just <strong>1–2 teaspoons</strong> for shoulder-length hair, mostly on the scalp.<br>It washes out fully with our shampoo; if hair still feels heavy, shampoo the scalp once more. Leave-on time of 30–60 minutes is plenty — overnight isn't required.",
    bulk: "Yes! <strong>Bulk and reseller inquiries are welcome</strong> — for salons, shops and distributors.<br>Message us on WhatsApp at +91 97682 44679 with your quantity/city and our team will share pricing and details personally.",
    contact: "The fastest way to reach us is <strong>WhatsApp: +91 97682 44679</strong> — a real person replies, usually quickly.<br>You can also use our " + L.contact + " or the " + L.faq + " for common questions.",
    reviews: "Customers rate us <strong>4.9/5</strong> from 1000+ happy customers.<br>You can read real customer experiences here: " + L.reviews + ".<br>And if you'd like, I can recommend a product for your hair type right now — just tell me your main concern.",
    about: "Trust Growth is an Indian herbal hair-care brand based in <strong>Mumbai</strong>. We make a simple 2-step ritual — herbal hair oil + sulphate-free shampoo — with botanicals traditionally valued in Indian hair care, and no sulphates or parabens.<br>More about us: <a class=\"advisor-link\" href=\"/about.html\">Our Story</a>.",
    guides: "Here are our most-read guides:<br>• <a class=\"advisor-link\" href=\"/blog/why-hair-falls-out.html\">Why hair falls out — and what actually helps</a><br>• <a class=\"advisor-link\" href=\"/blog/how-to-oil-your-hair.html\">How to oil your hair properly</a><br>• <a class=\"advisor-link\" href=\"/blog/scalp-health.html\">Scalp health basics</a><br>• <a class=\"advisor-link\" href=\"/blog/hair-care-routine.html\">Build a routine you will actually keep</a><br>• <a class=\"advisor-link\" href=\"/blog/sulphate-free-shampoo.html\">Sulphate-free shampoo explained</a>",
    suitable: "Our products suit <strong>men and women and all hair types</strong>, including dry, oily and colour-treated hair.<br>Tell me your main concern (hair fall, dandruff, dryness, oiliness) and I'll recommend the right product for you.",
    thanks: "You're most welcome! If anything else comes to mind — prices, shipping, how to use — just ask. Or tap below and I'll find your perfect routine in 30 seconds."
  };

  const CARD_FOR_INTENT = {
    prices: 'combo', combo: 'combo', fall: 'combo', dry: 'combo', together: 'combo',
    dandruff: 'shampoo', oily: 'shampoo', use_oil: 'oil', use_shampoo: 'shampoo', greasy_oil: 'oil'
  };
  const CARD_REASON = {
    fall: 'The complete oil + shampoo ritual for nourishing the scalp and supporting stronger-feeling hair.',
    dry: 'Nourish with oil, cleanse gently — the full routine most customers start with.',
    together: 'Both bottles, one box — and ₹99 less than buying separately.',
    dandruff: 'Gentle sulphate-free cleansing for a calmer-feeling scalp.',
    oily: 'Gentle cleansing for regular washing without stripping.',
    use_oil: 'Our herbal oil with Bhringraj, Amla and Methi — lightweight and easy to wash out.',
    use_shampoo: 'Sulphate-free and paraben-free, gentle enough for regular use.'
  };

  function runIntent(id, raw) {
    const html = ANSWERS[id];
    if (!html) { fallback(raw || ''); return; }
    track('advisor_question', { intent: id, page: window.location.pathname });
    botReply(html, CARD_FOR_INTENT[id] || null, CARD_REASON[id] || '', id === 'prices' || id === 'combo' ? 'Best value' : 'Related product');
  }

  function fallback(raw) {
    track('advisor_unmatched', { question: String(raw).slice(0, 80) });
    const waLink = WA + '?text=' + encodeURIComponent('Hi Trust Growth, I asked your Hair Advisor: ' + raw);
    const t = showTyping();
    setTimeout(() => {
      t.remove();
      addMsg("I want to give you the right answer, and I'm not fully sure about that one yet. Our team can help personally on WhatsApp — tap below and your question will be attached.<br><br>You can also ask me about <strong>prices, shipping &amp; delivery, returns, COD, how to use the oil/shampoo, ingredients, hair fall, dandruff</strong> — or type <em>“which product for hair fall?”</em>", 'bot');
      setActions([
        { label: 'Ask this on WhatsApp', href: waLink, external: true },
        { label: 'Find my product', onClick: () => { addMsg('Find my product', 'user'); askConcern(); } },
        { label: 'Prices & combos', onClick: () => chipAnswer('prices', 'Show me prices') }
      ]);
    }, 520);
  }

  function detectIntent(t) {
    const has = (...words) => words.some((w) => t.includes(w));
    if (/^(hi+|hello|hey|namaste|assalam|hii+)\b/.test(t) && t.length < 30) return 'greeting';
    if (has('thank', 'shukriya', 'dhanyavaad')) return 'thanks';
    if (/(pregnan|breastfeed|alopecia|bald|regrow|grow new hair|thyroid|pcos|doctor|medical|disease|condition hai)/.test(t)) return 'medical';
    if (has('bulk', 'wholesale', 'reseller', 'distributor', 'salon', 'shopkeeper')) return 'bulk';
    if (/\bcod\b|cash on delivery|pay on delivery|payment on delivery/.test(t)) return 'cod';
    if (has('cancel')) return 'cancel';
    if (/(return|refund|damaged|damage|broken|leak|wrong product|wrong item|replacement|replace)/.test(t)) return 'returns';
    if (/(track|tracking|my order|order status|shipment|parcel|order kahan|order kahaan)/.test(t)) return 'track';
    if (has('coupon', 'promo code', 'promo', 'discount code', 'offer code')) return 'coupon';
    if (/(dubai|abroad|international|outside india|outside of india|uae|usa|united states|canada|australia|another country|other countr)/.test(t)) return 'international';
    if (/(ship|deliver|dispatch|delivery|kitne din|how many days|pincode|reach)/.test(t)) return 'shipping';
    if (/(payment|how to pay|pay kar|upi|razorpay|netbanking|wallet|card se pay)/.test(t)) return 'payment';
    if (/(how.*order|order.*(how|kaise|karein|karna)|place an order|buy karna|book karna|purchase)/.test(t)) return 'how_order';
    if (/(patch test|allerg|sensitive skin|irritat|burning)/.test(t)) return 'patch';
    if (/(expire|expiry|shelf life|kab tak chalega|store karna|storage)/.test(t)) return 'shelf';
    if (/(how long.*(bottle|last)|bottle.*last|one bottle|kitna chalega|chalega kitna)/.test(t)) return 'lasts';
    if (/(how long|kab dikh|when.*see|when.*result|result.*when|weeks|visible improvement|effect kab|kaam karega)/.test(t) && has('result', 'see', 'visible', 'effect', 'dikhe', 'improv', 'weeks')) return 'results';
    if (/(colour|color|keratin|straighten|rebond|bleach|chemically treated|treat.*hair.*chemical)/.test(t)) return 'coloured';
    if (has('men', 'women', 'male', 'female', 'kids', 'children', 'bachcho', 'for boys', 'for girls')) return 'men_women';
    if (/(ingredient|bhringraj|amla|methi|reetha|shikakai|aloe|contains|kya hai isme|chemical)/.test(t)) return 'ingredients';
    if (/(sulphate| sulfate|sulfate|paraben)/.test(t)) return 'sulphate';
    if (/(how.*use.*oil|how to use.*oil|apply.*oil|oil.*apply|oil lagane|tel lagana|massage|oiling|oil night)/.test(t)) return 'use_oil';
    if (/(how.*wash|wash.*how often|how often.*wash|shampoo.*use|use.*shampoo|nahana|baal dhona)/.test(t)) return 'use_shampoo';
    if (/(greasy.*oil|oil.*greasy|oil.*heavy|sticky oil|oil.*sticky|chipchipa)/.test(t)) return 'greasy_oil';
    if (/(together|both.*use|oil and shampoo|routine|oil.*shampoo.*saath|saath me)/.test(t)) return 'together';
    if (/(price|cost|daam|keemat|kitna|kitne ka|\brate\b|expensive|\u20B9|\brs\.?\b|rupees|\binr\b|discount|offer|deal)/.test(t)) return 'prices';
    if (/(combo|bundle|pack|value)/.test(t)) return 'combo';
    if (/(how often|kitni baar).*(oil|tel)/.test(t)) return 'use_oil';
    if (/(dandruff|ruusi|rusi|flak|itchy|itch|khujli|scalp)/.test(t)) return 'dandruff';
    if (/(oily|greasy|chikna)/.test(t)) return 'oily';
    if (/(hair fall|hairfall|baal jhad|baal gir|shedding|weak root|thinning|baal kam)/.test(t)) return 'fall';
    if (/(dry hair|friz|dull|rough hair|damage|split end|dryness|sukhe baal|bekar baal)/.test(t)) return 'dry';
    if (/(good for|suitable|works for|help with|does it work|effective for)/.test(t)) return has('fall') ? 'fall' : 'suitable';
    if (/(review|rating|genuine|real or fake|trusted|bharosa)/.test(t)) return 'reviews';
    if (/(blog|guide|article|learn more|read more)/.test(t)) return 'guides';
    if (/(contact|human|talk to|call karo|phone number|whatsapp number|email|customer care|support)/.test(t)) return 'contact';
    if (/(where.*made|made in|mumbai|who are you|about.*trust|company)/.test(t)) return 'about';
    return null;
  }

  function handleQuestion(raw) {
    const text = String(raw || '').trim();
    if (!text) return;
    addMsg(text, 'user');
    clearActions();
    const t = text.toLowerCase();

    // Recommendation request (quiz shortcut from free text)
    if (/(recommend|suggest|which (product|oil|shampoo|one)|should i (buy|use|take|order)|best product|help me (choose|pick|select)|confused|kaunsi|konsa)/.test(t)) {
      const concern = detectConcern(t);
      const goal = detectGoal(t);
      const pref = /(value|save|bachat|long term|zyada).*?(combo|pack|bundle)|budget pack/.test(t) ? 'value'
        : /(cheap|sasta|lowest|kam price|start karna hai|begin|try karna)/.test(t) ? 'starter' : 'results';
      if (goal || concern) {
        state.concern = concern || 'general';
        state.goal = goal || 'complete';
        state.preference = pref;
        track('advisor_question', { intent: 'recommend_smart', page: window.location.pathname });
        const ty = showTyping();
        setTimeout(() => {
          ty.remove();
          addMsg("Based on what you described, here's my recommendation:", 'bot');
          const r = getRecommendation(state);
          showProductCard(r.key, r.reason, 'Recommended for you', true);
          track('advisor_recommendation', { product: PRODUCTS[r.key].name, mode: 'free_text' });
          setFollowups();
        }, 520);
        return;
      }
      // no signals -> fall through to quiz
      const ty = showTyping();
      setTimeout(() => { ty.remove(); addMsg("Happy to help you choose! Two quick questions:", 'bot'); askConcern(); }, 500);
      track('advisor_question', { intent: 'recommend_quiz', page: window.location.pathname });
      return;
    }

    const intent = detectIntent(t);
    if (intent) runIntent(intent, text);
    else fallback(text);
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = input.value;
      input.value = '';
      handleQuestion(v);
    });
  }
}

document.addEventListener('DOMContentLoaded', initHairAdvisor);

/* ==========================================================
   3D landing experience: hero tilt + scroll rotation,
   scroll-triggered 3D reveals, hover tilt cards.
   Disabled entirely for prefers-reduced-motion users.
   ========================================================== */
function init3DEffects() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  /* ---------- Hero: mouse tilt + scroll-linked 3D rotation ---------- */
  const scene = document.querySelector('.hero-3d-scene');
  if (scene) {
    const wrap = scene.querySelector('.hero-image-wrap');
    const floats = Array.from(scene.querySelectorAll('.hero-float-card'));
    const orbit = scene.querySelector('.hero-3d-orbit');
    const heroSection = scene.closest('.hero-section') || scene;
    let tiltRX = 0, tiltRY = 0, targetRX = 0, targetRY = 0;
    let progress = 0, rafId = null;

    function apply() {
      rafId = null;
      // ease mouse tilt toward target
      tiltRX += (targetRX - tiltRX) * 0.12;
      tiltRY += (targetRY - tiltRY) * 0.12;
      const rect = heroSection.getBoundingClientRect();
      progress = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)));
      const rx = tiltRX + progress * 9;
      const ry = tiltRY + progress * -16;
      const sc = 1 - progress * 0.06;
      const ty = progress * 52;
      if (wrap) wrap.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateY(' + ty.toFixed(1) + 'px) scale(' + sc.toFixed(3) + ')';
      floats.forEach((card, i) => {
        const depth = i === 0 ? 1 : 1.5;
        const fx = tiltRY * -2.2 * depth;
        const fy = tiltRX * 1.8 * depth - progress * 34 * depth;
        card.style.transform = 'translate3d(' + fx.toFixed(1) + 'px,' + fy.toFixed(1) + 'px,0)';
      });
      if (orbit) orbit.style.translate = '0 ' + (progress * 60).toFixed(1) + 'px';
      if (Math.abs(targetRX - tiltRX) > 0.02 || Math.abs(targetRY - tiltRY) > 0.02) requestUpdate();
    }
    function requestUpdate() { if (!rafId) rafId = requestAnimationFrame(apply); }

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      scene.addEventListener('mousemove', (e) => {
        const r = scene.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        targetRY = px * 14;
        targetRX = py * -10;
        requestUpdate();
      });
      scene.addEventListener('mouseleave', () => { targetRX = 0; targetRY = 0; requestUpdate(); });
    }
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    requestUpdate();
  }

  /* ---------- Scroll-triggered 3D reveals ---------- */
  const revealSelector = [
    '.section-heading', '.product-card', '.step-card', '.ritual-step', '.diff-card',
    '.ingredient-card', '.why-panel', '.concern-card', '.trust-strip__item',
    '.faq-item', '.guide-card', '.rel-card', '.review-slide', '.solution-card',
    '.feature-card', '.contact-card'
  ].join(', ');

  const targets = Array.from(document.querySelectorAll(revealSelector))
    .filter((el) => !el.closest('.advisor-panel'));
  if (targets.length && 'IntersectionObserver' in window) {
    // stagger siblings within each parent grid
    const byParent = new Map();
    targets.forEach((el) => {
      const parent = el.parentElement;
      if (!parent) return;
      const idx = byParent.get(parent) || 0;
      byParent.set(parent, idx + 1);
      if (idx > 0 && idx < 6) el.style.transitionDelay = (idx * 90) + 'ms';
    });

    function revealEl(el) {
      if (el.classList.contains('is-visible')) return;
      el.classList.add('is-visible');
      observer.unobserve(el);
      // Clear the reveal stagger afterwards so hover tilt is instant on every card
      const d = parseInt(el.style.transitionDelay, 10) || 0;
      setTimeout(() => { el.style.transitionDelay = '0ms'; }, d + 900);
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) revealEl(entry.target);
      });
    }, { threshold: 0, rootMargin: '0px 0px -4% 0px' });

    targets.forEach((el) => { el.classList.add('reveal-3d'); observer.observe(el); });

    // Fallback: reveal anything that entered (or was jumped past) the viewport
    let revealTicking = false;
    function revealInView() {
      revealTicking = false;
      targets.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.95 && r.bottom > 0) revealEl(el);
      });
    }
    window.addEventListener('scroll', () => {
      if (!revealTicking) { revealTicking = true; requestAnimationFrame(revealInView); }
    }, { passive: true });
    revealInView();
  }

  /* ---------- Hover tilt on product + guide cards ---------- */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.product-card, .guide-card').forEach((card) => {
      card.classList.add('tilt-3d');
      card.addEventListener('mouseenter', () => {
        card.style.transitionDelay = '0ms';
        card.style.transition = 'transform .12s ease-out';
      });
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = 'perspective(950px) rotateX(' + (py * -7).toFixed(2) + 'deg) rotateY(' + (px * 9).toFixed(2) + 'deg) translateY(-6px)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = '';
        card.style.transitionDelay = '';
      });
    });
  }
}

document.addEventListener('DOMContentLoaded', init3DEffects);
