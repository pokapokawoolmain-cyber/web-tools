// ============================================================
// デモのあとにスマホが切り替わる3画面（Mochico 本体の画面構成・文言を、デモと同じグッズで再現）
//   filter: 「未取得」で絞り込んだグッズ一覧
//   share : グッズリストの共有シート（本体の文言どおり）
//   events: マイイベント（取得数はデモでタップした状態と同じ）
//   どれも説明用の絵（操作できない・読み上げない）。内容は見出しと本文で説明している
// ============================================================
import { Check, Copy, Link2, Link2Off, Mic, Plus, Share2, X } from "lucide-react";
import { Mascot } from "../../Mascot";
import { GoodsArt, type GoodsArtKind } from "./GoodsArt";
import s from "./story.module.css";

export type ScreenKind = "filter" | "share" | "events";
export interface ViewGoods {
  id: string;
  name: string;
  price: number;
  art: GoodsArtKind;
  tone: string;
}

const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;

function AppBar() {
  return (
    <div className={s.appBar}>
      <span className={s.appIcon}>
        <Mascot size={18} float={false} />
      </span>
      Mochico
    </div>
  );
}

function FilterView({ goods, owned, idp }: { goods: ViewGoods[]; owned: Set<string>; idp: string }) {
  const count = goods.filter((g) => owned.has(g.id)).length;
  const rest = goods.filter((g) => !owned.has(g.id));
  return (
    <div className={s.view}>
      <AppBar />
      <div className={s.appBody}>
        <p className={s.evTitle}>
          Mochico Live 2026 <small>デモ</small>
        </p>
        <div className={s.progress}>
          <div className={s.progressRow}>
            <span className={s.progressNum}>
              {count} <span>/ {goods.length} 取得</span>
            </span>
            <span className={s.progressPct}>{Math.round((count / goods.length) * 100)}%</span>
          </div>
          <div className={s.bar}>
            <div className={s.barFill} style={{ transform: `scaleX(${count / goods.length})` }} />
          </div>
        </div>
        <div className={s.chips}>
          <span>すべて {goods.length}</span>
          <span data-on="true">未取得 {goods.length - count}</span>
          <span>取得済み {count}</span>
        </div>
        {rest.length === 0 ? (
          <p className={s.viewEmpty}>
            <Check size={16} strokeWidth={3} />
            ぜんぶ取得済み！
          </p>
        ) : (
          <div className={s.grid} data-lgrid="">
            {rest.map((g) => (
              <span key={g.id} className={s.card}>
                <span className={`${s.thumb} ${s[`tone-${g.tone}`]}`}>
                  <span className={s.thumbArt}>
                    <GoodsArt kind={g.art} id={`${idp}-${g.id}`} />
                  </span>
                  <span className={s.badge}>
                    <i />
                    未取得
                  </span>
                </span>
                <span className={s.meta}>
                  <span className={s.name}>{g.name}</span>
                  <span className={s.price}>{yen(g.price)}</span>
                </span>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ShareView() {
  return (
    <div className={s.sheetWrap}>
      <span className={s.sheetDim} data-dim="" />
      <div className={s.sheet} data-sheet="">
        <div className={s.sheetHead}>
          グッズリストを共有
          <X size={14} strokeWidth={2.6} />
        </div>
        <p className={s.sheetText}>
          リンクを知っている人はこのイベントとグッズを見られ、自分の管理に追加できます。<b>あなたの取得状況は共有されません。</b>
        </p>
        <p className={s.sheetStatus}>
          <span>
            <Link2 size={10} strokeWidth={3} />
            共有中
          </span>
          期限なし
        </p>
        <span className={s.sheetUrl}>https://www.toolboxjp.com/mochico/s/••••••</span>
        <span className={s.sheetBtns}>
          <span data-primary="true">
            <Copy size={11} strokeWidth={2.6} />
            コピー
          </span>
          <span>
            <Share2 size={11} strokeWidth={2.6} />
            送る
          </span>
        </span>
        <span className={s.sheetStop}>
          <Link2Off size={11} strokeWidth={2.6} />
          共有を停止（リンクを失効）
        </span>
      </div>
    </div>
  );
}

function EventsView({ goods, owned, idp }: { goods: ViewGoods[]; owned: Set<string>; idp: string }) {
  const count = goods.filter((g) => owned.has(g.id)).length;
  const pct = Math.round((count / goods.length) * 100);
  return (
    <div className={s.view}>
      <AppBar />
      <div className={s.appBody}>
        <p className={s.viewH}>マイイベント</p>
        <div className={s.evCard}>
          <span className={`${s.evThumb} ${s["tone-lav"]}`}>
            <GoodsArt kind="light" id={`${idp}-ev`} />
          </span>
          <span className={s.evInfo}>
            <span className={s.evName}>Mochico Live 2026</span>
            <span className={s.evDate}>2026/12/12(土) 〜 12/13(日)</span>
            <span className={s.evRow}>
              <b>
                {count} / {goods.length}
              </b>{" "}
              取得<span>{pct}%</span>
            </span>
            <span className={s.evBar}>
              <span style={{ transform: `scaleX(${count / goods.length})` }} />
            </span>
          </span>
        </div>
        <div className={s.evCard}>
          <span className={`${s.evThumb} ${s["tone-pink"]}`}>
            <Mic size={20} strokeWidth={2.2} />
          </span>
          <span className={s.evInfo}>
            <span className={s.evName}>Mochico Fan Meeting</span>
            <span className={s.evDate}>2027/2/14(日)</span>
            <span className={s.evRow}>
              <b>0 / 0</b> 取得<span>0%</span>
            </span>
            <span className={s.evBar}>
              <span style={{ transform: "scaleX(0)" }} />
            </span>
          </span>
        </div>
      </div>
      <span className={s.fab}>
        <Plus size={18} strokeWidth={3} />
      </span>
    </div>
  );
}

export function ScreenView({ kind, goods, owned, idp }: { kind: ScreenKind; goods: ViewGoods[]; owned: Set<string>; idp: string }) {
  if (kind === "filter") return <FilterView goods={goods} owned={owned} idp={idp} />;
  if (kind === "share") return <ShareView />;
  return <EventsView goods={goods} owned={owned} idp={idp} />;
}
