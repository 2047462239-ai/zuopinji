const commercial = [
  { id: "meituan", title: "美团｜整点限量 1 分抢", type: "平台促销", duration: "1:01" },
  { id: "meituan-2", title: "美团｜拼好饭 618 活动", type: "平台促销", duration: "1:08" },
  { id: "funny-elves", title: "方里｜美妆产品短片", type: "美妆种草", duration: "0:32" },
  { id: "sandu", title: "三渡文旅｜漂流体验", type: "文旅体验", duration: "0:54" },
];

const products = [
  { id: "hungry-shark", title: "饥饿鲨｜玩法展示", type: "游戏实录", duration: "0:36", description: "通过游戏实录展示水下探索、捕食和得分过程。" },
  { id: "fashion-store", title: "时尚百货城｜经营玩法", type: "游戏实录", duration: "0:34", description: "围绕商品选购、定价与顾客议价展示店铺经营玩法。" },
  { id: "huisen", title: "回森｜歌唱评分展示", type: "应用功能演示", duration: "0:36", description: "用趣味画面串联演唱片段和评分结果。" },
];

const aiCase = {
  id: "meitu-studio",
  title: "美图设计室｜AI 设计功能演示",
  type: "AI 工具应用",
  duration: "0:31",
  description: "通过录屏展示输入需求、获取建议与生成商品视觉方案的过程。",
};

const channel = [
  { id: "management-layers", title: "大厂裁员为何先动管理层？", type: "职场议题解说", duration: "1:45", description: "围绕企业压缩管理层级，用办公画面和字幕解释中层岗位如何变化。" },
  { id: "tesla-anniversary", title: "在特斯拉干满十年，员工会收到什么？", type: "商业热点解说", duration: "1:15", description: "从十周年纪念礼物切入，聊员工福利与留任。" },
  { id: "giving-and-wages", title: "做公益还是先给员工涨工资？", type: "商业热点解说", duration: "1:43", description: "用访谈和现场素材串联企业做公益与员工福利的讨论。" },
  { id: "screen-personality-edit", title: "从访谈到红毯｜人物卡点混剪", type: "人物卡点混剪", duration: "0:25", description: "把访谈、领奖和红毯片段剪在一起，用节奏切换串联不同场景。" },
  { id: "channel-11", title: "时代少年团的正缘", type: "人物混剪", duration: "0:46", likes: 54.1 },
  { id: "channel-4", title: "那些美好的女性凝视", type: "娱乐话题", duration: "0:30", likes: 28.4 },
  { id: "channel-5", title: "花少 5 为什么是旅行天花板", type: "综艺解说", duration: "0:44", likes: 20.1 },
  { id: "channel-3", title: "演唱会大屏修复混剪", type: "舞台混剪", duration: "0:36", likes: 3.9 },
  { id: "channel-6", title: "辛云来闯入「傻狗」赛道", type: "综艺解说", duration: "0:38", likes: 16.5 },
  { id: "channel-7", title: "拒绝对女明星镜头霸凌", type: "娱乐话题", duration: "0:34", likes: 15.4 },
  { id: "channel-8", title: "爱是有回应的山谷", type: "人物混剪", duration: "0:53", likes: 11.9 },
  { id: "channel-1", title: "张真源与镜头外的打招呼", type: "娱乐话题", duration: "0:25", likes: 9.5 },
  { id: "channel-9", title: "如果那天没有点开", type: "人物混剪", duration: "0:22", likes: 7.7 },
  { id: "channel-10", title: "中华蟾蜍｜大山里的小动物", type: "动物科普", duration: "0:35", likes: 7.0 },
  { id: "channel-2", title: "严浩翔的综艺名场面", type: "人物混剪", duration: "0:41", likes: 2.4 },
];

const works = new Map([...commercial, ...products, aiCase, ...channel].map((work) => [work.id, work]));
const template = document.querySelector("#work-template");
const commercialGrid = document.querySelector("#commercial-grid");
const productGrid = document.querySelector("#product-grid");
const aiCaseContainer = document.querySelector("#ai-case");
const channelGrid = document.querySelector("#channel-grid");
const sort = document.querySelector("#channel-sort");
const heroSwitch = document.querySelector(".hero-switch");

