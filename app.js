/* =========================
   Helpers
========================= */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function pick(arr){
  return arr[Math.floor(Math.random() * arr.length)];
}

function clamp(n, min, max){ return Math.max(min, Math.min(max, n)); }

function formatDate(d){
  const y = d.getFullYear();
  const m = String(d.getMonth()+1).padStart(2,'0');
  const day = String(d.getDate()).padStart(2,'0');
  return `${y}/${m}/${day}`;
}

function daysBetween(from, to){
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const b = new Date(to.getFullYear(), to.getMonth(), to.getDate());
  const ms = b - a;
  return Math.round(ms / 86400000);
}

let toastTimer = null;
function toast(msg){
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1300);
}

async function copyText(text){
  try{
    await navigator.clipboard.writeText(text);
    toast("已複製 ✅");
  }catch(e){
    // fallback
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
    toast("已複製 ✅");
  }
}

/* =========================
   Tabs：切換介面（手機點擊友善）
========================= */
const tabs = $$(".tab");
const tools = $$(".tool");

tabs.forEach(btn => {
  btn.addEventListener("click", () => {
    tabs.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const targetId = btn.dataset.target;
    tools.forEach(t => t.classList.remove("active"));
    $("#" + targetId).classList.add("active");

    // 小震動（手機支援才會動）
    if (navigator.vibrate) navigator.vibrate(10);
  }, { passive: true });
});

/* =========================
   ① 搞笑跨年文案
========================= */
const nyPhrases = [
  "今年跨年我不許願了，因為去年許的願還在排隊。",
  "新年新希望：希望我不要再用『我很忙』當藉口，其實我只是社恐。",
  "跨年不是迎接新年，是確認我還活著。",
  "2026 我想變得成熟：例如不再半夜偷看前任限動（好啦，盡量）。",
  "今年的我：努力、上進、然後被生活按在地上摩擦。",
  "跨年我只做三件事：熬夜、吃東西、假裝自己過得很好。",
  "新的一年我要減肥：先把『明天開始』改成『下輩子開始』。",
  "今年不求暴富，只求不要再被家人問『啊你怎麼還單身』。",
  "祝大家新年快樂：包含我自己，雖然我看起來不太快樂。",
  "跨年倒數時我許願：希望我明年不要再把努力當成自我感動。",
  "新年目標：不內耗。做不到就算了，我也累了。",
  "2026 我要學會放下：例如放下手機，去睡覺（說說而已）。",
  "今年的我像 Wi-Fi，看起來有連線，其實很不穩。",
  "跨年要跟對的人一起：所以我跟棉被。",
  "新年快樂，願你遇到喜歡的人，或至少遇到便宜的外送免運。",
  "今年我最大的成就：沒有把情緒發在群組裡（真的很努力）。",
  "2026 我希望自己更勇敢：敢去面對存款餘額。",
  "祝你新年財運滾滾：滾到我這裡也可以。",
  "跨年的煙火很美，但我更希望我的人生不要一直爆炸。",
  "今年我不再自責：因為怪自己也沒用，怪世界比較舒服。",
  "跨年不是倒數，是在算我還能再撐幾年。",
  "今年我最大的突破：開始接受『算了』也是一種答案。",
  "新年新希望：希望我不要再用『再看看』拖到事情自己消失。",
  "跨年煙火很美，但我比較關心明天有沒有精神上班。",
  "今年的我：沒有變好，但也沒有更壞，算是穩定發揮。",
  "新的一年我要更誠實，例如承認我真的很怕被問近況。",
  "跨年我沒有許願，因為我怕宇宙已經把我靜音。",
  "今年我不再勉強自己社交，除非有免費吃的。",
  "新年目標很簡單：少內耗一點，多睡一點。",
  "跨年倒數時我在想：明年應該也差不多這樣吧。",
  "今年我學會放下：放下期待，心情果然穩定很多。",
  "新的一年我想更勇敢，例如勇敢拒絕不想去的聚會。",
  "跨年不是迎接未來，是跟過去說：你也辛苦了。",
  "今年我不求改變人生，只求不要再自己嚇自己。",
  "新年願望只有一個：希望我不要再假裝沒事。",
  "跨年那一刻我沒有感動，因為我在思考明天要吃什麼。",
  "今年我最大的成長：知道有些事不用急著有答案。",
  "新的一年，希望我可以對自己好一點，哪怕只有一點點。"
]


$("#btn-1").addEventListener("click", () => {
  const line = pick(nyPhrases);
  $("#result-1").textContent = line;
  $("#mini-1").textContent = `生成時間：${new Date().toLocaleString()}`;
  if (navigator.vibrate) navigator.vibrate(12);
});

