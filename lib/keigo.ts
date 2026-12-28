// ========================================
// 敬語変換（ブラウザ内のルール処理・純粋関数）
// 文ごとに「依頼・質問・報告」を見分け、取引先・上司・社内の3通りに言い換える。
// ルールに無い言い回しは無理に変えず、status: "partial" として利用者に知らせる。
// ========================================

export type KeigoLevel = "client" | "boss" | "team";

export const KEIGO_LEVELS: { id: KeigoLevel; label: string; note: string }[] = [
  { id: "client", label: "取引先・お客様向け", note: "いちばん丁寧な形。自分の動作はへりくだり、依頼は「〜いただけますでしょうか」にします。" },
  { id: "boss", label: "上司・目上の人向け", note: "丁寧さを保ちつつ、かたくなりすぎない形です。" },
  { id: "team", label: "社内・同僚向け", note: "です・ます調に整えた、チャットでも使いやすい形です。" },
];

/** done: 直した / same: もともと丁寧で変更なし / partial: くだけた言い方が残っている */
export type SentenceStatus = "done" | "same" | "partial";
export type KeigoSentence = { before: string; after: string; status: SentenceStatus };
export type KeigoResult = { text: string; sentences: KeigoSentence[]; cautions: string[] };

type Tri = [client: string, boss: string, team: string];
const IDX: Record<KeigoLevel, 0 | 1 | 2> = { client: 0, boss: 1, team: 2 };

// ─── 動詞の活用 ───────────────────────────────
type Verb = { dict: string; stem: string; te: string; ta: string; nai: string; suru?: boolean; prev?: RegExp };

const GODAN: Record<string, [i: string, a: string, te: string, ta: string]> = {
  う: ["い", "わ", "って", "った"], く: ["き", "か", "いて", "いた"], ぐ: ["ぎ", "が", "いで", "いだ"],
  す: ["し", "さ", "して", "した"], つ: ["ち", "た", "って", "った"], ぬ: ["に", "な", "んで", "んだ"],
  ぶ: ["び", "ば", "んで", "んだ"], む: ["み", "ま", "んで", "んだ"], る: ["り", "ら", "って", "った"],
};
const godan = (dict: string): Verb => {
  const base = dict.slice(0, -1);
  const [i, a, te, ta] = GODAN[dict.slice(-1)];
  if (/[行い]く$/.test(dict) && dict !== "書く") return { dict, stem: base + i, te: base + "って", ta: base + "った", nai: base + a + "ない" };
  return { dict, stem: base + i, te: base + te, ta: base + ta, nai: base + a + "ない" };
};
const ichidan = (dict: string): Verb => {
  const b = dict.slice(0, -1);
  return { dict, stem: b, te: b + "て", ta: b + "た", nai: b + "ない" };
};

