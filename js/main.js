/**
 * GGWP Portal Interactive Controller
 */
(() => {
  const data = window.GGWP_DATA;
  if (!data) return;

  function applyImageFallback(img, label) {
    if (!img || img.dataset.fallbackApplied === "true") return;
    img.addEventListener("error", () => {
      if (img.dataset.fallbackApplied === "true") return;
      img.dataset.fallbackApplied = "true";
      img.src = data.fallbackSvg(label || img.dataset.fallbackLabel || "GGWP");
    });
  }

  function initStaticImageFallbacks() {
    document.querySelectorAll("img[data-fallback-label]").forEach((img) => {
      applyImageFallback(img, img.dataset.fallbackLabel);
    });
  }

  function initHeroCarousel() {
    const track = document.getElementById("hero-carousel-track");
    const dotsContainer = document.getElementById("carousel-dots");
    if (!track || !dotsContainer) return;

    const items = data.heroCarousel;
    track.innerHTML = items
      .map(
        (item) => `
      <a href="${item.url}" class="hero-banner-card" aria-label="${item.title}">
        <img src="${item.img}" alt="${item.title}" data-fallback-label="${item.title}">
      </a>`
      )
      .join("");

    track.querySelectorAll("img").forEach((img) => applyImageFallback(img, img.dataset.fallbackLabel));

    const dots = Array.from(dotsContainer.querySelectorAll(".carousel-dot"));

    function goToSlide(index) {
      dots.forEach((dot, i) => {
        dot.setAttribute("aria-selected", String(i === index));
      });
      const shiftPercent = index * 8;
      track.style.transform = `translateX(-${shiftPercent}%)`;
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.slide || 0);
        goToSlide(idx);
      });
    });
  }

  function createNewsRowHTML(article) {
    return `
      <article>
        <a href="${article.url}" class="news-row-card">
          <img class="news-row-thumb" src="${article.img}" alt="${article.title}" data-fallback-label="${article.title}">
          <div>
            <h3 class="news-row-title">${article.title}</h3>
            <p class="news-row-excerpt">${article.excerpt}</p>
          </div>
        </a>
      </article>
    `;
  }

  function initNewsFeed() {
    const list = document.getElementById("news-feed-list");
    const loadMoreBtn = document.getElementById("load-more-btn");
    if (!list) return;

    list.innerHTML = data.latestNewsInitial.map(createNewsRowHTML).join("");
    list.querySelectorAll("img").forEach((img) => applyImageFallback(img, img.dataset.fallbackLabel));

    if (loadMoreBtn) {
      let loadedExtra = false;
      loadMoreBtn.addEventListener("click", () => {
        if (loadedExtra) return;
        loadedExtra = true;
        list.insertAdjacentHTML("beforeend", data.latestNewsExtra.map(createNewsRowHTML).join(""));
        list.querySelectorAll("img").forEach((img) => applyImageFallback(img, img.dataset.fallbackLabel));
        loadMoreBtn.textContent = "ĐÃ HIỂN THỊ TẤT CẢ";
        loadMoreBtn.disabled = true;
      });
    }
  }

  function initReviewsWidget() {
    const widgets = document.querySelectorAll(".reviews-widget");
    if (!widgets.length) return;

    widgets.forEach((widget) => {
      const list = widget.querySelector(".reviews-list");
      const filter = widget.querySelector(".reviews-filter-select");
      if (!list) return;

      function renderReviews(category = "ALL") {
        const filtered =
          category === "ALL"
            ? data.latestReviews
            : data.latestReviews.filter((r) => r.category === category);

        list.innerHTML = filtered
          .map(
            (rev) => `
          <li class="review-row">
            <a href="${rev.url}" class="review-row-left">
              <img class="review-thumb" src="${rev.img}" alt="${rev.title}" data-fallback-label="${rev.title}">
              <div class="review-info">
                <div class="review-title">${rev.title}</div>
                <div class="review-subtitle">${rev.subtitle} &middot; ${rev.category}</div>
              </div>
            </a>
            <div class="score-badge" style="--score: ${rev.score}" aria-label="Điểm ${rev.score} trên 10"><span>${rev.score}</span></div>
          </li>`
          )
          .join("");

        list.querySelectorAll("img").forEach((img) => applyImageFallback(img, img.dataset.fallbackLabel));
      }

      renderReviews("ALL");
      if (filter) {
        filter.addEventListener("change", (e) => {
          renderReviews(e.target.value);
        });
      }
    });
  }

  function initRelatedNews() {
    const container = document.getElementById("related-news-list");
    if (!container) return;

    container.innerHTML = data.latestNewsInitial
      .slice(0, 4)
      .map(
        (item) => `
      <a href="${item.url}" class="related-news-card">
        <img class="related-news-thumb" src="${item.img}" alt="${item.title}" data-fallback-label="${item.title}">
        <div>
          <h3 class="related-news-title">${item.title}</h3>
          <p class="related-news-excerpt">${item.excerpt}</p>
        </div>
      </a>`
      )
      .join("");

    container.querySelectorAll("img").forEach((img) => applyImageFallback(img, img.dataset.fallbackLabel));
  }

  function initSearch() {
    const input = document.getElementById("site-search");
    const popover = document.getElementById("search-results");
    if (!input || !popover) return;

    const searchable = [
      ...data.latestReviews.map((r) => ({ title: r.title, type: `Đánh giá • ${r.score}/10`, img: r.img, url: r.url })),
      ...data.latestNewsInitial.map((n) => ({ title: n.title, type: "Tin tức", img: n.img, url: n.url })),
      ...data.latestNewsExtra.map((n) => ({ title: n.title, type: "Tin tức", img: n.img, url: n.url }))
    ];

    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        popover.hidden = true;
        popover.innerHTML = "";
        return;
      }

      const matches = searchable.filter((item) => item.title.toLowerCase().includes(q)).slice(0, 5);
      if (matches.length === 0) {
        popover.innerHTML = `<div style="padding:0.6rem;font-size:0.82rem;color:var(--text-secondary);">Không tìm thấy kết quả cho "${q.replace(/[<>&"]/g, "")}"</div>`;
      } else {
        popover.innerHTML = matches
          .map(
            (m) => `
          <a href="${m.url}" class="search-result-item">
            <img class="search-result-thumb" src="${m.img}" alt="" data-fallback-label="${m.title}">
            <div class="search-result-meta">
              <div class="search-result-title">${m.title}</div>
              <div class="search-result-type">${m.type}</div>
            </div>
          </a>`
          )
          .join("");
        popover.querySelectorAll("img").forEach((img) => applyImageFallback(img, img.dataset.fallbackLabel));
      }
      popover.hidden = false;
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-box")) {
        popover.hidden = true;
      }
    });
  }

  function initNavigationAndSpaViews() {
    const homeView = document.getElementById("home-view");
    const articleView = document.getElementById("article-view");

    function setActiveNav(action) {
      document.querySelectorAll(".nav-link[data-nav-action], .mobile-nav-link[data-nav-action]").forEach((link) => {
        if (link.dataset.navAction === action) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    function showHomeView({ scrollTarget = null, navAction = "home", pushHistory = true } = {}) {
      if (homeView && articleView) {
        homeView.hidden = false;
        articleView.hidden = true;
      }
      setActiveNav(navAction);

      if (pushHistory && window.location.hash === "#palworld-review") {
        history.pushState({ view: "home" }, "", "index.html");
      }

      if (scrollTarget) {
        const el = document.querySelector(scrollTarget);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function showArticleView({ pushHistory = true } = {}) {
      if (!homeView || !articleView) return;
      homeView.hidden = true;
      articleView.hidden = false;
      setActiveNav("news");

      if (pushHistory) {
        history.pushState({ view: "article" }, "", "#palworld-review");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Handle header / mobile / footer navigation actions
    document.addEventListener("click", (e) => {
      const navTrigger = e.target.closest("[data-nav-action]");
      if (navTrigger) {
        const action = navTrigger.dataset.navAction;

        // ESPORTS: keep current state without scrolling or navigating
        if (action === "esports") {
          e.preventDefault();
          return;
        }

        if (homeView && articleView) {
          e.preventDefault();
          if (action === "home") {
            showHomeView({ navAction: "home" });
          } else if (action === "news") {
            showHomeView({ scrollTarget: "#latest-news", navAction: "news" });
          } else if (action === "reviews") {
            // Scroll to the visible ĐÁNH GIÁ MỚI NHẤT widget
            if (!articleView.hidden) {
              setActiveNav("reviews");
              const target = document.getElementById("article-reviews-widget");
              if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
            } else {
              showHomeView({ scrollTarget: "#reviews-widget", navAction: "reviews" });
            }
          } else if (action === "explore") {
            showHomeView({ scrollTarget: "#explore", navAction: "explore" });
          }
        }
        return;
      }

      // Handle clicking Palworld Spotlight Banner or in-page article links on index.html
      if (homeView && articleView) {
        const articleTrigger = e.target.closest("[data-open-article], a[href^='review.html']");
        if (articleTrigger) {
          e.preventDefault();
          const profileDialog = document.getElementById("profile-dialog");
          if (profileDialog && profileDialog.open) profileDialog.close();
          const searchPopover = document.getElementById("search-results");
          if (searchPopover) searchPopover.hidden = true;
          showArticleView({ pushHistory: true });
        }
      }
    });

    // Browser Back/Forward support
    if (homeView && articleView) {
      window.addEventListener("popstate", () => {
        if (window.location.hash === "#palworld-review") {
          showArticleView({ pushHistory: false });
        } else {
          showHomeView({ pushHistory: false });
        }
      });

      // Handle initial URL hash on load
      const hash = window.location.hash;
      if (hash === "#palworld-review") {
        showArticleView({ pushHistory: false });
      } else if (hash === "#latest-news") {
        showHomeView({ scrollTarget: "#latest-news", navAction: "news", pushHistory: false });
      } else if (hash === "#reviews-widget") {
        showHomeView({ scrollTarget: "#reviews-widget", navAction: "reviews", pushHistory: false });
      } else if (hash === "#explore") {
        showHomeView({ scrollTarget: "#explore", navAction: "explore", pushHistory: false });
      }
    }
  }

  function initDialogs() {
    const menuBtn = document.getElementById("menu-btn");
    const menuDialog = document.getElementById("mobile-nav-dialog");
    const closeMenuBtn = document.getElementById("close-menu-btn");

    if (menuBtn && menuDialog) {
      menuBtn.addEventListener("click", () => {
        menuDialog.showModal();
        menuBtn.setAttribute("aria-expanded", "true");
      });

      const closeMenu = () => {
        menuDialog.close();
        menuBtn.setAttribute("aria-expanded", "false");
      };

      if (closeMenuBtn) closeMenuBtn.addEventListener("click", closeMenu);
      menuDialog.addEventListener("close", () => menuBtn.setAttribute("aria-expanded", "false"));
      menuDialog.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    }

    const profileBtn = document.getElementById("profile-btn");
    const profileDialog = document.getElementById("profile-dialog");
    const closeProfileBtn = document.getElementById("close-profile-btn");

    if (profileBtn && profileDialog) {
      profileBtn.addEventListener("click", () => profileDialog.showModal());
      if (closeProfileBtn) closeProfileBtn.addEventListener("click", () => profileDialog.close());
    }
  }

  function initYouTubeEmbed() {
    const frame = document.getElementById("yt-player-frame");
    const playBtn = document.getElementById("yt-play-btn");
    if (!frame || !playBtn) return;

    playBtn.addEventListener("click", () => {
      const videoId = playBtn.dataset.youtubeId || "EY6P2N9k5sM";
      frame.innerHTML = `<iframe
        src="https://www.youtube.com/embed/${videoId}?autoplay=1"
        title="Palworld Official Trailer"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen
      ></iframe>`;
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initStaticImageFallbacks();
    initHeroCarousel();
    initNewsFeed();
    initReviewsWidget();
    initRelatedNews();
    initSearch();
    initNavigationAndSpaViews();
    initDialogs();
    initYouTubeEmbed();
  });
})();
