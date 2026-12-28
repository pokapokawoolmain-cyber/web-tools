// ============================================================
// 自作の図：日付つきのカードを縦に並べる（買い方・期間の流れ）
//   横軸の時間グラフはスマホで文字が小さくなるので、期間はカードに文字で書く
// ============================================================
export type DateCard = { date: string; title: string; note?: string; fill: string; ink: string; done?: boolean };

export function DateCards({ id, title, desc, cards }: { id: string; title: string; desc: string; cards: DateCard[] }) {
  const H = 62;
  const GAP = 10;
  const height = 12 + cards.length * (H + GAP);
  return (
    <svg viewBox={`0 0 360 ${height}`} role="img" aria-labelledby={`${id}-title ${id}-desc`}>
      <title id={`${id}-title`}>{title}</title>
      <desc id={`${id}-desc`}>{desc}</desc>
      <line x1="22" y1="30" x2="22" y2={height - 30} stroke="#e3dcef" strokeWidth="4" strokeLinecap="round" />
      {cards.map((c, i) => {
        const y = 6 + i * (H + GAP);
        return (
          <g key={c.title} opacity={c.done ? 0.55 : 1}>
            <circle cx="22" cy={y + H / 2} r="9" fill={c.fill} stroke="#fff" strokeWidth="3" />
            <rect x="42" y={y} width="310" height={H} rx="12" fill={c.fill} />
            <text x="56" y={y + 19} fontSize="10.5" fontWeight="800" fill={c.ink} opacity="0.9">
              {c.date}
            </text>
            <text x="56" y={y + 37} fontSize="12.5" fontWeight="900" fill={c.ink}>
              {c.title}
            </text>
            {c.note && (
              <text x="56" y={y + 53} fontSize="10" fill={c.ink} opacity="0.9">
                {c.note}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