$("#copy-1").addEventListener("click", () => {
  copyText($("#result-1").textContent);
});

/* =========================
   ② 脫單倒數
========================= */
const singleExtra = [
  "（系統註解：你很棒，只是緣分也很會迷路。）",
  "（機器人悄悄話：先把自己照顧好，桃花比較敢靠近。）",
  "（友情提醒：不要在對方面前講股票，你會變『理財型朋友』。）",
  "（建議：少滑一點短影音，你會突然覺得人生可控。）",
  "（提示：你不是沒人愛，你只是太會裝沒事。）",
  "（系統提示：保持禮貌，但可以更敢。）"
];

function calcPossibleDate(){
  const now = new Date();
  // 亂數邏輯：大多數落在 7 ~ 420 天，偶爾爆笑極端
  const roll = Math.random();
  let days;
  let label;

  if (roll < 0.08){
    days = 9999;
    label = "倒數 9999 天（系統表示不想騙你）";
  } else if (roll < 0.16){
    days = 1;
    label = "倒數 1 天（不是你要脫單，是你要醒來）";
  } else if (roll < 0.30){
    days = Math.floor(7 + Math.random()*60);
    label = `倒數 ${days} 天（有戲，但你別自己先退場）`;
  } else if (roll < 0.75){
    days = Math.floor(30 + Math.random()*390);
    label = `倒數 ${days} 天（緣分在路上，可能塞車）`;
  } else {
    days = Math.floor(120 + Math.random()*880);
    label = `倒數 ${days} 天（先把生活過好，桃花會自己來蹭）`;
  }

  const target = new Date(now);
  target.setDate(now.getDate() + days);

  // 愚人節彩蛋
  if (target.getMonth() === 3 && target.getDate() === 1){
    label += "（愚人節，合理）";
  }

  return { days, target, label };
}

$("#btn-2").addEventListener("click", () => {
  const { days, target, label } = calcPossibleDate();
  const now = new Date();
  const msg =
`📅 預計脫單日：${formatDate(target)}
⏳ ${label}
🧾 今日日期：${formatDate(now)}
💬 ${pick(singleExtra)}`;

  $("#result-2").textContent = msg;
  $("#mini-2").textContent = "※ 本結果僅供笑一笑與發限動，請勿拿去告白當證據。";
  if (navigator.vibrate) navigator.vibrate([10, 30, 10]);
});

$("#copy-2").addEventListener("click", () => {
  copyText($("#result-2").textContent);
});

