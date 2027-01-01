// ホテル記事の見せ場（サーバー側）：夜の港の景色・3つの答え・泊まる側の比べ・当日の流れ。絵はすべて編集部作成
import type { ReactNode } from "react";
import s from "../_components/hotels/hotels.module.css";

const STARS = Array.from({ length: 34 }, (_, i) => [(i * 173) % 800, 8 + ((i * 67) % 92), 0.7 + ((i * 3) % 4) * 0.3]);
const BLOCKS = [
  [0, 54, 58], [50, 40, 84], [86, 50, 66], [132, 34, 104], [164, 48, 74], [330, 46, 82], [372, 38, 112], [408, 52, 70], [520, 44, 92], [562, 56, 62], [690, 44, 76], [732, 70, 54],
];

/** 冒頭：Kアリーナの光と、みなとみらいの夜景（位置関係は実際と違うイメージ） */
export function Skyline() {
  return (
    <svg className={s.skyline} viewBox="0 0 800 250" preserveAspectRatio="xMidYMax slice" role="img" aria-label="夜のみなとみらいのイメージイラスト">
      <defs>
        <linearGradient id="sky-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c3f86" />
          <stop offset="1" stopColor="#0a0f2e" />
        </linearGradient>
        <radialGradient id="sky-hall">
          <stop offset="0" stopColor="#ff5fa8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff5fa8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sky-beam" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ffd0e6" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffd0e6" stopOpacity="0" />
        </linearGradient>
      </defs>
      {STARS.map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#fff" opacity="0.7" />
      ))}
      <ellipse cx="258" cy="176" rx="150" ry="90" fill="url(#sky-hall)" />
      <g className={s.beams} fill="url(#sky-beam)">
        <path d="M250 150 L180 10 L206 6 Z" />
        <path d="M258 150 L250 0 L274 0 Z" />
        <path d="M266 150 L322 6 L348 14 Z" />
      </g>
      <g fill="#0c1238">
        {BLOCKS.map(([x, w, h]) => (
          <rect key={x} x={x} y={190 - h} width={w} height={h} />
        ))}
        <path d="M466 190 L470 40 L506 40 L510 190 Z" />
        <path d="M200 190 V156 Q258 122 316 156 V190 Z" stroke="#ff8fc4" strokeWidth="2.5" />
      </g>
      <g className={s.cityLights}>
        {BLOCKS.flatMap(([x, w, h], b) =>
          Array.from({ length: Math.floor(h / 15) * 3 }, (_, i) => ((i * 5 + b) % 4 === 0 ? null : <rect key={`${b}-${i}`} x={x + 7 + (i % 3) * ((w - 18) / 2)} y={190 - h + 9 + Math.floor(i / 3) * 14} width="4" height="5" style={{ animationDelay: `${((i * 7 + b * 3) % 11) * 0.6}s` }} />)),
        )}
        {Array.from({ length: 18 }, (_, i) => (
          <rect key={i} x={478 + (i % 3) * 9} y={52 + Math.floor(i / 3) * 21} width="5" height="6" style={{ animationDelay: `${(i % 7) * 0.7}s` }} />
        ))}
      </g>
      <g transform="translate(640 134)" stroke="#8fd0ff" strokeWidth="2" fill="none">
        <path d="M-24 56 L0 0 L24 56" />
        <g className={s.wheel}>
          <circle r="42" />
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 30})`}>
              <path d="M0 0V-42" strokeWidth="1" />
              <circle cy="-42" r="4.5" stroke="none" fill={i % 2 ? "#ffd35c" : "#ff8fc4"} />
            </g>
          ))}
        </g>
      </g>
      <rect y="190" width="800" height="60" fill="url(#sky-water)" />
      <g className={s.ripples} strokeLinecap="round" strokeWidth="2.5">
        <path stroke="#ff8fc4" d="M226 200h64M238 211h42M230 222h56M246 233h26" />
        <path stroke="#ffd35c" d="M476 201h28M482 212h18M478 223h24" />
        <path stroke="#8fd0ff" d="M610 202h58M622 213h36M614 224h50M630 235h22" />
      </g>
    </svg>
  );
}

const ANSWERS = [
  { to: "h-347976", big: "120", unit: "m", q: "とにかく近く", name: "ヒルトン横浜", note: "会場と同じ街区。直線距離は15軒でいちばん短い", tone: s.toneHall },
  { to: "h-327649", big: "25:00", unit: "まで", q: "お風呂で締める", name: "京急EXホテルみなとみらい横浜", note: "26階に、宿泊者専用の大浴場と露天風呂", tone: s.toneBath },
  { to: "h-349398", big: "12:00", unit: "まで", q: "翌朝はゆっくり", name: "ウェスティンホテル横浜", note: "昼まで部屋にいられる宿は、15軒のうち3軒", tone: s.toneMorning },
];

/** 3つの答え：したいことから、宿へ直接飛ぶ */
export function Answers() {
  return (
    <section className={s.answers} aria-label="したいことから選ぶ">
      <p className={s.answersTitle}>今夜、どう眠りたい？</p>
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

function Side({ title, fit, tone, points, children }: { title: string; fit: string; tone: string; points: string[]; children: ReactNode }) {
  return (
    <div className={`${s.panel} ${tone}`}>
      <svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        {children}
      </svg>
      <div>
        <h3>{title}</h3>
        <p className={s.fit}>{fit}</p>
        <ul>
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function TwoSides() {
  return (
    <div className={s.sides}>
      <Side title="みなとみらい側" fit="駅の混雑と分かれて帰りたい人に" tone={s.toneSea} points={["横浜駅へ向かう人の流れとは、別の道で帰れる", "新高島駅・みなとみらい駅の近くに、8軒", "翌日、そのままみなとみらいを観光できる"]}>
        <circle cx="262" cy="30" r="13" fill="#fff3c4" />
        <path fill="#0c1238" d="M0 130V88h34V66h28v64zM96 130 100 22h30l4 108zM150 130V80h40v50z" />
        <g transform="translate(236 84)" stroke="#8fd0ff" strokeWidth="1.8" fill="none">
          <path d="M-15 40 0 0l15 40" />
          <circle r="27" />
          <path d="M-27 0h54M0-27v54M-19-19l38 38M-19 19l38-38" strokeWidth="1" />
        </g>
        <path stroke="#ffd98a" strokeWidth="4" strokeDasharray="4 7" d="M108 40h14M107 56h16M107 72h16M106 88h18M8 98h18M42 78h14M160 92h22M160 106h22" />
        <path fill="#1c4f96" d="M0 122q20-7 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v8H0z" />
      </Side>
      <Side title="横浜駅側" fit="翌朝の移動を楽にしたい人に" tone={s.toneStation} points={["横浜駅から新横浜駅へ、電車で約11分", "横浜駅から羽田空港へ、電車で約22分", "電車に乗らずに宿まで着ける。駅の近くに、6軒"]}>
        <path fill="#0c1238" d="M0 130V60h44v70zM52 130V34h40v96zM100 130V72h52v58zM250 130V46h38v84zM294 130V74h26v56z" />
        <path stroke="#ffd98a" strokeWidth="4" strokeDasharray="4 7" d="M8 72h28M8 86h28M60 48h24M60 62h24M60 76h24M108 84h36M258 60h22M258 74h22" />
        <path stroke="#3d4a92" strokeWidth="3" d="M0 118h320" />
        <g className={s.train}>
          <rect x="120" y="88" width="150" height="27" rx="7" fill="#f3f5ff" />
          <path d="M120 106h150" stroke="#ff7a59" strokeWidth="4" />
          <path d="M130 97h130" stroke="#24306f" strokeWidth="9" strokeDasharray="17 6" />
        </g>
      </Side>
    </div>
  );
}

const DAY: { when: string; title: string; text: ReactNode }[] = [
  { when: "開演前", title: "宿に寄って、荷物を預ける", text: <>会場は、キャリーケースの持ち込みを控えるよう案内しています。先に宿へ預けておくと身軽です。リッチモンドホテル横浜駅前なら、14:00から部屋に入れます。</> },
  { when: "終演", title: "席で、退場の順番を待つ", text: <>全公演で規制退場です。横浜駅まで30分程度の人も、1時間半かかった人もいます。</> },
  { when: "帰り道", title: "部屋まで歩く", text: <>みなとみらい側と横浜駅側では、会場を出てからの向きが違います。泊まる宿の方向を、行く前に地図で見ておきましょう。</> },
  { when: "25:00", title: "大浴場が閉まる", text: <>京急EXホテルみなとみらい横浜の場合です。翌朝は5:00から9:00まで入れます。</> },
  { when: "翌日", title: "10:00〜12:00にチェックアウト", text: <>宿によって2時間の差があります。帰りの電車が遅い時間なら、12:00までいられる宿が楽です。</> },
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
