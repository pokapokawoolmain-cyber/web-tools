// ホテル記事の見せ場（サーバー側）：夜の湾岸の景色・3つの答え・最終電車・エリアの比べ・当日の流れ。絵はすべて編集部作成
import type { ReactNode } from "react";
import s from "../_components/hotels/hotels.module.css";

const STARS = Array.from({ length: 30 }, (_, i) => [(i * 181) % 800, 8 + ((i * 59) % 84), 0.7 + ((i * 3) % 4) * 0.3]);
/** 左 … 船橋の街、右 … 幕張のビル（x・幅・高さ） */
const BLOCKS = [
  [0, 46, 52], [42, 38, 76], [78, 44, 58], [392, 30, 46], [424, 40, 60], [520, 40, 88], [556, 34, 120], [596, 46, 78], [638, 26, 148], [668, 48, 96], [712, 38, 122], [746, 54, 70],
];

/** 冒頭：ららアリーナの光と、京葉線の向こうの幕張（位置関係は実際と違うイメージ） */
export function Skyline() {
  return (
    <svg className={s.skyline} viewBox="0 0 800 250" preserveAspectRatio="xMidYMax slice" role="img" aria-label="夜の湾岸のイメージイラスト。光るアリーナと、線路を走る電車">
      <defs>
        <linearGradient id="bay-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a6a9c" />
          <stop offset="1" stopColor="#042a4c" />
        </linearGradient>
        <radialGradient id="bay-glow">
          <stop offset="0" stopColor="#8ff0ff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#8ff0ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bay-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#dffbff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#dffbff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {STARS.map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#fff" opacity="0.7" />
      ))}
      <ellipse cx="258" cy="168" rx="170" ry="92" fill="url(#bay-glow)" />
      <g className={s.beams} fill="url(#bay-beam)">
        <path d="M250 142 L176 6 L204 2 Z" />
        <path d="M258 142 L250 0 L274 0 Z" />
        <path d="M266 142 L326 2 L352 10 Z" />
      </g>
      <g fill="#04203d">
        {BLOCKS.map(([x, w, h]) => (
          <rect key={x} x={x} y={184 - h} width={w} height={h} />
        ))}
      </g>
      <g className={s.cityLights}>
        {BLOCKS.flatMap(([x, w, h], b) =>
          Array.from({ length: Math.floor(h / 14) * 3 }, (_, i) => ((i * 5 + b) % 4 === 0 ? null : <rect key={`${b}-${i}`} x={x + 6 + (i % 3) * ((w - 16) / 2)} y={184 - h + 8 + Math.floor(i / 3) * 13} width="4" height="5" style={{ animationDelay: `${((i * 7 + b * 3) % 11) * 0.6}s` }} />)),
        )}
      </g>
      <path d="M160 184 L166 140 Q258 108 350 140 L356 184 Z" fill="#073052" stroke="#9ff3ff" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M176 152 Q258 126 340 152" fill="none" stroke="#dffbff" strokeWidth="2" strokeDasharray="3 6" />
      <path d="M182 184V164h152v20" fill="#ffd98a" opacity="0.85" />
      <path d="M201 184V164M220 184V164M239 184V164M258 184V164M277 184V164M296 184V164M315 184V164" stroke="#073052" strokeWidth="3" />
      <path d="M0 184H800V192H0Z" fill="#0b3a5e" />
      <path d="M40 192V214M140 192V214M240 192V214M340 192V214M440 192V214M540 192V214M640 192V214M740 192V214" stroke="#0b3a5e" strokeWidth="7" />
      <g className={s.train}>
        <rect x="396" y="168" width="210" height="17" rx="5" fill="#f3f8ff" />
        <path d="M396 181h210" stroke="#d0284a" strokeWidth="3.5" />
        <path d="M404 174h194" stroke="#ffe3a0" strokeWidth="6" strokeDasharray="14 5" />
      </g>
      <rect y="206" width="800" height="44" fill="url(#bay-water)" />
      <g className={s.ripples} strokeLinecap="round" strokeWidth="2.5">
        <path stroke="#9ff3ff" d="M216 214h84M230 224h56M222 234h72M244 243h28" />
        <path stroke="#ffd98a" d="M548 214h30M556 224h20M640 215h34M648 226h22M716 218h26" />
        <path stroke="#7fd0f0" d="M40 216h40M52 228h26M420 220h34M430 232h18" />
      </g>
    </svg>
  );
}

