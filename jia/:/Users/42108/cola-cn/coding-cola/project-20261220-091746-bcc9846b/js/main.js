const stage = document.getElementById("stage");
const paper = document.getElementById("paper");
const svg = document.getElementById("plan");
const roomsLayer = document.getElementById("rooms");
const hint = document.getElementById("hint");
const label = document.getElementById("label");
const card = document.getElementById("card");
const cardFigure = document.getElementById("cardFigure");
const cardSub = document.getElementById("cardSub");
const cardName = document.getElementById("cardName");
const cardNote = document.getElementById("cardNote");
const cardLink = document.getElementById("cardLink");
const backBtn = document.getElementById("back");
const SVG_NS = "http://www.w3.org/2000/svg";

const W = window.PLAN.view.w;
const H = window.PLAN.view.h;

let activeRoom = null;
let zoomed = false;

/* ---------- 图纸 ---------- */

function setupPlan() {
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  if (window.PLAN.image) {
    const img = document.createElementNS(SVG_NS, "image");
    img.setAttribute("href", window.PLAN.image);
    img.setAttribute("x", 0);
    img.setAttribute("y", 0);
    img.setAttribute("width", W);
    img.setAttribute("height", H);
    img.setAttribute("class", "plan-image");
    roomsLayer.parentNode.insertBefore(img, roomsLayer);
  }
}

// 让图纸按屏幕大小等比铺满，宽高都从数据来，不写死比例
function layout() {
  const availW = stage.clientWidth * (stage.clientWidth <= 860 ? 0.94 : 0.78);
  const availH = stage.clientHeight * 0.86;
  const k = Math.min(availW / W, availH / H);
  paper.style.width = Math.round(W * k) + "px";
  paper.style.height = Math.round(H * k) + "px";
}

function buildRooms() {
  window.PLAN.rooms.forEach((room) => {
    const { x, y, w, h } = room.hot;
    const g = document.createElementNS(SVG_NS, "g");
    g.setAttribute("class", "room");
    g.dataset.id = room.id;

    const fill = document.createElementNS(SVG_NS, "rect");
    fill.setAttribute("class", "room__fill");
    fill.setAttribute("x", x);
    fill.setAttribute("y", y);
    fill.setAttribute("width", w);
    fill.setAttribute("height", h);
    g.appendChild(fill);

    const cx = x + w / 2;
    const cy = y + h / 2;
    const name = document.createElementNS(SVG_NS, "text");
    name.setAttribute("class", "room__name");
    name.setAttribute("x", cx);
    name.setAttribute("y", cy - 6);
    name.textContent = room.name;
    g.appendChild(name);

    const sub = document.createElementNS(SVG_NS, "text");
    sub.setAttribute("class", "room__sub");
    sub.setAttribute("x", cx);
    sub.setAttribute("y", cy + 20);
    sub.textContent = room.sub || "";
    g.appendChild(sub);

    g.addEventListener("mouseenter", () => onHover(room, true));
    g.addEventListener("mouseleave", () => onHover(room, false));
    g.addEventListener("click", () => onRoomClick(room));

    roomsLayer.appendChild(g);
  });
}

/* ---------- 悬停 ---------- */

function onHover(room, entering) {
  if (zoomed) return;
  if (entering) {
    label.hidden = false;
    label.textContent = `${room.name} · 点开看看`;
    if (!hint.classList.contains("is-gone")) hint.classList.add("is-gone");
  } else {
    label.hidden = true;
  }
}

document.addEventListener("mousemove", (e) => {
  if (!label.hidden) {
    label.style.left = e.clientX + "px";
    label.style.top = e.clientY + "px";
  }
});

/* ---------- 缩放 ---------- */

