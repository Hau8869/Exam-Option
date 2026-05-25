const exams = [
  {
    name: "Google Ads Search Certification",
    category: "营销",
    date: "2026-05-26",
    displayDate: "开放预约",
    rolling: true,
    online: true,
    free: true,
    feeUsd: 0,
    format: "线上",
    prep: "1-2 周",
    deadline: "随时开始",
    source: "https://skillshop.withgoogle.com/googleads/",
    description: "适合想快速补一个广告投放能力证明的人，考试与学习资源都在 Google Skillshop。"
  },
  {
    name: "HubSpot Inbound Marketing Certification",
    category: "营销",
    date: "2026-05-26",
    displayDate: "开放预约",
    rolling: true,
    online: true,
    free: true,
    feeUsd: 0,
    format: "线上",
    prep: "1-2 周",
    deadline: "随时开始",
    source: "https://academy.hubspot.com/certification-overview",
    description: "偏市场、内容和增长方向，适合用零成本拿一个可展示的基础证书。"
  },
  {
    name: "Google Analytics Certification",
    category: "数据/营销",
    date: "2026-05-26",
    displayDate: "开放预约",
    rolling: true,
    online: true,
    free: true,
    feeUsd: 0,
    format: "线上",
    prep: "1-3 周",
    deadline: "随时开始",
    source: "https://support.google.com/analytics/answer/15068052",
    description: "适合想证明 GA4 分析基础的人，常和广告、产品、运营岗位相关。"
  },
  {
    name: "AWS Certified Cloud Practitioner",
    category: "IT/云计算",
    date: "2026-05-26",
    displayDate: "开放预约",
    rolling: true,
    online: true,
    free: false,
    feeUsd: 100,
    format: "线上或考点",
    prep: "2-4 周",
    deadline: "按预约时段",
    source: "https://aws.amazon.com/certification/certification-prep/testing/",
    description: "云计算入门证书，适合非工程背景也想了解 AWS 基础的人。"
  },
  {
    name: "Microsoft Azure Fundamentals AZ-900",
    category: "IT/云计算",
    date: "2026-05-26",
    displayDate: "开放预约",
    rolling: true,
    online: true,
    free: false,
    feeUsd: 99,
    format: "线上或考点",
    prep: "2-4 周",
    deadline: "最多提前 90 天预约",
    source: "https://learn.microsoft.com/en-us/credentials/certifications/register-schedule-exam",
    description: "Azure 和云基础概念考试，适合作为云方向的第一张付费证书。"
  },
  {
    name: "CompTIA Security+",
    category: "IT/网络安全",
    date: "2026-05-26",
    displayDate: "开放预约",
    rolling: true,
    online: true,
    free: false,
    feeUsd: 404,
    format: "线上或考点",
    prep: "6-10 周",
    deadline: "按预约时段",
    source: "https://www.comptia.org/en-us/resources/test-policies/online-proctored-exam-guidelines/",
    description: "网络安全入门到进阶常见证书，报名费较高，适合确定走安全方向后再投入。"
  },
  {
    name: "Google Cloud Associate Cloud Engineer",
    category: "IT/云计算",
    date: "2026-05-26",
    displayDate: "开放预约",
    rolling: true,
    online: true,
    free: false,
    feeUsd: 125,
    format: "线上或考点",
    prep: "4-8 周",
    deadline: "按预约时段",
    source: "https://support.google.com/cloud-certification/answer/9907748",
    description: "偏 GCP 实操与部署，适合已有一点云平台经验的人。"
  },
  {
    name: "TOEFL iBT Home Edition",
    category: "语言",
    date: "2026-05-26",
    displayDate: "开放预约",
    rolling: true,
    online: true,
    free: false,
    feeUsd: 195,
    format: "线上或考点",
    prep: "4-8 周",
    deadline: "按 ETS 可用日期",
    source: "https://www.ets.org/toefl/test-takers/ibt/schedule.html",
    description: "留学英语考试，Home Edition 可远程考试，具体费用和可用时间按地区变化。"
  },
  {
    name: "IELTS on Computer",
    category: "语言",
    date: "2026-05-27",
    displayDate: "多日期",
    rolling: true,
    online: false,
    free: false,
    feeUsd: 245,
    format: "官方考点机考",
    prep: "4-8 周",
    deadline: "按本地考点",
    source: "https://www.cambridgeenglish.org/exams-and-tests/ielts/test-dates",
    description: "雅思机考通常每周多日可选，适合需要较快出分和灵活安排的人。"
  },
  {
    name: "PMP Project Management Professional",
    category: "商业/项目管理",
    date: "2026-06-01",
    displayDate: "开放预约",
    rolling: true,
    online: true,
    free: false,
    feeUsd: 575,
    format: "线上或考点",
    prep: "6-12 周",
    deadline: "通过 PMI 审核后预约",
    source: "https://www.pmi.org/certifications/project-management-pmp/pmp-exam-preparation",
    description: "项目管理高识别度证书。PMI 公告新版 PMP 考试从 2026-07-09 开始。"
  },
  {
    name: "HSK Chinese Proficiency Test",
    category: "语言",
    date: "2026-06-28",
    displayDate: "6月28日",
    rolling: false,
    online: false,
    free: false,
    feeUsd: 15,
    format: "考点纸笔/机考",
    prep: "4-10 周",
    deadline: "通常提前 10-30 天",
    source: "https://www.chinaeducenter.com/en/hsk/hsktestdates.php",
    description: "中文水平考试，费用按等级和考点差异很大，部分考点也有 7 月和 8 月场次。"
  },
  {
    name: "JLPT Japanese-Language Proficiency Test",
    category: "语言",
    date: "2026-07-05",
    displayDate: "7月5日",
    rolling: false,
    online: false,
    free: false,
    feeUsd: 60,
    format: "线下考点",
    prep: "8-16 周",
    deadline: "多数地区已截止",
    source: "https://www.jlpt.jp/e/application/domestic_index.html",
    description: "日语能力考试，全球考点安排不同；7 月场常在春季报名，适合作为备考目标参考。"
  },
  {
    name: "ACT",
    category: "升学",
    date: "2026-07-11",
    displayDate: "7月11日",
    rolling: false,
    online: false,
    free: false,
    feeUsd: 68,
    format: "考点",
    prep: "4-10 周",
    deadline: "美国场常规报名 6月5日",
    source: "https://www.act.org/content/act/en/products-and-services/the-act/test-changes/enhancements.html",
    description: "美国大学申请考试之一；注意国际日期与美国日期可能不同。"
  },
  {
    name: "CFA Program August 2026",
    category: "金融",
    date: "2026-08-01",
    displayDate: "8月窗口",
    rolling: false,
    online: false,
    free: false,
    feeUsd: 1290,
    format: "Prometric 考点",
    prep: "12-20 周",
    deadline: "报名通常提前数月",
    source: "https://www.cfainstitute.org/programs/cfa/exam",
    description: "金融方向投入较大的考试，8 月窗口覆盖多个级别，适合已有明确职业目标的人。"
  },
  {
    name: "SAT",
    category: "升学",
    date: "2026-08-22",
    displayDate: "8月22日",
    rolling: false,
    online: false,
    free: false,
    feeUsd: 68,
    format: "考点数字化考试",
    prep: "6-12 周",
    deadline: "按 College Board 公布",
    source: "https://satsuite.collegeboard.org/sat/dates-deadlines",
    description: "大学申请常用考试，8 月场适合暑期集中备考后参加。"
  },
  {
    name: "HSK Chinese Proficiency Test",
    category: "语言",
    date: "2026-08-23",
    displayDate: "8月23日",
    rolling: false,
    online: false,
    free: false,
    feeUsd: 15,
    format: "考点纸笔/机考",
    prep: "4-10 周",
    deadline: "通常提前 10-30 天",
    source: "https://hsk.com.au/hsk-examinations/",
    description: "部分考点在 8 月有 HSK/HSKK 场次，适合把暑假作为完整备考周期。"
  }
];

function toIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addMonths(date, months) {
  const next = new Date(date);
  next.setMonth(next.getMonth() + months);
  return next;
}

const defaultStartDate = toIsoDate(new Date());
const defaultEndDate = toIsoDate(addMonths(new Date(), 3));

const state = {
  search: "",
  category: "all",
  online: "all",
  feeType: "all",
  minFee: "",
  maxFee: "",
  startDate: defaultStartDate,
  endDate: defaultEndDate
};

const $ = (selector) => document.querySelector(selector);
const gallery = $("#gallery");
const emptyState = $("#emptyState");
const categoryFilter = $("#categoryFilter");
const feeRange = $("#feeRange");
const dateNote = $("#dateNote");

function setupCategories() {
  const categories = [...new Set(exams.map((exam) => exam.category))].sort((a, b) =>
    a.localeCompare(b, "zh-CN")
  );

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function normalize(value) {
  return String(value).trim().toLowerCase();
}

function parseDate(value) {
  return new Date(`${value}T00:00:00`);
}

function isDateRangeValid() {
  return parseDate(state.startDate) <= parseDate(state.endDate);
}

function isExamInDateRange(exam) {
  if (exam.rolling) {
    return true;
  }

  const examDate = parseDate(exam.date);
  return examDate >= parseDate(state.startDate) && examDate <= parseDate(state.endDate);
}

function getFilteredExams() {
  if (!isDateRangeValid()) {
    return [];
  }

  const minFee = state.minFee === "" ? Number.NEGATIVE_INFINITY : Number(state.minFee);
  const maxFee = state.maxFee === "" ? Number.POSITIVE_INFINITY : Number(state.maxFee);

  return exams
    .filter((exam) => {
      const matchesDate = isExamInDateRange(exam);
      const matchesName = normalize(exam.name).includes(normalize(state.search));
      const matchesCategory = state.category === "all" || exam.category === state.category;
      const matchesOnline =
        state.online === "all" ||
        (state.online === "yes" && exam.online) ||
        (state.online === "no" && !exam.online);
      const matchesFeeType =
        state.feeType === "all" ||
        (state.feeType === "free" && exam.free) ||
        (state.feeType === "paid" && !exam.free);
      const matchesFeeRange =
        state.feeType !== "paid" || (exam.feeUsd >= minFee && exam.feeUsd <= maxFee);

      return (
        matchesDate &&
        matchesName &&
        matchesCategory &&
        matchesOnline &&
        matchesFeeType &&
        matchesFeeRange
      );
    })
    .sort((a, b) => {
      const dateA = a.rolling ? parseDate(state.startDate) : parseDate(a.date);
      const dateB = b.rolling ? parseDate(state.startDate) : parseDate(b.date);
      return dateA - dateB || a.name.localeCompare(b.name);
    });
}

function formatDateTile(exam) {
  if (exam.rolling) {
    return `
      <span class="month">Now</span>
      <span class="day">可约</span>
      <span class="type">Rolling</span>
    `;
  }

  const date = new Date(`${exam.date}T00:00:00`);
  return `
    <span class="month">${date.toLocaleDateString("en", { month: "short" })}</span>
    <span class="day">${date.getDate()}</span>
    <span class="type">${date.getFullYear()}</span>
  `;
}

function feeLabel(exam) {
  return exam.free ? "免费" : `约 USD ${exam.feeUsd}+`;
}

function formatWindowDate(value) {
  return value.replaceAll("-", ".");
}

function updateDateDisplay() {
  const start = parseDate(state.startDate);
  const end = parseDate(state.endDate);

  $("#windowStart").textContent = formatWindowDate(state.startDate);
  $("#windowEnd").textContent = formatWindowDate(state.endDate);
  $("#visualStartMonth").textContent = start.toLocaleDateString("en", { month: "short" });
  $("#visualStartDay").textContent = start.getDate();
  $("#visualEndMonth").textContent = end.toLocaleDateString("en", { month: "short" });
  $("#visualEndDay").textContent = end.getDate();
  $("#endDate").min = state.startDate;

  const valid = isDateRangeValid();
  dateNote.classList.toggle("is-error", !valid);
  dateNote.textContent = valid
    ? "固定日期考试会按这个区间筛选，开放预约考试会保留。"
    : "结束日期不能早于开始日期。";
}

function renderCard(exam) {
  const article = document.createElement("article");
  article.className = `exam-card${exam.rolling ? " is-rolling" : ""}`;
  article.innerHTML = `
    <div class="card-top">
      <div class="date-tile">${formatDateTile(exam)}</div>
      <div class="card-title">
        <h3>${exam.name}</h3>
        <div class="tags">
          <span class="tag">${exam.category}</span>
          <span class="tag ${exam.online ? "online" : "offline"}">${exam.online ? "可线上" : "线下/考点"}</span>
          <span class="tag ${exam.free ? "free" : "paid"}">${exam.free ? "免费" : "不免费"}</span>
        </div>
      </div>
    </div>
    <div class="card-body">
      <p class="description">${exam.description}</p>
      <div class="facts">
        <div class="fact"><span>考试时间</span><strong>${exam.displayDate}</strong></div>
        <div class="fact"><span>报名费</span><strong>${feeLabel(exam)}</strong></div>
        <div class="fact"><span>形式</span><strong>${exam.format}</strong></div>
        <div class="fact"><span>报名提醒</span><strong>${exam.deadline}</strong></div>
      </div>
      <div class="card-actions">
        <span class="prep">建议备考 ${exam.prep}</span>
        <a class="card-link" href="${exam.source}" target="_blank" rel="noreferrer">
          查看
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
        </a>
      </div>
    </div>
  `;
  return article;
}

function render() {
  updateDateDisplay();
  const filtered = getFilteredExams();
  gallery.replaceChildren(...filtered.map(renderCard));
  emptyState.hidden = filtered.length !== 0;

  $("#resultCount").textContent = filtered.length;
  $("#onlineCount").textContent = filtered.filter((exam) => exam.online).length;
  $("#freeCount").textContent = filtered.filter((exam) => exam.free).length;

  feeRange.classList.toggle("is-active", state.feeType === "paid");
}

function bindEvents() {
  $("#startDate").addEventListener("change", (event) => {
    state.startDate = event.target.value || defaultStartDate;
    render();
  });

  $("#endDate").addEventListener("change", (event) => {
    state.endDate = event.target.value || defaultEndDate;
    render();
  });

  $("#searchInput").addEventListener("input", (event) => {
    state.search = event.target.value;
    render();
  });

  categoryFilter.addEventListener("change", (event) => {
    state.category = event.target.value;
    render();
  });

  document.querySelectorAll("input[name='online']").forEach((input) => {
    input.addEventListener("change", (event) => {
      state.online = event.target.value;
      render();
    });
  });

  document.querySelectorAll("input[name='feeType']").forEach((input) => {
    input.addEventListener("change", (event) => {
      state.feeType = event.target.value;
      render();
    });
  });

  $("#minFee").addEventListener("input", (event) => {
    state.minFee = event.target.value;
    render();
  });

  $("#maxFee").addEventListener("input", (event) => {
    state.maxFee = event.target.value;
    render();
  });

  $("#resetButton").addEventListener("click", () => {
    state.search = "";
    state.category = "all";
    state.online = "all";
    state.feeType = "all";
    state.minFee = "";
    state.maxFee = "";
    state.startDate = defaultStartDate;
    state.endDate = defaultEndDate;

    $("#searchInput").value = "";
    categoryFilter.value = "all";
    $("#minFee").value = "";
    $("#maxFee").value = "";
    $("#startDate").value = defaultStartDate;
    $("#endDate").value = defaultEndDate;
    document.querySelector("input[name='online'][value='all']").checked = true;
    document.querySelector("input[name='feeType'][value='all']").checked = true;
    render();
  });
}

setupCategories();
$("#startDate").value = defaultStartDate;
$("#endDate").value = defaultEndDate;
bindEvents();
render();
