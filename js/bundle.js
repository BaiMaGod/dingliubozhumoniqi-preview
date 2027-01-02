"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __decorateClass = (decorators, target, key, kind) => {
    var result = kind > 1 ? void 0 : kind ? __getOwnPropDesc(target, key) : target;
    for (var i = decorators.length - 1, decorator; i >= 0; i--)
      if (decorator = decorators[i])
        result = (kind ? decorator(target, key, result) : decorator(result)) || result;
    if (kind && result) __defProp(target, key, result);
    return result;
  };

  // src/StudioFrames.ts
  var frames = {
    "plant": ["scenes", 0, 0, 768, 575],
    "studio": ["scenes", 0, 577, 768, 575],
    "cloud": ["stationery", 2, 2, 626, 498],
    "loose": ["stationery", 632, 2, 576, 675],
    "ribbon": ["stationery", 2, 681, 624, 288],
    "bow": ["stationery", 630, 681, 624, 206],
    "sunk": ["feed", 2, 2, 512, 452],
    "steady": ["feed", 518, 2, 512, 456],
    "push": ["feed", 1034, 2, 512, 455],
    "stop": ["feed", 2, 462, 512, 592],
    "surprise": ["feed", 518, 462, 512, 534],
    "dusk": ["feed", 1034, 462, 512, 79],
    "wood": ["feed", 2, 1058, 76, 115],
    "skyTop": ["feed", 82, 1058, 358, 20],
    "skyBase": ["feed", 444, 1058, 243, 10],
    "skyLeft": ["feed", 691, 1058, 77, 132],
    "skyRight": ["feed", 772, 1058, 77, 132],
    "skyLeftRain": ["feed", 853, 1058, 77, 135],
    "skyRightRain": ["feed", 934, 1058, 77, 135],
    "skyLeftPush": ["feed", 1015, 1058, 77, 133],
    "skyRightPush": ["feed", 1096, 1058, 77, 133],
    "journal": ["pages", 2, 2, 427, 250],
    "goals": ["pages", 433, 2, 427, 248],
    "milestones": ["pages", 864, 2, 427, 192],
    "photos": ["pages", 2, 256, 512, 167],
    "thought": ["pages", 518, 256, 512, 345],
    "lamp": ["pages", 1034, 256, 472, 338],
    "coverCat": ["pages", 2, 605, 134, 189],
    "coverPose": ["pages", 140, 605, 134, 189],
    "coverDance": ["pages", 278, 605, 132, 189],
    "avatar": ["icons", 2, 2, 136, 136],
    "check": ["icons", 142, 2, 64, 64],
    "play": ["icons", 210, 2, 62, 64],
    "like": ["icons", 276, 2, 62, 54],
    "people": ["icons", 342, 2, 68, 58],
    "thumb": ["icons", 414, 2, 67, 59],
    "palette": ["icons", 485, 2, 112, 95],
    "scissors": ["icons", 601, 2, 113, 91],
    "slate": ["icons", 718, 2, 108, 97],
    "calendar": ["icons", 830, 2, 72, 55],
    "close": ["icons", 906, 2, 59, 58],
    "back": ["icons", 969, 2, 68, 66],
    "key": ["icons", 1041, 2, 54, 55],
    "plus": ["icons", 1099, 2, 49, 49],
    "shutter": ["icons", 1152, 2, 154, 156],
    "badge": ["icons", 1310, 2, 97, 101],
    "goldBadge": ["icons", 1411, 2, 97, 103],
    "silverBadge": ["icons", 2, 162, 97, 104],
    "flower": ["icons", 103, 162, 64, 80],
    "danceCover": ["icons", 171, 162, 106, 106],
    "homeIcon": ["icons", 281, 162, 54, 46],
    "note": ["icons", 339, 162, 105, 100],
    "clap": ["icons", 448, 162, 77, 61],
    "star": ["icons", 529, 162, 82, 59],
    "flag": ["icons", 615, 162, 88, 59],
    "sketch": ["icons", 707, 162, 169, 17],
    "heart": ["icons", 880, 162, 43, 44],
    "camera": ["icons", 927, 162, 89, 91],
    "shootFirst": ["controls", 3, 3, 351, 118],
    "create": ["controls", 360, 3, 536, 168],
    "shootNow": ["controls", 902, 3, 397, 117],
    "speed": ["controls", 1305, 3, 374, 103],
    "post": ["controls", 3, 177, 389, 123],
    "pull": ["controls", 398, 177, 356, 81],
    "settle": ["controls", 760, 177, 319, 91],
    "keep": ["controls", 1085, 177, 331, 102],
    "home": ["controls", 1422, 177, 194, 87],
    "again": ["controls", 3, 306, 246, 85],
    "againWide": ["controls", 255, 306, 354, 111],
    "raise": ["controls", 615, 306, 248, 89],
    "showTasks": ["controls", 869, 306, 268, 84],
    "collect": ["controls", 1143, 306, 323, 111],
    "roomUp": ["controls", 3, 423, 351, 112],
    "done": ["controls", 360, 423, 234, 85],
    "keepShooting": ["controls", 600, 423, 231, 92],
    "leave": ["controls", 837, 423, 179, 89],
    "reconnect": ["controls", 1022, 423, 310, 96],
    "buy": ["controls", 1338, 423, 336, 104],
    "cheer": ["controls", 3, 541, 337, 107],
    "toRoom": ["controls", 346, 541, 344, 108],
    "closeRed": ["controls", 696, 541, 64, 62],
    "switchOn": ["controls", 766, 541, 99, 51],
    "switchOff": ["controls", 871, 541, 99, 50],
    "stepTopic": ["controls", 976, 541, 76, 40],
    "stepShoot": ["controls", 1058, 541, 82, 39],
    "stepEdit": ["controls", 1146, 541, 80, 39],
    "stepPost": ["controls", 1232, 541, 79, 40],
    "stepActiveTopic": ["controls", 1317, 541, 86, 42],
    "stepActiveShoot": ["controls", 1409, 541, 103, 49],
    "stepActiveEdit": ["controls", 1518, 541, 95, 48],
    "stepActivePost": ["controls", 3, 655, 93, 46],
    "growthTitle": ["controls", 102, 655, 220, 67],
    "gearTitle": ["controls", 328, 655, 216, 60],
    "finishMark": ["controls", 550, 655, 268, 71],
    "fastStart": ["controls", 824, 655, 482, 90],
    "tapHint": ["controls", 1312, 655, 141, 87],
    "audioBadge": ["controls", 3, 751, 304, 94],
    "audioGlyph": ["controls", 313, 751, 158, 56],
    "motionGlyph": ["controls", 477, 751, 234, 65],
    "exitBadge": ["controls", 717, 751, 397, 105],
    "networkBadge": ["controls", 1120, 751, 396, 110],
    "shortage": ["controls", 3, 867, 335, 102],
    "levelArrow": ["controls", 344, 867, 52, 43],
    "leafCorner": ["controls", 402, 867, 85, 65],
    "daisy": ["controls", 493, 867, 65, 56],
    "lampTitle": ["controls", 564, 867, 154, 53],
    "cameraBonus": ["controls", 724, 867, 64, 50],
    "sunburst": ["controls", 794, 867, 54, 48],
    "leftBud": ["controls", 854, 867, 94, 71],
    "rightBud": ["controls", 954, 867, 63, 56],
    "sprig": ["controls", 1023, 867, 41, 36],
    "taskHeading": ["controls", 1070, 867, 295, 92],
    "latestHeading": ["controls", 1371, 867, 310, 74],
    "tabGoal": ["controls", 3, 975, 135, 48],
    "tabDaily": ["controls", 144, 975, 136, 47],
    "tabFans": ["controls", 286, 975, 138, 47],
    "tabGoalOn": ["controls", 430, 975, 150, 53],
    "tabDailyOn": ["controls", 586, 975, 151, 54],
    "tabFansOn": ["controls", 743, 975, 149, 53],
    "cutOpen": ["controls", 898, 975, 155, 122],
    "cutHigh": ["controls", 1059, 975, 153, 122],
    "cutEnd": ["controls", 1218, 975, 156, 123],
    "notes": ["controls", 1380, 975, 84, 72],
    "question": ["controls", 1470, 975, 44, 58],
    "tapFinger": ["controls", 1520, 975, 100, 112],
    "guideCloud": ["controls", 3, 1104, 335, 201],
    "levelBadge": ["controls", 344, 1104, 349, 136],
    "prizeBadge": ["controls", 699, 1104, 408, 151],
    "resultBadge": ["controls", 1113, 1104, 416, 138],
    "softRoom": ["controls", 3, 1311, 208, 452],
    "softRoom1": ["controls", 217, 1311, 208, 452],
    "softRoom2": ["controls", 431, 1311, 208, 452],
    "page": ["paper", 4, 4, 720, 824],
    "card": ["paper", 732, 4, 364, 268],
    "label": ["paper", 1104, 4, 508, 117],
    "row": ["paper", 4, 836, 657, 194],
    "blush": ["paper", 669, 836, 349, 201],
    "lime": ["paper", 1026, 836, 349, 201],
    "wallet": ["paper", 4, 1045, 444, 112],
    "ledge": ["paper", 456, 1045, 710, 399],
    "activeGear": ["paper", 1174, 1045, 364, 325],
    "small": ["paper", 4, 1452, 324, 128]
  };

  // src/Presentation.ts
  var COLORS = { ink: "#233f40", muted: "#79634f", cream: "#fff1d6", paper: "#ebbe8c", green: "#286c60", light: "#dce8c9", peach: "#f47755", line: "#dbb58b", border: "#365657", goldInk: "#a55329" };
  var STATUSES = {
    "测试流量": { fill: "#c9ead7", border: "#477b70", ink: "#235b53", icon: "chart", title: "初次推荐", copy: "作品出发了，等待第一批观众的回应" },
    "维持": { fill: "#c9ead7", border: "#477b70", ink: "#235b53", icon: "chart", title: "稳定增长", copy: "喜欢你的人，正在慢慢聚集" },
    "推流": { fill: "#ffcf88", border: "#b96a32", ink: "#9b3f20", icon: "growth", title: "推流中！", copy: "更多观众正在发现你的作品" },
    "爆火": { fill: "#ffe1a1", border: "#d95f36", ink: "#b43c24", icon: "flame", title: "爆款诞生！", copy: "你的作品，正在被越来越多人喜欢" },
    "沉没": { fill: "#c7d4e5", border: "#7288a3", ink: "#465d7b", icon: "film", title: "暂时沉没", copy: "这次没被看见，下条再试试" },
    "停流": { fill: "#cbd0df", border: "#78869c", ink: "#4b5870", icon: "check", title: "本轮推荐结束", copy: "推荐已结束，这条作品的收获已保留" }
  };
  function statusStyle(event) {
    return STATUSES[event] || STATUSES["测试流量"];
  }
  function displayNumber(n) {
    const v = Math.max(0, Math.floor(Number.isFinite(n) ? n : 0));
    return v >= 1e8 ? (v / 1e8).toFixed(2) + "亿" : v >= 1e4 ? (v / 1e4).toFixed(2) + "万" : v.toLocaleString("zh-CN");
  }

  // src/UI.ts
  var palette = COLORS;
  var headingFont = "studio-round";
  function softShadow(node, w, h) {
    const texture = Laya.loader.getRes("resources/ui-shadow-v161.png");
    if (texture) node.graphics.draw9Grid(texture, -12, -7, w + 24, h + 27, [32, 32, 32, 32]);
  }
  function surface(node, w, h, top, bottom, border, radius = 16, shadow = 0) {
    const g = node.graphics;
    if (shadow) {
      softShadow(node, w, h);
      g.drawRoundRect(0, shadow, w, h, radius, radius, radius, radius, bottom || "#d8ddcf");
    }
    g.drawRoundRect(0, 0, w, h, radius, radius, radius, radius, top, border || palette.border, 2);
  }
  function box(parent, x, y, w, h, color = palette.cream, radius = 18, name = "") {
    const node = new Laya.Sprite();
    node.name = name;
    node.pos(x, y);
    node.size(w, h);
    if (radius >= 12 && (color === palette.cream || color === palette.light)) surface(node, w, h, color, color, palette.border, radius);
    else node.graphics.drawRoundRect(0, 0, w, h, radius, radius, radius, radius, color);
    parent.addChild(node);
    return node;
  }
  function text(parent, value, x, y, w, size = 16, color = palette.ink, bold = false, h = 36) {
    const node = new Laya.Text();
    node.text = value;
    node.font = bold ? headingFont : "creator-sans-v170";
    node.fontSize = size;
    node.color = color;
    node.bold = false;
    node.wordWrap = true;
    node.leading = 3;
    node.pos(x, y);
    node.size(w, h);
    node.mouseEnabled = false;
    parent.addChild(node);
    return node;
  }
  function centered(parent, value, x, y, w, size = 16, color = palette.ink, bold = false, h = 36) {
    const node = text(parent, value, x, y, w, size, color, bold, h);
    node.align = "center";
    node.valign = "middle";
    return node;
  }
  function button(parent, name, label, x, y, w, h, action2, enabled = true, primary = true) {
    const node = new Laya.Sprite();
    node.name = name;
    node.pos(x, y);
    node.size(w, h);
    parent.addChild(node);
    const hitW = Math.max(48, w), hitH = Math.max(48, h);
    node.hitArea = new Laya.Rectangle((w - hitW) / 2, (h - hitH) / 2, hitW, hitH);
    surface(node, w, h, primary ? palette.peach : palette.cream, primary ? "#b95639" : "#b8885a", palette.border, 16, h >= 42 ? 4 : 2);
    const caption = centered(node, label, 8, 0, w - 16, h >= 42 ? 15 : 12, primary ? "#fff9e6" : palette.ink, true, h);
    caption.name = "button-caption";
    node.mouseEnabled = enabled;
    node.alpha = enabled ? 1 : 0.5;
    if (enabled) {
      let startX = 0, startY = 0;
      node.on(Laya.Event.MOUSE_DOWN, node, () => {
        startX = Laya.stage.mouseX;
        startY = Laya.stage.mouseY;
        node.scale(0.985, 0.985);
      });
      node.on(Laya.Event.MOUSE_UP, node, () => node.scale(1, 1));
      node.on(Laya.Event.MOUSE_OUT, node, () => node.scale(1, 1));
      node.on(Laya.Event.CLICK, node, (e) => {
        e.stopPropagation();
        node.scale(1, 1);
        if (Math.hypot(Laya.stage.mouseX - startX, Laya.stage.mouseY - startY) < 14) action2();
      });
    }
    return node;
  }
  function progress(parent, x, y, w, ratio) {
    const node = box(parent, x, y, w, 9, palette.line, 4);
    const fill = Math.max(0, Math.min(1, ratio)) * w;
    if (fill > 0) node.graphics.drawRoundRect(0, 0, fill, 9, 4, 4, 4, 4, "#87a85e");
    return node;
  }
  function image(parent, url2, x, y, w, h, cover = false, anchorX = 0.5) {
    const texture = Laya.loader.getRes(url2);
    const node = new Laya.Sprite();
    node.pos(x, y);
    node.size(w, h);
    node.mouseEnabled = false;
    if (texture) {
      const factor = cover ? Math.max(w / texture.width, h / texture.height) : Math.min(w / texture.width, h / texture.height);
      const tw = texture.width * factor, th = texture.height * factor;
      node.graphics.drawImage(texture, (w - tw) * anchorX, (h - th) / 2, tw, th);
      node.scrollRect = new Laya.Rectangle(0, 0, w, h);
    }
    parent.addChild(node);
    return node;
  }
  function scroller(parent, y, height) {
    const panel = new Laya.Panel();
    panel.name = "scroll";
    panel.pos(16, y);
    panel.size(358, height);
    panel.scrollType = Laya.ScrollType.Vertical;
    panel.elasticEnabled = false;
    panel.vScrollBarSkin = "";
    parent.addChild(panel);
    return panel;
  }

  // src/StudioArt.ts
  var slices = /* @__PURE__ */ new Map();
  function region(key) {
    const [group, sx, sy, sw, sh] = frames[key];
    const atlas = Laya.loader.getRes("resources/studio-" + group + ".webp");
    if (!atlas) return null;
    let texture = slices.get(key);
    if (!texture || texture.destroyed || texture.bitmap !== atlas.bitmap) {
      texture = Laya.Texture.createFromTexture(atlas, sx, sy, sw, sh);
      slices.set(key, texture);
    }
    return texture;
  }
  function sprite(parent, key, x, y, w, h, radius = 0) {
    const node = new Laya.Sprite();
    node.name = "decoration:" + key;
    node.size(w, h);
    node.pos(x, y);
    node.mouseEnabled = false;
    parent.addChild(node);
    const texture = region(key);
    if (!texture) return node;
    node.graphics.drawImage(texture, 0, 0, w, h);
    if (radius > 0) {
      const mask = new Laya.Sprite();
      mask.graphics.drawRoundRect(0, 0, w, h, radius, radius, radius, radius, "#ffffff");
      node.mask = mask;
    }
    return node;
  }
  function coverArt(parent, key, x, y, w, h, radius = 0, focusY = 0.5) {
    const [, , , sw, sh] = frames[key], scale = Math.max(w / sw, h / sh);
    const clip = new Laya.Sprite();
    clip.size(w, h);
    clip.pos(x, y);
    clip.mouseEnabled = false;
    parent.addChild(clip);
    clip.scrollRect = new Laya.Rectangle(0, 0, w, h);
    sprite(clip, key, (w - sw * scale) / 2, (h - sh * scale) * focusY, sw * scale, sh * scale);
    if (radius) {
      const mask = new Laya.Sprite();
      mask.graphics.drawRoundRect(0, 0, w, h, radius, radius, radius, radius, "#fff");
      clip.mask = mask;
    }
    return clip;
  }
  function print(parent, key, x, y, w, h, shadow = false) {
    const [, , , sw, sh] = frames[key], scale = Math.min(w / sw, h / sh);
    const fw = sw * scale, fh = sh * scale;
    const n = new Laya.Sprite();
    n.name = "print:" + key;
    n.size(fw, fh);
    n.pos(x + (w - fw) / 2, y + (h - fh) / 2);
    n.mouseEnabled = false;
    parent.addChild(n);
    if (shadow) softShadow(n, fw, fh);
    sprite(n, key, 0, 0, fw, fh);
    return n;
  }
  function paperSurface(n, w, h, key) {
    const tex = region(key);
    const layer = new Laya.Sprite();
    layer.name = "paper:" + key;
    layer.mouseEnabled = false;
    n.addChild(layer);
    if (!tex) {
      layer.graphics.drawRoundRect(0, 0, w, h, 18, 18, 18, 18, "#fff7e8");
      return layer;
    }
    const corner = key === "page" ? 94 : key === "ledge" ? 75 : 52;
    const scale = Math.min(key === "card" && w < 150 ? 0.37 : 0.5, (Math.min(w, h) - 1) / (corner * 2));
    layer.scale(scale, scale);
    layer.graphics.draw9Grid(tex, 0, 0, w / scale, h / scale, [corner, corner, corner, corner]);
    return layer;
  }
  function paperBack(parent, x, y, w, h) {
    const t = Laya.loader.getRes("resources/studio-book.webp");
    const n = new Laya.Sprite();
    n.pos(x, y);
    n.size(w, h);
    n.mouseEnabled = false;
    parent.addChild(n);
    if (t) n.graphics.drawImage(t, 0, 0, w, h);
    return n;
  }
  function fitLabel(parent, value, x, y, w, h, size, ink2 = "#60351f") {
    const t = centered(parent, value, x, y, w, size, ink2, true, h);
    t.wordWrap = false;
    if (t.textWidth > w) t.fontSize = Math.max(10, Math.floor(size * w / t.textWidth));
    return t;
  }
  function plate(parent, x, y, w, h, fill = "#fff9ef", edge = "#f0c49e", radius = 18) {
    const n = new Laya.Sprite();
    n.size(w, h);
    n.pos(x, y);
    parent.addChild(n);
    n.mouseEnabled = false;
    softShadow(n, w, h);
    if (h >= 35 && w >= 72 && region("card")) {
      const green = ["#eff4d8", "#f3f7d8", "#f4f8d9", "#e4f3b8", "#eef2ce", "#f3f7dd"].includes(fill);
      const key = green ? "lime" : fill === "#ffe6df" ? "blush" : edge === "#f8b241" ? "activeGear" : ["#ffeab6", "#fff5e6", "#ffedc9"].includes(fill) ? "wallet" : w >= 250 && h >= w * 1.08 ? "page" : w / h < 1.9 ? "card" : w / h > 3.1 ? "label" : w < 184 ? "small" : "row";
      paperSurface(n, w, h, key);
      return n;
    }
    const r = Math.min(radius, h * 0.48, w * 0.48);
    n.graphics.drawRoundRect(0, 0, w, h, r, r, r, r, fill, "#fffdf5", 3);
    n.graphics.drawRoundRect(4, 4, w - 8, h - 8, r - 4, r - 4, r - 4, r - 4, null, edge, 1);
    return n;
  }

  // src/Morning.ts
  var ink = "#60351f";
  var url = (key) => "resources/peach-" + key + ".webp";
  function picture(parent, key, x, y, w, h, cover = false) {
    return image(parent, url(key), x, y, w, h, cover);
  }
  function sheet(parent, x, y, w, h, name = "") {
    const node = new Laya.Sprite();
    node.pos(x, y);
    node.size(w, h);
    node.name = name;
    parent.addChild(node);
    softShadow(node, w, h);
    paperSurface(node, w, h, w >= 250 && h > w * 1.08 ? "page" : w > 300 && h > 170 ? "ledge" : w / h > 2.3 ? "row" : "card");
    return node;
  }
  function chip(parent, key, x, y, w, h) {
    const tex = Laya.loader.getRes("resources/morning-" + key + ".webp");
    const layer = new Laya.Sprite();
    layer.pos(x, y);
    layer.size(w, h);
    layer.mouseEnabled = false;
    parent.addChild(layer);
    if (tex) layer.graphics.drawImage(tex, 0, 0, w, h);
    return layer;
  }
  function rays(parent, x, y) {
    print(parent, "sunburst", x - 16, y - 24, 34, 30);
  }
  var faces = {
    "开始拍摄": "shootNow",
    "点击加速": "speed",
    "发布作品": "post",
    "下拉刷新": "pull",
    "查看结算": "settle",
    "继续刷新": "keep",
    "再拍一条": "again",
    "回房间": "home",
    "升级房间": "roomUp",
    "太棒了": "raise",
    "完成": "done",
    "去看任务": "showTasks",
    "重新连接": "reconnect",
    "收下奖励": "collect",
    "继续拍摄": "keepShooting",
    "退出": "leave",
    "购买": "buy"
  };
  function action(parent, name, label, x, y, w, h, fn, enabled = true, style = "action", size = 20) {
    const b = button(parent, name, "", x, y, w, h, fn, enabled);
    b.graphics.clear();
    const cap = b.getChildByName("button-caption");
    cap.text = label;
    cap.wordWrap = false;
    if (label === "×") {
      print(b, name === "home" ? "close" : "closeRed", 0, 0, w, h, true);
      return b;
    }
    const face = name === "works-create" && label === "再拍一条" || name === "works-again" ? "againWide" : name === "tasks-room" ? "toRoom" : name === "dialog-primary" && label === "太棒了" && w > 235 ? "cheer" : faces[label];
    if (face && Laya.loader.getRes("resources/studio-controls.webp")) {
      cap.visible = false;
      print(b, face, 0, 0, w, h, true);
      if (["shootNow", "speed", "pull", "settle", "post", "keep", "raise", "done", "collect", "showTasks", "againWide", "reconnect", "buy", "roomUp", "cheer", "keepShooting"].includes(face))
        rays(b, w - (face === "buy" || face === "speed" ? 10 : Math.round(h * 0.36)), 5);
      return b;
    }
    chip(b, style, 0, 0, w, h);
    cap.zOrder = 1;
    cap.color = style === "action" ? "#ffffff" : ink;
    cap.fontSize = size;
    if (style === "action") {
      cap.stroke = 1.4;
      cap.strokeColor = "#cb4c45";
    }
    if (cap.textWidth > w - 17) cap.fontSize = Math.max(10, Math.floor(size * (w - 17) / cap.textWidth));
    if (name === "claim-all" && style === "action" && label.startsWith("一键")) {
      const x2 = 16, top = Math.floor((h - 29) / 2);
      const mark = new Laya.Sprite();
      mark.mouseEnabled = false;
      b.addChild(mark);
      const g = mark.graphics;
      g.drawRoundRect(x2, top + 7, 30, 23, 4, 4, 4, 4, "#fff9ed");
      g.drawLine(x2 + 15, top + 7, x2 + 15, top + 30, "#e6635b", 2);
      for (const off of [-5, 5]) g.drawCircle(x2 + 15 + off, top + 4, 5, null, "#fff9f0", 2);
      cap.x = 49;
      cap.width = w - 61;
      cap.fontSize = Math.min(21, Math.floor(cap.width / label.length));
      rays(b, w - 23, 6);
    }
    return b;
  }
  function back(parent, fn) {
    const b = button(parent, "home", "", 10, 12, 50, 50, fn);
    b.graphics.clear();
    sprite(b, "back", 0, 0, 50, 50, 25);
    return b;
  }
  function headingStrip(parent, label) {
    if (label === "博主能力") {
      print(parent, "growthTitle", 81, 18, 179, 56, true).name = "feed-heading";
      rays(parent, 249, 18);
      return;
    }
    chip(parent, "pill", 78, 9, 234, 59).name = "feed-heading";
    centered(parent, label, 80, 9, 230, 26, ink, true, 59).name = "heading-caption";
  }
  function tape(parent, x, y, angle, color) {
    const band = new Laya.Sprite();
    band.mouseEnabled = false;
    band.pos(x, y);
    band.rotation = angle;
    band.alpha = 0.87;
    band.graphics.drawRect(0, 0, 92, 28, color);
    for (let i = 0; i < 92; i += 10) band.graphics.drawRect(i, 0, 4, 28, "#ffffff66");
    for (let i = 0; i < 28; i += 10) band.graphics.drawRect(0, i, 92, 4, "#ffffff66");
    parent.addChild(band);
  }

  // src/rules/daily-tasks.ts
  var DAY = 864e5;
  var OFFSET = 8 * 36e5;
  var dailyDay = (now) => Math.floor((now + OFFSET) / DAY);
  var DAILY_TASKS = [
    { key: "work", title: "今天结算1条作品", description: "首条教学作品不计入。从下一条起，今天结算1条作品。", target: 1, coins: 20, points: 0 },
    { key: "topics", title: "今天结算2种题材的作品", description: "今天选择两种不同的题材，各结算1条作品。", target: 2, coins: 0, points: 1 },
    { key: "cuts", title: "今天剪辑时加入3个片段", description: "剪辑时点开头、高光或结尾，累计加入3个片段。单纯点击加速不计入。", target: 3, coins: 20, points: 0 }
  ];
  var progress2 = (d, key) => key === "work" ? d.works : key === "topics" ? d.topics.length : d.cuts;
  function ensureDaily(s, now = Date.now()) {
    const day = dailyDay(now);
    let d = s.tasks.daily;
    if (!d || d.version !== 1 || !Number.isSafeInteger(d.day) || d.day < 0) {
      d = s.tasks.daily = { version: 1, day, works: 0, topics: [], cuts: 0, claimed: [], pending: { coins: 0, points: 0, count: 0 } };
    }
    for (const key of ["works", "cuts"]) d[key] = Number.isSafeInteger(d[key]) && d[key] >= 0 ? d[key] : 0;
    d.topics = [...new Set((Array.isArray(d.topics) ? d.topics : []).filter((x) => ["cat", "pose", "dance"].includes(x)))];
    d.claimed = [...new Set((Array.isArray(d.claimed) ? d.claimed : []).filter((x) => DAILY_TASKS.some((t) => t.key === x)))];
    if (!d.pending || typeof d.pending !== "object" || Array.isArray(d.pending)) d.pending = {};
    for (const k of ["coins", "points", "count"]) d.pending[k] = Number.isSafeInteger(d.pending[k]) && d.pending[k] >= 0 ? d.pending[k] : 0;
    if (day > d.day) {
      for (const t of DAILY_TASKS) if (!d.claimed.includes(t.key) && progress2(d, t.key) >= t.target) {
        d.pending.coins += t.coins;
        d.pending.points += t.points;
        d.pending.count++;
      }
      d = s.tasks.daily = { version: 1, day, works: 0, topics: [], cuts: 0, claimed: [], pending: d.pending };
    }
    return d;
  }
  function recordDaily(s, kind, topic, now = Date.now()) {
    const d = ensureDaily(s, now);
    if (!s.works.length) return;
    if (kind === "cut") d.cuts = Math.min(3, d.cuts + 1);
    if (kind === "work") {
      d.works = Math.min(1, d.works + 1);
      if (topic && !d.topics.includes(topic)) d.topics.push(topic);
    }
  }
  function dailyList(s, now = Date.now()) {
    const d = ensureDaily(s, now);
    return DAILY_TASKS.map((t) => ({
      ...t,
      id: `daily_${d.day}_${t.key}`,
      group: "daily",
      action: "phone",
      current: progress2(d, t.key),
      status: !s.works.length ? "locked" : d.claimed.includes(t.key) ? "claimed" : progress2(d, t.key) >= t.target ? "ready" : "progress",
      complete: progress2(d, t.key) >= t.target
    }));
  }
  function dailyMeta(s, now = Date.now()) {
    const d = ensureDaily(s, now);
    return { date: new Date(d.day * DAY).toISOString().slice(0, 10), next: (d.day + 1) * DAY - OFFSET, pending: { ...d.pending }, unlocked: s.works.length > 0 };
  }

  // src/rules/studio.ts
  var EQUIPMENT = [
    { id: "lamp", name: "二手补光灯", price: 99, fans: 0, icon: "bulb", benefit: "未来作品质量 +10%", effect: "照亮下一条作品", x: 0.75, y: 0.39 },
    { id: "tripod", name: "稳定三脚架", price: 149, fans: 100, icon: "equipment", benefit: "内容质量 +3", effect: "拍摄更稳定", x: 0.72, y: 0.59 },
    { id: "mic", name: "桌面麦克风", price: 199, fans: 1e3, icon: "chat", benefit: "完播表现 +4", effect: "让声音更清楚", x: 0.92, y: 0.49 },
    { id: "computer", name: "剪辑笔记本", price: 399, fans: 1e3, icon: "film", benefit: "剪辑耗时缩短15%", effect: "更快剪出高光", x: 0.68, y: 0.48 },
    { id: "camera", name: "高清创作相机", price: 1299, fans: 1e4, icon: "equipment", benefit: "播放增长 +15%", effect: "吸引更多观众", x: 0.9, y: 0.56 }
  ];
  var ROOMS = [
    { tier: 0, name: "起步出租屋", price: 0, fans: 0, quality: 0, editFactor: 1, art: "room-interior-v103.webp" },
    { tier: 1, name: "温馨创作间", price: 249, fans: 100, quality: 2, editFactor: 0.95, art: "room-cozy-v130.webp" },
    { tier: 2, name: "专业工作室", price: 999, fans: 1e3, quality: 4, editFactor: 0.9, art: "room-studio-v130.webp" }
  ];
  var STAGE_UNLOCKS = { 100: "稳定三脚架、温馨创作间；200钱币创作补助", 1e3: "桌面麦克风、剪辑笔记本、专业工作室；500钱币设备补助", 1e4: "高清创作相机" };
  function migrateStudio(s) {
    const old = s.studio;
    if (!old || old.version !== 1) s.studio = { version: 1, tier: 0, gear: {}, celebrations: [] };
    const st = s.studio;
    st.tier = Number.isInteger(st.tier) ? Math.max(0, Math.min(2, st.tier)) : 0;
    if (!st.gear || typeof st.gear !== "object" || Array.isArray(st.gear)) st.gear = {};
    const lamp = !!s.lamp || st.gear.lamp === true;
    st.gear = Object.fromEntries(EQUIPMENT.map((e) => [e.id, e.id === "lamp" ? lamp : st.gear[e.id] === true]));
    s.lamp = lamp;
    st.celebrations = [...new Set((Array.isArray(st.celebrations) ? st.celebrations : []).filter((n) => Number.isSafeInteger(n) && n >= 100 && n <= s.fans))];
    return st;
  }
  function studioBenefits(s) {
    const room = ROOMS[s.studio.tier], gear = s.studio.gear;
    return { quality: room.quality + (gear.tripod ? 3 : 0), editFactor: room.editFactor * (gear.computer ? 0.85 : 1), completion: gear.mic ? 4 : 0, viewsFactor: gear.camera ? 1.15 : 1 };
  }

  // src/rules/tasks.ts
  var MILESTONES = [
    [100, "100", "萌新博主", 50, 1],
    [1e3, "1,000", "小透明UP", 100, 2],
    [1e4, "1万", "潜力新人", 200, 3],
    [1e5, "10万", "人气博主", 400, 4],
    [1e6, "100万", "百万大V", 800, 5],
    [1e7, "1,000万", "顶流博主", 1600, 6],
    [1e8, "1亿", "超级巨星", 3200, 8],
    [5e8, "5亿", "全球传奇", 5e3, 10],
    [1e9, "10亿", "世界级顶流", 1e4, 12]
  ];
  var LESSONS = [
    { id: "use_tripod", gearId: "tripod", coins: 30 },
    { id: "use_room1", roomTier: 1, points: 2 },
    { id: "use_mic", gearId: "mic", coins: 40 },
    { id: "use_computer", gearId: "computer", points: 2 },
    { id: "use_room2", roomTier: 2, points: 3 },
    { id: "use_camera", gearId: "camera", points: 3 }
  ];
  var SUBSIDIES = { 100: 200, 1e3: 500 };
  var CORE = ["first", "upgrade", "lamp", "topic", "works", "use_tripod", "use_room1", "use_mic", "use_computer"];
  var used = (lesson, inputs) => lesson.roomTier ? inputs?.roomTier >= lesson.roomTier : inputs?.gear?.[lesson.gearId] === true;
  function migrateTasks(s) {
    const valid = /* @__PURE__ */ new Set([...CORE, "score", "support_100", "support_1000", ...LESSONS.map((l) => l.id), ...MILESTONES.map((m) => "fan_" + m[0])]);
    if (!s.tasks || s.tasks.version !== 1) {
      const spent = Math.max(0, s.works.length * 2 - s.points);
      s.tasks = { version: 1, claimed: [], manualUpgrades: spent };
    }
    const t = s.tasks;
    t.claimed = [...new Set((Array.isArray(t.claimed) ? t.claimed : []).filter((id) => valid.has(id)))];
    t.manualUpgrades = Number.isFinite(t.manualUpgrades) ? Math.max(0, t.manualUpgrades) : 0;
    if (s.works.length && !t.claimed.includes("first")) t.claimed.push("first");
    const existing = Array.isArray(t.lessons) ? new Set(t.lessons) : null;
    t.lessons = LESSONS.filter((l) => t.claimed.includes(l.id) || (existing ? existing.has(l.id) : s.works.some((w) => used(l, w.inputs)))).map((l) => l.id);
    return t;
  }
  function make(id, title, description, current, target, coins, points, action2, extra = {}) {
    return { id, title, description, current, target, coins, points, action: action2, group: "growth", ...extra };
  }
  function useTask(s, lesson) {
    const { id, gearId, roomTier, coins = 0, points = 0 } = lesson;
    const item = roomTier ? ROOMS[roomTier] : EQUIPMENT.find((e) => e.id === gearId);
    const owned = roomTier ? s.studio.tier >= roomTier : s.studio.gear[gearId];
    const at = roomTier && owned ? ROOMS[s.studio.tier] : item;
    const done = s.tasks.lessons.includes(id);
    const prefix = (roomTier ? "在" : "用") + at.name;
    const title = done ? item.name + "创作完成" : owned ? prefix + "拍1条视频并结算" : roomTier ? "把" + ROOMS[s.studio.tier].name + "升级为" + item.name : "购买" + item.name;
    const description = owned ? (roomTier ? "房间已升级" : "设备已装备") + "，任选题材拍1条。\n推荐结束后点「查看结算」再回房间。" : roomTier ? "点「房间升级」，再点「升级房间」。\n升级后拍1条视频并结算。" : "自动装备，" + item.benefit + "。\n再拍1条视频并结算。";
    return make(
      id,
      title,
      description,
      Number(done),
      1,
      coins,
      points,
      owned ? "phone" : "equipment",
      {
        gearId,
        roomTier,
        owned,
        price: item.price,
        gate: item.fans,
        subject: item.name,
        caption: owned ? "去创作" : roomTier ? "房间升级" : "去购买"
      }
    );
  }
  function guide(s, t, ledger, milestones, daily) {
    const index = CORE.indexOf(t.id);
    const label = index >= 0 ? "成长目标  " + (index + 1) + " / " + CORE.length : "长期目标";
    let caption = t.caption || "去创作", action2 = t.action, instruction = t.description;
    let step = t.id.startsWith("use_") ? t.owned ? "第2步 · 创作" : "第1步 · " + (t.roomTier ? "升级" : "购买") : "";
    const ready = [...ledger, ...milestones, ...daily].filter((r) => r.status === "ready");
    const pending = s.tasks.daily.pending;
    const unclaimed = (key) => ready.reduce((sum, r) => sum + r[key], pending[key]);
    const gap = (t.action === "equipment" ? t.price : 0) - s.wallet;
    if (gap > 0) {
      const coins = unclaimed("coins");
      step = "还差 " + gap + " 金币";
      if (coins) {
        caption = "领取 " + coins + " 金币";
        action2 = "collect";
        instruction = "需要 " + t.price + " 金币，现有 " + s.wallet + " 金币。\n" + (coins >= gap ? "先领取手账奖励，就够购买了。" : "领完手账奖励还差 " + (gap - coins) + " 金币。");
      } else {
        const earn = daily.find((d) => d.status === "progress" && d.coins > 0);
        caption = "去创作";
        action2 = "phone";
        instruction = "需要 " + t.price + " 金币，现有 " + s.wallet + " 金币。\n" + (earn ? (earn.key === "cuts" ? "剪辑时再加" + (earn.target - earn.current) + "个片段" : "今天再结算1条视频") + "，可领" + earn.coins + "金币。" : s.fans < 1e3 ? "再涨" + (1e3 - s.fans) + "粉，解锁补助和播放收入。" : "继续创作，靠播放收入攒金币。");
      }
    } else if (t.id === "upgrade" && s.points < 1) {
      const claim = unclaimed("points") > 0;
      action2 = claim ? "collect" : "phone";
      caption = claim ? "领取奖励" : "去创作";
      instruction = claim ? "成长点不足，先领取手账里的成长点。" : "成长点不足，结算一条视频可得2成长点。";
    }
    if (s.active) {
      action2 = "phone";
      caption = "继续创作";
    }
    return { ...t, label, step, instruction, caption, action: action2 };
  }
  function taskList(s, now = Date.now()) {
    const claimed = new Set(s.tasks.claimed), works = s.works;
    const status = (t) => ({
      ...t,
      complete: t.current >= t.target,
      status: claimed.has(t.id) ? "claimed" : t.current >= t.target ? "ready" : "progress"
    });
    const lamp = EQUIPMENT.find((e) => e.id === "lamp");
    const unique = new Set(works.map((w) => w.topicId).filter(Boolean)).size;
    const lessons = LESSONS.map((l) => useTask(s, l));
    const ledger = [
      make("first", "结算第1条视频", "拍摄、剪辑并发布。\n推荐结束后查看结算，再回房间。", works.length, 1, 120, 0, "phone", { workReward: true }),
      make("upgrade", "手动升级1次能力", "点「成长」，再点任意能力旁的加号。\n消耗1成长点，自动升级不计。", s.tasks.manualUpgrades, 1, 0, 1, "growth", { caption: "去成长" }),
      make("lamp", "购买" + lamp.name, "购买后自动装备，马上完成任务。\n下一条视频的作品质量提升10%。", Number(s.lamp), 1, 30, 0, "equipment", { gearId: lamp.id, price: lamp.price, caption: "去购买" }),
      make("topic", "换个题材拍1条视频", "选一个没拍过的题材。\n发布并结算，累计完成2种题材。", unique, 2, 0, 2, "phone", { caption: "去选题" }),
      make("works", "累计结算3条视频", "已结算" + works.length + "条，还差" + Math.max(0, 3 - works.length) + "条。\n任选题材，发布后完成结算。", works.length, 3, 0, 2, "phone"),
      make("score", "可选挑战 · 拍摄达到80分", "连续点击拍摄，任意视频拍摄达到80分并结算。", works.reduce((best, w) => Math.max(best, Number(w.shot) || 0), 0), 80, 30, 0, "phone"),
      ...lessons.filter((t) => s.fans >= t.gate || t.current || claimed.has(t.id)),
      ...[100, 1e3].filter((n) => s.fans >= n || claimed.has("support_" + n)).map((n) => make("support_" + n, n === 100 ? "百粉创作补助" : "千粉设备补助", "达到" + n + "粉丝后领取补助。", s.fans, n, SUBSIDIES[n], 0, "phone"))
    ].map(status);
    const milestones = MILESTONES.map(([target, label, rank, coins, points]) => status(
      make(
        "fan_" + target,
        "冲刺 " + label + " 粉丝",
        target === 100 ? "解锁三脚架、房间升级和200金币创作补助。" : target === 1e3 ? "解锁麦克风、剪辑笔记本、专业工作室和500金币设备补助。新作品开放播放收入。" : target === 1e4 ? "解锁高清创作相机。" : target === 1e9 ? "获得世界级顶流纪念徽章。" : "获得称号「" + rank + "」。",
        s.fans,
        target,
        coins,
        points,
        "phone",
        { group: "milestones", rank, badge: target === 1e9 }
      )
    ));
    const daily = dailyList(s, now);
    const byId = new Map(ledger.map((t) => [t.id, t]));
    const gate = (n) => {
      const m = milestones.find((t) => t.target === n);
      return {
        ...m,
        subsidy: claimed.has("support_" + n) ? 0 : SUBSIDIES[n] || 0,
        group: "growth",
        label: "粉丝目标",
        title: "再涨" + (n - s.fans) + "粉丝",
        step: "目标 " + n + " 粉丝",
        instruction: "目前有 " + s.fans + " 粉丝，继续创作涨粉。\n" + (n === 100 ? "百粉解锁三脚架和房间升级。" : n === 1e3 ? "千粉解锁麦克风和播放收入。" : "万粉解锁高清创作相机。"),
        caption: s.active ? "继续创作" : "去创作"
      };
    };
    function next() {
      for (const id of CORE) {
        const t = byId.get(id);
        if (!t) return gate(lessons.find((l) => l.id === id).gate);
        if (t.status !== "progress") continue;
        if (id === "upgrade" && Object.values(s.stats).every((value) => value >= 50)) continue;
        return guide(s, t, ledger, milestones, daily);
      }
      const options = ["use_room2", "use_camera"].map((id) => byId.get(id)).filter((t) => t?.status === "progress");
      const target = options.find((t) => t.owned) || options.find((t) => t.price <= s.wallet) || options[0];
      if (target) return guide(s, target, ledger, milestones, daily);
      if (!byId.has("use_camera")) return gate(lessons.find((l) => l.id === "use_camera").gate);
      return null;
    }
    const current = next();
    return { growth: current ? [current] : [], ledger, milestones, daily };
  }
  function recordLesson(s, work, now) {
    const current = taskList(s, now).growth[0];
    const lesson = LESSONS.find((l) => l.id === current?.id);
    if (lesson && used(lesson, work.inputs)) s.tasks.lessons.push(lesson.id);
  }
  function milestoneRows({ milestones, ledger }) {
    return milestones.map((m) => {
      const grant = ledger.find((t) => t.id === "support_" + m.target && t.status === "ready");
      if (!grant) return m;
      const both = m.status === "ready";
      return {
        ...m,
        claimId: "stage_" + m.target,
        status: "ready",
        title: both ? m.target + "粉丝奖励与补助" : grant.title,
        coins: (both ? m.coins : 0) + grant.coins,
        points: both ? m.points : 0
      };
    });
  }
  var TASK_DISPLAY_PRIORITY = { progress: 0, ready: 1, locked: 2, claimed: 3 };
  function sortTasksForDisplay(items) {
    return [...items].sort((a, b) => (TASK_DISPLAY_PRIORITY[a.status] ?? 4) - (TASK_DISPLAY_PRIORITY[b.status] ?? 4));
  }
  function rankTitle(s) {
    return [...MILESTONES].reverse().find((m) => s.fans >= m[0])?.[2] || "新人博主";
  }

  // src/rules/creator-engine.ts
  var SAVE_KEY = "creator-simulator-ftue-v10";
  var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  var STAT_LABELS = { sense: "网感", luck: "幸运", filming: "拍摄", editing: "剪辑", trend: "热点敏感", persistence: "坚持" };
  var FAN_QUESTS = MILESTONES.map((m) => [m[0], "冲刺 " + m[1] + " 粉丝"]);
  var TOPICS = [
    { id: "cat", title: "小博主的第一支舞", tag: "表情舞蹈", bonus: { views: 15 } },
    { id: "pose", title: "表情包挑战", tag: "表情演绎", bonus: { fans: 30 } },
    { id: "dance", title: "星奇摇挑战", tag: "热门舞蹈", bonus: { firstViral: 5 } }
  ];
  function topicBonusLabel(bonus) {
    if (!bonus) return "";
    if (bonus.views) return "播放量 +" + bonus.views + "%";
    if (bonus.fans) return "新增粉丝 +" + bonus.fans + "%";
    return bonus.firstViral ? "首轮爆火率+" + bonus.firstViral + "%" : "";
  }
  function viewsFor(inputs, base) {
    const views = Math.round(base * (100 + (inputs.topicBonus?.views || 0)) / 100);
    return Math.round(views * (inputs.benefits?.viewsFactor || 1));
  }
  function addFans(v, base) {
    const rate = v.inputs.topicBonus?.fans;
    if (!rate) {
      v.fans += base;
      return;
    }
    v.baseFans = (v.baseFans || 0) + base;
    v.fans = Math.round(v.baseFans * (100 + rate) / 100);
  }
  function initial(seed = Math.floor(Math.random() * 4294967295)) {
    return {
      version: 1,
      seed: seed >>> 0,
      fans: 0,
      wallet: 100,
      views: 0,
      points: 0,
      lamp: false,
      stats: { sense: 1, luck: 1, filming: 1, editing: 1, trend: 1, persistence: 1 },
      works: [],
      active: null,
      grantClaimed: false
    };
  }
  function random(seed, id, round, channel) {
    let h = 2166136261;
    for (const c of `${seed}:${id}:${round}:${channel}`) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return (h >>> 0) / 4294967296;
  }
  function isValidSaveState(s) {
    return !!(s?.version === 1 && Array.isArray(s.works) && s.works.every((w) => w && typeof w === "object" && !Array.isArray(w)) && s.stats && Object.keys(STAT_LABELS).every((k) => Number.isFinite(s.stats[k]) && s.stats[k] >= 1) && ["fans", "wallet", "views", "points"].every((k) => Number.isFinite(s[k]) && s[k] >= 0) && (!s.active || ["shoot", "edit", "ready", "live", "ended"].includes(s.active.phase)));
  }
  var CreatorGame = class _CreatorGame {
    constructor(state = initial(), storage = null, clock = Date.now) {
      this.clock = clock;
      this.s = state;
      this.storage = storage;
      this.storageFailed = false;
      this.lastPersistedAt = 0;
      migrateStudio(this.s);
      migrateTasks(this.s);
      ensureDaily(this.s, this.clock());
    }
    static load(storage, clock = Date.now) {
      try {
        const s = JSON.parse(storage.getItem(SAVE_KEY) || "null");
        if (isValidSaveState(s)) {
          const g = new _CreatorGame(s, storage, clock);
          g.tick(clock());
          return g;
        }
      } catch {
      }
      return new _CreatorGame(initial(), storage, clock);
    }
    save() {
      try {
        this.storage?.setItem(SAVE_KEY, JSON.stringify(this.s));
        this.storageFailed = false;
        this.lastPersistedAt = this.clock();
      } catch {
        this.storageFailed = true;
      }
    }
    get room() {
      return ROOMS[this.s.studio.tier];
    }
    get benefits() {
      return studioBenefits(this.s);
    }
    get first() {
      return this.s.works.length === 0;
    }
    get unlocked() {
      return this.s.works.length > 0;
    }
    syncDaily() {
      const old = this.s.tasks.daily;
      ensureDaily(this.s, this.clock());
      if (old !== this.s.tasks.daily) {
        this.save();
        return true;
      }
      return false;
    }
    get daily() {
      return dailyMeta(this.s, this.clock());
    }
    get tasks() {
      this.syncDaily();
      return taskList(this.s, this.clock());
    }
    get title() {
      return rankTitle(this.s);
    }
    get quest() {
      return this.tasks.growth[0] || null;
    }
    get readyTaskCount() {
      const tasks = this.tasks;
      return new Set([...tasks.ledger, ...tasks.milestones, ...tasks.daily].filter((t) => t.status === "ready").map((t) => t.id)).size + this.daily.pending.count;
    }
    claimTasks(id = "all") {
      if (this.s.active) return false;
      const tasks = this.tasks, all = [...tasks.ledger, ...tasks.milestones, ...tasks.daily], pending = this.daily.pending;
      const bank = (id === "all" || id === "daily_pending") && pending.count > 0;
      const stage = id === "stage_100" || id === "stage_1000" ? id.slice(6) : null;
      const ready = all.filter((t) => t.status === "ready" && !t.workReward && (id === "all" || t.id === id || stage && (t.id === "fan_" + stage || t.id === "support_" + stage)));
      if (!ready.length && !bank) return false;
      const reward = { coins: bank ? pending.coins : 0, points: bank ? pending.points : 0, count: ready.length + (bank ? pending.count : 0), badge: false };
      if (bank) this.s.tasks.daily.pending = { coins: 0, points: 0, count: 0 };
      for (const t of ready) {
        if (t.group === "daily") this.s.tasks.daily.claimed.push(t.key);
        else this.s.tasks.claimed.push(t.id);
        reward.coins += t.coins;
        reward.points += t.points;
        reward.badge || (reward.badge = !!t.badge);
      }
      this.s.wallet += reward.coins;
      this.s.points += reward.points;
      this.save();
      return reward;
    }
    start(topicId = "cat") {
      if (this.s.active) return false;
      const topic = this.first ? TOPICS[0] : TOPICS.find((t) => t.id === topicId) || TOPICS[0];
      this.s.active = {
        id: this.s.works.length + 1,
        topicId: topic.id,
        title: topic.title,
        phase: "shoot",
        x: 0,
        y: 0,
        shootAt: 0,
        shootTaps: 0,
        shootLast: 0,
        shootSmooth: 0,
        shot: 0,
        taps: 0,
        cuts: [],
        remaining: 1e4,
        editAt: 0,
        views: 0,
        likes: 0,
        comments: 0,
        fans: 0,
        round: 0,
        tier: 0,
        event: "测试流量",
        history: [],
        claimed: false
      };
      this.save();
      return true;
    }
    move(dx, dy) {
      const v = this.s.active;
      if (v?.phase !== "shoot") return false;
      v.x = clamp(v.x + dx, -130, 130);
      v.y = clamp(v.y + dy, -100, 100);
      this.save();
      return true;
    }
    beginShoot(now = this.clock()) {
      const v = this.s.active;
      if (v?.phase !== "shoot" || v.shootAt) return false;
      v.shootAt = now;
      v.shootTaps = 0;
      v.shootSmooth = 0;
      v.shootLast = 0;
      this.save();
      return true;
    }
    shootTap(now = this.clock()) {
      const v = this.s.active;
      if (v?.phase !== "shoot" || !v.shootAt) return false;
      if (now - v.shootAt >= 7e3) {
        this.capture(v.shootAt + 7e3);
        return false;
      }
      if (now < v.shootAt || now < v.shootLast) return false;
      const gap = v.shootLast ? now - v.shootLast : 0;
      if (gap > 0 && gap <= 350) v.shootSmooth++;
      v.shootTaps++;
      v.shootLast = now;
      this.save();
      return true;
    }
    shootScore() {
      const v = this.s.active;
      if (!v) return 0;
      return Math.round(clamp(20 + Math.min(60, (v.shootTaps || 0) * 1.5) + Math.min(20, (v.shootSmooth || 0) * 0.5), 20, 100));
    }
    capture(now = this.clock()) {
      const v = this.s.active;
      if (v?.phase !== "shoot" || !v.shootAt || now - v.shootAt < 7e3) return false;
      v.shot = this.shootScore();
      v.phase = "edit";
      v.editAt = now;
      v.remaining = this.first ? 1e4 : Math.max(2500, 1e4 / (1 + 0.06 * (this.s.stats.editing - 1)) * this.benefits.editFactor);
      v.editTotal = v.remaining;
      this.save();
      return true;
    }
    tick(now = this.clock()) {
      const v = this.s.active;
      if (v?.phase === "shoot") {
        if (v.shootAt && now - v.shootAt >= 7e3) {
          this.capture(v.shootAt + 7e3);
          this.tick(now);
          return true;
        }
        return false;
      }
      if (v?.phase !== "edit") return false;
      const elapsed = Math.max(0, now - v.editAt);
      v.remaining = Math.max(0, v.remaining - elapsed);
      v.editAt = Math.max(v.editAt, now);
      if (v.remaining === 0) {
        v.phase = "ready";
        this.save();
      } else if (now - this.lastPersistedAt >= 1e3 || !this.lastPersistedAt) this.save();
      return v.phase === "ready";
    }
    edit(kind = "tap", now = this.clock()) {
      this.tick(now);
      const v = this.s.active;
      if (v?.phase !== "edit") return false;
      if (kind !== "tap" && (!["open", "highlight", "end"].includes(kind) || v.cuts.includes(kind))) return false;
      if (kind !== "tap") {
        v.cuts.push(kind);
        recordDaily(this.s, "cut", null, this.clock());
      }
      v.taps++;
      v.remaining = Math.max(0, v.remaining - (kind === "tap" ? 550 : 1800) * (1 + 0.025 * (this.s.stats.editing - 1)));
      if (v.remaining === 0) v.phase = "ready";
      this.save();
      return true;
    }
    publish() {
      const v = this.s.active;
      if (v?.phase !== "ready") return false;
      const s = this.s, t = TOPICS.find((t2) => t2.id === v.topicId) || TOPICS[0];
      v.inputs = { ...s.stats, lamp: s.lamp, audience: s.fans, first: this.first, topicBonus: this.first ? null : { ...t.bonus }, gear: { ...s.studio.gear }, roomTier: s.studio.tier, benefits: { ...this.benefits } };
      v.quality = Math.round(clamp((28 + v.shot * 0.4 + v.cuts.length * 5 + Math.min(12, (s.stats.filming - 1) * 1.2) + v.inputs.benefits.quality) * (s.lamp ? 1.1 : 1), 15, 100));
      v.completion = Math.round(clamp(35 + v.quality * 0.4 + v.cuts.length * 4 + v.inputs.benefits.completion, 0, 95));
      v.phase = "live";
      v.views = viewsFor(v.inputs, 180 + v.quality * 2);
      v.likes = Math.floor(v.views * 0.04);
      v.comments = Math.floor(v.views * 4e-3);
      addFans(v, Math.max(1, Math.floor(v.views * 0.012)));
      v.history.push({ round: 0, event: "测试流量", delta: v.views, target: v.views, tier: 0 });
      this.save();
      return true;
    }
    probabilities(v = this.s.active) {
      if (!v?.inputs) return null;
      const a = v.inputs, q = v.quality;
      const stop = clamp(0.055 + v.round * 0.025 + (v.round >= 5 ? 0.12 : 0), 0.055, 0.37);
      const sink = clamp(0.24 - (q - 40) * 4e-3 - (a.persistence - 1) * 8e-3, 0.025, 0.32);
      const viral = clamp(0.012 + (q - 50) * 6e-4 + (a.sense - 1) * 15e-4 + (a.luck - 1) * 2e-3 + (a.trend - 1) * 1e-3, 5e-3, 0.12);
      const boost = clamp(0.2 + (q - 50) * 4e-3 + (a.sense - 1) * 8e-3 + (a.heat || 0) * 4e-3, 0.12, 0.46);
      const budget = 1 - stop - sink, factor = Math.min(1, budget / (viral + boost));
      const upgrade = v.round === 1 ? Math.min(boost * factor, (a.topicBonus?.firstViral || 0) / 100) : 0;
      return { stop, sink, viral: viral * factor + upgrade, boost: boost * factor - upgrade, hold: Math.max(0, budget - (viral + boost) * factor) };
    }
    refresh() {
      const v = this.s.active;
      if (v?.phase !== "live") return false;
      v.round++;
      let event, delta = 0;
      const r = random(this.s.seed, v.id, v.round, "event"), p = this.probabilities(v);
      if (v.inputs.first) event = ["维持", "推流", "维持", "停流"][Math.min(v.round - 1, 3)];
      else if (v.round >= 8) event = "停流";
      else if (r < p.stop) event = "停流";
      else if (r < p.stop + p.sink) event = "沉没";
      else if (r < p.stop + p.sink + p.viral) event = "爆火";
      else if (r < p.stop + p.sink + p.viral + p.boost) event = "推流";
      else event = "维持";
      const noise = random(this.s.seed, v.id, v.round, "gain");
      const maxTier = clamp(1 + Math.floor(Math.log10(1 + v.inputs.audience / 100)) + Math.floor((v.inputs.sense - 1) / 12), 1, 6);
      if (event === "爆火") v.tier = Math.min(maxTier, v.tier + 2);
      if (event === "推流") v.tier = Math.min(maxTier, v.tier + 1);
      if (["维持", "推流", "爆火"].includes(event)) {
        const scale = [1, 4, 18, 90, 500, 3e3, 15e3][v.tier];
        delta = Math.round((100 + v.quality * 3) * scale * (0.75 + noise * 0.5) * (event === "爆火" ? 2.4 : event === "推流" ? 1.25 : 0.3));
        if (v.inputs.first) delta = Math.round((event === "推流" ? 520 : 100) * (1 + v.quality / 150));
      }
      delta = viewsFor(v.inputs, delta);
      v.views += delta;
      v.likes += Math.floor(delta * (0.025 + v.quality * 4e-4));
      v.comments += Math.floor(delta * 6e-3);
      addFans(v, Math.floor(delta * (7e-3 + v.completion * 1e-4) * (1 + Math.min(0.8, (v.inputs.sense - 1) * 0.012))));
      v.event = event;
      v.history.push({ round: v.round, event, delta, target: v.views, tier: v.tier });
      if (event === "沉没" || event === "停流") {
        v.phase = "ended";
        v.reason = event === "沉没" ? "本轮测试未能获得更多推荐" : "这一轮推荐结束，准备下一条作品吧";
      }
      this.save();
      return event;
    }
    get reward() {
      const v = this.s.active;
      if (v?.phase !== "ended") return null;
      const income = v.inputs.audience >= 1e3 ? Math.floor(v.views * 3e-3) : 0;
      return { fans: v.fans, income, grant: this.s.grantClaimed ? 0 : 120, points: 2 };
    }
    claim() {
      const v = this.s.active, reward = this.reward;
      if (!reward || v.claimed) return false;
      const now = this.clock();
      recordLesson(this.s, v, now);
      v.claimed = true;
      const oldFans = this.s.fans;
      this.s.fans += reward.fans;
      for (const [target] of MILESTONES) if (oldFans < target && this.s.fans >= target && !this.s.studio.celebrations.includes(target)) this.s.studio.celebrations.push(target);
      this.s.wallet += reward.income + reward.grant;
      this.s.views += v.views;
      this.s.points += reward.points;
      this.s.grantClaimed = true;
      this.s.stats.filming = Math.min(50, this.s.stats.filming + 1);
      this.s.stats.editing = Math.min(50, this.s.stats.editing + 1);
      this.s.stats.persistence = Math.min(50, this.s.stats.persistence + 1);
      if (v.shot >= 85) this.s.stats.sense = Math.min(50, this.s.stats.sense + 1);
      recordDaily(this.s, "work", v.topicId, now);
      this.s.works.push({ ...v, reward, phase: "done" });
      this.s.active = null;
      if (!this.s.tasks.claimed.includes("first")) this.s.tasks.claimed.push("first");
      this.save();
      return reward;
    }
    upgrade(stat) {
      if (this.s.active || !this.unlocked || !Object.prototype.hasOwnProperty.call(STAT_LABELS, stat) || this.s.points < 1 || this.s.stats[stat] >= 50) return false;
      this.s.stats[stat]++;
      this.s.points--;
      this.s.tasks.manualUpgrades++;
      this.save();
      return true;
    }
    buyLamp() {
      return this.buyEquipment("lamp");
    }
    buyEquipment(id) {
      const item = EQUIPMENT.find((e) => e.id === id), s = this.s;
      if (!item || s.active || !this.unlocked || s.studio.gear[id] || s.fans < item.fans || s.wallet < item.price) return false;
      s.wallet -= item.price;
      s.studio.gear[id] = true;
      if (id === "lamp") s.lamp = true;
      this.save();
      return true;
    }
    upgradeRoom() {
      const s = this.s, next = ROOMS[s.studio.tier + 1];
      if (!next || s.active || !this.unlocked || s.fans < next.fans || s.wallet < next.price) return false;
      s.wallet -= next.price;
      s.studio.tier = next.tier;
      this.save();
      return true;
    }
    dismissMilestones() {
      this.s.studio.celebrations = [];
      this.save();
    }
  };

  // src/platform/RecoverableStorage.ts
  var RecoverableStorage = class {
    constructor(backend, key, valid) {
      this.backend = backend;
      this.key = key;
      this.valid = valid;
      this.recovered = false;
      this.backupAvailable = true;
    }
    read(key) {
      try {
        return this.backend.getItem(key);
      } catch {
        return null;
      }
    }
    getItem(key) {
      if (key !== this.key) return this.backend.getItem(key);
      const primary = this.read(key);
      if (primary && this.valid(primary)) return primary;
      const backup = this.read(key + ":backup");
      if (backup && this.valid(backup)) {
        this.recovered = true;
        return backup;
      }
      return null;
    }
    setItem(key, value) {
      if (key === this.key) {
        if (!this.valid(value)) throw new Error("Invalid game save");
        const previous = this.read(key);
        if (previous === value) return;
        if (previous && this.valid(previous)) {
          try {
            this.backend.setItem(key + ":backup", previous);
            this.backupAvailable = this.backend.getItem(key + ":backup") === previous;
          } catch {
            this.backupAvailable = false;
          }
        }
      }
      this.backend.setItem(key, value);
      if (this.backend.getItem(key) !== value) throw new Error("Save not persisted");
    }
  };

  // src/platform/Runtime.ts
  function detectHost(scope) {
    for (const [kind, api] of [["wechat", scope.wx], ["douyin", scope.tt]])
      if (api && (typeof api.getWindowInfo === "function" || typeof api.getSystemInfoSync === "function")) return { kind, api };
    return { kind: "engine" };
  }
  function windowInfo(host) {
    try {
      if (host?.getWindowInfo) return host.getWindowInfo();
    } catch {
    }
    try {
      return host?.getSystemInfoSync?.();
    } catch {
      return void 0;
    }
  }
  var VisibilityGate = class {
    constructor(hidden, shown) {
      this.hidden = hidden;
      this.shown = shown;
      this.visible = true;
      this.alive = true;
    }
    set(visible) {
      if (!this.alive || this.visible === visible) return;
      this.visible = visible;
      if (visible) this.shown();
      else this.hidden();
    }
    destroy() {
      this.alive = false;
    }
  };
  function viewLayout(stageWidth, stageHeight, info) {
    let top = 0, bottom = 0, left = 0, right = 0;
    const a = info?.safeArea;
    if (info && a && Number.isFinite(info.windowWidth) && info.windowWidth > 0 && Number.isFinite(info.windowHeight) && info.windowHeight > 0 && [a.left, a.right, a.top, a.bottom].every(Number.isFinite) && a.left >= 0 && a.top >= 0 && a.right > a.left && a.bottom > a.top) {
      const sx = stageWidth / info.windowWidth, sy = stageHeight / info.windowHeight;
      left = Math.min(a.left * sx, stageWidth / 3);
      right = Math.max(0, stageWidth - Math.min(info.windowWidth, a.right) * sx);
      top = Math.min(a.top * sy, stageHeight / 3);
      bottom = Math.max(0, stageHeight - Math.min(info.windowHeight, a.bottom) * sy);
      right = Math.min(right, stageWidth / 3);
      bottom = Math.min(bottom, stageHeight / 3);
    }
    const width = Math.max(1, stageWidth - left - right), available = Math.max(1, stageHeight - top - bottom);
    const scale = Math.min(1, width / 390, available / 680);
    return { x: left + (width - 390 * scale) / 2, y: top, scale, height: available / scale, bottom };
  }

  // src/Platform.ts
  var PREFERENCES = "creator-simulator-preferences-v1";
  var Platform = class _Platform {
    constructor(scope = globalThis) {
      this.raw = { getItem: (key) => Laya.LocalStorage.getItem(key), setItem: (key, value) => Laya.LocalStorage.setItem(key, value) };
      this.storage = new RecoverableStorage(this.raw, SAVE_KEY, (value) => {
        try {
          return isValidSaveState(JSON.parse(value));
        } catch {
          return false;
        }
      });
      this.soundMuted = false;
      this.motionReduced = false;
      this.lastSound = 0;
      this.gate = null;
      this.callbacks = null;
      this.nativeLifecycle = false;
      this.settingsFailed = false;
      this.onHide = () => {
        this.gate?.set(false);
      };
      this.onShow = () => {
        this.gate?.set(true);
      };
      this.onBlur = () => {
        this.callbacks?.checkpoint();
      };
      this.onFocus = () => {
        if (!this.nativeLifecycle && Laya.stage.isVisibility) this.gate?.set(true);
      };
      this.onVisibility = () => {
        if (!this.nativeLifecycle) this.gate?.set(Laya.stage.isVisibility);
      };
      this.onResize = () => {
        Laya.timer.callLater(this, this.flushResize);
      };
      this.host = detectHost(scope);
      try {
        const prefs = JSON.parse(this.raw.getItem(PREFERENCES) || "{}");
        this.soundMuted = prefs.muted === true;
        this.motionReduced = prefs.reducedMotion === true;
      } catch {
      }
      Laya.SoundManager.soundMuted = this.soundMuted;
    }
    static configureStage() {
      Laya.stage.designWidth = 390;
      Laya.stage.designHeight = 844;
      const mode = Laya.Browser.clientWidth / Laya.Browser.clientHeight > 0.8 ? Laya.Stage.SCALE_SHOWALL : Laya.Stage.SCALE_FIXED_WIDTH;
      if (Laya.stage.scaleMode !== mode) Laya.stage.scaleMode = mode;
      Laya.stage.alignH = Laya.Stage.ALIGN_CENTER;
      Laya.stage.alignV = Laya.Stage.ALIGN_MIDDLE;
    }
    layout() {
      return viewLayout(Laya.stage.width, Laya.stage.height, windowInfo(this.host.api));
    }
    get muted() {
      return this.soundMuted;
    }
    get reducedMotion() {
      return this.motionReduced;
    }
    toggleMotion() {
      this.motionReduced = !this.motionReduced;
      this.persistPreferences();
      return this.motionReduced;
    }
    persistPreferences() {
      const value = JSON.stringify({ muted: this.soundMuted, reducedMotion: this.motionReduced });
      try {
        this.raw.setItem(PREFERENCES, value);
        this.settingsFailed = this.raw.getItem(PREFERENCES) !== value;
      } catch {
        this.settingsFailed = true;
      }
    }
    sound(kind = "tap") {
      if (this.soundMuted || Date.now() - this.lastSound < 35) return;
      this.lastSound = Date.now();
      try {
        Laya.SoundManager.playSound("resources/audio/" + kind + ".wav", 1);
      } catch {
      }
      if (kind === "viral") {
        try {
          this.host.api?.vibrateShort?.({ fail: () => {
          } });
        } catch {
        }
      }
    }
    mute() {
      this.soundMuted = !this.soundMuted;
      Laya.SoundManager.soundMuted = this.soundMuted;
      this.persistPreferences();
      return this.soundMuted;
    }
    bindLifecycle(callbacks) {
      this.destroy();
      this.callbacks = callbacks;
      this.gate = new VisibilityGate(() => {
        try {
          Laya.SoundManager.stopAllSound();
        } catch {
        }
        this.callbacks?.hidden();
      }, () => this.callbacks?.shown());
      const host = this.host.api;
      if (host?.onHide && host.offHide && host.onShow && host.offShow) {
        try {
          host.onHide(this.onHide);
          host.onShow(this.onShow);
          this.nativeLifecycle = true;
        } catch {
          this.unbindHost();
        }
      }
      if (host?.onWindowResize && host.offWindowResize) {
        try {
          host.onWindowResize(this.onResize);
        } catch {
        }
      }
      Laya.stage.on(Laya.Event.BLUR, this, this.onBlur);
      Laya.stage.on(Laya.Event.FOCUS, this, this.onFocus);
      Laya.stage.on(Laya.Event.VISIBILITY_CHANGE, this, this.onVisibility);
      Laya.stage.on(Laya.Event.RESIZE, this, this.onResize);
      this.onVisibility();
    }
    flushResize() {
      _Platform.configureStage();
      this.callbacks?.resize();
    }
    unbindHost() {
      const host = this.host.api;
      for (const [name, fn] of [["offHide", this.onHide], ["offShow", this.onShow], ["offWindowResize", this.onResize]]) {
        try {
          host?.[name]?.(fn);
        } catch {
        }
      }
    }
    destroy() {
      this.gate?.destroy();
      this.gate = null;
      this.unbindHost();
      Laya.stage.offAllCaller(this);
      Laya.timer.clearAll(this);
      this.nativeLifecycle = false;
      this.callbacks = null;
    }
  };

  // src/platform/ResourceLoader.ts
  var ResourceLoader = class {
    constructor(groups, load, get) {
      this.groups = groups;
      this.load = load;
      this.get = get;
      this.pending = /* @__PURE__ */ new Map();
      this.failed = /* @__PURE__ */ new Set();
    }
    urls(group) {
      if (!Object.prototype.hasOwnProperty.call(this.groups, group)) throw new Error("Unknown resource group: " + group);
      return this.groups[group].map((file) => "resources/" + file);
    }
    ready(groups) {
      return groups.every((group) => this.urls(group).every((url2) => !!this.get(url2)));
    }
    progress(groups) {
      const urls = new Set(groups.flatMap((group) => this.urls(group)));
      if (!urls.size) return 1;
      let count = 0;
      for (const url2 of urls) if (this.get(url2)) count++;
      return count / urls.size;
    }
    async ensure(groups) {
      const urls = new Set(groups.flatMap((group) => this.urls(group)));
      await Promise.all([...urls].map((url2) => this.ensureFile(url2)));
    }
    ensureFile(url2) {
      if (this.get(url2)) return Promise.resolve();
      const pending = this.pending.get(url2);
      if (pending) return pending;
      const task = Promise.resolve().then(async () => {
        try {
          if (!this.get(url2)) await this.load([url2], this.failed.has(url2));
          if (!this.get(url2)) throw new Error("Resource incomplete: " + url2);
          this.failed.delete(url2);
        } catch (error) {
          this.failed.add(url2);
          throw error;
        } finally {
          this.pending.delete(url2);
        }
      });
      this.pending.set(url2, task);
      return task;
    }
  };

  // src/generated/Catalog.ts
  var CATALOG = { "groups": { "boot": ["ui-shadow-v161.png"], "topic_cat": ["peach-cat.webp", "peach-steps.webp", "peach-stepsSmall.webp"], "topic_pose": ["peach-pose.webp", "peach-steps.webp", "peach-stepsSmall.webp"], "topic_dance": ["peach-dance.webp", "peach-steps.webp", "peach-stepsSmall.webp"], "home_ui": ["morning-drink.webp", "morning-hero.webp", "morning-phone.webp", "morning-settings.webp", "morning-stars.webp", "peach-sleep.webp"], "morning_0": ["morning-room.webp"], "morning_1": ["morning-room1.webp"], "morning_2": ["morning-room2.webp"], "home_tripod": ["morning-tripod.webp"], "home_font": ["creator-sans-v170.ttf", "studio-round.ttf"], "peach_common": ["peach-load.webp", "peach-network.webp", "morning-pill.webp", "morning-gold.webp", "morning-action.webp", "morning-coin.webp", "morning-fans.webp", "studio-icons.webp", "studio-controls.webp", "studio-paper.webp"], "peach_phone": ["peach-ideas.webp", "studio-pages.webp"], "peach_shoot": ["peach-weather.webp", "peach-stage.webp", "peach-shutter.webp", "peach-kitten.webp", "peach-exit.webp"], "photo_miniatures": ["peach-filmstrip.webp", "peach-stepsSmall.webp"], "peach_edit": ["peach-filmstrip.webp", "peach-stageSmall.webp", "peach-stage.webp", "peach-kitten.webp", "peach-editing.webp", "peach-star.webp", "peach-flag.webp", "peach-check.webp", "peach-exit.webp"], "peach_ready": ["peach-check.webp", "peach-stage.webp", "peach-kitten.webp", "peach-plane.webp", "studio-stationery.webp", "peach-exit.webp"], "peach_result": ["peach-stage.webp", "peach-heart.webp", "peach-kitten.webp", "studio-book.webp", "morning-camera.webp", "peach-exit.webp", "morning-growth.webp"], "peach_live": ["peach-sunk.webp", "studio-pages.webp", "peach-steady.webp", "peach-push.webp", "peach-stop.webp", "peach-viral.webp", "peach-heart.webp", "studio-feed.webp", "ref-fans-v173.webp", "ref-heart-v173.webp", "studio-stationery.webp", "peach-exit.webp"], "peach_growth": ["peach-grow.webp", "peach-sense.webp", "peach-luck.webp", "peach-filming.webp", "peach-editing.webp", "peach-trend.webp", "peach-persistence.webp", "peach-level.webp", "peach-emptyPot.webp", "studio-scenes.webp", "morning-growth.webp"], "peach_works": ["peach-album.webp", "peach-heart.webp", "peach-kitten.webp", "peach-empty.webp", "studio-pages.webp", "studio-book.webp", "peach-stage.webp", "morning-camera.webp"], "peach_equipment": ["peach-gear-actions.webp", "peach-gear.webp", "peach-light.webp", "peach-basic.webp", "peach-cozy.webp", "peach-lamp.webp", "peach-mic.webp", "peach-computer.webp", "peach-filming.webp", "morning-phone.webp", "morning-tripod.webp", "studio-pages.webp", "studio-scenes.webp"], "peach_tasks": ["peach-heart.webp", "peach-goals.webp", "peach-daily.webp", "peach-fans.webp", "peach-stamp.webp", "peach-rest.webp", "peach-finished.webp", "peach-sign.webp", "peach-wreath.webp", "peach-bronze.webp", "peach-gold.webp", "peach-silver.webp", "peach-filming.webp", "peach-lamp.webp", "peach-mic.webp", "peach-computer.webp", "morning-equipment.webp", "morning-tripod.webp", "peach-basic.webp", "peach-star.webp", "peach-check.webp", "studio-pages.webp", "studio-book.webp", "morning-growth.webp"], "peach_owned_lamp": ["peach-lamp.webp"], "peach_owned_mic": ["peach-mic.webp"], "peach_owned_computer": ["peach-computer.webp"], "peach_owned_camera": ["peach-filming.webp"], "peach_splash": ["peach-load.webp"], "room_preview": ["peach-rooms.webp"], "home_returning": ["morning-cat.webp", "morning-equipment.webp", "morning-growth.webp", "morning-nav.webp", "morning-note.webp", "morning-works.webp"], "home_resume": ["morning-camera.webp", "peach-exit.webp"] }, "atlases": { "cat": { "file": "peach-cat.webp", "count": 24 }, "pose": { "file": "peach-pose.webp", "count": 12 }, "dance": { "file": "peach-dance.webp", "count": 24 } }, "rooms": ["morning-room.webp", "morning-room1.webp", "morning-room2.webp"] };

  // src/Feedback.ts
  var Feedback = class {
    constructor() {
      this.effects = [];
      this.reduced = false;
    }
    animate(node, duration, update, done, delay = 0) {
      if (node.destroyed) return;
      if (this.reduced || this.effects.length >= 48) {
        update(1);
        done?.();
        return;
      }
      this.effects.push({ node, at: Date.now() + delay, duration: Math.max(1, duration), update, done });
      Laya.timer.frameLoop(1, this, this.tick);
    }
    tick() {
      const now = Date.now(), current = this.effects;
      this.effects = [];
      for (const e of current) {
        if (e.node.destroyed) continue;
        const p = Math.min(1, Math.max(0, (now - e.at) / e.duration));
        e.update(p);
        if (p === 1) e.done?.();
        else this.effects.push(e);
      }
      if (!this.effects.length) Laya.timer.clear(this, this.tick);
    }
    enter(node, delay = 0) {
      const y = node.y;
      node.alpha = this.reduced ? 1 : 0;
      this.animate(node, 280, (p) => {
        node.alpha = p;
        node.y = y + 8 * (1 - p) ** 3;
      }, void 0, delay);
    }
    pulse(node, strength = 0.08) {
      this.animate(node, 420, (p) => {
        const s = 1 + Math.sin(Math.PI * p) * strength;
        node.scale(s, s);
      });
    }
    clear() {
      this.effects = [];
      Laya.timer.clearAll(this);
    }
  };

  // src/RenderGate.ts
  var RenderGate = class {
    constructor() {
      this.still = false;
      this.destroyed = false;
      this.previousEnabled = Laya.stage.renderingEnabled;
      this.events = [Laya.Event.MOUSE_DOWN, Laya.Event.MOUSE_UP, Laya.Event.MOUSE_MOVE, Laya.Event.MOUSE_OUT, Laya.Event.CLICK, Laya.Event.RESIZE, Laya.Event.FOCUS, Laya.Event.VISIBILITY_CHANGE];
      this.wake = () => {
        if (this.destroyed) return;
        Laya.timer.clear(this, this.park);
        Laya.stage.renderingEnabled = true;
        if (this.still) Laya.timer.frameOnce(2, this, this.park);
      };
      for (const event of this.events) Laya.stage.on(event, this, this.wake);
    }
    setStill(still) {
      this.still = still;
      this.wake();
    }
    park() {
      if (this.still && !this.destroyed) Laya.stage.renderingEnabled = false;
    }
    destroy() {
      if (this.destroyed) return;
      this.destroyed = true;
      Laya.timer.clearAll(this);
      Laya.stage.offAllCaller(this);
      Laya.stage.renderingEnabled = this.previousEnabled;
    }
  };

  // src/ReferenceSkin.ts
  var V175 = { frame: "photo-frame", pin: "pin", "heading-paper": "heading-paper", strip: "stats-paper", back: "back", "history-label": "resource-matte" };
  var V176 = /* @__PURE__ */ new Set(["paper-viral", "brush-underline", "button-rays"]);
  var material = (key) => "resources/ref-" + (V175[key] || key) + (V176.has(key) ? "-v176.webp" : V175[key] ? "-v175.webp" : "-v173.webp");
  function skin(parent, key, x, y, w, h) {
    return image(parent, material(key), x, y, w, h);
  }

  // src/ComicFeedArt.ts
  function celebrateConfetti(parent, feedback, centerX, centerY) {
    if (feedback.reduced) return;
    for (let i = 0; i < 12; i++) {
      const n = skin(parent, i % 2 ? "heart" : "fans", centerX, centerY, 12, 12);
      n.mouseEnabled = false;
      const direction = i / 12 * Math.PI * 2, dx = Math.cos(direction) * (85 + i % 3 * 16), dy = Math.sin(direction) * 70 - 45;
      feedback.animate(n, 820, (p) => {
        n.pos(centerX + dx * p, centerY + dy * p + 110 * p * p);
        n.rotation = p * (i % 2 ? 160 : -160);
        n.alpha = 1 - p;
      }, () => n.destroy());
    }
  }

  // src/CreatorApp.ts
  var num = displayNumber;
  var REVEAL_GUARD_MS = 650;
  var DESC = { sense: "提升推流与爆火概率", luck: "提高稀有爆火概率", filming: "提高作品基础质量", editing: "缩短剪辑并增强加速", trend: "提升热点作品爆火概率", persistence: "降低下一条的沉没概率" };
  var CreatorApp = class {
    constructor() {
      this.platform = new Platform();
      this.feedback = new Feedback();
      this.renderer = new RenderGate();
      this.selectedTopic = "cat";
      this.albumTopic = "";
      this.feed = null;
      this.feedStatus = null;
      this.feedAction = null;
      this.feedParticles = null;
      this.feedPortraitSlot = null;
      this.feedHistory = null;
      this.game = CreatorGame.load(this.platform.storage);
      this.background = new Laya.Sprite();
      this.root = new Laya.Sprite();
      this.view = this.platform.layout();
      // Only failed files bypass the engine cache on the next request.
      this.resources = new ResourceLoader(CATALOG.groups, (urls, retry) => Laya.loader.load(urls, { ignoreCache: retry }), (url2) => Laya.loader.getRes(url2));
      this.busy = false;
      this.hasScene = false;
      this.pendingTopic = null;
      this.starting = true;
      this.target = "room";
      this.requestId = 0;
      this.toast = new Laya.Sprite();
      this.screen = this.phase();
      this.tab = "growth";
      this.historyOpen = false;
      this.advance = null;
      this.roomGoal = 0;
      this.labels = {};
      this.performer = null;
      this.lastFrame = -1;
      this.timelineNeedle = null;
      this.editProgress = null;
      this.editAt = 0;
      this.phaseEnteredAt = Date.now();
      this.refreshAt = 0;
      this.checkAt = 0;
      this.suspended = false;
      this.positions = {};
      this.panel = null;
      this.drag = null;
      this.modal = false;
      this.viralSummary = null;
      this.rewardSummary = null;
      this.destroyed = false;
      this.resize = () => {
        if (!this.destroyed) this.go(this.busy ? this.target : this.screen);
      };
      this.hide = () => {
        this.game.save();
        this.remember();
        this.suspended = true;
        this.drag = null;
        this.feedback.clear();
      };
      this.show = () => {
        if (this.destroyed) return;
        this.suspended = false;
        this.game.tick();
        if (this.game.s.active) this.screen = this.phase();
        this.game.syncDaily();
        this.go(this.screen);
      };
      // Queue just the next likely screen after the current one has rendered.
      this.warmNext = () => {
        if (this.destroyed || this.suspended || this.busy) return;
        if (this.screen === "result") {
          this.resources.ensure(["home_ui", "home_returning", "peach_phone"]).catch(() => {
          });
          return;
        }
        const next = {
          room: this.game.s.active ? this.phase() : "phone",
          phone: "shoot",
          shoot: "edit",
          edit: "ready",
          ready: "live",
          live: "result"
        };
        const screen = next[this.screen];
        if (!screen) return;
        const groups = this.screen === "phone" ? ["peach_shoot", "topic_" + (this.game.first ? "cat" : this.selectedTopic)] : this.groups(screen);
        this.resources.ensure(groups).catch(() => {
        });
      };
      this.waitingHint = () => {
        if (!this.busy || this.destroyed) return;
        this.hint("正在加载…");
        Laya.timer.clear(this, this.clearToast);
      };
      this.render = () => {
        if (this.destroyed || this.busy) return;
        this.renderer.setStill(this.screen === "room" || this.screen === "tasks");
        this.position();
        this.feedback.clear();
        this.feedback.reduced = this.platform.reducedMotion;
        this.feed = this.feedStatus = this.feedAction = this.feedParticles = null;
        this.feedPortraitSlot = null;
        this.feedHistory = null;
        this.drag = null;
        this.modal = false;
        this.panel = null;
        this.labels = {};
        this.performer = null;
        this.editProgress = null;
        this.timelineNeedle = null;
        this.lastFrame = -1;
        this.root.cacheAs = "none";
        this.releaseMasks(this.root);
        this.root.destroyChildren();
        this.background.destroyChildren();
        this.background.pos((Laya.stage.width - 390) / 2, 0);
        const backdrop = this.screen === "shoot" ? url("stage") : this.roomArt;
        image(this.background, backdrop, 0, 0, 390, Laya.stage.height, true);
        if (this.screen === "growth" || this.screen === "equipment") {
          const growth = this.screen === "growth";
          const heroHeight = growth ? Math.round(this.h * 0.435) - 51 : 78 + Math.min(208, Math.round(this.h * 0.245));
          box(this.root, 0, heroHeight - 2, 390, this.h - heroHeight + 2, growth ? "#fff3e9a1" : "#fae7d9", 0).mouseEnabled = false;
          const headroom = this.view.y / this.view.scale;
          if (growth) coverArt(this.root, "plant", 0, -headroom, 390, heroHeight + headroom, 0, 0.32);
          else coverArt(this.root, "studio", 0, -headroom, 390, heroHeight + headroom, 0, this.h < 745 ? 0.54 : 0.04);
        }
        this.root.name = "creator-game:" + this.screen;
        if (this.screen === "room") {
          if (!this.game.s.studio.celebrations.length && this.rewardSummary?.kind !== "milestone") this.room();
        } else {
          if (["phone", "shoot", "edit", "ready"].includes(this.screen)) this.steps();
          else if (["growth", "works", "equipment", "tasks"].includes(this.screen)) this.panelHeader();
          const views = { phone: this.phone, shoot: this.shoot, edit: this.editView, ready: this.ready, live: this.live, result: this.result, growth: this.growth, works: this.works, equipment: this.equipment, upgrade: this.roomUpgrade, tasks: this.tasks };
          views[this.screen].call(this);
        }
        this.toast = new Laya.Sprite();
        this.toast.mouseEnabled = false;
        this.toast.zOrder = 200;
        this.root.addChild(this.toast);
        if (this.game.storageFailed) this.hint("进度未能保存，请检查设备存储空间");
        if (this.rewardSummary) this.rewardDialog(this.rewardSummary);
        else if (this.screen === "room" && this.game.s.studio.celebrations.length) this.promotion();
        else if (this.advance) this.showAdvance();
        if (this.screen === "live" && this.viralSummary) this.viralDialog(this.viralSummary.views, this.viralSummary.likes, this.viralSummary.fans);
      };
    }
    get h() {
      return this.view.height;
    }
    get roomArt() {
      return "resources/morning-room" + (this.game.s.studio.tier || "") + ".webp";
    }
    phase() {
      return this.game.s.active?.phase === "ended" ? "live" : this.game.s.active?.phase || "room";
    }
    async start() {
      Laya.stage.bgColor = palette.paper;
      this.background.name = "creator-background";
      this.background.mouseEnabled = false;
      this.background.cacheAs = "bitmap";
      Laya.stage.addChild(this.background);
      Laya.stage.addChild(this.root);
      this.platform.bindLifecycle({ hidden: this.hide, shown: this.show, checkpoint: () => this.game.save(), resize: this.resize });
      Laya.stage.on(Laya.Event.MOUSE_UP, this, (event) => {
        const native = event.nativeEvent;
        if (native?.type === "touchend" && native.cancelable) native.preventDefault();
      });
      Laya.stage.on(Laya.Event.MOUSE_UP, this, this.endPull);
      Laya.stage.on(Laya.Event.MOUSE_MOVE, this, this.movePull);
      Laya.stage.on(Laya.Event.KEY_DOWN, this, this.keyDown);
      Laya.timer.loop(50, this, this.tick);
      this.game.tick();
      await this.resources.ensure(["peach_splash"]).catch(() => {
      });
      this.starting = false;
      this.go(this.phase());
    }
    groups(screen) {
      const groups = ["boot", "home_font", "morning_" + this.game.s.studio.tier, "peach_common"];
      if (screen === "room" && this.game.s.studio.gear.tripod) groups.push("home_tripod");
      if (["phone", "shoot", "edit", "ready", "result"].includes(screen)) groups.push("peach_" + screen);
      if (["growth", "works", "tasks", "equipment", "live"].includes(screen)) groups.push("peach_" + screen);
      if (this.game.s.studio.celebrations.length || this.rewardSummary) groups.push("peach_tasks");
      if (screen === "room") {
        groups.push("home_ui");
        if (this.game.unlocked || this.game.s.active) groups.push("home_returning");
        if (this.game.s.active) groups.push("home_resume");
        for (const e of EQUIPMENT) if (e.id !== "tripod" && this.game.s.studio.gear[e.id]) groups.push("peach_owned_" + e.id);
      }
      if (screen === "upgrade") {
        groups.push("room_preview");
        if (this.game.s.studio.tier > 0) groups.push("morning_2");
      }
      if (["shoot", "edit", "ready", "result"].includes(screen)) groups.push("topic_" + (this.game.s.active?.topicId || this.pendingTopic || "cat"));
      if (screen === "works" && this.game.s.works.length || this.game.s.studio.celebrations.length)
        groups.push("photo_miniatures");
      if (this.game.s.studio.celebrations.length) for (const work of this.game.s.works.slice(-3)) {
        if (work.inputs && Number.isInteger(work.inputs.roomTier) && CATALOG.rooms[work.inputs.roomTier]) groups.push("morning_" + work.inputs.roomTier);
      }
      return groups;
    }
    position() {
      this.view = this.platform.layout();
      this.root.pos(this.view.x, this.view.y);
      this.root.scale(this.view.scale, this.view.scale);
      this.root.size(390, this.h);
    }
    releaseMasks(node) {
      for (let i = 0; i < node.numChildren; i++) this.releaseMasks(node.getChildAt(i));
      if (node instanceof Laya.Sprite && node.mask) {
        const mask = node.mask;
        node.mask = null;
        mask.destroy(true);
      }
    }
    loading(failed = false) {
      this.renderer.setStill(false);
      this.position();
      this.releaseMasks(this.root);
      this.root.destroyChildren();
      this.root.name = failed ? "creator-game:load-error" : "creator-game:loading";
      box(this.root, 0, 0, 390, this.h, "#fff0d9", 0);
      const cover = Laya.loader.getRes(url("load"));
      if (cover) {
        const fullHeight = Laya.stage.height / this.view.scale;
        const top = -this.view.y / this.view.scale;
        const layer = box(this.root, 0, top, 390, fullHeight, "#ffecd4", 0);
        const factor = Math.max(390 / cover.width, fullHeight / cover.height);
        const w = cover.width * factor, height = cover.height * factor;
        layer.graphics.drawImage(cover, (390 - w) / 2, Math.max(-32, (fullHeight - height) * 0.33), w, height);
      }
      if (!failed) {
        const compact = this.h < 750;
        const card2 = plate(this.root, 42, this.h - (compact ? 62 : 120), 306, compact ? 52 : 97, "#fff6e7", "#efc398", compact ? 24 : 40);
        const title = fitLabel(card2, "准备中", 5, compact ? 6 : 9, compact ? 129 : 296, 38, compact ? 20 : 24);
        const meter = new Laya.Sprite();
        meter.mouseEnabled = false;
        card2.addChild(meter);
        if (compact) {
          meter.scale(0.56, 0.56);
          meter.pos(136, -11);
        }
        rays(card2, compact ? 290 : 275, compact ? 5 : 8);
        const track = box(meter, 28, 56, 250, 21, "#e6c6ad", 10);
        const flower = (x, r) => {
          const f = new Laya.Sprite();
          meter.addChild(f);
          f.pos(x, 66);
          for (let i = 0; i < 6; i++) {
            const a = i * Math.PI / 3;
            f.graphics.drawCircle(Math.cos(a) * r, Math.sin(a) * r, r * 0.72, "#fffdf1", "#f4bd94", 1);
          }
          f.graphics.drawCircle(0, 0, r * 0.7, "#ffc338", "#ef9519", 1);
          return f;
        };
        flower(20, 12);
        const knob = flower(28, 9);
        const groups = [...new Set(this.groups(this.target))];
        const update = () => {
          if (card2.destroyed || this.root.name !== "creator-game:loading") {
            Laya.timer.clear(this, update);
            return;
          }
          const ratio = this.resources.progress(groups);
          title.text = "准备中  " + Math.floor(ratio * 100) + "%";
          track.graphics.clear();
          track.graphics.drawRoundRect(0, 0, 250, 21, 10, 10, 10, 10, "#efd6bc", "#fffdfa", 2);
          knob.x = 28 + 246 * ratio;
          if (ratio) {
            track.graphics.drawRoundRect(2, 2, Math.max(8, 246 * ratio), 17, 8, 8, 8, 8, "#98c357");
            for (let x = 11; x < 246 * ratio - 5; x += 22) track.graphics.drawLine(x, 17, x + 7, 4, "#cce374", 8);
          }
        };
        update();
        Laya.timer.loop(110, this, update);
        return;
      }
      const board = this.overlay("loading-backdrop", true);
      const card = sheet(board, 21, 245, 348, 370);
      picture(card, "network", 21, -161, 306, 232);
      tape(card, 23, 48, -17, "#aac36c");
      if (Laya.loader.getRes("resources/studio-controls.webp")) {
        print(card, "networkBadge", 25, 83, 298, 86);
        this.corners(card, 348, 370);
      } else fitLabel(card, "网络异常", 0, 83, 348, 86, 30);
      fitLabel(card, "请检查网络后重试", 12, 175, 324, 57, 26);
      fitLabel(card, "画面加载失败，进度已保留", 12, 226, 324, 27, 14);
      action(card, "retry-load", "重新连接", 54, 258, 240, 76, () => this.go(this.target), true, "action", 26);
    }
    keyDown(e) {
      if (!this.busy && !this.suspended && !this.modal && (e.keyCode === 32 || e.keyCode === 13) && this.screen === "shoot") this.dance();
    }
    remember() {
      if (this.panel && !this.panel.destroyed) this.positions[this.screen + ":" + this.tab] = this.panel.vScrollBar?.value || 0;
    }
    go(screen) {
      if (this.destroyed || this.starting) return;
      if (screen !== "upgrade") this.roomGoal = 0;
      if (screen !== "tasks") this.historyOpen = false;
      Laya.timer.clear(this, this.warmNext);
      Laya.timer.clear(this, this.waitingHint);
      if (screen !== "shoot") this.pendingTopic = null;
      this.remember();
      this.target = screen;
      const id = ++this.requestId, groups = this.groups(screen);
      const activate = () => {
        if (this.destroyed || id !== this.requestId) return;
        if (screen === "shoot" && this.pendingTopic) {
          const topic = this.pendingTopic;
          this.pendingTopic = null;
          if (!this.game.start(topic)) {
            this.go(this.phase());
            return;
          }
          this.platform.sound();
        }
        this.game.tick();
        const next = screen === "result" && this.game.s.active?.phase === "ended" ? "result" : ["shoot", "edit", "ready", "live", "result"].includes(screen) ? this.phase() : screen;
        if (next !== screen && !this.resources.ready(this.groups(next))) {
          this.go(next);
          return;
        }
        Laya.timer.clear(this, this.waitingHint);
        this.root.mouseEnabled = true;
        this.busy = false;
        if (this.screen !== next) this.phaseEnteredAt = Date.now();
        this.screen = next;
        this.render();
        this.hasScene = true;
        Laya.timer.once(next === "room" ? 350 : 150, this, this.warmNext);
        if (this.platform.storage.recovered) {
          this.platform.storage.recovered = false;
          this.game.save();
          this.hint("已恢复上次保存的创作进度");
        }
      };
      if (this.resources.ready(groups)) {
        activate();
        return;
      }
      this.busy = true;
      this.drag = null;
      if (this.hasScene) {
        this.root.mouseEnabled = false;
        Laya.timer.once(240, this, this.waitingHint);
      } else this.loading();
      this.resources.ensure(groups).then(activate, () => {
        if (this.destroyed || id !== this.requestId) return;
        Laya.timer.clear(this, this.waitingHint);
        this.root.mouseEnabled = true;
        this.hasScene = false;
        this.loading(true);
      });
    }
    steps() {
      const line = new Laya.Sprite();
      line.name = "creation-progress";
      line.mouseEnabled = false;
      this.root.addChild(line);
      back(this.root, () => this.home());
      const current = ["phone", "shoot", "edit", "ready"].indexOf(this.screen);
      const topic = current === 0;
      const normal = ["stepTopic", "stepShoot", "stepEdit", "stepPost"];
      const selected = ["stepActiveTopic", "stepActiveShoot", "stepActiveEdit", "stepActivePost"];
      const widths = topic ? [68, 78, 69, 69] : [63, 64, 63, 63];
      widths[current] = topic ? 68 : 79;
      const gap = topic ? 5 : 14;
      let x = topic ? 66 : 78;
      let previous = 0;
      for (let i = 0; i < 4; i++) {
        const w = widths[i], cx = x + w / 2;
        if (topic) {
          if (i) for (let dx = previous + 11; dx < cx - 11; dx += 9) line.graphics.drawLine(dx, 47, Math.min(cx - 11, dx + 5), 47, "#c48759", 2);
          line.graphics.drawCircle(cx, 47, i ? 10 : 16, "#fffaf5", "#f6dac0", 3);
          line.graphics.drawCircle(cx, 47, i ? 6 : 11, i ? "#bc835e" : "#ff6b60", "#fff2e9", 2);
        } else if (i) line.graphics.drawCircle(x - gap / 2, 44, 2.8, "#8a5235");
        const key = i === current ? selected[i] : normal[i];
        print(this.root, key, x, topic ? 57 : 24, w, topic ? 35 : 41, true).name = "step:" + i;
        if (i === current && !topic) print(this.root, "sunburst", x + w * 0.61, 3, 29, 25);
        previous = cx;
        x += w + gap;
      }
    }
    panelHeader() {
      if (this.screen === "tasks") return;
      back(this.root, () => this.home());
      if (this.screen === "equipment") {
        print(this.root, "gearTitle", 57, 15, 175, 49, true);
        chip(this.root, "pill", 254, 17, 128, 40);
        chip(this.root, "coin", 262, 22, 30, 30);
        fitLabel(this.root, num(this.game.s.wallet), 295, 17, 78, 40, 21);
      } else if (this.screen === "works") {
        const title = plate(this.root, 84, 12, 191, 51);
        fitLabel(title, "我的作品", 0, 0, 191, 51, 26);
        rays(this.root, 265, 20);
        const label = TOPICS.find((t) => t.id === this.albumTopic)?.tag || "全部";
        const menu = button(this.root, "album-filter", "", 282, 13, 103, 50, () => this.albumMenu());
        menu.graphics.clear();
        chip(menu, "pill", 0, 4, 103, 42);
        fitLabel(menu, label, 5, 0, 74, 50, 17);
        const caret = new Laya.Sprite();
        caret.mouseEnabled = false;
        menu.addChild(caret);
        caret.graphics.drawPoly(86, 25, [-5, -3, 5, -3, 0, 4], "#834c34");
      } else headingStrip(this.root, "博主能力");
    }
    home() {
      if (this.game.s.active) this.dialog("返回房间？", "当前作品进度会自动保存。回到房间后可继续创作。", "返回房间", () => this.go("room"), "继续创作");
      else this.go("room");
    }
    /** Tint the entire stage while keeping controls in safe-area coordinates. */
    shade(color, name) {
      const shade = box(this.root, 0, 0, 390, this.h, "#00000000", 0, name);
      shade.graphics.drawRect(0, -this.view.y / this.view.scale, 390, Laya.stage.height / this.view.scale, color);
      shade.zOrder = 150;
      shade.mouseEnabled = true;
      return shade;
    }
    overlay(name, quiet = false) {
      const shade = box(this.root, 0, 0, 390, this.h, "#00000000", 0, name);
      shade.zOrder = 150;
      shade.mouseEnabled = true;
      const margin = this.view.y / this.view.scale;
      const fullHeight = Laya.stage.height / this.view.scale;
      const rainy = name === "loading-backdrop";
      const scene = quiet && (rainy || name === "dialog" && this.screen === "shoot") ? Laya.loader.getRes(url("weather")) : null;
      if (scene) {
        const w = scene.width / 2;
        const k2 = Math.max(390 / (w - 2), fullHeight / scene.height);
        const backdrop = new Laya.Sprite();
        backdrop.mouseEnabled = false;
        backdrop.size(390, fullHeight);
        backdrop.pos(0, -margin);
        backdrop.scrollRect = new Laya.Rectangle(0, 0, 390, fullHeight);
        backdrop.graphics.drawImage(scene, 195 - w * k2 * (rainy ? 1.5 : 0.5), fullHeight - scene.height * k2, scene.width * k2, scene.height * k2);
        shade.addChild(backdrop);
      } else if (quiet && Laya.loader.getRes("resources/studio-controls.webp")) {
        const room = ["softRoom", "softRoom1", "softRoom2"][this.game.s.studio.tier] || "softRoom";
        const scale = Math.max(390 / 208, fullHeight / 452);
        sprite(shade, room, 195 - 104 * scale, -margin + fullHeight / 2 - 226 * scale, 208 * scale, 452 * scale);
      }
      box(shade, 0, -margin, 390, fullHeight, quiet ? "#5339344a" : "#36202a89", 0).mouseEnabled = false;
      const artboard = new Laya.Sprite();
      const k = Math.min(1, (this.h - 10) / 766);
      artboard.size(390, 780);
      artboard.scale(k, k);
      artboard.pos((390 - 390 * k) / 2, (this.h - 780 * k) / 2);
      artboard.name = "dialog-layout";
      shade.addChild(artboard);
      return artboard;
    }
    closeOverlay(board) {
      const shade = board.parent;
      this.releaseMasks(shade);
      shade.destroy(true);
      this.modal = false;
      this.renderer.setStill(this.screen === "room" || this.screen === "tasks");
    }
    corners(card, w, h) {
      print(card, "leafCorner", 6, h - 58, 65, 54);
      const other = print(card, "leafCorner", w - 70, h - 58, 65, 54);
      other.x += other.width;
      other.scaleX = -1;
    }
    dialog(title, copy, action2, accept, cancel) {
      if (this.modal) return;
      this.clearToast();
      this.modal = true;
      this.drag = null;
      this.renderer.setStill(false);
      const gear = EQUIPMENT.find((e) => e.name === title);
      const resume = title === "返回房间？", shooting = resume && this.screen === "shoot";
      const board = this.overlay("dialog", resume);
      const close = () => this.closeOverlay(board);
      const proceed = () => {
        close();
        accept?.();
      };
      if (gear) {
        const card = sheet(board, 12, 120, 366, 575);
        tape(card, 22, 0, -14, "#b3c875");
        if (gear.id === "lamp") print(card, "lampTitle", 121, 26, 124, 44);
        else fitLabel(card, title, 48, 22, 270, 54, 31);
        rays(card, gear.id === "lamp" ? 105 : 76, 49);
        rays(card, gear.id === "lamp" ? 254 : 286, 41);
        if (gear.id === "lamp") sprite(card, "lamp", 14, 80, 338, 258, 26);
        else if (gear.id === "tripod") picture(card, "basic", 18, 82, 330, 254, true);
        else picture(card, gear.id === "camera" ? "filming" : gear.id, 23, 82, 320, 252);
        if (gear.id === "tripod") chip(card, "tripod", 83, 89, 200, 234);
        print(card, "daisy", 7, 56, 51, 44);
        const corner = print(card, "daisy", 302, 308, 51, 44);
        corner.x += corner.width;
        corner.scaleX = -1;
        const benefit = plate(card, 20, 352, 326, 63, "#f3f7d8", "#cad98d");
        const bonus = gear.benefit.match(/^未来(.+?)\s+(\+\d+%)$/);
        if (gear.id === "lamp" && bonus) {
          print(benefit, "cameraBonus", 31, 11, 48, 40);
          fitLabel(benefit, bonus[1], 85, 0, 111, 63, 26);
          fitLabel(benefit, bonus[2], 198, 0, 101, 63, 30, "#568e24");
        } else fitLabel(benefit, gear.benefit, 8, 0, 310, 63, 24, "#526a26");
        const price = plate(card, 97, 422, 172, 46, "#ffedc9");
        chip(price, "coin", 24, 5, 36, 36);
        fitLabel(price, num(gear.price), 64, 0, 88, 46, 28);
        fitLabel(card, gear.name + " · 下一条作品生效", 11, 469, 344, 21, 13);
        action(card, "dialog-primary", "购买", 55, 490, 256, 79, proceed);
        action(card, "dialog-close", "×", 303, -18, 51, 51, close);
      } else if (title === "升级成功") {
        const card = sheet(board, 15, 408, 360, 208);
        picture(card, "level", -39, -292, 438, 302);
        print(card, "levelBadge", 46, -35, 268, 104, true);
        rays(card, 43, 27);
        rays(card, 316, 27);
        const receipt = plate(card, 20, 74, 320, 83);
        tape(receipt, 6, 0, -12, "#b9cd83");
        const numbers = copy.match(/^(.+?)\s+(\d+)级 → (\d+)级$/);
        if (numbers) {
          fitLabel(receipt, numbers[1], 11, 4, 88, 75, 25);
          chip(receipt, "pill", 99, 20, 63, 45);
          fitLabel(receipt, numbers[2] + "级", 101, 17, 59, 48, 21);
          print(receipt, "levelArrow", 167, 22, 39, 39);
          plate(receipt, 211, 19, 92, 45, "#ffe6df");
          fitLabel(receipt, numbers[3] + "级", 214, 16, 86, 52, 27, "#d54450");
          rays(receipt, 300, 14);
        } else fitLabel(receipt, copy, 9, 0, 302, 83, 23);
        action(card, "dialog-primary", action2, 85, 166, 190, 70, proceed);
        action(card, "dialog-close", "×", 309, -10, 44, 44, close);
      } else if (resume) {
        const card = sheet(board, 14, 271, 362, 333);
        picture(card, "exit", 6, -222, 350, 230);
        print(card, "question", 121, -169, 34, 44);
        print(card, "sunburst", 90, -132, 30, 27).rotation = -36;
        tape(card, 27, 0, -16, "#b5c971");
        if (shooting) print(card, "exitBadge", 29, 28, 304, 81);
        else fitLabel(card, title, 24, 30, 314, 69, 33);
        centered(card, "当前进度会自动保存\n回到房间后可继续创作", 16, 116, 330, 21, ink, true, 78);
        action(card, "dialog-primary", shooting ? "退出" : action2, 20, 214, 137, 69, proceed, true, "pill", 21);
        action(card, "dialog-secondary", shooting ? "继续拍摄" : cancel || "继续创作", 163, 213, 180, 71, close, true, "action", 25);
        print(card, "leafCorner", 0, 284, 66, 54);
        action(card, "dialog-close", "×", 304, -18, 51, 51, close);
      } else if (title === "成长点不足") {
        const card = sheet(board, 20, 210, 350, 400);
        const edge = [-24, -44];
        for (let x = 103; x <= 257; x += 38) {
          edge.push(x - 4, -44, x - 3, 7, x - 6, 10, x - 6, 15, x - 3, 18, x + 3, 18, x + 6, 15, x + 6, 10, x + 3, 7, x + 4, -44);
        }
        edge.push(385, -44, 385, 422, -24, 422);
        const cut = new Laya.Sprite();
        cut.graphics.drawPoly(0, 0, edge, "#fff");
        card.mask = cut;
        tape(card, 12, 1, -15, "#b4cd77");
        const holes = new Laya.Sprite();
        holes.mouseEnabled = false;
        card.addChild(holes);
        for (let x = 103; x <= 257; x += 38) {
          holes.graphics.drawLines(x, 0, [-4, 0, -3, 7, -6, 10, -6, 15, -3, 18, 3, 18, 6, 15, 6, 10, 3, 7, 4, 0], "#e9be96", 1.25);
        }
        print(card, "shortage", 46, 22, 260, 82);
        picture(card, "emptyPot", 10, 102, 330, 142);
        print(card, "sprig", 22, 246, 27, 26);
        print(card, "sprig", 304, 246, 27, 26);
        fitLabel(card, copy, 48, 239, 254, 43, 20);
        for (let x = 29; x < 322; x += 10) holes.graphics.drawLine(x, 282, x + 5, 282, "#eaa780", 2);
        this.corners(card, 350, 400);
        action(card, "dialog-primary", action2, 71, 303, 208, 66, proceed);
        action(card, "dialog-close", "×", 301, -24, 54, 54, close);
      } else {
        const card = sheet(board, 25, 222, 340, 341);
        tape(card, 21, 7, -17, "#bace80");
        this.taskLabel(card, title, 20, 31, 300, 59, 26);
        centered(card, copy, 22, 95, 296, 18, ink, true, 134);
        if (cancel) action(card, "dialog-secondary", cancel, 15, 247, 122, 62, close, true, "pill", 18);
        action(card, "dialog-primary", action2, cancel ? 145 : 49, 247, cancel ? 177 : 242, 62, proceed);
        action(card, "dialog-close", "×", 290, -10, 45, 45, close);
      }
    }
    settings() {
      this.clearToast();
      if (this.modal) return;
      this.modal = true;
      this.renderer.setStill(false);
      const board = this.overlay("settings-dialog", true);
      const card = sheet(board, 21, 219, 348, 405);
      picture(card, "sleep", 84, -103, 248, 114);
      print(card, "notes", 87, -114, 63, 54);
      print(card, "sunburst", 245, -98, 32, 29);
      tape(card, 24, 0, -12, "#a8c275");
      print(card, "audioBadge", 57, 24, 234, 72);
      print(card, "leftBud", 6, 332, 73, 56);
      print(card, "rightBud", 296, 332, 48, 44);
      const rows = [
        ["sound-toggle", "audioGlyph", () => !this.platform.muted, () => this.platform.mute()],
        ["motion-toggle", "motionGlyph", () => this.platform.reducedMotion, () => this.platform.toggleMotion()]
      ];
      rows.forEach(([name, key, read, toggle], i) => {
        const top = 118 + 89 * i;
        sheet(card, 22, top, 304, 73);
        print(card, key, 37, top + 12, i ? 181 : 124, 49);
        const draw = (b2) => {
          b2.graphics.clear();
          const handle = b2.getChildByName("switch-glyph");
          if (handle) handle.destroy(true);
          print(b2, read() ? "switchOn" : "switchOff", 6, 5, 78, 40).name = "switch-glyph";
        };
        const b = button(card, name, "", 228, top + 12, 90, 50, () => {
          toggle();
          draw(b);
          this.feedback.reduced = this.platform.reducedMotion;
          if (this.platform.settingsFailed) this.hint("设置已生效，本次未能保存");
        });
        draw(b);
      });
      const close = () => this.closeOverlay(board);
      action(card, "settings-close", "完成", 84, 311, 180, 66, close);
      action(card, "settings-x", "×", 294, -6, 51, 51, close);
    }
    room() {
      const { game, root, h } = this;
      const s = game.s, ink2 = "#63351f";
      const art = (parent, key, x, y, w, height) => image(parent, "resources/morning-" + key + ".webp", x, y, w, height);
      const hit = (id, x, y, w, height, run) => {
        const b = button(root, id, "", x, y, w, height, run);
        b.graphics.clear();
        return b;
      };
      const start = () => this.go(s.active ? this.phase() : "phone");
      const enter = (id) => {
        if (id === "works") this.albumTopic = "";
        if (s.active && id !== "works") {
          this.dialog("先完成当前作品", "本条作品完成结算后，就可以升级能力、购买设备或领取任务奖励。", "继续创作", () => this.go(this.phase()), "留在房间");
        } else this.go(id);
      };
      const tutorial = game.first && !s.active;
      if (tutorial) {
        const shade = box(root, 0, -this.view.y / this.view.scale, 390, Laya.stage.height / this.view.scale, "#291b27", 0);
        shade.alpha = 0.53;
        shade.mouseEnabled = false;
      }
      const room = Laya.loader.getRes(this.roomArt);
      const roomH = room ? Math.max(Laya.stage.height, 390 * room.height / room.width) : Laya.stage.height;
      const edge = Laya.stage.height / 2 + roomH * (s.studio.tier ? 0.11 : 0.09);
      const desk = Math.round(tutorial ? h * 0.705 : (edge - this.view.y) / this.view.scale);
      const scale = Math.min(1, h / 804);
      const heroH = Math.round((tutorial ? 376 : 309) * scale);
      const hero = art(root, "hero", 390 - heroH * 0.86, desk - heroH + 5, heroH * 0.86, heroH);
      hero.name = "room-hero";
      if (!tutorial) art(root, "cat", -3, desk - 129 * scale, 145 * scale, 150 * scale);
      if (!s.studio.tier) art(root, "drink", 293, desk - 55, 96, 125);
      const gear = EQUIPMENT.filter((e) => e.id !== "tripod" && s.studio.gear[e.id]);
      gear.forEach((e, i) => {
        const mount = sheet(root, 330, 80 + i * 49, 48, 46);
        picture(mount, e.id === "camera" ? "filming" : e.id, 8, 4, 32, 38);
      });
      if (tutorial) {
        const bubbleY = Math.max(80, desk - heroH - 35);
        print(root, "guideCloud", 16, bubbleY - 6, 254, 153).name = "room-shoot-note";
      }
      const py = desk - (tutorial ? 94 : s.studio.gear.tripod ? 79 : 64) * scale;
      const px = tutorial ? 78 : 139;
      const pw = tutorial ? 114 : 86, ph = (tutorial ? 154 : 109) * scale;
      art(root, "stars", px - 34, py - 9, pw + 69, ph + 26);
      if (s.studio.gear.tripod) art(root, "tripod", 133, py + 70 * scale, 104, 92 * scale);
      else {
        const shade = new Laya.Sprite();
        shade.mouseEnabled = false;
        root.addChild(shade);
        shade.pos(px + pw * 0.5, py + ph - 5);
        shade.scale(1, 0.17);
        for (const r of [pw * 0.57, pw * 0.47, pw * 0.37]) shade.graphics.drawCircle(0, 0, r, "#60231b30");
      }
      const phone = hit("phone-object", px, py, pw, ph, start);
      art(phone, "phone", 0, 0, pw, ph);
      if (tutorial) {
        const dot = new Laya.Sprite();
        dot.mouseEnabled = false;
        root.addChild(dot);
        dot.pos(px + 79, py + ph * 0.71);
        for (const r of [16, 27]) dot.graphics.drawCircle(0, 0, r, null, "#fff9e6", 4);
        print(root, "tapFinger", px + 68, py + ph * 0.61 - Math.max(0, (774 - h) * 0.19), 78, 87);
      }
      const badge = art(root, "pill", 30, 11, 136, 52);
      badge.name = "player-badge";
      sprite(root, "avatar", 5, 5, 64, 64, 32).name = "header-avatar";
      centered(root, game.title, 67, 15, 91, game.title.length > 5 ? 13 : 16, ink2, true, 43).wordWrap = false;
      for (const [i, key, amount] of [[0, "fans", num(s.fans)], [1, "coin", num(s.wallet)]]) {
        const x = 166 + 85 * i;
        art(root, "pill", x, 19, 84, 36);
        art(root, key, x + 6, 25, 24, 24);
        const value = centered(root, amount, x + 30, 19, 48, amount.length > 5 ? 10 : amount.length > 3 ? 13 : 17, ink2, true, 36);
        value.name = "header-value:" + (i ? "coin" : "heart");
        value.wordWrap = false;
      }
      art(hit("settings", 338, 12, 48, 48, () => this.settings()), "settings", 2, 2, 44, 44);
      const actionW = tutorial ? 264 : 254, actionH = tutorial ? 90 : 80;
      const action2 = hit("phone", (390 - actionW) / 2, tutorial ? h - 130 : Math.min(h * 0.75 - actionH / 2, h - 174), actionW, actionH, start);
      if (!tutorial) action2.graphics.drawPoly(actionW / 2, 5, [-20, 0, 0, -23, 20, 0], "#ff8277", "#fff9ee", 5);
      if (s.active) {
        art(action2, "action", 0, 0, actionW, actionH);
        art(action2, "camera", 25, 23, 44, 34);
        const label = fitLabel(action2, "继续创作", 72, 0, 149, actionH, 32, "#ffffff");
        label.name = "room-action-label";
        label.stroke = 2;
        label.strokeColor = "#db5658";
      } else print(action2, tutorial ? "shootFirst" : "create", 0, 0, actionW, actionH, true).name = "room-action-label";
      rays(action2, actionW - 20, 7);
      if (!game.unlocked) return;
      const quest = game.quest;
      const task = hit("tasks", 2, 66, 242, 84, () => {
        if (s.active) {
          this.go(this.phase());
          return;
        }
        this.openGuide();
      });
      chip(task, "note", 9, 0, 230, 75);
      const title = s.active ? "继续创作" : quest?.title || "成长目标已完成";
      this.taskLabel(task, title, 29, 24, 131, 43, 16).name = "home-goal";
      art(task, "gold", 163, 24, 62, 37);
      centered(task, s.active ? "继续" : "查看", 163, 24, 62, 15, ink2, true, 36).name = "task-open";
      if (game.readyTaskCount) sprite(task, "check", 211, 14, 23, 23, 11).name = "room-task-ready";
      art(root, "nav", 0, h - 130, 390, 130);
      for (const [i, id, name] of [[0, "growth", "成长"], [1, "equipment", "创作间"], [2, "works", "作品"]]) {
        const tab = hit(id, 5 + i * 130, h - 109, 120, 106, () => enter(id));
        art(tab, id, i === 1 ? 7 : 16, i === 1 ? -11 : -2, i === 1 ? 106 : 88, i === 1 ? 86 : 73);
        centered(tab, name, 0, 67, 120, 21, ink2, true, 34);
      }
    }
    phone() {
      const h = this.h, topic = this.game.first ? "cat" : this.selectedTopic;
      const top = 98, photoH = Math.min(288, Math.round(h * 0.329)), y = top + photoH;
      const cardTop = y + 71, cardH = Math.min(212, h - 127 - cardTop);
      const offset = Math.max(0, (h - 127 - cardTop - cardH) * 0.44);
      const scene = new Laya.Sprite();
      scene.size(390, y);
      scene.scrollRect = new Laya.Rectangle(0, 0, 390, y);
      scene.name = "phone-portrait";
      scene.mouseEnabled = false;
      this.root.addChildAt(scene, 0);
      const inset = this.view.y / this.view.scale;
      scene.pos(0, -inset);
      scene.size(390, y + inset);
      scene.scrollRect = new Laya.Rectangle(0, 0, 390, y + inset);
      const full = Math.max(390, y + inset);
      picture(scene, "ideas", 0, (y + inset - full) * 0.7, 390, full, true);
      if (y < 364) {
        const progress3 = this.root.getChildByName("creation-progress");
        progress3.y = -21;
        for (let i = 0; i < 4; i++) this.root.getChildByName("step:" + i).y -= 21;
      }
      box(this.root, 0, y - 1, 390, h - y + 1, "#fcebdc", 0).mouseEnabled = false;
      print(this.root, "fastStart", 8, y - 3, 374, 70, true);
      TOPICS.forEach((t, i) => {
        const available = !this.game.first || t.id === "cat", selected = topic === t.id;
        const b = button(this.root, "topic:" + t.id, "", 10 + i * 125, cardTop + offset, 119, cardH, () => {
          this.selectedTopic = t.id;
          this.go("phone");
        }, available);
        b.graphics.clear();
        b.alpha = 1;
        sheet(b, 0, 0, 119, cardH).mouseEnabled = false;
        const art = ["coverCat", "coverPose", "coverDance"][i];
        const [, , , tw, th] = frames[art];
        const ratio = Math.min(107 / tw, (cardH - 57) / th);
        const w = tw * ratio, h2 = th * ratio;
        const portrait = sprite(b, art, (119 - w) / 2, 6 + (cardH - 57 - h2) / 2, w, h2, 13);
        portrait.alpha = available ? 1 : 0.7;
        if (art === "coverDance") {
          const mask = portrait.mask;
          mask.graphics.clear();
          const w2 = ratio, h3 = ratio;
          mask.graphics.drawPoly(0, 0, [
            0,
            0,
            89 * w2,
            0,
            91 * w2,
            13 * h3,
            98 * w2,
            25 * h3,
            108 * w2,
            33 * h3,
            123 * w2,
            36 * h3,
            132 * w2,
            36 * h3,
            132 * w2,
            189 * h3,
            0,
            189 * h3
          ], "#fff");
        }
        centered(b, t.tag, 0, cardH - 50, 119, 20, ink, true, 27);
        const benefit = this.game.first ? available ? "新手教学" : "首创后开放" : topicBonusLabel(t.bonus);
        const color = this.game.first ? palette.muted : ["#287866", "#b44560", "#b04b1c"][i];
        fitLabel(b, benefit, 5, cardH - 27, 109, 21, 14, color).name = "benefit:" + t.id;
        if (selected) {
          const rim = box(b, 0, 0, 119, cardH, "#00000000", 0);
          rim.graphics.drawRoundRect(1, 1, 117, cardH - 2, 16, 16, 16, 16, null, "#91bc55", 4);
          rim.mouseEnabled = false;
          sprite(b, "check", 78, -15, 53, 53, 26);
        }
      });
      action(this.root, "start:" + topic, "开始拍摄", 43, Math.min(h - 99, Math.max(h - 114, cardTop + offset + cardH + 22)), 304, 90, () => this.startVideo(topic), true, "action", 26);
    }
    startVideo(topic) {
      if (this.busy) return;
      this.pendingTopic = topic;
      this.go("shoot");
    }
    stageArt(y, height, tap) {
      const view = new Laya.Sprite();
      view.name = "performance-stage";
      view.pos(17, y);
      view.size(356, height);
      this.root.addChild(view);
      const shoot = this.screen === "shoot";
      if (!shoot) picture(view, "stage", 0, 0, 356, height, true);
      const ph = Math.min(height * (shoot ? 0.91 : 0.98), 454), pw = ph * 256 / 352;
      const catH = Math.min(176, height * 0.44);
      picture(view, "kitten", Math.max(0, 155 - pw * 0.44 - catH * 0.66), height * 0.94 - catH, catH * 0.77, catH);
      this.performer = this.character(view, this.game.s.active.shootTaps, this.game.s.active.topicId, (356 - pw) / 2 + 34, height * 0.995 - ph, ph);
      if (tap) {
        view.mouseEnabled = true;
        view.on(Laya.Event.MOUSE_DOWN, view, (e) => {
          e.stopPropagation();
          tap();
        });
      }
      return view;
    }
    character(parent, frame, topic, x, y, height) {
      const node = new Laya.Sprite();
      node.pos(x, y);
      node.size(height * 256 / 352, height);
      node.mouseEnabled = false;
      parent.addChild(node);
      this.drawFrame(node, frame, topic);
      return node;
    }
    /** The same recorded index is used for the stage, film strip, covers and keepsakes. */
    keyPose(node, topic, index) {
      const cell = topic === "dance" ? [1, 6, 12, 18].indexOf(index) : topic === "cat" ? [1, 9, 16, 21].indexOf(index) : [3, 1, 7, 5].indexOf(index);
      if (cell < 0) return false;
      const miniature = node.height <= 184 ? Laya.loader.getRes(url("stepsSmall")) : null;
      const tex = miniature || Laya.loader.getRes(url("steps"));
      if (!tex) return false;
      const [cx, y, h] = [[344, 0, 607], [887, 0, 607], [355, 618, 635], [895, 611, 641]][cell];
      const k = node.height / h;
      node.scrollRect = new Laya.Rectangle(0, 0, node.width, node.height);
      node.graphics.drawImage(tex, node.width / 2 - cx * k, -y * k, 1254 * k, 1254 * k);
      return true;
    }
    drawFrame(node, frame, topic) {
      const spec = CATALOG.atlases[topic];
      if (!spec) return;
      const i = (Math.floor(frame) % spec.count + spec.count) % spec.count;
      node.name = "performer:frame:" + i;
      node.graphics.clear();
      if (this.keyPose(node, topic, i)) return;
      const texture = Laya.loader.getRes("resources/" + spec.file);
      const thumb = node.height <= 158 || !texture ? Laya.loader.getRes(url("filmstrip")) : null;
      if (thumb) {
        const cell = (topic === "cat" ? 0 : topic === "dance" ? 24 : 48) + i;
        node.scrollRect = new Laya.Rectangle(0, 0, node.width, node.height);
        node.graphics.drawImage(thumb, -(cell % 4) * node.width, -Math.floor(cell / 4) * node.height, node.width * 4, node.height * 15);
        return;
      }
      if (!texture) return;
      node.scrollRect = new Laya.Rectangle(0, 0, node.width, node.height);
      node.graphics.drawImage(texture, -(i % 4) * node.width, -Math.floor(i / 4) * node.height, node.width * 4, node.height * spec.count / 4);
    }
    paint(frame, topic, width, height) {
      if (!this.performer || this.performer.destroyed) return;
      const count = CATALOG.atlases[topic]?.count || 24, i = Math.floor(frame) % count;
      if (i === this.lastFrame) return;
      this.lastFrame = i;
      if (width && height) this.performer.size(width, height);
      this.drawFrame(this.performer, frame, topic);
    }
    shoot() {
      const h = this.h, center = h - 88, top = 100;
      const sh = Math.min(h - 247, Math.round(h * 0.635));
      const stage = this.stageArt(top, sh, () => this.dance());
      for (const x of [0, 356]) for (const y of [0, sh]) {
        const dx = x ? -1 : 1, dy = y ? -1 : 1;
        stage.graphics.drawLines(x, y, [0, 38 * dy, 0, 0, 38 * dx, 0], "#fffcf5", 7);
      }
      chip(this.root, "pill", 124, top - 23, 143, 52);
      const rec = new Laya.Sprite();
      rec.mouseEnabled = false;
      this.root.addChild(rec);
      rec.graphics.drawCircle(150, top + 3, 9, "#fa5b57", "#fffdf4", 2);
      this.labels.time = centered(this.root, "", 158, top - 22, 98, 27, ink, true, 50);
      sheet(this.root, 8, center - 46, 374, 92, "camera-controls");
      this.labels.taps = centered(this.root, "", 11, center - 44, 119, 26, ink, true, 58);
      this.labels.score = centered(this.root, "", 13, center + 15, 114, 15, "#75402e", true, 26);
      print(this.root, "tapHint", 256, center - 35, 115, 70);
      const b = button(this.root, "dance", "", 133, center - 62, 124, 124, () => this.dance());
      b.graphics.clear();
      sprite(b, "shutter", 0, 0, 124, 124, 62);
      this.updateShoot();
    }
    dance() {
      if (this.screen !== "shoot" || this.modal || this.busy || this.suspended) return;
      const v = this.game.s.active;
      if (!v.shootAt) this.game.beginShoot();
      if (this.game.shootTap()) {
        this.paint(v.shootTaps, v.topicId);
        this.platform.sound();
        this.updateShoot();
        if (!this.platform.reducedMotion && v.shootTaps % 3 === 1) {
          const flash = print(this.root, "sunburst", v.shootTaps % 2 ? 62 : 300, 155, 42, 38);
          this.feedback.animate(flash, 290, (t) => {
            flash.alpha = 1 - t * t;
            flash.y = 155 - 18 * t;
          }, () => flash.destroy(true));
        }
      } else if (this.screen !== this.phase()) this.go(this.phase());
    }
    updateShoot() {
      const v = this.game.s.active;
      if (!v || !this.labels.time) return;
      this.labels.time.text = (v.shootAt ? Math.max(0, 7e3 - (Date.now() - v.shootAt)) / 1e3 : 7).toFixed(1) + " 秒";
      this.labels.score.text = "质量 " + this.game.shootScore() + " / 100";
      this.labels.taps.text = v.shootAt ? "已拍\n" + v.shootTaps + " 帧" : "点击开始";
    }
    editView() {
      const h = this.h;
      const stripH = Math.min(134, Math.round(h * 0.16)), stripY = h - 368 - (stripH - 134);
      const controls = stripY - 54, sh = controls - 85;
      box(this.root, 0, controls - 30, 390, h - controls + 30, "#fff3e7", 0).mouseEnabled = false;
      const card = plate(this.root, 9, 77, 372, sh + 50);
      card.name = "preview-mount";
      const preview = this.stageArt(85, sh, () => this.edit("tap"));
      const play = new Laya.Sprite();
      play.mouseEnabled = false;
      preview.addChild(play);
      play.pos(178, sh * 0.54);
      play.graphics.drawCircle(0, 0, 28, "#60351f55", "#fffaf2", 3);
      play.graphics.drawPoly(0, 0, [-6, -11, 12, 0, -6, 11], "#fffaf2");
      const transport = button(this.root, "edit-preview", "", 14, controls + 1, 39, 40, () => this.edit("tap"));
      transport.graphics.clear();
      transport.graphics.drawPoly(13, 20, [0, -9, 15, 0, 0, 9], "#885337");
      this.labels.edit = centered(this.root, "", 251, controls + 2, 121, 18, ink, true, 36);
      this.editProgress = progress(this.root, 54, controls + 17, 188, 0);
      const strip = box(this.root, 9, stripY, 372, stripH, "#99664e", 8, "timeline");
      const v = this.game.s.active;
      for (let i = 0; i < 5; i++) {
        const x = 8 + 72 * i, frameH = stripH - 33;
        for (let k = 0; k < 3; k++) for (const line of [5, stripH - 11])
          strip.graphics.drawRoundRect(x + k * 24, line, 11, 6, 2, 2, 2, 2, "#fff8e9");
        strip.graphics.drawRoundRect(x - 2, 14, 69, frameH + 4, 4, 4, 4, 4, "#fffef7");
        picture(strip, "stageSmall", x, 16, 65, frameH, true);
        const size = Math.min(frameH, 89);
        const spec = CATALOG.atlases[v.topicId];
        const frame = Math.round(i * v.shootTaps / 4) % spec.count;
        const first = v.topicId === "cat" ? 0 : v.topicId === "dance" ? 24 : 48;
        const cell = first + frame, fw = size * 96 / 132;
        const tile = new Laya.Sprite();
        tile.mouseEnabled = false;
        tile.pos(x + (65 - fw) / 2, 16 + frameH - size);
        tile.size(fw, size);
        strip.addChild(tile);
        tile.scrollRect = new Laya.Rectangle(0, 0, fw, size);
        if (this.keyPose(tile, v.topicId, frame)) continue;
        const filmstrip = Laya.loader.getRes(url("filmstrip"));
        tile.graphics.drawImage(filmstrip, -(cell % 4) * fw, -Math.floor(cell / 4) * size, fw * 4, size * 15);
      }
      const needle = this.timelineNeedle = new Laya.Sprite();
      needle.name = "timeline-cursor";
      needle.mouseEnabled = false;
      strip.addChild(needle);
      for (const [width, color] of [[6, "#fff9f1"], [3, "#ff6b63"]])
        needle.graphics.drawLine(0, 5, 0, stripH - 6, color, width);
      needle.graphics.drawPoly(0, -5, [-10, 0, 10, 0, 0, 16], "#ff746d", "#fffdf7", 2);
      const film = box(this.root, 12, stripY + stripH + 16, 366, 86, "#00000000", 0, "highlight-film");
      const kinds = [["open", "开头", "cutOpen"], ["highlight", "高光", "cutHigh"], ["end", "结尾", "cutEnd"]];
      kinds.forEach(([id, label, art], i) => {
        const included = v.cuts.includes(id), b = button(film, "cut:" + id, "", i * 124, 0, 116, 86, () => this.edit(id), !included, false);
        b.graphics.clear();
        b.alpha = 1;
        if (included) {
          sheet(b, 0, 0, 116, 86).mouseEnabled = false;
          sprite(b, "check", 36, -4, 44, 44, 22);
          fitLabel(b, label, 0, 36, 116, 45, 26);
        } else print(b, art, -1, -13, 118, 94, true);
      });
      this.labels.editNote = centered(this.root, "", 15, h - 131, 360, 13, "#926345", true, 29);
      action(this.root, "edit", "点击加速", 50, h - 103, 290, 80, () => this.edit("tap"), true, "action", 25);
      this.updateEdit();
    }
    edit(kind) {
      if (Date.now() - this.editAt < 80 && kind === "tap") return;
      this.editAt = Date.now();
      const edited = this.game.edit(kind);
      if (edited) this.platform.sound();
      if (this.phase() !== this.screen || kind !== "tap") this.go(this.phase());
      else this.updateEdit();
    }
    updateEdit() {
      if (this.labels.editNote) this.labels.editNote.text = this.game.s.active.cuts.length + " / 3 段高光已加入 · 点击加速剪辑";
      if (this.labels.edit) this.labels.edit.text = "剩余 " + (this.game.s.active.remaining / 1e3).toFixed(1) + " 秒";
      const bar = this.editProgress;
      if (bar) {
        const v = this.game.s.active, ratio = Math.max(0, Math.min(1, 1 - v.remaining / v.editTotal)), x = 188 * ratio;
        const g = bar.graphics;
        g.clear();
        g.drawRoundRect(0, 0, 188, 9, 4, 4, 4, 4, "#e4cebb");
        if (x > 5) g.drawRoundRect(0, 0, x, 9, 4, 4, 4, 4, "#fa746f");
        g.drawCircle(x, 4, 10, "#fff9e8", "#ba7553", 1.3);
        if (this.timelineNeedle) this.timelineNeedle.x = 8 + 356 * ratio;
      }
    }
    ready() {
      const v = this.game.s.active;
      const photoH = Math.min(350, Math.floor(this.h - 419)), photoW = Math.min(271, Math.round(photoH / 1.1));
      const mountH = photoH + 142, top = 70 + Math.max(0, (this.h - mountH - 267) * 0.25);
      const cover = sprite(this.root, "loose", -6, top, 402, mountH);
      cover.name = "publish-cover";
      const title = fitLabel(cover, TOPICS.find((t) => t.id === v.topicId)?.tag || v.title, 102, 49, 208, 54, 40);
      title.rotation = -2;
      sprite(cover, "heart", 73, 74, 27, 24, 12);
      sprite(cover, "heart", 313, 66, 26, 24, 10);
      sprite(cover, "sketch", 160, 93, 128, 14);
      const photo = box(cover, (402 - photoW) / 2 - 1, 111, photoW, photoH, "#fffcf6", 5);
      photo.rotation = -2;
      const ph = photoH - 16, pw = photoW - 16;
      picture(photo, "stage", 8, 8, pw, ph, true);
      const crop = new Laya.Sprite();
      crop.pos(8, 8);
      crop.size(pw, ph);
      crop.scrollRect = new Laya.Rectangle(0, 0, pw, ph);
      photo.addChild(crop);
      const actorH = Math.min(ph * 1.64, pw * 1.88);
      this.character(crop, v.shootTaps, v.topicId, pw * 0.5 - actorH * 128 / 352, -actorH * 0.025, actorH);
      picture(crop, "kitten", 0, ph * 0.57, pw * 0.37, ph * 0.43);
      const strip = new Laya.Sprite();
      strip.mouseEnabled = false;
      cover.addChild(strip);
      strip.pos(244, mountH - 37);
      strip.rotation = -25;
      const edge = new Laya.Sprite();
      edge.graphics.drawRoundRect(0, 0, 112, 27, 3, 3, 3, 3, "#fff");
      strip.mask = edge;
      const sample = sprite(strip, "loose", 0, 0, 490, 560);
      sample.pivot(490 * 0.773, 560 * 0.87);
      sample.rotation = 24;
      sample.pos(56, 13);
      const done = top + mountH;
      print(this.root, "finishMark", 87, done - 2, 216, 60, true);
      rays(this.root, 285, done);
      const note = plate(this.root, 112, done + 56, 166, 26, "#fff5dc", "#ead4ad", 12);
      fitLabel(note, v.shot + " 分 · " + v.cuts.length + "/3 高光", 4, 0, 158, 26, 14);
      action(this.root, "publish", "发布作品", 45, this.h - 114, 300, 95, () => {
        if (Date.now() - this.phaseEnteredAt < 450) return;
        if (this.game.publish()) {
          this.platform.sound("capture");
          this.go("live");
        }
      }, true, "action", 26);
    }
    live() {
      const v = this.game.s.active;
      const feed = this.feed = new Laya.Sprite();
      feed.pos(0, 72);
      feed.size(390, this.h - 160);
      feed.name = "feed";
      feed.mouseEnabled = true;
      this.root.addChild(feed);
      feed.on(Laya.Event.MOUSE_DOWN, this, (e) => {
        if (v.phase === "live") this.drag = { x: Laya.stage.mouseX, y: Laya.stage.mouseY, id: e.touchId };
      });
      const slot = this.feedPortraitSlot = new Laya.Sprite();
      slot.pos(0, -72);
      slot.size(390, this.h);
      slot.mouseEnabled = false;
      feed.addChild(slot);
      const status = this.feedStatus = new Laya.Sprite();
      status.name = "feed-status";
      status.mouseEnabled = false;
      feed.addChild(status);
      this.labels.status = centered(status, "", 0, 0, 240, 15, ink, true, 24);
      const panel = sheet(feed, 9, 0, 372, 300, "feed-metrics");
      const rules = new Laya.Sprite();
      rules.name = "metric-separators";
      rules.mouseEnabled = false;
      panel.addChild(rules);
      for (const [key, label, art] of [["views", "播放", "play"], ["likes", "点赞", "like"], ["fans", "粉丝", "people"]]) {
        const icon = new Laya.Sprite();
        icon.name = key + "-art";
        icon.mouseEnabled = false;
        panel.addChild(icon);
        sprite(icon, art, 0, 0, 36, 34, 14);
        this.labels[key + "Title"] = centered(panel, label, 0, 0, 60, 20, ink, true, 42);
        this.labels[key] = centered(panel, "", 0, 0, 95, 23, ink, true, 42);
      }
      const gain = plate(panel, 0, 0, 85, 41, "#e4f3b8", "#d3e498", 19);
      gain.name = "gain";
      const tail = new Laya.Sprite();
      tail.mouseEnabled = false;
      gain.addChild(tail);
      tail.graphics.drawPoly(11, 32, [0, 12, 4, 0, 18, 4], "#e2efb6", "#fff9e6", 2);
      rays(gain, 76, 6);
      this.labels.delta = centered(panel, "", 0, 0, 82, 20, "#52781c", true, 41);
      this.labels.delta.name = "feed-delta";
      this.labels.delta.wordWrap = false;
      this.labels.comments = centered(panel, "", 0, 0, 118, 14, ink, true, 24);
      const graph = this.feedHistory = new Laya.Sprite();
      graph.name = "feed-history";
      panel.addChild(graph);
      this.labels.pull = centered(panel, "", 7, 0, 358, 13, "#785642", true, 23);
      this.feedParticles = box(feed, 0, 0, 390, feed.height, "#00000000", 0, "feed-effects");
      this.feedParticles.mouseEnabled = false;
      this.feedAction = new Laya.Sprite();
      this.feedAction.pos(0, this.h - 91);
      this.root.addChild(this.feedAction);
      this.updateFeed();
      back(this.root, () => this.home());
    }
    updateFeed(from) {
      const v = this.game.s.active;
      if (!v || !this.feed || !this.feedStatus || !this.feedAction) return;
      const ended = v.phase === "ended", style = statusStyle(v.event);
      const stopped = v.event === "停流";
      const faces2 = { "沉没": "sunk", "维持": "steady", "推流": "push", "停流": "stop" };
      const slot = this.feedPortraitSlot;
      this.releaseMasks(slot);
      slot.destroyChildren();
      const panel = this.feed.getChildByName("feed-metrics");
      const compact = this.h < 765;
      const minimum = stopped ? 266 : 291;
      const y = Math.min(456, Math.max(Math.round(this.h * 0.54), Math.min(stopped ? 448 : 432, this.h - minimum)));
      const bodyH = this.h - y - 92;
      const face = faces2[v.event];
      let portrait;
      if (stopped) {
        const above = this.view.y / this.view.scale;
        const bottom = Laya.stage.height / this.view.scale - above;
        box(slot, 0, -above, 390, bottom + above, "#b8818c", 0);
        const floorY = y + Math.min(212, bodyH) - 12;
        const floor = coverArt(slot, "dusk", 0, floorY, 390, bottom - floorY + 1);
        floor.name = "dusk-floor";
        portrait = coverArt(slot, "stop", 0, -above, 390, y + above + 5, 0, 0.56);
      } else {
        const artHeight = face ? frames[face][4] * 390 / 512 : 0;
        const top = face ? Math.max(63, Math.ceil(y + 2 - artHeight)) : Math.round(y * 0.232);
        const topicIndex = Math.max(0, TOPICS.findIndex((t) => t.id === v.topicId));
        if (face) {
          const inset = this.view.y / this.view.scale;
          sprite(slot, "skyTop", 58, -inset, 274, top * 0.29 + inset);
          sprite(slot, "skyBase", 58, top * 0.905, 274, top * 0.095 + 1);
          sprite(slot, face === "sunk" ? "skyLeftRain" : face === "push" ? "skyLeftPush" : "skyLeft", 0, -inset, 59, top + inset + 0.5);
          sprite(slot, face === "sunk" ? "skyRightRain" : face === "push" ? "skyRightPush" : "skyRight", 331, -inset, 59, top + inset + 0.5);
        }
        const heading = plate(slot, 57, top * 0.134, 276, top * 0.824, "#fff6e9", "#f2c29d", 25);
        if (v.topicId === "dance") sprite(heading, "danceCover", -2, -top * 0.08, 81, top * 0.81, 10);
        else {
          const photo = sheet(heading, -1, -top * 0.037, 82, top * 0.84);
          coverArt(photo, v.topicId === "cat" ? "coverCat" : "coverPose", 4, 4, 74, photo.height - 8, 11, 0.28);
        }
        fitLabel(heading, TOPICS[topicIndex]?.tag || v.title, 83, 0, 175, top * 0.824, 31);
        rays(heading, 256, 5);
        if (face) portrait = coverArt(slot, face, 0, top, 390, y - top + 2, 0, 0);
        else {
          portrait = picture(slot, v.event === "爆火" ? "push" : "steady", 0, top, 390, y - top + 4, true);
          const tag = plate(slot, 14, top + 12, 134, 44, style.fill, "#fff3dc", 20);
          fitLabel(tag, style.title, 3, 0, 128, 44, 22, style.ink);
        }
      }
      portrait.name = "feed-portrait:" + v.event;
      panel.pos(9, y - 72 - 4);
      const panelH = stopped ? Math.min(212, bodyH) : bodyH + 12;
      panel.size(372, panelH);
      const base = panel.getChildAt(0);
      base.scaleY = 0.5 * panelH / 300;
      panel.graphics.clear();
      if (!panel.getChildByName("binding")) {
        const band = new Laya.Sprite();
        band.mouseEnabled = false;
        band.name = "binding";
        panel.addChild(band);
        tape(band, 13, 1, -11, "#b5c874");
      }
      const row = stopped ? Math.floor((panelH - 65) / 3) : Math.min(69, Math.floor(panelH * (compact ? 0.211 : 0.23)));
      const graph = this.feedHistory;
      const paper = panel.getChildByName("metric-separators").graphics;
      paper.clear();
      if (stopped) {
        for (let i = 0; i < 3; i++) {
          const top = 12 + i * row;
          paper.drawRoundRect(8, top, 188, row - 4, 18, 18, 18, 18, "#fff8ee", "#ffe0c5", 2);
        }
        paper.drawRoundRect(201, 13, 160, 3 * row - 9, 12, 12, 12, 12, "#fff8ed", "#f5d0ac", 1);
      } else {
        for (let dx = 19; dx < 349; dx += 10) paper.drawLine(dx, row + 10, dx + 5, row + 10, "#e6bc97", 1);
        for (let dy = 19; dy < row + 2; dy += 10) paper.drawLine(181, row + dy, 181, row + dy + 5, "#e6bc97", 1);
        paper.drawRoundRect(275, 19 + row, 78, row - 18, 17, 17, 17, 17, "#e5f4bb", "#fffdf4", 3);
      }
      if (!panel.getChildByName("feed-bloom")) {
        const bloom2 = print(panel, "daisy", 331, 0, 46, 41);
        bloom2.name = "feed-bloom";
      }
      const bloom = panel.getChildByName("feed-bloom");
      bloom.visible = !stopped;
      bloom.y = panelH - 47;
      this.labels.fans.color = stopped ? "#df3e55" : "#4b761a";
      for (const [i, key] of ["views", "likes", "fans"].entries()) {
        const art = panel.getChildByName(key + "-art");
        const left = stopped ? 14 : i === 2 ? 188 : 14, top = stopped ? 12 + i * row : i === 0 ? 10 : 10 + row;
        const size = stopped ? 26 : i === 0 ? 43 : 33;
        art.scale(size / 36, size / 34);
        art.pos(left, top + (row - size) / 2);
        const title = this.labels[key + "Title"];
        title.fontSize = stopped ? 16 : i === 0 ? 23 : 19;
        title.pos(left + size + 2, top);
        title.size(stopped ? 41 : 52, row);
        const value = this.labels[key];
        value.pos(left + size + (stopped ? 45 : 54), top);
        value.size(stopped ? 95 : i === 0 ? 152 : 80, row);
      }
      const gain = panel.getChildByName("gain");
      gain.visible = this.labels.delta.visible = !stopped;
      gain.pos(270, 10 + (row - 41) / 2);
      this.labels.delta.pos(272, gain.y);
      const caption = this.labels.status;
      const footerY = panelH - (stopped ? 54 : 57);
      caption.text = stopped ? "共推荐 " + v.round + " 轮" : style.title + " · 第 " + v.round + " 轮";
      caption.color = stopped ? "#884930" : style.ink;
      caption.fontSize = stopped ? 14 : 15;
      caption.width = stopped ? 128 : 240;
      const badge = this.feedStatus.graphics;
      badge.clear();
      if (stopped) {
        badge.drawRoundRect(0, 2, 128, 20, 10, 10, 10, 10, "#ffe6d5");
        for (const x of [12, 116]) badge.drawCircle(x, 12, 2, "#e88970");
      }
      this.feedStatus.zOrder = 1;
      this.feedStatus.pos(stopped ? panel.x + 102 - 64 : 0, panel.y + footerY);
      this.labels.comments.pos(stopped ? 222 : 217, footerY);
      this.labels.pull.y = panelH - 34;
      this.labels.pull.text = ended ? v.reason || "本轮推荐已结束" : "下拉刷新作品数据";
      const rows = v.history.slice(-6), g = graph.graphics;
      graph.pos(stopped ? 206 : 26, stopped ? 20 : row * 2 + 20);
      graph.size(stopped ? 147 : 319, stopped ? row * 3 - 22 : panelH - 2 * row - 88);
      g.clear();
      graph.destroyChildren();
      const peak = Math.max(1, ...rows.map((r) => r.target)), gh = graph.height, gw = graph.width;
      const line = stopped ? "#ee5c71" : v.event === "沉没" ? "#818fc9" : v.event === "维持" ? "#79b64e" : "#f37467";
      for (let i = 0; i <= 3; i++) g.drawLine(0, i * gh / 3, gw, i * gh / 3, "#eedccb", 1);
      const points = [0, gh * (1 - Math.max(0, rows[0].target - rows[0].delta) / peak * 0.95)];
      rows.forEach((r, i) => points.push(gw * (i + 1) / rows.length, gh * (1 - r.target / peak * 0.95)));
      g.drawPoly(0, 0, [...points, gw, gh], line + "23");
      g.drawLines(0, 0, points, line, 3);
      for (let i = 2; i < points.length; i += 2) g.drawCircle(points[i], points[i + 1], 4, "#fffdf3", line, 2);
      this.labels.delta.text = "+" + num(rows[rows.length - 1]?.delta || 0);
      this.labels.delta.fontSize = 25;
      if (this.labels.delta.textWidth > 74) this.labels.delta.fontSize = Math.floor(25 * 74 / this.labels.delta.textWidth);
      this.feedAction.y = stopped ? Math.min(this.h - 84, y + panelH + 17) : this.h - 76;
      const fields = ["views", "likes", "fans", "comments"];
      for (const key of [...fields, "status"]) this.labels[key].name = "feed-value:" + key;
      const update = (p) => {
        for (const key of fields) {
          const n = from ? Math.round(v[key] - (v[key] - from[key]) * (1 - p) ** 3) : v[key];
          const label = this.labels[key];
          label.text = (key === "comments" ? "评论 " : key === "fans" ? "+" : "") + num(n);
          label.wordWrap = false;
          label.fontSize = key === "comments" ? 14 : stopped ? 22 : key === "views" ? compact ? 40 : 49 : 26;
          if (label.textWidth > label.width - 2) label.fontSize = Math.floor(label.fontSize * (label.width - 2) / label.textWidth);
        }
      };
      if (from) {
        update(0);
        this.feedback.animate(this.labels.views, 560, update);
        this.feedback.enter(this.feedStatus);
        for (const key of ["fans", "likes"]) if (v[key] > from[key]) {
          for (let i = 0; i < 3; i++) {
            const layer = this.feedParticles, x = key === "fans" ? 197 : 81, y2 = layer.height * 0.6;
            const a = key === "fans" ? chip(layer, "fans", x, y2, 25, 23) : picture(layer, "heart", x, y2, 25, 23);
            this.feedback.animate(a, 510, (p) => {
              a.pos(x + Math.sin(p * Math.PI) * (i - 1) * 24, y2 - p * 95);
              a.alpha = 1 - p;
            }, () => a.destroy(), i * 50);
          }
        }
      } else update(1);
      this.feedAction.destroyChildren();
      action(this.feedAction, ended ? "result" : "refresh", ended ? "查看结算" : "下拉刷新", ended ? 71 : 58, 0, ended ? 248 : 274, ended ? 71 : 64, () => {
        if (!ended) this.refresh();
        else if (Date.now() >= this.refreshAt) this.go("result");
      }, true, "action", 25);
    }
    movePull(e) {
      if (!this.drag || this.drag.id !== e.touchId || !this.feed || this.screen !== "live") return;
      const distance = (Laya.stage.mouseY - this.drag.y) / this.view.scale;
      this.feed.y = 72 + Math.min(25, Math.max(0, distance * 0.22));
      this.labels.pull.text = distance > 55 ? "松开，揭晓本轮反馈" : "继续向下轻滑…";
    }
    endPull(e) {
      const d = this.drag;
      this.drag = null;
      if (!d || d.id !== e.touchId || this.screen !== "live" || !this.feed) return;
      const feed = this.feed, y = feed.y, target = 72;
      this.feedback.animate(feed, 160, (p) => feed.y = y + (target - y) * (1 - (1 - p) ** 3));
      this.labels.pull.text = "↓ 向下轻滑，揭晓下一轮推荐反馈";
      if (e.nativeEvent?.type !== "touchcancel" && e.nativeEvent?.type !== "pointercancel" && (Laya.stage.mouseY - d.y) / this.view.scale > 55 && Math.abs(Laya.stage.mouseX - d.x) / this.view.scale < 95) this.refresh();
    }
    refresh() {
      if (Date.now() < this.refreshAt || this.modal || this.suspended) return;
      const v = this.game.s.active;
      if (!v || v.phase !== "live") return;
      const from = { views: v.views, likes: v.likes, comments: v.comments, fans: v.fans }, event = this.game.refresh();
      if (!event) return;
      this.refreshAt = Date.now() + REVEAL_GUARD_MS;
      this.platform.sound(event === "爆火" ? "viral" : "tap");
      this.updateFeed(from);
      if (event === "爆火") this.viralDialog(v.views - from.views, v.likes - from.likes, v.fans - from.fans);
    }
    viralDialog(views, likes, fans) {
      if (this.modal) return;
      this.viralSummary = { views, likes, fans };
      this.clearToast();
      this.modal = true;
      this.drag = null;
      this.renderer.setStill(false);
      const underlay = [this.feed, this.feedAction, this.labels.pull, this.root.getChildByName("home")].filter(Boolean);
      underlay.forEach((node) => node.visible = false);
      const shade = this.shade("#291d2da9", "dialog");
      const room = ["softRoom", "softRoom1", "softRoom2"][this.game.s.studio.tier] || "softRoom";
      const margin = this.view.y / this.view.scale, fullH = Laya.stage.height / this.view.scale;
      const k = Math.max(390 / 208, fullH / 452);
      sprite(shade, room, 195 - 104 * k, -margin + fullH / 2 - 226 * k, 208 * k, 452 * k);
      box(shade, 0, -margin, 390, fullH, "#291d2d93", 0).mouseEnabled = false;
      const height = Math.min(807, this.h - 12);
      const wrap = new Laya.Sprite();
      wrap.size(390, height);
      wrap.pos(0, Math.max(0, (this.h - height) / 2));
      wrap.name = "viral-celebration";
      shade.addChild(wrap);
      const bleed = wrap.y + this.view.y / this.view.scale + 8;
      const coverH = Math.max(340, Math.min(height - 313, 420 - bleed));
      coverArt(wrap, "surprise", 0, -bleed, 390, coverH + bleed, 0, 0.16);
      const paper = sheet(wrap, 36, coverH - 20, 318, 226);
      const items = [["play", "新增播放", "+" + num(views), "views"], ["thumb", "新增点赞", "+" + num(likes), "likes"], ["people", "新增粉丝", "+" + num(fans), "fans"]];
      items.forEach(([art, title, amount, id], i) => {
        const n = plate(paper, 16, 29 + 61 * i, 286, 54);
        sprite(n, art, 14, 9, 39, 36, 14);
        fitLabel(n, title, 56, 0, 90, 54, 21);
        fitLabel(n, amount, 149, 0, 124, 54, 24, i === 2 ? "#e84954" : ink).name = "viral-value:" + id;
      });
      sprite(wrap, "bow", 24, coverH - 58, 342, 78);
      print(wrap, "daisy", 20, coverH - 19, 45, 40);
      print(wrap, "leafCorner", 293, coverH + 151, 75, 66);
      const effects = new Laya.Sprite();
      effects.name = "viral-effects";
      effects.mouseEnabled = false;
      wrap.addChild(effects);
      const dismissAfter = Math.max(this.refreshAt, Date.now() + 300);
      const close = () => {
        if (Date.now() < dismissAfter) return;
        this.viralSummary = null;
        this.releaseMasks(shade);
        shade.destroy(true);
        underlay.forEach((node) => {
          if (!node.destroyed) node.visible = true;
        });
        this.modal = false;
        this.renderer.setStill(false);
      };
      action(wrap, "dialog-primary", "继续刷新", 66, Math.min(this.h - 87, coverH + 234), 258, 80, close, true, "action", 30);
      action(wrap, "dialog-close", "×", 339, 4, 44, 44, close, true, "pill");
      this.feedback.enter(wrap);
      celebrateConfetti(effects, this.feedback, 174, 160);
    }
    result() {
      const v = this.game.s.active, r = this.game.reward;
      if (!r) {
        this.go("room");
        return;
      }
      const h = this.h;
      const y = h - 376;
      paperBack(this.root, -3, 19, 396, h - 8);
      print(this.root, "daisy", 294, 75, 55, 50);
      const frameW = Math.min(276, Math.round((y - 110) * 1.2));
      const frameH = Math.min(288, y - (h < 745 ? 111 : 128));
      const frame = box(this.root, (380 - frameW) / 2, y - 8 - frameH, frameW, frameH, "#fffdf7", 6);
      frame.rotation = -4;
      const crop = box(frame, 9, 9, frameW - 18, frame.height - 18, "#ffdcc2", 0);
      crop.scrollRect = new Laya.Rectangle(0, 0, crop.width, crop.height);
      picture(crop, "stage", 0, 0, crop.width, crop.height, true);
      const size = Math.min(465, crop.height * 1.62);
      this.character(crop, v.shootTaps, v.topicId, (crop.width - size * 256 / 352) / 2, 3, size);
      print(crop, "notes", crop.width - 65, 21, 52, 56);
      const play = new Laya.Sprite();
      crop.addChild(play);
      play.pos(crop.width * (h < 745 ? 0.265 : 0.46), crop.height - (h < 745 ? 40 : 61));
      play.graphics.drawCircle(0, 0, 23, "#61352366", "#fff7ed", 2);
      play.graphics.drawPoly(0, 0, [-6, -10, 12, 0, -6, 10], "#fffdf0");
      print(this.root, "resultBadge", 24, 32, 320, 108, true);
      tape(frame, 13, 2, -21, "#b3c87f");
      const sticker = plate(this.root, 164, y - 51, 194, 43, "#ffeab6", "#f7ba75", 12);
      sticker.rotation = -5;
      fitLabel(sticker, v.title + " · " + v.event, 5, 0, 184, 43, 17);
      const monetized = (v.inputs?.audience || 0) >= 1e3;
      const summaries = [["play", "播放", num(v.views)], ["thumb", "点赞", num(v.likes)]];
      summaries.forEach(([art, title, value], i) => {
        const p = plate(this.root, 39 + i * 164, y, 155, 66);
        sprite(p, art, 10, 12, 42, 41, 16);
        fitLabel(p, title, 55, 1, 90, 29, 17);
        fitLabel(p, value, 48, 25, 103, 36, 21);
      });
      for (const [i, title, value] of [[0, "粉丝", r.fans], [1, "成长点", r.points]]) {
        const tile = plate(this.root, 39 + i * 164, y + 80, 155, 97, i ? "#eff4d8" : "#ffe6df", i ? "#d5dfae" : "#f4bdae");
        tile.name = i ? "reward:leaf" : "reward:heart";
        chip(tile, i ? "growth" : "fans", 13, -6, 61, 53);
        fitLabel(tile, title, 73, 4, 75, 40, 20);
        const amount = fitLabel(tile, "+" + num(value), 6, 39, 143, 54, 35, "#ec4c56");
        amount.stroke = 2;
        amount.strokeColor = "#fffdf6";
        this.feedback.enter(tile, i * 60);
      }
      const items = [["coin", "作品收入", monetized ? num(r.income) + " 钱币" : "千粉后开放"], ["gift", r.grant ? "首创奖励" : "拍摄熟练度", r.grant ? num(r.grant) + " 钱币" : "+1"]];
      items.forEach(([art, label, value], i) => {
        const tile = plate(this.root, 39 + i * 164, y + 186, 155, 38, "#fff5e6", "#efd5b6", 15);
        tile.name = "reward:" + art;
        fitLabel(tile, label, 6, 0, 70, 38, 13);
        fitLabel(tile, value, 75, 0, 73, 38, 13, "#986038");
      });
      fitLabel(this.root, "剪辑 +1 · 坚持 +1" + (v.shot >= 85 ? " · 网感 +1" : ""), 39, y + 224, 320, 26, 13);
      const settle = (again) => {
        if (Date.now() - this.phaseEnteredAt < 450) return;
        const previous = this.game.quest;
        const reward = this.game.claim();
        if (!reward) return;
        this.queueAdvance(previous);
        const announce = !!this.advance || !!this.game.s.studio.celebrations.length;
        this.platform.sound("viral");
        this.go(again && !this.game.s.studio.celebrations.length ? "phone" : "room");
        if (!again && !announce) this.hint("新增 " + reward.fans + " 位粉丝，成长 +" + reward.points + " 点");
      };
      action(this.root, "claim", "回房间", 26, this.h - 120, 148, 67, () => settle(false), true, "pill");
      action(this.root, "again", "再拍一条", 177, this.h - 119, 188, 66, () => settle(true));
    }
    scroll(y = 156) {
      this.panel = scroller(this.root, y, this.h - y - 26);
      const value = this.positions[this.screen + ":" + this.tab] || 0, panel = this.panel;
      Laya.timer.callLater(this, () => {
        if (!panel.destroyed) panel.scrollTo(0, value);
      });
      return panel;
    }
    growth() {
      const top = Math.round(this.h * 0.435), row = Math.min(150, (this.h - top - 24) / 3);
      print(this.root, "leftBud", -5, this.h - 54, 68, 61);
      print(this.root, "rightBud", 331, this.h - 52, 63, 57);
      const tag = plate(this.root, 88, top - 58, 214, 51, "#fff9e9", "#edc9a3", 25);
      print(this.root, "leftBud", 27, top - 60, 69, 55);
      print(this.root, "rightBud", 297, top - 57, 63, 54);
      rays(this.root, 291, top - 52);
      chip(tag, "growth", 14, 3, 47, 44);
      fitLabel(tag, "成长点   " + num(this.game.s.points), 63, 0, 137, 51, 23);
      Object.entries(STAT_LABELS).forEach(([key, label], i) => {
        const card = sheet(this.root, 9 + i % 2 * 190, top + Math.floor(i / 2) * row, 181, row - 7, "ability:" + key);
        picture(card, key, 7, 9, 78, row - 45);
        fitLabel(card, label, 81, 10, 94, 36, 23);
        const level = this.game.s.stats[key], capped = level >= 50;
        chip(card, "pill", 80, 48, 54, 35);
        fitLabel(card, capped ? "满级" : level + "级", 82, 48, 50, 35, 15);
        const up = button(card, "upgrade:" + key, "", 130, 44, 43, 43, () => {
          if (this.game.s.points <= 0) {
            this.dialog("成长点不足", "完成任务可以获得成长点", "去看任务", () => this.go("tasks"));
            return;
          }
          const previous = this.game.quest;
          if (this.game.upgrade(key)) {
            this.queueAdvance(previous);
            this.platform.sound();
            this.render();
            if (this.modal) return;
            const next = this.root.getChildByName("ability:" + key);
            if (next) this.feedback.pulse(next, 0.04);
            const copy = label + "  " + level + "级 → " + this.game.s.stats[key] + "级";
            if (this.game.s.stats[key] % 5 === 0) this.dialog("升级成功", copy, "太棒了");
            else this.hint(copy);
          }
        }, !capped, false);
        up.graphics.clear();
        sprite(up, "plus", 2, 2, 39, 39, 19);
        fitLabel(card, DESC[key], 6, row - 37, 169, 22, 12, "#896245");
      });
    }
    // Filtering never changes the saved history, the first-work gate or the active shoot.
    albumMenu() {
      if (this.modal) return;
      this.modal = true;
      const shade = this.shade("#37201a66", "album-menu");
      shade.mouseEnabled = true;
      shade.zOrder = 150;
      const close = () => {
        this.modal = false;
        this.releaseMasks(shade);
        shade.destroy(true);
        this.renderer.wake();
      };
      shade.on(Laya.Event.CLICK, shade, close);
      const note = sheet(shade, 177, 61, 206, 260);
      note.mouseEnabled = true;
      const history = this.game.s.works;
      [{ id: "", tag: "全部作品" }, ...TOPICS].forEach(({ id, tag }, i) => {
        const row = button(note, "album:" + (id || "all"), "", 12, 12 + i * 59, 182, 56, () => {
          close();
          if (this.albumTopic === id) return;
          this.albumTopic = id;
          this.positions[this.screen + ":" + this.tab] = 0;
          this.render();
        });
        row.graphics.clear();
        const active = this.albumTopic === id;
        plate(row, 0, 2, 182, 52, active ? "#f4f8d9" : "#fff9ef");
        fitLabel(row, tag, 7, 0, 99, 56, 19, active ? "#4d702a" : ink);
        fitLabel(row, String(id ? history.filter((v) => v.topicId === id).length : history.length), 106, 0, 66, 56, 17);
      });
    }
    works() {
      const history = this.game.s.works;
      const works = this.albumTopic ? history.filter((v) => v.topicId === this.albumTopic) : history;
      const shoot = (topic) => {
        if (this.game.s.active) {
          this.go(this.phase());
          return;
        }
        if (topic && TOPICS.some((t) => t.id === topic)) this.selectedTopic = topic;
        this.go("phone");
      };
      if (!works.length) {
        const inset = this.view.y / this.view.scale;
        const full = Laya.stage.height / this.view.scale;
        const sceneH = Math.max(780, full), sceneW = sceneH / 2;
        const ox = (390 - sceneW) / 2, oy = (full - sceneH) / 2 - inset;
        const still = picture(this.root, "empty", 0, -inset, 390, full, true);
        still.name = "empty-album";
        this.root.setChildIndex(still, 0);
        const note = fitLabel(this.root, "还没有作品哦", ox + sceneW * 0.086, oy + sceneH * 0.596, sceneW * 0.39, sceneH * 0.059, 24);
        note.rotation = -4;
        rays(this.root, 189, this.h - 138);
        const create = action(this.root, "works-create", this.game.s.active ? "继续创作" : "去创作", 59, this.h - 128, 272, 85, () => shoot(this.albumTopic), true, "action", 30);
        image(create, "resources/morning-camera.webp", 34, 22, 50, 40);
        const cap = create.getChildByName("button-caption");
        cap.x = 84;
        cap.width = 159;
        cap.fontSize = 34;
        rays(create, 244, 10);
        return;
      } else {
        const headerH = Math.max(78, Math.min(125, this.h - 607));
        const edge = 73 + headerH;
        const margin = this.view.y / this.view.scale;
        const scene = picture(this.root, "album", 0, -margin, 390, edge + margin, true);
        this.root.setChildIndex(scene, 0);
        const book = paperBack(this.root, -6, edge - 17, 402, this.h - edge + 28);
        this.root.setChildIndex(book, 1);
        const panel = this.scroll(74 + headerH);
        panel.height = this.h - panel.y - 101;
        const stride = Math.min(177, Math.floor((panel.height - 6) / 3)), cardH = stride - 8;
        const spacing = Math.floor((cardH - 40) / 3);
        [...works].reverse().forEach((v, i) => {
          const card = plate(panel, 17, 4 + i * stride, 331, cardH, "#fffaf3", "#f4d9bb");
          card.mouseEnabled = true;
          card.name = "work:" + v.id;
          const thumbnail = (parent, x, y, w, h) => {
            const crop = new Laya.Sprite();
            crop.pos(x, y);
            crop.size(w, h);
            parent.addChild(crop);
            crop.scrollRect = new Laya.Rectangle(0, 0, w, h);
            const cat = v.topicId === "cat", dance = v.topicId === "dance";
            if (!cat) image(crop, url("stage"), 0, 0, w, h, true);
            else image(crop, url("stage"), 0, 0, w, h, true, 0.15);
            if (!cat) {
              const tint = box(crop, 0, 0, w, h, dance ? "#8a68cb44" : "#ff938248", 0);
              tint.mouseEnabled = false;
            }
            const height = w > 220 ? Math.min(h * 1.81, w * 2.16) : h * (cat ? 1.57 : dance ? 1.66 : 1.92);
            const actor = this.character(crop, v.shootTaps || 0, v.topicId, (w - height * 256 / 352) / 2 + (cat ? w * 0.12 : 0), -height * (w > 220 ? 0.012 : 0.04), height);
            if (w > 220 && CATALOG.atlases[v.topicId]) {
              const group = "topic_" + v.topicId;
              if (!this.resources.ready([group])) this.resources.ensure([group]).then(() => {
                if (!actor.destroyed && !this.destroyed) {
                  this.drawFrame(actor, v.shootTaps || 0, v.topicId);
                  this.renderer.wake();
                }
              }, () => {
              });
            }
            if (cat) picture(crop, "kitten", 0, h * 0.33, w * 0.42, h * 0.67);
            else if (dance) print(crop, "notes", w * 0.73, h * 0.05, w * 0.22, h * 0.22);
            else picture(crop, "heart", w * 0.77, h * 0.06, w * 0.18, h * 0.18);
            const badge = new Laya.Sprite();
            crop.addChild(badge);
            badge.graphics.drawCircle(20, h - 20, 15, "#54373788", "#fffdf4", 1.2);
            badge.graphics.drawPoly(20, h - 20, [-4, -7, 8, 0, -4, 7], "#fffdf4");
          };
          const wideTitle = v.title.length >= 8;
          thumbnail(card, 8, 8, wideTitle ? 133 : 151, cardH - 16);
          fitLabel(card, v.title, wideTitle ? 145 : 162, 4, wideTitle ? 172 : 150, 33, 19);
          rays(card, 321, 5);
          const fields = [["播放", num(v.views)], ["点赞", num(v.likes || 0)], ["新增粉丝", "+" + num(v.fans)]];
          fields.forEach(([, value], j) => {
            sprite(card, ["play", "like", "people"][j], 174, 37 + spacing * j, 26, 25, 10);
            fitLabel(card, value, 203, 36 + spacing * j, 110, spacing, 18);
          });
          if (v.history?.some((row) => row.event === "爆火")) centered(box(card, 10, 14, 56, 26, "#ea6553", 10), "爆款", 0, 0, 56, 14, "#fff", true, 26);
          const open = button(card, "work-detail:" + v.id, "", 0, 0, 331, cardH, () => {
            if (this.modal) return;
            this.modal = true;
            this.renderer.setStill(false);
            const create = this.root.getChildByName("works-create");
            create.visible = false;
            const shade = this.shade("#352027c4", "dialog");
            image(shade, this.roomArt, 0, -this.view.y / this.view.scale, 390, Laya.stage.height / this.view.scale, true);
            const scale = Math.min(1.057, (this.h - 10) / 668);
            const extra = Math.max(0, this.h / scale - 681);
            const page = paperBack(shade, (390 - 364 * scale) / 2, (this.h - (668 + extra) * scale) / 2, 364, 668 + extra);
            page.scale(scale, scale);
            page.mouseEnabled = true;
            print(page, "leafCorner", 282, 539 + extra, 84, 75);
            if (v !== history[history.length - 1]) centered(page, "作品档案", 0, 14, 348, 25, ink, true, 46);
            else print(page, "latestHeading", 63, 9, 238, 58);
            const rowExtra = Math.floor(extra / 6), photoExtra = extra - 3 * rowExtra;
            thumbnail(page, 35, 72, 294, 245 + photoExtra);
            tape(page, 35, 82, -22, "#f0a0a1");
            tape(page, 246, 303 + photoExtra, -25, "#ef9797");
            plate(page, 40, 324 + photoExtra, 284, 39, "#ffeab6");
            print(page, "star", 51, 329 + photoExtra, 28, 28);
            print(page, "star", 289, 329 + photoExtra, 28, 28);
            fitLabel(page, v.title, 79, 325 + photoExtra, 207, 38, 22);
            fields.forEach(([k, value], j) => {
              const pill = plate(page, 39, 367 + photoExtra + (45 + rowExtra) * j, 284, 39 + rowExtra);
              sprite(pill, ["play", "like", "people"][j], 16, 6 + rowExtra / 2, 29, 26, 9);
              fitLabel(pill, k, 47, 0, 97, 39 + rowExtra, 19);
              fitLabel(pill, value, 146, 0, 125, 39 + rowExtra, 22, j === 2 ? "#d74b57" : ink);
            });
            action(page, "dialog-close", "×", 300, 5, 44, 44, () => {
              create.visible = true;
              this.releaseMasks(shade);
              shade.destroy(true);
              this.modal = false;
              this.renderer.wake();
            });
            action(page, "works-again", "再拍一条", 49, 516 + extra, 265, 83, () => shoot(v.topicId));
          });
          open.graphics.clear();
        });
      }
      print(this.root, "leafCorner", 302, this.h - 91, 88, 79);
      print(this.root, "daisy", 330, this.h - 66, 54, 52);
      action(this.root, "works-create", this.game.s.active ? "继续创作" : "再拍一条", 58, this.h - 96, 274, 85, () => shoot(this.albumTopic), true, "action", 28);
    }
    /** One device-only sheet, five equally padded rows. The labels stay live. */
    gearAction(parent, name, x, y, w, h, state, label, action2) {
      const row = { buy: 0, equipped: 1, owned: 2, locked: 3, short: 3, room: 4 }[state];
      const b = button(parent, name, "", x, y, w, h, action2 || (() => {
      }), !!action2);
      const cap = b.getChildByName("button-caption");
      const skin2 = Laya.loader.getRes(url("gear-actions"));
      if (skin2) {
        b.graphics.clear();
        const top = row / 5, bottom = (row + 1) / 5;
        b.graphics.drawTexture(skin2, 0, 0, w, h, null, 1, null, null, [0, top, 1, top, 1, bottom, 0, bottom]);
      }
      b.alpha = 1;
      const coin = state === "buy" || state === "short";
      const size = state === "room" ? 24 : state === "locked" ? 19 : 21;
      cap.text = label;
      cap.wordWrap = false;
      cap.color = ["#793826", "#285b44", "#496022", "#60536c", "#613920"][row];
      cap.fontSize = state === "locked" ? 14 : state === "room" ? 16 : 15;
      const available = w - size - 24;
      if (cap.textWidth > available) cap.fontSize = Math.max(10, Math.floor(cap.fontSize * available / cap.textWidth));
      const tw = Math.ceil(cap.textWidth) + 2;
      const left = Math.round((w - size - 4 - tw) / 2);
      cap.x = left + size + 4;
      cap.width = tw;
      cap.y = -1;
      const iy = Math.round((h - size) / 2) - 1;
      if (coin) chip(b, "coin", left, iy, size, size);
      else if (state === "room") sprite(b, "homeIcon", left, iy + 2, size, size - 3, 7);
      else sprite(b, state === "locked" ? "key" : "check", left, iy, size, size, Math.floor(size / 2));
      if (action2 && !this.platform.reducedMotion) {
        b.pivot(w / 2, h / 2);
        b.pos(x + w / 2, y + h / 2);
        b.on(Laya.Event.MOUSE_DOWN, b, () => b.scale(0.96, 0.94));
        b.on(Laya.Event.MOUSE_UP, b, () => this.feedback.pulse(b, 0.035));
      }
      return b;
    }
    confirmGear(e, purchased) {
      this.dialog(e.name, e.benefit + "\n价格：" + e.price + " 金币", "确认购买", () => {
        const previous = this.game.quest;
        if (!this.game.buyEquipment(e.id)) return;
        this.queueAdvance(previous);
        this.remember();
        this.platform.sound();
        this.render();
        if (this.modal) return;
        if (this.screen === "equipment" && this.game.quest?.gearId === e.id) {
          this.dialog("已装备" + e.name, this.game.quest.title, "去创作", () => this.go("phone"), "稍后再拍");
        } else purchased?.();
      }, "暂不购买");
    }
    equipment() {
      const panel = this.scroll(78), s = this.game.s;
      panel.height = this.h - 86;
      const base = Math.min(208, Math.round(this.h * 0.245));
      const step = Math.min(187, Math.floor((panel.height - base) / 3)), cardH = step - 7;
      const compact = step < 166, buttonH = compact ? 32 : 36, buttonY = cardH - buttonH - 9;
      const titleY = buttonY - (compact ? 39 : 45);
      this.gearAction(this.root, "room-upgrades", 11, 68, 121, 39, "room", "房间升级", () => this.go("upgrade")).zOrder = 3;
      const phone = plate(panel, 4, base, 171, cardH);
      const phoneH = titleY + 5;
      chip(phone, "phone", (171 - phoneH * 0.58) / 2, 7, phoneH * 0.58, phoneH);
      fitLabel(phone, "手机", 0, titleY + 11, 171, 23, 18);
      this.gearAction(phone, "phone-owned", 19, buttonY, 133, buttonH, "owned", "已拥有");
      EQUIPMENT.forEach((e, i) => {
        const index = i + 1, owned = s.studio.gear[e.id];
        const status = owned ? "equipped" : s.fans < e.fans ? "locked" : s.wallet < e.price ? "short" : "buy";
        const item = plate(panel, 4 + index % 2 * 178, base + Math.floor(index / 2) * step, 171, cardH);
        item.mouseEnabled = true;
        const imageH = titleY - 8;
        if (e.id === "tripod") chip(item, "tripod", (171 - imageH) / 2, 7, imageH, imageH);
        else picture(item, e.id === "camera" ? "filming" : e.id, 24, 7, 123, imageH);
        fitLabel(item, e.name, 5, titleY, 161, compact ? 19 : 22, compact ? 16 : 17);
        fitLabel(item, e.benefit, 6, titleY + (compact ? 19 : 22), 159, 17, compact ? 12 : 13, "#895e48");
        const threshold = num(e.fans).replace(/\.00(?=万|亿)/, "");
        const label = owned ? "已装备" : status === "locked" ? threshold + "粉丝解锁" : status === "short" ? "还差 " + num(e.price - s.wallet) : num(e.price) + " 购买";
        const purchase = () => this.confirmGear(e, () => {
          this.hint("新装备已摆进房间");
          if (this.platform.reducedMotion) return;
          const cx = 16 + 4 + index % 2 * 178 + 85;
          const cy = 78 + base + Math.floor(index / 2) * step + buttonY + buttonH / 2;
          for (const side of [-1, 1]) for (let k = 0; k < 3; k++) {
            const star = print(this.toast, "star", cx + side * 37 - 10, cy - 10, 18 + k * 3, 17 + k * 2);
            this.feedback.animate(star, 530, (p) => {
              star.pos(cx + side * (37 + (k + 1) * 10 * p) - star.width / 2, cy - 10 - (22 + k * 18) * p);
              star.alpha = 1 - p * p;
            }, () => star.destroy(), k * 45);
          }
        });
        const w = owned ? 133 : 147;
        this.gearAction(item, "buy:" + e.id, (171 - w) / 2, buttonY, w, buttonH, status, label, status === "buy" ? purchase : void 0);
      });
    }
    /** Keep the comparison separate from the shop grid and reserve both captions. */
    roomUpgrade() {
      const h = this.h, s = this.game.s, tier = s.studio.tier, next = ROOMS[tier + 1];
      back(this.root, () => this.go(this.roomGoal ? "tasks" : "equipment"));
      const tab = plate(this.root, 63, 12, 173, 49);
      fitLabel(tab, "房间升级", 0, 0, 173, 49, 26);
      const grant = this.game.tasks.ledger.find((t) => t.id.startsWith("support_") && t.status === "ready");
      action(this.root, "equipment-tasks", grant ? "领取补助" : "成长目标", 255, 13, 124, 47, () => {
        if (grant) this.claimTasks("stage_" + grant.target);
        else this.openGuide();
      }, true, "pill", 17);
      const top = 78, footer = h - 183, space = footer - top - 18;
      const before = Math.round(space * 0.448);
      const preview = (index, y, height) => {
        const frame = sheet(this.root, 9, y, 372, height, "preview-tier:" + index);
        const w = 354, ph = height - 18;
        const scene = new Laya.Sprite();
        scene.size(w, ph);
        scene.pos(9, 9);
        frame.addChild(scene);
        if (index === 2) image(scene, "resources/" + CATALOG.rooms[2], 0, 0, w, ph, true);
        else {
          const tex = Laya.loader.getRes(url("rooms"));
          const half = tex.height / 2;
          const k = Math.max(w / tex.width, ph / (half - 2));
          const bottom = Math.round(half * k);
          scene.scrollRect = new Laya.Rectangle(0, 0, w, ph);
          scene.graphics.drawImage(tex, (w - tex.width * k) / 2, ph - bottom * (index + 1) - 1, tex.width * k, bottom * 2);
        }
        const mask = new Laya.Sprite();
        mask.graphics.drawRoundRect(0, 0, w, ph, 22, 22, 22, 22, "#fff");
        scene.mask = mask;
        const title = plate(frame, 0, 0, 182, 45);
        sprite(title, "homeIcon", 12, 8, 31, 28, 8);
        fitLabel(title, ROOMS[index].name, 44, 0, 131, 45, 21);
      };
      preview(tier, top, next ? before : space + 15);
      if (next) {
        preview(tier + 1, top + before + 11, space - before);
        const arrow = print(this.root, "levelArrow", 0, 0, 52, 48, true);
        arrow.pivot(arrow.width / 2, arrow.height / 2);
        arrow.rotation = 90;
        arrow.pos(195, top + before + 6);
      }
      const benefit = plate(this.root, 28, footer, 334, 54, "#f4f8d9", "#c4cf8d", 24);
      const info = next || this.game.room;
      print(benefit, "sprig", 11, 8, 40, 38);
      fitLabel(benefit, "质量 +" + info.quality + "   ·   剪辑耗时 -" + Math.round((1 - info.editFactor) * 100) + "%", 52, 0, 270, 54, 22, "#557626");
      rays(benefit, 320, 7);
      print(this.root, "leafCorner", -7, h - 104, 86, 105);
      const right = print(this.root, "leafCorner", 309, h - 104, 86, 105);
      right.x += right.width;
      right.scaleX = -1;
      print(this.root, "daisy", 2, h - 61, 54, 52);
      print(this.root, "daisy", 336, h - 61, 54, 52);
      if (next) {
        const eligible = s.fans >= next.fans && s.wallet >= next.price;
        const status = plate(this.root, 54, footer + 53, 282, 36);
        const need = s.fans < next.fans ? "还差" + num(next.fans - s.fans) + "粉丝" : s.wallet < next.price ? "还差" + num(next.price - s.wallet) + "金币" : "";
        const note = this.roomGoal > next.tier ? "先升" + next.name : num(next.fans) + " 粉丝";
        fitLabel(status, (need || note) + "  ·  " + num(next.price) + " 金币", 4, 0, 274, 36, 17);
        const buy = action(this.root, "buy-room", "升级房间", 55, h - 93, 280, 88, () => {
          if (this.screen !== "upgrade" || this.game.s.studio.tier !== tier) return;
          if (!this.game.upgradeRoom()) return;
          this.platform.sound("viral");
          if (!this.roomGoal && this.game.quest?.roomTier !== next.tier) {
            this.go("room");
            return;
          }
          if (next.tier < this.roomGoal) {
            this.go("upgrade");
            return;
          }
          this.openGuide();
        }, eligible, "action", 30);
        if (!eligible) buy.alpha = 0.75;
      } else {
        fitLabel(this.root, "专业工作室已建成", 26, footer + 52, 338, 45, 22);
        action(this.root, "room-return", "回房间", 108, h - 88, 174, 72, () => this.go("room"));
      }
    }
    // Keep both actions visible. Break at a clause boundary before fitting the type.
    taskLabel(parent, value, x, y, w, h, size) {
      let lines = value;
      if (value.includes("升级为")) lines = value.replace("升级为", "\n升级为");
      else if (value.endsWith("拍1条视频并结算")) lines = value.replace("拍1条视频并结算", "\n拍1条视频并结算");
      else if (value.includes("，")) lines = value.replace("，", "，\n");
      else if (value.length * size > w && value.includes("结算1条作品") && value.indexOf("结算") > 2)
        lines = value.replace("结算1条作品", "\n结算1条作品");
      else if (w < 140 && value.length * size > w && value.length > 8)
        lines = value.replace(/^(今天结算|今天剪辑时|手动升级|结算2种|累计获得)/, "$1\n");
      const label = fitLabel(parent, lines, x, y, w, h, size);
      label.leading = 1;
      return label;
    }
    openGuide() {
      this.tab = "growth";
      this.historyOpen = false;
      this.go("tasks");
    }
    // Consume the notice once, after any simultaneous milestone celebration.
    // The active objective itself is derived from saved progress on every render.
    queueAdvance(previous) {
      if (!previous) return;
      const after = this.game.tasks;
      if (after.growth[0]?.id === previous.id) return;
      const rows = previous.id.startsWith("fan_") ? after.milestones : after.ledger;
      if (!rows.some((t) => t.id === previous.id && t.complete)) return;
      const prize = previous.workReward ? "首创奖励已到账" : previous.id.startsWith("fan_") ? "里程碑奖励可领取" : "可领取 " + this.prize(previous);
      this.advance = { title: previous.title, prize, graduated: previous.id === "use_computer" };
    }
    showAdvance() {
      const done = this.advance, next = this.game.quest;
      this.advance = null;
      const title = done.graduated ? "基础教学完成" : next ? "目标完成" : "成长目标全部完成";
      const copy = done.title + "\n" + done.prize + (next ? "\n\n下一步 · " + next.title : "");
      const here = this.screen === "tasks" && this.tab === "growth" && !this.historyOpen;
      if (here || !next) this.dialog(title, copy, "知道了");
      else this.dialog(title, copy, "查看目标", () => this.openGuide(), this.screen === "phone" ? "继续创作" : "稍后再看");
    }
    prize(t) {
      return [t.coins && t.coins + "金币", t.points && t.points + "成长点", t.badge && "徽章"].filter(Boolean).join(" · ");
    }
    goalFooter(ready) {
      const toggle = () => {
        this.historyOpen = !this.historyOpen;
        this.positions["tasks:growth"] = 0;
        this.render();
      };
      const label = this.historyOpen ? "返回当前目标" : "成长记录与挑战";
      const separate = ready > 0 && (this.historyOpen || this.game.quest?.action !== "collect");
      action(this.root, "growth-history", label, separate ? 32 : 87, this.h - 74, separate ? 154 : 216, 55, toggle, true, "pill", 17);
      if (separate) action(this.root, "claim-all", "领取奖励 · " + ready + "项", 192, this.h - 74, 166, 55, () => this.claimTasks("all"), true, "gold", 17);
    }
    goalIcon(card, t, x, y) {
      if (t.roomTier) image(card, "resources/morning-equipment.webp", x, y + 6, 70, 57);
      else if (t.gearId === "tripod") chip(card, "tripod", x + 3, y + 2, 64, 65);
      else if (t.gearId) picture(card, t.gearId === "camera" ? "filming" : t.gearId, x, y, 70, 70);
      else if (t.id.startsWith("fan_")) chip(card, "fans", x + 2, y + 6, 65, 56);
      else sprite(card, t.id === "topic" ? "palette" : t.id === "upgrade" ? "plus" : "slate", x, y + 2, 70, 66, 16);
    }
    currentGoal(t, y, height, ready) {
      const h = Math.min(399, height - 8);
      const card = sheet(this.root, 31, y + 3, 328, h, "task:" + t.id + ":progress");
      const tight = h < 337;
      const head = tight ? 41 : 52;
      const actionH = tight ? 56 : 67;
      const actionY = h - actionH - (tight ? 12 : 18);
      const tag = plate(card, 17, 12, 142, tight ? 28 : 33, "#ffedc9");
      fitLabel(tag, t.label, 2, 0, 138, tag.height, 16, "#8a4e28");
      const phase = t.step || (t.id === "topic" || t.id === "works" ? t.current + " / " + t.target : "");
      if (phase) fitLabel(card, phase, 159, 11, 156, tag.height, 16, t.action === "collect" || phase.startsWith("还差") ? "#af4337" : "#456b3d");
      this.goalIcon(card, t, 17, head + 6);
      const lines = t.title.replace("升级为", "\n升级为").replace(/(.+)拍1条视频并结算/, "$1\n拍1条视频并结算");
      const title = fitLabel(card, lines, 94, head, 218, 79, tight ? 22 : 24);
      title.align = "left";
      title.leading = 4;
      title.name = "task-title:" + t.id;
      const rule = head + 80;
      for (let x = 20; x < 303; x += 10) card.graphics.drawLine(x, rule, x + 5, rule, "#e4bb91", 1.4);
      const amountY = actionY - (tight ? 36 : 43);
      const instruction = fitLabel(card, t.instruction, 17, rule + 2, 294, amountY - rule - 2, tight ? 16 : 17, "#734632");
      instruction.leading = tight ? 3 : 6;
      instruction.name = "goal-instruction";
      const buying = t.action === "equipment";
      const prize = (t.action === "collect" ? "完成后奖励 " : "奖励 ") + this.prize(t);
      if (buying) {
        chip(card, "coin", 30, amountY + 4, 23, 23);
        fitLabel(card, t.price + " 金币", 54, amountY, 91, 31, 17, "#8a501e");
        fitLabel(card, prize, 140, amountY, 166, 31, 17, "#537438");
      } else {
        const reward = t.subsidy ? "含补助 " + (t.coins + t.subsidy) + "金币 · " + t.points + "成长点" : prize;
        fitLabel(card, reward, 17, amountY, 294, 31, 17, "#537438");
      }
      action(card, "task-go:" + t.id, t.caption, 54, actionY, 220, actionH, () => this.followTask(t), true, "action", 24);
      this.goalFooter(ready);
    }
    followTask(t) {
      if (this.game.s.active) {
        this.go(this.phase());
        return;
      }
      if (t.action === "collect") {
        this.claimTasks("all");
        return;
      }
      if (t.action === "equipment" && t.roomTier) {
        this.roomGoal = t.roomTier;
        this.go("upgrade");
        return;
      }
      if (t.action === "equipment" && t.gearId) {
        const gear = EQUIPMENT.find((e) => e.id === t.gearId);
        if (!gear) return;
        if (gear.price > this.game.s.wallet || this.game.s.studio.gear[gear.id]) {
          this.render();
          return;
        }
        this.confirmGear(gear);
        return;
      }
      if (t.id === "topic" || t.id.endsWith("_topics")) {
        const done = new Set(t.id === "topic" ? this.game.s.works.map((w) => w.topicId) : this.game.s.tasks.daily.topics);
        const fresh = TOPICS.find((topic) => !done.has(topic.id));
        if (done.size && fresh) this.selectedTopic = fresh.id;
      }
      this.go(t.action);
    }
    tasks() {
      const groups = this.game.tasks;
      const growth = this.tab === "growth";
      const history = growth && this.historyOpen;
      const list = history ? groups.ledger.filter((t) => t.id === "score" || t.status !== "progress") : this.tab === "milestones" ? milestoneRows(groups) : groups[this.tab];
      const finished = !history && list.every((t) => t.status === "claimed");
      const inset = Math.max(0, Math.min(37, Math.round((this.h - 705) * 0.28)));
      const art = this.tab === "growth" ? "goals" : this.tab === "daily" ? "journal" : "milestones";
      const medal = this.tab === "milestones";
      const [, , , artW, artH] = frames[art];
      const bannerW = Math.min(326, Math.max(284, Math.round(290 + (this.h - 694) * 0.45)));
      const top = 135 + inset, gap = medal ? 48 : 6;
      const footerSpace = 86 + (this.tab === "daily" ? 36 : 0);
      const smallJournal = this.tab === "daily" && this.h < 746;
      const rowReserve = smallJournal ? 273 : 300;
      const bannerH = Math.min(bannerW * artH / artW, Math.floor(this.h) - top - gap - footerSpace - rowReserve);
      const journalW = Math.min(360, Math.round(this.h * (this.h < 745 ? 0.418 : 0.452)));
      const journalH = journalW * 1007 / 1561;
      const bookY = finished ? Math.ceil(62 + journalH + inset * 0.4) : Math.ceil(top + bannerH + gap);
      const ready = this.game.readyTaskCount;
      const showClaim = growth || !finished || ready > 0;
      const footer = showClaim ? 86 : 16;
      const bookH = this.h - bookY - footer - (this.tab === "daily" ? 36 : 0);
      if (finished) {
        const journal = picture(this.root, "finished", (390 - journalW) / 2, 10 + inset * 0.4, journalW, journalH);
        journal.name = "tasks-notebook";
        fitLabel(journal, "成长手账", journalW * 0.3, journalH * 0.025, journalW * 0.4, journalH * 0.16, 25);
        const title = this.tab === "daily" ? "每日任务" : medal ? "粉丝里程碑" : "成长目标";
        fitLabel(journal, title, journalW * 0.22, journalH * 0.411, journalW * 0.56, journalH * 0.19, 33);
        fitLabel(journal, "已完成", journalW * 0.22, journalH * 0.59, journalW * 0.56, journalH * 0.2, 35);
        print(journal, "sketch", journalW * 0.33, journalH * 0.795, journalW * 0.34, 11);
        action(this.root, "home", "×", 334, 18 + inset * 0.4, 44, 44, () => this.home());
      } else {
        const paper = plate(this.root, 21, 61 + inset, 352, this.h - 94 - inset);
        paper.rotation = -1.1;
        const book = paperBack(this.root, 0, 51 + inset, 390, this.h - 58 - inset);
        print(this.root, "leafCorner", 1, this.h - 92, 71, 69);
        tape(this.root, 313, this.h - 51, -22, "#b9ce84");
        book.name = "tasks-notebook";
        print(this.root, "taskHeading", 81, 10 + inset, 228, 71, true);
        action(this.root, "home", "×", 334, 46 + inset, 44, 44, () => this.home());
        const bottom = top + bannerH;
        coverArt(this.root, art, (390 - bannerW) / 2, top, bannerW, bannerH, 13, smallJournal ? 0.68 : 0.42).name = "tasks-performer";
        if (medal) {
          const tag = plate(this.root, 66, bottom - 8, 258, bookY - bottom + 1);
          image(tag, "resources/morning-fans.webp", 15, 3, 47, tag.height - 6);
          fitLabel(tag, "粉丝  " + num(this.game.s.fans), 56, 0, 184, tag.height, Math.min(27, tag.height * 0.58));
        }
      }
      const tabArt = [["growth", "tabGoal", "tabGoalOn"], ["daily", "tabDaily", "tabDailyOn"], ["milestones", "tabFans", "tabFansOn"]];
      const widths = tabArt.map(([id]) => id === this.tab ? 115 : 106);
      let left = 31;
      for (const [i, [id, normal, active]] of tabArt.entries()) {
        const b = button(this.root, "tab:" + id, "", left, finished ? bookY - 51 : 83 + inset, widths[i], 47, () => {
          this.remember();
          this.historyOpen = false;
          this.tab = id;
          this.render();
        });
        b.graphics.clear();
        print(b, id === this.tab ? active : normal, 0, 0, b.width, b.height, true);
        left += b.width + 2;
      }
      if (growth && !history && !finished) {
        this.currentGoal(groups.growth[0], bookY, bookH, ready);
        return;
      }
      const panel = new Laya.Panel();
      panel.name = "scroll";
      panel.pos(finished ? 0 : 28, bookY);
      panel.size(finished ? 390 : 334, bookH);
      const pageX = finished ? 31 : 3;
      panel.scrollType = Laya.ScrollType.Vertical;
      panel.elasticEnabled = false;
      panel.vScrollBarSkin = "";
      this.root.addChild(panel);
      this.panel = panel;
      const scrollbar = panel.vScrollBar;
      scrollbar?.on(Laya.Event.CHANGE, panel, this.renderer.wake);
      const scrollTo = this.positions["tasks:" + this.tab] || 0;
      Laya.timer.callLater(this, () => {
        if (!panel.destroyed && scrollbar) scrollbar.value = scrollTo;
      });
      let y = 0;
      if (this.tab === "daily") {
        const d = this.game.daily;
        if (d.pending.count) {
          action(panel, "daily-pending", "领取往日保留奖励 " + d.pending.count + " 项", pageX, y, 324, 48, () => this.claimTasks("daily_pending"));
          y += 62;
        }
        const foot = plate(this.root, 18, this.h - footer - 35, 354, 32);
        fitLabel(foot, d.date.slice(5) + "  北京时间 0 点刷新 · 奖励保留", 4, 0, 346, 30, 17, "#694230");
      }
      if (finished) {
        const complete = new Laya.Sprite();
        complete.pos(0, y + 2);
        complete.size(390, panel.height - 7);
        panel.addChild(complete);
        const bh = complete.height, sceneH = Math.max(135, bh - 96);
        const imageH = sceneH - 18;
        const imageW = Math.min(390, Math.round(imageH * 720 / 565));
        const scene = picture(complete, "rest", (390 - imageW) / 2, 0, imageW, imageH, true);
        const mask = new Laya.Sprite();
        mask.graphics.drawRoundRect(0, 0, imageW, imageH, 22, 22, 22, 22, "#fff");
        scene.mask = mask;
        print(complete, "daisy", 330, sceneH - 26, 51, 47);
        const note = plate(complete, 32, sceneH - 22, 204, 43);
        fitLabel(note, "今天辛苦啦", 8, 0, 165, 43, 22);
        picture(note, "heart", 157, 9, 28, 26);
        action(complete, "tasks-room", "回房间", 65, bh - 73, 260, 73, () => this.home());
        action(complete, "tasks-create", "继续创作", 244, sceneH - 28, 117, 47, () => this.go(this.game.s.active ? this.phase() : "phone"), true, "pill", 16);
        y += bh + 14;
      }
      const statuses = { progress: "进行中", ready: "可领取", claimed: "已领取", locked: "未开放" };
      const rowGap = 5;
      const rowHeight = Math.max(smallJournal ? 86 : 94, Math.min(130, Math.floor((panel.height - 3 * rowGap) / 3)));
      const compact = rowHeight < 108;
      const rowWidth = 326;
      if (history) {
        fitLabel(panel, "成长记录与挑战", pageX, 0, 324, 36, 19);
        y = 38;
      }
      for (const t of sortTasksForDisplay(list)) {
        const done = t.status === "claimed";
        const card = new Laya.Sprite();
        card.name = "task:" + t.id + ":" + t.status;
        card.pos(pageX, y + 2);
        card.size(rowWidth, rowHeight);
        panel.addChild(card);
        sheet(card, 0, 0, rowWidth, rowHeight).mouseEnabled = false;
        const art2 = t.id.endsWith("_cuts") ? "scissors" : t.id.endsWith("_topics") || t.id === "topic" ? "palette" : t.id === "score" || t.action === "equipment" ? "camera" : t.action === "growth" ? "plus" : "slate";
        if (t.id.startsWith("fan_")) {
          print(card, "sprig", -8, rowHeight - 38, 36, 34);
          picture(card, t.target >= 1e5 ? "gold" : t.target >= 1e4 ? "silver" : t.target >= 1e3 ? "gold" : "bronze", -11, (rowHeight - 89) / 2, 89, 89);
        } else if (t.roomTier) image(card, "resources/morning-equipment.webp", 7, (rowHeight - 48) / 2, 58, 48);
        else if (t.gearId === "tripod") chip(card, "tripod", 12, (rowHeight - 50) / 2, 50, 50);
        else if (t.gearId) picture(card, t.gearId === "camera" ? "filming" : t.gearId, 8, (rowHeight - 57) / 2, 58, 57);
        else sprite(card, art2, 9, (rowHeight - 53) / 2, 57, 53, 15);
        const reward = t.workReward ? t.coins + "金币 · 结算领取" : this.prize(t);
        const detail = button(card, "task-info:" + t.id, "", 3, 2, 212, rowHeight - 4, () => {
          this.dialog(t.title, t.description + "\n" + reward, "知道了");
        });
        detail.graphics.clear();
        const twoLines = t.title.includes("，") || t.title.length > 10 && t.title.endsWith("结算1条作品");
        const title = this.taskLabel(card, t.title, 70, compact ? 6 : 9, 190, twoLines ? compact ? 37 : 45 : 30, compact ? 17 : 20);
        if (twoLines) title.leading = -2;
        title.name = "task-title:" + t.id;
        title.align = "left";
        const hint = print(card, "question", 275, compact ? 6 : 13, 23, 25);
        hint.name = "condition-hint";
        const prompt = button(card, "task-condition:" + t.id, "", 262, 0, 48, 38, () => {
          this.dialog(t.title, t.description + "\n" + reward, "知道了");
        });
        prompt.graphics.clear();
        const countY = twoLines ? Math.max(compact ? 68 : 84, rowHeight - (compact ? 25 : 32)) : Math.round(rowHeight * 0.67);
        const barW = medal ? 60 : 80;
        const bar = box(card, 70, countY, barW, 15, "#e7cbb4", 7);
        const ratio = Math.max(0, Math.min(1, t.current / t.target));
        if (ratio) {
          const filled = Math.max(7, barW * ratio);
          bar.graphics.drawRoundRect(0, 0, filled, 15, 7, 7, 7, 7, done ? "#82a95c" : "#9bc456");
          bar.graphics.drawLine(4, 4, filled - 3, 4, "#d6eda6", 2);
        }
        const target = num(t.target).replace(".00", "");
        fitLabel(card, num(Math.min(t.current, t.target)) + "/" + target, 76 + barW, countY - 8, 141 - barW, 30, 17);
        const actionH = compact ? 36 : 41, actionY = rowHeight - actionH - 7;
        if (reward) {
          const rewardY = twoLines ? compact ? 46 : 60 : compact ? 30 : 39;
          const amount = fitLabel(card, reward, 70, rewardY, twoLines || compact ? 147 : 178, compact ? 20 : 23, compact ? 15 : 17, "#76432f");
          amount.align = "left";
        }
        if (t.status === "ready") action(card, "claim-task:" + t.id, "领取", 221, actionY, 94, actionH, () => this.claimTasks(t.claimId || t.id), true, "gold", 17);
        else if (t.status === "progress") {
          const caption = t.action === "equipment" ? t.roomTier ? "去升级" : "去购买" : t.action === "growth" ? "去升级" : "去创作";
          const action2 = action(card, "task-go:" + t.id, caption, 221, actionY, 94, actionH, () => this.followTask(t), true, "pill", 17);
          action2.mouseEnabled = this.game.unlocked || t.action === "phone";
          action2.alpha = action2.mouseEnabled ? 1 : 0.5;
        } else centered(card, done ? "✓ 已领取" : statuses[t.status], 216, actionY, 101, 15, "#37643b", true, 30);
        y += rowHeight + rowGap;
      }
      if (growth) {
        this.goalFooter(ready);
        return;
      }
      if (!showClaim) return;
      const label = ready ? "一键领取" : "暂无待领奖励";
      const claim = action(this.root, "claim-all", label, 70, this.h - 78, 250, 67, () => this.claimTasks("all"), true, !ready ? "pill" : "action", 19);
      if (ready) {
        const title = claim.getChildByName("button-caption");
        title.x = 49;
        title.width = 108;
        title.fontSize = 25;
        const scope = plate(claim, 158, 16, 77, 34);
        fitLabel(scope, "全册" + ready + "项", 1, 0, 75, 34, 16);
      }
      claim.mouseEnabled = ready > 0;
    }
    claimTasks(id) {
      const groups = this.game.tasks;
      const task = id.startsWith("stage_") ? milestoneRows(groups).find((t) => t.claimId === id) : [...groups.ledger, ...groups.daily, ...groups.milestones].find((t) => t.id === id);
      const reward = this.game.claimTasks(id);
      if (!reward) return;
      this.positions["tasks:" + this.tab] = 0;
      this.platform.sound("viral");
      this.rewardSummary = {
        kind: "task",
        title: task?.title || (id === "daily_pending" ? "往日奖励" : "全册领取") + " · " + reward.count + " 项",
        copy: reward.badge ? "顶流纪念徽章已收下" : "已领取",
        coins: reward.coins,
        points: reward.points,
        count: reward.count
      };
      if (this.screen === "upgrade") this.go("upgrade");
      else this.render();
    }
    promotion() {
      const reached = this.game.s.studio.celebrations;
      const unlocks = Object.entries(STAGE_UNLOCKS).filter(([target]) => reached.includes(Number(target))).map(([, copy]) => "解锁" + copy).join("；");
      this.rewardDialog({ kind: "milestone", title: "新的里程碑！", copy: unlocks || "新的称号已达成，继续创造下一个纪录。", fans: Math.max(...reached), accept: () => {
        this.game.dismissMilestones();
        this.render();
      } });
    }
    rewardDialog(summary) {
      if (this.modal) return;
      this.rewardSummary = summary;
      this.modal = true;
      this.drag = null;
      this.renderer.setStill(true);
      if (summary.kind === "task") {
        this.taskRewardDialog(summary);
        return;
      }
      this.milestoneRewardDialog(summary);
    }
    milestoneRewardDialog(summary) {
      const shade = this.shade("#ffefd84d", "dialog");
      shade.mouseEnabled = true;
      shade.zOrder = 150;
      const card = new Laya.Sprite();
      card.name = "reward:milestone";
      const scale = Math.min(1, this.h / 781);
      card.size(390, 781);
      card.scale(scale, scale);
      card.pos((390 - 390 * scale) / 2, (this.h - 781 * scale) / 2);
      shade.addChild(card);
      const fans = summary.fans || 0;
      print(card, "leafCorner", -2, 686, 104, 94);
      const vine = print(card, "leafCorner", 290, 686, 104, 94);
      vine.x += vine.width;
      vine.scaleX = -1;
      print(card, "daisy", -3, 702, 74, 67);
      print(card, "daisy", 323, 710, 68, 62);
      picture(card, "wreath", 23, -3, 344, 183);
      const sash = fitLabel(card, fans === 1e4 ? "万粉达成" : "粉丝里程碑", 86, 59, 218, 63, 40, "#fffef6");
      sash.name = "reward-title";
      sash.stroke = 2.5;
      sash.strokeColor = "#ca4742";
      const sign = picture(card, "sign", -17, 170, 424, 294);
      sign.name = "reward-sign-hero";
      rays(card, 188, 168);
      const count = fitLabel(card, fans.toLocaleString("en-US"), 32, 154, 326, 104, 74, "#bb382d");
      count.name = "reward-fans";
      count.stroke = 5;
      count.strokeColor = "#fff7dc";
      const reward = sheet(card, 30, 456, 330, 101);
      print(reward, "daisy", 278, -17, 57, 49);
      const camera = fans === 1e4;
      if (camera) {
        const icon = print(reward, "camera", 7, 7, 95, 90);
        icon.rotation = -7;
        rays(reward, 97, 23);
      }
      const cameraOnly = camera && summary.copy === "解锁" + STAGE_UNLOCKS[1e4];
      const copy = centered(reward, cameraOnly ? "解锁\n" + STAGE_UNLOCKS[1e4] : summary.copy, camera ? 105 : 10, 5, camera ? 222 : 320, cameraOnly ? 28 : summary.copy.length > 38 ? 15 : 20, ink, true, 100);
      copy.name = "reward-copy";
      const recent = this.game.s.works.slice(-3);
      const photoY = 566, photoH = 90;
      recent.forEach((work, i) => {
        const photo = new Laya.Sprite();
        photo.name = "milestone-photo:" + work.id;
        photo.size(91, photoH);
        photo.pivot(45.5, photoH / 2);
        const offset = i - (recent.length - 1) / 2;
        photo.scale(0.94, 0.94);
        photo.pos(195 + offset * 91, photoY + photoH / 2 + Math.abs(offset) * 4);
        photo.rotation = 0;
        card.addChild(photo);
        photo.graphics.drawRect(0, 0, 91, photoH, "#fff5df", "#b78b63", 1.2);
        const inset = box(photo, 5, 5, 81, photoH - 15, "#edd1a7", 0);
        inset.scrollRect = new Laya.Rectangle(0, 0, inset.width, inset.height);
        const room = CATALOG.rooms[work.inputs?.roomTier];
        if (room && Laya.loader.getRes("resources/" + room)) {
          const interior = ["softRoom", "softRoom1", "softRoom2"][work.inputs.roomTier];
          if (interior) coverArt(inset, interior, 0, 0, inset.width, inset.height, 0, 0.45);
          else image(inset, "resources/" + room, 0, 0, inset.width, inset.height, true);
        }
        const texture = CATALOG.atlases[work.topicId];
        if (texture && Laya.loader.getRes(url("filmstrip"))) {
          const danceFrame = (work.shootTaps || 0) % 24;
          const low = work.topicId === "dance" && (danceFrame === 20 || danceFrame === 22);
          const portraitH = inset.height * 1.96;
          const focusY = low ? 0.48 : work.topicId === "cat" ? 0.18 : 0.11;
          this.character(inset, work.shootTaps || 0, work.topicId, (inset.width - portraitH * 256 / 352) / 2, -inset.height * focusY, portraitH);
        } else centered(inset, work.title, 5, 0, inset.width - 10, 11, palette.ink, true, inset.height);
        const tape2 = new Laya.Sprite();
        tape2.graphics.drawPoly(i === 2 ? 69 : 15, -5, [0, 0, 21, 3, 20, 13, 0, 9], ["#efa698d9", "#f7d69ddb", "#9ebcddd9"][i]);
        photo.addChild(tape2);
      });
      const close = () => {
        this.rewardSummary = null;
        this.releaseMasks(shade);
        shade.destroy(true);
        this.modal = false;
        this.renderer.setStill(this.screen === "room");
        summary.accept?.();
      };
      action(card, "dialog-primary", "太棒了", 61, 666, 268, 85, close, true, "action", 30);
      if (!this.platform.reducedMotion) {
        this.renderer.setStill(false);
        const y = sign.y;
        this.feedback.animate(sign, 380, (t) => {
          sign.y = y + Math.sin(t * Math.PI) * 5;
          count.y = 154 + sign.y - y;
        }, () => {
          if (this.screen === "room" && this.modal) this.renderer.setStill(true);
        });
      }
      action(card, "dialog-close", "×", 337, 3, 45, 45, close, true, "pill");
    }
    taskRewardDialog(summary) {
      const board = this.overlay("dialog");
      const card = sheet(board, 15, 139, 360, 615, "reward:task");
      print(card, "prizeBadge", 22, -44, 316, 116).name = "reward-title";
      rays(card, 230, -33);
      const illustration = picture(card, "stamp", 7, 119, 346, 265, true);
      illustration.name = "reward-clipboard-hero";
      const clip = new Laya.Sprite();
      clip.graphics.drawRoundRect(0, 0, 346, 265, 12, 12, 22, 22, "#fff");
      illustration.mask = clip;
      const headline = plate(card, 65, 63, 230, 53);
      sprite(headline, "check", 6, 8, 38, 38, 19);
      const taskName = this.taskLabel(headline, summary.title, 43, 0, 178, 51, 20);
      taskName.name = "reward-task-name";
      taskName.leading = -2;
      print(card, "leafCorner", 6, 346, 65, 57);
      const bud = print(card, "daisy", 296, 349, 58, 50);
      bud.x += bud.width;
      bud.scaleX = -1;
      const receipt = plate(card, 32, 398, 296, 75);
      const amounts = [summary.coins ? "+" + num(summary.coins) + " 钱币" : "", summary.points ? "+" + summary.points + " 成长点" : ""].filter(Boolean).join(" · ");
      chip(receipt, summary.points ? "growth" : "coin", 9, 11, 48, 49);
      fitLabel(receipt, amounts, 58, 0, 226, 75, 26, "#527726").name = "reward-ledger";
      const message = summary.copy.includes("徽章") ? "顶流纪念徽章已收下" : "";
      fitLabel(card, message, 19, 474, 320, 24, 14, palette.green).name = "reward-copy";
      const close = () => {
        this.rewardSummary = null;
        this.closeOverlay(board);
        this.render();
      };
      action(card, "dialog-primary", "收下奖励", 54, 498, 252, 85, close);
      action(card, "dialog-close", "×", 313, -8, 45, 45, close, true, "pill");
    }
    hint(value) {
      this.renderer.wake();
      Laya.timer.clear(this, this.clearToast);
      if (this.toast.destroyed) return;
      this.toast.destroyChildren();
      const card = plate(this.toast, 39, Math.round(this.h * 0.2), 312, 49, "#f4f8d9", "#c4cf8d");
      print(card, "sprig", 9, 10, 31, 29);
      fitLabel(card, value, 43, 0, 256, 49, 16, "#526b2f");
      Laya.timer.once(1750, this, this.clearToast);
    }
    clearToast() {
      if (!this.toast.destroyed) {
        this.toast.destroyChildren();
        this.renderer.wake();
      }
    }
    tick() {
      if (this.suspended || this.destroyed || this.busy) return;
      const v = this.game.s.active;
      if (v && ["shoot", "edit"].includes(v.phase) && ["shoot", "edit"].includes(this.screen)) {
        this.game.tick();
        if (this.phase() !== this.screen) {
          this.platform.sound("capture");
          this.go(this.phase());
        } else if (this.screen === "shoot") this.updateShoot();
        else this.updateEdit();
      }
      if (v && this.screen === "edit" && v.phase === "edit") {
        const elapsed = Math.max(0, Date.now() - this.phaseEnteredAt) % 7e3;
        this.paint(Math.floor(elapsed * ((v.shootTaps || 0) + 1) / 7e3), v.topicId);
      }
      if (Date.now() - this.checkAt >= 1e3) {
        this.checkAt = Date.now();
        if (this.game.syncDaily() && ["room", "tasks"].includes(this.screen)) {
          this.remember();
          this.render();
        }
      }
    }
    destroy() {
      this.feedback.clear();
      this.renderer.destroy();
      this.destroyed = true;
      this.requestId++;
      this.game.save();
      this.platform.destroy();
      Laya.timer.clearAll(this);
      Laya.stage.offAllCaller(this);
      this.releaseMasks(this.root);
      this.root.destroy(true);
      this.background.destroy(true);
    }
  };

  // src/Main.ts
  var { regClass } = Laya;
  var Main = class extends Laya.Script {
    constructor() {
      super(...arguments);
      this.app = null;
    }
    onStart() {
      if (!Laya.LayaEnv.isPlaying) return;
      Platform.configureStage();
      this.app = new CreatorApp();
      this.app.start().catch((error) => {
        console.error("Creator startup failed", error);
        const label = new Laya.Text();
        label.text = "创作间加载失败，请重新进入游戏。";
        label.color = "#594a3d";
        label.fontSize = 18;
        label.wordWrap = true;
        label.pos(24, 240);
        label.width = 340;
        Laya.stage.addChild(label);
      });
    }
    onDestroy() {
      this.app?.destroy();
      this.app = null;
    }
  };
  Main = __decorateClass([
    regClass("e60XQm7tTY2BwFAdxb8D1g")
  ], Main);
})();
