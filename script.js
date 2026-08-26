const panels = [
  { id: "P01", asset: "panel-01-bedroom-balance.png", kind: "establishing", gutter: "ordinary", narration: ["잔액은 12,430원이었다."], labels: ["통신비 자동 결제 16,280원 · 오늘 23:59"] },
  { id: "P02", asset: "panel-02-mother-cup.png", kind: "interaction", gutter: "ordinary", bubbles: [
    { speaker: "mother", text: "서준아.\n아직 안 자지?", left: "8%", top: "13%", width: "38%", tail: "tail-left" },
    { speaker: "yoon", text: "응.", left: "59%", top: "30%", width: "20%", tail: "tail-right" },
    { speaker: "mother", text: "거실 불 끌게.\n뭐 필요한 거 있으면 말해.", left: "8%", top: "53%", width: "42%", tail: "tail-left" },
    { speaker: "yoon", text: "됐어.", left: "61%", top: "67%", width: "22%", tail: "tail-right" }
  ] },
  { id: "P03", asset: "panel-03-app-appears.png", kind: "reveal", gutter: "reveal", bubbles: [
    { speaker: "yoon", text: "뭐야.", left: "49%", top: "45%", width: "28%", tail: "tail-right" }
  ] },
  { id: "P04", asset: "panel-04-delete-fails.png", kind: "reaction", gutter: "ordinary", narration: ["앱 목록에는 없었다.", "그런데 홈 화면에는 있었다."] },
  { id: "P05", asset: "panel-05-first-task.png", kind: "system", gutter: "ordinary", system: { title: "오늘의 과제", main: "현관문 밖으로 나가세요.", sub: "제한 시간: 오늘 23:59까지", left: "12%", top: "26%", width: "76%" } },
  { id: "P06", asset: "panel-06-reaction.png", kind: "interaction", gutter: "ordinary", labels: ["23:21"], bubbles: [
    { speaker: "yoon", text: "이걸 누가 해.\n현관문 밖이 어디까지인데?\n문만 열면 되는 거야? 아니면 발만 내밀면 되는 거야?", left: "8%", top: "20%", width: "70%", tail: "tail-left" }
  ] },
  { id: "P07", asset: "panel-07-lie-back-down.png", kind: "pause", gutter: "pause", narration: ["서준은 휴대폰을 내려놓고 침대에 누웠다."], bubbles: [
    { speaker: "inner", text: "현관문 밖으로 나가는 게\n그렇게 어려운 일인가.", left: "14%", top: "16%", width: "58%", tail: "tail-up" }
  ] },
  { id: "P08", asset: "panel-08-search-avoidance.png", kind: "reaction", gutter: "ordinary", bubbles: [
    { speaker: "inner", text: "공장 초기화는 안 된다.\n이력서 파일이 있었다.", left: "10%", top: "13%", width: "59%", tail: "tail-up" }
  ], sfx: [{ text: "데구르르", left: "57%", top: "69%", className: "small warm", rotate: "7deg" }] },
  { id: "P09", asset: "panel-09-door-crack-shortcut.png", kind: "action", gutter: "ordinary", bubbles: [
    { speaker: "yoon", text: "나갔잖아.", left: "49%", top: "17%", width: "35%", tail: "tail-right" }
  ], sfx: [{ text: "철컥", left: "10%", top: "47%", className: "cool", rotate: "-12deg" }] },
  { id: "P10", asset: "panel-10-progress-zero.png", kind: "reaction", gutter: "pause", system: { title: "진행률", main: "0%", sub: "조건을 충족하지 못했습니다.", left: "15%", top: "28%", width: "70%" }, bubbles: [
    { speaker: "yoon", text: "이건 나지.\n내 팔도 나라고.", left: "45%", top: "64%", width: "42%", tail: "tail-right" }
  ] },
  { id: "P11", asset: "panel-11-trash-excuse.png", kind: "choice", gutter: "ordinary", labels: ["23:48"], bubbles: [
    { speaker: "yoon", text: "쓰레기 버리러 가는 거야.", left: "9%", top: "15%", width: "54%", tail: "tail-left" }
  ] },
  { id: "P12", asset: "panel-12-wall-hesitation.png", kind: "pause", gutter: "pause", system: { title: "주의", main: "실패 시 내일의 과제 조건이 변동됩니다.", sub: "", left: "12%", top: "16%", width: "76%" }, bubbles: [
    { speaker: "inner", text: "내일의 과제.", left: "42%", top: "67%", width: "37%", tail: "tail-up" }
  ] },
  { id: "P13", asset: "panel-13-hand-on-handle.png", kind: "action", gutter: "action", labels: ["23:56"] },
  { id: "P14", asset: "panel-14-crossing-threshold.png", kind: "action", gutter: "ordinary", sfx: [{ text: "찰칵", left: "15%", top: "31%", className: "warm", rotate: "-8deg" }] },
  { id: "P15", asset: "panel-15-empty-hallway.png", kind: "recovery", gutter: "reveal", narration: ["밖은 특별하지 않았다.", "그래서 더 이상했다."], bubbles: [
    { speaker: "inner", text: "이렇게 평범한 곳에 나오는 일을,\n나는 3년 동안 하지 못했다.", left: "13%", top: "66%", width: "67%", tail: "tail-up" }
  ] },
  { id: "P16", asset: "panel-16-task-complete.png", kind: "payoff", gutter: "ordinary", system: { title: "과제 완료", main: "보상: 행동력 1회 회복", sub: "새로운 선택지가 열립니다.", left: "10%", top: "20%", width: "80%" }, bubbles: [
    { speaker: "yoon", text: "……이게 뭔데.", left: "44%", top: "68%", width: "40%", tail: "tail-right" }
  ] },
  { id: "P17", asset: "panel-17-next-task.png", kind: "cliffhanger", gutter: "end-hook", system: { title: "내일의 과제", main: "모르는 사람에게 도움을 요청하세요.", sub: "완료 조건과 보상은 내일 공개됩니다.", left: "10%", top: "19%", width: "80%" }, narration: ["문밖에 선 채로, 그는 처음으로", "‘내일’이라는 말을 피하지 못했다."] }
];

