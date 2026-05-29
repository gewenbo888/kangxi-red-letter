import type { Bi } from "./lang";

const b = (en: string, zh: string): Bi => ({ en, zh });

/* ────────────────────────────  HERO  ──────────────────────────── */
export const hero = {
  kicker: b("A Qing dynasty in a globalizing world", "全球化中的清朝"),
  titleEn: "The Red Letter",
  titleZh: "康熙的红票",
  lead: b(
    "In the autumn of 1716 the Kangxi Emperor had a public letter printed on vermilion paper — in Chinese, Manchu, and Latin — and handed to European ships at Canton to carry home. It searched for the envoys he had sent to Europe and never heard from again. Those envoys were Jesuit missionaries. The emperor called them his own 钦差 — imperial commissioners.",
    "康熙五十五年九月（1716年秋），一封以汉文、满文、拉丁文三种文字印在朱红色纸上的公开信，由内务府发往广东，交给欧洲来的商船带回西洋。它在寻找康熙派往欧洲、却音讯全无的使者。那些使者，是来华的耶稣会传教士。皇帝称他们为自己的“钦差”。",
  ),
  standfirst: b(
    "Eighteen copies of the Red Letter survive in the world's great libraries. Not one is in China. The Qing's own official histories never mention it.",
    "红票今存世界各大图书馆共十八张，中国境内一张未存。大清官修史书中，对它只字未提。",
  ),
  cta1: b("Read the letter", "读这封信"),
  cta2: b("The argument", "全书的论点"),
  stats: [
    { k: b("Printed", "印制"), v: b("1716", "1716") },
    { k: b("Languages", "文字"), v: b("Chinese · Manchu · Latin", "汉 · 满 · 拉丁") },
    { k: b("Surviving copies", "存世") , v: b("18 — all abroad", "18 · 皆在海外") },
    { k: b("2019 hammer price", "2019拍价"), v: b("¥1.61 million", "161 万元") },
  ],
};

/* ────────────────────  THE RED LETTER ARTIFACT  ──────────────────── */
export const artifact = {
  title: b("The artifact", "这张红票"),
  intro: b(
    "Roughly 39 cm wide and 93 cm long, the Red Letter is not a brush-written edict but a printed broadsheet — issued as an open letter by Kangxi's Imperial Household Department, stamped with the seal of the Governor of Guangdong, and left deliberately unsealed so that any Westerner might carry a copy away. The West came to call it the “Red Manifesto.”",
    "红票宽约39厘米、长约93厘米，不是康熙亲笔谕旨，而是一份印刷品——由内务府以公开信形式印出，钤盖广东巡抚院印，且“书不封缄”，凡来华西洋人皆可多发带去。英文世界称之为 “Red Manifesto”。",
  ),
  textLabel: b("The Chinese text", "汉文部分"),
  // The authentic Chinese text of the Red Letter as reproduced in the book.
  bodyZh:
    "武英殿等处监修书官伊都立、王道化、赵昌等，字寄与自西洋来的众人。我等谨遵旨于康熙四十五年已曾差西洋人龙安国、薄贤士，四十七年差西洋人艾若瑟、陆若瑟，奉旨往西洋去了。至今数年，不但没有信来，所以难辨真假。又有乱来之信，因此与鄂罗斯的人又带信去，想是到去了。必竟我等差去人回时，事情都明白之后，方可信得。若是我等差去之人不回，无真凭据，虽有什么书信，总信不得。因此，唯恐书信不通，写此字，兼上西洋字刊刻，用广东巡抚院印，书不封缄，凡来的众西洋人，多发与带去。康熙五十五年九月十七日。",
  bodyEn:
    "From Idu-li, Wang Daohua, Zhao Chang and the others, supervisors of book-compilation at the Wuying Hall: a word addressed to all who have come from the West. In obedience to His Majesty's command, in the 45th year of Kangxi (1706) we dispatched the Westerners Antonio de Barros and Antoine de Beauvollier, and in the 47th year (1708) the Westerners Giuseppe Provana and José Raimundo de Arxó, who went to the West by imperial order. Several years have passed and no word has come from them, so the truth cannot be told from the false; and there have been wild, unreliable letters besides. We have therefore sent word also by way of the Russians, who have presumably arrived. In the end, only when the men we dispatched return, and the whole matter is made clear, can anything be believed. If the men we sent do not return and there is no true proof, then no letter, whatever it says, can be trusted. Fearing the channels of correspondence may fail, we have written this, had it cut in print together with the Western script, sealed it with the seal of the Governor of Guangdong, and left it unsealed — to be given freely to all Westerners who come, that they may carry it away. The 17th day of the 9th month, 55th year of Kangxi.",
  gloss: b(
    "The tone is plainly factual: Kangxi states that he sent two parties of envoys west, that none has returned with formal word, and that until they do he will trust no message. The phrase “when the whole matter is made clear” (事情明白之后) was, for two centuries, a riddle — because no Qing record explains what matter, or why an emperor wrote to Europe at all.",
    "文字很直白：康熙陈述自己派了两队人西去，至今无人正式回来，在他们回来之前他不会轻信任何消息。其中“事情明白之后”一语，曾困扰后人两个世纪——因为没有任何清代记录说明那是什么事，更不说一位皇帝为何要写信给欧洲。",
  ),
  envoysTitle: b("The four envoys", "被差去的四位"),
  envoysNote: b(
    "All four were Jesuit missionaries serving in China. Two crossed the Pacific via the Americas; two took the Indian Ocean route. Most died on the way. When the letter reached Europe, only Provana still lived — and he died on the voyage home. The Latin text names them simply as men sent by the emperor, with no title; but Provana's tombstone in Canton read “Tomb of the Imperial Commissioner, Lord Ai.”",
    "四人皆为在华耶稣会传教士。两人取道美洲横越太平洋，两人走印度洋航线，多半殁于途中。红票传至欧洲时，唯艾若瑟尚在人世——却在归途的船上去世。拉丁文译本只称他们是皇帝派出之人，未给名号；但艾若瑟在广州的墓碑上，刻的是“钦差艾公之墓”。",
  ),
  envoys: [
    { zh: "龙安国", en: "Antonio de Barros", nat: b("Portuguese", "葡萄牙"), route: b("Pacific / Americas route — perished in a storm sailing from Brazil to Europe.", "太平洋·美洲航线——自巴西赴欧途中遇风暴而殁。"), yr: "1706" },
    { zh: "薄贤士", en: "Antoine de Beauvollier", nat: b("French", "法国"), route: b("Pacific / Americas route — perished with de Barros at sea.", "太平洋·美洲航线——与龙安国同殁于海上。"), yr: "1706" },
    { zh: "艾若瑟", en: "Giuseppe Provana", nat: b("Italian", "意大利"), route: b("Indian Ocean route — reached Europe, received by the King of Portugal; died on the return voyage. Buried with imperial honors at Canton.", "印度洋航线——抵欧并受葡萄牙国王款待；归途病逝。康熙厚葬之于广州。"), yr: "1708" },
    { zh: "陆若瑟", en: "José Raimundo de Arxó", nat: b("Spanish", "西班牙"), route: b("Indian Ocean route — reached Europe and died there soon after.", "印度洋航线——抵欧不久病故。"), yr: "1708" },
  ],
};

