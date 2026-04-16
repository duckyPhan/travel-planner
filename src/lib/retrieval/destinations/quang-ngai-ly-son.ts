import type { DestinationContext } from "../types";

export const quangNgaiLySonContext: DestinationContext = {
  destination_id: "quang-ngai-ly-son",
  pois: [
    {
      id: "chua-hang-ly-son",
      name: { vi: "Chùa Hang Đảo Lý Sơn", en: "Chua Hang Cave Pagoda, Ly Son Island" },
      area: { vi: "Đảo Lý Sơn, Quảng Ngãi", en: "Ly Son Island, Quang Ngai" },
      category: "temple",
      fit_reason: {
        vi: "Chùa xây trong hang đá núi lửa ven biển độc đáo nhất Việt Nam, cảnh biển đảo tuyệt đẹp từ miệng hang",
        en: "Pagoda uniquely built inside a coastal volcanic cave, spectacular island sea views from the cave entrance",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
    {
      id: "thoi-loi-volcano",
      name: { vi: "Núi Thới Lới (Miệng Núi Lửa)", en: "Thoi Loi Volcano Crater" },
      area: { vi: "Đảo Lý Sơn, Quảng Ngãi", en: "Ly Son Island, Quang Ngai" },
      category: "viewpoint",
      fit_reason: {
        vi: "Miệng núi lửa cổ đại với hồ nước trong xanh và view toàn đảo Lý Sơn hùng vĩ, đi bộ leo núi thú vị",
        en: "Ancient volcanic crater with a clear lake and panoramic views of Ly Son island, enjoyable hiking trail",
      },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
      weather_sensitive: true,
    },
    {
      id: "garlic-fields-ly-son",
      name: { vi: "Đồng Tỏi Lý Sơn", en: "Ly Son Garlic Fields" },
      area: { vi: "Đảo Lý Sơn, Quảng Ngãi", en: "Ly Son Island, Quang Ngai" },
      category: "nature",
      fit_reason: {
        vi: "Đồng tỏi trên nền cát đen núi lửa độc nhất vô nhị, tỏi Lý Sơn nổi tiếng cả nước vì vị cay thơm đặc biệt",
        en: "Garlic fields on unique black volcanic sand, Ly Son garlic is nationally famous for its distinctive spicy fragrance",
      },
      rough_time_signal: { vi: "1-2 giờ", en: "1-2 hours" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["morning"],
      weather_sensitive: true,
    },
    {
      id: "hang-chu-cho-beach",
      name: { vi: "Bãi Biển Hang Câu", en: "Hang Cau Beach" },
      area: { vi: "Đảo Lý Sơn, Quảng Ngãi", en: "Ly Son Island, Quang Ngai" },
      category: "beach",
      fit_reason: {
        vi: "Bãi biển hoang sơ nhất đảo Lý Sơn với vách đá núi lửa ăn xuống biển, nước biển trong xanh thích hợp lặn ngắm san hô",
        en: "Most pristine beach on Ly Son island with volcanic cliffs descending to the sea, clear water ideal for snorkeling",
      },
      rough_time_signal: { vi: "2-3 giờ", en: "2-3 hours" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
    {
      id: "am-linh-tu-temple",
      name: { vi: "Âm Linh Tự Lý Sơn", en: "Am Linh Tu Temple, Ly Son" },
      area: { vi: "Đảo Lý Sơn, Quảng Ngãi", en: "Ly Son Island, Quang Ngai" },
      category: "temple",
      fit_reason: {
        vi: "Đền thờ linh thiêng tưởng nhớ các hùng binh Hoàng Sa bảo vệ chủ quyền biển đảo Việt Nam",
        en: "Sacred temple commemorating the brave Hoang Sa soldiers who defended Vietnam's maritime sovereignty",
      },
      rough_time_signal: { vi: "30-45 phút", en: "30-45 minutes" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: false,
    },
  ],
  restaurants: [
    {
      id: "hai-san-dao-ly-son",
      name: { vi: "Hải Sản Đảo Lý Sơn Chị Ba", en: "Chi Ba Ly Son Island Seafood" },
      area: { vi: "Đảo Lý Sơn, Quảng Ngãi", en: "Ly Son Island, Quang Ngai" },
      cuisine: { vi: "Hải sản tươi đảo Lý Sơn", en: "Fresh Ly Son island seafood" },
      fit_reason: {
        vi: "Nhà hàng hải sản tươi ngay trên đảo, cua huỳnh đế và bào ngư Lý Sơn nổi tiếng cả nước",
        en: "Fresh seafood restaurant right on the island, Ly Son king crab and abalone are nationally renowned",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "trung bình đến cao", en: "medium to high" },
      best_for: ["afternoon", "evening"],
    },
    {
      id: "bun-san-ho-ly-son",
      name: { vi: "Bún San Hô Lý Sơn", en: "Ly Son Coral Noodle Soup" },
      area: { vi: "Đảo Lý Sơn, Quảng Ngãi", en: "Ly Son Island, Quang Ngai" },
      cuisine: { vi: "Bún san hô và đặc sản đảo Lý Sơn", en: "Coral noodle soup and Ly Son island specialties" },
      fit_reason: {
        vi: "Bún san hô - đặc sản độc đáo của Lý Sơn với nước dùng hải sản đậm đà và mì dẹt đặc trưng",
        en: "Coral noodle soup - Ly Son's unique specialty with rich seafood broth and distinctive flat noodles",
      },
      rough_time_signal: { vi: "30-45 phút", en: "30-45 minutes" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
    },
    {
      id: "quan-toi-ly-son",
      name: { vi: "Quán Ẩm Thực Tỏi Lý Sơn", en: "Ly Son Garlic Cuisine Restaurant" },
      area: { vi: "Đảo Lý Sơn, Quảng Ngãi", en: "Ly Son Island, Quang Ngai" },
      cuisine: { vi: "Ẩm thực tỏi đặc sản Lý Sơn", en: "Ly Son garlic specialty cuisine" },
      fit_reason: {
        vi: "Nhà hàng chuyên các món có tỏi Lý Sơn như mực tỏi, ốc tỏi, cơm chiên tỏi - trải nghiệm ẩm thực đặc trưng đảo",
        en: "Restaurant specializing in Ly Son garlic dishes like garlic squid, garlic snails, garlic fried rice - island's distinctive culinary experience",
      },
      rough_time_signal: { vi: "45-60 phút", en: "45-60 minutes" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["afternoon", "evening"],
    },
  ],
  hotels: [
    {
      id: "ly-son-pearl-island-hotel",
      name: { vi: "Ly Son Pearl Island Hotel", en: "Ly Son Pearl Island Hotel" },
      area: { vi: "Đảo Lý Sơn, Quảng Ngãi", en: "Ly Son Island, Quang Ngai" },
      budget_tier: "standard",
      fit_reason: {
        vi: "Khách sạn tốt nhất đảo Lý Sơn view biển, phòng rộng rãi sạch sẽ, nhà hàng hải sản tươi",
        en: "Best hotel on Ly Son island with sea views, spacious clean rooms, fresh seafood restaurant",
      },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
    },
    {
      id: "ly-son-homestay",
      name: { vi: "Nhà Dân Đảo Lý Sơn (Homestay)", en: "Ly Son Island Homestay" },
      area: { vi: "Đảo Lý Sơn, Quảng Ngãi", en: "Ly Son Island, Quang Ngai" },
      budget_tier: "economy",
      fit_reason: {
        vi: "Homestay nhà dân ngư dân địa phương, trải nghiệm cuộc sống đảo đích thực, giá rẻ và bữa sáng tươi ngon",
        en: "Homestay with local fishing families, authentic island life experience, affordable with fresh breakfast",
      },
      rough_cost_signal: { vi: "thấp", en: "low" },
    },
  ],
  transport_routes: [
    {
      from: "quang-ngai-ly-son",
      to: "quang-ngai-city",
      mode: "ferry",
      duration: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      fit_reason: {
        vi: "Phà Sa Kỳ - Lý Sơn từ cảng Sa Kỳ Quảng Ngãi, cách duy nhất ra đảo, chạy mỗi ngày",
        en: "Sa Ky - Ly Son ferry from Sa Ky port Quang Ngai, the only way to reach the island, runs daily",
      },
    },
    {
      from: "quang-ngai-ly-son",
      to: "da-nang-da-nang",
      mode: "bus",
      duration: { vi: "4-5 giờ (đất liền)", en: "4-5 hours (mainland)" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      fit_reason: {
        vi: "Xe khách từ Quảng Ngãi đi Đà Nẵng sau khi phà từ đảo, kết hợp Lý Sơn với hành trình miền Trung",
        en: "Coach from Quang Ngai to Da Nang after island ferry, combine Ly Son with a Central Vietnam itinerary",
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
