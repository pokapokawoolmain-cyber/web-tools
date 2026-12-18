// 会場の地図（OpenStreetMap の公式埋め込み）
//   * 会場の公式マップ・座席図は各会場の規約で転載・フレーム表示が禁止されていることが多いため使わない
//   * OpenStreetMap は ODbL。埋め込みと「© OpenStreetMap contributors」の表示で利用できる
//   * 読み込みは遅延（loading="lazy"）。Cookie を使う広告・追跡は含まれない
import s from "./oshi.module.css";

/** marker=false: 会場の正確な位置が地図データで確かめられないとき（範囲だけ見せる） */
export function VenueMap({ name, lat, lon, zoom = 0.006, caption, marker = true }: { name: string; lat: number; lon: number; zoom?: number; caption?: string; marker?: boolean }) {
  const bbox = [lon - zoom * 1.6, lat - zoom, lon + zoom * 1.6, lat + zoom].map((n) => n.toFixed(5)).join(",");
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik${marker ? `&marker=${lat.toFixed(5)},${lon.toFixed(5)}` : ""}`;
  const big = `https://www.openstreetmap.org/?mlat=${lat.toFixed(5)}&mlon=${lon.toFixed(5)}#map=17/${lat.toFixed(5)}/${lon.toFixed(5)}`;
  const gmap = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`;
  return (
    <figure className={s.mapFigure}>
      <div className={s.mapFrame}>
        <iframe title={`${name}の周辺地図`} src={src} loading="lazy" referrerPolicy="no-referrer" />
      </div>
      <figcaption>
        {caption && <span>{caption} </span>}
        <a href={big} target="_blank" rel="noopener noreferrer">
          大きな地図で見る
        </a>
        ・
        <a href={gmap} target="_blank" rel="noopener noreferrer">
          Google マップで開く
        </a>
        <span className={s.mapCredit}>
          地図 ©{" "}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
            OpenStreetMap contributors
          </a>
        </span>
      </figcaption>
    </figure>
  );
}