const VERBS: Verb[] = [
  ...("送る 直す 終わる 決まる 困る 急ぐ 行く 書く 聞く 使う 言う 思う 待つ 持つ 渡す 話す 出す 戻る 帰る 入る 取る 作る 頼む 読む 休む 進む 済む 会う 買う 払う 間に合う 手伝う もらう 伺う 探す 貸す 返す 押す 消す 残る 分かる わかる かかる 始まる 変わる 止まる 上がる 下がる 掛かる 断る 泣く 笑う 飲む 頑張る 助かる 伝わる 見つかる 謝る 配る 守る 切る 余る 集まる 売る 願う 扱う 行う 落とす 増やす 減らす 移す 乗る 預かる 引く つなぐ 防ぐ 座る 移る 治る 向かう 違う 選ぶ 運ぶ 呼ぶ 学ぶ 動く 届く 着く 続く 空く 置く 開く 働く 遅らす 動かす 回す 外す 起こす 通す 流す 示す 試す なる").split(" ").map(godan),
  ...("遅れる 始める 進める 決める 伝える 教える 見る 見せる 調べる 考える 届ける 変える 忘れる 覚える 食べる 出る 出かける 来れる 起きる 寝る 間違える 受ける 受け取れる 見つける 見つかれる 続ける 止める やめる 辞める 上げる 下げる まとめる 知らせる 入れる 開ける 閉める 並べる 送れる 行ける 使える 見える 聞こえる 答える 助ける 載せる 切れる 壊れる 足りる 増える 減る 借りる 着る 降りる 過ぎる 任せる 合わせる 待たせる 揃える 集める 捨てる 比べる 慣れる 離れる 疲れる 落ちる 預ける くれる 仕上げる 早める 求める 認める 確かめる 尋ねる 訪ねる 控える 避ける 加える 付ける つける 分ける かける 掛ける").split(" ").filter((d) => d !== "減る").map(ichidan),
  godan("減る"),
  { dict: "来る", stem: "来", te: "来て", ta: "来た", nai: "来ない" },
  // 短い動詞は「泣いた」「少ない」などの一部に当たらないよう、直前の文字を限る
  { dict: "ある", stem: "あり", te: "あって", ta: "あった", nai: "ない", prev: /(?:^|[がはもにで、]|しか|質問|問題|予定|時間)$/ },
  { dict: "いる", stem: "い", te: "いて", ta: "いた", nai: "いない", prev: /(?:^|[がはもにと、])$/ },
  { dict: "くる", stem: "き", te: "きて", ta: "きた", nai: "こない", prev: /(?:^|[てでがはに、])$/ },
  { dict: "いく", stem: "いき", te: "いって", ta: "いった", nai: "いかない", prev: /(?:^|[てでがはにへ、])$/ },
  { dict: "電話する", stem: "電話し", te: "電話して", ta: "電話した", nai: "電話しない" },
  { dict: "やる", stem: "やり", te: "やって", ta: "やった", nai: "やらない" },
  { dict: "できる", stem: "でき", te: "できて", ta: "できた", nai: "できない" },
  { dict: "する", stem: "し", te: "して", ta: "した", nai: "しない", suru: true },
].sort((a, b) => b.dict.length - a.dict.length);

const byKey = (key: "dict" | "stem" | "te" | "ta" | "nai", tail: string): Verb | undefined => {
  let best: Verb | undefined;
  for (const v of VERBS) {
    if (!tail.endsWith(v[key]) || (best && v[key].length <= best[key].length)) continue;
    if (v.prev && !v.prev.test(tail.slice(0, -v[key].length))) continue;
    best = v;
  }
  return best;
};

// 相手にしてもらう動作（名詞化した形）
const ASK_NOUN: Record<string, string> = {
  送る: "お送り", 見る: "ご覧", 来る: "お越し", 伝える: "お伝え", 待つ: "お待ち", 使う: "お使い", 知らせる: "お知らせ", 書く: "お書き", 貸す: "お貸し", 選ぶ: "お選び", 電話する: "お電話",
};
// 「ご〜いただく」にできる名詞（確認する など）
const GO_NOUN = "確認|連絡|対応|検討|返信|記入|提出|用意|準備|参加|報告|共有|相談|説明|案内|協力|回答|手配|出席|入力|送付|査収|承認|判断|指示|調整|返答|予約|登録|持参|来社|来店";
// 自分がする動作（へりくだった形）
const HUMBLE: Record<string, [client: string, boss: string]> = {
  送る: ["お送りいたします", "お送りします"], 伝える: ["お伝えいたします", "お伝えします"], 行く: ["伺います", "伺います"],
  見る: ["拝見します", "拝見します"], 待つ: ["お待ちしております", "お待ちしています"], 知らせる: ["お知らせいたします", "お知らせします"],
  渡す: ["お渡しいたします", "お渡しします"], 届ける: ["お届けいたします", "お届けします"], 見せる: ["お見せいたします", "お見せします"],
  返す: ["お返しいたします", "お返しします"], 電話する: ["お電話いたします", "お電話します"], 思う: ["存じます", "思います"],
};
const HUMBLE_GO = "連絡|報告|案内|説明|相談|用意|提出|回答|返信|共有";

