const recipeDetails = {
  "quinoa-salad": {
    title: "鸡胸肉藜麦沙拉",
    tag: "高蛋白 / 低脂",
    meta: "420 Cal · 25 分钟",
    image: "image/quinoa-salad.jpg",
    steps: ["鸡胸肉用少量盐和黑胡椒腌制 10 分钟。", "藜麦清洗后煮熟，沥干水分备用。", "鸡胸肉煎熟后切片，搭配生菜、番茄和玉米。", "加入少量橄榄油、柠檬汁和黑胡椒拌匀。"],
    nutrition: "蛋白质含量较高，脂肪相对较低，藜麦能补充优质碳水和膳食纤维。",
    target: "适合减脂期、运动后补充蛋白质或想吃清爽午餐的人群。"
  },
  "avocado-toast": {
    title: "牛油果鸡蛋吐司",
    tag: "营养早餐",
    meta: "350 Cal · 15 分钟",
    image: "image/avocado-toast.jpg",
    steps: ["全麦吐司烤至微脆。", "牛油果压成泥，加入少量黑胡椒和柠檬汁。", "鸡蛋煮熟或煎成溏心蛋。", "将牛油果泥和鸡蛋铺在吐司上即可。"],
    nutrition: "含有优质脂肪、蛋白质和复合碳水，饱腹感较强。",
    target: "适合早餐、轻食早午餐，以及需要稳定能量的人群。"
  },
  "beef-rice": {
    title: "番茄牛肉糙米饭",
    tag: "均衡午餐",
    meta: "520 Cal · 30 分钟",
    image: "image/beef-rice.jpg",
    steps: ["牛肉切片，用少量生抽和黑胡椒腌制。", "番茄切块炒出汁水。", "加入牛肉翻炒至熟。", "搭配提前煮好的糙米饭和青菜装盘。"],
    nutrition: "牛肉提供铁和蛋白质，糙米提供更稳定的碳水来源。",
    target: "适合午餐、训练日正餐或需要更强饱腹感的人群。"
  },
  "shrimp-broccoli": {
    title: "虾仁西兰花便当",
    tag: "低卡便当",
    meta: "390 Cal · 20 分钟",
    image: "image/shrimp-broccoli.jpg",
    steps: ["虾仁去虾线，用黑胡椒简单调味。", "西兰花焯水 1 分钟保持翠绿。", "锅中少油炒熟虾仁，再加入西兰花翻炒。", "搭配少量主食装入便当盒。"],
    nutrition: "热量较低，蛋白质充足，西兰花提供维生素和膳食纤维。",
    target: "适合减脂便当、工作日快手午餐和晚餐轻食。"
  },
  "yogurt-oat": {
    title: "酸奶莓果燕麦碗",
    tag: "清爽早餐",
    meta: "310 Cal · 10 分钟",
    image: "image/yogurt-oat.jpg",
    steps: ["碗中加入无糖酸奶。", "铺上即食燕麦或隔夜燕麦。", "加入蓝莓、草莓等莓果。", "撒少量坚果或奇亚籽增加口感。"],
    nutrition: "酸奶提供蛋白质和钙，燕麦提供膳食纤维，莓果增加抗氧化营养。",
    target: "适合早餐、加餐或想吃清爽甜口但控制热量的人群。"
  },
  "salmon-vegetables": {
    title: "香煎三文鱼蔬菜盘",
    tag: "优质脂肪",
    meta: "480 Cal · 28 分钟",
    image: "image/salmon-vegetables.jpg",
    steps: ["三文鱼用盐、黑胡椒和柠檬汁腌制。", "平底锅少油煎至两面金黄。", "彩椒、芦笋或小番茄简单煎烤。", "装盘后挤少量柠檬汁提升清爽感。"],
    nutrition: "富含优质蛋白和 Omega-3 脂肪酸，有助于提升餐食营养密度。",
    target: "适合增肌、均衡饮食和想提高优质脂肪摄入的人群。"
  },
  "chicken-wrap": {
    title: "彩椒鸡肉卷",
    tag: "轻食晚餐",
    meta: "360 Cal · 18 分钟",
    image: "image/chicken-wrap.jpg",
    steps: ["鸡肉切条煎熟备用。", "彩椒、生菜洗净切条。", "全麦卷饼加热后铺上蔬菜和鸡肉。", "加入少量酸奶酱或低脂酱料后卷起。"],
    nutrition: "蛋白质和蔬菜比例均衡，整体热量适中，制作速度快。",
    target: "适合快手便当、轻晚餐和需要外带的人群。"
  },
  "pumpkin-bowl": {
    title: "南瓜鹰嘴豆能量碗",
    tag: "膳食纤维",
    meta: "445 Cal · 24 分钟",
    image: "image/pumpkin-bowl.jpg",
    steps: ["南瓜切块蒸熟或烤熟。", "鹰嘴豆煮熟后加入少量香料拌匀。", "搭配生菜、黄瓜和小番茄。", "淋上酸奶酱或芝麻酱调味。"],
    nutrition: "富含膳食纤维和植物蛋白，碳水来源温和，饱腹感好。",
    target: "适合素食轻餐、低脂饮食和想增加纤维摄入的人群。"
  }
};