/* ────────────────────  REDISCOVERY  ──────────────────── */
export const rediscovery = {
  title: b("How a forgotten broadsheet came back", "一张被遗忘的红票如何重见天日"),
  beats: [
    {
      yr: "1930",
      head: b("Three drafts in the Hall of Diligence", "懋勤殿里的三份草稿"),
      body: b(
        "Sorting palace materials after the dynasty's fall, the great Qing historian Chen Yuan found three Kangxi manuscripts in the Maoqin Hall beside the Qianqing Palace — among them a draft, in the emperor's own corrected hand, of the Red Letter's Chinese text. With no record in the Qing histories to guide him, Chen still pieced together, from a dozen related manuscripts and Western church sources, the outline of a fifteen-year correspondence between Kangxi and Rome.",
        "清亡后，史学大家陈垣在整理宫内文物时，于乾清宫旁的懋勤殿发现三份康熙手稿——其一正是红票汉字部分的草稿，上有康熙亲笔涂改。清史无载，陈垣却凭十余份相关手稿及西方教会材料，大致勾勒出康熙与罗马教廷长达十五年往来磋商的脉络。",
      ),
    },
    {
      yr: "1970s",
      head: b("Rolled up in an Oxford stack", "牛津书库里卷着的那一张"),
      body: b(
        "David Helliwell, who ran the Chinese section of Oxford's Bodleian Library, saw a Red Letter in the 1970s — rolled and tied to a board, with only a shelf-number; no one knew what it was. He opened it, found nothing to go on, and put it back exactly as it lay.",
        "牛津博德利图书馆中文部主管大卫·海里威，早在1970年代就见过一张红票——卷起来、与一块木板绑在一起，只有一个库存编号；无人知其来历。他打开看后毫无头绪，又原封不动放了回去。",
      ),
    },
    {
      yr: "1992 →",
      head: b("Eighteen copies, scattered across the world", "全球十八张，散落各处"),
      body: b(
        "A 1992 Paris exhibition let Helliwell place his Oxford scroll; on its back, a faint pencil note — “EDouce” — revealed it had been given by the collector Francis Douce and had lain unidentified for a century. He published the story online and messages came in from everywhere. Eighteen copies are now known — in Munich, Wolfenbüttel, Berlin, Oxford, London, Cambridge, Paris, Leiden, the Vatican, Stockholm, Boston, Indiana, Cornell, Tokyo, St. Petersburg, Glasgow. None in China.",
        "1992年巴黎一次中西印刷文物展，让海里威认出了牛津那张；其背面有极浅的铅笔字“EDouce”，说明它是收藏家法朗士·戴希所赠，已沉睡逾百年。他把经过发到网上，世界各地纷纷回信。今知存世十八张——分藏慕尼黑、沃尔芬比特尔、柏林、牛津、伦敦、剑桥、巴黎、莱顿、梵蒂冈、斯德哥尔摩、波士顿、印第安纳、康奈尔、东京、圣彼得堡、格拉斯哥。中国一张未存。",
      ),
    },
    {
      yr: "2019",
      head: b("¥1.61 million at auction", "拍场上的161万元"),
      body: b(
        "At a Beijing spring sale a Red Letter appeared as “The Kangxi Emperor's Edict to the Multitude of the West” — the first to surface in the Chinese-speaking world. Estimated at ¥700,000–800,000, it climbed to ¥1.61 million. Decades of scholarship had finally made its place in history legible.",
        "2019年北京春拍，一张红票以《康熙帝寄西洋众人谕》之名现身——这是华语地区首次出现。估价70万至80万元，最终以161万成交。近年中外史界的发掘，终于让它在历史中的位置渐渐清晰。",
      ),
    },
  ],
  copiesLabel: b("The 18 surviving copies", "存世十八张"),
  copies: [
    { lib: b("Bavarian State Library", "巴伐利亚州立图书馆"), city: b("Munich", "慕尼黑") },
    { lib: b("Herzog August Library (copy 1)", "赫尔佐格·奥古斯特图书馆（副本1）"), city: b("Wolfenbüttel", "沃尔芬比特尔") },
    { lib: b("Herzog August Library (copy 2)", "赫尔佐格·奥古斯特图书馆（副本2）"), city: b("Wolfenbüttel", "沃尔芬比特尔") },
    { lib: b("Berlin State Library — Prussian Cultural Heritage", "柏林国立图书馆 · 普鲁士文化遗产"), city: b("Berlin", "柏林") },
    { lib: b("Bodleian Library, Oxford", "牛津大学博德利图书馆"), city: b("Oxford", "牛津") },
    { lib: b("British Library", "大英图书馆"), city: b("London", "伦敦") },
    { lib: b("Cambridge University Library", "剑桥大学图书馆"), city: b("Cambridge", "剑桥") },
    { lib: b("Muban Foundation", "木班基金会"), city: b("London", "伦敦") },
    { lib: b("Bibliothèque nationale de France", "法国国家图书馆"), city: b("Paris", "巴黎") },
    { lib: b("Sinological Institute", "莱顿汉学研究所"), city: b("Leiden", "莱顿") },
    { lib: b("Vatican Apostolic Library", "梵蒂冈使徒书院"), city: b("Vatican City", "梵蒂冈城") },
    { lib: b("Royal Library", "皇家图书馆"), city: b("Stockholm", "斯德哥尔摩") },
    { lib: b("Ricci Institute Archives, Boston College", "利玛窦研究所档案馆·波士顿学院"), city: b("Boston", "波士顿") },
    { lib: b("Lilly Library, Indiana University", "印第安纳大学礼来图书馆"), city: b("Indiana", "印第安纳") },
    { lib: b("Cornell University Library", "康奈尔大学图书馆"), city: b("Ithaca", "康奈尔") },
    { lib: b("Private collection", "私人收藏"), city: b("Tokyo", "东京") },
    { lib: b("Russian National Library", "俄罗斯国家图书馆"), city: b("St. Petersburg", "圣彼得堡") },
    { lib: b("Hunterian Library, University of Glasgow", "格拉斯哥大学亨特图书馆"), city: b("Glasgow", "格拉斯哥") },
  ],
};

