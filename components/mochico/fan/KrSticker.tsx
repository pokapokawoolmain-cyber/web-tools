// 韓国版のステッカー1枚。形は KrStickerDefs（GoodsStickers.tsx）がページに1回だけ出力する
import type { ArtKey } from "./GoodsStickers";

export function KrSticker({ art }: { art: ArtKey }) {
  return (
    <svg className="a" viewBox="0 0 100 100" aria-hidden="true">
      <use href={`#kr-${art}`} />
    </svg>
  );
}
export function KrMascot() {
  return (
    <svg className="m" viewBox="0 0 18 17" aria-hidden="true">
      <use href="#kr-mascot" />
    </svg>
  );
}
