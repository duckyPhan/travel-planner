import type { DestinationContext } from "../types";

export const quangNamHoiAnContext: DestinationContext = {
  destination_id: "quang-nam-hoi-an",
  pois: [
    {
      id: "hoi-an-ancient-town",
      name: { vi: "Phố Cổ Hội An", en: "Hoi An Ancient Town" },
      area: { vi: "Phường Minh An, Hội An", en: "Minh An Ward, Hoi An" },
      category: "landmark",
      fit_reason: {
        vi: "Phố cổ được UNESCO công nhận với kiến trúc thương cảng 500 năm, đèn lồng lung linh vào buổi tối tạo không khí đặc biệt",
        en: "UNESCO-recognized ancient port town with 500-year-old trading architecture, colourful lanterns at night create a magical atmosphere",
      },
      rough_time_signal: { vi: "3-4 giờ", en: "3-4 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "evening"],
      weather_sensitive: false,
    },
    {
      id: "japanese-covered-bridge",
      name: { vi: "Chùa Cầu (Lai Viễn Kiều)", en: "Japanese Covered Bridge" },
      area: { vi: "Phường Minh An, Hội An", en: "Minh An Ward, Hoi An" },
      category: "landmark",
      fit_reason: {
        vi: "Biểu tượng của Hội An, cây cầu gỗ có mái che do thương nhân Nhật Bản xây dựng thế kỷ 17",
        en: "Symbol of Hoi An, a roofed wooden bridge built by Japanese merchants in the 17th century",
      },
      rough_time_signal: { vi: "30-45 phút", en: "30-45 minutes" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon", "evening"],
      weather_sensitive: false,
    },
    {
      id: "an-bang-beach",
      name: { vi: "Bãi Biển An Bàng", en: "An Bang Beach" },
      area: { vi: "Phường Cẩm An, Hội An", en: "Cam An Ward, Hoi An" },
      category: "beach",
      fit_reason: {
        vi: "Bãi biển đẹp gần phố cổ, nước xanh trong, nhiều quán bar và nhà hàng hải sản trên bờ biển",
        en: "Beautiful beach close to the ancient town, clear blue water, many beach bars and seafood restaurants along the shore",
      },
      rough_time_signal: { vi: "2-4 giờ", en: "2-4 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
    {
      id: "lantern-making-workshop",
      name: { vi: "Xưởng Thủ Công Lồng Đèn Hội An", en: "Hoi An Lantern Making Workshop" },
      area: { vi: "Phường Minh An, Hội An", en: "Minh An Ward, Hoi An" },
      category: "market",
      fit_reason: {
        vi: "Học làm lồng đèn truyền thống Hội An từ nghệ nhân địa phương, trải nghiệm văn hoá thủ công độc đáo",
        en: "Learn to make traditional Hoi An lanterns from local artisans, a unique hands-on cultural experience",
      },
      rough_time_signal: { vi: "1.5-2 giờ", en: "1.5-2 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: false,
    },
    {
      id: "my-son-sanctuary",
      name: { vi: "Thánh Địa Mỹ Sơn", en: "My Son Sanctuary" },
      area: { vi: "Huyện Duy Xuyên, Quảng Nam", en: "Duy Xuyen District, Quang Nam" },
      category: "temple",
      fit_reason: {
        vi: "Quần thể đền tháp Chăm Pa UNESCO nằm trong thung lũng núi xanh, di tích lịch sử độc đáo của Đông Nam Á",
        en: "UNESCO Cham Pa temple complex in a green mountain valley, a unique historical heritage of Southeast Asia",
      },
      rough_time_signal: { vi: "3-4 giờ", en: "3-4 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
      weather_sensitive: true,
    },
  ],
  restaurants: [
    {
      id: "morning-glory-hoi-an",
      name: { vi: "Nhà Hàng Morning Glory", en: "Morning Glory Restaurant" },
      area: { vi: "Phường Minh An, Hội An", en: "Minh An Ward, Hoi An" },
      cuisine: { vi: "Ẩm thực đường phố Hội An hiện đại", en: "Modern Hoi An street food" },
      fit_reason: {
        vi: "Nhà hàng nổi tiếng nhất Hội An chuyên ẩm thực đường phố biến tấu, cao lầu và hoành thánh chiên đặc sắc",
        en: "Hoi An's most famous restaurant specializing in elevated street food, with exceptional cao lau and fried wontons",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
      best_for: ["afternoon", "evening"],
    },
    {
      id: "banh-mi-phuong",
      name: { vi: "Bánh Mì Phượng", en: "Banh Mi Phuong" },
      area: { vi: "Phường Minh An, Hội An", en: "Minh An Ward, Hoi An" },
      cuisine: { vi: "Bánh mì đặc sản Hội An", en: "Hoi An specialty banh mi" },
      fit_reason: {
        vi: "Bánh mì nổi tiếng nhất thế giới theo Anthony Bourdain, nhân bánh phong phú đặc trưng riêng của Hội An",
        en: "Most famous banh mi in the world according to Anthony Bourdain, with unique Hoi An-style fillings",
      },
      rough_time_signal: { vi: "15-20 phút", en: "15-20 minutes" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
    },
    {
      id: "white-rose-restaurant",
      name: { vi: "Nhà Hàng Hoa Trắng (White Rose)", en: "White Rose Restaurant" },
      area: { vi: "Phường Cẩm Châu, Hội An", en: "Cam Chau Ward, Hoi An" },
      cuisine: { vi: "Bánh bao vạc (White Rose) Hội An", en: "Hoi An White Rose dumplings" },
      fit_reason: {
        vi: "Nơi duy nhất làm và bán bánh bao vạc - đặc sản riêng biệt của Hội An, sản xuất theo công thức gia đình bí truyền",
        en: "The only place that makes and sells White Rose dumplings - a distinctive Hoi An specialty made from a secret family recipe",
      },
      rough_time_signal: { vi: "45-60 phút", en: "45-60 minutes" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["morning", "afternoon"],
    },
  ],
  hotels: [
    {
      id: "anantara-hoi-an",
      name: { vi: "Anantara Hội An Resort", en: "Anantara Hoi An Resort" },
      area: { vi: "Phường Minh An, Hội An", en: "Minh An Ward, Hoi An" },
      budget_tier: "comfort",
      fit_reason: {
        vi: "Resort 5 sao ngay bên sông Thu Bồn trong kiến trúc Phố Hội, khoảng cách đi bộ vào phố cổ",
        en: "5-star resort on the Thu Bon River in Hoi An architecture, walking distance to the ancient town",
      },
      rough_cost_signal: { vi: "cao", en: "high" },
    },
    {
      id: "hoi-an-historic-hotel",
      name: { vi: "Hội An Historic Hotel", en: "Hoi An Historic Hotel" },
      area: { vi: "Phường Minh An, Hội An", en: "Minh An Ward, Hoi An" },
      budget_tier: "standard",
      fit_reason: {
        vi: "Khách sạn 4 sao kiến trúc Hội An truyền thống ở trung tâm phố cổ, thuận tiện tham quan",
        en: "4-star hotel with traditional Hoi An architecture in the heart of the ancient town, convenient for sightseeing",
      },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
    },
    {
      id: "sunflower-hotel-hoi-an",
      name: { vi: "Sunflower Hotel Hội An", en: "Sunflower Hotel Hoi An" },
      area: { vi: "Phường Cẩm Phô, Hội An", en: "Cam Pho Ward, Hoi An" },
      budget_tier: "economy",
      fit_reason: {
        vi: "Khách sạn mini giá hợp lý gần phố cổ, phòng sạch và có bữa sáng, phù hợp khách muốn tiết kiệm",
        en: "Affordable mini hotel near the ancient town, clean rooms with breakfast included, ideal for budget travelers",
      },
      rough_cost_signal: { vi: "thấp", en: "low" },
    },
  ],
  transport_routes: [
    {
      from: "quang-nam-hoi-an",
      to: "da-nang-da-nang",
      mode: "bus",
      duration: { vi: "45-60 phút", en: "45-60 minutes" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      fit_reason: {
        vi: "Xe buýt liên tuyến Đà Nẵng - Hội An chạy thường xuyên, hướng lý tưởng để bay vào Đà Nẵng rồi đi Hội An",
        en: "Frequent Da Nang - Hoi An shuttle bus, ideal route to fly into Da Nang then travel to Hoi An",
      },
    },
    {
      from: "quang-nam-hoi-an",
      to: "thua-thien-hue-hue",
      mode: "bus",
      duration: { vi: "3-3.5 giờ", en: "3-3.5 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      fit_reason: {
        vi: "Xe khách từ Hội An đi Huế, hành trình qua đèo Hải Vân ngoạn mục, kết hợp hai di sản UNESCO",
        en: "Coach from Hoi An to Hue, journey over scenic Hai Van Pass, connecting two UNESCO heritage sites",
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