const TITLES = "さん|様|さま|部長|社長|課長|係長|専務|常務|会長|店長|先生|先輩|上司";
const TITLED = new RegExp(`(?:${TITLES})(?:は|も|が)`);
/** 自分以外が主語とみられる文か */
const otherSubject = (s: string) => {
  const t = s.replace(/(?:私|わたし|僕|俺|弊社|当社|こちら)(?:ども)?(?:が|は|も)/g, "");
  return /[^\sがでだすまた]が(?!必要)/.test(t) || TITLED.test(t);
};

// ─── 言葉の置き換え（文中） ─────────────────────
const WORDS: [RegExp, Tri][] = [
  [/(?:めっちゃ|めちゃくちゃ|すごく|超(?=[忙難嬉助早遅大]))/g, ["大変", "大変", "とても"]],
  [/ちょっと/g, ["少々", "少し", "少し"]],
  [/(?:あとで|後で)/g, ["後ほど", "後ほど", "後で"]],
  [/急で(?:悪い|申し訳ない)(?:んだ)?けど、?/g, ["急なお願いで恐れ入りますが、", "急なお願いで恐れ入りますが、", "急ですみませんが、"]],
  [/さっき/g, ["先ほど", "先ほど", "先ほど"]],
  [/(?:やっぱり|やっぱ)/g, ["やはり", "やはり", "やはり"]],
  [/(?:ちゃんと|しっかり)/g, ["きちんと", "きちんと", "きちんと"]],
  [/今日/g, ["本日", "本日", "今日"]],
  [/(?:この前|こないだ|この間)/g, ["先日", "先日", "先日"]],
  [/(?:僕|俺|あたし)/g, ["私", "私", "私"]],
  [/(?:うちの会社|うち(?=の[一-龥ァ-ヶ]))/g, ["弊社", "当社", "当社"]],
  [/(?:そっち|あんた|お前)/g, ["そちら", "そちら", "そちら"]],
  [/こっち/g, ["こちら", "こちら", "こちら"]],
  [/どっち/g, ["どちら", "どちら", "どちら"]],
  [/みんな/g, ["皆様", "皆さん", "皆さん"]],
  [/(?:誰|だれ)(?=[がにかの])/g, ["どなた", "どなた", "どなた"]],
  [/なんで(?=[^す])/g, ["なぜ", "なぜ", "なぜ"]],
  [/(?:とか)(?=[をがは、])/g, ["など", "など", "など"]],
  [/^これ(?:を)?(?=[一-龥や])/g, ["こちらを", "こちらを", "これを"]],
  [/([っいしえけげせてねべめれ]て|んで|いで)(た|る)(?=[一-龥ァ-ヶ])/g, ["$1い$2", "$1い$2", "$1い$2"]],
  [/^(?:だけど|でも)(?=、|[一-龥])、?/g, ["しかしながら、", "ですが、", "ですが、"]],
  [/^(?:なので|だから)、?/g, ["そのため、", "そのため、", "そのため、"]],
];

// ─── 文全体で決まる言い回し ─────────────────────
const WHOLE: [RegExp, Tri][] = [
  [/^(?:了解|りょうかい|りょ|オッケー|おっけー|OK|ok|おけ|承知)(?:です|しました|した)?$/, ["承知いたしました", "承知しました", "わかりました"]],
  [/^(?:わかった|分かった|わかりました|分かりました)$/, ["承知いたしました", "承知しました", "わかりました"]],
  [/^(?:ごめん|ごめんなさい|すみません|すいません|すまん)$/, ["申し訳ございません", "申し訳ありません", "すみません"]],
  [/^(?:ありがとう|ありがと|サンキュー|どうも)$/, ["ありがとうございます", "ありがとうございます", "ありがとうございます"]],
  [/^(?:お疲れ|おつかれ|おつ)(?:様|さま)?(?:です)?$/, ["お世話になっております", "お疲れ様です", "お疲れ様です"]],
  [/^おはよう$/, ["おはようございます", "おはようございます", "おはようございます"]],
  [/^(?:よろしく|よろ|よろしくお願いします|よろしくお願いいたします)$/, ["何卒よろしくお願いいたします", "よろしくお願いいたします", "よろしくお願いします"]],
];