/* =========================
   ③ 忙啥測驗
========================= */
const busyVerdicts = [
  { title: "你今年 87% 的時間在假裝自己很忙", desc: "你不是忙，你是在逃避面對人生。然後還逃得很有儀式感。" },
  { title: "你忙的不是工作，是情緒", desc: "表面上行程滿檔，實際上腦內小劇場排到 2029。" },
  { title: "你其實不忙，你只是累", desc: "累到連快樂都懶得下載，建議先睡覺再做夢。" },
  { title: "你最忙的時候：回訊息", desc: "已讀 → 打字 → 刪掉 → 放下手機 → 內耗 2 小時。" },
  { title: "你忙著自我提升，但提升到自我懷疑", desc: "提升很好，但不要把自己提升到沒有自己。" },
  { title: "你忙著討好所有人，除了你自己", desc: "你對別人很溫柔，對自己很嚴格：建議調一下難度。" },
  { title: "你忙著『等一下再做』", desc: "等一下 = 不做；不做 = 焦慮；焦慮 = 更不做。完美閉環。" },
  { title: "你忙著讓別人覺得你很努力", desc: "努力不是演給別人看，是留給自己舒服過日子用的。" },
  { title: "你看起來很忙，其實是在原地旋轉", desc: "事情沒有前進，但你本人轉得很認真。" },
  { title: "你的人生正在背景執行", desc: "CPU 很熱，但產出幾乎為零。" },
  { title: "你忙著處理所有小事，然後大事就過期了", desc: "信箱很乾淨，人生待辦事項已爆滿。" },
  { title: "你不是沒時間，是沒心力", desc: "時間還在，但你已經不想跟它合作了。" },
  { title: "你忙著回應期待，忘了自己要什麼", desc: "每個人都被照顧到了，除了你本人。" },
  { title: "你今天也很努力地活著", desc: "雖然方向不明確，但至少沒有躺平到地板以下。" },
  { title: "你忙著證明自己沒那麼廢", desc: "結果花了更多力氣懷疑自己是不是更廢。" },
  { title: "你其實在加班的是腦內戲", desc: "身體下班了，思緒還在會議室加班。" },
  { title: "你忙著滑手機放鬆，但越滑越累", desc: "放鬆 5 分鐘，內疚 2 小時。" },
  { title: "你把『忙』當成一種安全感", desc: "只要夠忙，就不用面對空下來的自己。" },
  { title: "你很有效率地拖延", desc: "該做的沒做，不該做的完成得很漂亮。" },
  { title: "你每天都在重新整理人生", desc: "但從來沒有按下儲存。" },
  { title: "你忙著維持正常運作", desc: "不是為了變好，只是為了不要壞掉。" },
  { title: "你對外宣稱很忙，對內其實很慌", desc: "忙只是藉口，慌才是本體。" },
  { title: "你今天也撐過去了", desc: "雖然沒有前進，但至少沒有倒退，算是隱性成就。" },
  { title: "你的人生目前在測試版", desc: "功能不完整，但 Bug 很多。" },
  { title: "你最近很忙，但成效偏向精神層面", desc: "實際成果不多，但心理壓力累積得很完整。" },
  { title: "你忙著撐住日常運作", desc: "沒有升級人生，只是避免系統當機。" },
  { title: "你把生活排得很滿，只是為了不空下來", desc: "一安靜下來，腦袋就會開始問問題。" },
  { title: "你不是效率低，是目標一直在變", desc: "今天想努力，明天想放棄，後天想消失。" },
  { title: "你每天都很努力地不讓事情更糟", desc: "這本身其實已經很累人了。" },
  { title: "你在處理事情前，先處理了焦慮", desc: "結果事情還在，焦慮已經加倍。" },
  { title: "你忙著證明自己有在動", desc: "不一定有前進，但至少沒有被說在躺平。" },
  { title: "你把『再一下』當成時間管理", desc: "再一下 × 無限次 = 今天又過去了。" },
  { title: "你的人生目前偏向應付模式", desc: "不是不努力，是暫時沒力氣規劃。" },
  { title: "你今天的能量主要用在撐住情緒", desc: "留給現實世界的只剩下基本配額。" },
  { title: "你不是沒行動，是行動前想太多", desc: "還沒開始，就已經模擬失敗流程。" },
  { title: "你其實在等待一個不用再撐的時刻", desc: "但在那之前，你選擇先把今天過完。" },
  { title: "你忙著維持表面正常", desc: "內部狀態需要維修，但還在排程中。" },
  { title: "你的人生最近以『先不要壞掉』為目標", desc: "成長暫停，但求穩定運作。" },
  { title: "你每天都完成了一些看不見的事", desc: "例如忍住崩潰，假裝沒事。" },
  { title: "你其實比自己想像中還努力", desc: "只是努力的部分，大多用在撐住而不是炫耀。" }

];


const busyStats = [
  "忙碌指數：",
  "內耗濃度：",
  "拖延含量：",
  "社交電量：",
  "心力剩餘："
];

function fakePercent(){
  // 35~99 的可信亂數
  return clamp(Math.floor(35 + Math.random()*70), 35, 99);
}

$("#btn-3").addEventListener("click", () => {
  $("#result-3").textContent = "分析中…（機器人正在替你尷尬）";
  $("#mini-3").textContent = "請保持鎮定，不要急著否認。";

  // 假 loading
  setTimeout(() => {
    const v = pick(busyVerdicts);
    const lines = [
      `🧠 結論：${v.title}`,
      `🗯️ 解析：${v.desc}`,
      "",
      `${pick(busyStats)} ${fakePercent()}%`,
      `${pick(busyStats)} ${fakePercent()}%`,
      `${pick(busyStats)} ${fakePercent()}%`,
      `${pick(busyStats)} ${fakePercent()}%`,
      `${pick(busyStats)} ${fakePercent()}%`,
      "",
      "📌 建議：今天先做一件小事就好，哪怕只是去喝水。"
    ];
    $("#result-3").textContent = lines.join("\n");
    $("#mini-3").textContent = `分析完成：${new Date().toLocaleTimeString()}`;
    if (navigator.vibrate) navigator.vibrate(18);
  }, 420);
});

$("#copy-3").addEventListener("click", () => {
  copyText($("#result-3").textContent);
});