function openRecipeModal(recipe) {
  const modal = document.querySelector("#recipeModal");
  if (!modal || !recipe) return;
  const steps = document.querySelector("#modalSteps");
  document.querySelector("#modalTitle").textContent = recipe.title;
  document.querySelector("#modalTag").textContent = recipe.tag;
  document.querySelector("#modalMeta").textContent = recipe.meta;
  document.querySelector("#modalNutrition").textContent = recipe.nutrition;
  document.querySelector("#modalTarget").textContent = recipe.target;
  const image = document.querySelector(".modal-image");
  image.src = recipe.image;
  image.alt = recipe.title;
  steps.innerHTML = recipe.steps.map((step) => `<li>${step}</li>`).join("");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeRecipeModal() {
  const modal = document.querySelector("#recipeModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

let currentFilter = "全部";
let recipesExpanded = false;

function filterRecipes(filter) {
  currentFilter = filter;
  const cards = document.querySelectorAll(".recipe-card[data-categories]");
  const emptyState = document.querySelector(".empty-state");
  const moreButton = document.querySelector(".more-recipes-btn");
  let visibleCount = 0;
  cards.forEach((card) => {
    const categories = card.dataset.categories.split(",");
    const matchesFilter = filter === "全部" || categories.includes(filter);
    const matchesDefaultLimit = recipesExpanded || filter !== "全部" || card.dataset.featured === "true";
    const shouldShow = matchesFilter && matchesDefaultLimit;
    card.hidden = !shouldShow;
    if (shouldShow) visibleCount += 1;
  });
  if (emptyState) emptyState.hidden = visibleCount !== 0;
  if (moreButton) {
    moreButton.hidden = filter !== "全部";
    moreButton.textContent = recipesExpanded ? "收起食谱" : "查看更多食谱";
    moreButton.dataset.expanded = String(recipesExpanded);
  }
}

function initRecipeInteractions() {
  const cards = document.querySelectorAll(".recipe-card[data-recipe]");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const moreButton = document.querySelector(".more-recipes-btn");
  cards.forEach((card) => {
    const handleOpen = () => openRecipeModal(recipeDetails[card.dataset.recipe]);
    card.addEventListener("click", handleOpen);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleOpen();
      }
    });
  });
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      if (button.dataset.filter !== "全部") recipesExpanded = true;
      filterRecipes(button.dataset.filter);
    });
  });
  if (moreButton) {
    moreButton.addEventListener("click", () => {
      recipesExpanded = !recipesExpanded;
      filterRecipes(currentFilter);
    });
  }
  filterRecipes(currentFilter);
  document.querySelectorAll("[data-close-modal]").forEach((item) => item.addEventListener("click", closeRecipeModal));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeRecipeModal();
  });
}

document.addEventListener("DOMContentLoaded", initRecipeInteractions);
