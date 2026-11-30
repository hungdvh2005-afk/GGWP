/**
 * GGWP Portal Interactive Controller
 */
(() => {
  const data = window.GGWP_DATA;
  if (!data) return;

  const AUTH_STORAGE_KEY = "ggwp_auth_user";
  const VALID_USERNAME = "Manhneruwu";
  const VALID_PASSWORD = "PhuTho2k10";
  const DISPLAY_NAME = "Đức Mạnh";

  function getAuthUser() {
    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function isLoggedIn() {
    const user = getAuthUser();
    return Boolean(user && user.username === VALID_USERNAME);
  }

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
    const viewport = track ? track.closest(".hero-carousel-viewport") : null;
    if (!track || !dotsContainer || !viewport) return;

    const items = data.heroCarousel;
    // Clone first 7 items at the end so horizontal swipe loops seamlessly back to the start
    const cloneTail = items.slice(0, 7);
    const rendered = [...items, ...cloneTail];

    track.innerHTML = rendered
      .map(
        (item) => `
      <a href="${item.url}" class="hero-banner-card" aria-label="${item.title}">
        <img src="${item.img}" alt="${item.title}" data-fallback-label="${item.title}">
      </a>`
      )
      .join("");

    track.querySelectorAll("img").forEach((img) => applyImageFallback(img, img.dataset.fallbackLabel));

    const dots = Array.from(dotsContainer.querySelectorAll(".carousel-dot"));

    function getMetrics() {
      const firstCard = track.querySelector(".hero-banner-card");
      if (!firstCard) return { step: 0, loopWidth: 0 };
      const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || "12");
      const cardStep = firstCard.getBoundingClientRect().width + gap;
      return {
        cardStep,
        loopWidth: items.length * cardStep,
        groupWidth: 7 * cardStep
      };
    }

    function updateActiveDot(index) {
      dots.forEach((dot, i) => {
        dot.setAttribute("aria-selected", String(i === index));
      });
    }

    function goToSlide(index) {
      const { groupWidth } = getMetrics();
      updateActiveDot(index);
      viewport.scrollTo({
        left: index * groupWidth,
        behavior: "smooth"
      });
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.slide || 0);
        goToSlide(idx);
      });
    });

    let scrollTicking = false;
    viewport.addEventListener("scroll", () => {
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        scrollTicking = false;
        const { loopWidth, groupWidth } = getMetrics();
        if (!loopWidth) return;

        // Infinite loop wrap when swiping past the 21st card into the cloned tail
        if (viewport.scrollLeft >= loopWidth - 2) {
          viewport.scrollTo({
            left: viewport.scrollLeft - loopWidth,
            behavior: "instant"
          });
        }

        const normalized = ((viewport.scrollLeft % loopWidth) + loopWidth) % loopWidth;
        const activeGroup = Math.min(2, Math.floor((normalized + groupWidth * 0.35) / groupWidth));
        updateActiveDot(activeGroup);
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
      if (!list || !filter) return;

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
      filter.addEventListener("change", (e) => {
        renderReviews(e.target.value);
      });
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

  function initEsportsSection() {
    const matchesList = document.getElementById("esports-matches-list");
    const rankingsList = document.getElementById("esports-rankings-list");
    const filterBar = document.getElementById("esports-filter-bar");
    if (!matchesList || !rankingsList) return;

    const remindedIds = new Set();

    function renderMatches(filterGame = "ALL") {
      const items =
        filterGame === "ALL"
          ? data.esportsMatches
          : data.esportsMatches.filter((m) => m.game === filterGame);

      matchesList.innerHTML = items
        .map((m) => {
          const statusClass =
            m.status === "LIVE"
              ? "match-status-badge--live"
              : m.status === "UPCOMING"
                ? "match-status-badge--upcoming"
                : "match-status-badge--finished";
          const isReminded = remindedIds.has(m.id);

          return `
          <article class="match-card">
            <div class="match-meta">
              <span>${m.tournament}</span>
              <span class="match-status-badge ${statusClass}">${m.time}</span>
            </div>
            <div class="match-teams">
              <span>${m.teamA}</span>
              <span class="match-score-pill">${m.scoreA} : ${m.scoreB}</span>
              <span>${m.teamB}</span>
            </div>
            <div class="match-footer">
              <p class="match-highlight">${m.highlight}</p>
              ${
                m.status === "FINISHED"
                  ? ""
                  : `<button type="button" class="match-remind-btn" data-match-id="${m.id}" aria-pressed="${isReminded}">${
                      isReminded ? "Đã đặt nhắc lịch" : "Nhắc tôi"
                    }</button>`
              }
            </div>
          </article>`;
        })
        .join("");
    }

    rankingsList.innerHTML = data.esportsRankings
      .map(
        (r) => `
      <li class="review-row">
        <div class="review-row-left">
          <div class="ranking-rank">#${r.rank}</div>
          <div class="review-info">
            <div class="review-title">${r.team}</div>
            <div class="review-subtitle">${r.game} &middot; ${r.record}</div>
          </div>
        </div>
        <div class="score-badge" style="--score: ${r.points}" aria-label="Điểm sức mạnh ${r.points} trên 10"><span>${r.points}</span></div>
      </li>`
      )
      .join("");

    renderMatches("ALL");

    if (filterBar) {
      filterBar.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-esports-filter]");
        if (!btn) return;
        const selected = btn.dataset.esportsFilter;
        filterBar.querySelectorAll("[data-esports-filter]").forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderMatches(selected);
      });
    }

    matchesList.addEventListener("click", (e) => {
      const btn = e.target.closest(".match-remind-btn");
      if (!btn) return;
      const id = btn.dataset.matchId;
      if (!id) return;
      if (remindedIds.has(id)) {
        remindedIds.delete(id);
        btn.setAttribute("aria-pressed", "false");
        btn.textContent = "Nhắc tôi";
      } else {
        remindedIds.add(id);
        btn.setAttribute("aria-pressed", "true");
        btn.textContent = "Đã đặt nhắc lịch";
      }
    });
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

  let switchToEsportsView = null;
  let switchToHomeView = null;

  function initNavigationAndSpaViews() {
    const homeView = document.getElementById("home-view");
    const articleView = document.getElementById("article-view");
    const esportsView = document.getElementById("esports-view");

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
      if (homeView) homeView.hidden = false;
      if (articleView) articleView.hidden = true;
      if (esportsView) esportsView.hidden = true;
      setActiveNav(navAction);

      if (pushHistory && (window.location.hash === "#palworld-review" || window.location.hash === "#esports")) {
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
      if (esportsView) esportsView.hidden = true;
      setActiveNav("news");

      if (pushHistory) {
        history.pushState({ view: "article" }, "", "#palworld-review");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function showEsportsView({ pushHistory = true } = {}) {
      if (!homeView || !esportsView || !isLoggedIn()) return;
      homeView.hidden = true;
      if (articleView) articleView.hidden = true;
      esportsView.hidden = false;
      setActiveNav("esports");

      if (pushHistory) {
        history.pushState({ view: "esports" }, "", "#esports");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    switchToEsportsView = showEsportsView;
    switchToHomeView = showHomeView;

    document.addEventListener("click", (e) => {
      const navTrigger = e.target.closest("[data-nav-action]");
      if (navTrigger) {
        const action = navTrigger.dataset.navAction;

        // ESPORTS: locked when logged out; unlocked when logged in
        if (action === "esports") {
          e.preventDefault();
          if (!isLoggedIn()) return;
          if (homeView && esportsView) {
            showEsportsView({ pushHistory: true });
          } else {
            window.location.href = "index.html#esports";
          }
          return;
        }

        if (homeView && articleView) {
          e.preventDefault();
          if (action === "home") {
            showHomeView({ navAction: "home" });
          } else if (action === "news") {
            showHomeView({ scrollTarget: "#latest-news", navAction: "news" });
          } else if (action === "reviews") {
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

    if (homeView && articleView) {
      window.addEventListener("popstate", () => {
        if (window.location.hash === "#palworld-review") {
          showArticleView({ pushHistory: false });
        } else if (window.location.hash === "#esports" && isLoggedIn()) {
          showEsportsView({ pushHistory: false });
        } else {
          showHomeView({ pushHistory: false });
        }
      });

      const hash = window.location.hash;
      if (hash === "#palworld-review") {
        showArticleView({ pushHistory: false });
      } else if (hash === "#esports" && isLoggedIn()) {
        showEsportsView({ pushHistory: false });
      } else if (hash === "#latest-news") {
        showHomeView({ scrollTarget: "#latest-news", navAction: "news", pushHistory: false });
      } else if (hash === "#reviews-widget") {
        showHomeView({ scrollTarget: "#reviews-widget", navAction: "reviews", pushHistory: false });
      } else if (hash === "#explore") {
        showHomeView({ scrollTarget: "#explore", navAction: "explore", pushHistory: false });
      }
    }
  }

  function initAuthAndDialogs() {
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
    const profileBtnLabel = document.getElementById("profile-btn-label");
    const profileDialog = document.getElementById("profile-dialog");
    const closeProfileBtn = document.getElementById("close-profile-btn");
    const dialogTitle = document.getElementById("profile-dialog-title");

    const loginPanel = document.getElementById("auth-login-panel");
    const registerPanel = document.getElementById("auth-register-panel");
    const profilePanel = document.getElementById("auth-profile-panel");

    const loginForm = document.getElementById("login-form");
    const usernameInput = document.getElementById("login-username");
    const passwordInput = document.getElementById("login-password");
    const loginError = document.getElementById("login-error");

    const showRegisterBtn = document.getElementById("show-register-btn");
    const backToLoginBtn = document.getElementById("back-to-login-btn");
    const logoutBtn = document.getElementById("logout-btn");

    function showDialogPanel(mode) {
      if (!loginPanel || !registerPanel || !profilePanel) return;
      loginPanel.hidden = mode !== "login";
      registerPanel.hidden = mode !== "register";
      profilePanel.hidden = mode !== "profile";
      if (dialogTitle) {
        dialogTitle.textContent =
          mode === "register" ? "Đăng ký tài khoản" : mode === "profile" ? "Hồ sơ người dùng" : "Đăng nhập GGWP";
      }
      if (loginError) {
        loginError.hidden = true;
        loginError.textContent = "";
      }
    }

    function syncAuthUI() {
      const loggedIn = isLoggedIn();
      if (profileBtn && profileBtnLabel) {
        profileBtn.classList.toggle("profile-btn--logged-in", loggedIn);
        profileBtnLabel.hidden = !loggedIn;
        profileBtnLabel.textContent = DISPLAY_NAME;
        profileBtn.setAttribute("aria-label", loggedIn ? `Tài khoản ${DISPLAY_NAME}` : "Đăng nhập GGWP");
      }
      showDialogPanel(loggedIn ? "profile" : "login");
    }

    syncAuthUI();

    if (profileBtn && profileDialog) {
      profileBtn.addEventListener("click", () => {
        showDialogPanel(isLoggedIn() ? "profile" : "login");
        profileDialog.showModal();
      });
      if (closeProfileBtn) {
        closeProfileBtn.addEventListener("click", () => profileDialog.close());
      }
    }

    if (showRegisterBtn) {
      showRegisterBtn.addEventListener("click", () => showDialogPanel("register"));
    }

    if (backToLoginBtn) {
      backToLoginBtn.addEventListener("click", () => showDialogPanel("login"));
    }

    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const userVal = usernameInput ? usernameInput.value.trim() : "";
        const passVal = passwordInput ? passwordInput.value : "";

        if (userVal === VALID_USERNAME && passVal === VALID_PASSWORD) {
          try {
            localStorage.setItem(
              AUTH_STORAGE_KEY,
              JSON.stringify({ username: VALID_USERNAME, displayName: DISPLAY_NAME })
            );
          } catch {
            // Ignore storage errors
          }
          loginForm.reset();
          syncAuthUI();
          if (profileDialog) profileDialog.close();
        } else if (loginError) {
          loginError.textContent = "Tên đăng nhập hoặc mật khẩu không chính xác!";
          loginError.hidden = false;
        }
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        try {
          localStorage.removeItem(AUTH_STORAGE_KEY);
        } catch {
          // Ignore storage errors
        }
        syncAuthUI();
        if (profileDialog) profileDialog.close();
        const esportsView = document.getElementById("esports-view");
        if (esportsView && !esportsView.hidden && switchToHomeView) {
          switchToHomeView({ navAction: "home", pushHistory: true });
        }
      });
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
    initEsportsSection();
    initSearch();
    initNavigationAndSpaViews();
    initAuthAndDialogs();
    initYouTubeEmbed();
  });
})();