/* =========================
   ④ 不負責任運勢
========================= */
const fortunes = {
  love: [
    "有人喜歡你，但你不會發現。因為你忙著裝沒事。",
    "你會遇到一個很合的人：只是你們的時間表不合。",
    "感情運正在靠近你——但它迷路了，請耐心等。",
    "你會變得更有魅力：尤其是你不強求的時候。",
    "桃花有，但你會先懷疑：『他是不是想推保險？』",
    "你其實滿值得被喜歡的，只是你自己不太相信。",
    "有人對你有好感，但你已讀未回人生。",
    "你會遇到心動的人，但會先冷靜分析風險。",
    "感情不是沒來，是被你設定成勿擾模式。",
    "你不是沒桃花，只是開花時間比較隨性。",
    "有人想更靠近你，但你下意識往後退了一步。",
    "你會被喜歡，只是不是用你預期的方式。",
    "感情運有在跑，只是跑得像公車一樣不準時。",
    "你遇到對的人時，第一反應會是懷疑。",
    "你對感情很認真，所以顯得特別慢。",
    "有人把你放在心上，而你把自己放在最後。",
    "你會被溫柔對待，只是你還不太習慣。",
    "你其實很會心動，只是不太敢承認。",
    "感情不是空窗，是你在整理內裝。",
    "你會遇到讓你安心的人，而不是讓你猜的人。",
    "你不是不想談，是不想再亂談。",
    "你會被喜歡得很自然，自然到你差點沒發現。",
    "感情運正在讀取中，請不要重整頁面。",
    "你會遇到對你很耐心的人，因為你懂得珍惜。",
    "你現在的狀態很適合被好好對待。",
    "有人想陪你，但你還在學習怎麼被陪。",
    "你會喜歡上一個讓你不用演的人。",
    "感情這件事，你慢慢來反而比較穩。",
    "你會被選擇，不只是被考慮。",
    "你值得一段不用猜來猜去的關係。",
    "你會遇到願意等你準備好的人。",
    "你現在單身，不代表你一直都會。",
    "你不是錯過，是還沒走到那一段。",
    "感情運沒有消失，只是在換路線。",
    "你會在不經意的時候遇到心動。",
    "有人其實已經在靠近，只是你沒注意。",
    "你對感情的標準正在幫你過濾不適合的人。",
    "你會談一段讓你鬆一口氣的感情。",
    "你會被喜歡得很安靜，但很真。",
    "你不孤單，只是正在等對的節奏。"
],

  money: [
    "有小財，但會立刻花掉（而且花得很合理）。",
    "財運普通，但你會靠省下『不必要的心碎』而變富。",
    "你會突然想理財：然後先買一杯更貴的咖啡慶祝。",
    "可能有意外收入：例如找到口袋裡的 50 元。",
    "投資運：請投資睡眠，你會變聰明。",
    "你對金錢的態度是：先活下來再說。",
    "財運沒有不好，只是錢不太想留在你身邊。",
    "你會存到錢，但存的是購物車。",
    "你不是花錢快，是快樂來得太突然。",
    "理財觀念正在培養中，但還沒發芽。",
    "你會為了省錢而猶豫三天，最後還是買了。",
    "財富自由暫時沒到，但外送自由快到了。",
    "你對價格很敏感，對總金額選擇忽略。",
    "錢沒有不見，只是換成了短暫的幸福。",
    "你會想開始記帳，但會先買一本漂亮的本子。",
    "你的收入穩定，支出更穩定。",
    "財運偏向流動型，停不下來那種。",
    "你會有存錢的念頭，但念頭很快就過期。",
    "金錢對你來說是工具，不是朋友，所以常常用壞。",
    "你會在月底突然變得很有創意地省錢。",
    "財運提醒你：不要小看每天那杯飲料。",
    "你不是不會理財，只是還沒輪到你發揮。",
    "錢進來的時候很安靜，出去的時候很熱鬧。",
    "你會靠理性壓住衝動，但只成功一半。",
    "你對折扣很有抵抗力，對限時沒轍。",
    "財運沒有暴起暴落，是穩定地偏向支出。",
    "你會為了未來存錢，然後為了現在花掉。",
    "金錢流向顯示：快樂優先。",
    "你的人生財報需要附註說明。",
    "你會把『犒賞自己』用得很頻繁。",
    "你對金錢很坦誠：有就用，沒有就算。",
    "你的錢包最近有點瘦，但你心靈很富。",
    "你會在省錢和開心之間，選擇不那麼省。",
    "財運正在學習怎麼留下來。",
    "你不是月光族，是光來得太快。",
    "你會開始關心投資，但只看標題。",
    "你的存款正在進行心理建設。",
    "錢對你來說不是問題，沒錢才是。",
    "你會為了一個小確幸，犧牲一點財務紀律。",
    "財運建議：偶爾對未來的自己好一點。"
],

  life: [
    "你會更懂得照顧自己：尤其在你不再硬撐的時候。",
    "今年別追求完美，追求『不後悔』就贏很多。",
    "你會從某個鳥事中學到：原來你很能扛。",
    "人生會給你驚喜：驚的那種先來，喜的晚點到。",
    "你會完成一件一直拖著的事：只要你今天先動一下。",
    "你正在慢慢學會把自己放進人生的行程表。",
    "有些改變不明顯，但它們正在發生。",
    "你會發現，原來不是所有事都需要一個答案。",
    "你開始知道，休息不是退步，是補充。",
    "你會比以前更清楚自己不要什麼。",
    "人生不會突然變好，但會慢慢沒那麼難。",
    "你正在走一條比較適合自己的路，只是沒那麼熱鬧。",
    "你會意識到，很多事其實不用急著完成。",
    "你開始允許自己有狀態不好的時候。",
    "你的人生不需要一直向前，有時站著就很厲害。",
    "你會把力氣用在比較值得的地方。",
    "你慢慢不再用別人的進度催自己。",
    "你會發現，原來自己已經走很遠了。",
    "人生不是每一步都算數，但每一步都算經驗。",
    "你開始分得清楚什麼是責任，什麼是消耗。",
    "你會越來越知道怎麼讓自己好過一點。",
    "你不再什麼都往心裡放，心就輕了一點。",
    "你的人生正在調整音量，不再每一件事都開最大聲。",
    "你會接受有些日子就是普通，甚至有點無聊。",
    "你正在學會，不把每個失誤都當成失敗。",
    "你會把注意力慢慢拉回自己身上。",
    "你不再急著證明自己過得很好。",
    "你開始相信，慢一點也沒關係。",
    "你的人生沒有落後，只是節奏不同。",
    "你會發現，能撐過來本身就是一種能力。",
    "你開始為自己保留一些空白。",
    "你的人生正在從『應付』轉成『生活』。",
    "你會在某個平凡的瞬間感到安心。",
    "你慢慢不再害怕停下來。",
    "你會理解，有些事當下看不懂也沒關係。",
    "你的人生沒有白走的路，只是有些比較顛簸。",
    "你開始對自己溫柔一點，而不是一直要求。",
    "你會發現，原來自己比想像中更穩。",
    "你的人生不完美，但已經很真實。",
    "你正在把日子過成自己比較喜歡的樣子。"
]

};

