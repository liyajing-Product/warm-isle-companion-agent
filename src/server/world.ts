/* ───────────────────────── 物品图鉴 ───────────────────────── */

export const ITEMS: Array<{
  id: string;
  name: string;
  category: string;
  rarity: "N" | "R" | "SR";
  story: string;
  origin: string;
  width: number;
}> = [
  { id: "cat", name: "打盹的猫 · 团子", category: "伙伴", rarity: "SR", story: "它在壁炉边睡了三个季节，梦里大概有一整片会飞的鱼干海。", origin: "小岛的心意", width: 128 },
  { id: "floor-lamp", name: "暖苔落地灯", category: "灯光", rarity: "R", story: "灯罩上长着一圈晒不化的黄昏，开灯的时候会轻轻叹一口气。", origin: "小岛的心意", width: 132 },
  { id: "rug", name: "编织圆毯", category: "织物", rarity: "N", story: "用旧毛线一圈圈绕出来的年轮，踩上去像踩在很软的回声上。", origin: "小岛的心意", width: 176 },
  { id: "sprout-pot", name: "第一盆绿芽", category: "植物", rarity: "N", story: "出发那天埋下的种子，现在已经学会了朝着邮差来的方向歪头。", origin: "京都 · 小森葵", width: 76 },
  { id: "wind-chime", name: "贝壳风铃", category: "声音", rarity: "N", story: "用琵琶湖拾来的贝壳串成，风一过，就把湖水声摇给你听。", origin: "京都 · 小森葵", width: 88 },
  { id: "koi-flag", name: "迷你鲤鱼旗", category: "挂饰", rarity: "R", story: "葵在端午的旧货市集淘到的，说它游过的地方，疲惫都会让路。", origin: "京都 · 小森葵", width: 116 },
  { id: "tea-set", name: "粗陶茶具", category: "器物", rarity: "N", story: "壶身上留着 fingerprints 与窑火的颜色，适合泡一壶很慢的下午。", origin: "京都 · 小森葵", width: 104 },
  { id: "lantern", name: "星纹灯笼", category: "灯光", rarity: "N", story: "马拉喀什夜市收摊前最后一盏，光从星形孔里漏出来，像碎银河。", origin: "马拉喀什 · 娜迪娅", width: 96 },
  { id: "woven-blanket", name: "几何织毯", category: "织物", rarity: "R", story: "阿特拉斯山脚的纹样，驮过骆驼、晒过正午，如今只想裹住你的膝盖。", origin: "马拉喀什 · 娜迪娅", width: 156 },
  { id: "star-bottle", name: "撒哈拉的星瓶", category: "收藏", rarity: "SR", story: "装了一小瓶沙漠的夜。拧紧瓶盖前，娜迪娅往里轻声说了句「晚安」。", origin: "马拉喀什 · 娜迪娅", width: 84 },
  { id: "snow-globe", name: "极光雪球", category: "收藏", rarity: "SR", story: "摇一摇，冰岛的夜就落下极光与雪。据说对着它许愿会变成慢动作。", origin: "雷克雅未克 · 埃利亚斯", width: 92 },
  { id: "radio", name: "木壳收音机", category: "声音", rarity: "R", story: "只能收到一个频道：午夜海浪与老牌爵士。这就够了。", origin: "雷克雅未克 · 埃利亚斯", width: 108 },
  { id: "dreamcatcher", name: "羽毛捕梦网", category: "挂饰", rarity: "R", story: "把噩梦滤成雾气，把好梦编成绒毛，风一吹就翻来覆去地笑。", origin: "雷克雅未克 · 埃利亚斯", width: 98 },
  { id: "monstera", name: "龟背竹", category: "植物", rarity: "N", story: "每片叶子都开了一扇小窗，好让路过的光进屋里坐一会儿。", origin: "南岛 · 玛雅", width: 112 },
  { id: "paper-plane", name: "折纸飞机摆件", category: "收藏", rarity: "N", story: "用一张没寄出去的信折的，现在它以静止的姿势飞越了整个太平洋。", origin: "南岛 · 玛雅", width: 100 },
  { id: "driftwood", name: "漂流木香插", category: "器物", rarity: "R", story: "在海边漂了七年的木头，身上全是浪的笔迹，点燃一支香就开始讲故事。", origin: "南岛 · 玛雅", width: 104 },
  { id: "music-box", name: "黄铜八音盒", category: "声音", rarity: "SR", story: "拧半圈发条，就有一小片十九世纪的月光流出来，叮叮咚咚。", origin: "科尔马 · 阿奈丝", width: 96 },
  { id: "cuckoo-clock", name: "咕咕钟", category: "挂饰", rarity: "R", story: "整点报时的小鸟脾气很软，如果屋里有人睡着，它就只在心里咕咕。", origin: "科尔马 · 阿奈丝", width: 104 },
  { id: "bookshelf", name: "迷你书架", category: "器物", rarity: "N", story: "索菲亚抄了十二本世界尽头的故事给你，书脊比手掌还小。", origin: "乌斯怀亚 · 索菲亚", width: 124 },
  { id: "mini-globe", name: "小地球仪", category: "收藏", rarity: "R", story: "轻轻一转，手指就路过了所有的时区。你的小屋在每一格经线上。", origin: "乌斯怀亚 · 索菲亚", width: 100 },
  { id: "penguin-plush", name: "企鹅布偶", category: "伙伴", rarity: "SR", story: "在世界尽头捡到过最软的东西，抱起来有雪花被太阳接住的声音。", origin: "乌斯怀亚 · 索菲亚", width: 100 },
];

