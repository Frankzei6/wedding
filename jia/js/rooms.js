// 房间数据：坐标是户型图自己的像素坐标系（plan.png 裁过之后，508 x 648）
window.PLAN = {
  image: "assets/plan.png",
  view: { w: 508, h: 648 },

  rooms: [
    {
      id: "living",
      name: "客厅",
      sub: "LIVING ROOM",
      hot: { x: 269, y: 128, w: 203, h: 482 },
      photo: "assets/living-room.jpg",
      link: "https://www.kujiale.com/xiaoguotu/pano/3FOLV83LDB5V",
      linkLabel: "走进客厅 · 720°",
      note: "沙发对着那面墙，晚上灯一开最好看。",
    },
    {
      id: "bedroom",
      name: "主卧",
      sub: "MASTER BEDROOM",
      hot: { x: 35, y: 37, w: 217, h: 309 },
      photo: "assets/bedroom.jpg",
      link: "https://www.kujiale.com/xiaoguotu/pano/3FOLVMCFNTNM",
      linkLabel: "走进主卧 · 720°",
      note: "床头朝南，早上是自然醒。",
    },
    {
      id: "bath",
      name: "卫生间",
      sub: "BATHROOM",
      hot: { x: 56, y: 468, w: 115, h: 142 },
      photo: "assets/bathroom.jpg",
      link: "https://pano.kujiale.com/xiaoguotu/pano/3FOLW4VB8HBD?friendid=3FO4J2WNOXV4",
      linkLabel: "走进卫生间 · 720°",
      note: "干湿分开，镜柜里能塞下两个人的东西。",
    },
  ],
};
