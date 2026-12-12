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
  { name: "Adv Suhail Shekason", product: "Ultimate Combo Pack", image: "images/products/one.jpg", description: "", rating: 5, date: "", feedback: "", published: true, isExample: false },
  { name: "Shumaiza khan", product: "Ultimate Combo Pack", image: "images/products/two.jpg", description: "", rating: 4, date: "", feedback: "", published: true, isExample: false },
  { name: "Aiman Shaikh", product: "Herbal Hair Oil, 100 ml", image: "images/products/three.jpg", description: "", rating: 5, date: "", feedback: "", published: true, isExample: false },
  { name: "Khlida", product: "Herbal Hair Oil, 100 ml", image: "images/products/four.jpg", description: "", rating: 4, date: "", feedback: "", published: true, isExample: false },
  { name: "Gunchan", product: "Ultimate Combo Pack", image: "images/products/five.jpg", description: "", rating: 5, date: "", feedback: "", published: true, isExample: false },
  { name: "Rizwana ", product: "2X Hair Care Combo", image: "images/products/six.jpg", description: "", rating: 5, date: "", feedback: "", published: true, isExample: false },
  { name: "Sajiya parween", product: "Herbal Hair Oil, 100 ml", image: "images/products/seven.jpg", description: "", rating: 4, date: "", feedback: "", published: true, isExample: false },
  { name: "Muhammad Osama", product: "2X Hair Care Combo", image: "images/products/eight.jpg", description: "", rating: 5, date: "", feedback: "", published: true, isExample: false },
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

  const openButtons = [fab, ...Array.from(document.querySelectorAll('#openAdvisorFromPage, [data-open-advisor]'))];
  const state = { step: 0, concern: null, goal: null, preference: null };

  function track(eventName, params) {
    try { if (typeof gtag === 'function') gtag('event', eventName, params || {}); } catch (e) {}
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

  function addMsg(text, who) {
    const div = document.createElement('div');
    div.className = 'advisor-msg ' + (who === 'user' ? 'advisor-msg--user' : 'advisor-msg--bot');
    div.innerHTML = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }
  function setActions(options) {
    actions.innerHTML = '';
    options.forEach((opt) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'advisor-chip';
      b.textContent = opt.label;
      b.addEventListener('click', opt.onClick);
      actions.appendChild(b);
    });
  }
  function clearActions() { actions.innerHTML = ''; }

  function start() {
    state.step = 0; state.concern = null; state.goal = null; state.preference = null;
    messages.innerHTML = '';
    addMsg("Hi! I'm the <strong>Trust Growth Hair Advisor</strong>. I'll help you pick the right routine in a few quick questions.", 'bot');
    askConcern();
  }

  function askConcern() {
    addMsg("What's your main hair concern right now?", 'bot');
    setActions([
      { label: 'Hair fall / weak roots', onClick: () => pickConcern('fall') },
      { label: 'Dandruff / dry scalp', onClick: () => pickConcern('dandruff') },
      { label: 'Dull / frizzy hair', onClick: () => pickConcern('dull') },
      { label: 'General hair care', onClick: () => pickConcern('general') }
    ]);
  }
  function pickConcern(v) {
    state.concern = v;
    const labels = { fall: 'Hair fall / weak roots', dandruff: 'Dandruff / dry scalp', dull: 'Dull / frizzy hair', general: 'General hair care' };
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
    addMsg("Based on your answers, here's my recommendation:", 'bot');
    const card = document.createElement('div');
    card.className = 'advisor-result-card';
    card.innerHTML =
      '<div class="advisor-result-card__label">Recommended for you</div>' +
      '<div class="advisor-result-card__title"></div>' +
      '<div class="advisor-result-card__price"></div>' +
      '<div class="advisor-result-card__reason"></div>' +
      '<div class="advisor-result-card__actions">' +
        '<a class="advisor-result-card__btn advisor-result-card__btn--primary" target="_blank" rel="noopener">Buy Now</a>' +
        '<a class="advisor-result-card__btn advisor-result-card__btn--secondary" href="https://wa.me/919768244679" target="_blank" rel="noopener">Ask on WhatsApp</a>' +
      '</div>' +
      '<button type="button" class="advisor-restart">Start over</button>';
    card.querySelector('.advisor-result-card__title').textContent = r.name;
    card.querySelector('.advisor-result-card__price').textContent = r.price;
    card.querySelector('.advisor-result-card__reason').textContent = r.reason;
    const buy = card.querySelector('.advisor-result-card__btn--primary');
    buy.href = r.link;
    buy.addEventListener('click', () => track('advisor_buy_click', { product: r.name }));
    card.querySelector('.advisor-restart').addEventListener('click', start);
    messages.appendChild(card);
    messages.scrollTop = messages.scrollHeight;
    track('advisor_recommendation', { product: r.name, concern: state.concern, goal: state.goal, preference: state.preference });
  }

  function getRecommendation(s) {
    // Value bundles
    if (s.preference === 'value') {
      if (s.goal === 'oil') return { name: 'Double Hair Oil Combo', price: '₹599', link: 'https://rzp.io/rzp/HicBCJv', reason: 'Two bottles of herbal hair oil give you a longer, consistent routine and save ₹99 compared to buying separately.' };
      if (s.goal === 'shampoo') return { name: 'Double Shampoo Combo', price: '₹499', link: 'https://rzp.io/rzp/cQG4PyH', reason: 'Two shampoo bottles keep your gentle cleansing routine going longer and save you ₹99.' };
      return { name: '2X Hair Care Combo', price: '₹999', link: 'https://rzp.io/rzp/nxRkXcey', reason: 'The best-value full ritual: 2 oils + 2 shampoos. Ideal for consistent care with the biggest savings (₹297).' };
    }
    // Starter / lowest price
    if (s.preference === 'starter') {
      if (s.goal === 'shampoo' || s.concern === 'dandruff') return { name: 'Herbal Shampoo', price: '₹299', link: 'https://rzp.io/rzp/AkCKSkI', reason: 'A gentle sulphate-free cleanser — a great low-risk way to start. For scalp dryness/dandruff, pair with oil later for best results.' };
      if (s.goal === 'oil' || s.concern === 'fall') return { name: 'Herbal Hair Oil', price: '₹349', link: 'https://rzp.io/rzp/qvbXqNGf', reason: 'A nourishing herbal oil focused on scalp massage and root care — the best single-product start for hair fall concerns.' };
      return { name: 'Herbal Hair Oil', price: '₹349', link: 'https://rzp.io/rzp/qvbXqNGf', reason: 'A simple, affordable way to begin your herbal hair-care routine. You can add the shampoo anytime for a complete ritual.' };
    }
    // Best results (default)
    if (s.goal === 'oil') return { name: 'Herbal Hair Oil', price: '₹349', link: 'https://rzp.io/rzp/qvbXqNGf', reason: 'Perfect if you want to focus on scalp nourishment. Massage 2–3 times a week for best consistency.' };
    if (s.goal === 'shampoo') return { name: 'Herbal Shampoo', price: '₹299', link: 'https://rzp.io/rzp/AkCKSkI', reason: 'A gentle cleanser for regular use. For stronger results, consider pairing it with our Herbal Hair Oil.' };
    return { name: 'Ultimate Combo Pack', price: '₹549', link: 'https://rzp.io/rzp/SVVHpEZ', reason: 'Our most recommended choice. Oil nourishes the scalp, shampoo cleanses gently — together they form a complete, consistent ritual. You also save ₹99.' };
  }
}

document.addEventListener('DOMContentLoaded', initHairAdvisor);