/* ───────────────────────── 远方的朋友 ───────────────────────── */

export const FRIENDS: Array<{
  id: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  km: number;
  vibe: string;
  palette: string;
  greeting: string;
}> = [
  { id: "aoi", name: "小森葵", city: "京都", country: "日本", lat: 35.01, lng: 135.76, km: 1450, vibe: "在鸭川边收集四时的风", palette: "#c9807a", greeting: "こんにちは。今天院子里的枫叶落了一片，夹在这封信里寄给你。" },
  { id: "nadia", name: "娜迪娅", city: "马拉喀什", country: "摩洛哥", lat: 31.63, lng: -7.99, km: 10600, vibe: "替夜市保管最后一盏灯", palette: "#d98e4a", greeting: "مرحبا！沙漠的星星太多啦，我装了一小瓶，想分给住在远方的你。" },
  { id: "elias", name: "埃利亚斯", city: "雷克雅未克", country: "冰岛", lat: 64.15, lng: -21.94, km: 8900, vibe: "在极光下修一台老收音机", palette: "#6f8fb4", greeting: "Halló。极夜很长，但每封信都是一小段白天。你的信刚在我窗台落下。" },
  { id: "maya", name: "玛雅", city: "南岛", country: "新西兰", lat: -45.03, lng: 168.66, km: 9800, vibe: "把海浪的声音装进瓶子里", palette: "#63a48b", greeting: "Kia ora！今天在海边捡到一块形状像云的石头，第一时间想到了你。" },
  { id: "sofia", name: "索菲亚", city: "乌斯怀亚", country: "阿根廷", lat: -54.8, lng: -68.3, km: 17300, vibe: "住在世界尽头，替旅人留门", palette: "#7f86b8", greeting: "¡Hola! 这里是离南极最近的邮局。信使是信天翁，它问你有没有好好吃饭。" },
  { id: "anais", name: "阿奈丝", city: "科尔马", country: "法国", lat: 48.08, lng: 7.36, km: 9100, vibe: "在花窗后面写很慢的诗", palette: "#b58bb1", greeting: "Bonjour，刚烤好的薰衣草饼干和一张画了一半的明信片，一起上路啦。" },
];

export const FRIEND_GIFT_POOLS: Record<string, string[]> = {
  aoi: ["wind-chime", "tea-set", "koi-flag"],
  nadia: ["lantern", "woven-blanket", "star-bottle"],
  elias: ["radio", "dreamcatcher", "snow-globe"],
  maya: ["monstera", "paper-plane", "driftwood"],
  sofia: ["bookshelf", "mini-globe", "penguin-plush"],
  anais: ["tea-set", "cuckoo-clock", "music-box"],
};

