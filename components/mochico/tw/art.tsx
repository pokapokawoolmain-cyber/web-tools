// ============================================================
// 台湾版の紹介ページで使うグッズの絵（すべて自作の図形。公式の商品画像・ロゴは使わない）
//   中身はこのファイルの固定文字列だけ（外から来た値は入らない）
// ============================================================
const O = "#1b0b42", V = "#5b2be0", L = "#a98bff", Y = "#fff021", P = "#ff2d7f", W = "#fff";
/* prettier-ignore */
const s = (d: string, f: string, x = "") => `<path d="${d}" fill="${f}" ${x}/>`;
const TEE='M32 14 12 26l9 19 9-5v46h40V40l9 5 9-19-20-12c-5 9-31 9-36 0Z';
const LONG='M33 12 17 20 6 72l15 5 9-34v44h40V43l9 34 15-5-11-52-16-8c-6 8-28 8-34 0Z';
export const ART = {
jacket:()=>s(LONG,V)+s('M46 18h8v69h-8Z',L)+s('M33 12c4 12 30 12 34 0l5 6c-6 16-38 16-44 0Z',Y)+s('M31 58h12v5H31ZM57 58h12v5H57Z',Y,'stroke="none"'),
hoodie:()=>s(LONG,O)+s('M32 14C30 2 70 2 68 14c-2 14-34 14-36 0Z',V)+s('M38 60h24l5 17H33Z',L)+s('M44 26v14M56 26v14','none',`stroke="${W}"`),
sweat:()=>s(LONG,L)+s('M38 36h24v26H38Z',Y)+s('M43 56l8-12 7 12Z',P),
game:()=>s(LONG,W)+s('M33 12h34l-17 18Z',V)+s('M10 54l13 4M90 54l-13 4','none',`stroke="${P}" stroke-width="7"`)+s('M36 46h28v8H36Z',P),
tee:()=>s(TEE,V)+s('M50 36 63 60H37Z',Y)+s('M44 66h12v5H44Z',P),
tee2:()=>s(TEE,O)+s('M50 38c12-14 24 6 0 24-24-18-12-38 0-24Z',P,`stroke="${W}"`),
tee3:()=>s(TEE,P)+s('M36 40h28v8H36ZM36 53h28v8H36ZM36 66h18v8H36Z',Y),
tee4:()=>s(TEE,W)+s('M37 62c2-18 8-22 14-22 8 0 12 8 12 22Z',L),
stole:()=>s('M22 14c16-10 40-10 56 0l-6 24H28Z',P)+s('M28 30h20v56H28ZM54 34h19v44H54Z',V)+s('M28 72h20v6H28ZM54 64h19v6H54Z',Y)+s('M31 86v8M38 86v8M45 86v8M57 78v8M64 78v8M70 78v8','none'),
glove:()=>s('M34 88V58L22 44c-5-8 5-13 10-6l5 7V18c0-8 10-8 10 0v18-24c0-8 10-8 10 0v24-20c0-8 10-8 10 0v24-12c0-7 9-7 9 0v34c0 14-8 16-8 26Z',O)+s('M34 74h34v14H34Z',P),
belt:()=>s('M6 34c20 8 68 8 88 0v10c-20 9-68 9-88 0Z',L)+s('M24 38h52c10 0 8 38-6 42H30C16 76 14 38 24 38Z',O)+s('M28 50h44','none',`stroke="${Y}" stroke-width="5"`),
bucket:()=>s('M30 40C30 2 70 2 70 40','none',`stroke-width="7"`)+s('M18 38h64l-7 48H25Z',V)+s('M18 38h64l-2 12H20Z',Y),
cap:()=>s('M16 58c0-48 62-48 62 0Z',V)+s('M14 56c22-7 60-6 80 10-6 9-22 4-34 1-16-3-46 2-46-11Z',P)+s('M47 22v34','none')+s('M43 18h8v6h-8Z',Y),
chain:()=>s('M22 44C22 2 78 2 78 44','none',`stroke="${O}" stroke-width="8" stroke-dasharray="7 4"`)+s('M14 42h72v42H14Z',P)+s('M14 42h72L50 66Z',V)+s('M45 60h10v10H45Z',Y),
towel:()=>s('M10 30h80v42H10Z',Y)+s('M10 30h12v42H10ZM78 30h12v42H78Z',P)+s('M32 58l9-16 9 16 9-16 9 16','none',`stroke="${V}" stroke-width="6"`),
pouch:()=>s('M50 6c10 0 10 18 0 18s-10-18 0-18Z','none',`stroke-width="6"`)+s('M24 26h52v56c0 6-52 6-52 0Z',P)+s('M24 26h52v12H24Z',Y)+s('M66 38v16','none',`stroke-width="5"`),
band:()=>s('M50 24c54 0 54 54 0 54s-54-54 0-54Zm0 14c-32 0-32 26 0 26s32-26 0-26Z',V,'fill-rule="evenodd"')+s('M41 60h18v20H41Z',Y),
cat:()=>s('M50 2v14','none',`stroke-width="6"`)+s('M24 20l14 9h24l14-9 2 27c10 24 0 43-28 43S12 71 22 47Z',L)+s('M38 50v7M62 50v7','none',`stroke-width="7"`)+s('M45 63l5 5 5-5','none')+s('M30 66h6v5h-6ZM64 66h6v5h-6Z',P,'stroke="none"'),
cone:()=>s('M50 2v12','none',`stroke-width="6"`)+s('M50 14 82 82c-8 10-56 10-64 0Z',W)+s('M41 56v6M59 56v6','none',`stroke-width="7"`)+s('M43 70h14','none')+s('M50 14l9 20H41Z',P),
tooth:()=>s('M22 22c10-12 20 0 28 0s18-12 28 0c12 18-4 32-7 58-3 10-10 6-12-6-3-14-15-14-18 0-2 12-9 16-12 6C26 54 10 40 22 22Z',W)+s('M39 38v6M61 38v6','none',`stroke-width="7"`)+s('M43 52c4 5 10 5 14 0','none'),
gacha:()=>s('M50 10c54 0 54 80 0 80s-54-80 0-80Z',Y)+s('M11 50h78c-2 52-76 52-78 0Z',P)+s('M11 50h78','none',`stroke-width="6"`)+s('M27 30c4-7 9-10 15-11','none',`stroke="${W}" stroke-width="6"`)
} satisfies Record<string, () => string>;

export type ArtKey = keyof typeof ART;

export function Art({ k }: { k: ArtKey }) {
  return (
    <svg
      className="a"
      viewBox="0 0 100 100"
      stroke={O}
      strokeWidth="4"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ART[k]() }}
    />
  );
}
