/**
 * GGWP Portal Data Module (Vietnamese)
 * Cung cấp dữ liệu cho Hero Carousel, Tin tức nổi bật,
 * Tin tức mới nhất và Bảng xếp hạng Đánh giá mới nhất.
 */

window.GGWP_DATA = {
  fallbackSvg(label = "GGWP", accent = "#00D4FF") {
    const safe = String(label).replace(/[<>&"']/g, "");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0B0C10"/>
          <stop offset="55%" stop-color="#161B26"/>
          <stop offset="100%" stop-color="#0B0C10"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#g)"/>
      <path d="M0 72H640M0 144H640M0 216H640M0 288H640M128 0V360M256 0V360M384 0V360M512 0V360" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      <rect x="24" y="24" width="592" height="312" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="2"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="sans-serif" font-weight="800" font-size="28" letter-spacing="3">${safe}</text>
    </svg>`;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  },

  heroCarousel: [
    {
      title: "Assassin's Creed Shadows",
      tag: "Hành động RPG",
      img: "images/7_anh_dau/anh_01.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Mass Effect Legendary",
      tag: "Khoa học viễn tưởng",
      img: "images/7_anh_dau/anh_02.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Hitman: World of Assassination",
      tag: "Hành động lén lút",
      img: "images/7_anh_dau/anh_03.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Diablo IV",
      tag: "Nhập vai hành động",
      img: "images/7_anh_dau/anh_04.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Cyberpunk 2077",
      tag: "Thế giới mở",
      img: "images/7_anh_dau/anh_05.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "Batman: Arkham Knight",
      tag: "Hành động",
      img: "images/7_anh_dau/anh_06.jpg",
      url: "review.html?game=palworld"
    },
    {
      title: "The Witcher 3: Wild Hunt",
      tag: "RPG Kinh điển",
      img: "images/7_anh_dau/anh_07.jpg",
      url: "review.html?game=palworld"
    }
  ],

  latestNewsInitial: [
    {
      title: "DEAD GAME: KHI NÀO 1 TỰA GAME “ĐẮP CHIẾU”?",
      excerpt: "Số lượng người chơi, tần suất cập nhật và cách giao tiếp của studio sẽ quyết định thời điểm một tựa game live-service thực sự đánh mất cộng đồng.",
      img: "images/4_anh_tren_button_xemthem/anh_01.jpg",
      url: "review.html"
    },
    {
      title: "YAKUZA: LIKE A DRAGON",
      excerpt: "Trí tưởng tượng hỗn loạn của Ichiban Kasuga đã biến Kamurocho thành sân chơi chiến thuật theo lượt đầy cuốn hút mà vẫn giữ trọn chất riêng.",
      img: "images/4_anh_tren_button_xemthem/anh_02.jpg",
      url: "review.html"
    },
    {
      title: "CHRONO TRIGGER ĐÃ VƯỢT THỜI ĐẠI NHƯ THẾ NÀO?",
      excerpt: "Nhịp độ dứt khoát, không có chi tiết thừa và cơ chế kết hợp kỹ năng giúp kiệt tác năm 1995 của Square vẫn sắc bén sau ba thập kỷ.",
      img: "images/4_anh_tren_button_xemthem/anh_03.jpg",
      url: "review.html"
    },
    {
      title: "CRAZYGUY - “GÃ ĐIÊN” CỦA LÀNG FPS VIỆT",
      excerpt: "Từ những phòng net địa phương đến sân khấu Valorant quốc tế, phong cách kêu bài táo bạo đã định hình lại bản lĩnh của đội trưởng FPS khu vực.",
      img: "images/4_anh_tren_button_xemthem/anh_04.jpg",
      url: "review.html"
    }
  ],

  latestNewsExtra: [
    {
      title: "TRẢI NGHIỆM ELDEN RING NIGHTREIGN: SĂN BOSS CO-OP ĐỈNH CAO",
      excerpt: "Các chuyến thám hiểm 3 người chơi cô đọng vòng lặp chiến đấu đặc trưng của FromSoftware thành những màn sinh tồn nghẹt thở kéo dài 40 phút.",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
      url: "review.html"
    },
    {
      title: "HADES II CẬP NHẬT LỚN: THẦN LỰC OLYMPUS VÀ VŨ KHÍ MỚI",
      excerpt: "Supergiant tinh chỉnh chiêu thức Omega của Melinoë và mở thêm tuyến đường chinh phục đỉnh Olympus trước thềm bản 1.0.",
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145350/header.jpg",
      url: "review.html"
    }
  ],

  latestReviews: [
    {
      title: "Kingdom Come: Deliverance II",
      subtitle: "Đánh giá trên GGWP",
      category: "RPG",
      score: 9,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1771300/header.jpg",
      url: "review.html"
    },
    {
      title: "Dave the Diver",
      subtitle: "Đánh giá trên GGWP",
      category: "INDIE",
      score: 7,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1868140/header.jpg",
      url: "review.html"
    },
    {
      title: "Slay the Spire 2",
      subtitle: "Đánh giá trên GGWP",
      category: "STRATEGY",
      score: 8,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2868840/header.jpg",
      url: "review.html"
    },
    {
      title: "Delta Force",
      subtitle: "Đánh giá trên GGWP",
      category: "FPS",
      score: 9,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2507950/header.jpg",
      url: "review.html"
    },
    {
      title: "Hades II",
      subtitle: "Đánh giá trên GGWP",
      category: "ACTION",
      score: 8,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145350/header.jpg",
      url: "review.html"
    },
    {
      title: "Deadlock",
      subtitle: "Đánh giá trên GGWP",
      category: "FPS",
      score: 8,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1422450/header.jpg",
      url: "review.html"
    },
    {
      title: "Palworld",
      subtitle: "Đánh giá trên GGWP",
      category: "ACTION",
      score: 9,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1623730/header.jpg",
      url: "review.html"
    },
    {
      title: "The Last of Us",
      subtitle: "Đánh giá trên GGWP",
      category: "ACTION",
      score: 8,
      img: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1888930/header.jpg",
      url: "review.html"
    }
  ]
};