const RARITY_WEIGHT: Record<string, number> = { N: 6, R: 3.2, SR: 1.4 };

function rand(seedBase: number) {
  let s = seedBase % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* ───────────────────────── 回信生成 ───────────────────────── */

const KEYWORD_HOOKS: Array<{ keys: string[]; replies: string[] }> = [
  {
    keys: ["雨", "下雨"],
    replies: [
      "读到你说起雨，我抬头时{city}也刚好落雨了。原来我们隔着{km}公里，淋的是同一场云。雨天适合把窗户擦得很亮，等一封新的信。",
      "你那里下雨了呀。我把椅子搬到窗边，听雨数到第七滴，忽然觉得很安静——像是世界在替你说那些没写完的话。",
    ],
  },
  {
    keys: ["累", "疲", "辛苦", "忙"],
    replies: [
      "辛苦啦。如果疲惫是一种天气，那它过境的时候就请好好休息，不必撑伞，也不必赶路。我在这边替你看着炉火，它烧得很慢，很稳。",
      "听到你累了，我很想去给你倒一杯热的东西。距离做不到的事，就让这封信来做吧：请允许自己今晚什么都不完成，只做一颗被海浪轻轻冲刷的石头。",
    ],
  },
  {
    keys: ["开心", "快乐", "高兴", "棒", "好耶"],
    replies: [
      "你的快乐翻过{km}公里的山和海，落进我的窗台，连墨迹都是笑着的。我把这份好心情压在书里，下次阴天的时候翻出来晒一晒。",
      "看到你心情很好，我也不自觉地绕着屋子走了一圈，给每盆植物都说了你的好消息。它们表示：叶片哗哗，就是掌声。",
    ],
  },
  {
    keys: ["晚安", "夜", "失眠", "睡"],
    replies: [
      "把时间调成夜间模式：月光已就位，星星已点名，{city}的风已经放轻脚步。这封信到此为止刚刚好——剩下的位置，留给你的好梦。晚安。",
      "夜深了，写信给你的人要去给明天的灯添油了。愿你的梦里有一段很软的海岸，潮水涨一次，烦恼就少一粒沙。晚安，远方的朋友。",
    ],
  },
  {
    keys: ["猫"],
    replies: [
      "你说起猫的时候，我家窗台上的那只刚好翻了个身，把阳光压得扁扁的。猫大概是所有时区通用的安慰剂——请代我向你那边的猫问好。",
    ],
  },
  {
    keys: ["海", "浪"],
    replies: [
      "我也是，总在想海。海有一种很古老的本领：不管多远的人望向它，目光都会在同一片蓝色里相遇。下次我们约在涨潮的时候一起想海吧。",
    ],
  },
  {
    keys: ["谢谢", "感谢"],
    replies: [
      "不用谢呀。人与人之间的距离，本来就是要靠这样的小事一寸一寸缩短的。你寄来的不是信，是{km}公里之外，有人正在认真生活的证据。",
    ],
  },
];

const GENERIC_REPLIES: Record<string, string[]> = {
  aoi: [
    "檐廊下风铃响了两声，我就猜到是你的信到了。{city}的枫叶正当红，风一吹，整条巷子都在沙沙地鼓掌。你在{city2}也要好好吃饭、好好睡觉。下次想试试用茶水染纸给你写信。",
    "今天去了趟旧书店，老板送了我一张昭和年间的邮票，我想都没想就贴在了给你的信封上。旧时光就应该寄给珍惜它的人。愿你读信的时候，窗外刚好有一阵很温柔的风。",
    "你写来的字我看了三遍。第一遍看意思，第二遍看笔画的轻重，第三遍，纯属舍不得放下。{city}今天下了太阳雨，我把这一幕画在了信纸的角落，请查收。",
  ],
  nadia: [
    "市集收摊后，我喜欢爬上天台看星星一颗一颗被点亮。昨晚第八颗亮起的时候，我想起了你的来信，于是把它读给了风听。风说，它愿意免费替你回个拥抱。",
    "给你寄信的时候，隔壁摊位的老人往信封上撒了一小撮藏红花，说这是「旅途平安」的意思。所以你要慢慢拆开，别弄洒了这份祝福。{city}的夜很亮，你的城呢？",
    "今天学会了用薄荷茶在羊皮纸上写字，第一行写的就是你的名字。沙漠里的夜其实不冷，因为有这么多的灯火、故事，和远方朋友的回音。",
  ],
  elias: [
    "极夜开始了，太阳要很久才露一次面，但极光接管了天空。我试着把你的名字对着极光念了三遍，据说这样愿望会上传到很高的地方。你那边，天黑了也会有一点绿光吗？",
    "收音机昨晚自己响了，放的是一首我没听过的爵士。我决定相信那是你托海浪调频送过来的曲子。回礼正在准备，请给你的壁炉边留一个小小的位置。",
    "雪落了整夜，清晨出门时世界安静得像按下了静音键。我踩着新雪去邮局，身后一串脚印——其中的七步，是专门走向你的方向。",
  ],
  maya: [
    "今天的海风是椰子味的（好吧，可能是我早餐的吐司味）。退潮后的沙滩像一张刚熨好的信纸，我写下「远方的朋友，祝今天顺利」，然后看着浪一个字一个字地签收。",
    "森林里新认识了几只不怕人的知更鸟，我把你的故事讲给它们听，它们叽叽喳喳地表示：这么远的地方也有人惦记，真好。南半球的星光正在赶来的路上，请查收。",
    "把院子里的龟背竹分了一株小苗（画上扮的），它说很想去你的窗台看看北半球的天空。植物可真浪漫，一句「想你了」都长得那么认真。",
  ],
  sofia: [
    "世界尽头今天停电了半小时，大家反而都聚到了街上。有人弹吉他，有人分热可可，我借着烛光给你写了这封信。黑暗有个好处：星星显得特别近，像我们之间的距离。",
    "港口来了一只很大的信天翁，水手说它能一口气飞过半个地球。我把你的信绑在它视野的方向——也许下一次抬头，你看到的云就是它替我问好的棉花糖。",
    "这里的夏天是极昼，凌晨两点天还亮着，很适合失眠的人假装自己不孤单。但知道你也在某个时区醒着，我就真的不孤单了。",
  ],
  anais: [
    "窗外那扇花窗今天被关在里面的阳光涂得很漂亮。我把它画下来裱进信封，希望它翻山越海之后，还保留着一丁点蜂蜜色的温度。你的城市最近是什么颜色？",
    "面包店老板娘问我最近老往邮局跑什么，我说：「给一个很远很远的朋友寄信，一天不寄，就觉得地球上少了点什么。」她让我转交一句 Bon courage，加油，被很多人偷偷惦记着的人。",
    "给八音盒上发条的时候想：要是每封信都能自己唱一段歌就好了。于是我在信纸边缘画了一排音符，看到它们的时候，请你哼一句——哼什么都可以，曲子自己会长大。",
  ],
};

const AMBIENT_TEMPLATES: Record<string, string[]> = {
  aoi: ["没有经过你的同意，{city}的樱花提前替我寄了一封问候。邮戳是风盖的，内容是：远行的人啊，请按时飘落，也请按时开花。", "今天的晚霞好看得很过分，我拍了下来（用眼睛，加了一点想象力的相纸）。照片在这封信的夹层里，请在心情最平的那一页翻看。"],
  nadia: ["天台上的星星今晚开会，议题是「如何闪得更温柔一点」，散会前一致通过了给你的致意，由第七颗最亮的负责送达。请抬头验收。", "沙漠旅人教会我一件事：绿洲再大，也要一口一口地喝水；日子再长，也要一封一封地写信。这封信，是今天的那一封。"],
  elias: ["极光预测说今晚会有一场「中等规模的浪漫」。我把收音机调到空白频段，据说那是留声的好位置。如果你也听到了沙沙声，那是我在说：一切安好。", "雪停了两小时，世界洁白得能照出心里的灰尘。我把灰尘掸了掸，腾出一大块干净的地方，写上了你的名字。"],
  maya: ["今天海边起了一层薄薄的雾，帆船都像浮在云上。我站在雾里替你许了个小小的愿望——不说是什么，说出来，浪就要笑出声啦。", "知更鸟衔来一枚最圆的鹅卵石，按照森林的规矩，捡到最圆的东西要送给远方的朋友。请在心里伸手接住它：圆润、微凉、带着潮水味。"],
  sofia: ["世界尽头的邮局今天来了一只迷路的企鹅，大家都围着想留它过夜，但它歇够就继续赶路了。我忽然觉得：所有认真赶路的人，都值得被远方惦记，比如你。", "极昼的光把影子拉得很长很长，长得快要够到你那边了。如果你傍晚看到一道格外温柔的长影子，请替我向它点点头。"],
  anais: ["薰衣草田开始收割了，拖拉机一过，整条巷子都是紫色的味道。我把口袋里最后一把干花夹进了信里，数量不多，刚好够一个深呼吸。", "面包出炉前的十分钟是小镇最安静的时刻，所有人都在等。我把这段时间的安静装进了这封信，请放在枕头边使用。"],
};

function fillMessage(tpl: string, friend: (typeof FRIENDS)[number], city: string) {
  return tpl
    .replaceAll("{city}", friend.city)
    .replaceAll("{km}", friend.km.toLocaleString("en-US"))
    .replaceAll("{city2}", city);
}

export function composeReply(friendId: string, userMessage: string, city: string, nonce: number) {
  const friend = FRIENDS.find((f) => f.id === friendId) ?? FRIENDS[0];
  const rng = rand(Math.floor(Date.now() / 1000) + nonce * 97 + userMessage.length * 13);
  for (const hook of KEYWORD_HOOKS) {
    if (hook.keys.some((k) => userMessage.includes(k))) {
      const pick = hook.replies[Math.floor(rng() * hook.replies.length)];
      return fillMessage(pick, friend, city);
    }
  }
  const pool = GENERIC_REPLIES[friend.id] ?? GENERIC_REPLIES.aoi;
  const pick = pool[Math.floor(rng() * pool.length)];
  return fillMessage(pick, friend, city);
}

export function composeAmbient(friendId: string, city: string, nonce: number) {
  const friend = FRIENDS.find((f) => f.id === friendId) ?? FRIENDS[0];
  const rng = rand(Math.floor(Date.now() / 3600000) + nonce * 31);
  const pool = AMBIENT_TEMPLATES[friend.id] ?? AMBIENT_TEMPLATES.aoi;
  return fillMessage(pool[Math.floor(rng() * pool.length)], friend, city);
}

export function pickGiftForFriend(friendId: string, ownedItemIds: string[], nonce: number) {
  const pool = FRIEND_GIFT_POOLS[friendId] ?? [];
  const candidates = pool
    .map((id) => ITEMS.find((i) => i.id === id)!)
    .filter(Boolean)
    .filter((i) => !ownedItemIds.includes(i.id));
  if (candidates.length === 0) return null;
  const rng = rand(Math.floor(Date.now() / 1000) + nonce * 53 + 7);
  const total = candidates.reduce((s, i) => s + (RARITY_WEIGHT[i.rarity] ?? 3), 0);
  let roll = rng() * total;
  for (const c of candidates) {
    roll -= RARITY_WEIGHT[c.rarity] ?? 3;
    if (roll <= 0) return c.id;
  }
  return candidates[candidates.length - 1].id;
}

const STYLES = ["morning", "sea", "leaf", "night", "clay"];
const STAMPS = ["wave", "mountain", "bird", "sprout", "moon"];

export function randomStyle(n: number) {
  return STYLES[n % STYLES.length];
}
export function randomStamp(n: number) {
  return STAMPS[n % STAMPS.length];
}

