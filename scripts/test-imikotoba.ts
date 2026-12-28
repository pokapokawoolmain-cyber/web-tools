import assert from "node:assert/strict";
import { findImikotoba, wordsForScene, IMI_SCENES, type ImiScene } from "../lib/imikotoba";
let n = 0;
const hit = (s: ImiScene, t: string, want: string[]) => { assert.deepEqual(findImikotoba(t, s).map((h) => h.word.word), want, `${s}: ${t}`); n++; };
// 活用した形・表記ゆれ
hit("wedding", "友人と別れて", ["別れる"]);
hit("wedding", "縁が切れて", ["切る・切れる"]);
hit("wedding", "ケーキを切る", ["切る・切れる"]);
hit("wedding", "式が終わり", ["終わる"]);
hit("wedding", "実家に帰った", ["帰る"]);
hit("wedding", "益々のご活躍と、色々な思い出", ["ますます", "いろいろ"]);
hit("wedding", "去年の春、何度も", ["去る・去年", "何度も"]);
hit("funeral", "生きていた頃は、続いて", ["生きていた・生存", "続く"]);
hit("funeral", "死んでしまった", ["死ぬ・死亡"]);
hit("funeral", "引き続き、追ってご連絡", ["続く", "追って"]);
hit("sympathy", "倒れたと聞き、長引かないよう", ["倒れる・倒産", "長引く"]);
hit("opening", "閉店せず、燃える気持ち", ["閉じる・閉店", "燃える・火事"]);
hit("birth", "涙が流れて", ["流れる・流産"]);
hit("house", "家が傾く", ["傾く"]);
// 忌み言葉ではない語
for (const t of ["大切な人", "親切な方", "一切ございません", "思い切って", "適切に", "過去の話", "特別な日", "距離を", "失礼いたします", "締め切り"]) hit("wedding", t, []);
hit("funeral", "ご逝去の報に接し、手続きを進めます", []);
hit("birth", "落ち着いたら", []);
hit("opening", "消費税と今週の火曜日、焼き菓子の店", []);
hit("sympathy", "相続きや手続きが書かれる", []);
// 数字は金額・個数だけ
for (const t of ["2024年4月14日", "４月９日", "四月に", "40歳", "午前9時", "14万円", "平成九年"]) hit("wedding", t, []);
hit("wedding", "4万円と九つ", ["4（死）", "9（苦）"]);
hit("wedding", "四万円", ["4（死）"]);
// 重なりは1つにまとめる
hit("funeral", "重ね重ね", ["重ね重ね"]);
hit("wedding", "返す返すも", ["返す返す"]);
// 言い換えの例が、同じ場面の忌み言葉になっていないこと
for (const { id, sample } of IMI_SCENES) {
  assert.ok(findImikotoba(sample, id).length >= 2, `${id} の例文`);
  for (const w of wordsForScene(id)) {
    if (!w.alt || w.alt.startsWith("（") || /「営業を終える」も/.test(w.alt)) continue;
    assert.deepEqual(findImikotoba(w.alt.replace(/^.*は(?=「)/, ""), id).filter((h) => !h.word.soft).map((h) => h.text), [], `${id} ${w.word} → ${w.alt}`); n++;
  }
}
console.log(IMI_SCENES.map((s) => `${s.label}${wordsForScene(s.id).length}語`).join("・"));
console.log(`${n} passed`);