/* ────────────────────  THE PUZZLE  ──────────────────── */
export const puzzle = {
  title: b("The puzzle at the center", "核心的疑问"),
  lead: b(
    "Read the letter and the questions follow at once. Why would the emperor of the Qing send Westerners as his envoys — and send two parties of them? Why would he trust foreign priests with his most sensitive business of state?",
    "读过红票，疑问立刻接踵而来。大清皇帝为何要派洋人做自己的使者，而且派了两队？他为何把最敏感的国家事务托付给外国神父？",
  ),
  questions: [
    b("Most missionaries held no official rank, yet they came and went in the Forbidden City and attended the emperor in the inner court — a privilege that made ranking ministers envious. How?",
      "大部分传教士并无官衔，却能出入紫禁城、侍奉皇帝于内廷——这是令朝臣艳羡的特权。他们凭什么？"),
    b("When the Qing negotiated its border with Russia, the actual negotiators of the 1689 Treaty of Nerchinsk were two Jesuits, speaking Latin, defending Qing interests more fiercely than the Manchus themselves.",
      "中俄边界谈判中，1689年《尼布楚条约》的实际谈判代表竟是两位耶稣会士，他们说着拉丁语，捍卫清朝利益比满人还要强硬。"),
    b("On Provana's tomb the emperor wrote 钦差 — imperial commissioner. What relationship lets a Chinese emperor make a European priest his commissioner abroad?",
      "康熙在艾若瑟墓碑上题“钦差”二字。是怎样一种关系，能让中国皇帝把一位欧洲神父当作出使海外的钦差？"),
  ],
  hinge: b(
    "Earlier scholars answered: Kangxi kept the missionaries close because he was curious about Western science and they were useful to him. Sun Litian argues this reverses cause and effect.",
    "以往的研究者回答说：康熙留传教士在身边，是因为他对西学好奇、传教士对他有用。孙立天认为，这把先后关系颠倒了。",
  ),
};

/* ────────────────────  THESIS  ──────────────────── */
export const thesis = {
  title: b("The argument", "全书的论点"),
  sub: b(
    "Four reversals run through the book — each turning a familiar story inside out.",
    "全书贯穿着四个翻转——每一个都把一段熟悉的旧说翻了个面。",
  ),
  pillars: [
    {
      n: "01",
      head: b("Trust came before interest", "先有信任，后有兴趣"),
      body: b(
        "To be near an emperor for years, the precondition has always been trust, not usefulness. Interest is born of contact. Kangxi could not have wanted Western learning out of thin air. The order runs: he trusted the missionaries first; that trust brought contact; contact let them teach him; only then did he find Western knowledge interesting and grasp its uses.",
        "能长时间接触皇帝，先决条件从来是信任，而非用处。兴趣源自接触，康熙对西学的兴趣不可能凭空产生。先后顺序应是：康熙先信任传教士，才有接触，他们才有机会施教；学了之后，他才对西学发生兴趣、理解其用处。",
      ),
    },
    {
      n: "02",
      head: b("They entered as bondservants, not officials", "他们以奴才身份进入，而非官员"),
      body: b(
        "The door into the inner court was not the bureaucracy but the household. The first missionaries arrived as war captives — bondservants (奴才 / 包衣) attached to the Tong (佟) clan, Kangxi's maternal family, and later to the Imperial Household Department. In Manchu society a bondservant's standing was set not by the lowly word but by whose household he served. To be the emperor's man was an enviable place to stand.",
        "进入内廷的门，不是官僚体系，而是“家”。最早的传教士以战俘身份到来——成为佟氏家族（康熙母族）、后归内务府的奴才（包衣）。在满人社会，奴才的地位不取决于“奴”这个字，而取决于主子是谁。做皇帝家的奴才，是一种令人艳羡的身份。",
      ),
    },
    {
      n: "03",
      head: b("There was no clash of civilizations", "并不存在文明的冲突"),
      body: b(
        "The conflict that mattered was internal to Catholicism — the Chinese Rites Controversy — not between China and the West. The missionaries themselves, who had lived across many cultures, found China unusually open; their worry was that the Chinese learned Western science too fast. Christianity entered the inland “market” of belief easily, where it could not enter Tibet's. To read this history as a culture-clash is to project a later defeat backward.",
        "真正的冲突在天主教内部——中国礼仪之争——而非中西之间。曾遍历各地文化的传教士，认为中国异乎寻常地包容；他们担心的，是中国人学西方科学学得太快。基督教作为一款“信仰产品”能轻易进入内地的市场，却进不了西藏。把这段历史读成文明冲突，是把后来的失败倒投回去。",
      ),
    },
    {
      n: "04",
      head: b("History turned on contingency, not law", "历史转于偶然，而非规律"),
      body: b(
        "The enterprise did not have to end. It ended because Kangxi died suddenly in 1722 and Yongzheng's contested succession led him to ban Christianity — court politics, not cultural destiny. With the personal channel cut, China missed the decisive eighteenth century of the scientific revolution, just as algebra and calculus were arriving. A defense of the individual and the accidental against the seductions of “big history.”",
        "事业本不必终结。它终结，是因为康熙1722年骤然去世、雍正在争位之后禁了教——是宫廷政治，而非文化的宿命。私人渠道一断，中国便错过了科学革命中决定性的十八世纪，恰在代数与微积分到来之际。这是对个体与偶然的辩护，以抗衡“大历史”的诱惑。",
      ),
    },
  ],
  flow: {
    title: b("Trust → contact → instruction → interest", "信任 → 接触 → 施教 → 兴趣"),
    nodes: [
      b("Trust", "信任"),
      b("Contact", "接触"),
      b("Instruction", "施教"),
      b("Interest", "兴趣"),
      b("Use", "用处"),
    ],
    caption: b(
      "The conventional account reads this chain backwards, beginning with the emperor's “interest.” The book restores the order.",
      "常见的叙述把这条链条读反了，从皇帝的“兴趣”说起。本书把顺序还原。",
    ),
  },
};

