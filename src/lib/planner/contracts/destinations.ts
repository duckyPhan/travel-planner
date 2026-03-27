export type BilingualLabel = {
  vi: string;
  en: string;
};

export type VietnamDestination = {
  id: string;
  country_code: "VN";
  province: BilingualLabel;
  city: BilingualLabel;
  label: BilingualLabel;
};

export const NON_VIETNAM_DESTINATION_MESSAGE =
  "V1 currently supports Vietnam destinations only. Please choose a destination in Vietnam.";

export const VIETNAM_DESTINATIONS: readonly VietnamDestination[] = [
  {
    id: "hanoi-ha-noi",
    country_code: "VN",
    province: { vi: "Hà Nội", en: "Hanoi" },
    city: { vi: "Hà Nội", en: "Hanoi" },
    label: { vi: "Hà Nội, Việt Nam", en: "Hanoi, Vietnam" },
  },
  {
    id: "ho-chi-minh-thanh-pho-ho-chi-minh",
    country_code: "VN",
    province: { vi: "TP. Hồ Chí Minh", en: "Ho Chi Minh City" },
    city: { vi: "TP. Hồ Chí Minh", en: "Ho Chi Minh City" },
    label: {
      vi: "TP. Hồ Chí Minh, Việt Nam",
      en: "Ho Chi Minh City, Vietnam",
    },
  },
  {
    id: "da-nang-da-nang",
    country_code: "VN",
    province: { vi: "Đà Nẵng", en: "Da Nang" },
    city: { vi: "Đà Nẵng", en: "Da Nang" },
    label: { vi: "Đà Nẵng, Việt Nam", en: "Da Nang, Vietnam" },
  },
  {
    id: "hai-phong-hai-phong",
    country_code: "VN",
    province: { vi: "Hải Phòng", en: "Hai Phong" },
    city: { vi: "Hải Phòng", en: "Hai Phong" },
    label: { vi: "Hải Phòng, Việt Nam", en: "Hai Phong, Vietnam" },
  },
  {
    id: "can-tho-can-tho",
    country_code: "VN",
    province: { vi: "Cần Thơ", en: "Can Tho" },
    city: { vi: "Cần Thơ", en: "Can Tho" },
    label: { vi: "Cần Thơ, Việt Nam", en: "Can Tho, Vietnam" },
  },
  {
    id: "khanh-hoa-nha-trang",
    country_code: "VN",
    province: { vi: "Khánh Hòa", en: "Khanh Hoa" },
    city: { vi: "Nha Trang", en: "Nha Trang" },
    label: { vi: "Nha Trang, Khánh Hòa", en: "Nha Trang, Khanh Hoa" },
  },
  {
    id: "lam-dong-da-lat",
    country_code: "VN",
    province: { vi: "Lâm Đồng", en: "Lam Dong" },
    city: { vi: "Đà Lạt", en: "Da Lat" },
    label: { vi: "Đà Lạt, Lâm Đồng", en: "Da Lat, Lam Dong" },
  },
  {
    id: "quang-ninh-ha-long",
    country_code: "VN",
    province: { vi: "Quảng Ninh", en: "Quang Ninh" },
    city: { vi: "Hạ Long", en: "Ha Long" },
    label: { vi: "Hạ Long, Quảng Ninh", en: "Ha Long, Quang Ninh" },
  },
  {
    id: "thua-thien-hue-hue",
    country_code: "VN",
    province: { vi: "Thừa Thiên Huế", en: "Thua Thien Hue" },
    city: { vi: "Huế", en: "Hue" },
    label: { vi: "Huế, Thừa Thiên Huế", en: "Hue, Thua Thien Hue" },
  },
  {
    id: "quang-nam-hoi-an",
    country_code: "VN",
    province: { vi: "Quảng Nam", en: "Quang Nam" },
    city: { vi: "Hội An", en: "Hoi An" },
    label: { vi: "Hội An, Quảng Nam", en: "Hoi An, Quang Nam" },
  },
  {
    id: "quang-binh-dong-hoi",
    country_code: "VN",
    province: { vi: "Quảng Bình", en: "Quang Binh" },
    city: { vi: "Đồng Hới", en: "Dong Hoi" },
    label: { vi: "Đồng Hới, Quảng Bình", en: "Dong Hoi, Quang Binh" },
  },
  {
    id: "lao-cai-sa-pa",
    country_code: "VN",
    province: { vi: "Lào Cai", en: "Lao Cai" },
    city: { vi: "Sa Pa", en: "Sa Pa" },
    label: { vi: "Sa Pa, Lào Cai", en: "Sa Pa, Lao Cai" },
  },
  {
    id: "ninh-binh-ninh-binh",
    country_code: "VN",
    province: { vi: "Ninh Bình", en: "Ninh Binh" },
    city: { vi: "Ninh Bình", en: "Ninh Binh" },
    label: { vi: "Ninh Bình, Việt Nam", en: "Ninh Binh, Vietnam" },
  },
  {
    id: "quang-ngai-ly-son",
    country_code: "VN",
    province: { vi: "Quảng Ngãi", en: "Quang Ngai" },
    city: { vi: "Lý Sơn", en: "Ly Son" },
    label: { vi: "Lý Sơn, Quảng Ngãi", en: "Ly Son, Quang Ngai" },
  },
  {
    id: "kien-giang-phu-quoc",
    country_code: "VN",
    province: { vi: "Kiên Giang", en: "Kien Giang" },
    city: { vi: "Phú Quốc", en: "Phu Quoc" },
    label: { vi: "Phú Quốc, Kiên Giang", en: "Phu Quoc, Kien Giang" },
  },
  {
    id: "binh-dinh-quy-nhon",
    country_code: "VN",
    province: { vi: "Bình Định", en: "Binh Dinh" },
    city: { vi: "Quy Nhơn", en: "Quy Nhon" },
    label: { vi: "Quy Nhơn, Bình Định", en: "Quy Nhon, Binh Dinh" },
  },
  {
    id: "an-giang-chau-doc",
    country_code: "VN",
    province: { vi: "An Giang", en: "An Giang" },
    city: { vi: "Châu Đốc", en: "Chau Doc" },
    label: { vi: "Châu Đốc, An Giang", en: "Chau Doc, An Giang" },
  },
  {
    id: "ba-ria-vung-tau-vung-tau",
    country_code: "VN",
    province: { vi: "Bà Rịa - Vũng Tàu", en: "Ba Ria - Vung Tau" },
    city: { vi: "Vũng Tàu", en: "Vung Tau" },
    label: {
      vi: "Vũng Tàu, Bà Rịa - Vũng Tàu",
      en: "Vung Tau, Ba Ria - Vung Tau",
    },
  },
  {
    id: "dong-thap-cao-lanh",
    country_code: "VN",
    province: { vi: "Đồng Tháp", en: "Dong Thap" },
    city: { vi: "Cao Lãnh", en: "Cao Lanh" },
    label: { vi: "Cao Lãnh, Đồng Tháp", en: "Cao Lanh, Dong Thap" },
  },
  {
    id: "ha-giang-ha-giang",
    country_code: "VN",
    province: { vi: "Hà Giang", en: "Ha Giang" },
    city: { vi: "Hà Giang", en: "Ha Giang" },
    label: { vi: "Hà Giang, Việt Nam", en: "Ha Giang, Vietnam" },
  },
];

const DESTINATION_ID_SET = new Set(VIETNAM_DESTINATIONS.map((item) => item.id));

export function isVietnamDestinationId(destinationId: string): boolean {
  return DESTINATION_ID_SET.has(destinationId);
}

export function getVietnamDestinationById(
  destinationId: string,
): VietnamDestination | undefined {
  return VIETNAM_DESTINATIONS.find((item) => item.id === destinationId);
}