function focusRoom(room, animated = true) {
  const s = paper.clientWidth / W;
  const c = {
    x: (room.hot.x + room.hot.w / 2) * s,
    y: (room.hot.y + room.hot.h / 2) * s,
    w: room.hot.w * s,
    h: room.hot.h * s,
  };

  const sw = stage.clientWidth;
  const sh = stage.clientHeight;
  const narrow = sw <= 860;

  // 桌面端右侧有卡片，把房间推到左边那片的正中
  const cardW = narrow ? 0 : Math.min(sw * 0.34, 420);
  const freeW = sw - cardW - (narrow ? 0 : 56);

  const k = Math.min(
    (freeW * (narrow ? 0.9 : 0.62)) / c.w,
    (sh * (narrow ? 0.38 : 0.6)) / c.h,
    3.4,
  );

  const pw = paper.clientWidth;
  const ph = paper.clientHeight;
  const paperCenter = { x: paper.offsetLeft + pw / 2, y: paper.offsetTop + ph / 2 };
  const target = {
    x: narrow ? sw / 2 : freeW / 2,
    y: narrow ? sh * 0.24 : sh / 2,
  };

  const tx = target.x - paperCenter.x - k * (c.x - pw / 2);
  const ty = target.y - paperCenter.y - k * (c.y - ph / 2);

  if (!animated) paper.style.transition = "none";
  paper.style.transform = `translate(${tx}px, ${ty}px) scale(${k})`;
  if (!animated) {
    void paper.offsetWidth;
    paper.style.transition = "";
  }
}

function resetFocus(animated = true) {
  if (!animated) paper.style.transition = "none";
  paper.style.transform = "";
  if (!animated) {
    void paper.offsetWidth;
    paper.style.transition = "";
  }
}

/* ---------- 房间卡片 ---------- */

function openCard(room) {
  cardSub.textContent = room.sub || "";
  cardName.textContent = room.name;
  cardNote.textContent = room.note || "";

  cardFigure.innerHTML = "";
  if (room.photo) {
    const img = document.createElement("img");
    img.src = room.photo;
    img.alt = room.name + "效果图";
    cardFigure.appendChild(img);
  } else {
    const empty = document.createElement("div");
    empty.className = "room-card__empty";
    empty.textContent = `${room.name}的效果图\n还没放进来`;
    empty.style.whiteSpace = "pre-line";
    cardFigure.appendChild(empty);
  }

  if (room.link) {
    cardLink.hidden = false;
    cardLink.href = room.link;
    cardLink.textContent = room.linkLabel || "看效果图";
  } else {
    cardLink.hidden = true;
  }

  card.hidden = false;
  requestAnimationFrame(() => card.classList.add("is-open"));
  backBtn.hidden = false;
  requestAnimationFrame(() => backBtn.classList.add("is-open"));
}

function closeCard() {
  card.classList.remove("is-open");
  backBtn.classList.remove("is-open");
  window.setTimeout(() => {
    if (!card.classList.contains("is-open")) card.hidden = true;
    if (!backBtn.classList.contains("is-open")) backBtn.hidden = true;
  }, 500);
}

/* ---------- 交互 ---------- */

function onRoomClick(room) {
  if (zoomed && activeRoom === room) {
    zoomOut();
    return;
  }
  if (zoomed) closeCard();
  activeRoom = room;
  zoomed = true;
  label.hidden = true;
  paper.classList.add("is-zoomed");
  roomsLayer.querySelectorAll(".room").forEach((g) => {
    g.classList.toggle("is-active", g.dataset.id === room.id);
  });
  focusRoom(room);
  window.setTimeout(() => {
    if (activeRoom === room) openCard(room);
  }, 620);
}

function zoomOut() {
  zoomed = false;
  activeRoom = null;
  paper.classList.remove("is-zoomed");
  roomsLayer
    .querySelectorAll(".room")
    .forEach((g) => g.classList.remove("is-active"));
  resetFocus();
  closeCard();
}

backBtn.addEventListener("click", zoomOut);

// 新窗口被拦的时候就当前页直接跳过去
cardLink.addEventListener("click", (e) => {
  const url = cardLink.getAttribute("href");
  if (!url || url === "#") return;
  e.preventDefault();
  const win = window.open(url, "_blank");
  if (win) {
    try {
      win.opener = null;
    } catch (_) {}
  } else {
    window.location.href = url;
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && zoomed) zoomOut();
});

let resizeTimer = null;
window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    layout();
    if (zoomed && activeRoom) focusRoom(activeRoom, false);
  }, 120);
});

/* ---------- 启动 ---------- */

setupPlan();
layout();
buildRooms();