// ─── 文末 ──────────────────────────────────
const END: [RegExp, Tri][] = [
  [/(?:に|で)よろしく(?:お願いします)?$/, ["にお願いいたします", "にお願いいたします", "にお願いします"]],
  [/を?よろしく(?:お願いします)?$/, ["をよろしくお願いいたします", "をよろしくお願いいたします", "をよろしくお願いします"]],
  [/([一-龥ァ-ヶー])お願い(?:します|できますか|ね)?$/, ["$1をお願いいたします", "$1をお願いいたします", "$1をお願いします"]],
  [/お願い(?:します|できますか|ね)?$/, ["お願いいたします", "お願いいたします", "お願いします"]],
  [/(て|で)も(?:いい|良い|大丈夫|OK)(?:ですか)?[?？]$/, ["$1もよろしいでしょうか", "$1もよろしいでしょうか", "$1もいいですか"]],
  [/で(?:いい|良い|大丈夫)(?:ですか)?[?？]$/, ["でよろしいでしょうか", "でよろしいでしょうか", "でいいですか"]],
  [/(いつ|何時に|何時ごろ|何時頃)来(?:る|ますか)[?？]?$/, ["$1お越しになりますか", "$1いらっしゃいますか", "$1来ますか"]],
  [/(?:は)?、?(?:その後)?どうなった[?？]$/, ["、その後いかがでしょうか", "、その後いかがでしょうか", "、どうなりましたか"]],
  [/(?:どう|どうですか|どうかな)[?？]$/, ["いかがでしょうか", "いかがでしょうか", "どうですか"]],
  [/^(?:いい|大丈夫)(?:ですか)?[?？]$/, ["問題ございませんでしょうか", "問題ないでしょうか", "大丈夫ですか"]],
  [/(?:は|が)?(?:大丈夫|平気)(?:ですか)?[?？]$/, ["は問題ございませんでしょうか", "は問題ないでしょうか", "は大丈夫ですか"]],
  [/知って(?:る|いる|ますか|いますか)[?？]$/, ["ご存じでしょうか", "ご存じでしょうか", "知っていますか"]],
  [/見た[?？]$/, ["ご覧になりましたか", "ご覧になりましたか", "見ましたか"]],
  [/どう(?:思う|思いますか|思ってる)[?？]?$/, ["いかがお考えでしょうか", "いかがお考えでしょうか", "どう思いますか"]],
  [/の[?？]$/, ["のでしょうか", "のでしょうか", "のですか"]],
  [/(から|まで|より)[?？]$/, ["$1でしょうか", "$1でしょうか", "$1ですか"]],
  [/([てで])(?:ごめん(?:なさい)?|すみません|すいません)$/, ["$1申し訳ございません", "$1申し訳ありません", "$1すみません"]],
  [/て(?:くれて|もらって)ありがとう(?:ございます)?$/, ["ていただき、ありがとうございます", "ていただき、ありがとうございます", "ていただき、ありがとうございます"]],
  [/ありがとう$/, ["ありがとうございます", "ありがとうございます", "ありがとうございます"]],
  [new RegExp(`(^|[^ごお一-龥ァ-ヶー])(${GO_NOUN})を?(?:ください|下さい)$`), ["$1ご$2いただけますでしょうか", "$1ご$2いただけますか", "$1$2をお願いします"]],
  [/(^|[^ごお一-龥ァ-ヶー])([一-龥ァ-ヶー]+)を?(?:ください|下さい)$/, ["$1$2をいただけますでしょうか", "$1$2をいただけますか", "$1$2をいただけますか"]],
  [/([一-龥])できる[?？]$|([一-龥])できますか[?？]?$/, ["$1$2可能でしょうか", "$1$2可能でしょうか", "$1$2できますか"]],
  [/を?(?:もらえる|くれる|もらえますか|くれますか)[?？]?$/, ["をいただけますでしょうか", "をいただけますか", "をもらえますか"]],
  [/(対応|変更|お受け|参加)でき(?:ない|ません)$/, ["$1いたしかねます", "$1できかねます", "$1できません"]],
  [/(^|、)無理(?:です|だ)?$/, ["$1難しい状況です", "$1難しいです", "$1難しいです"]],
  [/(?:は|が)?無理(?:です|だ)?$/, ["は難しい状況です", "は難しいです", "は難しいです"]],
  [/じゃない$/, ["ではありません", "ではありません", "ではありません"]],
  [/だろう$/, ["でしょう", "でしょう", "でしょう"]],
  [/だった$/, ["でした", "でした", "でした"]],
  [/かも$/, ["かもしれません", "かもしれません", "かもしれません"]],
  [/の?みたい$/, ["のようです", "のようです", "のようです"]],
  [/思います$/, ["存じます", "思います", "思います"]],
];

