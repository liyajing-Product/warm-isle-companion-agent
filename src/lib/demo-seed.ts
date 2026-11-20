export const INITIAL_INVENTORY = [
    { itemId: "cat", source: "starter", note: "小岛的原住民", placed: true, x: 20, y: 74, scale: 1, rot: -2 },
    { itemId: "floor-lamp", source: "starter", note: "夜里的一小片黄昏", placed: true, x: 82, y: 62, scale: 1, rot: 0 },
    { itemId: "rug", source: "starter", note: "软乎乎的年轮", placed: true, x: 44, y: 78, scale: 1, rot: 0 },
  ];
export const INITIAL_CARDS = [
    {
      direction: "in",
      friendId: "aoi",
      message:
        "欢迎来到暖屿。听说这座小岛会漂向写信最多的人的心上。我替你种下了第一盆绿芽，就放在礼物里寄给你啦——愿你的小屋，从今天起慢慢长出四季。",
      style: "leaf",
      stamp: "sprout",
      giftItemId: "sprout-pot",
      giftClaimed: false,
      giftName: "第一盆绿芽",
      read: false,
      ambient: false,
      availableAt: new Date(),
    },
    {
      direction: "in",
      friendId: "nadia",
      message:
        "欢迎来到暖屿，远方的旅人。马拉喀什的夜市今晚格外热闹，我把最后一盏灯的灯火折了一角，夹进这封信里。愿你的路，永远有一小片暖光。",
      style: "clay",
      stamp: "moon",
      read: true,
      ambient: false,
      availableAt: new Date(Date.now() - 1000 * 60 * 60 * 26),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26),
    },
    {
      direction: "out",
      friendId: "elias",
      message:
        "你好，埃利亚斯。我在一座会漂流的小岛上开始新的生活了。这里的夜很静，炉火很暖。如果你那边的极光有空，请代我向星星问声好。",
      style: "night",
      stamp: "wave",
      read: true,
      ambient: false,
      availableAt: new Date(Date.now() - 1000 * 60 * 60 * 30),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30),
    },
  ];