/* ────────────────────  THREE PARTS / SEVEN CHAPTERS  ──────────────────── */
export const parts = [
  {
    n: b("Part I", "第一部分"),
    title: b("Westerners enter the Qing circle of power", "进入清朝权贵圈的西洋人"),
    blurb: b(
      "How war captives became the emperor's household men — through cannon, through the Tong clan, through a calendar feud, and through a treaty with Russia.",
      "战俘如何变成皇帝的家里人——经由大炮、佟氏家族、一桩历法之争，以及一纸对俄条约。",
    ),
    chapters: [
      {
        no: b("Ch. 1", "第一章"),
        title: b("The Tong family's bondservants", "佟家的奴才"),
        body: b(
          "Captured in the Ming–Qing wars, the Jesuits Buglio and Magalhães passed as bondservants from prince Hooge to Tong Tulai — head of the clan that produced Kangxi's mother. The thread that bound the Manchus to Westerners was the cannon: the Portuguese “red-coat” artillery that had killed Nurhaci's hopes was exactly what the Tong-led Chinese Banners were built to master. Priests, gunfounders, and the Han Banners rose together.",
          "明清战乱中被俘的耶稣会士利类思与安文思，奴籍由肃王豪格转到佟图赖名下——佟氏正是康熙母亲的家族。把满人与西洋人系在一起的，是大炮：曾重创努尔哈赤的葡式“红衣大炮”，正是佟氏统领的汉军旗要去掌握的利器。神父、铸炮匠与汉军旗，一同崛起。",
        ),
        scenes: [
          b("In Manchu eyes a bondservant's rank came from his master — to belong to the emperor's household was an asset, not a stigma.", "在满人眼中，奴才的高下取决于主子——做皇家的奴才是资本，而非耻辱。"),
          b("Adam Schall, already an official in Beijing, dared not shelter the two captive priests — the law on harboring runaways was severe.", "已在京做官的汤若望，不敢收留这两名战俘神父——窝藏逃奴之法极严。"),
        ],
      },
      {
        no: b("Ch. 2", "第二章"),
        title: b("Missionaries in the Manchu–Han struggle", "满汉之争中的传教士"),
        body: b(
          "Adam Schall ran the Astronomical Bureau until the anti-Christian official Yang Guangxian brought the “Calendar Case” (历狱) — a prosecution entangled with fortune-telling and Manchu–Han factional lines. Schall was condemned; the cause survived. Sun reads the episode not as proof of Chinese hostility to science but as a contest over who would hold a technical office at court.",
          "汤若望执掌钦天监，直到反教官员杨光先掀起“历狱”——一桩纠缠着算命与满汉派系的诉讼。汤若望获罪，事业却幸存。孙立天认为，这桩公案不是中国仇视科学的证据，而是一场关于谁来执掌朝廷技术之职的角力。",
        ),
        scenes: [
          b("Yang Guangxian, a marginal figure in his own day, became a star only to later theorists who needed an anti-Christian voice.", "杨光先在当时是末流人物，只因后世理论需要一个反教的声音，才被捧成时代代表。"),
          b("Calendars and eclipse prediction were sovereign technologies — to mis-predict the heavens was to lose the Mandate's instrument.", "历法与日食预报是关乎主权的技术——推算失误，便是失去了天命的工具。"),
        ],
      },
      {
        no: b("Ch. 3", "第三章"),
        title: b("From the fall of Oboi to the Treaty of Nerchinsk", "从铲除鳌拜到《尼布楚条约》谈判"),
        body: b(
          "After the boy emperor seized the regent Oboi in 1669, Ferdinand Verbiest rose to indispensability — casting cannon, building astronomical instruments, and opening the world to Kangxi. In 1689 the Jesuits Pereira and Gerbillon negotiated the Treaty of Nerchinsk for the Qing in Latin. The treaty was signed in Latin, Manchu, and Russian — with no Chinese. Peter the Great, furious that Jesuits had served “heretics,” banned the order from Russia.",
          "1669年少年天子智擒鳌拜后，南怀仁渐成不可或缺之人——铸炮、造仪器，并向康熙打开了世界。1689年，耶稣会士徐日升与张诚以拉丁语为清朝谈成《尼布楚条约》。条约以拉丁、满、俄三文签署，没有汉文。彼得大帝因耶稣会士竟为“异教徒”效力而震怒，下令禁止该会进入俄国。",
        ),
        scenes: [
          b("Verbiest's traction designs and a steam-carriage sketch sat beside Newton's 1688 steam-carriage idea — the same questions, two ends of Eurasia.", "南怀仁的牵引设计与蒸汽车构想，与牛顿1688年的蒸汽车设想并置——同样的问题，亚欧大陆的两端。"),
          b("The Russians were astonished: the priests defended the Qing more stubbornly than Manchu envoys had.", "俄方惊讶地发现：神父们捍卫清朝，比满人使者还要强硬。"),
        ],
      },
      {
        no: b("Ch. 4", "第四章"),
        title: b("People of the Imperial Household", "内务府的人"),
        body: b(
          "In 1692, after the treaty, an Edict of Toleration legalized Christianity — engineered quietly by the powerful minister Songgotu. The missionaries were not ministers but household men of the 内务府, the emperor's private apparatus. From inside it they introduced China to Europe and Europe to China — a two-way exchange, with Kangxi having Western books translated into Manchu for his banner youth.",
          "1689年条约之后，1692年的容教诏书使天主教合法化——这背后是权臣索额图的暗中运作。传教士不是朝廷大臣，而是内务府的家里人，是皇帝的私人机构。在其内部，他们把中国介绍给欧洲、把欧洲介绍给中国——一种双向交流，康熙还命人将西书译成满文，供八旗子弟研习。",
        ),
        scenes: [
          b("To be of the Household meant access to the emperor's person — and printed permits (印票) bearing the Household's seal.", "归内务府，意味着能面圣——并持有钤盖内务府印的印票。"),
          b("Kangxi adjudicated a brawl among Westerners by personal edict — the act of a head of household, not a court of law.", "康熙曾亲下谕旨过问西洋人打架案——这是一家之主的举动，而非官府断案。"),
        ],
      },
    ],
  },
  {
    n: b("Part II", "第二部分"),
    title: b("The Red Letter and Sino-Western exchange", "红票与中西交往"),
    blurb: b(
      "A pope's decree, a legate's defiance, a system of permits, and an emperor who waited fourteen years for an answer from Europe.",
      "一道教皇禁约、一位特使的抗命、一套领票制度，以及一位为欧洲的回音等了十四年的皇帝。",
    ),
    chapters: [
      {
        no: b("Ch. 5", "第五章"),
        title: b("The papal legation and the emperor's Western commissioners", "教皇使团和康熙派出的洋钦差"),
        body: b(
          "In 1704 Pope Clement XI forbade Catholic converts to take part in Chinese rites — ancestor tablets, incense, homage to Confucius. When the legate Tournon arrived, Kangxi received him not as a state embassy but as family — a relative of his household men, handled entirely by the Imperial Household. To test Rome's grounds he examined Bishop Maigrot in person. Then he created the permit (领票) system: missionaries who would stay in China for life received a ticket; and he sent his own commissioners west.",
          "1704年，教皇克莱孟十一世禁止教徒参与中国礼仪——祖先牌位、上香、祭孔。特使多罗到来时，康熙不以国家使团相待，而以“家”相待——把他当作家奴的亲戚，全程由内务府包办。为查明罗马的依据，康熙亲自面试颜珰主教。随后他设立“领票”制度：愿在华终老的传教士领票为凭；同时，他派出了自己的洋钦差。",
        ),
        scenes: [
          b("Kangxi first assumed the legate had come to settle a quarrel between the French and Portuguese Jesuits — “a hard thing, to judge a family's affairs.”", "康熙起初以为特使是来调解法、葡耶稣会士的内讧——“清官难断家务事”。"),
          b("The permit declared the holder a Westerner who “would never return to the West” and had been received in audience — a household credential, not an office.", "印票写明持票者是“永不复回西洋”、曾赴京陛见的西洋某国人——是家中的凭据，而非官职。"),
        ],
      },
      {
        no: b("Ch. 6", "第六章"),
        title: b("Peter the Great's mission and a new papal legation", "彼得大帝使团和教皇新使团"),
        body: b(
          "When the legate Tournon publicly forbade missionaries to take Kangxi's permit, the emperor's patience held for fourteen years. He printed the Red Letter — his open letter to Europe — and sent word even via the Russians. A second papal legation came; Peter the Great's embassy came. Kangxi waited for the one answer that would tell him whether his envoys lived, and whether Rome had heard him.",
          "当特使多罗公开禁止传教士领康熙的票，皇帝的耐心维持了十四年。他印出红票——给欧洲的公开信——甚至托俄罗斯人带信。教皇第二个使团来了，彼得大帝的使团也来了。康熙在等那唯一的回音：他派出的人是否还活着，罗马是否听见了他。",
        ),
        scenes: [
          b("Provana's tombstone likened him to the Han envoy Su Wu — thirteen years detained abroad, faithful in returning to report.", "艾若瑟的墓志铭比之《汉书·苏武传》——“滞留海外十三载”，“坚为复命”。"),
          b("The emperor's open letter, unsealed and freely given, was a sovereign reaching past the Church to Europe at large.", "这封“书不封缄”、广为发放的公开信，是一位君主越过教会，直接面向整个欧洲。"),
        ],
      },
    ],
  },
  {
    n: b("Part III", "第三部分"),
    title: b("Silence after the glory", "荣耀后的沉寂"),
    blurb: b(
      "Not a culture closing its doors, but a succession closing a channel: why Yongzheng banned the faith.",
      "不是一种文化关上了门，而是一次皇位更替断了一条渠道：雍正为何禁教。",
    ),
    chapters: [
      {
        no: b("Ch. 7", "第七章"),
        title: b("Yongzheng's contested succession and the ban", "雍正争位与禁教"),
        body: b(
          "Kangxi died suddenly in 1722; the contested accession of his fourth son brought a new household and new men. Within a year Yongzheng — a serious Buddhist layman, forty-five and fully formed, whom the missionaries had never cultivated — expelled them from the Imperial Household and then banned Christianity. Sun ties the ban to the succession struggle: the missionaries had bet on the deposed heir-apparent and on other princes, and were left on the losing side. Stripped of Household status, they were reduced to fortune-tellers with telescopes.",
          "1722年康熙骤崩；皇四子在争议中继位，带来了新的“家”与新的人。不到一年，雍正——一位严肃的佛教居士，登基时已四十五岁、心性早定，传教士从未着力结交——先把他们逐出内务府，继而禁教。孙立天将禁教与争位相系：传教士押注于被废的太子及其他皇子，最终落在了输家一边。失去内务府身份后，他们不过是一群带着望远镜的术士。",
        ),
        scenes: [
          b("On the Buddha's birthday in 1727, Yongzheng praised Buddhism and dismissed the very idea of a “Lord of Heaven” before his assembled court.", "1727年佛诞日，雍正在朝堂上当众褒佛，并从根本上否定“天主”之说。"),
          b("Even after the ban, no missionary blamed a clash of cultures — they waited, as Verbiest's generation had, for the next turn of court favor. It never came: Europe dissolved the Jesuits in 1773.", "即便禁教之后，无一传教士归咎于文化冲突——他们像南怀仁那一代一样，等待宫廷风向再次转变。那一刻没有到来：1773年，欧洲解散了耶稣会。"),
        ],
      },
    ],
  },
];