const viewer = document.querySelector("#viewer");
const viewerTitle = document.querySelector("#viewer-title");
const viewerCategory = document.querySelector("#viewer-category");
const viewerBody = document.querySelector(".viewer-body");
const player = document.querySelector("#player");
const videoPanel = document.querySelector("#video-panel");
const dataPanel = document.querySelector("#data-panel");
const videoTab = document.querySelector("#video-tab");
const dataTab = document.querySelector("#data-tab");
const dataImage = document.querySelector("#data-image");
const dataLink = document.querySelector("#data-link");
const videoLink = document.querySelector("#video-link");
let selectedWork;
let opener;

function makeCard(work) {
  const card = template.content.cloneNode(true);
  const poster = card.querySelector(".work-poster");
  poster.dataset.work = work.id;
  poster.setAttribute("aria-label", `播放 ${work.title}`);
  poster.querySelector("img").src = `./assets/cover/${work.id}.webp`;
  poster.querySelector(".duration").textContent = work.duration;
  card.querySelector(".card-type").textContent = work.type;
  card.querySelector("h3").textContent = work.title;

  if (work.description) {
    const description = card.querySelector(".card-description");
    description.textContent = work.description;
    description.hidden = false;
  }

  if (work.likes !== undefined) {
    card.querySelector(".card-details").hidden = false;
    card.querySelector(".likes").textContent = `${work.likes.toFixed(1)} 万点赞`;
    const button = card.querySelector(".data-button");
    button.dataset.work = work.id;
    button.dataset.mode = "data";
    button.setAttribute("aria-label", `查看 ${work.title} 的数据截图`);
  }
  return card;
}

function renderChannel() {
  const ordered = sort.value === "likes"
    ? [...channel].sort((first, second) => (second.likes ?? -1) - (first.likes ?? -1))
    : channel;
  channelGrid.replaceChildren(...ordered.map(makeCard));
}

function showMode(mode) {
  const showData = mode === "data";
  videoPanel.hidden = showData;
  dataPanel.hidden = !showData;
  videoTab.setAttribute("aria-pressed", String(!showData));
  dataTab.setAttribute("aria-pressed", String(showData));
  viewerBody.scrollTop = 0;

  if (showData) {
    player.pause();
    if (!dataImage.hasAttribute("src")) dataImage.src = dataLink.href;
    return;
  }

  if (!player.hasAttribute("src")) {
    player.src = videoLink.href;
    player.poster = `./assets/cover/${selectedWork.id}.webp`;
  }
  player.play().catch(() => {
    // The native play control remains available if autoplay is blocked.
  });
}

function openWork(work, mode, button) {
  selectedWork = work;
  opener = button;
  viewerTitle.textContent = work.title;
  viewerCategory.textContent = work.type;
  videoLink.href = `./assets/video/${work.id}.mp4`;
  const hasData = work.likes !== undefined;
  dataTab.hidden = !hasData;
  dataLink.href = hasData ? `./assets/data/${work.id}.jpg` : "#";
  dataImage.alt = `${work.title}的数据截图，账号信息已打码`;
  viewer.showModal();
  showMode(mode);
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-work]");
  if (button) {
    openWork(works.get(button.dataset.work), button.dataset.mode || "video", button);
  }
});

viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});

viewer.addEventListener("close", () => {
  player.pause();
  player.removeAttribute("src");
  player.removeAttribute("poster");
  player.load();
  dataImage.removeAttribute("src");
  opener?.focus({ preventScroll: true });
});

videoTab.addEventListener("click", () => showMode("video"));
dataTab.addEventListener("click", () => showMode("data"));
heroSwitch.addEventListener("click", (event) => {
  const selectedButton = event.target.closest("button[aria-controls]");
  if (!selectedButton) return;

  for (const button of heroSwitch.querySelectorAll("button[aria-controls]")) {
    const isSelected = button === selectedButton;
    button.setAttribute("aria-pressed", String(isSelected));
    document.getElementById(button.getAttribute("aria-controls")).hidden = !isSelected;
  }
});
sort.addEventListener("change", renderChannel);
commercialGrid.append(...commercial.map(makeCard));
productGrid.append(...products.map(makeCard));
aiCaseContainer.append(makeCard(aiCase));
renderChannel();