const REQ_TAIL: Tri = ["いただけますでしょうか", "いただけますか", "もらえますか"];
// て形のあとに続く、頼む言い方
const REQ = /(?:ください|下さい|くれ|くれる[?？]|くれますか[?？]?|くれない[?？]|もらえる[?？]|もらえますか[?？]?|もらえない[?？]|いただけますか[?？]?|いただけますでしょうか[?？]?|ほしい(?:です)?|欲しい(?:です)?|もらっていい[?？]|ちょうだい|頂戴)$/;

const JP = /[一-龥ぁ-んァ-ヶー]/;
const TIME_LIKE = /(?:今日|明日|本日|昨日|今|後|前|時|分|日|週|月|年|度|回|中|頃|番|全部|一緒|至急|先|各自|以内|以降|必ず|再)$/;

/** 「資料送って」のように助詞が抜けているとき「を」を補う */
const withParticle = (head: string) => (/[一-龥ァ-ヶー]$/.test(head) && !TIME_LIKE.test(head) ? head + "を" : head);

/** 依頼の文か。て形より前の部分と動詞を返す */
function parseRequest(s: string): { head: string; verb: Verb; oku: boolean } | null {
  let t = s.replace(/[ねよなー]+$/, "").replace(/の?お願い(?:します)?$/, "");
  const explicit = REQ.test(t);
  t = t.replace(REQ, "");
  if (explicit && !/[てで]$/.test(t)) return null;
  let oku = false;
  if (/(て|で)おいて$/.test(t)) { t = t.replace(/おいて$/, ""); oku = true; }
  else if (/といて$/.test(t)) { t = t.replace(/といて$/, "て"); oku = true; }
  else if (/どいて$/.test(t)) { t = t.replace(/どいて$/, "で"); oku = true; }
  const verb = byKey("te", t);
  if (!verb) return null;
  return { head: t.slice(0, -verb.te.length), verb, oku };
}

function request(s: string, level: KeigoLevel): string | null {
  const r = parseRequest(s);
  if (!r) return null;
  const i = IDX[level];
  const okuTe = r.oku ? "おいて" : "";
  // 「見て、〜を教えて」: 途中の「見て」も相手の動作
  const head = level === "team" ? r.head : r.head.replace(/見て、/, "ご覧いただき、").replace(new RegExp(`(^|[をに、])(${GO_NOUN})して、`), "$1ご$2いただき、");
  if (r.verb.dict === "やる") return `${withParticle(head)}${level === "team" ? `進めて${okuTe}` : "ご対応"}${REQ_TAIL[i]}`;
  if (r.verb.suru) {
    const m = head.match(new RegExp(`^(.*?)(${GO_NOUN})$`));
    // 「最終確認して」のように前の漢字とつながる語は「ご」を付けない
    if (m && level !== "team" && !(/[一-龥ァ-ヶー]$/.test(m[1]) && !TIME_LIKE.test(m[1]))) return `${m[1]}ご${m[2]}${REQ_TAIL[i]}`;
    return `${head}して${okuTe}${REQ_TAIL[i]}`;
  }
  const h = withParticle(head);
  const noun = ASK_NOUN[r.verb.dict];
  if (noun && level !== "team") return `${h}${noun}${REQ_TAIL[i]}`;
  return `${h}${r.verb.te}${okuTe}${REQ_TAIL[i]}`;
}

