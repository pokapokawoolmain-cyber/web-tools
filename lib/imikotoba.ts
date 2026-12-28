// ========================================
// 忌み言葉チェッカーの辞書と検出（純粋関数）
// - 活用した形（別れて・終わり）、ひらがな・漢字の表記ゆれも探す
// - 「大切」「過去」など、忌み言葉ではない語の一部は除く
// - 数字は「4万円」「九つ」のような金額・個数だけを対象にし、日付や年は対象にしない
// 後読み（?<!）は古い iPhone の Safari でエラーになるため使わず、notAfter で判定する
// ========================================

export type ImiScene = "wedding" | "funeral" | "sympathy" | "opening" | "birth" | "house";
export type ImiCategory = "忌み言葉" | "重ね言葉" | "生死の直接表現" | "忌み数字";

export const IMI_SCENES: { id: ImiScene; label: string; reason: string; placeholder: string; sample: string }[] = [
  {
    id: "wedding", label: "結婚式", reason: "別れや再婚",
    placeholder: "結婚式・披露宴のスピーチや手紙、祝電の文章を貼り付けてください…",
    sample: "本日は誠におめでとうございます。新郎とは高校で出会い、何度も助けてもらいました。卒業で別れてからも、たびたび会っています。お二人の大切な時間が終わりなく、ますます幸せになりますように。",
  },
  {
    id: "funeral", label: "葬儀・法事", reason: "不幸の重なりや死",
    placeholder: "弔辞・弔電・お悔やみの挨拶文を貼り付けてください…",
    sample: "突然の死亡の知らせに驚いております。生きていた頃は、たびたびお世話になりました。くれぐれもご自愛ください。引き続きよろしくお願いいたします。",
  },
  {
    id: "sympathy", label: "お見舞い", reason: "病気の悪化や長引くこと",
    placeholder: "お見舞いの手紙やメッセージを貼り付けてください…",
    sample: "倒れたと聞いて驚きました。長引くと大変ですので、くれぐれも無理をなさらないでください。",
  },
  {
    id: "opening", label: "開店・開業祝い", reason: "閉店や倒産、火事",
    placeholder: "開店・開業のお祝いの文章を貼り付けてください…",
    sample: "ご開店おめでとうございます。失敗をおそれず、燃える気持ちで頑張ってください。",
  },
  {
    id: "birth", label: "出産祝い", reason: "流産や命の危険",
    placeholder: "出産祝いのメッセージを貼り付けてください…",
    sample: "ご出産おめでとうございます。涙が流れるほどうれしいです。体が弱っているときは無理をせず、落ち着いたら会わせてください。",
  },
  {
    id: "house", label: "新築・引っ越し祝い", reason: "火事や倒壊、水害",
    placeholder: "新築・引っ越しのお祝いの文章を貼り付けてください…",
    sample: "ご新築おめでとうございます。日が傾く頃の眺めも素敵ですね。暖炉の火が燃える冬が楽しみです。",
  },
];

export type ImiWord = {
  /** 一覧に出す代表の形 */
  word: string;
  /** 探す形 */
  pattern: RegExp;
  /** 直前がこの文字列なら対象外（大切・過去など） */
  notAfter?: string[];
  category: ImiCategory;
  scenes: ImiScene[];
  /** 言い換えの例。無い場合は文ごと書き換える */
  alt?: string;
  /** 気にしない人も多く、文脈で判断してよい語 */
  soft?: boolean;
};

const ALL: ImiScene[] = ["wedding", "funeral", "sympathy", "opening", "birth", "house"];