/* ────────────────────  DRAMATIS PERSONAE  ──────────────────── */
export const personae = {
  title: b("Dramatis personae", "人物"),
  sub: b("The men through whom an empire and a continent touched.", "一个帝国与一个大陆借以相触的人。"),
  groups: [
    {
      group: b("Sovereigns", "君主"),
      people: [
        { zh: "康熙", en: "The Kangxi Emperor", life: "1654–1722", note: b("Second Qing emperor in Beijing; reigned 61 years. Studied mathematics with the Jesuits in the inner court; made missionaries his commissioners; read by Leibniz and Voltaire as a model of enlightened rule.", "在京第二位清帝，在位六十一年。在内廷随耶稣会士学数学；以传教士为钦差；被莱布尼茨、伏尔泰视为开明专制的典范。"), accent: "gold" },
        { zh: "雍正", en: "The Yongzheng Emperor", life: "1678–1735", note: b("Kangxi's fourth son. A devout Buddhist layman; banned Christianity in his first year and expelled the missionaries from the Imperial Household.", "康熙第四子。虔诚的佛教居士；登基首年即禁教，并将传教士逐出内务府。"), accent: "lacquer" },
        { zh: "顺治", en: "The Shunzhi Emperor", life: "1638–1661", note: b("First Qing emperor in Beijing; received the captive Jesuits Buglio and Magalhães and favored Adam Schall.", "在京首位清帝；接纳战俘神父利类思、安文思，并优容汤若望。"), accent: "gold" },
      ],
    },
    {
      group: b("The Jesuits", "耶稣会士"),
      people: [
        { zh: "汤若望", en: "Adam Schall von Bell", life: "1592–1666", note: b("German. Head of the Astronomical Bureau; taught gunnery; condemned in the Calendar Case.", "德国人。掌钦天监；授炮术；历狱中获罪。"), accent: "jade" },
        { zh: "南怀仁", en: "Ferdinand Verbiest", life: "1623–1688", note: b("Flemish. Cast Kangxi's cannon, rebuilt the observatory, and brought the emperor the world. Indispensable.", "弗拉芒人。为康熙铸炮、重建观象台，把世界带给皇帝。功不可没。"), accent: "jade" },
        { zh: "徐日升", en: "Tomé Pereira", life: "1645–1708", note: b("Portuguese. Musician and negotiator of the Treaty of Nerchinsk; 34 years at Kangxi's side.", "葡萄牙人。通音律，《尼布楚条约》谈判者；侍康熙三十四年。"), accent: "jade" },
        { zh: "张诚", en: "Jean-François Gerbillon", life: "1654–1707", note: b("French “King's Mathematician”; co-negotiator at Nerchinsk; tutored Kangxi in geometry.", "法国“国王数学家”；尼布楚谈判者之一；授康熙几何。"), accent: "jade" },
        { zh: "傅圣泽", en: "Jean-François Foucquet", life: "1665–1741", note: b("French. Taught Kangxi the new algebra, using the cyclical characters in place of letters.", "法国人。以天干地支代替字母，向康熙讲授新代数。"), accent: "jade" },
        { zh: "郎世宁", en: "Giuseppe Castiglione", life: "1688–1766", note: b("Italian painter who served Kangxi, Yongzheng, and Qianlong; waited 40 years for toleration that never returned.", "意大利画家，历康雍乾三朝；等候解禁四十年，终未等到。"), accent: "azure" },
        { zh: "金尼阁", en: "Nicolas Trigault", life: "1577–1628", note: b("Brought 7,000 European books to China in 1620, including Copernican proofs; later took his own life over a translation.", "1620年携七千册欧洲书籍入华，内含哥白尼日心说之证明；后因一处译名自尽。"), accent: "azure" },
      ],
    },
    {
      group: b("Romans & rivals", "罗马与对手"),
      people: [
        { zh: "克莱孟十一世", en: "Pope Clement XI", life: "1649–1721", note: b("Forbade Chinese rites in 1704 and sent two legations to China.", "1704年禁中国礼仪，两度遣使来华。"), accent: "lacquer" },
        { zh: "多罗", en: "Maillard de Tournon", life: "1668–1710", note: b("Papal legate whose defiance over the permit hardened the standoff.", "教皇特使，因领票之争公然抗命，使僵局加剧。"), accent: "lacquer" },
        { zh: "颜珰", en: "Charles Maigrot", life: "1652–1730", note: b("Bishop and Sorbonne doctor; his 1693 decree against the rites Kangxi examined him over in person.", "主教、索邦神学院院士；其1693年反礼仪布告，康熙曾亲自面试他。"), accent: "lacquer" },
      ],
    },
    {
      group: b("Chinese officials & scholars", "中国官员与学人"),
      people: [
        { zh: "索额图", en: "Songgotu", life: "1636–1703", note: b("Powerful minister, the heir-apparent's great-uncle; quietly secured the Edict of Toleration.", "权臣，太子叔祖；暗中促成容教诏书。"), accent: "gold" },
        { zh: "杨光先", en: "Yang Guangxian", life: "1597–1669", note: b("Brought the Calendar Case against the Jesuits. Marginal in his day; magnified by later conflict-theorists.", "掀起历狱，攻讦耶稣会士。当时末流，却为后世冲突论者所放大。"), accent: "lacquer" },
        { zh: "薛凤祚", en: "Xue Fengzuo", life: "1600–1680", note: b("Among the first Chinese to master logarithms and trigonometry; applied them to river control. A figure of synthesis, rarely remembered.", "最早通晓对数、三角的中国人之一，以之治水。汇通之人，却罕被提及。"), accent: "jade" },
        { zh: "明安图", en: "Ming Antu", life: "1692–1763", note: b("Mongol bannerman who, from a Jesuit's series, proved the Catalan numbers — a century before Catalan.", "蒙古旗人，从传教士带来的级数出发，推证卡塔兰数——早卡塔兰一百年。"), accent: "jade" },
        { zh: "樊守义", en: "Fan Shouyi", life: "1682–1753", note: b("Chinese disciple who traveled Europe with Provana and brought his coffin home to Canton.", "中国弟子，随艾若瑟游历欧洲，守其棺木归抵广州。"), accent: "azure" },
      ],
    },
  ],
};