/** 動詞で終わる文（行く・送った・してる）を、です・ます調にする */
function predicate(s: string, level: KeigoLevel, asQuestion: boolean): string | null {
  const client = level === "client";
  const self = !asQuestion && !otherSubject(s);
  const oru = client && self;
  const ka = asQuestion ? "か" : "";
  const teForm = s.match(/^(.*[てで])(る|いる|います|た|いた|いました|ない|いない|いません)$/);
  if (teForm && byKey("te", teForm[1])) {
    let body = teForm[1];
    if (level === "boss" && TITLED.test(s)) body = body.replace(/言って$/, "おっしゃって");
    const tail = /ない|ません/.test(teForm[2]) ? (oru ? "おりません" : "いません") : /た$/.test(teForm[2]) ? (oru ? "おりました" : "いました") : oru ? "おります" : "います";
    return body + tail + ka;
  }
  const oku = s.match(/^(.*)(と|ど|ておく|でおく)(く|きます)?$/);
  if (oku && /(?:とく|どく|ときます|どきます|ておく|でおく)$/.test(s)) {
    const te = s.replace(/(?:とく|ときます|ておく)$/, "て").replace(/(?:どく|どきます|でおく)$/, "で");
    if (byKey("te", te)) return `${te}おきます${ka}`;
  }
  const chau = s.match(/^(.*?)(ちゃった|じゃった|てしまった|でしまった)$/);
  if (chau) return `${chau[1]}${/^[じで]/.test(chau[2]) ? "で" : "て"}しまいました${ka}`;

  if (s.endsWith("たい") || s.endsWith("たいです")) {
    const t = s.replace(/たい(?:です)?$/, "");
    const v = byKey("stem", t);
    if (v && !asQuestion) return `${t}${client ? "たいと考えております" : level === "boss" ? "たいと思っています" : "たいです"}`;
  }
  const masu = s.match(/^(.*)(ます|ました|ません)$/);
  const candidates: [Verb | undefined, string, string][] = [
    [byKey("nai", s), "nai", "ません"], [byKey("dict", s), "dict", "ます"], [byKey("ta", s), "ta", "ました"],
  ];
  if (masu) candidates.unshift([byKey("stem", masu[1]), "masu", masu[2]]);
  if (s.endsWith("なかった")) candidates.unshift([byKey("nai", s.replace(/なかった$/, "ない")), "nakatta", "ませんでした"]);
  for (const [v, kind, ending] of candidates) {
    if (!v) continue;
    const cut = kind === "nakatta" ? v.nai.length + 2 : kind === "masu" ? v.stem.length + ending.length : v[kind as "nai" | "dict" | "ta"].length;
    const head = s.slice(0, -cut);
    // 自分の動作は、社外・上司にはへりくだった形にする
    if (self && level !== "team" && ending === "ます") {
      const h = HUMBLE[v.dict];
      if (h) return withParticle(head) + h[client ? 0 : 1];
      if (v.suru) {
        const m = head.match(new RegExp(`(^|[^一-龥ァ-ヶー]|日|時|後)(${HUMBLE_GO})(を)?$`));
        const noun = m && !m[3] ? `${head.slice(0, -m[2].length)}ご${m[2]}` : head;
        return `${noun}${client ? "いたします" : "します"}`;
      }
      if (v.dict === "やる") return `${withParticle(head)}対応${client ? "いたします" : "します"}`;
    }
    if (self && client && v.suru && ending === "ました") return `${head}いたしました`;
    const stem = v.dict === "やる" && level !== "team" ? "対応し" : v.stem;
    return head + stem + ending + ka;
  }
  return null;
}

