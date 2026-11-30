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
    let activeSlide = 0;

    function goToSlide(index) {
      activeSlide = index;
      dots.forEach((dot, i) => {
        dot.setAttribute("aria-selected", String(i === index));
      });
      // Subtle shift on desktop or scroll shift on narrower viewports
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
    const list = document.getElementById("reviews-list");
    const filter = document.getElementById("reviews-category-filter");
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
          <div class="score-badge" aria-label="Score ${rev.score} out of 10">${rev.score}</div>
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
    initDialogs();
    initYouTubeEmbed();
  });
})();