const panelDimensions = {
  P01: [887, 1774], P02: [887, 1774], P03: [887, 1774], P04: [887, 1774],
  P05: [941, 1672], P06: [887, 1774], P07: [887, 1774], P08: [887, 1774],
  P09: [887, 1774], P10: [864, 1821], P11: [864, 1821], P12: [887, 1774],
  P13: [887, 1774], P14: [864, 1821], P15: [864, 1821], P16: [864, 1821],
  P17: [852, 1846]
};

const reader = document.querySelector("#reader");
const counter = document.querySelector("#panel-counter");
const progressBar = document.querySelector("#progress-bar");
const navButtons = document.querySelectorAll("[data-nav]");

function esc(value) {
  return String(value).replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));
}

function renderBubble(bubble) {
  const speaker = bubble.speaker === "mother" ? "mother" : bubble.speaker === "inner" ? "inner" : "yoon";
  return `<div class="bubble ${speaker}" style="--left:${bubble.left};--top:${bubble.top};--width:${bubble.width}">${esc(bubble.text)}<span class="bubble-tail ${bubble.tail || "tail-down"}"></span></div>`;
}

function renderSystem(card) {
  return `<div class="system-card" style="--left:${card.left};--top:${card.top};--width:${card.width}"><div class="system-title">${esc(card.title)}</div><div class="system-main">${esc(card.main)}</div>${card.sub ? `<div class="system-sub">${esc(card.sub)}</div>` : ""}</div>`;
}

function renderPanel(panel, index) {
  const [width, height] = panelDimensions[panel.id];
  const label = panel.labels?.map((item) => `<span class="cut-label">${esc(item)}</span>`).join("") || "";
  const bubbles = panel.bubbles?.map(renderBubble).join("") || "";
  const system = panel.system ? renderSystem(panel.system) : "";
  const sfx = panel.sfx?.map((item) => `<span class="sfx ${item.className || ""}" style="--left:${item.left};--top:${item.top};--rotate:${item.rotate || "-8deg"}">${esc(item.text)}</span>`).join("") || "";
  const narration = panel.narration?.map((line) => `<p class="narration-line">${esc(line)}</p>`).join("") || "";
  return `<article class="panel gutter-${panel.gutter}" id="${panel.id.toLowerCase()}" data-index="${index}" aria-label="${panel.id} ${index + 1}번째 컷"><div class="panel-image-wrap"><img class="panel-image" src="assets/panels/${esc(panel.asset)}" alt="1화 ${index + 1}번째 컷" width="${width}" height="${height}" loading="eager"><div class="panel-overlay">${label}${system}${bubbles}${sfx}</div></div><div class="narration-gutter">${narration}</div></article>`;
}

reader.innerHTML = panels.map(renderPanel).join("");
const panelNodes = [...document.querySelectorAll(".panel")];

function setActive(index) {
  const safeIndex = Math.max(0, Math.min(panels.length - 1, index));
  counter.textContent = `${safeIndex + 1} / ${panels.length}`;
  progressBar.style.width = `${((safeIndex + 1) / panels.length) * 100}%`;
  navButtons.forEach((button) => {
    button.disabled = button.dataset.nav === "prev" ? safeIndex === 0 : safeIndex === panels.length - 1;
  });
}

function activeIndex() {
  const marker = window.scrollY + 100;
  let current = 0;
  panelNodes.forEach((panel, index) => { if (panel.offsetTop <= marker) current = index; });
  return current;
}

navButtons.forEach((button) => button.addEventListener("click", () => {
  const current = activeIndex();
  const next = button.dataset.nav === "next" ? current + 1 : current - 1;
  panelNodes[Math.max(0, Math.min(panelNodes.length - 1, next))]?.scrollIntoView({ behavior: "smooth", block: "start" });
}));

const observer = new IntersectionObserver((entries) => {
  const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (visible) setActive(Number(visible.target.dataset.index));
}, { rootMargin: "-15% 0px -65% 0px", threshold: [0, .25, .6, 1] });
panelNodes.forEach((panel) => observer.observe(panel));
window.addEventListener("scroll", () => setActive(activeIndex()), { passive: true });
setActive(0);
