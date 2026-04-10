import type { DestinationContext } from "./types";

type ContextLoader = () => Promise<DestinationContext>;

const contextLoaders: Record<string, ContextLoader> = {
  "hanoi-ha-noi": () =>
    import("./destinations/hanoi-ha-noi").then((m) => m.hanoiHaNoiContext),
  "ho-chi-minh-thanh-pho-ho-chi-minh": () =>
    import("./destinations/ho-chi-minh-thanh-pho-ho-chi-minh").then(
      (m) => m.hoChiMinhThanhPhoHoChiMinhContext,
    ),
  "da-nang-da-nang": () =>
    import("./destinations/da-nang-da-nang").then((m) => m.daNangDaNangContext),
  "hai-phong-hai-phong": () =>
    import("./destinations/hai-phong-hai-phong").then(
      (m) => m.haiPhongHaiPhongContext,
    ),
  "can-tho-can-tho": () =>
    import("./destinations/can-tho-can-tho").then((m) => m.canThoCanThoContext),
  "khanh-hoa-nha-trang": () =>
    import("./destinations/khanh-hoa-nha-trang").then(
      (m) => m.khanhHoaNhaTrangContext,
    ),
  "lam-dong-da-lat": () =>
    import("./destinations/lam-dong-da-lat").then((m) => m.lamDongDaLatContext),
  "quang-ninh-ha-long": () =>
    import("./destinations/quang-ninh-ha-long").then(
      (m) => m.quangNinhHaLongContext,
    ),
  "thua-thien-hue-hue": () =>
    import("./destinations/thua-thien-hue-hue").then(
      (m) => m.thuaThienHueHueContext,
    ),
  "quang-nam-hoi-an": () =>
    import("./destinations/quang-nam-hoi-an").then(
      (m) => m.quangNamHoiAnContext,
    ),
  "quang-binh-dong-hoi": () =>
    import("./destinations/quang-binh-dong-hoi").then(
      (m) => m.quangBinhDongHoiContext,
    ),
  "lao-cai-sa-pa": () =>
    import("./destinations/lao-cai-sa-pa").then((m) => m.laoCaiSaPaContext),
  "ninh-binh-ninh-binh": () =>
    import("./destinations/ninh-binh-ninh-binh").then(
      (m) => m.ninhBinhNinhBinhContext,
    ),
  "quang-ngai-ly-son": () =>
    import("./destinations/quang-ngai-ly-son").then(
      (m) => m.quangNgaiLySonContext,
    ),
  "kien-giang-phu-quoc": () =>
    import("./destinations/kien-giang-phu-quoc").then(
      (m) => m.kienGiangPhuQuocContext,
    ),
  "binh-dinh-quy-nhon": () =>
    import("./destinations/binh-dinh-quy-nhon").then(
      (m) => m.binhDinhQuyNhonContext,
    ),
  "an-giang-chau-doc": () =>
    import("./destinations/an-giang-chau-doc").then(
      (m) => m.anGiangChauDocContext,
    ),
  "ba-ria-vung-tau-vung-tau": () =>
    import("./destinations/ba-ria-vung-tau-vung-tau").then(
      (m) => m.baRiaVungTauVungTauContext,
    ),
  "dong-thap-cao-lanh": () =>
    import("./destinations/dong-thap-cao-lanh").then(
      (m) => m.dongThapCaoLanhContext,
    ),
  "ha-giang-ha-giang": () =>
    import("./destinations/ha-giang-ha-giang").then(
      (m) => m.haGiangHaGiangContext,
    ),
};

export async function getDestinationContext(
  destinationId: string,
): Promise<DestinationContext | null> {
  const loader = contextLoaders[destinationId];
  if (!loader) {
    return null;
  }
  return loader();
}
