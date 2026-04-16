import type { DestinationContext } from "../types";

export const binhDinhQuyNhonContext: DestinationContext = {
  destination_id: "binh-dinh-quy-nhon",
  pois: [
    {
      id: "ky-co-beach",
      name: { vi: "Bãi Biển Kỳ Co", en: "Ky Co Beach" },
      area: { vi: "Nhơn Lý, Thành phố Quy Nhơn, Bình Định", en: "Nhon Ly, Quy Nhon City, Binh Dinh" },
      category: "beach",
      fit_reason: {
        vi: "Thiên đường biển hoang sơ với nước trong xanh như ngọc lục bảo, núi đá và hang động ven biển độc đáo",
        en: "Pristine beach paradise with emerald-clear water, unique coastal rock formations and sea caves",
      },
      rough_time_signal: { vi: "3-4 giờ", en: "3-4 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
    {
      id: "thap-doi-cham-towers",
      name: { vi: "Tháp Đôi Quy Nhơn", en: "Thap Doi Twin Cham Towers" },
      area: { vi: "Phường Đống Đa, Quy Nhơn, Bình Định", en: "Dong Da Ward, Quy Nhon, Binh Dinh" },
      category: "temple",
      fit_reason: {
        vi: "Đôi tháp Chăm Pa thế kỷ 12 ngay trong thành phố Quy Nhơn, kiến trúc đỉnh cao văn hoá Chăm",
        en: "12th-century twin Cham Pa towers right in Quy Nhon city, pinnacle of Cham architectural culture",
      },
      rough_time_signal: { vi: "45-60 phút", en: "45-60 minutes" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: false,
    },
    {
      id: "quy-nhon-beach",
      name: { vi: "Bãi Biển Quy Nhơn", en: "Quy Nhon City Beach" },
      area: { vi: "Phường Lê Hồng Phong, Quy Nhơn, Bình Định", en: "Le Hong Phong Ward, Quy Nhon, Binh Dinh" },
      category: "beach",
      fit_reason: {
        vi: "Bãi biển thành phố dài sạch đẹp với ít du khách quốc tế, bình dị và thư thái, phù hợp nghỉ ngơi và dạo biển",
        en: "Long clean city beach with few international tourists, peaceful and relaxed, ideal for strolling and unwinding",
      },
      rough_time_signal: { vi: "1-2 giờ", en: "1-2 hours" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["morning", "afternoon", "evening"],
      weather_sensitive: true,
    },
    {
      id: "banh-it-cham-tower",
      name: { vi: "Tháp Bánh Ít", en: "Banh It Cham Tower" },
      area: { vi: "Huyện Tuy Phước, Bình Định", en: "Tuy Phuoc District, Binh Dinh" },
      category: "temple",
      fit_reason: {
        vi: "Cụm 4 tháp Chăm Pa thế kỷ 11-12 trên đỉnh đồi nhìn ra đồng bằng, cảnh quan thiên nhiên và lịch sử kết hợp đẹp",
        en: "Cluster of four 11th-12th century Cham towers atop a hill overlooking the plain, beautiful combination of nature and history",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
    {
      id: "eo-gio-cape",
      name: { vi: "Mũi Eo Gió", en: "Eo Gio Cape" },
      area: { vi: "Nhơn Lý, Quy Nhơn, Bình Định", en: "Nhon Ly, Quy Nhon, Binh Dinh" },
      category: "viewpoint",
      fit_reason: {
        vi: "Mỏm đá nhô ra biển với gió lộng và sóng mạnh, cảnh biển hoang sơ đẹp nhất và phù hợp chụp ảnh",
        en: "Rocky promontory jutting into the sea with strong winds and waves, the most stunning raw seascape ideal for photography",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "miễn phí", en: "free" },
      best_for: ["morning", "afternoon"],
      weather_sensitive: true,
    },
  ],
  restaurants: [
    {
      id: "banh-xeo-tom-nhay-quy-nhon",
      name: { vi: "Bánh Xèo Tôm Nhảy Bình Định", en: "Binh Dinh Jumping Shrimp Sizzling Cake" },
      area: { vi: "Thành phố Quy Nhơn, Bình Định", en: "Quy Nhon City, Binh Dinh" },
      cuisine: { vi: "Bánh xèo tôm nhảy đặc sản Bình Định", en: "Binh Dinh jumping shrimp sizzling cake specialty" },
      fit_reason: {
        vi: "Bánh xèo tôm nhảy - đặc sản riêng của Bình Định, tôm tươi sống để nguyên con nhảy vào chảo dầu nóng",
        en: "Jumping shrimp sizzling cake - Binh Dinh's own specialty, fresh live shrimp placed whole into hot oil sizzling pan",
      },
      rough_time_signal: { vi: "45-60 phút", en: "45-60 minutes" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      best_for: ["afternoon", "evening"],
    },
    {
      id: "hai-san-ky-co-quy-nhon",
      name: { vi: "Hải Sản Kỳ Co Quy Nhơn", en: "Ky Co Seafood Quy Nhon" },
      area: { vi: "Nhơn Lý, Quy Nhơn, Bình Định", en: "Nhon Ly, Quy Nhon, Binh Dinh" },
      cuisine: { vi: "Hải sản tươi ven biển Kỳ Co", en: "Fresh seafood by Ky Co beach" },
      fit_reason: {
        vi: "Nhà hàng hải sản gần bãi Kỳ Co với hải sản cực tươi đánh bắt ngay ngày, tôm hùm và ốc giá hợp lý",
        en: "Seafood restaurant near Ky Co beach with extremely fresh same-day catches, affordable lobster and shellfish",
      },
      rough_time_signal: { vi: "1-1.5 giờ", en: "1-1.5 hours" },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
      best_for: ["afternoon", "evening"],
    },
    {
      id: "bun-sua-quy-nhon",
      name: { vi: "Bún Sứa Quy Nhơn", en: "Quy Nhon Jellyfish Noodle Soup" },
      area: { vi: "Thành phố Quy Nhơn, Bình Định", en: "Quy Nhon City, Binh Dinh" },
      cuisine: { vi: "Bún sứa đặc sản Quy Nhơn", en: "Quy Nhon specialty jellyfish noodle soup" },
      fit_reason: {
        vi: "Bún sứa là đặc sản độc đáo Quy Nhơn với sứa biển giòn dai trong nước lèo trong mát, ít nơi có trên cả nước",
        en: "Jellyfish noodle soup is Quy Nhon's unique specialty with crunchy sea jellyfish in clear light broth, rare elsewhere",
      },
      rough_time_signal: { vi: "30-45 phút", en: "30-45 minutes" },
      rough_cost_signal: { vi: "thấp", en: "low" },
      best_for: ["morning"],
    },
  ],
  hotels: [
    {
      id: "anantara-quy-nhon-villas",
      name: { vi: "Anantara Quy Nhơn Villas", en: "Anantara Quy Nhon Villas" },
      area: { vi: "Nhơn Lý, Quy Nhơn, Bình Định", en: "Nhon Ly, Quy Nhon, Binh Dinh" },
      budget_tier: "comfort",
      fit_reason: {
        vi: "Resort villa biệt lập trên vách đá nhìn ra biển xanh, bể bơi riêng và dịch vụ cao cấp, thiên đường ẩn dật",
        en: "Secluded cliff-top villa resort overlooking the blue sea, private pools and premium service, a hidden paradise",
      },
      rough_cost_signal: { vi: "cao", en: "high" },
    },
    {
      id: "seagull-hotel-quy-nhon",
      name: { vi: "Seagull Hotel Quy Nhơn", en: "Seagull Hotel Quy Nhon" },
      area: { vi: "Thành phố Quy Nhơn, Bình Định", en: "Quy Nhon City, Binh Dinh" },
      budget_tier: "standard",
      fit_reason: {
        vi: "Khách sạn 4 sao ven biển Quy Nhơn với view biển đẹp, nhà hàng hải sản và bể bơi ngoài trời",
        en: "4-star hotel on Quy Nhon beach with sea views, seafood restaurant and outdoor pool",
      },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
    },
    {
      id: "hana-home-hostel-quy-nhon",
      name: { vi: "Hana Home Hostel Quy Nhơn", en: "Hana Home Hostel Quy Nhon" },
      area: { vi: "Thành phố Quy Nhơn, Bình Định", en: "Quy Nhon City, Binh Dinh" },
      budget_tier: "economy",
      fit_reason: {
        vi: "Hostel trung tâm Quy Nhơn thân thiện với tour Kỳ Co hàng ngày, phù hợp khách ba lô và phượt thủ",
        en: "Friendly central Quy Nhon hostel with daily Ky Co tours, ideal for backpackers and adventurous travellers",
      },
      rough_cost_signal: { vi: "thấp", en: "low" },
    },
  ],
  transport_routes: [
    {
      from: "binh-dinh-quy-nhon",
      to: "da-nang-da-nang",
      mode: "train",
      duration: { vi: "3-4 giờ", en: "3-4 hours" },
      rough_cost_signal: { vi: "thấp đến trung bình", en: "low to medium" },
      fit_reason: {
        vi: "Tàu Thống Nhất từ Diêu Trì (Quy Nhơn) lên Đà Nẵng ven biển, hành trình ven biển đẹp qua nhiều tỉnh miền Trung",
        en: "Reunification Express from Dieu Tri (Quy Nhon) to Da Nang along the coast, scenic coastal journey through Central Vietnam",
      },
    },
    {
      from: "binh-dinh-quy-nhon",
      to: "ho-chi-minh-thanh-pho-ho-chi-minh",
      mode: "flight",
      duration: { vi: "1.5 giờ", en: "1.5 hours" },
      rough_cost_signal: { vi: "trung bình", en: "medium" },
      fit_reason: {
        vi: "Bay từ sân bay Phù Cát (Quy Nhơn) về TP.HCM, tiết kiệm thời gian cho chuyến đi từ Nam ra Bình Định",
        en: "Fly from Phu Cat airport (Quy Nhon) to Ho Chi Minh City, time-saving for trips from the south to Binh Dinh",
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