/* ────────────────────  TIMELINE  ──────────────────── */
export const timeline = {
  title: b("A hundred years, and then the silence", "一百年，及其后的沉寂"),
  sub: b("From the founding of the Jesuits to the dissolution of the order — with the Red Letter at its hinge.", "自耶稣会成立，至该会被解散——红票正处于枢纽。"),
  events: [
    { yr: "1540", t: b("The Society of Jesus is founded in Europe, charged with carrying the faith worldwide.", "耶稣会在欧洲成立，立志将信仰传遍世界。") },
    { yr: "1620", t: b("Trigault lands 7,000 European books in China, including the newest science.", "金尼阁运七千册欧洲书籍入华，含当时最新的科学。") },
    { yr: "1644–45", t: b("The Ming–Qing transition; missionaries choose sides amid the war.", "明清易代；战乱中传教士各择其主。") },
    { yr: "1664–69", t: b("The Calendar Case: Yang Guangxian's prosecution of Schall.", "历狱：杨光先讦告汤若望。") },
    { yr: "1669", t: b("The young Kangxi seizes the regent Oboi and takes power.", "少年康熙智擒鳌拜，亲掌大权。") },
    { yr: "1689", t: b("The Jesuits negotiate the Treaty of Nerchinsk for the Qing, in Latin.", "耶稣会士以拉丁语为清朝谈成《尼布楚条约》。") },
    { yr: "1692", t: b("The Edict of Toleration legalizes Christianity in China.", "容教诏书使天主教在华合法。") },
    { yr: "1704", t: b("Pope Clement XI forbids converts to take part in Chinese rites.", "教皇克莱孟十一世禁教徒参与中国礼仪。") },
    { yr: "1705–06", t: b("The legate Tournon arrives; Kangxi institutes the permit (领票) system.", "特使多罗来华；康熙设立领票制度。") },
    { yr: "1706 / 1708", t: b("Kangxi dispatches two parties of Jesuit envoys to Europe.", "康熙两度派耶稣会士出使欧洲。") },
    { yr: "1716", t: b("The Red Letter is printed and sent to Europe by sea.", "红票印成，由海路发往欧洲。") },
    { yr: "1720", t: b("A second papal legation reaches China.", "教皇第二个使团抵华。") },
    { yr: "1722", t: b("Kangxi dies suddenly; Yongzheng accedes amid a contested succession.", "康熙骤崩；雍正在争位中继位。") },
    { yr: "1724", t: b("Yongzheng bans Christianity; missionaries confined to technical work in the capital.", "雍正禁教；传教士仅余京城技术之役。") },
    { yr: "1773", t: b("Rome dissolves the Society of Jesus. The Beijing fathers lose their support.", "罗马解散耶稣会。北京神父失去后援。") },
    { yr: "2011", t: b("David Helliwell publishes the rediscovery; 18 surviving copies are counted.", "海里威发布重发现经过；存世红票统计为十八张。") },
    { yr: "2019", t: b("A Red Letter sells in Beijing for ¥1.61 million — the first in the Chinese-speaking world.", "一张红票在北京以161万元成交——华语地区首见。") },
  ],
};

