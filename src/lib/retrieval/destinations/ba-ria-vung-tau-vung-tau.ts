import type { DestinationContext } from "../types";

export const baRiaVungTauVungTauContext: DestinationContext = {
  destination_id: "ba-ria-vung-tau-vung-tau",
  pois: [
    {
      id: "back-beach-vung-tau",
      name: { vi: "Bãi Sau (Thùy Vân)", en: "Back Beach (Thuy Van Beach)" },
      area: { vi: "Phường Thắng Tam, Vũng Tàu", en: "Thang Tam Ward, Vung Tau" },
      category: "beach",
      fit_reason: {
        vi: "Bãi biển dài nhất Vũng Tàu với sóng vừa phải thích hợp bơi lội, nhiều nhà hàng và quán cà phê ven biển",
        en: "Vung Tau's longest beach with moderate waves suitable for swimming, many restaurants and cafes by the shore",
      },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
    {
      id: "christ-statue-vung-tau",
      name: { vi: "Tượng Chúa Ki-Tô Vua", en: "Christ of Vung Tau Statue" },
      area: { vi: "Núi Nhỏ, Vũng Tàu", en: "Nui Nho Hill, Vung Tau" },
      category: "landmark",
      fit_reason: {
        vi: "Tượng Chúa dang tay cao 32m trên đỉnh Núi Nhỏ, leo 847 bậc thang để tới nơi, view 360 độ toàn thành phố Vũng Tàu",
        en: "32m tall Christ statue with outstretched arms atop Nui Nho, 847 steps to reach, 360-degree views of Vung Tau city",
      },
      rough_time_signal: { vi: "1.5-2 giờ", en: "1.5-2 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
    {
      id: "front-beach-vung-tau",
      name: { vi: "Bãi Trước (Quang Trung)", en: "Front Beach (Quang Trung Beach)" },
      area: { vi: "Phường Thắng Nhất, Vũng Tàu", en: "Thang Nhat Ward, Vung Tau" },
      category: "beach",
      fit_reason: {
        vi: "Bãi biển đô thị trung tâm yên tĩnh hơn với quán cà phê view biển và đường dạo bộ ven biển về chiều",
        en: "Quieter central city beach with sea-view cafes and a pleasant seaside promenade in the afternoon",
      },
      rough_time_signal: { vi: "1-2 giờ", en: "1-2 hours" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["morning", "afternoon", "evening"],
      weather_sensitive: true,
    },
    {
      id: "bach-dinh-villa",
      name: { vi: "Bạch Dinh (Villa Blanche)", en: "Bach Dinh (Villa Blanche)" },
      area: { vi: "Phường Thắng Tam, Vũng Tàu", en: "Thang Tam Ward, Vung Tau" },
      category: "landmark",
      fit_reason: {
        vi: "Biệt thự Pháp xây năm 1898 trên đỉnh đồi nhìn ra biển, trưng bày đồ sứ cổ và lịch sử thuộc địa Đông Dương",
        en: "French villa built in 1898 on a hilltop overlooking the sea, displaying ancient porcelain and Indochina colonial history",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: false,
    },
    {
      id: "vung-tau-lighthouse",
      name: { vi: "Hải Đăng Núi Lớn Vũng Tàu", en: "Vung Tau Lighthouse on Nui Lon" },
      area: { vi: "Núi Lớn, Vũng Tàu", en: "Nui Lon Hill, Vung Tau" },
      category: "viewpoint",
      fit_reason: {
        vi: "Hải đăng trên đỉnh Núi Lớn xây từ thời Pháp, leo bộ qua rừng thông thưa, view biển tuyệt đẹp",
        en: "French-era lighthouse on top of Nui Lon, hike through sparse pine forest, beautiful sea views",
      },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
      weather_sensitive: true,
    },
  ],
  restaurants: [
    {
      id: "banh-khot-vung-tau-goc-vun",
      name: { vi: "Bánh Khọt Gốc Vú Sữa Vũng Tàu", en: "Goc Vu Sua Mini Crispy Rice Cake Vung Tau" },
      area: { vi: "Thành phố Vũng Tàu", en: "Vung Tau City" },
      cuisine: { vi: "Bánh khọt đặc sản Vũng Tàu", en: "Vung Tau specialty mini crispy rice cake" },
      fit_reason: {
        vi: "Bánh khọt Vũng Tàu - nhỏ hơn và giòn rụm hơn bánh khọt nơi khác, ăn kèm rau sống và nước mắm pha đặc sắc",
        en: "Vung Tau banh khot - smaller and crispier than elsewhere, served with fresh herbs and special dipping fish sauce",
      },
      rough_time_signal: { vi: "30-45 phút", en: "30-45 minutes" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
    },
    {
      id: "hai-san-bien-thuy-vung-tau",
      name: { vi: "Hải Sản Biển Thúy Vũng Tàu", en: "Bien Thuy Seafood Vung Tau" },
      area: { vi: "Bãi Sau, Vũng Tàu", en: "Back Beach, Vung Tau" },
      cuisine: { vi: "Hải sản tươi ven biển Vũng Tàu", en: "Fresh seafood by Vung Tau beach" },
      fit_reason: {
        vi: "Nhà hàng hải sản nổi tiếng lâu đời ven Bãi Sau, ghẹ luộc và tôm sú nướng muối ớt đặc sắc",
        en: "Long-established famous seafood restaurant by Back Beach, steamed crab and salt-chili grilled tiger shrimp standouts",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
      best_for: ["afternoon", "evening"],
    },
    {
      id: "hu-tieu-chay-vung-tau",
      name: { vi: "Hủ Tiếu Chay Vũng Tàu Thiên Hương", en: "Thien Huong Vung Tau Vegetarian Noodle Soup" },
      area: { vi: "Thành phố Vũng Tàu", en: "Vung Tau City" },
      cuisine: { vi: "Hủ tiếu chay và ẩm thực chay Vũng Tàu", en: "Vegetarian noodle soup and Vung Tau vegetarian cuisine" },
      fit_reason: {
        vi: "Quán hủ tiếu chay nổi tiếng lâu đời của Vũng Tàu, phật tử và khách ăn chay dùng bữa sáng đặc biệt",
        en: "Long-famous vegetarian noodle soup restaurant in Vung Tau, popular with Buddhist devotees and vegetarians for special breakfasts",
      },
      rough_time_signal: { vi: "30-45 phút", en: "30-45 minutes" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
    },
  ],
  hotels: [
    {
      id: "pullman-vung-tau",
      name: { vi: "Pullman Vũng Tàu", en: "Pullman Vung Tau" },
      area: { vi: "Thành phố Vũng Tàu", en: "Vung Tau City" },
      budget_tier: "comfort",
      fit_reason: {
        vi: "Khách sạn 5 sao cao nhất Vũng Tàu với tầm nhìn biển 360 độ, bể bơi vô cực trên tầng 28 đặc sắc",
        en: "Vung Tau's tallest 5-star hotel with 360-degree sea views, exceptional infinity pool on the 28th floor",
      },
      rough_cost_signal: { vi: "cao", en: "high" },
    },
    {
      id: "imperial-hotel-vung-tau",
      name: { vi: "Imperial Hotel Vũng Tàu", en: "Imperial Hotel Vung Tau" },
      area: { vi: "Bãi Trước, Vũng Tàu", en: "Front Beach, Vung Tau" },
      budget_tier: "standard",
      fit_reason: {
        vi: "Khách sạn 4 sao ven Bãi Trước với view biển, bể bơi và nhà hàng tầng cao, vị trí trung tâm tiện lợi",
        en: "4-star Front Beach hotel with sea views, pool and high-floor restaurant, centrally convenient location",
      },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
    },
    {
      id: "hung-thien-guesthouse-vung-tau",
      name: { vi: "Hưng Thiên Guesthouse Vũng Tàu", en: "Hung Thien Guesthouse Vung Tau" },
      area: { vi: "Thành phố Vũng Tàu", en: "Vung Tau City" },
      budget_tier: "economy",
      fit_reason: {
        vi: "Nhà nghỉ giá hợp lý gần biển, phù hợp gia đình và nhóm bạn đi cuối tuần, phòng thoáng mát và sạch sẽ",
        en: "Affordable guesthouse near the beach, suitable for families and friend groups on weekend trips, well-ventilated clean rooms",
      },
      rough_cost_signal: { vi: "thấp", en: "low" },
    },
  ],
  transport_routes: [
    {
      from: "ba-ria-vung-tau-vung-tau",
      to: "ho-chi-minh-thanh-pho-ho-chi-minh",
      mode: "ferry",
      duration: { vi: "1.5-2 giờ (tàu cao tốc)", en: "1.5-2 hours (high-speed ferry)" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      fit_reason: {
        vi: "Tàu cao tốc từ cảng Vũng Tàu về Bến Bạch Đằng TP.HCM, trải nghiệm đi thuyền sông biển thú vị hơn xe bus",
        en: "High-speed ferry from Vung Tau port to Bach Dang Pier HCMC, more enjoyable river-sea experience than bus",
      },
    },
    {
      from: "ba-ria-vung-tau-vung-tau",
      to: "ho-chi-minh-thanh-pho-ho-chi-minh",
      mode: "bus",
      duration: { vi: "2-2.5 giờ", en: "2-2.5 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      fit_reason: {
        vi: "Xe khách Vũng Tàu - TP.HCM qua cao tốc, hướng đi phổ biến và giá rẻ nhất cho chuyến đi ngắn ngày",
        en: "Vung Tau - HCMC coach via expressway, most popular and cheapest option for a short trip",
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
