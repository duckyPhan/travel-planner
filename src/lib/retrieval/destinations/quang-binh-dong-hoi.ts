import type { DestinationContext } from "../types";

export const quangBinhDongHoiContext: DestinationContext = {
  destination_id: "quang-binh-dong-hoi",
  pois: [
    {
      id: "phong-nha-cave",
      name: { vi: "Hang Phong Nha", en: "Phong Nha Cave" },
      area: { vi: "Vườn Quốc Gia Phong Nha - Kẻ Bàng, Quảng Bình", en: "Phong Nha-Ke Bang National Park, Quang Binh" },
      category: "nature",
      fit_reason: {
        vi: "Hang động thuyền nổi tiếng nhất Việt Nam với nhũ đá triệu năm tuổi, du thuyền vào trong hang trên sông ngầm",
        en: "Vietnam's most famous boat cave with million-year-old stalactites, boat tour into the cave on an underground river",
      },
      rough_time_signal: { vi: "3-4 giờ", en: "3-4 hours" },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
      best_for: ["morning"],
      weather_sensitive: false,
    },
    {
      id: "son-doong-cave",
      name: { vi: "Hang Sơn Đoòng", en: "Son Doong Cave" },
      area: { vi: "Vườn Quốc Gia Phong Nha - Kẻ Bàng, Quảng Bình", en: "Phong Nha-Ke Bang National Park, Quang Binh" },
      category: "nature",
      fit_reason: {
        vi: "Hang động lớn nhất thế giới với rừng và sông ngầm bên trong, tour đặc biệt cần đặt trước cả năm",
        en: "World's largest cave with its own forest and underground river, special tour requires booking a year in advance",
      },
      rough_time_signal: { vi: "4-5 ngày (tour)", en: "4-5 days (tour)" },
      rough_cost_signal: { vi: "cao", en: "high" },
      best_for: ["morning"],
      weather_sensitive: true,
    },
    {
      id: "paradise-cave",
      name: { vi: "Động Thiên Đường", en: "Paradise Cave" },
      area: { vi: "Vườn Quốc Gia Phong Nha - Kẻ Bàng, Quảng Bình", en: "Phong Nha-Ke Bang National Park, Quang Binh" },
      category: "nature",
      fit_reason: {
        vi: "Hang khô hùng vĩ nhất Đông Nam Á với nhũ đá khổng lồ, đường dạo bộ dài 1km trong hang động choáng ngợp",
        en: "Most magnificent dry cave in Southeast Asia with giant stalactites, 1km walkway inside the awe-inspiring cave",
      },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: false,
    },
    {
      id: "nhat-le-beach",
      name: { vi: "Bãi Biển Nhật Lệ", en: "Nhat Le Beach" },
      area: { vi: "Thành phố Đồng Hới, Quảng Bình", en: "Dong Hoi City, Quang Binh" },
      category: "beach",
      fit_reason: {
        vi: "Bãi biển dài trong xanh ngay trung tâm Đồng Hới, bãi cát trắng thích hợp tắm biển và nghỉ ngơi",
        en: "Long clear beach right in central Dong Hoi, white sand suitable for swimming and relaxation",
      },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
    {
      id: "quang-binh-citadel",
      name: { vi: "Thành Quảng Bình (Đồng Hới Citadel)", en: "Quang Binh Citadel (Dong Hoi Citadel)" },
      area: { vi: "Thành phố Đồng Hới, Quảng Bình", en: "Dong Hoi City, Quang Binh" },
      category: "landmark",
      fit_reason: {
        vi: "Di tích lịch sử thành cổ xây dựng thế kỷ 19, từng bị phá huỷ trong chiến tranh và được phục dựng, nơi chứng kiến lịch sử địa phương",
        en: "Historical relic of a 19th-century citadel, destroyed in war and later restored, witnessing local history",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: false,
    },
  ],
  restaurants: [
    {
      id: "bun-ca-dong-hoi",
      name: { vi: "Bún Cá Đồng Hới Bà Liên", en: "Ba Lien Dong Hoi Fish Noodle Soup" },
      area: { vi: "Thành phố Đồng Hới, Quảng Bình", en: "Dong Hoi City, Quang Binh" },
      cuisine: { vi: "Bún cá đặc sản Đồng Hới", en: "Dong Hoi specialty fish noodle soup" },
      fit_reason: {
        vi: "Quán bún cá nổi tiếng với nước dùng từ cá tươi địa phương và mắm nêm đặc trưng Quảng Bình",
        en: "Famous fish noodle soup with broth from local fresh fish and Quang Binh's signature fermented shrimp sauce",
      },
      rough_time_signal: { vi: "30-45 phút", en: "30-45 minutes" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
    },
    {
      id: "hai-san-dong-hoi",
      name: { vi: "Nhà Hàng Hải Sản Biển Đông", en: "Bien Dong Seafood Restaurant" },
      area: { vi: "Bãi Biển Nhật Lệ, Đồng Hới", en: "Nhat Le Beach, Dong Hoi" },
      cuisine: { vi: "Hải sản tươi sống Quảng Bình", en: "Fresh Quang Binh seafood" },
      fit_reason: {
        vi: "Nhà hàng hải sản ven biển Nhật Lệ với cua ghẹ, tôm và mực tươi, không khí thoải mái sát biển",
        en: "Seafood restaurant on Nhat Le beach with fresh crab, shrimp and squid, relaxed beachside atmosphere",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
      best_for: ["afternoon", "evening"],
    },
    {
      id: "phong-nha-farmstay-restaurant",
      name: { vi: "Nhà Hàng Phong Nha Farmstay", en: "Phong Nha Farmstay Restaurant" },
      area: { vi: "Phong Nha, Bố Trạch, Quảng Bình", en: "Phong Nha, Bo Trach, Quang Binh" },
      cuisine: { vi: "Ẩm thực địa phương và quốc tế", en: "Local and international cuisine" },
      fit_reason: {
        vi: "Nhà hàng tại farmstay nổi tiếng trong vườn quốc gia Phong Nha, không khí làng quê thư thái, món ăn địa phương ngon",
        en: "Restaurant at the famous farmstay in Phong Nha national park, peaceful rural atmosphere with good local food",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
      best_for: ["morning", "afternoon", "evening"],
    },
  ],
  hotels: [
    {
      id: "sun-spa-resort-quang-binh",
      name: { vi: "Sun Spa Resort Quảng Bình", en: "Sun Spa Resort Quang Binh" },
      area: { vi: "Bãi Biển Nhật Lệ, Đồng Hới", en: "Nhat Le Beach, Dong Hoi" },
      budget_tier: "comfort",
      fit_reason: {
        vi: "Resort 5 sao ven biển Nhật Lệ với hồ bơi và spa đẳng cấp, kết hợp nghỉ dưỡng biển và khám phá hang động",
        en: "5-star resort on Nhat Le beach with pools and premium spa, combining beach relaxation and cave exploration",
      },
      rough_cost_signal: { vi: "cao", en: "high" },
    },
    {
      id: "phong-nha-farmstay",
      name: { vi: "Phong Nha Farmstay", en: "Phong Nha Farmstay" },
      area: { vi: "Phong Nha, Bố Trạch, Quảng Bình", en: "Phong Nha, Bo Trach, Quang Binh" },
      budget_tier: "standard",
      fit_reason: {
        vi: "Farmstay nổi tiếng trong vườn quốc gia, bể bơi vô cực nhìn ra ruộng lúa, vị trí trung tâm khám phá hang động",
        en: "Famous farmstay in the national park, infinity pool overlooking rice fields, central location for cave exploration",
      },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
    },
    {
      id: "easy-tiger-hostel-phong-nha",
      name: { vi: "Easy Tiger Hostel Phong Nha", en: "Easy Tiger Hostel Phong Nha" },
      area: { vi: "Phong Nha, Bố Trạch, Quảng Bình", en: "Phong Nha, Bo Trach, Quang Binh" },
      budget_tier: "economy",
      fit_reason: {
        vi: "Hostel phổ biến nhất trong vùng hang động Phong Nha, bãi cỏ và bể bơi, tổ chức tour cave giá rẻ",
        en: "Most popular hostel in the Phong Nha cave area, lawn and pool, organises affordable cave tours",
      },
      rough_cost_signal: { vi: "thấp", en: "low" },
    },
  ],
  transport_routes: [
    {
      from: "quang-binh-dong-hoi",
      to: "thua-thien-hue-hue",
      mode: "train",
      duration: { vi: "2-2.5 giờ", en: "2-2.5 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      fit_reason: {
        vi: "Tàu Thống Nhất từ Đồng Hới vào Huế, hành trình ngắn tiện lợi kết hợp khám phá hang động Quảng Bình và di sản Huế",
        en: "Reunification Express from Dong Hoi to Hue, short convenient journey combining Quang Binh caves and Hue heritage",
      },
    },
    {
      from: "quang-binh-dong-hoi",
      to: "ha-noi",
      mode: "flight",
      duration: { vi: "1.5 giờ", en: "1.5 hours" },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
      fit_reason: {
        vi: "Bay từ sân bay Đồng Hới về Hà Nội tiết kiệm thời gian so với tàu hỏa, thuận tiện cho hành trình ngắn ngày",
        en: "Flying from Dong Hoi airport to Hanoi saves time compared to train, convenient for short trips",
      },
    },
  ],
  cost_estimate_tables: {
    accommodation: {
      economy: { min_vnd: 150_000, max_vnd: 400_000 },
      standard: { min_vnd: 400_000, max_vnd: 900_000 },
      comfort: { min_vnd: 900_000, max_vnd: 2_500_000 },
    },
    food_per_day: {
      economy: { min_vnd: 100_000, max_vnd: 200_000 },
      standard: { min_vnd: 200_000, max_vnd: 400_000 },
      comfort: { min_vnd: 400_000, max_vnd: 800_000 },
    },
    activities_per_day: {
      economy: { min_vnd: 50_000, max_vnd: 150_000 },
      standard: { min_vnd: 100_000, max_vnd: 300_000 },
      comfort: { min_vnd: 200_000, max_vnd: 600_000 },
    },
    local_transport_per_day: {
      economy: { min_vnd: 50_000, max_vnd: 150_000 },
      standard: { min_vnd: 100_000, max_vnd: 300_000 },
      comfort: { min_vnd: 200_000, max_vnd: 500_000 },
    },
  },
};