/** 文中の「〜から」「〜けど」。動詞や「だ」に付くものだけを直す（「3時から」は対象外） */
function connectives(s: string, level: KeigoLevel): string {
  let out = s;
  const link = (re: RegExp, polite: string, plain: string) => {
    for (const m of out.matchAll(re)) {
      const left = out.slice(0, m.index);
      const rest = out.slice((m.index ?? 0) + m[0].length);
      if (!left || !rest) continue;
      const next = joined(left, polite, plain);
      if (next) { out = `${next}、${rest}`; return; }
    }
  };
  const joined = (left: string, polite: string, plain: string): string | null => {
    if (/(?:です|ます|ません|ました|でした)$/.test(left)) return left + polite;
    if (/[^ん]だ$/.test(left)) return `${left.slice(0, -1)}です${polite}`;
    const teru = left.match(/^(.*[てで])い?る$/);
    if (level === "team" && plain && teru && byKey("te", teru[1])) return `${teru[1]}いる${plain}`;
    if (level === "team" && plain && (byKey("dict", left) || byKey("ta", left) || byKey("nai", left))) return left + plain;
    if (/じゃない$/.test(left)) return `${left.slice(0, -4)}ではありません${polite}`;
    const p = predicate(left, level, false);
    if (p) return p + polite;
    if (/(?:しい|ない|たい|[高安早遅多悪良長短重軽暑寒痛]い)$/.test(left)) return plain ? left + (level === "team" ? plain : "ため") : `${left}です${polite}`;
    return null;
  };
  link(/(?:から|ので)、?/g, "ので", "ので");
  link(/(?:けれども|けれど|けど)、?/g, "が", "");
  out = out.replace(/([一-龥ァ-ヶー])なので、?/, level === "team" ? "$1なので、" : "$1ですので、");
  return out;
}

const POLITE_END = /(?:です|ます|でした|ました|ません|ませんでした|でしょう|でしょうか|ますか|ましたか|ませんか|ですか|ください|くださいませ|ございます|致します|存じます)$/;
const CASUAL_LEFT = /(?:てる|てた|じゃない|じゃん|ごめん|ありがとう(?!ござ)|やつ|やばい|まじ|マジ|ムリ|うざ|だよ|だね|だけど|けど、|といて|ちゃっ|(?:^|[^お])よろしく(?!お願い))/;

function convertSentence(raw: string, level: KeigoLevel): KeigoSentence {
  const m = raw.match(/^(\s*)([\s\S]*?)([。！!？?…〜~ー]*)(\s*)$/);
  const [, lead, core0, punct, trail] = m ?? ["", "", raw, "", ""];
  if (!core0 || !JP.test(core0)) return { before: raw, after: raw, status: "same" };
  const isQ = /[？?]/.test(punct) || /(?:ですか|ますか|でしょうか)$/.test(core0);
  const i = IDX[level];
  let core = core0.replace(/(?:（笑）|\(笑\)|笑|[wｗ]+)$/, "");
  const wholeSrc = core.replace(/(?:です)?[ねよー]+$/, "");
  let done = false;

  for (const [re, out] of WHOLE) if (!done && !isQ && (re.test(core) || re.test(wholeSrc))) { core = out[i]; done = true; }

  // すでに十分丁寧な結びは、そのまま使う
  if (!done && /(?:いたします|いたしました|ございます|ございました|おります|存じます|申し上げます|いただけますでしょうか|くださいませ)$/.test(core)) done = true;
  if (!done) {
    for (const [re, out] of WORDS) core = core.replace(re, out[i]);
    if (level === "boss" && TITLED.test(core)) core = core.replace(/言って(?=いた[一-龥])/, "おっしゃって");
    core = connectives(core, level);
    const q = isQ ? core.replace(/[？?]$/, "") + "？" : core;
    // 「〜て（ください・くれる？）」は依頼。「〜て？」だけのときも依頼として扱う
    const isTe = /[てで](?:[ねよ]+)?$/.test(core) || REQ.test(q.replace(/[ねよ]+$/, ""));
    const req = isTe ? request(isQ && REQ.test(q) ? q : core, level) : null;
    if (req) { core = req; done = true; }
    const bare = core.replace(/([^かすたでん])[よねなわぞ]$/, "$1").replace(/(です|ます|だ|た)[よねなわぞ]+$/, "$1");
    if (!done) for (const [re, out] of END) {
      const src = isQ ? bare.replace(/[？?]$/, "") + "？" : bare;
      // 「休みたい」は希望、「休みのみたい」は推量
      if (/みたい$/.test(src) && byKey("stem", src.slice(0, -2))) continue;
      if (re.test(src)) { core = src.replace(re, out[i]).replace(/^(?:を|は|、)/, "").replace(/([をはがにで])(?:を|は)(?=お願い|問題|いただ|もらえ|よろ|難し)/, "$1"); done = true; break; }
    }
    if (!done && !/(?:でしょうか|いただけますか)$/.test(bare)) {
      const src = bare.replace(/か$/, isQ ? "" : "か");
      const p = predicate(src, level, isQ);
      if (p) { core = p; done = true; }
      else if (/(?:です|でした)$/.test(src)) { core = src + (isQ ? "か" : ""); done = true; }
      else if (/だ$/.test(src)) { core = `${src.slice(0, -1)}です${isQ ? "か" : ""}`; done = true; }
      else if (/(?:しい|ない|たい|高い|安い|早い|遅い|多い|少ない|悪い|良い|よい|長い|短い|重い|軽い|暑い|寒い|痛い)$/.test(src)) { core = `${src}です${isQ ? "か" : ""}`; done = true; }
      else if (isQ && /[一-龥ァ-ヶー0-9０-９つこ]$/.test(src)) { core = src + (level === "team" ? "ですか" : "でしょうか"); done = true; }
    }
  }

  const polite = POLITE_END.test(core);
  // 感嘆符と疑問符は、社外・上司向けでは句点にそろえる
  const p = punct === "" ? "" : polite && level !== "team" ? "。" : polite && isQ && /か$/.test(core) ? "。" : punct;
  const after = lead + core + p + trail;
  const status: SentenceStatus = !polite || CASUAL_LEFT.test(core) ? "partial" : after === raw ? "same" : "done";
  return { before: raw, after, status };
}

