/* ===========================================================
   同构四六级 · 中国文化概况 — 数据层
   语料来源：中国人民大学出版社《中国文化概况（英汉对照版）》
   （符存、王倩、张玲 编著，ISBN 978-7-300-28530-6，2020）
   章节结构、专名与双语表述据原书；题目为原创改编，非官方真题。
   =========================================================== */

window.DATA = {

  BOOK: {
    title: "中国文化概况（英汉对照版）",
    author: "符存 · 王倩 · 张玲",
    press: "中国人民大学出版社",
    isbn: "9787300285306",
    year: "2020",
    pages: 312,
    preview: "http://e.crup.cn/preview.html?bsno=51889",
    examDate: "2026-12-12",
    examName: "大学英语四/六级考试"
  },

  /* ---------------- 十一章：文化内容 → 考试内容 ---------------- */
  CHAPTERS: [
    {
      no: 1, zh: "中国的地理", en: "Chinese Geography", modelId: "M1",
      sections: ["行政区域", "地形与气候", "名山大川", "游在中国"],
      gist: "数据型段落：面积、位次、长度、海拔——四六级翻译最爱的「数字+位次」结构。",
      source: {
        zh: "中国是一个幅员辽阔的国家，国土面积960多万平方千米，位居世界第三。中国的行政区划包括省、自治区、直辖市和特别行政区。从地图上看，中国就像一只雄鸡屹立在世界的东方。",
        en: "China is a vast country with an area of more than 9.6 million square kilometers, ranking third in the world. Its administrative divisions consist of provinces, autonomous regions, municipalities directly under the Central Government and special administrative regions. On the map, China looks like a rooster standing in the east of the world."
      },
      terms: [
        { zh: "直辖市", en: "municipality directly under the Central Government", tag: "CET-6" },
        { zh: "自治区", en: "autonomous region", tag: "CET-4" },
        { zh: "五岳", en: "the Five Great Mountains", tag: "专名" },
        { zh: "黄金水道", en: "the Golden Waterway", tag: "CET-6" }
      ]
    },
    {
      no: 2, zh: "中国的对外交流", en: "China's Foreign Exchanges", modelId: "M5",
      sections: ["丝绸之路", "海上丝绸之路", "一带一路倡议"],
      gist: "历史叙述 + 政策表述：被动语态与「提出/延续」类动词是采分点。",
      source: {
        zh: "两千多年前，张骞出使西域，开辟了连接东西方的丝绸之路。沿着这条道路，丝绸、瓷器与香料往来流通，宗教、艺术与科技也随之传播。2013年，中国提出“一带一路”倡议，让古老的商路以新的方式延续。",
        en: "More than two thousand years ago, Zhang Qian was sent to the Western Regions, opening up the Silk Road that linked the East and the West. Along this route, silk, porcelain and spices were traded, while religions, arts and technologies spread as well. In 2013, China proposed the Belt and Road Initiative, which continues the ancient trade route in a new form."
      },
      terms: [
        { zh: "丝绸之路", en: "the Silk Road", tag: "专名" },
        { zh: "海上丝绸之路", en: "the Maritime Silk Road", tag: "专名" },
        { zh: "一带一路倡议", en: "the Belt and Road Initiative", tag: "专名" },
        { zh: "瓷器", en: "porcelain", tag: "CET-6" }
      ]
    },
    {
      no: 3, zh: "中国家庭", en: "Chinese Family", modelId: "M8",
      sections: ["社会变迁中的家庭生活", "中国人的现代生活", "中国人的业余生活"],
      gist: "对比与让步：传统 vs 现代，几乎每段都要一次 although / while。",
      source: {
        zh: "传统中国家庭讲究“四世同堂”，几代人共同生活在一个院落里。随着城市化推进，核心家庭逐渐取代大家庭，但春节回家团圆的观念依然牢固。每年春运，数亿人跨越千里，只为吃上一顿年夜饭。",
        en: "Traditional Chinese families valued the ideal of four generations living under one roof, with several generations sharing a courtyard. As urbanization advances, nuclear families have gradually replaced extended ones, yet the belief in returning home for reunion at the Spring Festival remains strong. Every year during the Spring Festival travel rush, hundreds of millions of people travel thousands of miles simply for a New Year's Eve dinner."
      },
      terms: [
        { zh: "四世同堂", en: "four generations living under one roof", tag: "CET-6" },
        { zh: "核心家庭", en: "nuclear family", tag: "CET-6" },
        { zh: "春运", en: "the Spring Festival travel rush", tag: "专名" },
        { zh: "年夜饭", en: "New Year's Eve dinner", tag: "CET-4" }
      ]
    },
    {
      no: 4, zh: "中国的教育", en: "China's Education", modelId: "M10",
      sections: ["中国传统教育", "当代中国教育"],
      gist: "制度演变：科举、义务教育、高考——时间跨度题模的高频语境。",
      source: {
        zh: "中国古代教育以私塾和书院为主，科举制度让平民子弟有机会通过读书改变命运。今天，中国实行九年义务教育，高等教育进入普及化阶段，教育被视为改变个人与家庭命运最重要的途径。",
        en: "In ancient China, education was mainly carried out in private schools and academies, and the imperial examination system gave ordinary young people a chance to change their fate through study. Today, China provides nine-year compulsory education, and higher education has become widely accessible; education is regarded as the most important path to changing one's life."
      },
      terms: [
        { zh: "科举制度", en: "the imperial examination system", tag: "专名" },
        { zh: "义务教育", en: "compulsory education", tag: "CET-4" },
        { zh: "书院", en: "academy", tag: "CET-6" },
        { zh: "普及化", en: "become widely accessible", tag: "CET-6" }
      ]
    },
    {
      no: 5, zh: "中国的哲学家", en: "Chinese Philosophers", modelId: "M9",
      sections: ["孔子的故事", "老子的故事", "庄子的故事"],
      gist: "抽象概念并列：仁、道、无为——列举结构 + 抽象名词，写作也能用。",
      source: {
        zh: "孔子讲“仁”，主张以礼治国，以德服人；老子讲“道”，认为万物自有其运行之理；庄子把这种思想推向自由，追求精神的逍遥。三家思想共同塑造了中国人的处世方式。",
        en: "Confucius emphasized ren (benevolence), holding that a state should be governed by ritual and won over by virtue; Laozi spoke of the Dao, believing that all things follow their own course; Zhuangzi carried this idea toward freedom and spiritual ease. Together these schools of thought shaped the Chinese way of dealing with the world."
      },
      terms: [
        { zh: "仁", en: "benevolence (ren)", tag: "CET-6" },
        { zh: "礼", en: "ritual", tag: "CET-6" },
        { zh: "道", en: "the Dao", tag: "专名" },
        { zh: "无为", en: "non-action (wuwei)", tag: "CET-6" }
      ]
    },
    {
      no: 6, zh: "中国的政治制度", en: "China's Political System", modelId: "M6",
      sections: ["国旗、国徽、国歌", "人民代表大会制度", "政治协商与多党合作", "中国环保制度"],
      gist: "说明性长句：It is ... that 的客观转述，是「政论式」翻译的安全牌。",
      source: {
        zh: "中华人民共和国国旗是五星红旗，国歌是《义勇军进行曲》。全国人民代表大会是最高国家权力机关。近年来，中国把生态文明建设纳入国家发展总体布局，提出“绿水青山就是金山银山”。",
        en: "The national flag of the People's Republic of China is the Five-Star Red Flag, and the national anthem is the March of the Volunteers. The National People's Congress is the highest organ of state power. In recent years, China has incorporated ecological progress into its overall development plan, proposing that lucid waters and lush mountains are invaluable assets."
      },
      terms: [
        { zh: "全国人民代表大会", en: "the National People's Congress", tag: "专名" },
        { zh: "生态文明", en: "ecological progress", tag: "CET-6" },
        { zh: "政治协商", en: "political consultation", tag: "CET-6" },
        { zh: "最高国家权力机关", en: "the highest organ of state power", tag: "CET-6" }
      ]
    },
    {
      no: 7, zh: "中国人的生活", en: "Chinese Life", modelId: "M7",
      sections: ["服饰文化", "饮食文化", "建筑文化", "行在中国"],
      gist: "衣食住行：比较结构（不亚于 / 仅次于）+ 具体名词，最贴近六级翻译。",
      source: {
        zh: "中国人的生活体现在衣食住行的细节里：旗袍勾勒出东方的曲线，八大菜系各有其味，四合院与园林讲究人与自然的和谐，而纵横交错的高铁网让“千里江陵一日还”成为日常。",
        en: "Chinese life is reflected in the details of clothing, food, housing and transport: the qipao outlines an Eastern silhouette, the eight great cuisines each have their own flavor, courtyards and gardens emphasize harmony between people and nature, and the high-speed rail network has made long journeys a matter of hours."
      },
      terms: [
        { zh: "旗袍", en: "qipao", tag: "专名" },
        { zh: "八大菜系", en: "the eight great cuisines", tag: "CET-6" },
        { zh: "四合院", en: "courtyard house", tag: "CET-6" },
        { zh: "高铁", en: "high-speed rail", tag: "CET-4" }
      ]
    },
    {
      no: 8, zh: "中国的节日", en: "Chinese Festivals", modelId: "M6",
      sections: ["春节", "元宵节", "清明节", "端午节", "中秋节", "重阳节"],
      gist: "节日清单：时间状语前置 + 习俗动词并列，是「列举题模」的天然素材。",
      source: {
        zh: "春节是中国人最重要的节日：贴春联、放鞭炮、吃年夜饭、守岁，都是为了迎接新的一年。元宵节赏灯猜谜，清明节祭祖踏青，端午节赛龙舟吃粽子，中秋节赏月吃月饼，重阳节登高敬老。",
        en: "The Spring Festival is the most important festival for Chinese people: pasting couplets, setting off firecrackers, having the New Year's Eve dinner and staying up late all serve to welcome the new year. At the Lantern Festival people admire lanterns and guess riddles; at the Qingming Festival they sweep ancestral tombs and walk in the countryside; at the Dragon Boat Festival they race dragon boats and eat zongzi; at the Mid-Autumn Festival they admire the moon and eat mooncakes; and at the Double Ninth Festival they climb heights and respect the elderly."
      },
      terms: [
        { zh: "春联", en: "Spring Festival couplets", tag: "CET-6" },
        { zh: "守岁", en: "stay up late on New Year's Eve", tag: "CET-6" },
        { zh: "祭祖", en: "sweep ancestral tombs", tag: "CET-6" },
        { zh: "重阳节", en: "the Double Ninth Festival", tag: "专名" }
      ]
    },
    {
      no: 9, zh: "中国的国粹", en: "Chinese National Essence", modelId: "M5",
      sections: ["书法", "京剧", "武术", "中医"],
      gist: "「被誉为」高频章：被动 + as，四个小节几乎同一句式。",
      source: {
        zh: "书法以笔墨纸砚为工具，把汉字的线条变成艺术；京剧以唱念做打为基本功，用生旦净丑分行当；武术讲究内外兼修；中医则以阴阳五行为理论，讲究辨证施治。",
        en: "Calligraphy uses brush, ink, paper and inkstone to turn the lines of Chinese characters into art; Peking opera builds on singing, recitation, acting and acrobatics, with roles divided into sheng, dan, jing and chou; martial arts stress the training of both body and mind; and traditional Chinese medicine, grounded in yin-yang and the five elements, treats patients according to the pattern of their illness."
      },
      terms: [
        { zh: "国粹", en: "the quintessence of Chinese culture", tag: "CET-6" },
        { zh: "笔墨纸砚", en: "brush, ink, paper and inkstone", tag: "CET-6" },
        { zh: "生旦净丑", en: "sheng, dan, jing and chou", tag: "专名" },
        { zh: "辨证施治", en: "treat according to the pattern of illness", tag: "CET-6" }
      ]
    },
    {
      no: 10, zh: "中国的少数民族", en: "Ethnic Minorities", modelId: "M9",
      sections: ["中国民族概述", "朝鲜族", "满族", "蒙古族", "藏族", "回族与维吾尔族"],
      gist: "族群清单：ranging from ... to ... 一次解决五十五个民族的列举。",
      source: {
        zh: "中国有56个民族，汉族以外的55个民族习惯上称为少数民族。各民族呈“大杂居、小聚居”的分布格局。朝鲜族的长鼓舞、满族的旗袍、蒙古族的那达慕、藏族的雪顿节、维吾尔族的木卡姆，都是中华文化的一部分。",
        en: "China has 56 ethnic groups; the 55 besides the Han are conventionally called ethnic minorities. They are distributed in a pattern of wide dispersion and small concentration. The Korean drum dance, the Manchu qipao, the Mongolian Naadam, the Tibetan Shoton Festival and the Uygur Muqam are all part of Chinese culture."
      },
      terms: [
        { zh: "少数民族", en: "ethnic minority", tag: "CET-4" },
        { zh: "大杂居、小聚居", en: "wide dispersion and small concentration", tag: "CET-6" },
        { zh: "那达慕", en: "Naadam", tag: "专名" },
        { zh: "木卡姆", en: "Muqam", tag: "专名" }
      ]
    },
    {
      no: 11, zh: "中国的创造", en: "Chinese Inventions", modelId: "M1",
      sections: ["四大发明", "大国重器", "新四大发明", "黑科技"],
      gist: "古今对照：四大发明 vs 新四大发明，位次题模与「被称为」一起出现。",
      source: {
        zh: "造纸术、印刷术、火药和指南针并称四大发明，深刻影响了世界文明的进程。今天，高铁、扫码支付、共享单车和网购被称为“新四大发明”，而航天、深海探测与量子通信则成为新的大国重器。",
        en: "Papermaking, printing, gunpowder and the compass are known as the Four Great Inventions and profoundly influenced the course of world civilization. Today, high-speed rail, mobile payment, shared bikes and online shopping are called the 'new four great inventions', while spaceflight, deep-sea exploration and quantum communication have become the new pillars of national strength."
      },
      terms: [
        { zh: "四大发明", en: "the Four Great Inventions", tag: "专名" },
        { zh: "指南针", en: "the compass", tag: "CET-4" },
        { zh: "共享单车", en: "shared bikes", tag: "CET-4" },
        { zh: "量子通信", en: "quantum communication", tag: "CET-6" }
      ]
    }
  ],

  /* ---------------- 十个题模 ---------------- */
  MODELS: [
    {
      id: "M1", name: "数字与位次", en: "Numbers & Ranking",
      form: "S + has an area of … , ranking + 序数词 + in the world",
      tags: ["翻译"],
      when: "凡是「面积、人口、长度、产量 + 世界第几」的句子，中文常把数字和位次拆成两句，英文要合成一句。",
      example: {
        zh: "中国国土面积960多万平方千米，位居世界第三。",
        en: "China has an area of more than 9.6 million square kilometers, ranking third in the world."
      },
      variants: [
        { zh: "长江全长6300千米，居世界第三位。", en: "The Yangtze River, 6,300 kilometers long, ranks third in the world." },
        { zh: "中国人口超过14亿，是世界上人口最多的国家之一。", en: "With a population of over 1.4 billion, China is one of the most populous countries in the world." }
      ],
      note: "数字先落地，位次用 ranking / ranks + 序数词。不要写成 is the third in the world——那是「第三个」不是「第三位」。"
    },
    {
      id: "M2", name: "同位语解释专名", en: "Appositive for Proper Nouns",
      form: "专名 + , + the + 名词 + of … + , + 主句",
      tags: ["翻译", "阅读"],
      when: "中国专名第一次出现，读者不知道它是什么——用同位语一句话交代身份，句子立刻「有信息量」。",
      example: {
        zh: "泰山是五岳之首，有“天下第一山”的美誉。",
        en: "Mount Tai, the head of the Five Great Mountains, enjoys the reputation of \"the No.1 mountain in the world\"."
      },
      variants: [
        { zh: "曲阜是孔子的故乡，被誉为“东方圣城”。", en: "Qufu, the hometown of Confucius, is known as \"the Holy City of the East\"." },
        { zh: "京剧是中国影响最大的戏曲剧种。", en: "Peking opera, the most influential form of Chinese opera, has a history of more than two hundred years." }
      ],
      note: "同位语紧贴专名，两侧用逗号夹住；它不改变主句结构，是最安全的加信息方式。"
    },
    {
      id: "M3", name: "分词状语表结果", en: "Participle Clause of Result",
      form: "主句 + , + V-ing / V-ed …（结果、伴随）",
      tags: ["翻译", "阅读"],
      when: "中文用「，形成……」「，使……」「，成为……」收尾时，英文优先用分词，而不是 and + 新句子。",
      example: {
        zh: "泰山主峰海拔1532米，与周围平原形成强烈对比。",
        en: "The main peak of Mount Tai rises 1,532 meters above sea level, forming a strong contrast with the surrounding plains."
      },
      variants: [
        { zh: "高铁网连接了几乎所有大城市，使出行时间大大缩短。", en: "The high-speed rail network connects almost all major cities, greatly shortening travel time." },
        { zh: "这座园林依水而建，被誉为江南园林的代表。", en: "Built along the water, the garden is regarded as a representative of Jiangnan gardens." }
      ],
      note: "主动关系用 V-ing，被动关系用 V-ed。逻辑主语必须等于主句主语，否则就是悬垂分词——六级翻译常见扣分点。"
    },
    {
      id: "M4", name: "with 复合结构", en: "The with-Construction",
      form: "N + with + 名词短语（面积 / 历史 / 人口 / 特征）",
      tags: ["翻译"],
      when: "中文的「有着……的历史」「面积达……」「人口众多」作补充说明时，with 短语比从句轻，比定语自然。",
      example: {
        zh: "中国是一个历史悠久的国家，拥有五千多年的文明史。",
        en: "China is a country with a history of more than five thousand years of civilization."
      },
      variants: [
        { zh: "这是一座有着八百年历史的四合院。", en: "This is a courtyard house with a history of eight hundred years." },
        { zh: "杭州是一座以西湖闻名的城市。", en: "Hangzhou is a city with the West Lake as its best-known landmark." }
      ],
      note: "with 后面必须是「名词 + 修饰」，不能直接接句子；一句话里最多一个 with，多了就散。"
    },
    {
      id: "M5", name: "被动语态客观陈述", en: "Passive for Objectivity",
      form: "S + is / was + regarded / known / considered + as + N",
      tags: ["翻译", "阅读"],
      when: "「被视为」「被誉为」「被称为」在本单元出现频率极高——四个小节共用一条结构。",
      example: {
        zh: "泰山被古人视为“直通帝座”的宝地。",
        en: "Mount Tai was regarded by the ancients as a sacred place reaching directly to the throne of heaven."
      },
      variants: [
        { zh: "京剧被誉为“国粹”。", en: "Peking opera is regarded as the quintessence of Chinese culture." },
        { zh: "四大发明被认为是改变世界进程的创造。", en: "The Four Great Inventions are considered creations that changed the course of the world." }
      ],
      note: "as 后面跟名词或名词短语；如果要跟形容词，用 regard … as + adj.，不要加 being。"
    },
    {
      id: "M6", name: "It 形式主语", en: "The It-Extraposition",
      form: "It is + said / believed / estimated + that + 从句",
      tags: ["翻译", "写作"],
      when: "「据说」「据估计」「众所周知」——没有主语的中文句子，英文用 it 占位最稳。",
      example: {
        zh: "据说，早在四千年前中国人就开始养蚕。",
        en: "It is said that the Chinese began to raise silkworms as early as four thousand years ago."
      },
      variants: [
        { zh: "据估计，每年有数亿人参与春运。", en: "It is estimated that hundreds of millions of people join the Spring Festival travel rush every year." },
        { zh: "众所周知，教育是改变命运的重要途径。", en: "It is widely acknowledged that education is an important path to changing one's fate." }
      ],
      note: "that 从句用完整句；不要把 it 换成 there，也不要写成 People say that 再用逗号隔开。"
    },
    {
      id: "M7", name: "比较结构", en: "Comparison",
      form: "A + is second only to + B / A + is no less + adj. + than + B",
      tags: ["翻译"],
      when: "「仅次于」「不亚于」「超过」「相当于」——中文的比较常常藏在动词里，要显性化成比较结构。",
      example: {
        zh: "就国土面积而言，中国仅次于俄罗斯和加拿大。",
        en: "In terms of area, China is second only to Russia and Canada."
      },
      variants: [
        { zh: "西湖之美不亚于任何一处名胜。", en: "The West Lake is no less beautiful than any other scenic spot." },
        { zh: "川菜的辣度远超多数人的想象。", en: "Sichuan cuisine is far hotter than most people expect." }
      ],
      note: "second only to 是「仅次于」，不是「第二好」；no less … than 是「不亚于」，语气比 not less 更强。"
    },
    {
      id: "M8", name: "让步与转折", en: "Concession",
      form: "Although / While + 从句 + , + 主句（不再加 but）",
      tags: ["翻译", "写作"],
      when: "「虽然……但是……」「尽管……仍……」——中文成对出现，英文只能留一个连接词。",
      example: {
        zh: "虽然中国地域辽阔，但各地气候差异很大。",
        en: "Although China covers a vast territory, its climate varies greatly from region to region."
      },
      variants: [
        { zh: "尽管城市化不断推进，春节回家的传统依然牢固。", en: "While urbanization keeps advancing, the tradition of returning home for the Spring Festival remains strong." },
        { zh: "中医虽有争议，却在许多国家得到应用。", en: "Although traditional Chinese medicine is debated, it is practiced in many countries." }
      ],
      note: "although + but 是中式英语的头号错误；While 放句首时既可表「当……时」也可表「尽管」，靠主从句的对比判断。"
    },
    {
      id: "M9", name: "列举与并列", en: "Enumeration",
      form: "range from A to B / not only … but also … / including …",
      tags: ["翻译", "写作"],
      when: "五十五个民族、八大菜系、六个节日——中文喜欢堆名词，英文要给出「范围感」。",
      example: {
        zh: "中国的地方菜系丰富多样，从清淡的粤菜到辛辣的川菜，各有特色。",
        en: "China's regional cuisines are rich and varied, ranging from the light Cantonese style to the spicy Sichuan style, each with its own character."
      },
      variants: [
        { zh: "中国的传统节日不仅承载家庭团聚，也延续文化记忆。", en: "Traditional Chinese festivals not only carry family reunion but also keep cultural memory alive." },
        { zh: "少数民族的节日包括那达慕、雪顿节和泼水节。", en: "Festivals of ethnic minorities include Naadam, the Shoton Festival and the Water-Splashing Festival." }
      ],
      note: "三项以上用 A, B and C；只有两项用 both … and 或 from … to。ranging from 后面不要加逗号再接 to。"
    },
    {
      id: "M10", name: "时间跨度", en: "Time Span",
      form: "dating back to … / from … to … , spanning + 时间 / 延续至今",
      tags: ["翻译", "阅读"],
      when: "「始于」「历时」「距今已有」——科举、园林、京剧、书法，每一章都在讲时间。",
      example: {
        zh: "科举制度从隋朝延续到清末，历时一千三百多年。",
        en: "The imperial examination system lasted from the Sui Dynasty to the end of the Qing Dynasty, spanning more than 1,300 years."
      },
      variants: [
        { zh: "这座园林始建于明代，距今已有四百多年。", en: "The garden dates back to the Ming Dynasty, more than four hundred years ago." },
        { zh: "京剧形成于清代，至今仍活跃在舞台上。", en: "Peking opera took shape in the Qing Dynasty and is still performed on stage today." }
      ],
      note: "朝代名一律 the + 朝代 + Dynasty；date back to 用一般现在时，lasted 用过去时——时态跟着「是否延续」走。"
    }
  ],

  /* ---------------- 词汇：全部取自本书英译文 ---------------- */
  WORDS: [
    {
      w: "administrative", phon: "/ədˈmɪnɪstrətɪv/", pos: "adj.", band: "CET-4", chapter: 1,
      chunks: [{ t: "ad-", g: "to，朝向" }, { t: "ministr", g: "服务、管理", root: true }, { t: "-ative", g: "形容词后缀" }],
      gloss: "行政的；管理的",
      family: ["administer", "administration", "administrator"],
      ex: { en: "China's administrative divisions consist of provinces, autonomous regions and municipalities.", zh: "中国的行政区划包括省、自治区和直辖市。" },
      map: "制度类专名靠 -ive 定语前置：administrative division（行政区划）、administrative region（行政区域）。记住这个搭配，专名不用现造。"
    },
    {
      w: "autonomous", phon: "/ɔːˈtɒnəməs/", pos: "adj.", band: "CET-6", chapter: 1,
      chunks: [{ t: "auto-", g: "自己" }, { t: "nom", g: "法律、规则", root: true }, { t: "-ous", g: "形容词后缀" }],
      gloss: "自治的；自主的",
      family: ["autonomy", "autonomously"],
      ex: { en: "There are five autonomous regions in China, including Tibet and Xinjiang.", zh: "中国有五个自治区，包括西藏和新疆。" },
      map: "auto- 家族：automatic（自动）、autobiography（自传）、autonomy（自治）。同前缀，不同词根，别混。"
    },
    {
      w: "territory", phon: "/ˈterətri/", pos: "n.", band: "CET-4", chapter: 1,
      chunks: [{ t: "territ", g: "土地", root: true }, { t: "-ory", g: "名词后缀，表场所" }],
      gloss: "领土；地域",
      family: ["territorial", "territories"],
      ex: { en: "China covers a vast territory with widely different climates.", zh: "中国地域辽阔，气候差异很大。" },
      map: "「地域辽阔」的三种写法：a vast territory / a vast land / a vast area。翻译时按句子重心选，不按中文逐字选。"
    },
    {
      w: "magnificent", phon: "/mæɡˈnɪfɪsnt/", pos: "adj.", band: "CET-6", chapter: 1,
      chunks: [{ t: "magni-", g: "大", root: true }, { t: "fic", g: "做、使" }, { t: "-ent", g: "形容词后缀" }],
      gloss: "雄伟的；壮丽的",
      family: ["magnify", "magnificence", "magnitude"],
      ex: { en: "Mount Tai is lofty and magnificent, and its main peak rises 1,532 meters.", zh: "泰山巍峨陡峻，主峰海拔1532米。" },
      map: "magni-（大）+ fic（做）= 做得很大 → 雄伟。同族 magnitude 指「量级」，阅读里常与 order of magnitude 同现。"
    },
    {
      w: "contrast", phon: "/ˈkɒntrɑːst/", pos: "n./v.", band: "CET-4", chapter: 1,
      chunks: [{ t: "contra-", g: "相对、相反" }, { t: "st", g: "站（stare）", root: true }],
      gloss: "对比；形成对照",
      family: ["contrasting", "contrastive"],
      ex: { en: "The peak forms a strong contrast with the surrounding plains.", zh: "主峰与周围的平原形成强烈对比。" },
      map: "form a contrast with = 与……形成对比。中文「形成强烈对比」不要译成 make a big difference——差的是意思，不是词。"
    },
    {
      w: "prosperity", phon: "/prɒˈsperəti/", pos: "n.", band: "CET-6", chapter: 2,
      chunks: [{ t: "pro-", g: "向前" }, { t: "sper", g: "希望", root: true }, { t: "-ity", g: "名词后缀" }],
      gloss: "繁荣；昌盛",
      family: ["prosper", "prosperous"],
      ex: { en: "The Silk Road brought prosperity to the towns along the route.", zh: "丝绸之路给沿途城镇带来了繁荣。" },
      map: "「随着……繁荣」用 with the prosperity of；形容词 prosperous 常修饰 region / economy，六级写作可直接替换 rich。"
    },
    {
      w: "commercial", phon: "/kəˈmɜːʃl/", pos: "adj.", band: "CET-4", chapter: 2,
      chunks: [{ t: "com-", g: "共同" }, { t: "merc", g: "贸易", root: true }, { t: "-ial", g: "形容词后缀" }],
      gloss: "商业的；贸易的",
      family: ["commerce", "merchant", "merchandise"],
      ex: { en: "The Maritime Silk Road was a major commercial route between Asia and Europe.", zh: "海上丝绸之路是亚欧之间的重要商业通道。" },
      map: "merc = 贸易：commerce / merchant / merchandise / market 同一语义场。看到 merc 就想「钱在流动」。"
    },
    {
      w: "exchange", phon: "/ɪksˈtʃeɪndʒ/", pos: "n./v.", band: "CET-4", chapter: 2,
      chunks: [{ t: "ex-", g: "向外" }, { t: "change", g: "交换", root: true }],
      gloss: "交流；交换",
      family: ["exchangeable", "interchange"],
      ex: { en: "Along the Silk Road, goods and ideas were exchanged.", zh: "沿着丝绸之路，商品与思想得以交流。" },
      map: "「文化交流」cultural exchange 是固定搭配，用 for 不用 of。别写成 culture communication——那是「传播」。"
    },
    {
      w: "innovation", phon: "/ˌɪnəˈveɪʃn/", pos: "n.", band: "CET-6", chapter: 11,
      chunks: [{ t: "in-", g: "进入" }, { t: "nov", g: "新", root: true }, { t: "-ation", g: "名词后缀" }],
      gloss: "创新；革新",
      family: ["innovate", "innovative", "novel"],
      ex: { en: "The Four Great Inventions were remarkable innovations of ancient China.", zh: "四大发明是古代中国非凡的创新。" },
      map: "nov = 新：novel（新颖的/小说）、renovate（翻新）、innovation。六级写作里 innovative 比 creative 更「技术感」。"
    },
    {
      w: "heritage", phon: "/ˈherɪtɪdʒ/", pos: "n.", band: "CET-6", chapter: 9,
      chunks: [{ t: "herit", g: "继承", root: true }, { t: "-age", g: "名词后缀，表集合" }],
      gloss: "遗产；传统",
      family: ["inherit", "hereditary", "heir"],
      ex: { en: "Calligraphy is an important part of China's cultural heritage.", zh: "书法是中国文化遗产的重要组成部分。" },
      map: "heritage 不可数，不说 a heritage（除非指「一项遗产」时用 a piece of heritage）。intangible cultural heritage = 非物质文化遗产。"
    },
    {
      w: "philosophy", phon: "/fəˈlɒsəfi/", pos: "n.", band: "CET-6", chapter: 5,
      chunks: [{ t: "philo-", g: "爱" }, { t: "soph", g: "智慧", root: true }, { t: "-y", g: "名词后缀" }],
      gloss: "哲学；思想体系",
      family: ["philosopher", "philosophical", "sophisticated"],
      ex: { en: "Confucian philosophy has shaped the Chinese way of life for centuries.", zh: "儒家思想几个世纪以来塑造了中国人的生活方式。" },
      map: "philo-（爱）+ soph（智慧）——同族的 sophisticated 本义是「被掺假的」，引申为「复杂精密的」，别按字面猜。"
    },
    {
      w: "harmony", phon: "/ˈhɑːməni/", pos: "n.", band: "CET-4", chapter: 5,
      chunks: [{ t: "harmon", g: "接合、协调", root: true }, { t: "-y", g: "名词后缀" }],
      gloss: "和谐；融洽",
      family: ["harmonious", "harmonize"],
      ex: { en: "Chinese gardens emphasize the harmony between people and nature.", zh: "中国园林讲究人与自然的和谐。" },
      map: "in harmony with = 与……和谐一致。翻译「天人合一」最稳的译法就是 the harmony between man and nature。"
    },
    {
      w: "imperial", phon: "/ɪmˈpɪəriəl/", pos: "adj.", band: "CET-6", chapter: 6,
      chunks: [{ t: "imper", g: "统治、命令", root: true }, { t: "-ial", g: "形容词后缀" }],
      gloss: "帝国的；皇帝的",
      family: ["empire", "emperor", "imperialism"],
      ex: { en: "The imperial examination system lasted for more than 1,300 years.", zh: "科举制度延续了一千三百多年。" },
      map: "imper = 统治：emperor（皇帝）、empire（帝国）、imperial（帝国的）。三个词同一家族，只换词尾。"
    },
    {
      w: "dynasty", phon: "/ˈdɪnəsti/", pos: "n.", band: "CET-4", chapter: 6,
      chunks: [{ t: "dynast", g: "掌权者", root: true }, { t: "-y", g: "名词后缀" }],
      gloss: "朝代；王朝",
      family: ["dynastic"],
      ex: { en: "The garden dates back to the Ming Dynasty.", zh: "这座园林始建于明代。" },
      map: "朝代表达 = the + 朝代 + Dynasty，首字母大写：the Tang Dynasty。不加 the 是六级翻译里最常见的小错。"
    },
    {
      w: "minority", phon: "/maɪˈnɒrəti/", pos: "n.", band: "CET-4", chapter: 10,
      chunks: [{ t: "minor", g: "较小的", root: true }, { t: "-ity", g: "名词后缀" }],
      gloss: "少数；少数民族",
      family: ["minor", "minimum", "minimize"],
      ex: { en: "China has 55 ethnic minorities besides the Han.", zh: "中国有55个少数民族。" },
      map: "ethnic minority = 少数民族（可数，复数 minorities）。minority 单独用时指「少数派」，不要直接等于「少数民族」。"
    },
    {
      w: "ethnic", phon: "/ˈeθnɪk/", pos: "adj.", band: "CET-4", chapter: 10,
      chunks: [{ t: "ethn", g: "民族、族群", root: true }, { t: "-ic", g: "形容词后缀" }],
      gloss: "民族的；族群的",
      family: ["ethnicity", "ethnology", "ethnically"],
      ex: { en: "The festival reflects the ethnic culture of the Mongolian people.", zh: "这个节日体现了蒙古族的民族文化。" },
      map: "ethnic + 名词（group / minority / culture），不用 national——national 指「国家的」。这是一组高频误用。"
    },
    {
      w: "architecture", phon: "/ˈɑːkɪtektʃə/", pos: "n.", band: "CET-6", chapter: 7,
      chunks: [{ t: "archi-", g: "首要的" }, { t: "tect", g: "建造", root: true }, { t: "-ure", g: "名词后缀" }],
      gloss: "建筑；建筑学",
      family: ["architect", "architectural"],
      ex: { en: "Chinese architecture stresses balance and symmetry.", zh: "中国建筑讲究平衡与对称。" },
      map: "tect = 建造：architecture、architect、tectonic（地质构造）。写作里 architectural style 比 building style 正式。"
    },
    {
      w: "cuisine", phon: "/kwɪˈziːn/", pos: "n.", band: "CET-6", chapter: 7,
      chunks: [{ t: "cuis", g: "煮、厨房", root: true }, { t: "-ine", g: "名词后缀" }],
      gloss: "烹饪；菜系",
      family: ["culinary"],
      ex: { en: "Sichuan cuisine is known for its spicy flavor.", zh: "川菜以麻辣著称。" },
      map: "「菜系」= cuisine，不是 dish（一道菜）也不是 food（食物）。the eight great cuisines 是八大菜系的固定译法。"
    },
    {
      w: "costume", phon: "/ˈkɒstjuːm/", pos: "n.", band: "CET-4", chapter: 7,
      chunks: [{ t: "costum", g: "习俗、装束", root: true }, { t: "-e", g: "名词词尾" }],
      gloss: "服饰；戏装",
      family: ["custom", "customary", "customer"],
      ex: { en: "The dancers wore traditional costumes of the Miao ethnic group.", zh: "舞者穿着苗族传统服饰。" },
      map: "costume（服装，可数）vs custom（习俗，抽象）——只差一个字母，考点就在这。见 05 辨词。"
    },
    {
      w: "celebrate", phon: "/ˈselɪbreɪt/", pos: "v.", band: "CET-4", chapter: 8,
      chunks: [{ t: "celebr", g: "集会、颂扬", root: true }, { t: "-ate", g: "动词后缀" }],
      gloss: "庆祝；颂扬",
      family: ["celebration", "celebrity", "celebrated"],
      ex: { en: "Chinese people celebrate the Mid-Autumn Festival with mooncakes.", zh: "中国人吃月饼庆祝中秋节。" },
      map: "celebrate + 节日（不加 the 时泛指）；celebrate with + 方式。celebrated 作形容词是「著名的」，阅读里别误读成「被庆祝」。"
    },
    {
      w: "lunar", phon: "/ˈluːnə/", pos: "adj.", band: "CET-4", chapter: 8,
      chunks: [{ t: "lun", g: "月亮", root: true }, { t: "-ar", g: "形容词后缀" }],
      gloss: "月亮的；农历的",
      family: ["lunar calendar", "lunatic"],
      ex: { en: "The Spring Festival falls on the first day of the lunar year.", zh: "春节在农历正月初一。" },
      map: "农历 = lunar calendar，农历正月 = the first lunar month。lunatic 本义「被月亮影响的」，是词根义的活化石。"
    },
    {
      w: "ritual", phon: "/ˈrɪtʃuəl/", pos: "n./adj.", band: "CET-6", chapter: 8,
      chunks: [{ t: "rit", g: "仪式", root: true }, { t: "-ual", g: "名词/形容词后缀" }],
      gloss: "仪式；礼仪的",
      family: ["rite", "ritualistic"],
      ex: { en: "Offering sacrifices to ancestors was an important ritual in ancient China.", zh: "祭祖是古代中国的重要仪式。" },
      map: "rite（仪式，具体）→ ritual（仪式，可指整套）→ ritualistic（仪式化的）。三级递进，写作可选不同抽象度。"
    },
    {
      w: "medicinal", phon: "/məˈdɪsɪnl/", pos: "adj.", band: "CET-6", chapter: 9,
      chunks: [{ t: "medic", g: "医治", root: true }, { t: "-inal", g: "形容词后缀" }],
      gloss: "药用的；医学的",
      family: ["medicine", "medical", "medication"],
      ex: { en: "Medicinal herbs are widely used in traditional Chinese medicine.", zh: "中草药在中医中被广泛使用。" },
      map: "medical（医疗的，体系）vs medicinal（药用的，功效）——又一组只差词尾的同族词。"
    },
    {
      w: "conservation", phon: "/ˌkɒnsəˈveɪʃn/", pos: "n.", band: "CET-6", chapter: 6,
      chunks: [{ t: "con-", g: "共同、加强" }, { t: "serv", g: "保存", root: true }, { t: "-ation", g: "名词后缀" }],
      gloss: "保护；保存",
      family: ["conserve", "conservative", "preserve"],
      ex: { en: "Wildlife conservation has become part of China's ecological policy.", zh: "野生动物保护已成为中国生态政策的一部分。" },
      map: "conserve（节约/保护资源）vs preserve（保存原貌）vs reserve（预留）。三个 serv 兄弟，靠前缀分。"
    },
    {
      w: "sustainable", phon: "/səˈsteɪnəbl/", pos: "adj.", band: "CET-6", chapter: 6,
      chunks: [{ t: "sus-", g: "在下、向上" }, { t: "tain", g: "握住", root: true }, { t: "-able", g: "能……的" }],
      gloss: "可持续的",
      family: ["sustain", "sustenance", "maintain"],
      ex: { en: "Sustainable development requires a balance between growth and ecology.", zh: "可持续发展需要在增长与生态之间取得平衡。" },
      map: "sustainable development 是六级写作万能搭配；同根 maintain（维持）在阅读里出现频率更高。"
    },
    {
      w: "descendant", phon: "/dɪˈsendənt/", pos: "n.", band: "CET-6", chapter: 10,
      chunks: [{ t: "de-", g: "向下" }, { t: "scend", g: "爬、升", root: true }, { t: "-ant", g: "名词后缀，表人" }],
      gloss: "后裔；子孙",
      family: ["descend", "ascent", "transcend"],
      ex: { en: "Many Chinese people regard themselves as descendants of the Yan and Yellow Emperors.", zh: "许多中国人自认为是炎黄子孙。" },
      map: "scend = 爬：ascend（上升）、descend（下降）、transcend（超越）。-ant 表人：descendant、immigrant、assistant。"
    },
    {
      w: "virtue", phon: "/ˈvɜːtʃuː/", pos: "n.", band: "CET-6", chapter: 5,
      chunks: [{ t: "virt", g: "力量、价值", root: true }, { t: "-ue", g: "名词词尾" }],
      gloss: "美德；德行",
      family: ["virtuous", "virtual"],
      ex: { en: "Confucius taught that virtue is the foundation of good government.", zh: "孔子认为德是善治的基础。" },
      map: "by virtue of = 凭借；virtual 与 virtuous 拼写接近但意义无关（虚拟 vs 有德），阅读选项常设此陷阱。"
    },
    {
      w: "reputation", phon: "/ˌrepjuˈteɪʃn/", pos: "n.", band: "CET-4", chapter: 1,
      chunks: [{ t: "re-", g: "反复" }, { t: "put", g: "思考、评价", root: true }, { t: "-ation", g: "名词后缀" }],
      gloss: "名声；声誉",
      family: ["repute", "reputable", "reputed"],
      ex: { en: "Mount Tai enjoys the reputation of the No.1 mountain in the world.", zh: "泰山享有“天下第一山”的美誉。" },
      map: "enjoy / have a reputation for = 以……著称。reputed 是「据称的」，与 reputable（有信誉的）方向相反。"
    }
  ],

  /* ---------------- 辨词：形近，靠后缀分 ---------------- */
  CONFUSE: [
    {
      a: "custom", b: "costume",
      aGloss: "习俗；风俗（抽象、不可数）", bGloss: "服饰；戏装（具体、可数）",
      rule: "少一个 t，多一个 t：custom 是「习惯成自然」的习俗，costume 是穿在身上的服装——记成 suit 里藏了个 t。",
      exA: { en: "It is a Chinese custom to give red envelopes during the Spring Festival.", zh: "春节发红包是中国的习俗。" },
      exB: { en: "The dancers wore traditional costumes of the Miao ethnic group.", zh: "舞者穿着苗族传统服饰。" },
      test: {
        q: "Wearing the qipao was once part of the daily ___ of Manchu women.",
        opts: ["custom", "costume", "customer", "customary"],
        ans: 1,
        why: "每天穿的 → 具体服装 costume。若说「穿旗袍的习俗」，才是 the custom of wearing the qipao。"
      }
    },
    {
      a: "historic", b: "historical",
      aGloss: "有历史意义的；里程碑式的", bGloss: "与历史有关的；史学上的",
      rule: "-ic 指「本身重要」，-ical 指「属于某范畴」。historic event 是「将载入史册的事件」，historical event 只是「历史上发生过的事件」。",
      exA: { en: "The opening of the Silk Road was a historic event.", zh: "丝绸之路的开通是具有历史意义的事件。" },
      exB: { en: "She is reading a historical novel about the Tang Dynasty.", zh: "她在读一部关于唐朝的历史小说。" },
      test: {
        q: "The museum keeps ___ records of the imperial examinations.",
        opts: ["historic", "historical", "historically", "historian"],
        ans: 1,
        why: "records 属于「史料范畴」，不是「里程碑事件」→ historical records。"
      }
    },
    {
      a: "economic", b: "economical",
      aGloss: "经济的；经济领域的", bGloss: "节约的；划算的",
      rule: "economic 修饰「体系、政策、增长」；economical 修饰「做法、选择」，等于 saving money。",
      exA: { en: "The Belt and Road Initiative has promoted economic cooperation.", zh: "“一带一路”倡议促进了经济合作。" },
      exB: { en: "Taking the high-speed train is more economical than flying.", zh: "坐高铁比坐飞机更划算。" },
      test: {
        q: "For most students, sharing an apartment is a more ___ choice.",
        opts: ["economic", "economical", "economy", "economist"],
        ans: 1,
        why: "「更省钱的选择」→ economical。economic choice 是「经济上的选择」，语境不通。"
      }
    },
    {
      a: "adapt", b: "adopt",
      aGloss: "适应；改编（ad- + apt 合适）", bGloss: "采纳；收养（ad- + opt 选择）",
      rule: "apt = 合适 → 调整自己以合适；opt = 挑选 → 拿过来用。两个词同前缀，靠词根分。",
      exA: { en: "International brands often adapt their designs to local tastes.", zh: "国际品牌常让设计适应当地口味。" },
      exB: { en: "The company decided to adopt a new payment system.", zh: "公司决定采用新的支付系统。" },
      test: {
        q: "Many countries have ___ China's experience in poverty relief.",
        opts: ["adapted", "adopted", "adjusted", "accepted"],
        ans: 1,
        why: "「把经验拿过来用」→ adopt。adapt 后面要接 to，表「适应」。"
      }
    },
    {
      a: "principal", b: "principle",
      aGloss: "主要的；校长（-al 结尾）", bGloss: "原则；原理（-le 结尾）",
      rule: "词尾定词性：-al 收尾可作形容词或「人」，-le 收尾几乎都是抽象名词。中学里「校长 / 原则」就靠这一个字母分。",
      exA: { en: "Tourism is a principal source of income for the town.", zh: "旅游业是这个镇的主要收入来源。" },
      exB: { en: "Confucius believed that principle should govern human relations.", zh: "孔子认为人际关系应由原则来规范。" },
      test: {
        q: "The design follows the ___ that nature and buildings should coexist.",
        opts: ["principal", "principle", "principally", "principles"],
        ans: 1,
        why: "that 从句解释的是「原则」→ principle（单数，因前面有 the ... that）。"
      }
    },
    {
      a: "sensible", b: "sensitive",
      aGloss: "明智的；通情达理的", bGloss: "敏感的；灵敏的",
      rule: "-ible 表「能被……的」→ 能被道理说服的 = 明智；-itive 表「易感受的」→ 敏感。同一 sense，两种能力。",
      exA: { en: "It is sensible to book train tickets early during the Spring Festival.", zh: "春运期间早点订火车票是明智的。" },
      exB: { en: "Some people are sensitive to the smell of Chinese medicine.", zh: "有些人对中药的气味很敏感。" },
      test: {
        q: "The decision to protect the old town proved to be a ___ one.",
        opts: ["sensible", "sensitive", "sensiblely", "sensation"],
        ans: 0,
        why: "「决定是否明智」→ sensible。sensitive decision 说不通，除非是「敏感的决定」，语境不支持。"
      }
    },
    {
      a: "considerable", b: "considerate",
      aGloss: "相当大的；可观的（数量）", bGloss: "体贴的；考虑周到的（人）",
      rule: "-able 表「值得被考虑的」→ 数量大到值得注意；-ate 表「有……性质的」→ 替别人着想的。",
      exA: { en: "The project required a considerable amount of funding.", zh: "这个项目需要相当多的资金。" },
      exB: { en: "It was considerate of him to save a seat for the elderly.", zh: "他给老人留了个座位，很体贴。" },
      test: {
        q: "The festival attracts a ___ number of tourists every year.",
        opts: ["considerable", "considerate", "considering", "consideration"],
        ans: 0,
        why: "修饰 number 的是「数量大」→ considerable。considerate 只能修饰人或行为。"
      }
    },
    {
      a: "industrial", b: "industrious",
      aGloss: "工业的（-ial 表属性）", bGloss: "勤奋的（-ious 表性质）",
      rule: "同一 industry，-ial 指向「产业」，-ious 指向「人的品质」。看到 -ious 就想「人」。",
      exA: { en: "The Industrial Revolution began in Britain in the 18th century.", zh: "工业革命于18世纪始于英国。" },
      exB: { en: "The Chinese are known as an industrious people.", zh: "中国人以勤劳著称。" },
      test: {
        q: "The Yangtze River Delta is one of China's most ___ regions.",
        opts: ["industrial", "industrious", "industry", "industrialize"],
        ans: 0,
        why: "regions 是地区 → industrial regions（工业区）。industrious regions 会把地区说成「勤奋的」。"
      }
    }
  ],

  /* ---------------- 类比题库 ---------------- */
  ANALOGIES: [
    {
      relation: "构词同构 · Morphology",
      a: "declare", b: "declaration", c: "explain", ans: 0,
      opts: ["explanation", "explainable", "explanatory", "explaining"],
      why: "动词 → -ation 名词，且拼写同步变化：declare → declaration，explain → explanation。关系是「同一个派生规则」，不是「意思相近」。"
    },
    {
      relation: "构词同构 · Morphology",
      a: "migrate", b: "migration", c: "conserve", ans: 2,
      opts: ["conservative", "conservationist", "conservation", "conservancy"],
      why: "同一条 -ation 名词化规则。干扰项全是 conserve 的同族词，但只有 conservation 与 migration 结构对称。"
    },
    {
      relation: "构词同构 · Morphology",
      a: "philosophy", b: "philosopher", c: "architecture", ans: 1,
      opts: ["architectural", "architect", "architecturally", "architectonics"],
      why: "「学科 : 从事该学科的人」。philosophy : philosopher :: architecture : architect。注意 architect 去掉 -ure 再换 -t，是同一个「人」后缀。"
    },
    {
      relation: "词性派生 · Derivation",
      a: "harmony", b: "harmonious", c: "prosperity", ans: 3,
      opts: ["prospering", "prosperously", "prosper", "prosperous"],
      why: "名词 → 形容词，且 -ity 变 -ous。harmony → harmonious，prosperity → prosperous。结构相同，才可迁移。"
    },
    {
      relation: "词性派生 · Derivation",
      a: "administer", b: "administration", c: "celebrate", ans: 2,
      opts: ["celebrated", "celebratory", "celebration", "celebrity"],
      why: "动词 → 表「行为/机构」的 -ation 名词。celebrity 是「名人」，与 celebration 只差一个字母，是标准干扰项。"
    },
    {
      relation: "专名映射 · Proper Noun",
      a: "泰山", b: "Mount Tai", c: "长江", ans: 1,
      opts: ["the Yellow River", "the Yangtze River", "the Pearl River", "the Grand Canal"],
      why: "「山名不加 the，河名加 the」。Mount Tai 无冠词，长江是 the Yangtze River。关系是「专名命名规则」，不是「都是中国地理」。"
    },
    {
      relation: "专名映射 · Proper Noun",
      a: "春节", b: "the Spring Festival", c: "中秋节", ans: 2,
      opts: ["the Lantern Festival", "the Double Ninth Festival", "the Mid-Autumn Festival", "the Dragon Boat Festival"],
      why: "节日名一律 the + 意译 + Festival。选项全是节日，考的是「中秋」的对应译名，不是「哪个节日更热闹」。"
    },
    {
      relation: "专名映射 · Proper Noun",
      a: "四大发明", b: "the Four Great Inventions", c: "一带一路", ans: 0,
      opts: ["the Belt and Road Initiative", "the Silk Road", "the Maritime Silk Road", "the New Four Inventions"],
      why: "固定译名不可自造。四个选项都是本书专名，但只有 Belt and Road 与「一带一路」构成同一映射。"
    },
    {
      relation: "专名映射 · Proper Noun",
      a: "唐", b: "the Tang Dynasty", c: "清", ans: 1,
      opts: ["the Qin Dynasty", "the Qing Dynasty", "the Ming Dynasty", "the Han Dynasty"],
      why: "朝代 = the + 拼音 + Dynasty（首字母大写）。Qin 是秦，Qing 是清——拼音只差一个 g，正是命题点。"
    },
    {
      relation: "句法迁移 · Syntax",
      a: "中国是一个历史悠久的国家", b: "China is a country with a long history", c: "中国是一个面积辽阔的国家", ans: 2,
      opts: ["China is a country and it has a vast area", "China is vast in area", "China is a country with a vast area", "China has a country of vast area"],
      why: "「有着……」的属性补充在英文里优先用 with 短语，保持主句单一。关系是「属性补充 → with 结构」。"
    },
    {
      relation: "句法迁移 · Syntax",
      a: "被誉为", b: "is known as", c: "被认为是", ans: 1,
      opts: ["is thought", "is regarded as", "is considered", "is believed"],
      why: "「被认为是」需要 as 引出身份：is regarded as / is considered as。干扰项都少了 as，结构不对称。"
    },
    {
      relation: "语义场 · Semantic",
      a: "vast", b: "territory", c: "dense", ans: 0,
      opts: ["population", "weather", "history", "culture"],
      why: "「形容词 : 它最常修饰的名词」。vast territory（辽阔的疆域）与 dense population（稠密的人口）是同一类搭配关系。"
    },
    {
      relation: "语义场 · Semantic",
      a: "heritage", b: "preserve", c: "tradition", ans: 2,
      opts: ["invent", "abandon", "inherit", "compare"],
      why: "「对象 : 对它的正确动作」。遗产要保护，传统要继承。两个动作都指向「延续」，关系一致。"
    },
    {
      relation: "反义 · Antonym",
      a: "prosperity", b: "decline", c: "innovation", ans: 3,
      opts: ["creation", "invention", "progress", "stagnation"],
      why: "名词反义对：繁荣 ↔ 衰落；创新 ↔ 停滞。答案必须与 innovation 构成反义，而不是与 prosperity 同义。"
    },
    {
      relation: "因果 · Cause",
      a: "monsoon", b: "rainfall", c: "latitude", ans: 0,
      opts: ["temperature", "population", "language", "festival"],
      why: "「气候因素 : 它决定的结果」。季风决定降水，纬度决定气温——同一因果关系，不是同一话题。"
    },
    {
      relation: "整体—部分 · Meronymy",
      a: "京剧", b: "生旦净丑", c: "书法", ans: 1,
      opts: ["笔墨纸砚", "梅兰竹菊", "琴棋书画", "阴阳五行"],
      why: "「艺术 : 它的行当/工具」。生旦净丑是京剧的行当，笔墨纸砚是书法的工具。其余三项虽也是文化词，但不是书法的「构成」。"
    },
    {
      relation: "语义场 · Semantic",
      a: "ancestor", b: "descendant", c: "export", ans: 3,
      opts: ["trade", "product", "market", "import"],
      why: "「相对的两个角色」。祖先 ↔ 后裔；出口 ↔ 进口。关系是「方向相反的一对」，不是「同属贸易」。"
    }
  ],

  // __MORE__
};
