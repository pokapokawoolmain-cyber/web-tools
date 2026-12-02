// ============================================================
// Scene 05 前半「はじめ方は、3ステップ。」
//   実画面は冒頭のスマホ（GoodsStory）で切り替えながら見せるので、ここは文字の手順だけ
// ============================================================
import s from "./scenes.module.css";

const STEPS = [
  {
    title: "イベントをつくる",
    body: "ライブやイベントの名前と日付を入れるだけ。共有されたリストがあれば、「自分の管理に追加」でもOK。",
  },
  {
    title: "グッズを登録して、持ってるをタップ",
    body: "写真・名前・価格を入れて登録。「保存して続けて追加」で物販のラインナップをどんどん入力。手に入れたらタップで取得済みに。",
  },
  {
    title: "リストを仲間と共有",
    body: "共有URLをコピーして送るだけ。受け取った人は「自分の管理に追加」で同じリストを使えます。共有はいつでも止められます。",
  },
];

export function StepsStory() {
  return (
    <ol className={s.stepList}>
      {STEPS.map((st, i) => (
        <li key={st.title} className={s.step} data-reveal="">
          <span className={s.stepNum} aria-hidden="true">
            {i + 1}
          </span>
          <h3 className={s.stepTitle}>
            <span className={s.srOnly}>ステップ{i + 1}：</span>
            {st.title}
          </h3>
          <p className={s.stepBody}>{st.body}</p>
        </li>
      ))}
    </ol>
  );
}