/** 「了解です、あとで送ります」のような文頭のあいさつを、1つの文に分ける */
const splitLead = (s: string) =>
  s.replace(/(^|[。！？!?\n])(\s*)(了解(?:です|しました)?|わかりました|ありがとう(?:ございます)?|(?:お疲れ|おつかれ)(?:様|さま)?(?:です)?|おはよう(?:ございます)?)[、,]\s*/g, "$1$2$3。");

export function toKeigo(input: string, level: KeigoLevel): KeigoResult {
  const src = splitLead(input.trim());
  const parts = src.match(/[^。！？!?\n]+[。！？!?]*|\n+/g) ?? [];
  const sentences: KeigoSentence[] = [];
  let text = "";
  for (const part of parts) {
    if (/^\n+$/.test(part)) { text += part; continue; }
    // 「すみません、〜して」は、依頼の前置き
    const sorry = part.match(/^(\s*)(?:すみません|すいません|ごめん(?:なさい|ね)?|悪いけど|悪いんだけど)[、,]\s*(.+)$/);
    let s: KeigoSentence;
    if (sorry) {
      const body = convertSentence(sorry[2], level);
      const isReq = /(?:いただけます(?:か|でしょうか)|もらえますか|お願い(?:いた)?します)/.test(body.after);
      const pre = isReq ? (level === "team" ? "すみませんが、" : "恐れ入りますが、") : (["申し訳ございません。", "申し訳ありません。", "すみません。"] as Tri)[IDX[level]];
      s = { before: part, after: sorry[1] + pre + body.after, status: body.status === "partial" ? "partial" : "done" };
    } else s = convertSentence(part, level);
    sentences.push(s);
    text += s.after;
  }
  const cautions: string[] = [];
  if (level === "client" && new RegExp(`(?:社長|部長|課長|係長|専務|常務|会長|店長|上司|先輩)(?:が|は|も|の|に|から)`).test(input))
    cautions.push("自社の人のことを社外に話すときは、「社長がおっしゃる」ではなく「社長の〇〇が申しております」のように、敬称を付けずにへりくだります。");
  return { text, sentences, cautions };
}