export const IMI_WORDS: ImiWord[] = [
  // ── 重ね言葉 ──
  { word: "重ね重ね", pattern: /(?:重ね重ね|重ねがさね|かさねがさね)/g, category: "重ね言葉", scenes: ["wedding", "funeral", "sympathy"], alt: "心より／深く" },
  { word: "たびたび", pattern: /(?:たびたび|度々|度度)/g, category: "重ね言葉", scenes: ["wedding", "funeral", "sympathy"], alt: "よく" },
  { word: "しばしば", pattern: /しばしば/g, category: "重ね言葉", scenes: ["wedding", "funeral", "sympathy"], alt: "よく" },
  { word: "くれぐれも", pattern: /(?:くれぐれも|呉々も)/g, category: "重ね言葉", scenes: ["wedding", "funeral", "sympathy"], alt: "どうぞ／十分に" },
  { word: "ますます", pattern: /(?:ますます|益々|増々)/g, category: "重ね言葉", scenes: ["wedding", "funeral"], alt: "一層／さらに" },
  { word: "いよいよ", pattern: /(?:いよいよ|愈々)/g, category: "重ね言葉", scenes: ["wedding", "funeral"], alt: "ついに" },
  { word: "次々", pattern: /(?:次々|つぎつぎ|次から次)/g, category: "重ね言葉", scenes: ["wedding", "funeral", "sympathy"], alt: "（文を書き換える）" },
  { word: "再三", pattern: /再三(?:再四)?/g, category: "重ね言葉", scenes: ["wedding", "funeral", "sympathy"], alt: "よく" },
  { word: "再び", pattern: /(?:再び|ふたたび|再度)/g, category: "重ね言葉", scenes: ["wedding", "funeral", "sympathy"], alt: "改めて" },
  { word: "何度も", pattern: /(?:何度も|何回も|なんども)/g, category: "重ね言葉", scenes: ["wedding", "funeral"], alt: "よく／たくさん" },
  { word: "重々", pattern: /(?:重々|重重|じゅうじゅう)/g, category: "重ね言葉", scenes: ["wedding", "funeral"], alt: "十分に" },
  { word: "返す返す", pattern: /(?:返す返す|返すがえす|かえすがえす)/g, category: "重ね言葉", scenes: ["wedding", "funeral"], alt: "本当に" },
  { word: "いろいろ", pattern: /(?:いろいろ|色々|いろんな)/g, category: "重ね言葉", scenes: ["wedding", "funeral"], alt: "たくさん／多くの", soft: true },
  { word: "まだまだ", pattern: /まだまだ/g, category: "重ね言葉", scenes: ["wedding", "funeral"], alt: "まだ／もっと", soft: true },
  { word: "たまたま", pattern: /(?:たまたま|偶々)/g, category: "重ね言葉", scenes: ["wedding"], alt: "偶然", soft: true },
  { word: "わざわざ", pattern: /わざわざ/g, category: "重ね言葉", scenes: ["wedding", "funeral"], alt: "（省く）", soft: true },
  { word: "時々", pattern: /(?:時々|ときどき)/g, category: "重ね言葉", scenes: ["wedding"], alt: "時折", soft: true },
  { word: "日々", pattern: /(?:日々|毎日毎日)/g, category: "重ね言葉", scenes: ["wedding", "funeral"], alt: "毎日", soft: true },
  { word: "皆々様", pattern: /皆々様/g, category: "重ね言葉", scenes: ["wedding", "funeral"], alt: "皆様" },
  { word: "また（文のつなぎ）", pattern: /また(?=[、，])/g, category: "重ね言葉", scenes: ["wedding", "funeral"], alt: "そして／さらに", soft: true },

  // ── 続く・繰り返す ──
  { word: "繰り返す", pattern: /(?:繰り?返|くり返|くりかえ)[さしすせそっ]?/g, category: "忌み言葉", scenes: ["wedding", "funeral", "sympathy"], alt: "（文を書き換える）" },
  { word: "続く", pattern: /(?:引き?続き|続[いかきくけ])/g, notAfter: ["手", "相", "接"], category: "忌み言葉", scenes: ["funeral", "sympathy"], alt: "今後も／これからも" },
  { word: "追って", pattern: /追って/g, category: "忌み言葉", scenes: ["funeral"], alt: "後ほど" },
  { word: "長引く", pattern: /長引[いかきくけ]/g, category: "忌み言葉", scenes: ["sympathy"], alt: "（文を書き換える）" },
  { word: "根付く・寝付く", pattern: /(?:根付|寝付|根づ|寝つ)[いかきくけ]/g, category: "忌み言葉", scenes: ["sympathy"], alt: "（文を書き換える）" },

  // ── 別れ・終わり ──
  { word: "切る・切れる", pattern: /切[らりるれろっ]/g, notAfter: ["大", "親", "一", "適", "懇", "締", "締め", "区", "千", "思い", "貸し", "貸", "仕", "乗り", "張り", "振り"], category: "忌み言葉", scenes: ["wedding", "opening"], alt: "ケーキは「ナイフを入れる」、期限は「締める」など" },
  { word: "別れる", pattern: /(?:別れ|わかれ|別離)/g, category: "忌み言葉", scenes: ["wedding"], alt: "「卒業後は」「それぞれの道へ進み」など" },
  { word: "離れる", pattern: /(?:離れ|離婚|離縁|はなれ)/g, category: "忌み言葉", scenes: ["wedding"], alt: "「新しい土地で」「独り立ちして」など" },
  { word: "去る・去年", pattern: /(?:去年|去[らりるれろっ])/g, notAfter: ["逝", "過", "死"], category: "忌み言葉", scenes: ["wedding", "opening"], alt: "去年は「昨年」" },
  { word: "帰る", pattern: /帰[らりるれろっ]/g, category: "忌み言葉", scenes: ["wedding"], alt: "「失礼する」「家路につく」など" },
  { word: "戻る", pattern: /(?:戻[さしすせらりるれろっ]|出戻)/g, category: "忌み言葉", scenes: ["wedding"], alt: "（文を書き換える）" },
  { word: "終わる", pattern: /(?:終わ[らりるれろっ]|終[らりるれっ]|おわ[らりるれっ]|終え|終了)/g, category: "忌み言葉", scenes: ["wedding", "sympathy", "opening"], alt: "「お開きにする」「結びに」など" },
  { word: "冷める・冷える", pattern: /(?:冷[めえや]|冷た)/g, category: "忌み言葉", scenes: ["wedding"], alt: "（文を書き換える）" },
  { word: "飽きる", pattern: /(?:飽き|あきる|あきて)/g, category: "忌み言葉", scenes: ["wedding"], alt: "（文を書き換える）" },
  { word: "嫌う", pattern: /嫌[いうわっ]/g, category: "忌み言葉", scenes: ["wedding"], alt: "「苦手」など" },
  { word: "薄い", pattern: /薄[いくまれ]/g, category: "忌み言葉", scenes: ["wedding", "birth"], alt: "（文を書き換える）" },
  { word: "浅い", pattern: /浅[いくか]/g, category: "忌み言葉", scenes: ["wedding", "birth"], alt: "（文を書き換える）" },
  { word: "割れる", pattern: /割[らりるれっ]/g, category: "忌み言葉", scenes: ["wedding", "birth"], alt: "（文を書き換える）" },
  { word: "壊れる", pattern: /壊[さしすせれ]/g, category: "忌み言葉", scenes: ["wedding", "opening", "house"], alt: "（文を書き換える）" },
  { word: "破れる・破局", pattern: /(?:破[らりるれっ]|破局|破産|敗[らりるれ])/g, category: "忌み言葉", scenes: ["wedding", "opening", "birth"], alt: "（文を書き換える）" },
  { word: "失う・失敗", pattern: /(?:失[わいうえおっ]|失敗)/g, category: "忌み言葉", scenes: ["wedding", "opening", "birth"], alt: "「経験」「学び」など" },
  { word: "忙しい", pattern: /(?:忙し|いそがし)/g, category: "忌み言葉", scenes: ["wedding"], alt: "「ご多用」「仕事に励む」など", soft: true },

  // ── 病気・つらさ ──
  { word: "倒れる・倒産", pattern: /(?:倒[さしすせれ産壊]|たおれ)/g, category: "忌み言葉", scenes: ["wedding", "sympathy", "opening", "house"], alt: "お見舞いでは「ご入院と伺い」など" },
  { word: "弱る", pattern: /弱[いくっらりるま]/g, category: "忌み言葉", scenes: ["sympathy", "birth"], alt: "（文を書き換える）" },
  { word: "衰える", pattern: /(?:衰え|おとろえ)/g, category: "忌み言葉", scenes: ["sympathy", "opening"], alt: "（文を書き換える）" },
  { word: "苦しい", pattern: /(?:苦し|くるし)/g, category: "忌み言葉", scenes: ["wedding", "sympathy", "birth"], alt: "（文を書き換える）" },
  { word: "枯れる", pattern: /枯[らしれ]/g, category: "忌み言葉", scenes: ["sympathy", "opening", "birth"], alt: "（文を書き換える）" },
  { word: "散る", pattern: /散[らりるっ]/g, category: "忌み言葉", scenes: ["opening", "birth", "house"], alt: "（文を書き換える）" },

  // ── 死 ──
  { word: "死ぬ・死亡", pattern: /(?:死亡|死去|急死|病死|死[なにぬねのん])/g, notAfter: ["必"], category: "生死の直接表現", scenes: ALL, alt: "ご逝去／永眠" },
  { word: "生きていた・生存", pattern: /(?:生きて(?:い)?た|生きてる|存命中|生存中?|生きる|生きて)/g, category: "生死の直接表現", scenes: ["funeral"], alt: "ご生前／お元気でいらした頃" },
  { word: "迷う", pattern: /迷[いうえっわ]/g, category: "忌み言葉", scenes: ["funeral"], alt: "（文を書き換える）" },
  { word: "浮かばれない", pattern: /浮かばれ/g, category: "忌み言葉", scenes: ["funeral"], alt: "（使わない）" },
  { word: "消える", pattern: /消[えさしすせ]/g, category: "忌み言葉", scenes: ["funeral", "sympathy", "opening", "birth"], alt: "（文を書き換える）" },
  { word: "大往生", pattern: /大往生/g, category: "忌み言葉", scenes: ["funeral"], alt: "遺族以外は使わない", soft: true },

  // ── 流れる・落ちる ──
  { word: "流れる・流産", pattern: /(?:流[さしすせれ]|流産|ながれ)/g, category: "忌み言葉", scenes: ["wedding", "birth", "house"], alt: "「涙が出る」など" },
  { word: "落ちる", pattern: /(?:落ち(?!着|つ)|落と|落下)/g, category: "忌み言葉", scenes: ["sympathy", "opening", "birth"], alt: "（文を書き換える）" },

  // ── 店・家 ──
  { word: "閉じる・閉店", pattern: /(?:閉店|閉業|廃業|閉[じざまめ])/g, category: "忌み言葉", scenes: ["opening", "house"], alt: "「営業を終える」も避け、文を書き換える" },
  { word: "潰れる", pattern: /(?:潰[さしすれ]|つぶれ)/g, category: "忌み言葉", scenes: ["opening", "house"], alt: "（文を書き換える）" },
  { word: "傾く", pattern: /傾[いかきくけ]/g, category: "忌み言葉", scenes: ["opening", "house"], alt: "「夕日が美しい頃」など" },
  { word: "崩れる", pattern: /(?:崩[さしすれ]|くずれ)/g, category: "忌み言葉", scenes: ["sympathy", "opening", "house"], alt: "（文を書き換える）" },
  { word: "赤字", pattern: /赤字/g, category: "忌み言葉", scenes: ["opening"], alt: "（使わない）" },
  { word: "燃える・火事", pattern: /(?:燃[えやす]|焼[けえ]|火事|火災|出火|炎|煙|の火(?!曜))/g, category: "忌み言葉", scenes: ["opening", "house"], alt: "「情熱」「明るく」など" },
  { word: "漏れる・沈む", pattern: /(?:漏[らりるれ]|沈[まみむめん]|浸水)/g, category: "忌み言葉", scenes: ["house"], alt: "（文を書き換える）" },

  // ── 数字（金額・個数だけ） ──
  { word: "4（死）", pattern: /(?:[4４四](?=[万千百][^年月]|[万千百]$|円|個|つ|本|枚|品|点)|よっつ)/g, notAfter: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "０", "１", "２", "３", "４", "５", "６", "７", "８", "９", "十", ",", "，", ".", "．", "第"], category: "忌み数字", scenes: ALL, alt: "別の数にする" },
  { word: "9（苦）", pattern: /(?:[9９九](?=[万千百][^年月]|[万千百]$|円|個|つ|本|枚|品|点)|ここのつ)/g, notAfter: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "０", "１", "２", "３", "４", "５", "６", "７", "８", "９", "十", ",", "，", ".", "．", "第"], category: "忌み数字", scenes: ALL, alt: "別の数にする" },
];

export const wordsForScene = (scene: ImiScene) => IMI_WORDS.filter((w) => w.scenes.includes(scene));

export type ImiHit = { start: number; end: number; text: string; word: ImiWord };

/** 文章から忌み言葉を探す。重なった場合は、先に始まる語・長い語を優先する */
export function findImikotoba(text: string, scene: ImiScene): ImiHit[] {
  const hits: ImiHit[] = [];
  for (const word of wordsForScene(scene)) {
    for (const m of text.matchAll(word.pattern)) {
      const start = m.index ?? 0;
      const before = text.slice(0, start);
      if (word.notAfter?.some((s) => before.endsWith(s))) continue;
      hits.push({ start, end: start + m[0].length, text: m[0], word });
    }
  }
  hits.sort((a, b) => a.start - b.start || b.end - a.end);
  const out: ImiHit[] = [];
  for (const h of hits) if (!out.length || h.start >= out[out.length - 1].end) out.push(h);
  return out;
}