const fortuneTags = [
  "（籤詩附註：笑一笑就好）",
  "（籤詩來源：宇宙的隨便）",
  "（籤詩提醒：你很棒，真的）",
  "（籤詩提示：別把自己逼太緊）"
];

$("#btn-4").addEventListener("click", () => {
  const l = pick(fortunes.love);
  const m = pick(fortunes.money);
  const life = pick(fortunes.life);

  const msg =
`🧧 今日籤詩
❤️ 感情：${l}
💰 財運：${m}
🧠 人生：${life}
✨ ${pick(fortuneTags)}`;

  $("#result-4").textContent = msg;
  $("#mini-4").textContent = `抽籤時間：${new Date().toLocaleString()}`;
  if (navigator.vibrate) navigator.vibrate([8, 40, 8]);
});

$("#copy-4").addEventListener("click", () => {
  copyText($("#result-4").textContent);
});

/* =========================
   小優化：載入時先生成第一句文案
========================= */
(function init(){
  $("#btn-1").click();
})();
/* =========================
   背景音樂控制（授權式，100% 穩）
========================= */
const bgm = document.getElementById("bgm");
const musicBtn = document.getElementById("musicBtn");

let granted = false;

musicBtn.addEventListener("click", async () => {
  // 第一次：只做授權
  if (!granted) {
    try {
      bgm.volume = 0.5;
      await bgm.play(); // 這一次一定是「使用者授權」
      granted = true;

      musicBtn.textContent = "⏸ 暫停音樂";
      musicBtn.classList.add("playing");
      toast("背景音樂已啟用 🎶");
    } catch (e) {
      toast("請再點一次以啟用音樂 🎧");
    }
    return;
  }

  // 之後才進入真正的播放 / 暫停切換
  if (bgm.paused) {
    await bgm.play();
    musicBtn.textContent = "⏸ 暫停音樂";
    musicBtn.classList.add("playing");
    toast("繼續播放 🎶");
  } else {
    bgm.pause();
    musicBtn.textContent = "🔊 播放音樂";
    musicBtn.classList.remove("playing");
    toast("音樂已暫停 ⏸");
  }
});