/* ────────────────────  RITES CONTROVERSY  ──────────────────── */
export const rites = {
  title: b("The conflict that was real — and where it lay", "真正的冲突——及其所在"),
  lead: b(
    "For more than a century, Catholics disagreed over a single question: were the Chinese rites — ancestor tablets, incense, homage to Confucius — religious idolatry, or civil custom a convert could keep? This was the Chinese Rites Controversy. Crucially, it was an argument inside the Church, not between China and the West.",
    "一个多世纪里，天主教内部就一个问题争执不下：中国的礼仪——祖先牌位、上香、祭孔——究竟是宗教偶像崇拜，还是教徒可以保留的世俗习俗？这就是中国礼仪之争。关键在于：它是教会内部之争，而非中西之争。",
  ),
  sideA: {
    head: b("Compatible — civil custom", "可容——世俗习俗"),
    who: b("Much of the Jesuit mission, with Kangxi's endorsement", "多数在华耶稣会士，得康熙背书"),
    points: [
      b("Honoring Confucius expresses reverence for a teacher, not worship of a god.", "祭孔是尊师重道，而非崇拜神明。"),
      b("Ancestor tablets and incense are acts of remembrance (慎终追远), in harmony with Catholic piety.", "祖先牌位与香火是慎终追远，与天主教虔敬相通。"),
      b("Rome itself respected Confucius; the rites need not be forbidden.", "罗马亦敬孔子；礼仪不必禁绝。"),
    ],
  },
  sideB: {
    head: b("Incompatible — idolatry", "不可容——偶像崇拜"),
    who: b("The Dominicans and some Jesuits; affirmed by the Pope", "多明我会及部分耶稣会士；为教皇所采"),
    points: [
      b("Many who venerate Confucius also pray to him for success — that is worship of another.", "许多祭孔者亦向其祈求功名——这便是向他者祈祷。"),
      b("Whether ancestor rites contain petitions for protection is impossible to settle.", "祖先之祭是否含祈福之意，难以厘清。"),
      b("A baptized convert must hold one God only — and pray to no other.", "受洗者心中只能有一位神，不得再祈他者。"),
    ],
  },
  verdict: b(
    "Clement XI forbade the rites in 1704; Kangxi, finding a foreigner presuming to judge Chinese custom, made it his own affair. The standoff hardened — but over a Church's internal definitions, not an incompatibility of civilizations. As Kangxi's correspondents put it, even in Europe the Church held Confucius in full respect.",
    "1704年克莱孟十一世禁礼仪；康熙见一外人竟敢裁断中国习俗，遂将此事当作自己的事。僵局加剧——但争的是教会内部的界定，而非文明之不可调和。正如康熙的通信者所言，即使在欧洲，教会对孔子也满怀敬意。",
  ),
};

/* ────────────────────  ALGEBRA / SCIENCE  ──────────────────── */
export const algebra = {
  title: b("The emperor reads algebra", "皇帝读代数"),
  lead: b(
    "One Kangxi edict is endlessly quoted to prove he obstructed Western science: he calls the new algebra “mediocre” and “laughable.” Read whole, it shows the opposite — a sixty-eight-year-old emperor studying a brand-new subject daily with his sons, and ordering the missionaries to translate it properly.",
    "有一道康熙谕旨被反复引用，用以证明他阻碍西学：他评点新代数“平平”“可笑”。可整段读来，意思恰恰相反——一位六十八岁的皇帝每日与皇子一同研读这门全新学科，并命传教士把它重新译清楚。",
  ),
  quoteZh:
    "朕自起身以来，每日同阿哥等察阿尔巴拉新法，最难明白。他说比旧法易，看来比旧法愈难……尔将此上谕抄出并此书发到京里去，着西洋人共同细察，将不通的文章一概删去。",
  quoteEn:
    "“Since I set out I have, each day, examined with the princes the new method of Algebra — most hard to understand. They say it is easier than the old method; it looks harder… Copy out this edict and send the book to the capital; have the Westerners examine it together and strike out whatever does not read clearly.”",
  points: [
    b("“Al-bara” is Algebra — from Al-Khwārizmī, the 9th-century Arab founder. To Kangxi's missionaries it was a new subject too; Foucquet, teaching it, replaced letters with the cyclical characters.", "“阿尔巴拉”即 Algebra——源自9世纪阿拉伯人花拉子密。对康熙身边的传教士，它同样是新东西；授课的傅圣泽以天干地支代替字母。"),
    b("Newton (1643–1727) and Kangxi (1654–1722) were contemporaries. Kangxi's reign sat on the very eve of the scientific revolution, just as algebra and calculus became its decisive tools.", "牛顿（1643–1727）与康熙（1654–1722）基本同代。康熙一朝正处科学革命爆发前夕，恰逢代数与微积分成为其决定性工具之际。"),
    b("What Kangxi could not yet see — what Europe also took a century to digest — was why one computes with letters at all. His complaint was the same as Europe's.", "康熙一时未能领会的——欧洲同样消化了上百年——是为何要用字母演算。他的困惑，与当时欧洲人的困惑一样。"),
    b("He coined the Chinese terms for “unknown” (元), “degree” (次), and “root” (根) — and asked, near the end of his life, for any new method of extracting roots.", "“元”“次”“根”等术语皆出自康熙的翻译——他临终前还在追问有无求根的新法。"),
  ],
  close: b(
    "Anyone reading this source without a thesis to defend, the book says, would marvel at how hard the old emperor worked at his mathematics.",
    "本书说：任何人若不是先入为主要论证什么，读到这段史料，都会感叹康熙学数学之用功。",
  ),
};