const ANSWERS = [
  { to: "h-378691", big: "910", unit: "m", q: "駅の列に並びたくない", name: "ホテル市松", note: "14軒でいちばん会場に近い。電車に乗らずに帰れる（直線距離）", tone: s.toneHall },
  { to: "h-399188", big: "25:00", unit: "まで", q: "お風呂で締める", name: "ホテルシュランザ幕張ベイ", note: "海浜幕張駅から徒歩2分。最上階の大浴場と露天風呂", tone: s.toneBath },
  { to: "h-327955", big: "12:00", unit: "まで", q: "翌朝はゆっくり", name: "ホテル ザ・マンハッタン", note: "昼まで部屋にいられる宿は、14軒のうち2軒。もう1軒はニューオータニ幕張", tone: s.toneMorning },
];

/** 先に結論。迷った人の1つと、したいこと別の3つ */
export function Answers() {
  return (
    <section className={s.answers} aria-label="したいことから選ぶ">
      <p className={s.answersTitle}>迷ったら、海浜幕張駅のまわり</p>
      <p>
        南船橋駅から京葉線で<strong>6〜8分、乗り換えなし</strong>。駅から徒歩7分までに6軒あるので、1軒が満室でも代わりを探せます。したいことが決まっている人は、次の3軒から。
      </p>
      <ul>
        {ANSWERS.map((a) => (
          <li key={a.to}>
            <a href={`#${a.to}`} className={a.tone}>
              <span className={s.q}>{a.q}</span>
              <span className={s.big}>
                {a.big}
                <small>{a.unit}</small>
              </span>
              <span className={s.who}>{a.name}</span>
              <span className={s.why}>{a.note}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** 南船橋駅の最終。JR東日本の時刻表（2027年1月版）で、平日・土曜休日とも同じ時刻 */
export function LastTrains() {
  return (
    <div className={s.trains}>
      <p className={s.trainsTitle}>南船橋駅を出る、最後の電車</p>
      <dl>
        <div>
          <dt>東京・舞浜方面</dt>
          <dd>0:09</dd>
        </div>
        <div>
          <dt>海浜幕張・蘇我方面</dt>
          <dd>0:36</dd>
        </div>
      </dl>
      <ul>
        <li>
          <b>「新習志野行き」は、海浜幕張まで行きません。</b>夜は新習志野止まりの電車が混じります。乗る前に行き先を見ましょう。
        </li>
        <li>
          <b>「快速」は、新習志野と幕張豊砂に停まりません。</b>この2駅の宿に泊まる人は、各駅停車に乗ります。
        </li>
      </ul>
      <p className={s.trainsNote}>JR東日本の時刻表（2027年1月版）。平日も土曜・休日も同じ時刻です。行く日に、もう一度確かめてください。</p>
    </div>
  );
}

function Side({ title, fit, tone, good, weak, not, children }: { title: string; fit: string; tone: string; good: string[]; weak: string; not: string; children: ReactNode }) {
  return (
    <div className={`${s.panel} ${tone}`}>
      <svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        {children}
      </svg>
      <div>
        <h3>{title}</h3>
        <p className={s.fit}>{fit}</p>
        <ul>
          {good.map((p) => (
            <li key={p}>{p}</li>
          ))}
          <li>
            <b className={s.tagWeak}>弱点</b>
            {weak}
          </li>
          <li>
            <b className={s.tagWeak}>向かない人</b>
            {not}
          </li>
        </ul>
      </div>
    </div>
  );
}

export function ThreeAreas() {
  return (
    <div className={`${s.sides} ${s.three}`}>
      <Side
        title="京葉線の下り側"
        fit="海浜幕張など。迷った人、大浴場に入りたい人に"
        tone={s.toneSea}
        good={["8軒。海浜幕張駅のまわりに6軒がまとまっている", "大浴場に25:00以降まで入れる宿が2軒"]}
        weak="終演後は、南船橋駅から電車に乗る。駅に人が集まる時間と重なる"
        not="翌朝、東京駅へ早く出たい人。会場と同じ京葉線を、東京の方へ戻ることになる"
      >
        <circle cx="270" cy="28" r="12" fill="#fff3c4" />
        <path fill="#04203d" d="M14 130V70h34v60zM56 130V44h30v86zM94 130V14h26v116zM128 130V58h40v72zM176 130V36h32v94zM216 130V78h46v52z" />
        <path stroke="#ffd98a" strokeWidth="4" strokeDasharray="4 7" d="M22 82h20M62 56h20M62 70h20M100 28h16M100 42h16M100 56h16M134 70h30M182 50h22M182 64h22M224 90h32" />
        <path fill="#0a6a9c" d="M0 118q20-7 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v12H0z" />
      </Side>
      <Side title="会場から歩ける2軒" fit="駅の列に並びたくない人に" tone={s.toneHall} good={["会場から直線で1km以内。電車に乗らずに帰れる", "終電の時刻を気にしなくていい"]} weak="2軒で98室だけ。公演の日程が出たら、早めに見ておきたい" not="大浴場に入りたい人。2軒とも、大浴場の案内は見つからなかった">
        <path fill="#1b1240" d="M0 130V84h40v46zM52 130V66h36v64zM222 130V74h44v56zM274 130V92h46v38z" />
        <path stroke="#ffd98a" strokeWidth="4" strokeDasharray="4 7" d="M8 96h28M58 80h26M58 94h26M230 88h30M230 102h30" />
        <path d="M100 130 104 92Q155 70 206 92l4 38z" fill="#2b1a5a" stroke="#ff9fd0" strokeWidth="2.5" />
        <path d="M112 128h88" stroke="#ffd35c" strokeWidth="5" strokeDasharray="2 9" strokeLinecap="round" />
      </Side>
      <Side title="船橋駅側" fit="翌朝、総武線や京成線に乗る人に" tone={s.toneStation} good={["4軒。うち1軒は、船橋駅から徒歩1分", "会場の北にある船橋競馬場駅からなら、京成線で乗り換えなし"]} weak="JRで行くと、西船橋駅で乗り換えがある。船橋競馬場駅までは、会場から徒歩16分" not="雨の日や、荷物が多い日に歩きたくない人">
        <path fill="#2a1338" d="M0 130V54h46v76zM54 130V30h40v100zM102 130V68h48v62zM256 130V42h34v88zM296 130V70h24v60z" />
        <path stroke="#ffd98a" strokeWidth="4" strokeDasharray="4 7" d="M8 68h30M8 82h30M62 44h26M62 58h26M62 72h26M110 82h34M262 56h24M262 70h24" />
        <path stroke="#5a2a55" strokeWidth="3" d="M0 118h320" />
        <g className={s.train}>
          <rect x="120" y="88" width="150" height="27" rx="7" fill="#f3f5ff" />
          <path d="M120 106h150" stroke="#ffd400" strokeWidth="4" />
          <path d="M130 97h130" stroke="#24306f" strokeWidth="9" strokeDasharray="17 6" />
        </g>
      </Side>
    </div>
  );
}

const DAY: { when: string; title: string; text: ReactNode }[] = [
  { when: "開演前", title: "宿に寄って、荷物を預ける", text: <>会場のロッカーは館外のサブアリーナ横にあり、現金は使えません。公演によっては、ロッカー自体が使えないこともあります。ホテルフランクスとホテルスプリングス幕張は、14:00から部屋に入れます。</> },
  { when: "終演", title: "行き先を見て、電車に乗る", text: <>南船橋駅の南口まで徒歩6分。海浜幕張に泊まるなら「海浜幕張行き」か、その先まで行く電車です。「新習志野行き」は手前で終わります。</> },
  { when: "夜ごはん", title: "先に食べるか、買っておく", text: <>終演後は店が閉まる時間と重なります。会場のとなりのららぽーとで、開演の前に買っておくと安心です。</> },
  { when: "25:00", title: "大浴場が閉まる", text: <>ホテルシュランザ幕張ベイとクロス・ウェーブ船橋の場合です。アパホテルは26:00まで（最終入場は30分前）入れます。</> },
  { when: "翌日", title: "10:00〜12:00にチェックアウト", text: <>宿によって2時間の差があります。昼の公演に続けて行く日は、荷物を預かってくれる宿だと楽です。</> },
];

export function LiveDay() {
  return (
    <ol className={s.day}>
      {DAY.map((d) => (
        <li key={d.when}>
          <span className={s.when}>{d.when}</span>
          <div>
            <p className={s.dayTitle}>{d.title}</p>
            <p className={s.dayText}>{d.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