/* ────────────────────  AFTERWORD / METHOD  ──────────────────── */
export const method = {
  title: b("Against “big history”", "反对“大历史”"),
  lead: b(
    "The afterword is the book's quiet manifesto. Histories of the mission, Sun observes, almost all begin from the known ending — the enterprise's brilliance under Kangxi and its later collapse — and then comb the past for whatever proves a chosen theory. The earliest answer was Chinese xenophobia; its successor, since the 1980s, was the clash of cultures, most famously Jacques Gernet's China and the Christian Impact.",
    "跋是全书安静的宣言。孙立天指出，关于这段传教史的书写，几乎都从已知的结局出发——传教事业在康熙朝的璀璨与其后的陨落——再到历史中搜罗能印证既定理论的材料。最早的答案是“中国排外”；其继任者，自1980年代起，是“文化冲突”，最著名的是谢和耐的《中国与基督教》。",
  ),
  cards: [
    {
      head: b("The theories run backward", "理论是倒着跑的"),
      body: b(
        "Both xenophobia and culture-clash presuppose that Christianity was banned because of a cultural problem, then mine the record for conflict. They are interested only in friction — which is why a marginal figure like Yang Guangxian becomes a star, while figures of synthesis vanish.",
        "排外论与冲突论都预设了基督教因文化问题而被禁，再到史料中找冲突。它们只对摩擦感兴趣——所以末流人物杨光先成了明星，而汇通之人却消失了。",
      ),
    },
    {
      head: b("The vanished figures of synthesis", "被抹去的汇通之人"),
      body: b(
        "Xue Fengzuo brought logarithms to river-control; Ming Antu proved the Catalan numbers a century early. They are barely named in modern histories of the period — for the simple reason that there was no clash in them, only convergence.",
        "薛凤祚以对数治水；明安图早一百年推证卡塔兰数。他们在现当代书写的清史中几乎无名——原因很简单：他们身上没有冲突，只有汇通。",
      ),
    },
    {
      head: b("Two acts of judgment", "历史的两次评判"),
      body: b(
        "History should be judged at least twice: by what its participants felt at the time, and by later context. The second must not erase the first. Yang Guangxian's writings drew no echo in his own day — that is the historical fact; their later revival belongs to another history, a matter of “reception.”",
        "历史最少有两次评判：当时人的主观感受，与后来人结合上下文的评判。后者不能抹去前者。杨光先的著述在当时无人响应——这是历史事实；其后世的复兴属于另一段历史，是“接受”的问题。",
      ),
    },
    {
      head: b("The individual and the accident", "个体与偶然"),
      body: b(
        "The hunt for laws of history, inherited from 18th–19th-century thinkers who envied physics, drives historians toward abstract “big history” and away from living individuals and their contingencies. Trigault's suicide, Kangxi's chill caught hunting, a pandemic in 2020 — the accidental shapes the record. There may be no law to summarize at all.",
        "对历史规律的追寻，承自18—19世纪艳羡物理学的思想家，使史家偏爱抽象的“大历史”，而远离活生生的个体及其偶然。金尼阁的自尽、康熙打猎染上的风寒、2020年的一场疫情——偶然塑造着历史。也许，根本没有什么规律可供总结。",
      ),
    },
  ],
  pull: b(
    "“Perhaps all the historian need do is dig out the stories and the details that actually happened.”",
    "“史家要做的，也许就是把发生过的故事和细节挖掘出来就好。”",
  ),
};

/* ────────────────────  ABOUT  ──────────────────── */
export const about = {
  title: b("About the book", "关于本书"),
  body: b(
    "《康熙的红票：全球化中的清朝》 (The Red Letter of Kangxi: The Qing Dynasty in a Globalizing World) is the historian Sun Litian's first Chinese monograph, the fruit of fifteen years' study from leaving China in 2004 to his doctorate in 2019. Drawing on Manchu palace archives, Jesuit correspondence, and the survivng Red Letters themselves, it retells a familiar story — Jesuits at the Qing court — from inside the household relationships that made it possible, and refuses the comfortable verdict of a clash of civilizations.",
    "《康熙的红票：全球化中的清朝》是历史学者孙立天的第一部中文专著，凝结了他自2004年出国、至2019年获博士学位的十五年功夫。书中取材满文宫廷档案、耶稣会士书信，以及存世红票本身，从使这一切成为可能的“家”的关系内部，重述了一个人们熟知的故事——耶稣会士在清廷——并拒绝“文明冲突”这一安逸的判词。",
  ),
  note: b(
    "This site is an independent, bilingual reading guide to the book — a study companion, not a substitute for it. Quotations are rendered from the text; translations are the site's own.",
    "本站是对该书的独立双语导读——是研习的伴读，而非替代。引文转录自原书，英译为本站所作。",
  ),
  credit: b("Part of the Psyverse · 隶属 Psyverse", "隶属 Psyverse"),
};

/* ────────────────────  NAV  ──────────────────── */
export const nav = [
  { id: "letter", label: b("The Letter", "红票") },
  { id: "rediscovery", label: b("Rediscovery", "重见天日") },
  { id: "puzzle", label: b("The Puzzle", "疑问") },
  { id: "argument", label: b("The Argument", "论点") },
  { id: "chapters", label: b("Chapters", "章节") },
  { id: "personae", label: b("People", "人物") },
  { id: "timeline", label: b("Timeline", "年表") },
  { id: "rites", label: b("The Rites", "礼仪之争") },
  { id: "method", label: b("Method", "史观") },
];
