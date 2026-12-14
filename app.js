const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const jobSeed = [
  ["研发总监", "岗位", 0, 0, "许明远", "2026-09-17", "tdl/rd"],
  ["AI产品总监", "研发中心.产品类", 3, 11, "许明远", "2026-06-08", "tdl/rd/product"],
  ["APP测试工程师", "研发中心.测试类", 3, 9, "许明远", "2026-06-08", "tdl/rd/qa"],
  ["产品部副总监", "研发中心.产品类", 3, 11, "许明远", "2026-06-08", "tdl/rd/product"],
  ["测试开发工程师", "研发中心.测试类", 3, 9, "许明远", "2026-06-08", "tdl/rd/qa"],
  ["Java实习生", "研发中心.研发类", 3, 10, "许明远", "2026-06-08", "tdl/rd/engineering"],
  ["销售支持专员", "岗位", 1, 4, "林书宁", "2025-03-21", "tdl/sales/support"],
  ["见习销售经理", "岗位", 1, 4, "林书宁", "2025-03-21", "tdl/sales"],
  ["资深销售顾问", "岗位", 1, 4, "林书宁", "2025-03-21", "tdl/sales"],
  ["销售助理兼行政人事", "岗位", 1, 4, "林书宁", "2025-03-21", "tdl/sales/support"],
  ["高级产品经理", "研发中心.产品类", 2, 9, "林书宁", "2025-03-21", "tdl/rd/product"],
  ["软件开发工程师", "研发中心.研发类", 2, 8, "林书宁", "2025-03-21", "tdl/rd/engineering"],
  ["培训经理", "岗位", 1, 5, "林书宁", "2025-03-21", "tdl/hr"],
  ["市场运营经理", "岗位", 1, 6, "林书宁", "2025-03-21", "tdl/marketing"],
  ["质量管理专员", "研发中心.测试类", 1, 4, "林书宁", "2025-03-21", "tdl/rd/qa"],
  ["技术产品经理", "研发中心.产品类", 2, 10, "许明远", "2025-03-21", "tdl/rd/product"],
  ["数据分析师", "研发中心.研发类", 2, 7, "许明远", "2025-03-21", "tdl/rd/engineering"],
  ["AI产品实习生", "岗位", 1, 3, "System Manager", "2026-09-12", "tdl/rd/product", "GW-020"],
  ["AI高级产品经理", "岗位", 1, 4, "System Manager", "2026-09-12", "tdl/rd/product", "GW-021"],
  ["产品经理", "岗位", 1, 3, "System Manager", "2026-09-12", "tdl/rd/product", "GW-022"]
].map(([name, category, radar, competency, creator, date, department, positionCode], index) => ({
  id: `job-${index + 1}`, positionCode: positionCode || `GW-${String(index + 1).padStart(3, "0")}`,
  name, category, radar, competency, creator, date, department, radars: []
}));

const jobDirectory = jobSeed.map(({ positionCode, name, category, department }) => ({ positionCode, name, category, department }));
jobDirectory.push(
  { positionCode: "GW-018", name: "产品培训经理", category: "岗位", department: "tdl/hr" },
  { positionCode: "GW-019", name: "AI解决方案顾问", category: "岗位", department: "tdl/sales/support" }
);

const jobDepartments = [
  ["tdl", "TDL"],
  ["tdl/rd", "研发中心"],
  ["tdl/rd/product", "产品部"],
  ["tdl/rd/engineering", "研发部"],
  ["tdl/rd/qa", "测试部"],
  ["tdl/marketing", "市场部"],
  ["tdl/sales", "销售部"],
  ["tdl/sales/support", "销售支持组"],
  ["tdl/hr", "人力资源部"]
];

const personSeed = [
  ["顾言舟", "DEMO-002", "产品运营部", "岗位.AI产品实习生", "激活"],
  ["沈知夏", "DEMO-003", "产品运营部", "-", "激活"],
  ["周景和", "DEMO-004", "产品运营部", "-", "激活"],
  ["林予安", "DEMO-005", "产品运营部", "岗位.AI高级产品经理", "激活"],
  ["许嘉树", "DEMO-006", "产品运营部", "岗位.高级产品经理", "激活"],
  ["程乐言", "DEMO-007", "产品运营部", "-", "激活"],
  ["宋闻远", "DEMO-008", "产品运营部", "岗位.产品经理", "激活"],
  ["苏明棠", "DEMO-009", "产品运营部", "岗位.AI产品实习生", "冻结"],
  ["梁星禾", "DEMO-010", "产品运营部", "岗位.产品经理", "激活"],
  ["陆清川", "DEMO-011", "产品运营部", "岗位.产品经理", "激活"],
  ["叶青禾", "DEMO-012", "产品运营部", "岗位.产品经理", "激活"],
  ["乔知远", "DEMO-013", "产品运营部", "岗位.产品经理", "激活"],
  ["唐以南", "DEMO-014", "产品运营部", "-", "激活"],
  ["谢向晴", "DEMO-015", "产品运营部", "岗位.高级产品经理", "激活"],
  ["顾若溪", "DEMO-016", "产品运营部", "-", "激活"],
  ["韩景初", "DEMO-017", "产品运营部", "岗位.产品经理", "激活"],
  ["傅昕然", "DEMO-018", "产品运营部", "岗位.产品经理", "激活"]
].map((row, index) => ({ id: `person-${index + 1}`, name: row[0], code: row[1], dept: row[2], position: row[3], status: row[4], skill: 1, literacy: 0, knowledge: 0, creator: "System Manager", date: "2026-09-12" }));

const modelNames = [
  ["法务主管 v1.1", "监察与法务人员", "2026-09-15 15:10:34", "许明远"], ["法务主管", "监察与法务人员", "2026-07-31 16:25:12", "云端"], ["法务专员", "监察与法务人员", "2026-07-31 16:25:12", "云端"], ["监察主管", "监察与法务人员", "2026-07-31 16:25:12", "云端"], ["行政人事专员", "行政人事", "2026-07-31 16:25:12", "云端"], ["行政人事经理", "行政人事", "2026-07-31 16:25:12", "云端"], ["行政秘书", "办公室人员", "2026-07-31 16:25:12", "云端"], ["办公事务专员", "办公室人员", "2026-07-31 16:25:12", "云端"], ["办公室主任", "办公室人员", "2026-07-31 16:25:12", "云端"], ["前台接待主管", "前台人员", "2026-07-31 16:25:12", "云端"], ["开发工程师", "研发类", "2026-06-08 13:42:45", "林书宁"], ["技术负责人", "研发类", "2026-06-08 13:42:45", "林书宁"], ["运营经理", "产品类", "2026-06-08 13:42:45", "林书宁"], ["销售经理", "产品类", "2026-06-08 13:42:45", "林书宁"], ["项目助理", "项目管理类", "2026-06-08 13:42:45", "林书宁"], ["质量负责人", "测试类", "2026-06-08 13:42:45", "林书宁"]
]; 
const models = modelNames.map((row, index) => ({ id: `model-${index + 1}`, name: row[0], category: row[1], date: row[2], creator: row[3], editable: index === 0 }));

const dictNames = [
  ["商业敏感度", "职业素养", 3, "周雨禾", "2026-09-21 16:04:21", "AI素养"], ["跨部门沟通协作", "职业素养", 3, "周雨禾", "2026-09-21 16:04:21"], ["数据驱动决策", "技能", 3, "周雨禾", "2026-09-21 16:04:21"], ["产品规划与设计", "技能", 3, "周雨禾", "2026-09-21 16:04:21"], ["需求洞察与分析", "技能", 3, "周雨禾", "2026-09-21 16:04:21"], ["办公环境与资产管理", "技能", 3, "许明远", "2026-09-21 14:55:18"], ["考勤与薪酬基础数据处理", "人力资源簇", 3, "许明远", "2026-09-21 14:55:18"], ["员工关系与档案管理", "人力资源簇", 3, "许明远", "2026-09-21 14:55:18"], ["用户体验意识", "职业素养", 3, "许明远", "2026-09-15 15:13:12"], ["需求分析与转化", "技能", 3, "许明远", "2026-09-15 15:13:12"], ["开放平台与系统集成", "行业知识"], ["AI与大数据应用", "行业知识"], ["B2B SaaS", "行业知识"], ["企业培训与在线教育", "行业知识"], ["文字表达能力", "通用素养"], ["问题解决能力", "通用素养"], ["抗压与执行力", "通用素养"], ["学习与创新能力", "通用素养"]
];
const dictionaries = dictNames.map((row, index) => ({ id: `dict-${index + 1}`, name: row[0], category: row[1], level: row[2] || 5, creator: row[3] || "许明远", date: row[4] || "2026-06-08 13:40:34", definition: "", dimension: row[5] || "", levels: [] }));
const exampleJobRequirements = new Map([
  ["AI产品实习生", [["需求洞察与分析", 2], ["用户体验意识", 3], ["AI与大数据应用", 2]]],
  ["AI高级产品经理", [["需求洞察与分析", 5], ["数据驱动决策", 5], ["AI与大数据应用", 6], ["产品规划与设计", 5]]],
  ["产品经理", [["产品规划与设计", 4], ["跨部门沟通协作", 4], ["用户体验意识", 4]]],
  ["高级产品经理", [["数据驱动决策", 5], ["商业敏感度", 5], ["产品规划与设计", 6]]]
]);
for (const job of jobSeed) {
  const requirements = exampleJobRequirements.get(job.name);
  if (!requirements) continue;
  job.radars = [{
    name: "岗位胜任力要求（示例）",
    competencies: requirements.map(([name, level]) => ({ name, level, category: dictionaries.find((item) => item.name === name).category }))
  }];
}
const examplePersonCompetencies = [
  ["需求洞察与分析", 4, 78, "前测"],
  ["数据驱动决策", 6, 91, "后测"],
  ["跨部门沟通协作", 5, 84, "后测"]
].map(([name, actualLevel, score, source]) => ({
  name, category: dictionaries.find((item) => item.name === name).category, actualLevel, score, source
}));
personSeed.unshift({
  id: "person-demo", name: "演示学员", code: "DEMO-001", dept: "产品运营部",
  position: "岗位.AI高级产品经理", status: "激活", creator: "System Manager", date: "2026-09-12",
  ...legacyCompatibilityCounts(examplePersonCompetencies),
  competencies: { __all__: examplePersonCompetencies }
});

const projects = [];
const courseGroups = [
  ["all", "课程分类"],
  ["all/ai", "人工智能"],
  ["all/ai/office", "办公应用"],
  ["all/ai/industry", "行业应用"],
  ["all/ai/product", "产品与研发"],
  ["all/ai/design", "创意设计"],
  ["all/other", "未分类"]
];
const courseRows = [
  ["企业职能场景AI升级", "ETC082303", 0, 1, 0, "office"], ["商务场景的AI提示词", "PTC0311203", 0, 1, 0, "office"],
  ["AI+制造业：从智能工厂到可持续生产", "PED082202", 0, 1, 0, "industry"], ["AI在生产管理中的应用：实现产能与良率双优化", "POM031605", 0, 1, 0, "industry"],
  ["AI时代泄密风险识别与个人防护技能", "ETC082502", 0, 0, 1, "office"], ["AI应用落地实施方法", "ETC082304", 0, 1, 0, "office"],
  ["AI赋能产品经理研发能力进阶", "RDM020301", 0, 1, 0, "product"], ["AI在薪酬分析与策略制定中的应用", "HRM050802", 0, 1, 0, "office"],
  ["AI赋能产品生产与上市", "RDM020307", 0, 1, 0, "product"], ["创作设计场景的AI提示词", "PTC0311205", 0, 1, 0, "design"]
].map(([name, code, professional, ai, collaboration, group], index) => ({
  id: `course-${index + 1}`, name, code, status: "启用", professional, ai, collaboration,
  group: `all/ai/${group}`, creator: "林书宁", date: "2026-08-05"
}));

const treeSets = {
  model: { title: "类别", nodes: [{ name: "云端胜任力模型", children: [{ name: "高层管理类", children: ["总经办人员", "七大高管人员"] }, { name: "市场类", children: ["市场部人员", "调研人员", "企划人员", "推广人员", "促销人员", "广告人员", "品牌人员", "公关人员"] }, { name: "销售类", children: ["销售部人员", "业务拓展人员", "渠道管理人员", "导购管理人员", "网络销售人员", "电话销售人员", "直销管理人员", "区域管理人员", "分公司管理人员"] }, { name: "生产类", children: ["生产部管理人员", "计划与调度人员", "物料控制人员", "仓储管理人员", "设备管理人员"] }, { name: "安全类", children: ["安全部管理人员"] }] }] },
  dictionary: { title: "分类", groups: [{ name: "专业能力", children: [] }, { name: "AI素养", children: [] }, { name: "人机协同", children: [] }, { name: "技能", children: [{ name: "产品簇", children: [] }, { name: "生产簇", children: [] }, { name: "行政簇", children: [] }, { name: "客服簇", children: [] }, { name: "管理能力", children: [] }, { name: "采购簇", children: [] }, { name: "财务簇", children: [] }, { name: "产品设计", children: [] }, { name: "人力资源簇", children: [] }, { name: "技术簇", children: [] }, { name: "质量簇", children: [] }, { name: "市场簇", children: [] }, { name: "通用能力", children: [] }, { name: "销售簇", children: [] }, { name: "云端技能", children: ["通用能力", "管理能力", "销售簇", "市场簇", "生产簇", "质量簇", "技术簇", "采购簇"] }] }] }
};

const levelCodes = Array.from({ length: 10 }, (_, index) => `L${index + 1}`);
const levelLanguages = [
  ["中文", []],
  ["English", ["Novice", "Advanced", "Competent", "Proficient", "Expert"]],
  ["繁體中文", ["基礎", "入門", "掌握", "精通", "專家"]],
  ["日本語", ["基礎", "入門", "把握", "熟練している", "専門家"]],
  ["한국어", ["기초", "입문", "숙달", "능숙", "전문가"]],
  ["Français", ["Base", "Débutant", "Maîtrise", "Compétent", "Spécialistes"]],
  ["Русский язык", ["Базовый", "Начальный", "Освоение", "Продвинутый", "Эксперт"]],
  ["Español", ["Básico", "Inicial", "Intermedio", "Avanzado", "Experto"]]
];
const levelNamesStorageKey = "competency-level-names";
const personSourcesStorageKey = "competency-person-sources";

function loadPersonSources() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(personSourcesStorageKey));
  } catch {
    saved = null;
  }
  return {
    personalRadar: typeof saved?.personalRadar === "string" ? saved.personalRadar : "前测",
    otherSource: typeof saved?.otherSource === "string" ? saved.otherSource : "后测"
  };
}

function loadLevelNames() {
  let savedNames;
  try {
    savedNames = JSON.parse(localStorage.getItem(levelNamesStorageKey));
  } catch {
    savedNames = null;
  }
  return levelLanguages.map(([, defaults], languageIndex) => {
    const saved = Array.isArray(savedNames?.[languageIndex]) ? savedNames[languageIndex] : [];
    return levelCodes.map((code, index) => typeof saved[index] === "string" ? saved[index] : defaults[index] ?? code);
  });
}

const state = {
  section: "config",
  configTab: "job",
  selected: new Set(),
  filter: { query: "", category: "", status: "全部", department: "", position: "", tree: "全部" },
  page: 1,
  pageSize: 10,
  collapsedTrees: new Set(),
  sortBy: {},
  drawer: null,
  modal: null,
  toast: "",
  columnMenu: "",
  columns: {},
  listColumnWidths: {},
  levelLanguageIndex: 0,
  settings: {
    jobRadar: "", ...loadPersonSources(),
    categories: ["专业技能", "AI素养", "人机协同"],
    levelsByLanguage: loadLevelNames()
  }
};

let jobs = [...jobSeed];
let people = [...personSeed];
let modelRows = [...models];
let dictRows = [...dictionaries];
let toastTimer;
let savedSettings = JSON.parse(JSON.stringify(state.settings));
let renderedDrawer = null;
let renderedModal = null;

function esc(value = "") { return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char])); }
function today() { return new Date().toISOString().slice(0, 10); }
function showToast(message) { state.toast = message; clearTimeout(toastTimer); toastTimer = setTimeout(() => { state.toast = ""; render(); }, 2300); render(); }
function flattenCompetencies(source) {
  if (Array.isArray(source)) return source.filter(Boolean);
  if (!source || typeof source !== "object") return [];
  return Object.values(source).flatMap((items) => Array.isArray(items) ? items : []).filter(Boolean);
}
function competencyName(item) { return typeof item === "string" ? item : item?.name || "未命名胜任力"; }
function competencyCategory(item) { return typeof item === "string" ? "历史兼容" : item?.category || item?.categoryName || "未分类"; }
function competencyLevel(item) { return typeof item === "string" ? "" : item?.level || ""; }
function competencyKey(item) { return JSON.stringify([competencyName(item), competencyCategory(item)]); }
function validCompetencyLevel(level) { return Number.isInteger(level) && level >= 1 && level <= levelCodes.length; }

const courseCompetencyDimensions = ["专业技能", "AI素养", "人机协同"];

function courseCompetencyDimension(item) {
  const dimension = item?.dimension || competencyCategory(item);
  return courseCompetencyDimensions.includes(dimension) ? dimension : "专业技能";
}

function courseCompetencyDraft(source) {
  return Object.entries(source || {}).flatMap(([group, items]) => flattenCompetencies(items).map((item) => {
    const ability = typeof item === "string" ? { name: item, category: competencyCategory(item) } : item;
    const dimension = courseCompetencyDimensions.includes(group) ? group : courseCompetencyDimension(ability);
    return { ...ability, dimension };
  }));
}
function competencySummary(items) {
  const counts = items.reduce((result, item) => {
    const category = competencyCategory(item);
    result[category] = (result[category] || 0) + 1;
    return result;
  }, {});
  return Object.entries(counts);
}
function previewModelCompetencies() {
  return dictRows.slice(0, 4).map((item, index) => ({ ...item, level: item.level || 3, weight: [30, 25, 25, 20][index], required: index < 2 }));
}
function legacyCompatibilityCounts(items) {
  const names = items.map(competencyCategory);
  return {
    skill: names.filter((name) => ["技能", "专业技能"].includes(name)).length,
    literacy: names.filter((name) => ["素养", "AI素养", "职业素养", "通用素养"].includes(name)).length,
    knowledge: names.filter((name) => ["知识", "行业知识"].includes(name)).length
  };
}
function currentConfigRows() { return state.configTab === "job" ? jobs : state.configTab === "person" ? people : state.configTab === "project" ? [] : []; }
function getRows() {
  if (state.section === "config") {
    if (state.configTab === "job") return jobs.filter((x) => (!state.filter.query || x.name.includes(state.filter.query)) && (!state.filter.category || x.category.includes(state.filter.category)));
    if (state.configTab === "person") return people.filter((x) => (!state.filter.query || [x.name, x.code].some((v) => String(v).includes(state.filter.query))) && (!state.filter.department || x.dept === state.filter.department) && (!state.filter.position || x.position === state.filter.position) && (!state.filter.status || state.filter.status === "全部" || x.status === state.filter.status));
    if (state.configTab === "project") return projects;
    if (state.configTab === "course") return courseRows.filter((x) => (!state.filter.query || [x.name, x.code].some((v) => v.includes(state.filter.query))) && (state.filter.status === "全部" || x.status === state.filter.status));
    return [];
  }
  if (state.section === "model") return modelRows.filter((x) => (!state.filter.query || x.name.includes(state.filter.query)) && (!state.filter.tree || state.filter.tree === "全部" || x.category.includes(state.filter.tree)));
  if (state.section === "dictionary") return dictRows.filter((x) => (!state.filter.query || x.name.includes(state.filter.query)) && (!state.filter.tree || state.filter.tree === "全部" || x.category === state.filter.tree));
  return [];
}

function button(label, action, cls = "button") {
  const ariaLabel = label === "⚙" ? "列设置" : label === "×" ? "关闭" : label === "→" ? "移入" : label === "←" ? "移除" : "";
  return `<button class="${cls}" data-action="${action}"${ariaLabel ? ` aria-label="${ariaLabel}"` : ""}>${esc(label)}</button>`;
}
function filtersForConfig() {
  if (state.configTab === "job") return `<div class="filters job-filters"><label class="filter-item">岗位名称：<input class="field" data-filter="query" placeholder="请输入" value="${esc(state.filter.query)}"></label><label class="filter-item">岗位分类：<select class="select-field ${state.filter.category ? "" : "placeholder"}" data-filter="category"><option value="">请选择</option><option ${state.filter.category === "岗位" ? "selected" : ""}>岗位</option><option ${state.filter.category === "研发中心" ? "selected" : ""}>研发中心</option><option ${state.filter.category === "产品类" ? "selected" : ""}>产品类</option><option ${state.filter.category === "测试类" ? "selected" : ""}>测试类</option></select></label>${searchButtons()}</div>`;
  if (state.configTab === "person") return `<div class="filters person-filters"><label class="filter-item">工号/姓名/用户名：<input class="field wide-field" data-filter="query" placeholder="请输入" value="${esc(state.filter.query)}"></label><label class="filter-item">部门：<select class="select-field ${state.filter.department ? "" : "placeholder"}" data-filter="department"><option value="">请选择部门</option><option ${state.filter.department === "产品运营部" ? "selected" : ""}>产品运营部</option><option ${state.filter.department === "研发中心" ? "selected" : ""}>研发中心</option></select></label><label class="filter-item">岗位名称：<select class="select-field ${state.filter.position ? "" : "placeholder"}" data-filter="position"><option value="">请选择</option><option ${state.filter.position === "岗位.产品经理" ? "selected" : ""}>岗位.产品经理</option><option ${state.filter.position === "岗位.AI产品总监" ? "selected" : ""}>岗位.AI产品总监</option></select></label><label class="filter-item">人员状态：<select class="select-field" data-filter="status"><option ${state.filter.status === "全部" ? "selected" : ""}>全部</option><option ${state.filter.status === "激活" ? "selected" : ""}>激活</option><option ${state.filter.status === "冻结" ? "selected" : ""}>冻结</option></select></label>${searchButtons()}</div>`;
  if (state.configTab === "course") return `<div class="filters course-filters"><label class="filter-item">课程编号/名称：<input class="field wide-field" data-filter="query" placeholder="请输入" value="${esc(state.filter.query)}"></label><label class="filter-item">课程状态：<select class="select-field" data-filter="status"><option ${state.filter.status === "全部" ? "selected" : ""}>全部</option><option ${state.filter.status === "启用" ? "selected" : ""}>启用</option><option ${state.filter.status === "停用" ? "selected" : ""}>停用</option></select></label>${searchButtons()}</div>`;
  return "";
}
function searchButtons() { return `<div class="search-actions">${button("查 询", "query", "button primary")}${button("重 置", "reset", "button")}</div>`; }
const competencyEditorColumns = { "能力名称": 230, "等级": 120, "类别": 160, "操作": 100 };
const listColumnLayout = {
  job: { "岗位名称": 152, "岗位类别": 152, "雷达图数量": 114, "胜任力数量": 114, "创建人": 108, "创建时间": 165, "操作": 100 },
  person: { "姓名": 108, "工号": 94, "部门": 126, "岗位": 190, "人员状态": 104, "胜任力总数": 120, "能力类别": 132, "创建人": 118, "创建时间": 128, "操作": 236 },
  project: { "项目名称": 166, "项目编号": 140, "项目时间": 140, "创建时间": 140, "项目人数": 106, "项目说明": 150, "操作": 90 },
  course: { "课程名称": 184, "课程编号": 122, "课程状态": 104, "专业技能": 104, "AI素养": 104, "人机协同": 104, "创建人": 94, "创建时间": 128, "操作": 100 },
  model: { "名称": 170, "类别": 110, "更新时间": 175, "创建人": 114, "操作": 132 },
  dictionary: { "名称": 148, "类别": 109, "等级": 74, "创建人": 95, "创建时间": 171, "操作": 132 },
  jobScope: { "": 44, "岗位名称": 230, "岗位类别": 132, "岗位编号": 112, "操作": 80 },
  radarDetail: { "能力名称": 150, "等级": 112, "类别": 95 },
  radarEditor: competencyEditorColumns,
  personIdentity: { "工号": 104, "姓名": 120, "部门": 138, "岗位": 155, "状态": 78 },
  personCompetency: { "胜任力名称": 244, "类别": 130, "实际等级": 112, "胜任力得分": 115, "来源": 130, "操作": 80 },
  personAbility: { "胜任力名称": 225, "类别": 112, "岗位要求等级": 130, "实际等级": 112, "得分": 94, "来源": 116, "操作": 82 },
  courseIdentity: { "课程编号": 150, "课程名称": 350, "操作": 80 },
  courseEditor: competencyEditorColumns,
  modelCompetency: { "胜任力名称": 240, "类别": 142, "要求等级": 96, "权重": 80, "必选": 72, "操作": 80 },
  history: { "变更时间": 164, "变更类型": 112, "操作人": 116, "变更说明": 180 }
};
const listLabels = {
  job: "岗位胜任力列表", person: "人员胜任力列表", project: "项目历史测评列表",
  course: "课程胜任力列表", model: "胜任力模型列表", dictionary: "胜任力词典列表"
};
const listColumnMax = 640;

function listColumnWidth(type, label) {
  return state.listColumnWidths[type]?.[label] ?? listColumnLayout[type][label];
}

function listDataWidth(type, columns) {
  return columns.reduce((width, label) => width + listColumnWidth(type, label), 0);
}

function renderListColumnHandle(type, label, sortable) {
  const hasSelect = (label === "等级" && (type === "radarDetail" || listColumnLayout[type] === competencyEditorColumns))
    || ((type === "personAbility" || type === "personCompetency") && (label === "实际等级" || label === "来源"));
  const min = hasSelect ? 98 : label.length * 14 + (sortable ? 44 : 36);
  return `<span class="column-resize-handle" role="separator" tabindex="0" aria-orientation="vertical" aria-label="调整${esc(label)}列宽" aria-valuemin="${min}" aria-valuemax="${listColumnMax}" aria-valuenow="${listColumnWidth(type, label)}" data-list-column-resize="${esc(label)}"></span>`;
}

function drawerTableAttrs(type, labels = Object.keys(listColumnLayout[type])) {
  return `data-column-layout="${esc(type)}" ${labels.includes("操作") ? "data-sticky-actions" : ""} style="--list-data-width:${listDataWidth(type, labels)}px"`;
}

function renderDrawerTableHead(type, labels = Object.keys(listColumnLayout[type]), selectionHead = "") {
  const columns = labels.map((label) => `<col data-list-column="${esc(label)}" style="width:${listColumnWidth(type, label)}px">`).join("");
  const headers = labels.map((label) => {
    if (!label) return selectionHead;
    return `<th scope="col">${esc(label)}${label === "操作" ? "" : renderListColumnHandle(type, label, false)}</th>`;
  }).join("");
  return `<colgroup>${columns}</colgroup><thead><tr>${headers}</tr></thead>`;
}
const sortFields = {
  job: { "岗位名称": "name", "岗位类别": "category", "雷达图数量": "radar", "胜任力数量": "competency", "创建人": "creator", "创建时间": "date" },
  person: { "姓名": "name", "工号": "code", "部门": "dept", "岗位": "position", "人员状态": "status", "胜任力总数": "competencyTotal", "能力类别": "competencyCategories", "创建人": "creator", "创建时间": "date" },
  project: { "项目名称": "name", "项目编号": "code", "项目时间": "projectDate", "创建时间": "createdAt", "项目人数": "participants", "项目说明": "description" },
  course: { "课程名称": "name", "课程编号": "code", "课程状态": "status", "专业技能": "professional", "AI素养": "ai", "人机协同": "collaboration", "创建人": "creator", "创建时间": "date" },
  model: { "名称": "name", "类别": "category", "更新时间": "date", "创建人": "creator" },
  dictionary: { "名称": "name", "类别": "category", "等级": "level", "创建人": "creator", "创建时间": "date" }
};
function sortRows(rows, type) {
  const sort = state.sortBy[type]; const field = sortFields[type]?.[sort?.key];
  if (!field || !sort.direction) return rows;
  const direction = sort.direction === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    const left = a[field] ?? ""; const right = b[field] ?? "";
    if (typeof left === "number" && typeof right === "number") return (left - right) * direction;
    return String(left).localeCompare(String(right), "zh-CN", { numeric: true, sensitivity: "base" }) * direction;
  });
}
function columnMenuFor(type) {
  if (state.columnMenu !== type) return "";
  const columns = Object.keys(listColumnLayout[type]);
  const visible = state.columns[type] || {};
  const allChecked = columns.every((name) => visible[name] !== false);
  return `<div class="column-menu"><label class="column-option"><input type="checkbox" data-column-all="${type}" ${allChecked ? "checked" : ""}>全选/不选</label>${columns.map((name) => `<label class="column-option"><input type="checkbox" data-column="${type}" data-column-name="${esc(name)}" ${visible[name] !== false ? "checked" : ""}>${esc(name)}</label>`).join("")}</div>`;
}
function toolbarFor(type) {
  const hasSelection = state.selected.size > 0;
  const selectionBulk = `<button class="button" data-action="bulk-edit" ${hasSelection ? "" : "disabled"} title="${hasSelection ? "批量编辑" : "请先选择数据"}">批量编辑</button><button class="button" data-action="bulk-delete" ${hasSelection ? "" : "disabled"} title="${hasSelection ? "批量删除" : "请先选择数据"}">批量删除</button>`;
  const toolbarActions = type === "job" || type === "person" ? `${selectionBulk}${button("批量导入", `import-${type}`, "button")}${button("批量导出", `export-${type}`, "button")}`
    : type === "course" ? `<button class="button" data-action="bulk-edit" ${hasSelection ? "" : "disabled"}>批量编辑</button>${button("批量导入", `import-${type}`, "button")}${button("批量导出", `export-${type}`, "button")}`
    : type === "model" ? `${button("批量导入", `import-${type}`, "button")}${button("批量导出", `export-${type}`, "button")}${button("获取线上胜任力模型", "online-model", "button")}<span class="toolbar-spacer"></span><button class="button" data-action="bulk-delete" ${hasSelection ? "" : "disabled"}>批量删除</button>`
    : `${button("批量导入", `import-${type}`, "button")}${button("批量导出", `export-${type}`, "button")}${button("修改导入", "modify-import", "button")}`;
  return `<div class="toolbar ${type === "model" ? "model-toolbar" : ""}"><span class="column-menu-anchor">${button("⚙", "column-setting", "button icon-button")}${columnMenuFor(type)}</span>${button("新 增", `add-${type}`, "button primary")}${toolbarActions}</div>`;
}
function checkCell(id, disabled = false) { return `<input type="checkbox" data-select="${id}" ${state.selected.has(id) ? "checked" : ""} ${disabled ? "disabled" : ""}>`; }
const sortableColumns = new Set(["岗位名称", "岗位类别", "姓名", "工号", "部门", "岗位", "人员状态", "胜任力总数", "能力类别", "雷达图数量", "胜任力数量", "创建人", "创建时间", "更新时间", "名称", "类别", "等级", "项目名称", "项目编号", "项目时间", "项目人数", "课程名称", "课程编号", "课程状态", "专业技能", "AI素养", "人机协同"]);
function renderListTable(type, rows, renderCells) {
  const noSelection = type === "dictionary";
  const labels = Object.keys(listColumnLayout[type]);
  const visible = labels.filter((label) => state.columns[type]?.[label] !== false);
  const selectionCol = noSelection ? "" : '<col class="list-selection-col">';
  const cols = visible.map((label) => `<col data-list-column="${esc(label)}" style="width:${listColumnWidth(type, label)}px">`).join("");
  const checked = rows.length > 0 && rows.every((row) => state.selected.has(row.id));
  const selectionHead = noSelection ? "" : `<th scope="col" class="list-selection-cell"><input type="checkbox" aria-label="勾选本页" data-select-all ${checked ? "checked" : ""}></th>`;
  const headers = visible.map((label) => {
    const sortable = sortableColumns.has(label);
    const sort = state.sortBy[type]?.key === label ? state.sortBy[type].direction : "";
    const actions = label === "操作";
    const attrs = sortable
      ? `data-action="sort" data-type="${type}" data-key="${esc(label)}" class="sortable"`
      : "";
    const mark = sortable ? `<span class="sort-mark">${sort === "asc" ? "↑" : sort === "desc" ? "↓" : "↕"}</span>` : "";
    const handle = actions ? "" : renderListColumnHandle(type, label, sortable);
    return `<th scope="col" ${attrs}>${esc(label)}${mark}${handle}</th>`;
  }).join("");
  const body = visible.length || !noSelection ? rows.map((row) => {
    const cells = renderCells(row);
    const selection = noSelection ? "" : `<td class="list-selection-cell">${checkCell(row.id)}</td>`;
    return `<tr data-row-id="${esc(row.id)}">${selection}${visible.map((label) => cells[labels.indexOf(label)]).join("")}</tr>`;
  }).join("") : "";
  const empty = `<tr><td colspan="${Math.max(1, visible.length + (noSelection ? 0 : 1))}" class="empty table-empty">${visible.length || !noSelection ? "暂无数据" : "暂无显示字段"}</td></tr>`;
  return `<div class="table-wrap list-table-wrap" data-list-wrap="${type}" role="region" aria-label="${listLabels[type]}" tabindex="0">
    <table class="${type}-table list-table" data-table="${type}" ${visible.includes("操作") ? "data-sticky-actions" : ""} style="--list-data-width:${listDataWidth(type, visible)}px">
      <colgroup>${selectionCol}${cols}</colgroup>
      <thead><tr>${selectionHead}${headers}</tr></thead>
      <tbody>${body || empty}</tbody>
    </table>
  </div>`;
}
function pageBar(total, totalLabel = "") { if (!total) return ""; const pages = Math.max(1, Math.ceil(total / state.pageSize)); if (state.page > pages) state.page = pages; return `<div class="pagination"><button class="page-button" data-action="page-prev" aria-label="上一页" ${state.page === 1 ? "disabled" : ""}>‹</button>${Array.from({ length: Math.min(pages, 5) }, (_, i) => i + 1).map((p) => `<button class="page-button ${p === state.page ? "active" : ""}" data-action="page-${p}">${p}</button>`).join("")}${pages > 5 ? `<span>…</span><button class="page-button" data-action="page-${pages}">${pages}</button>` : ""}<button class="page-button" data-action="page-next" aria-label="下一页" ${state.page === pages ? "disabled" : ""}>›</button><select class="select-field page-size" data-filter="pageSize"><option value="10" ${state.pageSize === 10 ? "selected" : ""}>10条/页</option><option value="20" ${state.pageSize === 20 ? "selected" : ""}>20条/页</option><option value="50" ${state.pageSize === 50 ? "selected" : ""}>50条/页</option></select><span>跳至</span><input class="field jump-field" data-jump value="${state.page}"><span>页</span><span>共 ${esc(totalLabel || total)} 条</span></div>`; }
function pageTotal() {
  const rows = getRows();
  if (state.section === "model" && !state.filter.query && state.filter.tree === "全部") return 297;
  if (state.section === "dictionary" && !state.filter.query && state.filter.tree === "全部") return 433;
  if (state.section === "config" && state.configTab === "course" && !state.filter.query && state.filter.status === "全部") return 190;
  return rows.length;
}

function renderJobTable(rows) {
  const view = sortRows(rows, "job").slice((state.page - 1) * state.pageSize, state.page * state.pageSize);
  return renderListTable("job", view, (row) => [
    `<td><a data-action="edit-job" data-id="${row.id}">${esc(row.name)}</a></td>`,
    `<td>${esc(row.category)}</td>`,
    `<td>${row.radar}</td>`,
    `<td>${row.competency}</td>`,
    `<td>${esc(row.creator)}</td>`,
    `<td>${esc(row.date)}</td>`,
    `<td><div class="row-actions">${button("编辑", "edit-job", "button ghost")}${button("删除", "delete-row", "button ghost")}</div></td>`
  ]) + pageBar(rows.length, jobs.length);
}
function renderPersonTable(rows) {
  rows.forEach((row) => {
    const items = flattenCompetencies(row.competencies);
    row.competencyTotal = items.length || row.skill + row.literacy + row.knowledge;
    row.competencyCategories = items.length ? competencySummary(items).map(([name, count]) => `${name} ${count}`).join("、") : row.skill ? "专业技能" : "未配置";
  });
  const view = sortRows(rows, "person").slice((state.page - 1) * state.pageSize, state.page * state.pageSize);
  return renderListTable("person", view, (row) => [
    `<td><a data-action="edit-person" data-id="${row.id}">${esc(row.name)}</a></td>`,
    `<td>${esc(row.code)}</td>`,
    `<td>${esc(row.dept)}</td>`,
    `<td title="${esc(row.position)}">${esc(row.position)}</td>`,
    `<td><span class="status ${row.status === "冻结" ? "frozen" : "active"}">${esc(row.status)}</span></td>`,
    `<td><strong class="competency-count">${row.competencyTotal}</strong></td>`,
    `<td class="category-summary" title="${esc(row.competencyCategories)}">${esc(row.competencyCategories)}</td>`,
    `<td>${esc(row.creator)}</td>`,
    `<td>${esc(row.date)}</td>`,
    `<td><div class="row-actions actions-wide">${button("编辑", "edit-person", "button ghost")}${button("删除", "delete-row", "button ghost")}${button("历史变更", "person-history", "button ghost")}${button("学员视图", "student-view", "button ghost")}</div></td>`
  ]) + pageBar(rows.length, people.length);
}
function renderProjectTable(rows) {
  const view = sortRows(rows, "project").slice((state.page - 1) * state.pageSize, state.page * state.pageSize);
  return renderListTable("project", view, (row) => [
    `<td><a>${esc(row.name)}</a></td>`,
    `<td>${esc(row.code)}</td>`,
    `<td>${esc(row.projectDate)}</td>`,
    `<td>${esc(row.createdAt)}</td>`,
    `<td>${row.participants}</td>`,
    `<td title="${esc(row.description)}">${esc(row.description)}</td>`,
    `<td><div class="row-actions">${button("删除", "delete-row", "button ghost")}</div></td>`
  ]) + pageBar(rows.length, rows.length);
}
function renderCourseTable(rows) {
  const view = sortRows(rows, "course").slice((state.page - 1) * state.pageSize, state.page * state.pageSize);
  return renderListTable("course", view, (row) => [
    `<td><a data-action="edit-course" data-id="${row.id}">${esc(row.name)}</a></td>`,
    `<td>${esc(row.code)}</td>`,
    `<td><span class="status active">${esc(row.status)}</span></td>`,
    `<td>${row.professional}</td>`,
    `<td>${row.ai}</td>`,
    `<td>${row.collaboration}</td>`,
    `<td>${esc(row.creator)}</td>`,
    `<td>${esc(row.date)}</td>`,
    `<td><div class="row-actions">${button("编辑", "edit-course", "button ghost")}${button("删除", "delete-row", "button ghost")}</div></td>`
  ]) + pageBar(pageTotal(), pageTotal());
}

function renderConfig() {
  const tabs = [{ id: "job", label: "岗位胜任力配置" }, { id: "person", label: "人员胜任力配置" }, { id: "project", label: "项目历史测评" }, { id: "course", label: "课程胜任力配置" }];
  let body = "";
  if (state.configTab === "job") { const rows = getRows(); body = `${filtersForConfig()}${toolbarFor("job")}${renderJobTable(rows)}`; }
  if (state.configTab === "person") { const rows = getRows(); body = `${filtersForConfig()}${toolbarFor("person")}${renderPersonTable(rows)}`; }
  if (state.configTab === "project") body = `<div class="toolbar empty-toolbar"><span class="column-menu-anchor">${button("⚙", "column-setting", "button icon-button")}${columnMenuFor("project")}</span>${button("批量导入", "import-project", "button")}<button class="button" data-action="export-project" ${state.selected.size ? "" : "disabled"}>批量导出</button></div>${renderProjectTable(getRows())}`;
  if (state.configTab === "course") body = `${filtersForConfig()}${toolbarFor("course")}${renderCourseTable(getRows())}`;
  return `<div class="sub-tabs">${tabs.map((tab) => `<button class="sub-tab ${state.configTab === tab.id ? "active" : ""}" data-action="config-tab" data-tab="${tab.id}">${tab.label}</button>`).join("")}</div><div class="content">${body}</div>`;
}

function renderTree(kind) {
  const set = treeSets[kind];
  const active = state.filter.tree || "全部";
  const branch = (item) => {
    const node = typeof item === "string" ? { name: item, children: [] } : item;
    const children = node.children || [];
    const key = `${kind}:${node.name}`; const expanded = !state.collapsedTrees.has(key);
    return `<li class="tree-item ${active === node.name ? "active" : ""}"><button type="button" class="tree-node-line" data-action="tree-node" data-value="${esc(node.name)}"><span class="caret ${children.length ? "interactive" : ""}" ${children.length ? `data-action="tree-toggle" data-tree-key="${esc(key)}" aria-expanded="${expanded}"` : ""}></span><span class="${children.length ? "folder" : "leaf"}"></span><span>${esc(node.name)}</span></button>${children.length && expanded ? `<ul>${children.map((child) => branch(child)).join("")}</ul>` : ""}</li>`;
  };
  const nodes = kind === "model" ? set.nodes : set.groups;
  return `<aside class="tree-panel"><div class="tree-title"><span>${set.title}</span>${button("设置", "tree-settings", "button ghost")}</div><div class="tree-search"><input class="field" data-tree-filter="${kind}" placeholder="请输入关键字"></div><ul class="tree"><li class="tree-item ${active === "全部" ? "active" : ""}"><button type="button" class="tree-node-line" data-action="tree-node" data-value="全部"><span class="caret open"></span><span class="folder"></span><span>全部</span></button></li>${nodes.map((node) => branch(node)).join("")}</ul></aside>`;
}
function renderModelTable(rows) {
  const view = sortRows(rows, "model").slice((state.page - 1) * state.pageSize, state.page * state.pageSize);
  return renderListTable("model", view, (row) => [
    `<td><a data-action="edit-model" data-id="${row.id}">${esc(row.name)}</a></td>`,
    `<td>${esc(row.category)}</td>`,
    `<td>${esc(row.date)}</td>`,
    `<td>${esc(row.creator)}</td>`,
    `<td><div class="row-actions">${button("复制", "copy-model", "button ghost")}${row.editable ? `${button("编辑", "edit-model", "button ghost")}${button("删除", "delete-row", "button ghost")}` : ""}</div></td>`
  ]) + pageBar(pageTotal(), pageTotal());
}
function renderDictTable(rows) {
  const view = sortRows(rows, "dictionary").slice((state.page - 1) * state.pageSize, state.page * state.pageSize);
  return renderListTable("dictionary", view, (row) => [
    `<td><a data-action="edit-dictionary" data-id="${row.id}">${esc(row.name)}</a></td>`,
    `<td>${esc(row.category)}</td>`,
    `<td>${row.level}</td>`,
    `<td>${esc(row.creator)}</td>`,
    `<td>${esc(row.date)}</td>`,
    `<td><div class="row-actions">${button("编辑", "edit-dictionary", "button ghost")}${button("删除", "delete-row", "button ghost")}${button("复制", "copy-dictionary", "button ghost")}</div></td>`
  ]) + pageBar(pageTotal(), pageTotal());
}
function renderModel() { const rows = getRows(); return `<div class="content split-layout">${renderTree("model")}<section class="split-content"><div class="filters"><label class="filter-item">名称：<input class="field" data-filter="query" placeholder="请输入" value="${esc(state.filter.query)}"></label>${searchButtons()}</div>${toolbarFor("model")}${renderModelTable(rows)}</section></div>`; }
function renderDictionary() { const rows = getRows(); return `<div class="content split-layout">${renderTree("dictionary")}<section class="split-content"><div class="filters"><label class="filter-item">名称：<input class="field" data-filter="query" placeholder="请输入" value="${esc(state.filter.query)}"></label>${searchButtons()}</div>${toolbarFor("dictionary")}${renderDictTable(rows)}</section></div>`; }

function renderLevelSettings() {
  const activeLanguage = state.levelLanguageIndex;
  const names = state.settings.levelsByLanguage[activeLanguage];
  const tabs = levelLanguages.map(([label], index) => {
    const active = index === activeLanguage;
    return `<button type="button" id="level-language-${index}" role="tab" aria-selected="${active}" aria-controls="level-language-panel" tabindex="${active ? 0 : -1}" data-action="level-language" data-language-index="${index}">${label}</button>`;
  }).join("");
  const fields = levelCodes.map((code, index) => `<label class="level-name-field">
    <span>${code}</span>
    <input type="text" class="field" maxlength="20" data-level-name="${index}" value="${esc(names[index])}">
  </label>`).join("");
  return `<section class="setting-group" aria-labelledby="level-setting-title">
    <h2 class="setting-title" id="level-setting-title">等级名称设置</h2>
    <div class="level-settings-layout">
      <div class="level-language-tabs" role="tablist" aria-orientation="vertical" aria-label="选择语言">${tabs}</div>
      <div id="level-language-panel" role="tabpanel" aria-labelledby="level-language-${activeLanguage}">
        <div class="level-name-fields">${fields}</div>
        <p class="level-name-limit">每个名称最多 20 个字符。</p>
      </div>
    </div>
  </section>`;
}

function selectLevelLanguage(index) {
  state.levelLanguageIndex = index;
  render();
  $(`#level-language-${index}`).focus({ preventScroll: true });
}

function renderSettings() {
  const categories = state.settings.categories.map((name, index) => `<input class="field" maxlength="20" data-setting-category="${index}" value="${esc(name)}">`).join("");
  return `<div class="settings">
    <div class="settings-content">
      <section class="setting-group">
        <h2 class="setting-title">岗位胜任力雷达图图例设置</h2>
        <div class="setting-row"><input class="field" maxlength="20" data-setting="jobRadar" aria-label="岗位雷达图图例" placeholder="岗位所需" value="${esc(state.settings.jobRadar)}"></div>
      </section>
      <section class="setting-group">
        <h2 class="setting-title">人员胜任力数据来源</h2>
        <div class="setting-row">
          <input class="field" maxlength="20" data-setting="personalRadar" aria-label="来源 1" placeholder="来源 1" value="${esc(state.settings.personalRadar)}">
          <input class="field" maxlength="20" data-setting="otherSource" aria-label="来源 2" placeholder="来源 2" value="${esc(state.settings.otherSource)}">
        </div>
        <p class="setting-description">导入模板中的「来源」须与此处的名称一致。</p>
      </section>
      <section class="setting-group">
        <h2 class="setting-title">胜任力分类设置</h2>
        <div class="setting-row">${categories}</div>
        <p class="setting-description">分类名称最多 20 个字符。</p>
      </section>
      ${renderLevelSettings()}
    </div>
    <div class="settings-actions">${button("取消", "settings-reset", "button")}${button("保存", "settings-save", "button primary")}</div>
  </div>`;
}

function drawerHeader(title) { return `<div class="drawer-header"><span>${esc(title)}</span><button class="drawer-close" data-action="drawer-close" aria-label="关闭">×</button></div>`; }
function renderConfigNav(type, label, panels, active) {
  return `<nav class="job-config-nav" aria-label="${label}">
    ${panels.map(([key, title]) => `<button id="${type}-config-nav-${key}" type="button" data-action="${type}-config-panel" data-panel="${key}" ${active === key ? 'aria-current="true"' : ""}>${title}</button>`).join("")}
  </nav>`;
}

function scopePage(rows, size = 10, requestedPage = 1) {
  const pages = Math.max(1, Math.ceil(rows.length / size));
  const page = Math.min(Math.max(requestedPage, 1), pages);
  return { rows, size, pages, page, visible: rows.slice((page - 1) * size, page * size) };
}

function jobScopePage(data) {
  const rows = data.bulk ? jobs.filter((row) => data.selectedIds.includes(row.id)).map(jobPositionFor) : data.positions || [];
  return scopePage(rows, data.positionPageSize, data.positionPage);
}

function renderScopePagination(key, label, { rows, size, pages, page }) {
  const firstPage = Math.max(1, Math.min(page - 2, pages - 4));
  const pageButton = (id, number, actionLabel, text, disabled = false, active = false) => `<button id="${key}-scope-${id}" type="button" class="page-button${active ? " active" : ""}" data-action="${key}-scope-page" data-page="${number}" aria-label="${label}${actionLabel}" ${active ? 'aria-current="page"' : ""} ${disabled ? "disabled" : ""}>${text}</button>`;
  return `<div class="pagination" aria-label="${label}分页">
    <span>共 ${rows.length} 条</span>
    ${pageButton("prev", page - 1, "上一页", "‹", page === 1)}
    ${Array.from({ length: Math.min(5, pages) }, (_, index) => {
      const number = firstPage + index;
      return pageButton(`page-${number}`, number, `第 ${number} 页`, number, !rows.length, number === page && rows.length > 0);
    }).join("")}
    ${pageButton("next", page + 1, "下一页", "›", page === pages)}
    <select id="${key}-scope-size" class="select-field page-size" data-${key}-scope-size aria-label="${label}每页条数">${[10, 50, 100, 200].map((value) => `<option value="${value}" ${size === value ? "selected" : ""}>${value}条/页</option>`).join("")}</select>
    ${pages > 1 ? `<label for="${key}-scope-jump">跳至</label><input id="${key}-scope-jump" class="field jump-field" type="number" min="1" max="${pages}" inputmode="numeric" data-${key}-scope-jump value="${page}"><span>页</span>` : ""}
  </div>`;
}

function renderJobScope(data) {
  const pagination = jobScopePage(data);
  const { rows, visible } = pagination;
  const checked = data.positionChecks || new Set();
  const pageChecks = visible.filter((row) => checked.has(row.positionCode)).length;
  const columns = data.bulk ? ["岗位名称", "岗位类别", "岗位编号"] : Object.keys(listColumnLayout.jobScope);
  const selectionHead = `<th scope="col" class="job-scope-check-cell"><input id="job-scope-check-all" type="checkbox" data-job-scope-check-all aria-label="勾选本页岗位" ${visible.length && pageChecks === visible.length ? "checked" : ""} ${pageChecks && pageChecks < visible.length ? "data-job-partial" : ""} ${visible.length ? "" : "disabled"}></th>`;
  return `<section class="job-position-list" aria-labelledby="job-scope-title">
    <div class="drawer-section-actions">
      <h2 id="job-scope-title" class="job-config-title">岗位选择</h2>
      ${data.bulk ? "" : `<div class="drawer-section-toolbar">
        <button id="job-position-trigger" type="button" class="button primary" data-action="job-picker-open" aria-haspopup="dialog">选择岗位</button>
        <button id="job-scope-remove-checked" type="button" class="button" data-action="job-scope-remove-checked" ${checked.size ? "" : "disabled"}>批量移除${checked.size ? `（${checked.size}）` : ""}</button>
      </div>`}
    </div>
    <div class="job-scope-table-wrap list-table-wrap">
      <table class="job-scope-table list-table" aria-label="岗位清单" ${drawerTableAttrs("jobScope", columns)}>
        ${renderDrawerTableHead("jobScope", columns, selectionHead)}
        <tbody>${visible.map(({ positionCode, name, category }) => {
          const id = `job-scope-check-${positionCode}`;
          return `<tr>
            ${data.bulk ? "" : `<td class="job-scope-check-cell"><input id="${esc(id)}" type="checkbox" data-job-scope-check value="${esc(positionCode)}" aria-label="勾选${esc(name)}" ${checked.has(positionCode) ? "checked" : ""}></td>`}
            <td title="${esc(name)}">${data.bulk ? esc(name) : `<label for="${esc(id)}">${esc(name)}</label>`}</td>
            <td title="${esc(category)}">${esc(category)}</td><td class="job-scope-code" title="${esc(positionCode)}">${esc(positionCode)}</td>
            ${data.bulk ? "" : `<td><button type="button" class="button ghost" data-action="job-scope-remove" data-code="${esc(positionCode)}" aria-label="移除${esc(name)}">移除</button></td>`}
          </tr>`;
        }).join("")}</tbody>
      </table>
      ${rows.length ? "" : '<div class="job-scope-empty"><img src="./assets/shuttle-empty.svg" width="72" height="72" alt=""><span>暂无已选岗位</span></div>'}
    </div>
    <div class="job-scope-footer">
      <div class="job-scope-checked">${checked.size ? `已勾选 ${checked.size} 项 <button id="job-scope-clear-checked" type="button" class="button ghost" data-action="job-scope-clear-checked">清空</button>` : ""}</div>
      ${renderScopePagination("job", "岗位清单", pagination)}
    </div>
  </section>`;
}

const radarAbilityPageSize = 6;

function renderJobRadarChart(name, abilities) {
  const centerX = 222;
  const centerY = 164;
  const radius = 104;
  const gridSteps = 5;
  const maxLevel = abilities.some(({ level }) => level > gridSteps) ? levelCodes.length : gridSteps;
  const point = (index, distance) => {
    const angle = -Math.PI / 2 - index * Math.PI * 2 / abilities.length;
    return [centerX + Math.cos(angle) * distance, centerY + Math.sin(angle) * distance];
  };
  const grid = Array.from({ length: gridSteps }, (_, index) => {
    const level = (index + 1) * maxLevel / gridSteps;
    const distance = radius * level / maxLevel;
    const outline = abilities.length > 2
      ? `<polygon points="${abilities.map((_, axis) => point(axis, distance).join(",")).join(" ")}"/>`
      : `<path d="M${centerX - 4},${centerY - distance}h8"/>`;
    return `${outline}<text x="${centerX - 9}" y="${centerY - distance}" text-anchor="end">L${level}</text>`;
  }).join("");
  const axes = abilities.map((ability, index) => {
    const [x, y] = point(index, radius);
    const [labelX, labelY] = point(index, radius + 16);
    const centered = Math.abs(labelX - centerX) < 1;
    const anchor = centered ? "middle" : labelX < centerX ? "end" : "start";
    const characters = Array.from(ability.name);
    const label = characters.length > 9 ? `${characters.slice(0, 8).join("")}…` : ability.name;
    return `<line x1="${centerX}" y1="${centerY}" x2="${x}" y2="${y}"/><text x="${labelX}" y="${labelY + (centered ? (labelY < centerY ? -6 : 6) : 0)}" text-anchor="${anchor}"><title>${esc(ability.name)}</title>${esc(label)}</text>`;
  }).join("");
  const values = abilities.map(({ level }, index) => point(index, radius * level / maxLevel));
  const dataPoints = values.map(([x, y], index) => {
    const { name: ability, level } = abilities[index];
    return `<circle cx="${x}" cy="${y}" r="4"><title>${esc(ability)} · L${level}</title></circle>`;
  }).join("");
  const shape = abilities.length > 2
    ? `<polygon points="${values.map((position) => position.join(",")).join(" ")}"/>`
    : `<polyline points="${values.length === 1 ? `${centerX},${centerY} ` : ""}${values.map((position) => position.join(",")).join(" ")}"/>`;

  return `<svg class="job-radar-chart" viewBox="0 0 444 328" role="img" aria-label="${esc(name)}雷达图">
    <desc>${abilities.map((ability) => `${esc(ability.name)} L${ability.level}`).join("，")}</desc>
    <g class="job-radar-grid">${grid}</g>
    <g class="job-radar-axes">${axes}</g>
    <g class="job-radar-values">${shape}${dataPoints}</g>
  </svg>`;
}

function jobRadarAbilities(items) {
  return items.map((item) => ({
    name: competencyName(item),
    level: Math.min(levelCodes.length, Math.max(1, Number(competencyLevel(item)) || 5)),
    category: competencyCategory(item)
  }));
}

function renderJobRadarCard(radar, index, requestedPage) {
  const name = radar.name || `胜任力雷达图${index + 1}`;
  const items = flattenCompetencies(radar.competencies);
  const abilities = jobRadarAbilities(items);
  const pageCount = Math.ceil(abilities.length / radarAbilityPageSize);
  const page = Math.min(requestedPage || 0, Math.max(0, pageCount - 1));
  const pageButton = (nextPage, label, text, disabled = false) => `<button type="button" class="page-button${nextPage === page ? " active" : ""}" data-action="job-radar-page" data-index="${index}" data-page="${nextPage}" aria-label="${label}" ${nextPage === page ? 'aria-current="page"' : ""} ${disabled ? "disabled" : ""}>${text}</button>`;
  const pageStart = page * radarAbilityPageSize;
  const rows = abilities.slice(pageStart, pageStart + radarAbilityPageSize);

  return `<section class="job-radar-card" aria-labelledby="job-radar-name-${index}">
    <div class="drawer-section-actions"><h3 id="job-radar-name-${index}" class="job-config-title">${esc(name)}</h3>
      <div class="drawer-section-toolbar">
        <button type="button" class="button" data-action="remove-radar" data-index="${index}">删除</button>
        <button type="button" class="button primary" data-action="job-edit-radar" data-index="${index}">编辑</button>
      </div>
    </div>
    ${abilities.length ? `<div class="job-radar-card-body">
      <div class="job-radar-chart-wrap">${renderJobRadarChart(name, abilities)}</div>
      <div class="job-radar-detail">
        <div class="table-wrap list-table-wrap">
          <table class="job-radar-table list-table" aria-label="${esc(name)}的胜任力明细" ${drawerTableAttrs("radarDetail")}>
            ${renderDrawerTableHead("radarDetail")}
            <tbody>${rows.map((item, offset) => {
              const abilityIndex = pageStart + offset;
              return `<tr><td title="${esc(item.name)}">${esc(item.name)}</td><td>${renderCompetencyEditorLevel(items[abilityIndex], abilityIndex, "radar-detail", index)}</td><td title="${esc(item.category)}">${esc(item.category)}</td></tr>`;
            }).join("")}</tbody>
          </table>
        </div>
        ${pageCount > 1 ? `<nav class="pagination job-radar-pagination" aria-label="${esc(name)}明细分页">
          ${pageButton(page - 1, "上一页", "‹", page === 0)}
          ${Array.from({ length: pageCount }, (_, number) => pageButton(number, `第 ${number + 1} 页`, number + 1)).join("")}
          ${pageButton(page + 1, "下一页", "›", page === pageCount - 1)}
        </nav>` : ""}
      </div>
    </div>` : '<div class="job-scope-empty">暂无胜任力</div>'}
  </section>`;
}

function renderCompetencyEditorLevel(item, index, type, radarIndex) {
  const actual = type === "person" || type === "person-requirement";
  const current = type === "person-requirement" ? "" : type === "person" ? personActualLevel(item)
    : type === "course" ? competencyLevel(item) : Number(competencyLevel(item)) || 5;
  const selectedLevel = Number(current);
  const legacyOption = validCompetencyLevel(selectedLevel)
    ? "" : `<option value="${esc(current)}" selected disabled>${esc(current || "—")}</option>`;
  const options = levelCodes.map((_, index) => {
    const level = index + 1;
    return `<option value="${level}"${level === selectedLevel ? " selected" : ""}>${level}</option>`;
  }).join("");
  return `<select class="select-field competency-editor-level" data-${type}-level="${esc(index)}" ${radarIndex === undefined ? "" : `data-radar-index="${radarIndex}"`} aria-label="${esc(competencyName(item))}的${actual ? "实际等级" : "等级"}">${legacyOption}${options}</select>`;
}

function renderCompetencyEditorTable(type, items) {
  const radar = type === "radarEditor";
  const rows = items.map((item, index) => {
    const name = competencyName(item);
    const category = competencyCategory(item);
    const remove = radar ? 'data-action="radar-remove-item"' : 'data-action="remove-drawer-competency" data-kind="__all__"';
    return `<tr>
      <td title="${esc(name)}">${esc(name)}</td>
      <td>${renderCompetencyEditorLevel(item, index, radar ? "radar" : "course")}</td>
      <td title="${esc(category)}">${esc(category)}</td>
      <td><button type="button" class="button ghost" ${remove} data-index="${index}">移除</button></td>
    </tr>`;
  }).join("");
  return `<div class="table-wrap list-table-wrap">
    <table class="radar-competency-table list-table" ${radar ? "" : 'aria-label="课程能力项"'} ${drawerTableAttrs(type)}>
      ${renderDrawerTableHead(type)}
      <tbody>${rows || '<tr><td colspan="4" class="empty">暂无数据</td></tr>'}</tbody>
    </table>
  </div>`;
}

function renderRadarFields(draft) {
  return `<div class="form-grid">
    <label class="form-label required" for="job-radar-name">雷达图名称</label>
    <div>
      <input id="job-radar-name" class="field" data-modal="radar-name" value="${esc(draft.name || "")}" placeholder="请输入雷达图名称" aria-describedby="job-radar-name-error" ${draft.invalidName ? 'aria-invalid="true"' : ""} required>
      <p id="job-radar-name-error" class="radar-name-error" role="alert" ${draft.invalidName ? "" : "hidden"}>请输入雷达图名称。</p>
    </div>
  </div>
  <div class="drawer-section-actions radar-selection-actions">
    <h3 class="job-config-title">选择胜任力</h3>
    <div class="drawer-section-toolbar">
      ${competencyShuttleButton("选择", "button")}
      <button type="button" class="button" data-action="radar-remove">移除</button>
    </div>
  </div>
  ${renderCompetencyEditorTable("radarEditor", draft.picked || [])}`;
}

function isSingleJobEdit(data) {
  return data?.type === "job" && Boolean(data.id) && !data.bulk;
}

function jobRadarCounts(radars) {
  return {
    radar: radars.length,
    competency: radars.reduce((sum, radar) => sum + flattenCompetencies(radar.competencies).length, 0)
  };
}

function unavailableJobRadarCounts(row) {
  const known = jobRadarCounts(row.radars || []);
  return {
    radar: Math.max(0, row.radar - known.radar),
    competency: Math.max(0, row.competency - known.competency)
  };
}

function renderConfigIdentity(title, fields, { action = "", details = "" } = {}) {
  const heading = `<h2 id="config-identity-title" class="job-config-title">${title}</h2>`;
  return `<section class="config-identity" aria-labelledby="config-identity-title">
    ${action ? `<div class="drawer-section-actions">${heading}${action}</div>` : heading}
    ${fields.length ? `<dl class="config-identity-fields">
      ${fields.map(([label, value]) => `<div><dt>${label}</dt><dd>${esc(value || "—")}</dd></div>`).join("")}
    </dl>` : details}
  </section>`;
}

function renderJobRadarConfiguration(data) {
  const radars = data.radars || [];
  const singleEdit = isSingleJobEdit(data);
  const original = singleEdit && !data.clearedRadars && jobs.find((row) => row.id === data.id);
  const unavailable = original && unavailableJobRadarCounts(original);
  const emptyLabel = unavailable?.radar > 0 || unavailable?.competency > 0 ? "暂无雷达图明细" : "暂无雷达图配置";
  return `<section class="job-radar-configuration" aria-labelledby="job-radar-title">
    <div class="drawer-section-actions">
      <h2 id="job-radar-title" class="job-config-title">雷达图配置</h2>
      <div class="toolbar">${button("新建胜任力雷达图", "job-new-radar", "button primary")}${button("清空能力胜任力雷达图", "job-clear-radar", "button")}${button("从模型库选择", "job-models", "button")}</div>
    </div>
    ${radars.map((radar, index) => renderJobRadarCard(radar, index, data.radarPages?.[index])).join("") || `<div class="job-scope-empty"><img src="./assets/shuttle-empty.svg" width="72" height="72" alt=""><span>${emptyLabel}</span></div>`}
  </section>`;
}

function renderJobDrawer(data) {
  const panel = data.panel || (data.bulk ? "radar" : "positions");
  const title = data.bulk ? "批量编辑岗位胜任力配置" : data.id ? "编辑岗位胜任力配置" : "新增岗位胜任力配置";
  const position = data.position;
  const content = isSingleJobEdit(data)
    ? `<div class="drawer-body job-config-layout config-single-layout" data-config-id="${esc(data.id)}">
      <div class="job-config-main">
        ${renderConfigIdentity("岗位信息", [["岗位名称", position.name], ["岗位类别", position.category], ["岗位编号", position.positionCode]])}
        ${renderJobRadarConfiguration(data)}
      </div>
    </div>`
    : `<div class="drawer-body job-config-layout">
      ${renderConfigNav("job", "岗位胜任力配置", [["positions", "岗位选择"], ["radar", "雷达图配置"]], panel)}
      <div class="job-config-main">${panel === "positions" ? renderJobScope(data) : renderJobRadarConfiguration(data)}</div>
    </div>`;
  return `<div class="drawer job-form-drawer">
    ${drawerHeader(title)}
    ${content}
    <div class="drawer-footer">${button("取消", "drawer-close", "button")}<button class="button primary" data-action="save-job" ${data.bulk && !data.dirty ? "disabled" : ""}>保存</button></div>
  </div>`;
}
function renderPersonIdentityTable(rows, bulk = false) {
  return `<table class="${bulk ? "job-scope-table person-scope-table" : "identity-table"} list-table" aria-label="人员清单" ${drawerTableAttrs("personIdentity")}>${renderDrawerTableHead("personIdentity")}<tbody>${rows.map((item) => `<tr><td>${esc(item.code || "")}</td><td>${esc(item.name || "")}</td><td>${esc(item.dept || "")}</td><td>${esc(item.position || "-")}</td><td><span class="status ${item.status === "冻结" ? "frozen" : "active"}">${esc(item.status || "激活")}</span></td></tr>`).join("")}</tbody></table>`;
}

function personSourceOptions() {
  const { personalRadar, otherSource } = savedSettings;
  return [...new Set([personalRadar.trim(), otherSource.trim()].filter(Boolean))];
}

function renderPersonSource(ability, personal, index) {
  const current = personal?.source || "";
  const sources = personSourceOptions();
  const options = sources.map((source) => `<option value="${esc(source)}"${source === current ? " selected" : ""}>${esc(source)}</option>`).join("");
  const legacy = current && !sources.includes(current) ? `<option value="${esc(current)}" selected disabled>${esc(current)}</option>` : "";
  const field = personal ? `data-person-source="${index}"` : `data-person-requirement-source="${esc(competencyKey(ability))}"`;
  return `<select class="select-field person-source-select" ${field} aria-label="${esc(competencyName(ability))}的来源"><option value="">—</option>${legacy}${options}</select>`;
}

function renderPersonBulkCompetencies(items) {
  const competencyRows = items.length ? items.map((item, index) => {
    const name = esc(competencyName(item));
    const category = esc(competencyCategory(item));
    return `<tr><td title="${name}"><strong>${name}</strong></td><td title="${category}">${category}</td><td>${renderCompetencyEditorLevel(item, index, "person")}</td><td>${esc(item.score ?? "")}</td><td>${renderPersonSource(item, item, index)}</td><td><button class="button ghost" data-action="remove-drawer-competency" data-kind="__all__" data-index="${index}">删除</button></td></tr>`;
  }).join("") : '<tr><td colspan="6" class="empty competency-empty"><strong>暂无胜任力</strong></td></tr>';
  const table = `<div class="table-wrap list-table-wrap competency-table-wrap"><table class="competency-table list-table" ${drawerTableAttrs("personCompetency")}>${renderDrawerTableHead("personCompetency")}<tbody>${competencyRows}</tbody></table></div>`;
  return `<section aria-labelledby="person-competency-title">
    <div class="drawer-section-actions">
      <h2 id="person-competency-title" class="job-config-title">胜任力配置</h2>
      ${competencyShuttleButton("添加胜任力", "button primary")}
    </div>
    ${table}
  </section>`;
}

function personForDrawer(data) {
  return data.id ? people.find((person) => person.id === data.id) : data.selectedPerson;
}

function configuredJobsForPerson(person) {
  if (person.positionCode) return jobs.filter((job) => job.positionCode === person.positionCode);
  const position = person.position?.trim();
  if (!position || position === "-") return [];
  const qualified = jobs.filter((job) => `${job.category}.${job.name}` === position);
  if (qualified.length) return qualified;
  const name = position.split(".").at(-1);
  const matches = jobs.filter((job) => job.name === name);
  return new Set(matches.map((job) => job.positionCode || job.category)).size === 1 ? matches : [];
}

function personJobRequirements(person) {
  const requirements = new Map();
  for (const job of configuredJobsForPerson(person)) {
    for (const radar of job.radars || []) {
      for (const item of flattenCompetencies(radar.competencies)) {
        const key = competencyKey(item);
        const requirement = requirements.get(key) || { item, levels: new Set() };
        const level = competencyLevel(item);
        if (level) requirement.levels.add(String(level));
        requirements.set(key, requirement);
      }
    }
  }
  return requirements;
}

const noJobRequirementsMessage = "当前岗位尚未配置胜任力要求。";

function clearJobRequirementNotice() {
  if (state.toast !== noJobRequirementsMessage) return;
  state.toast = "";
  clearTimeout(toastTimer);
}

function personActualLevel(item) {
  const score = item?.score;
  return item?.actualLevel ?? (score != null && score !== "" ? competencyLevel(item) : "");
}

function renderPersonAbilityComparison(person, items, requirements) {
  const personalRows = items.map((item, index) => ({ ability: item, personal: item, index }));
  const byKey = new Map(personalRows.map((row) => [competencyKey(row.ability), row]));
  const requiredRows = requirements ? [...requirements].map(([key, { item }]) => byKey.get(key) || { ability: item }) : [];
  const positionRequirements = requirements ?? (person && items.length ? personJobRequirements(person) : new Map());
  const shown = new Set(requiredRows);
  const records = [...requiredRows, ...personalRows.filter((row) => !shown.has(row))];
  const rows = records.map(({ ability, personal, index }) => {
    const name = competencyName(ability);
    const category = competencyCategory(ability);
    const key = competencyKey(ability);
    const required = [...(requirements?.get(key)?.levels || [])].join("、");
    const requiredText = required || (person && !positionRequirements.has(key) ? "- -" : "—");
    const score = personal?.score;
    return `<tr>
      <td title="${esc(name)}">${esc(name)}</td>
      <td title="${esc(category)}">${esc(category)}</td>
      <td title="${esc(required)}">${esc(requiredText)}</td>
      <td>${personal ? renderCompetencyEditorLevel(personal, index, "person") : renderCompetencyEditorLevel(ability, key, "person-requirement")}</td>
      <td>${esc(score == null || score === "" ? "—" : score)}</td>
      <td>${renderPersonSource(ability, personal, index)}</td>
      <td>${personal ? `<button type="button" class="button ghost" data-action="remove-drawer-competency" data-kind="__all__" data-index="${index}" aria-label="移除${esc(name)}">移除</button>` : "—"}</td>
    </tr>`;
  }).join("");
  return `<section aria-labelledby="person-ability-title">
    <div class="drawer-section-actions">
      <h2 id="person-ability-title" class="job-config-title">岗位要求与人员胜任力</h2>
      <div class="drawer-section-toolbar">
        <button type="button" class="button" data-action="person-fetch-job-requirements" ${person ? "" : "disabled"}>获取岗位要求</button>
        ${competencyShuttleButton("添加其他胜任力", "button primary")}
      </div>
    </div>
    <div class="table-wrap list-table-wrap competency-table-wrap">
      <table class="competency-table person-ability-table list-table" aria-labelledby="person-ability-title" ${drawerTableAttrs("personAbility")}>
        ${renderDrawerTableHead("personAbility")}
        <tbody>${rows || '<tr><td colspan="7" class="empty competency-empty">暂无胜任力明细</td></tr>'}</tbody>
      </table>
    </div>
  </section>`;
}

function personScopePage(data) {
  const selected = new Set(data.selectedIds);
  return scopePage(people.filter((item) => selected.has(item.id)), data.personPageSize, data.personPage);
}

function renderPersonScope(data) {
  const pagination = personScopePage(data);
  return `<section class="person-scope-list" aria-labelledby="person-scope-title">
    <h2 id="person-scope-title" class="job-config-title">已选人员</h2>
    <div class="job-scope-table-wrap list-table-wrap">${renderPersonIdentityTable(pagination.visible, true)}</div>
    <div class="job-scope-footer person-scope-footer">${renderScopePagination("person", "人员清单", pagination)}</div>
  </section>`;
}

function renderPersonBulkDrawer(data) {
  const panel = data.panel || "competencies";
  return `<div class="drawer person-bulk-drawer">
    ${drawerHeader("批量编辑人员胜任力配置")}
    <div class="drawer-body job-config-layout">
      ${renderConfigNav("person", "人员胜任力配置", [["people", "人员选择"], ["competencies", "胜任力配置"]], panel)}
      <div class="job-config-main">${panel === "people" ? renderPersonScope(data) : renderPersonBulkCompetencies(flattenCompetencies(data.competencies))}</div>
    </div>
    <div class="drawer-footer">${button("取消", "drawer-close", "button")}<button class="button primary" data-action="save-person" ${data.dirty ? "" : "disabled"}>保存</button></div>
  </div>`;
}

function renderPersonDrawer(data = {}) {
  if (data.bulk) return renderPersonBulkDrawer(data);
  const row = people.find((x) => x.id === data.id);
  const items = flattenCompetencies(data.competencies);
  if (row) return `<div class="drawer person-form-drawer person-single-drawer">
    ${drawerHeader("编辑人员胜任力配置")}
    <div class="drawer-body job-config-layout config-single-layout" data-config-id="${esc(data.id)}">
      <div class="job-config-main">
        ${renderConfigIdentity("人员信息", [["姓名", row.name], ["工号", row.code], ["部门", row.dept], ["岗位", row.position], ["状态", row.status]])}
        ${renderPersonAbilityComparison(row, items, data.jobRequirements)}
      </div>
    </div>
    <div class="drawer-footer">${button("取消", "drawer-close", "button")}${button("保存", "save-person", "button primary")}</div>
  </div>`;
  const person = data.selectedPerson;
  const selectPerson = '<button id="person-select-trigger" class="button primary" type="button" data-action="person-select" aria-haspopup="dialog">选择人员</button>';
  const identity = person ? `<div class="toolbar">${selectPerson}</div><div class="table-wrap list-table-wrap">${renderPersonIdentityTable([person])}</div>` : selectPerson;
  return `<div class="drawer person-form-drawer">
    ${drawerHeader("新增人员")}
    <div class="drawer-body drawer-form-body">
      <div class="drawer-form-content">
        <section class="drawer-section person-identity-section">${identity}</section>
        ${renderPersonAbilityComparison(person, items, data.jobRequirements)}
      </div>
    </div>
    <div class="drawer-footer">${button("取消", "drawer-close", "button")}<button class="button primary" data-action="save-person">保存</button></div>
  </div>`;
}
function renderCourseDrawer(data = {}) {
  const row = courseRows.find((x) => x.id === data.id) || {};
  const creating = !data.id && !data.bulk;
  const selectedCourses = data.bulk ? (data.selectedIds || []).map((id) => courseRows.find((item) => item.id === id)).filter(Boolean)
    : data.id ? (row.name ? [row] : []) : data.selectedCourses || [];
  const courseTrigger = creating ? '<button id="course-select-trigger" type="button" class="button primary" data-action="course-select" aria-haspopup="dialog">选择课程</button>' : "";
  const [course] = selectedCourses;
  const fields = !creating && selectedCourses.length === 1 ? [["课程名称", course.name], ["课程编号", course.code]] : [];
  const columns = creating ? Object.keys(listColumnLayout.courseIdentity) : ["课程编号", "课程名称"];
  const courseList = selectedCourses.length && !fields.length ? `<div class="table-wrap list-table-wrap">
    <table class="identity-table list-table" aria-label="已选课程" ${drawerTableAttrs("courseIdentity", columns)}>
      ${renderDrawerTableHead("courseIdentity", columns)}
      <tbody>${selectedCourses.map((item) => `<tr>
        <td>${esc(item.code || "")}</td>
        <td title="${esc(item.name || "")}">${esc(item.name || "")}</td>
        ${creating ? `<td><button type="button" class="button ghost" data-action="course-scope-remove" data-id="${esc(item.id)}" aria-label="移除${esc(item.name)}">移除</button></td>` : ""}
      </tr>`).join("")}</tbody>
    </table>
  </div>` : "";
  const items = flattenCompetencies(data.competencies);
  return `<div class="drawer course-form-drawer ${data.bulk ? "bulk-edit-drawer" : ""}">
    ${drawerHeader(data.bulk ? "批量编辑课程胜任力配置" : data.id ? "编辑课程胜任力配置" : "新增课程")}
    <div class="drawer-body drawer-form-body">
      <div class="drawer-form-content">
        ${renderConfigIdentity("课程信息", fields, { action: courseTrigger, details: courseList })}
        <section aria-labelledby="course-ability-title">
          <div class="drawer-section-actions">
            <h2 id="course-ability-title" class="job-config-title">课程能力项</h2>
            ${competencyShuttleButton("关联胜任力", "button primary")}
          </div>
          ${renderCompetencyEditorTable("courseEditor", items)}
        </section>
      </div>
    </div>
    <div class="drawer-footer">${button("取消", "drawer-close", "button")}<button class="button primary" data-action="save-course" ${data.bulk && !data.dirty ? "disabled" : ""}>保存</button></div>
  </div>`;
}
function renderModelDrawer(data = {}) {
  const creating = !data.id;
  const row = modelRows.find((x) => x.id === data.id) || {};
  const categories = [...new Set(["高层管理类", "市场类", "销售类", "生产类", "研发类", "监察与法务人员", "行政人事", "办公室人员", "前台人员", ...modelRows.map((item) => item.category).filter(Boolean)])];
  const items = flattenCompetencies(data.competencies ?? row.competencies);
  const categoriesSummary = competencySummary(items);
  const categoryTags = categoriesSummary.map(([name, count]) => `<span class="category-chip"><span>${esc(name)}</span><b>${count}</b></span>`).join("");
  const competencyRows = items.length ? items.map((item, index) => {
    const category = esc(competencyCategory(item));
    return `<tr><td><strong>${esc(competencyName(item))}</strong></td><td title="${category}">${category}</td><td>${esc(competencyLevel(item))}</td><td>${esc(item.weight ? `${item.weight}%` : "—")}</td><td>${item.required ? "是" : "否"}</td><td><button class="button ghost" data-action="remove-drawer-competency" data-kind="__all__" data-index="${index}">删除</button></td></tr>`;
  }).join("") : '<tr><td colspan="6" class="empty competency-empty"><strong>暂未配置胜任力</strong></td></tr>';
  const competencyTable = `<section class="drawer-section model-competency-section">
    <div class="drawer-section-actions">
      <h2 class="job-config-title">${creating ? "配置模型胜任力" : "能力胜任力模型配置"}</h2>
      ${competencyShuttleButton("选择胜任力", "button primary")}
    </div>
    ${categoryTags ? `<div class="competency-summary">${categoryTags}</div>` : ""}
    <div class="table-wrap list-table-wrap competency-table-wrap">
      <table class="competency-table list-table" ${drawerTableAttrs("modelCompetency")}>${renderDrawerTableHead("modelCompetency")}<tbody>${competencyRows}</tbody></table>
    </div>
  </section>`;
  const basicHeading = '<div class="drawer-section-title">模型基本信息</div>';
  const industries = ["教育/培训", "互联网", "制造业"];
  return `<div class="drawer model-form-drawer ${creating ? "model-create-drawer" : ""}">${drawerHeader(creating ? "" : "编辑胜任力模型")}<div class="drawer-body drawer-form-body"><div class="drawer-form-content"><section class="drawer-section">${basicHeading}<div class="form-grid"><label class="form-label required">名称</label><input class="field" data-drawer="model-name" placeholder="请输入" value="${esc(data.name ?? row.name ?? "")}"><label class="form-label required">模型类别</label><select class="select-field" data-drawer="model-category"><option value="">请选择</option>${categories.map((x) => `<option ${(data.category ?? row.category) === x ? "selected" : ""}>${x}</option>`).join("")}</select><label class="form-label">适用行业</label><select class="select-field" data-drawer="model-industry">${industries.map((x) => `<option ${row.industry === x ? "selected" : ""}>${x}</option>`).join("")}</select><label class="form-label">模型描述</label><textarea class="textarea-field" placeholder="请输入" data-drawer="model-description">${esc(data.description ?? row.description ?? "")}</textarea></div></section>${competencyTable}</div></div><div class="drawer-footer">${button("取消", "drawer-close", "button")}${button("确定", "save-model", "button primary")}</div></div>`;
}
function normalizeDictionaryLevels(levels = []) {
  return Array.from({ length: 5 }, (_, index) => ({
    description: levels[index]?.description || "",
    behavior: levels[index]?.behavior || ""
  }));
}
function renderDictionaryDrawer(data = {}) {
  const row = dictRows.find((x) => x.id === data.id) || {};
  const levelIndex = data.levelIndex || 0;
  const levels = data.levels || normalizeDictionaryLevels(row.levels);
  const level = levels[levelIndex] || {};
  const name = data.name ?? row.name ?? "";
  const category = data.category ?? row.category ?? "";
  const categories = [...new Set(["行业知识", "通用素养", "通用能力", "管理能力", "产品能力", "测试能力", ...dictRows.map((item) => item.category).filter(Boolean)])];
  const dimension = data.dimension ?? row.dimension ?? "";
  const definition = data.definition ?? row.definition ?? "";
  return `<div class="drawer dictionary-drawer">${drawerHeader(data.id ? `编辑-${name}` : "新增胜任力")}<div class="drawer-body drawer-form-body"><div class="drawer-form-content"><section class="drawer-section"><div class="drawer-section-title">基本信息</div><div class="form-grid"><label class="form-label required">名称</label><input class="field" data-drawer="dict-name" placeholder="请输入" value="${esc(name)}"><label class="form-label required">类别</label><select class="select-field" data-drawer="dict-category"><option value="">请选择</option>${categories.map((x) => `<option ${category === x ? "selected" : ""}>${x}</option>`).join("")}</select><label class="form-label required">维度</label><select class="select-field" data-drawer="dict-dimension"><option value="">请选择</option>${["专业技能", "AI素养", "人机协同"].map((x) => `<option ${dimension === x ? "selected" : ""}>${x}</option>`).join("")}</select><label class="form-label">定义</label><textarea class="textarea-field" placeholder="请输入" data-drawer="dict-definition" disabled>${esc(definition)}</textarea></div></section><section class="drawer-section"><div class="drawer-section-title">等级描述</div><div class="level-tabs"><div class="level-tab-list">${[1,2,3,4,5].map((n, i) => `<button class="level-tab ${i === levelIndex ? "active" : ""}" data-action="level-tab" data-level-index="${i}">等级${["一","二","三","四","五"][i]}</button>`).join("")}</div><div class="level-content"><label>分级描述</label><textarea class="textarea-field" placeholder="请输入" data-drawer="dict-level-description">${esc(level.description || "")}</textarea><label>行为表现</label><textarea class="textarea-field" placeholder="请输入" data-drawer="dict-level-behavior">${esc(level.behavior || "")}</textarea></div></div></section></div></div><div class="drawer-footer">${button("取 消", "drawer-close", "button")}${button("确 认", "save-dictionary", "button primary")}</div></div>`;
}
function renderDrawer() { if (!state.drawer) return ""; let content = state.drawer.type === "job" ? renderJobDrawer(state.drawer) : state.drawer.type === "person" ? renderPersonDrawer(state.drawer) : state.drawer.type === "course" ? renderCourseDrawer(state.drawer) : state.drawer.type === "model" ? renderModelDrawer(state.drawer) : renderDictionaryDrawer(state.drawer); return `<div class="overlay" data-action="drawer-close"></div>${content}`; }

function renderTreeSettingsDrawer(kind) {
  const set = treeSets[kind];
  const nodes = kind === "model" ? set.nodes : set.groups;
  const branch = (item) => {
    const node = typeof item === "string" ? { name: item, children: [] } : item;
    const children = node.children || [];
    return `<li class="tree-item"><div class="tree-node-line"><span class="caret${children.length ? " open" : ""}"></span><span class="${children.length ? "folder" : "leaf"}"></span><span>${esc(node.name)}</span></div>${children.length ? `<ul>${children.map((child) => branch(child)).join("")}</ul>` : ""}</li>`;
  };
  return `<div class="modal-drawer-overlay" data-action="modal-close"></div><aside class="drawer modal-drawer tree-settings-drawer"><div class="drawer-header"><span>设置</span>${button("×", "modal-close", "drawer-close")}</div><div class="drawer-body"><div class="tree-search"><input class="field" data-tree-search placeholder="请输入关键字"></div><ul class="tree"><li class="tree-item"><div class="tree-node-line"><span class="caret open"></span><span class="folder"></span><span>全部</span></div></li>${nodes.map((node) => branch(node)).join("")}</ul></div></aside>`;
}

function jobPositionFor(row) {
  const known = jobDirectory.find((position) => row.positionCode ? position.positionCode === row.positionCode : position.name === row.name);
  return known || { positionCode: row.positionCode || `GW-${row.id.slice(4)}`, name: row.name, category: row.category, department: row.department || "tdl" };
}

function isShuttlePicker(modal) {
  return modal?.type === "job-picker" || modal?.type === "competency-shuttle" || modal?.type === "person-shuttle" || modal?.type === "course-shuttle";
}

function shuttleItemKey(row) {
  return row.positionCode ?? row.key;
}

function competencyCategories(abilities) {
  const groups = [["all", "全部"]];
  const append = (nodes, parent) => nodes.forEach((node, index) => {
    const { name, children = [] } = typeof node === "string" ? { name: node } : node;
    const path = `${parent}/${index}`;
    groups.push([path, name]);
    append(children, path);
  });
  append(treeSets.dictionary.groups, "all");
  const known = new Set(groups.map(([, name]) => name));
  const extra = [...new Set(abilities.map((item) => item.category))].filter((name) => !known.has(name));
  extra.forEach((name, index) => groups.push([`all/extra-${index}`, name]));
  return groups;
}

function competencyShuttleItem(value, includeLevel) {
  const name = competencyName(value);
  const category = competencyCategory(value);
  const key = includeLevel ? JSON.stringify([name, category, Number(competencyLevel(value)) || 5]) : competencyKey(value);
  return { key, name, category, value };
}

function matchesShuttleQuery(query, ...fields) {
  return fields.some((value) => String(value).toLowerCase().includes(query));
}

function shuttleAvailable(picker) {
  const pickedKeys = new Set(picker.picked.map(shuttleItemKey));
  if (picker.type === "course-shuttle") {
    return picker.courses.filter((course) => {
      const matchesGroup = course.group === picker.group || (picker.includeChildren && course.group.startsWith(`${picker.group}/`));
      const matchesQuery = matchesShuttleQuery(picker.query, course.code, course.name, ...course.tags);
      return matchesGroup && matchesQuery && !pickedKeys.has(course.key);
    });
  }
  if (picker.type === "person-shuttle") {
    return picker.people.filter((person) =>
      (picker.group === "all" || person.group === picker.group) &&
      matchesShuttleQuery(picker.query, person.code, person.name) &&
      !pickedKeys.has(person.key));
  }
  if (picker.type === "competency-shuttle") {
    const categories = new Set(picker.groups.filter(([path]) => path === picker.group || path.startsWith(`${picker.group}/`)).map(([, name]) => name));
    const occupied = picker.courseTags ? new Set(picker.picked.map((row) => competencyKey(row.value))) : pickedKeys;
    return picker.abilities.filter((item) =>
      (picker.group === "all" || categories.has(item.category)) &&
      matchesShuttleQuery(picker.query, item.name) && !occupied.has(item.key));
  }
  return picker.positions.filter((position) => {
    const matchesDepartment = position.department === picker.group || (picker.includeChildren && position.department.startsWith(`${picker.group}/`));
    const matchesQuery = matchesShuttleQuery(picker.query, position.positionCode, position.name, position.category);
    return matchesDepartment && matchesQuery && !pickedKeys.has(position.positionCode);
  });
}

function shuttlePage(picker, side) {
  const rows = side === "selected" ? picker.picked : shuttleAvailable(picker);
  return scopePage(rows, picker.sizes[side], picker.pages[side]);
}

function renderShuttleTree(picker, emptyText) {
  const search = picker.groupSearch.trim().toLowerCase();
  const matches = search ? picker.groups.filter(([, name]) => name.toLowerCase().includes(search)).map(([id]) => id) : [];
  const children = (id) => picker.groups.filter(([path]) => path.slice(0, Math.max(0, path.lastIndexOf("/"))) === id);
  const branch = (parent) => children(parent).filter(([id]) => !search || matches.some((match) => match === id || match.startsWith(`${id}/`) || id.startsWith(`${match}/`))).map(([id, name]) => {
    const hasChildren = children(id).length > 0;
    const expanded = hasChildren && (search || !picker.collapsed.has(id));
    return `<li><div class="job-department-row${id === picker.group ? " active" : ""}">
      ${hasChildren ? `<button id="job-dept-toggle-${id}" type="button" class="job-department-toggle" data-action="job-picker-toggle" data-department="${id}" aria-label="${expanded ? "折叠" : "展开"}${esc(name)}" aria-expanded="${Boolean(expanded)}" ${search ? "disabled" : ""}>${expanded ? "▾" : "▸"}</button>` : '<span class="job-department-toggle" aria-hidden="true"></span>'}
      <button id="job-dept-${id}" type="button" class="job-department-name" data-action="job-picker-department" data-department="${id}" aria-pressed="${id === picker.group}" title="${esc(name)}"><i class="job-department-icon${hasChildren ? " folder" : ""}" aria-hidden="true"></i><span>${esc(name)}</span></button>
    </div>${expanded ? `<ul>${branch(id)}</ul>` : ""}</li>`;
  }).join("");
  return branch("") || `<li class="job-department-empty">${emptyText}</li>`;
}

function renderShuttleTransferButton(id, label, side, scope, enabled, variant = "primary") {
  return `<button id="${id}" type="button" class="button ${variant}" data-action="job-picker-transfer" data-side="${side}" data-scope="${scope}" ${enabled ? "" : "disabled"}>${label}</button>`;
}

function renderShuttleTransferControls(picker, available, selected) {
  return `<div class="job-picker-transfer" aria-label="移动${picker.noun}">
    <div>
      ${renderShuttleTransferButton("job-move-in", "移入 ›", "available", "checked", picker.checked.available.size)}
      ${renderShuttleTransferButton("job-move-out", "‹ 移出", "selected", "checked", picker.checked.selected.size)}
    </div>
    ${picker.multiple ? `<div>
      ${renderShuttleTransferButton("job-page-in", "本页 »", "available", "page", available.visible.length)}
      ${renderShuttleTransferButton("job-page-out", "« 本页", "selected", "page", selected.visible.length)}
    </div>` : ""}
  </div>`;
}

function renderShuttlePagination(side, panelName, { rows, size, page, pages }) {
  const hasRows = rows.length > 0;
  return `<nav class="job-picker-pagination" aria-label="${panelName}分页">
    <select id="job-page-size-${side}" class="select-field" data-job-size="${side}" aria-label="${panelName}每页条数">${[10, 20, 50].map((value) => `<option value="${value}" ${size === value ? "selected" : ""}>${value}条/页</option>`).join("")}</select>
    <div class="job-page-navigation">
      <button id="job-prev-${side}" type="button" class="job-page-button" data-action="job-picker-page" data-side="${side}" data-delta="-1" aria-label="${panelName}上一页" ${page <= 1 ? "disabled" : ""}>‹</button>
      <span class="job-page-count"><span class="job-page-current">${hasRows ? page : 0}</span> / ${hasRows ? pages : 0}</span>
      <button id="job-next-${side}" type="button" class="job-page-button" data-action="job-picker-page" data-side="${side}" data-delta="1" aria-label="${panelName}下一页" ${page >= pages ? "disabled" : ""}>›</button>
    </div>
  </nav>`;
}

function renderShuttleEmpty(message) {
  return `<div class="job-picker-empty"><img src="./assets/shuttle-empty.svg" width="80" height="80" alt=""><span>${message}</span></div>`;
}

function renderShuttleTable(picker, side, result) {
  const available = side === "available";
  const competency = picker.type === "competency-shuttle";
  const person = picker.type === "person-shuttle";
  const course = picker.type === "course-shuttle";
  const { noun } = picker;
  const panelName = `${available ? "待选" : "已选"}${noun}`;
  const title = person || course ? panelName : available ? "待选区" : "已选择";
  const courseColumns = [["课程名称", "name"], ["学时", "hours", "course-col-number"], ["学分", "credits", "course-col-number"]];
  if (available) courseColumns.push(["有效期", "validUntil", "course-col-validity"]);
  const columns = person
    ? [["工号", "code", "job-col-code"], ["姓名", "name"], ...(available ? [["部门", "dept", "job-col-department"]] : [])]
    : competency
      ? [["能力名称", "name"]]
      : course ? courseColumns : [["岗位编号", "positionCode", "job-col-code"], ["岗位名称", "name"], ["岗位类别", "category", "job-col-category"]];
  const multiple = !available || picker.multiple;
  const checked = picker.checked[side];
  const count = result.visible.filter((row) => checked.has(shuttleItemKey(row))).length;
  const rows = result.visible.map((row) => {
    const key = shuttleItemKey(row);
    const inputId = `job-${side}-${encodeURIComponent(key)}`;
    const cells = columns.map(([, field]) => {
      const value = row[field] ?? (course ? "—" : "");
      const title = field === "name" && competency ? `${value} · ${row.category}`
        : field === "name" && course && row.code ? `${value} · ${row.code}` : value;
      const text = field === "category" ? value.split(".").at(-1) : value;
      const content = field === "name" ? `<label for="${esc(inputId)}">${esc(text)}</label>` : esc(text);
      return `<td title="${esc(title)}">${content}</td>`;
    }).join("");
    return `<tr class="${checked.has(key) ? "marked" : ""}">
      <td><input id="${esc(inputId)}" type="${multiple ? "checkbox" : "radio"}" name="job-position-${side}" data-job-check="${side}" value="${esc(key)}" aria-label="勾选${esc(row.name)}" ${checked.has(key) ? "checked" : ""}></td>
      ${cells}
    </tr>`;
  }).join("");
  return `<section class="job-picker-pane job-picker-${side}" aria-labelledby="job-${side}-title">
    <div class="job-picker-pane-title"><h3 id="job-${side}-title">${title}<span>（${result.rows.length}）</span></h3>
      ${!available && (course || competency) ? `<div class="job-picker-pane-actions">
        ${course ? '<button id="course-shuttle-import" type="button" class="button ghost" data-action="job-picker-import-courses" title="导入 CSV 或 TXT，首列填写课程编号">导入课程</button>' : ""}
        ${renderShuttleTransferButton("job-clear-selected", "移除全部", "selected", "all", result.rows.length, "ghost")}
      </div>` : ""}
    </div>
    ${course && !available && picker.importMessage ? `<p class="course-shuttle-status" role="status">${esc(picker.importMessage)}</p>` : ""}
    <div class="job-picker-table-wrap" data-job-scroll="${side}">
      <table aria-labelledby="job-${side}-title"><colgroup><col class="job-col-check">${columns.map(([, , className]) => className ? `<col class="${className}">` : "<col>").join("")}</colgroup>
        <thead><tr><th scope="col">${multiple ? `<input id="job-all-${side}" type="checkbox" data-job-check-all="${side}" aria-label="全选本页${panelName}" ${count > 0 && count === result.visible.length ? "checked" : ""} ${count > 0 && count < result.visible.length ? "data-job-partial" : ""} ${result.visible.length ? "" : "disabled"}>` : ""}</th>${columns.map(([label]) => `<th scope="col">${label}</th>`).join("")}</tr></thead>
        <tbody>${rows}</tbody></table>
      ${result.rows.length ? "" : renderShuttleEmpty(`${available ? "暂无符合条件的" : "暂无已选"}${noun}`)}
    </div>
    ${renderShuttlePagination(side, panelName, result)}
  </section>`;
}

function renderShuttlePicker(picker) {
  const competency = picker.type === "competency-shuttle";
  const course = picker.type === "course-shuttle";
  const available = shuttlePage(picker, "available");
  const selected = shuttlePage(picker, "selected");
  const title = course ? "添加课程" : `选择${picker.noun}`;
  const canConfirm = competency || picker.allowEmpty || picker.picked.length;
  const groupTitle = course ? "课程分类" : competency ? "能力指标" : "部门";
  const groupSearch = course ? "搜索课程分类" : competency ? "搜索能力类别" : "搜索部门";
  const includeChildrenLabel = course ? "包含子类" : "包含子部门";
  const { queryLabel } = picker;
  return `<aside class="drawer modal-drawer job-picker-drawer${competency ? " competency-shuttle-drawer" : ""}${course ? " course-shuttle-drawer" : ""}" role="dialog" aria-modal="true" aria-labelledby="job-picker-title">
    <header class="drawer-header"><h2 id="job-picker-title" tabindex="-1">${title}</h2><button id="job-picker-close" class="drawer-close" type="button" data-action="job-picker-close" aria-label="关闭${picker.noun}选择">×</button></header>
    <div class="drawer-body job-picker-body">
      <section class="job-picker-pane job-picker-departments" aria-labelledby="job-department-title">
        <div class="job-picker-pane-title"><h3 id="job-department-title">${groupTitle}</h3>${picker.includeChildren !== undefined ? `<label class="job-include-children"><input id="job-picker-children" type="checkbox" data-job-children ${picker.includeChildren ? "checked" : ""}>${includeChildrenLabel}</label>` : ""}</div>
        <div class="job-department-search"><input id="job-department-search" class="field" type="search" data-job-department-search aria-label="${groupSearch}" placeholder="${groupSearch}" autocomplete="off" value="${esc(picker.groupSearch)}"></div>
        <ul class="job-department-list" data-job-scroll="departments">${renderShuttleTree(picker, `未找到${competency ? "能力类别" : groupTitle}`)}</ul>
      </section>
      <form class="job-picker-search" data-job-keyword-search>
        <input id="job-picker-query" class="field" type="search" data-job-keyword aria-label="${queryLabel}" placeholder="${queryLabel}" autocomplete="off" spellcheck="false" value="${esc(picker.queryText)}">
        <button id="job-picker-query-button" type="submit" class="button primary">查询</button>
      </form>
      ${renderShuttleTable(picker, "available", available)}
      ${renderShuttleTransferControls(picker, available, selected)}
      ${renderShuttleTable(picker, "selected", selected)}
    </div>
    <footer class="drawer-footer"><button id="job-picker-cancel" type="button" class="button" data-action="job-picker-close">取消</button><button id="job-picker-confirm" type="button" class="button primary" data-action="job-picker-confirm" ${canConfirm ? "" : "disabled"}>确定</button></footer>
  </aside>`;
}

function openShuttlePicker(config) {
  state.modal = {
    queryText: "", query: "", groupSearch: "",
    pages: { available: 1, selected: 1 }, sizes: { available: 20, selected: 20 },
    checked: { available: new Set(), selected: new Set() }, ...config
  };
  render();
  $("#job-picker-title").focus({ preventScroll: true });
}

const jobSelectionLimit = 100;
const jobSelectionLimitMessage = `单次最多选择 ${jobSelectionLimit} 个岗位。`;

function openJobPicker() {
  const positions = new Map(jobDirectory.map((position) => [position.positionCode, position]));
  jobs.map(jobPositionFor).forEach((position) => positions.set(position.positionCode, position));
  openShuttlePicker({
    type: "job-picker", noun: "岗位", queryLabel: "搜索岗位编号、名称或类别", trigger: "#job-position-trigger",
    multiple: !state.drawer.id, positions: [...positions.values()], picked: [...(state.drawer.positions || [])],
    groups: jobDepartments, group: "tdl", includeChildren: true, collapsed: new Set(["tdl/sales"])
  });
}

function openCourseShuttle() {
  const courses = courseRows.map((row) => ({
    key: row.code || row.id,
    value: row,
    name: row.name,
    code: row.code,
    group: row.group || "all/other",
    tags: row.tags || [],
    hours: row.hours,
    credits: row.credits,
    validUntil: row.validUntil
  }));
  const selectedKeys = new Set((state.drawer.selectedCourses || []).map((row) => row.code || row.id));
  const catalog = [...new Map(courses.map((course) => [course.key, course])).values()];
  openShuttlePicker({
    type: "course-shuttle", noun: "课程", queryLabel: "搜索课程编号、名称或标签", trigger: "#course-select-trigger",
    courses: catalog, picked: catalog.filter((course) => selectedKeys.has(course.key)), multiple: true, allowEmpty: true,
    groups: courseGroups, group: "all", includeChildren: true, collapsed: new Set()
  });
}

function importCourseSelection(text, picker) {
  const codes = new Set(text.split(/\r?\n/).map((line) => line.split(/[,\t]/, 1)[0].trim().replace(/^"|"$/g, "").toLowerCase()).filter(Boolean));
  ["课程编号", "课程编码", "code"].forEach((header) => codes.delete(header));
  const selected = new Set(picker.picked.map(shuttleItemKey));
  const matches = picker.courses.filter((course) => course.code && codes.has(course.code.toLowerCase()));
  const missing = codes.size - new Set(matches.map((course) => course.code.toLowerCase())).size;
  const added = matches.filter((course) => !selected.has(course.key));
  picker.picked.push(...added);
  picker.checked.available.clear();
  picker.pages.available = shuttlePage(picker, "available").page;
  picker.importMessage = codes.size
    ? `已移入 ${added.length} 门课程${missing ? `，${missing} 个编号未找到` : ""}`
    : "文件中没有课程编号";
}

function competencyShuttleButton(label, className, context = "__all__", accessibleName = label) {
  return `<button id="competency-shuttle-trigger-${esc(context)}" type="button" class="${className}" data-action="competency-shuttle-open" data-kind="${esc(context)}" aria-haspopup="dialog" aria-label="${esc(accessibleName)}">${label}</button>`;
}

function openCompetencyShuttle(button) {
  const context = button.dataset.kind;
  const returnModal = state.modal?.type === "radar" ? state.modal : null;
  const { type, bulk } = state.drawer;
  const courseTags = type === "course";
  const person = type === "person" && !bulk ? personForDrawer(state.drawer) : null;
  const requirements = person ? personJobRequirements(person) : new Map();
  const source = returnModal ? returnModal.picked : context === "__all__"
    ? state.drawer.competencies : state.drawer.competencies?.[context];
  const items = flattenCompetencies(source);
  const retained = items.filter((item) => requirements.has(competencyKey(item)));
  const values = items.filter((item) => !requirements.has(competencyKey(item)));
  const toShuttleItem = (item) => competencyShuttleItem(item, !returnModal && !courseTags && !(type === "person" && !bulk));
  const abilities = dictRows.filter((item) => !requirements.has(competencyKey(item))).map(({ name, category, level, dimension }) => toShuttleItem({
    name, category, level: Number(level) || 5,
    ...(courseTags ? { dimension: courseCompetencyDimension({ dimension, category }) } : {})
  }));
  const picked = values.map((item, index) => {
    const row = toShuttleItem(item);
    return courseTags ? { ...row, key: `course-picked-${index}` } : row;
  });
  const groups = competencyCategories([...abilities, ...picked]);
  openShuttlePicker({
    type: "competency-shuttle", noun: "胜任力", queryLabel: "搜索能力名称", trigger: `#${CSS.escape(button.id)}`,
    context, returnModal, values, retained, courseTags,
    multiple: true, abilities: [...new Map(abilities.map((row) => [row.key, row])).values()], picked,
    groups, group: "all", collapsed: new Set(groups.slice(1).map(([path]) => path))
  });
}

function openPersonShuttle() {
  const departmentName = (row) => row.dept || "未分配部门";
  const departments = [...new Set(people.map(departmentName))];
  const groupPaths = new Map(departments.map((name, index) => [name, `all/${index}`]));
  const rows = people.map((row) => ({
    key: row.id, code: String(row.code || ""), name: row.name, dept: departmentName(row),
    group: groupPaths.get(departmentName(row)), value: row
  }));
  openShuttlePicker({
    type: "person-shuttle", noun: "人员", queryLabel: "搜索工号或姓名", trigger: "#person-select-trigger",
    multiple: false, people: rows, allowEmpty: Boolean(state.drawer.selectedPerson),
    picked: rows.filter((row) => row.key === state.drawer.selectedPerson?.id),
    groups: [["all", "全部"], ...departments.map((name) => [groupPaths.get(name), name])],
    group: "all", collapsed: new Set()
  });
}

function refreshShuttlePicker(resetScroll) {
  const picker = $(".job-picker-drawer");
  const focused = picker.contains(document.activeElement) ? document.activeElement : null;
  const range = focused instanceof HTMLInputElement ? [focused.selectionStart, focused.selectionEnd] : [];
  const scroll = new Map($$("[data-job-scroll]", picker).map((element) => [element.dataset.jobScroll, element.scrollTop]));
  picker.outerHTML = renderShuttlePicker(state.modal);
  $$("[data-job-scroll]", $(".job-picker-drawer")).forEach((element) => {
    if (element.dataset.jobScroll !== resetScroll) element.scrollTop = scroll.get(element.dataset.jobScroll) || 0;
  });
  $$("[data-job-partial]").forEach((checkbox) => { checkbox.indeterminate = true; });
  if (focused) {
    const next = document.getElementById(focused.id);
    if (next && !next.disabled) {
      next.focus({ preventScroll: true });
      if (range[0] !== undefined && range[0] !== null) next.setSelectionRange(...range);
    } else $("#job-picker-title").focus({ preventScroll: true });
  }
}

function closeShuttlePicker(confirm = false) {
  const picker = state.modal;
  if (confirm && picker.type === "person-shuttle") {
    const person = picker.picked[0]?.value || null;
    if (person?.id !== state.drawer.selectedPerson?.id) {
      delete state.drawer.jobRequirements;
      clearJobRequirementNotice();
    }
    state.drawer.selectedPerson = person;
  } else if (confirm && picker.type === "course-shuttle") {
    state.drawer.selectedCourses = picker.picked.map((course) => course.value);
  } else if (confirm && picker.type === "competency-shuttle") {
    const picked = picker.picked.map((row) => row.value);
    if (picker.returnModal) picker.returnModal.picked = picked;
    else if (picker.values.length !== picked.length || picked.some((item, index) => item !== picker.values[index])) {
      if (picker.context === "__all__") state.drawer.competencies = { __all__: [...picker.retained, ...picked] };
      else {
        state.drawer.competencies ||= {};
        state.drawer.competencies[picker.context] = picked;
      }
      if (state.drawer.bulk || (state.drawer.type === "person" && state.drawer.id)) state.drawer.dirty = true;
    }
  } else if (confirm) {
    state.drawer.positions = [...state.modal.picked];
    const selectedCodes = new Set(state.drawer.positions.map((position) => position.positionCode));
    state.drawer.positionChecks = new Set([...(state.drawer.positionChecks || [])].filter((code) => selectedCodes.has(code)));
    state.drawer.positionPage = jobScopePage(state.drawer).page;
  }
  state.modal = picker.returnModal || null;
  render();
  $(picker.trigger)?.focus({ preventScroll: true });
}

function resetShuttleAvailable(picker) {
  picker.pages.available = 1;
  picker.checked.available.clear();
  refreshShuttlePicker("available");
}

function transferShuttleItems(picker, side, scope) {
  const result = shuttlePage(picker, side);
  const moving = scope === "page" ? result.visible : scope === "all" ? result.rows : result.rows.filter((item) => picker.checked[side].has(shuttleItemKey(item)));
  if (!moving.length) return;
  if (side === "available" && picker.type === "job-picker" && picker.multiple && picker.picked.length + moving.length > jobSelectionLimit) {
    const focusedId = document.activeElement?.id;
    showToast(jobSelectionLimitMessage);
    document.getElementById(focusedId)?.focus({ preventScroll: true });
    return;
  }
  if (side === "available") picker.picked = picker.multiple ? [...picker.picked, ...moving] : moving.slice(0, 1);
  else {
    const removed = new Set(moving.map(shuttleItemKey));
    picker.picked = picker.picked.filter((item) => !removed.has(shuttleItemKey(item)));
  }
  picker.checked[side].clear();
  if (!picker.multiple) picker.checked.selected.clear();
  picker.pages.available = shuttlePage(picker, "available").page;
  picker.pages.selected = shuttlePage(picker, "selected").page;
  refreshShuttlePicker();
}

function handleJobPickerClick(target) {
  const picker = state.modal;
  switch (target.dataset.action) {
    case "job-picker-open": return openJobPicker();
    case "job-picker-close": return closeShuttlePicker();
    case "job-picker-confirm": return closeShuttlePicker(true);
    case "job-picker-import-courses": return openImport("course-shuttle");
    case "job-picker-toggle": {
      const { department } = target.dataset;
      if (picker.collapsed.has(department)) picker.collapsed.delete(department);
      else picker.collapsed.add(department);
      return refreshShuttlePicker();
    }
    case "job-picker-department":
      picker.group = target.dataset.department;
      return resetShuttleAvailable(picker);
    case "job-picker-page": {
      const { side, delta } = target.dataset;
      picker.pages[side] = shuttlePage(picker, side).page + Number(delta);
      return refreshShuttlePicker(side);
    }
    case "job-picker-transfer": return transferShuttleItems(picker, target.dataset.side, target.dataset.scope);
  }
}

function renderModal() {
  if (!state.modal) return "";
  const m = state.modal;
  if (isShuttlePicker(m)) return `<div class="modal-drawer-overlay" data-action="job-picker-close"></div>${renderShuttlePicker(m)}`;
  if (m.type === "tree-settings") return renderTreeSettingsDrawer(m.kind);
  if (m.type === "confirm-delete") return `<div class="overlay"></div><div class="modal small"><div class="modal-head">删除确认</div><div class="modal-body"><p class="modal-copy">确认删除选中的数据吗？删除后将无法恢复。</p></div><div class="modal-foot">${button("取消", "modal-close", "button")}${button("确认删除", "confirm-delete", "button danger")}</div></div>`;
  if (m.type === "help") return `<div class="modal-drawer-overlay" data-action="modal-close"></div><aside class="drawer modal-drawer help-drawer"><div class="drawer-header"><span>帮助中心</span>${button("×", "modal-close", "drawer-close")}</div><div class="drawer-body"><div class="drawer-section-title">热门问题</div><p class="modal-copy">这里可以配置岗位、人员、项目和课程的胜任力要求，也可以维护模型、胜任力词典与等级名称。</p><p><a class="text-link">胜任力管理的底层逻辑</a></p><a class="text-link">查看全部</a></div></aside>`;
  if (m.type === "model-picker") return `<div class="modal-drawer-overlay" data-action="modal-close"></div><aside class="drawer modal-drawer model-library-drawer"><div class="drawer-header"><span>从模型库选择</span>${button("×", "modal-close", "drawer-close")}</div><div class="drawer-body"><div class="picker-pane"><div class="picker-title">胜任力模型</div><ul class="picker-list">${modelRows.slice(0, 10).map((x) => `<li class="${m.picked?.includes(x.id) ? "selected" : ""}" data-action="picker-item" data-value="${x.id}">${esc(x.name)} · ${esc(x.category)}</li>`).join("")}</ul></div></div><div class="drawer-footer">${button("取消", "modal-close", "button")}${button("确认", "picker-confirm", "button primary")}</div></aside>`;
  if (m.type === "radar") {
    return `<div class="modal-drawer-overlay" data-action="modal-close"></div>
      <aside class="drawer modal-drawer radar-modal-drawer" role="dialog" aria-modal="true" aria-labelledby="job-radar-editor-title">
        <div class="drawer-header"><h2 id="job-radar-editor-title" tabindex="-1">${m.index === undefined ? "新建" : "编辑"}胜任力雷达图</h2>${button("×", "modal-close", "drawer-close")}</div>
        <form id="job-radar-form" class="drawer-body" novalidate>${renderRadarFields(m)}</form>
        <div class="drawer-footer">${button("取消", "modal-close", "button")}<button type="submit" form="job-radar-form" class="button primary">保存</button></div>
      </aside>`;
  }
  if (m.type === "history") return `<div class="modal-drawer-overlay" data-action="modal-close"></div><aside class="drawer modal-drawer history-drawer"><div class="drawer-header"><span>历史变更记录</span>${button("×", "modal-close", "drawer-close")}</div><div class="drawer-body"><div class="table-wrap list-table-wrap"><table class="list-table" ${drawerTableAttrs("history")}>${renderDrawerTableHead("history")}<tbody><tr><td>2026-09-12 14:20</td><td>新增配置</td><td>System Manager</td><td>导入技能胜任力</td></tr></tbody></table></div></div><div class="drawer-footer">${button("关闭", "modal-close", "button")}</div></aside>`;
  if (m.type === "student") return `<div class="modal-drawer-overlay" data-action="modal-close"></div><aside class="drawer modal-drawer student-drawer"><div class="drawer-header"><span>学员视图</span>${button("×", "modal-close", "drawer-close")}</div><div class="drawer-body"><div class="drawer-section-title">${esc(m.name || "学员")} 的胜任力雷达</div><div class="level-tabs"><div class="level-tab-list"><button class="level-tab active">技能</button><button class="level-tab">素养</button><button class="level-tab">知识</button></div><div class="level-content"><p class="modal-copy">当前学员已配置 1 项技能胜任力，暂无素养和知识数据。</p><div class="radar-tags"><span class="tag">产品思维 · 一级 · 1分</span></div></div></div></div></aside>`;
  return "";
}

function render() {
  const previousList = $("[data-list-wrap]");
  const listScrollLeft = previousList?.scrollLeft || 0;
  const drawerTableKey = (table) => JSON.stringify([table.dataset.columnLayout, table.getAttribute("aria-label")]);
  const drawerTableScroll = new Map($$("[data-column-layout]").map((table) => [drawerTableKey(table), table.parentElement.scrollLeft]));
  const previousConfig = $(".config-single-layout");
  const configScrollTop = previousConfig?.scrollTop || 0;
  const settingsScrollTop = $(".settings-content")?.scrollTop || 0;
  const sections = [{ id: "config", label: "胜任力配置" }, { id: "model", label: "胜任力模型" }, { id: "dictionary", label: "胜任力词典" }, { id: "settings", label: "系统设置" }];
  const main = state.section === "config" ? renderConfig() : state.section === "model" ? renderModel() : state.section === "dictionary" ? renderDictionary() : renderSettings();
  document.getElementById("app").innerHTML = `<div class="app-shell"><header class="app-topbar"><nav class="top-tabs">${sections.map((x) => `<button class="top-tab ${state.section === x.id ? "active" : ""}" data-action="section" data-section="${x.id}">${x.label}</button>`).join("")}</nav><div class="top-actions"><select class="role-select"><option>系统管理员</option><option>普通管理员</option></select><button class="help-link" data-action="help">帮助中心</button></div></header><main class="app-main"><section class="surface">${main}</section></main>${renderDrawer()}${renderModal()}${state.toast ? `<div class="toast">${esc(state.toast)}</div>` : ""}</div>`;
  if (state.drawer && state.drawer !== renderedDrawer) $(".app-shell > .drawer:not(.modal-drawer)")?.classList.add("drawer-enter");
  if (state.modal && state.modal !== renderedModal && state.modal !== renderedModal?.returnModal) $(".app-shell > .modal-drawer")?.classList.add("drawer-enter");
  renderedDrawer = state.drawer;
  renderedModal = state.modal;
  if (isShuttlePicker(state.modal) || state.modal?.type === "radar") {
    $$(".app-shell > .app-topbar, .app-shell > .app-main, .app-shell > .drawer:not(.modal-drawer)").forEach((element) => { element.inert = true; });
  }
  const nextList = $("[data-list-wrap]");
  if (listScrollLeft && nextList?.dataset.listWrap === previousList.dataset.listWrap) nextList.scrollLeft = listScrollLeft;
  $$("[data-column-layout]").forEach((table) => {
    const left = drawerTableScroll.get(drawerTableKey(table));
    if (left) table.parentElement.scrollLeft = left;
  });
  const nextConfig = $(".config-single-layout");
  if (configScrollTop && nextConfig?.dataset.configId === previousConfig.dataset.configId) nextConfig.scrollTop = configScrollTop;
  if (settingsScrollTop && state.section === "settings") $(".settings-content").scrollTop = settingsScrollTop;
  $$("[data-job-partial]").forEach((checkbox) => { checkbox.indeterminate = true; });
}

function refreshJobScope(focusId, resetTableScroll = false) {
  const data = state.drawer;
  const scrollTop = $(".job-config-layout").scrollTop;
  const table = $(".job-scope-table-wrap");
  const { page } = jobScopePage(data);
  const tableTop = resetTableScroll || (data.positionPage || 1) !== page ? 0 : table.scrollTop;
  const tableLeft = table.scrollLeft;
  data.positionPage = page;
  render();
  $(".job-config-layout").scrollTop = scrollTop;
  $(".job-scope-table-wrap").scrollTo(tableLeft, tableTop);
  const control = document.getElementById(focusId);
  const fallback = $(`#job-scope-page-${data.positionPage}`);
  if (control && !control.disabled) control.focus({ preventScroll: true });
  else if (fallback && !fallback.disabled) fallback.focus({ preventScroll: true });
  else $("#job-position-trigger")?.focus({ preventScroll: true });
}

function updateJobScopePage(value, focusId) {
  const number = Math.trunc(Number(value));
  if (Number.isFinite(number)) state.drawer.positionPage = number;
  refreshJobScope(focusId, true);
}

function updatePersonScopePage(value, focusId) {
  const data = state.drawer;
  const number = Math.trunc(Number(value));
  if (Number.isFinite(number)) data.personPage = number;
  data.personPage = personScopePage(data).page;
  render();
  const control = document.getElementById(focusId);
  const focus = control && !control.disabled ? control : $(`#person-scope-page-${data.personPage}`);
  focus?.focus({ preventScroll: true });
}

function handleJobScopeClick(target) {
  const data = state.drawer;
  switch (target.dataset.action) {
    case "job-scope-page": return updateJobScopePage(target.dataset.page, target.id);
    case "job-scope-clear-checked":
      data.positionChecks.clear();
      return refreshJobScope("job-scope-check-all");
    case "job-scope-remove":
      data.positions = data.positions.filter((position) => position.positionCode !== target.dataset.code);
      data.positionChecks?.delete(target.dataset.code);
      return refreshJobScope("job-position-trigger");
    case "job-scope-remove-checked":
      data.positions = data.positions.filter((position) => !data.positionChecks.has(position.positionCode));
      data.positionChecks.clear();
      return refreshJobScope("job-position-trigger");
  }
}

function jumpToPage(value) { const totalPages = Math.max(1, Math.ceil(pageTotal() / state.pageSize)); const requestedPage = Number(value); if (requestedPage) { state.page = Math.min(totalPages, Math.max(1, requestedPage)); render(); } }
function resetView() { state.page = 1; state.selected.clear(); state.filter.query = ""; state.filter.category = ""; state.filter.status = "全部"; state.filter.department = ""; state.filter.position = ""; state.filter.tree = "全部"; }
function selectedIds() { return [...state.selected]; }
function findRowById(id) { return [...jobs, ...people, ...projects, ...courseRows, ...modelRows, ...dictRows].find((x) => x.id === id); }
function closeRadarEditor() {
  const { index } = state.modal;
  state.modal = null;
  render();
  $(index === undefined ? '[data-action="job-new-radar"]' : `[data-action="job-edit-radar"][data-index="${index}"]`)?.focus();
}

function openRadarEditor(draft) {
  state.modal = { type: "radar", ...draft };
  render();
  $(matchMedia("(pointer: fine)").matches ? "#job-radar-name" : "#job-radar-editor-title").focus({ preventScroll: true });
}

function setCompetencyLevel(items, index, level, field = "level") {
  const item = items?.[index];
  if (!item || !validCompetencyLevel(level)) return false;
  items[index] = typeof item === "string"
    ? { name: item, category: competencyCategory(item), [field]: level }
    : { ...item, [field]: level };
  return true;
}

function updatePersonCompetency(select) {
  const data = state.drawer;
  if (state.modal || data?.type !== "person") return;
  const { personLevel, personRequirementLevel, personSource, personRequirementSource } = select.dataset;
  const isSource = personSource !== undefined || personRequirementSource !== undefined;
  const value = isSource ? select.value : Number(select.value);
  if (isSource ? value && !personSourceOptions().includes(value) : !validCompetencyLevel(value)) return;
  const field = isSource ? "source" : "actualLevel";
  const key = personRequirementSource ?? personRequirementLevel;
  const items = data.competencies.__all__ ||= [];
  const requirement = key === undefined ? null : data.jobRequirements?.get(key);
  if (key !== undefined && !requirement) return;
  let index = requirement ? items.findIndex((item) => competencyKey(item) === key) : Number(personSource ?? personLevel);
  if (index === -1 && requirement) {
    index = items.length;
    items.push({ name: competencyName(requirement.item), category: competencyCategory(requirement.item), [field]: value });
  } else {
    const item = items[index];
    if (!item) return;
    items[index] = typeof item === "string"
      ? { name: item, category: competencyCategory(item), [field]: value }
      : { ...item, [field]: value };
  }
  data.dirty = true;
  if (!requirement) {
    $('[data-action="save-person"]').disabled = false;
    return;
  }
  render();
  $(`[data-person-${isSource ? "source" : "level"}="${index}"]`)?.focus({ preventScroll: true });
}

function updateRadarDetailLevel(select) {
  if (state.modal || state.drawer?.type !== "job") return;
  const { radarIndex, radarDetailLevel } = select.dataset;
  const radar = state.drawer.radars?.[Number(radarIndex)];
  const items = flattenCompetencies(radar?.competencies);
  if (!setCompetencyLevel(items, Number(radarDetailLevel), Number(select.value))) return;
  radar.competencies = items;
  state.drawer.dirty = true;
  const card = select.closest(".job-radar-card");
  const name = $("h3", card).textContent;
  $(".job-radar-chart-wrap", card).innerHTML = renderJobRadarChart(name, jobRadarAbilities(items));
}

function saveRadarDraft() {
  const draft = state.modal;
  const name = draft.name?.trim();
  const data = state.drawer;
  if (!name) {
    draft.invalidName = true;
    render();
    $("#job-radar-name").focus();
    return;
  }
  const radar = { name, competencies: structuredClone(draft.picked || []) };
  data.radars ||= [];
  if (draft.index === undefined) data.radars.push(radar);
  else {
    data.radars[draft.index] = radar;
    if (data.radarPages) data.radarPages[draft.index] = 0;
  }
  data.dirty = true;
  closeRadarEditor();
}

function saveDrawer() {
  if (!state.drawer) return;
  const type = state.drawer.type;
  if (type === "job") {
    const selectedCount = state.drawer.bulk ? state.drawer.selectedIds.length : state.drawer.positions?.length;
    if (selectedCount > jobSelectionLimit) return showToast(jobSelectionLimitMessage);
    const radars = state.drawer.radars || [];
    const counts = jobRadarCounts(radars);
    if (state.drawer.bulk) {
      state.drawer.selectedIds.forEach((id) => {
        const row = jobs.find((item) => item.id === id);
        if (!row) return;
        Object.assign(row, counts, { radars: structuredClone(radars) });
      });
    } else if (state.drawer.id) {
      const row = jobs.find((x) => x.id === state.drawer.id);
      if (row && state.drawer.dirty) {
        const unavailable = state.drawer.clearedRadars ? { radar: 0, competency: 0 } : unavailableJobRadarCounts(row);
        Object.assign(row, { radars, radar: counts.radar + unavailable.radar, competency: counts.competency + unavailable.competency });
      }
    } else {
      const positions = state.drawer.positions || [];
      if (!positions.length) {
        state.drawer.panel = "positions";
        showToast("请选择岗位");
        $("#job-position-trigger")?.focus();
        return;
      }
      const time = Date.now();
      const date = today();
      jobs.unshift(...positions.map((position, index) => ({
        ...position, ...counts, id: `job-${time}-${index}`, creator: "许明远", date, radars: structuredClone(radars)
      })));
    }
  }
  if (type === "person") {
    const items = flattenCompetencies(state.drawer.competencies);
    const competencies = { __all__: structuredClone(items) };
    const legacyCounts = legacyCompatibilityCounts(items);
    if (state.drawer.bulk) {
      state.drawer.selectedIds.forEach((id) => {
        const row = people.find((item) => item.id === id);
        if (!row) return;
        row.competencies = structuredClone(competencies);
        Object.assign(row, legacyCounts);
      });
    } else if (state.drawer.id) {
      const row = people.find((x) => x.id === state.drawer.id);
      if (row && state.drawer.dirty) Object.assign(row, legacyCounts, { competencies });
    } else {
      if (!state.drawer.selectedPerson) return showToast("请选择人员");
      const picked = state.drawer.selectedPerson;
      people.unshift({ id: `person-${Date.now()}`, name: picked.name, code: picked.code, dept: picked.dept || "产品运营部", position: picked.position || "-", status: "激活", ...legacyCounts, competencies, creator: "System Manager", date: today() });
    }
  }
  if (type === "course") {
    const competencies = {};
    for (const item of flattenCompetencies(state.drawer.competencies)) {
      (competencies[courseCompetencyDimension(item)] ||= []).push(item);
    }
    if (state.drawer.bulk) {
      state.drawer.selectedIds.forEach((id) => {
        const row = courseRows.find((item) => item.id === id);
        if (!row) return;
        row.competencies = structuredClone(competencies);
        row.professional = competencies["专业技能"]?.length || 0;
        row.ai = competencies["AI素养"]?.length || 0;
        row.collaboration = competencies["人机协同"]?.length || 0;
      });
    } else if (state.drawer.id) {
      const row = courseRows.find((x) => x.id === state.drawer.id);
      if (row) Object.assign(row, { competencies, professional: competencies["专业技能"]?.length || 0, ai: competencies["AI素养"]?.length || 0, collaboration: competencies["人机协同"]?.length || 0 });
    } else {
      const selected = state.drawer.selectedCourses || [];
      if (!selected.length) return showToast("请选择课程");
      const timestamp = Date.now();
      const date = today();
      courseRows.unshift(...selected.map((course, index) => ({
        ...course, id: `course-${timestamp}-${index}`, status: "启用", creator: "林书宁", date,
        professional: competencies["专业技能"]?.length || 0,
        ai: competencies["AI素养"]?.length || 0,
        collaboration: competencies["人机协同"]?.length || 0,
        competencies: structuredClone(competencies)
      })));
    }
  }
  if (type === "model") { const name = $('[data-drawer="model-name"]')?.value; const category = $('[data-drawer="model-category"]')?.value; const industry = $('[data-drawer="model-industry"]')?.value || ""; const description = $('[data-drawer="model-description"]')?.value || ""; if (!name || !category) return showToast("请填写模型名称和类别"); const competencies = { __all__: structuredClone(flattenCompetencies(state.drawer.competencies)) }; if (state.drawer.id) { const row = modelRows.find((x) => x.id === state.drawer.id); row.name = name; row.category = category; row.industry = industry; row.description = description; row.competencies = competencies; } else modelRows.unshift({ id: `model-${Date.now()}`, name, category, industry, description, date: `${today()} 10:00:00`, creator: "林书宁", editable: true, competencies }); }
  if (type === "dictionary") {
    const { name, category, dimension, definition } = state.drawer;
    if (!name?.trim() || !category) return showToast("请填写名称和类别");
    const values = { name: name.trim(), category, dimension: dimension || "", definition: definition || "", levels: normalizeDictionaryLevels(state.drawer.levels) };
    if (state.drawer.id) {
      const row = dictRows.find((x) => x.id === state.drawer.id);
      if (row) Object.assign(row, values);
    } else dictRows.unshift({ id: `dict-${Date.now()}`, ...values, level: 5, creator: "许明远", date: `${today()} 10:00:00` });
  }
  state.drawer = null; render(); showToast("保存成功");
}
function parseImport(text, type) {
  const lines = text.split(/\r?\n/).map((x) => x.trim()).filter(Boolean); if (lines.length < 2) return 0;
  const rows = lines.slice(1).map((line) => line.split(/[,	]/).map((x) => x.trim()));
  if (type === "job") rows.forEach((r, i) => jobs.push({ id: `job-import-${Date.now()}-${i}`, name: r[0] || "未命名岗位", category: r[1] || "岗位", radar: Number(r[2] || 0), competency: Number(r[3] || 0), creator: "许明远", date: today(), radars: [] }));
  if (type === "model") rows.forEach((r, i) => modelRows.push({ id: `model-import-${Date.now()}-${i}`, name: r[0] || "未命名模型", category: r[1] || "产品类", date: today(), creator: "林书宁" }));
  if (type === "dictionary") rows.forEach((r, i) => dictRows.push({ id: `dict-import-${Date.now()}-${i}`, name: r[0] || "未命名能力", category: r[1] || "通用素养", level: Number(r[2] || 5), creator: "许明远", date: today() }));
  if (type === "course") rows.forEach((r, i) => courseRows.push({ id: `course-import-${Date.now()}-${i}`, name: r[0] || "未命名课程", code: r[1] || "", status: r[2] || "启用", professional: Number(r[3] || 0), ai: Number(r[4] || 0), collaboration: Number(r[5] || 0), creator: "林书宁", date: today() }));
  return rows.length;
}
function exportRows(type) {
  const rows = type === "job" ? jobs.map((x) => [x.name, x.category, x.radar, x.competency, x.creator, x.date]) : type === "person" ? people.map((x) => [x.name, x.code, x.dept, x.position, x.status, x.skill, x.literacy, x.knowledge, x.creator, x.date]) : type === "project" ? projects.map((x) => [x.name, x.code, x.projectDate, x.createdAt, x.participants, x.description]) : type === "course" ? courseRows.map((x) => [x.name, x.code, x.status, x.professional, x.ai, x.collaboration, x.creator, x.date]) : type === "model" ? modelRows.map((x) => [x.name, x.category, x.date, x.creator]) : dictRows.map((x) => [x.name, x.category, x.level, x.creator, x.date]);
  const csv = rows.map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(",")).join("\n");
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" })); a.download = `${type}-export.csv`; a.click(); URL.revokeObjectURL(a.href); showToast("导出任务已开始");
}
function openImport(type) { const input = $("#file-input"); input.value = ""; input.dataset.type = type; input.click(); }

function resizeListColumn(handle, width) {
  const label = handle.dataset.listColumnResize;
  const min = Number(handle.getAttribute("aria-valuemin"));
  const nextWidth = Math.round(Math.min(listColumnMax, Math.max(min, width)));
  const table = handle.closest("table");
  const type = table.dataset.columnLayout || table.dataset.table;
  const columns = $$("[data-list-column]", table);
  const column = columns.find((item) => item.dataset.listColumn === label);
  const widths = state.listColumnWidths[type] ||= {};
  widths[label] = nextWidth;
  column.style.width = `${nextWidth}px`;
  table.style.setProperty("--list-data-width", `${listDataWidth(type, columns.map((item) => item.dataset.listColumn))}px`);
  handle.setAttribute("aria-valuenow", nextWidth);
}

document.addEventListener("pointerdown", (event) => {
  const handle = event.target.closest("[data-list-column-resize]");
  if (!handle || event.button !== 0 || !event.isPrimary) return;
  event.preventDefault();
  handle.focus({ preventScroll: true });
  handle.setPointerCapture(event.pointerId);
  const startX = event.clientX;
  const startWidth = Number(handle.getAttribute("aria-valuenow"));
  const move = (event) => resizeListColumn(handle, startWidth + event.clientX - startX);
  handle.addEventListener("pointermove", move);
  handle.addEventListener("lostpointercapture", () => {
    handle.removeEventListener("pointermove", move);
  }, { once: true });
});

document.addEventListener("input", (event) => {
  if (isShuttlePicker(state.modal)) {
    if (event.target.matches("[data-job-department-search]")) {
      state.modal.groupSearch = event.target.value;
      refreshShuttlePicker("departments");
    }
    if (event.target.matches("[data-job-keyword]")) state.modal.queryText = event.target.value;
    return;
  }
  if (state.drawer?.type === "model" && event.target.dataset.drawer?.startsWith("model-")) {
    state.drawer[event.target.dataset.drawer.slice(6)] = event.target.value;
  }
  if (state.drawer?.type === "dictionary" && event.target.dataset.drawer) {
    const field = event.target.dataset.drawer;
    if (field === "dict-level-description" || field === "dict-level-behavior") {
      const levels = state.drawer.levels ||= normalizeDictionaryLevels();
      const level = levels[state.drawer.levelIndex || 0];
      level[field === "dict-level-description" ? "description" : "behavior"] = event.target.value;
    } else if (field.startsWith("dict-")) state.drawer[field.slice(5)] = event.target.value;
  }
  const filter = event.target.dataset.filter; if (filter === "query") state.filter.query = event.target.value;
  if (event.target.dataset.modal === "radar-name" && state.modal?.type === "radar") {
    state.modal.name = event.target.value;
    if (state.modal.invalidName && state.modal.name.trim()) {
      state.modal.invalidName = false;
      event.target.removeAttribute("aria-invalid");
      $("#job-radar-name-error").hidden = true;
    }
  }
  if (event.target.matches("[data-tree-search], [data-tree-filter]")) { const query = event.target.value.trim(); const tree = event.target.closest(".tree-search")?.nextElementSibling; tree?.querySelectorAll("li").forEach((item) => { item.hidden = !!query && !item.textContent.includes(query); }); }
  const setting = event.target.dataset.setting; if (setting) state.settings[setting] = event.target.value;
  const settingCategory = event.target.dataset.settingCategory; if (settingCategory !== undefined) state.settings.categories[Number(settingCategory)] = event.target.value;
  const level = event.target.dataset.levelName;
  if (level !== undefined) state.settings.levelsByLanguage[state.levelLanguageIndex][Number(level)] = event.target.value;
});
document.addEventListener("change", async (event) => {
  if (event.target.matches("[data-person-level], [data-person-requirement-level], [data-person-source], [data-person-requirement-source]")) {
    updatePersonCompetency(event.target);
    return;
  }
  if (event.target.matches("[data-radar-detail-level]")) {
    updateRadarDetailLevel(event.target);
    return;
  }
  if (event.target.matches("[data-radar-level], [data-course-level]")) {
    const { radarLevel, courseLevel } = event.target.dataset;
    const course = courseLevel !== undefined && !state.modal && state.drawer?.type === "course";
    const items = course ? state.drawer.competencies?.__all__ : state.modal?.type === "radar" ? state.modal.picked : null;
    const index = Number(radarLevel ?? courseLevel);
    if (!setCompetencyLevel(items, index, Number(event.target.value))) return;
    if (course) {
      state.drawer.dirty = true;
      $('[data-action="save-course"]').disabled = false;
    }
    return;
  }
  if (event.target.id === "file-input" && event.target.dataset.type === "course-shuttle") {
    const file = event.target.files?.[0];
    const picker = state.modal;
    if (!file || picker?.type !== "course-shuttle") return;
    try {
      const text = await file.text();
      if (state.modal !== picker) return;
      importCourseSelection(text, picker);
    } catch {
      if (state.modal !== picker) return;
      picker.importMessage = "无法读取文件";
    }
    refreshShuttlePicker();
    $("#course-shuttle-import").focus();
    return;
  }
  if (isShuttlePicker(state.modal)) {
    const picker = state.modal;
    const { jobCheck, jobCheckAll, jobSize } = event.target.dataset;
    if (event.target.matches("[data-job-children]")) {
      picker.includeChildren = event.target.checked;
      resetShuttleAvailable(picker);
    } else if (jobCheck) {
      const checked = picker.checked[jobCheck];
      if (event.target.type === "radio") checked.clear();
      if (event.target.checked) checked.add(event.target.value);
      else checked.delete(event.target.value);
      refreshShuttlePicker();
    } else if (jobCheckAll) {
      const checked = picker.checked[jobCheckAll];
      for (const row of shuttlePage(picker, jobCheckAll).visible) {
        const key = shuttleItemKey(row);
        if (event.target.checked) checked.add(key);
        else checked.delete(key);
      }
      refreshShuttlePicker();
    } else if (jobSize) {
      picker.sizes[jobSize] = Number(event.target.value);
      picker.pages[jobSize] = 1;
      refreshShuttlePicker(jobSize);
    }
    return;
  }
  if (event.target.matches("[data-job-scope-check], [data-job-scope-check-all]")) {
    const data = state.drawer;
    const checked = data.positionChecks ||= new Set();
    const codes = event.target.matches("[data-job-scope-check-all]")
      ? jobScopePage(data).visible.map((position) => position.positionCode)
      : [event.target.value];
    for (const code of codes) {
      if (event.target.checked) checked.add(code);
      else checked.delete(code);
    }
    refreshJobScope(event.target.id);
    return;
  }
  if (event.target.matches("[data-job-scope-size]")) {
    state.drawer.positionPageSize = Number(event.target.value);
    updateJobScopePage(1, event.target.id);
    return;
  }
  if (event.target.matches("[data-job-scope-jump]")) {
    updateJobScopePage(event.target.value, event.target.id);
    return;
  }
  if (event.target.matches("[data-person-scope-size]")) {
    state.drawer.personPageSize = Number(event.target.value);
    updatePersonScopePage(1, event.target.id);
    return;
  }
  if (event.target.matches("[data-person-scope-jump]")) {
    updatePersonScopePage(event.target.value, event.target.id);
    return;
  }
  if (state.drawer?.type === "dictionary" && ["dict-category", "dict-dimension"].includes(event.target.dataset.drawer)) {
    state.drawer[event.target.dataset.drawer.slice(5)] = event.target.value;
  }
  if (event.target.dataset.column) { const { column, columnName } = event.target.dataset; state.columns[column] ||= {}; state.columns[column][columnName] = event.target.checked; render(); return; }
  if (event.target.dataset.columnAll) { const type = event.target.dataset.columnAll; state.columns[type] = Object.fromEntries(Object.keys(listColumnLayout[type]).map((name) => [name, event.target.checked])); render(); return; }
  if (["category", "department", "position"].includes(event.target.dataset.filter)) {
    state.filter[event.target.dataset.filter] = event.target.value;
    event.target.classList.toggle("placeholder", !event.target.value);
  }
  if (event.target.dataset.filter === "status") state.filter.status = event.target.value;
  if (event.target.dataset.filter === "pageSize") { state.pageSize = Number(event.target.value); state.page = 1; render(); }
  if (event.target.dataset.jump !== undefined) jumpToPage(event.target.value);
  if (event.target.dataset.select) { event.target.checked ? state.selected.add(event.target.dataset.select) : state.selected.delete(event.target.dataset.select); render(); }
  if (event.target.matches("[data-select-all]")) {
    const type = event.target.closest("table").dataset.table;
    const view = sortRows(getRows(), type);
    for (const row of view.slice((state.page - 1) * state.pageSize, state.page * state.pageSize)) {
      if (event.target.checked) state.selected.add(row.id);
      else state.selected.delete(row.id);
    }
    render();
  }
  if (event.target.id === "file-input") { const file = event.target.files?.[0]; if (!file) return; const type = event.target.dataset.type; const reader = new FileReader(); reader.onload = () => { const count = parseImport(String(reader.result), type); render(); showToast(`已导入 ${count} 条数据`); }; reader.readAsText(file); }
});

document.addEventListener("submit", (event) => {
  if (event.target.id === "job-radar-form" && state.modal?.type === "radar") {
    event.preventDefault();
    saveRadarDraft();
    return;
  }
  if (!event.target.matches("[data-job-keyword-search]") || !isShuttlePicker(state.modal)) return;
  event.preventDefault();
  state.modal.query = state.modal.queryText.trim().toLowerCase();
  resetShuttleAvailable(state.modal);
});

document.addEventListener("keydown", (event) => {
  if (event.target.matches('[data-action="level-language"]')) {
    const index = state.levelLanguageIndex;
    const count = levelLanguages.length;
    const targets = { ArrowUp: (index + count - 1) % count, ArrowDown: (index + 1) % count, Home: 0, End: count - 1 };
    if (Object.hasOwn(targets, event.key)) {
      event.preventDefault();
      selectLevelLanguage(targets[event.key]);
      return;
    }
  }
  if (event.target.matches("[data-list-column-resize]") && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
    event.preventDefault();
    const width = Number(event.target.getAttribute("aria-valuenow"));
    resizeListColumn(event.target, width + (event.key === "ArrowRight" ? 12 : -12));
    return;
  }
  const shuttleOpen = isShuttlePicker(state.modal);
  if (shuttleOpen || state.modal?.type === "radar") {
    if (event.key === "Escape") {
      event.preventDefault();
      if (shuttleOpen) closeShuttlePicker();
      else closeRadarEditor();
    } else if (event.key === "Tab") {
      const panel = $(shuttleOpen ? ".job-picker-drawer" : ".radar-modal-drawer");
      const focusable = $$("button:not(:disabled), input:not(:disabled), select:not(:disabled)", panel);
      const current = focusable.indexOf(document.activeElement);
      if (current === -1 || (event.shiftKey ? current === 0 : current === focusable.length - 1)) {
        event.preventDefault();
        (event.shiftKey ? focusable.at(-1) : focusable[0]).focus();
      }
    }
    return;
  }
  if (event.key === "Enter" && event.target.matches("[data-job-scope-jump], [data-person-scope-jump]")) {
    event.preventDefault();
    const updatePage = event.target.matches("[data-job-scope-jump]") ? updateJobScopePage : updatePersonScopePage;
    updatePage(event.target.value, event.target.id);
    return;
  }
  if (event.key === "Enter" && event.target.dataset.jump !== undefined) jumpToPage(event.target.value);
  if (event.key === "Escape") {
    if (state.modal) state.modal = null;
    else if (state.drawer) state.drawer = null;
    else if (state.columnMenu) state.columnMenu = "";
    else return;
    render();
  }
});

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-list-column-resize]")) return;
  const target = event.target.closest("[data-action]"); if (!target) return;
  const action = target.dataset.action;
  if (action.startsWith("job-picker-")) { handleJobPickerClick(target); return; }
  if (action === "competency-shuttle-open") { openCompetencyShuttle(target); return; }
  if (action === "person-fetch-job-requirements") {
    const data = state.drawer;
    const person = personForDrawer(data);
    if (!person) return;
    clearJobRequirementNotice();
    data.jobRequirements = personJobRequirements(person);
    if (data.jobRequirements.size) render();
    else showToast(noJobRequirementsMessage);
    $('[data-action="person-fetch-job-requirements"]')?.focus({ preventScroll: true });
    return;
  }
  if (action.startsWith("job-scope-")) { handleJobScopeClick(target); return; }
  if (action === "person-scope-page") { updatePersonScopePage(target.dataset.page, target.id); return; }
  if (action === "job-config-panel" || action === "person-config-panel") {
    state.drawer.panel = target.dataset.panel;
    render();
    document.getElementById(target.id).focus({ preventScroll: true });
    return;
  }
  if (action === "section") { state.section = target.dataset.section; state.columnMenu = ""; resetView(); render(); return; }
  if (action === "config-tab") { state.configTab = target.dataset.tab; state.columnMenu = ""; resetView(); render(); return; }
  if (action === "query") { state.page = 1; state.selected.clear(); render(); return; }
  if (action === "reset") { resetView(); render(); return; }
  if (action === "tree-node") { state.filter.tree = target.dataset.value; state.page = 1; state.selected.clear(); render(); return; }
  if (action === "tree-toggle") { const key = target.dataset.treeKey; if (state.collapsedTrees.has(key)) state.collapsedTrees.delete(key); else state.collapsedTrees.add(key); render(); return; }
  if (action === "sort") { const { type, key } = target.dataset; const current = state.sortBy[type]; state.sortBy[type] = { key, direction: current?.key === key && current.direction === "asc" ? "desc" : "asc" }; state.page = 1; render(); return; }
  if (action === "level-tab") { if (state.drawer?.type === "dictionary") state.drawer.levelIndex = Number(target.dataset.levelIndex || 0); render(); return; }
  if (action === "level-language") { selectLevelLanguage(Number(target.dataset.languageIndex)); return; }
  if (action.startsWith("page-")) { if (action === "page-prev") state.page = Math.max(1, state.page - 1); else if (action === "page-next") state.page += 1; else state.page = Number(action.slice(5)); render(); return; }
  if (action === "help") { state.modal = { type: "help" }; render(); return; }
  if (action === "modal-close") {
    if (state.modal?.type === "radar") return closeRadarEditor();
    state.modal = null;
    render();
    return;
  }
  if (action === "drawer-close") { state.modal = null; state.drawer = null; render(); return; }
  if (action === "column-setting") { const type = state.section === "model" ? "model" : state.section === "dictionary" ? "dictionary" : state.configTab; state.columnMenu = state.columnMenu === type ? "" : type; render(); return; }
  if (action === "bulk-edit") {
    const ids = selectedIds();
    const id = ids[0];
    if (!id) return showToast("请先选择数据");
    const type = state.section === "config" ? state.configTab : state.section;
    if (!["job", "person", "course", "model"].includes(type)) return showToast("当前数据不支持批量编辑");
    if (type === "job" && ids.length > jobSelectionLimit) return showToast(jobSelectionLimitMessage);
    const row = findRowById(id);
    const competencies = type === "person" || type === "course" ? {} : structuredClone(row?.competencies || {});
    state.drawer = { type, id, bulk: true, selectedIds: ids, ...(type === "job" ? { radars: [] } : { competencies }) };
    render();
    return;
  }
  if (action === "add-job") { state.drawer = { type: "job", radars: [] }; render(); return; }
  if (action === "edit-job") {
    const id = target.dataset.id || target.closest("tr")?.dataset.rowId;
    const row = jobs.find((item) => item.id === id);
    if (!row) return;
    state.drawer = { type: "job", id, position: jobPositionFor(row), radars: structuredClone(row.radars || []) };
    render();
    return;
  }
  if (action === "add-person") { state.drawer = { type: "person", competencies: {} }; render(); return; }
  if (action === "edit-person") {
    const id = target.dataset.id || target.closest("tr")?.dataset.rowId;
    const row = people.find((item) => item.id === id);
    if (!row) return;
    state.drawer = { type: "person", id, competencies: { __all__: structuredClone(flattenCompetencies(row.competencies)) } };
    render();
    return;
  }
  if (action === "add-course") { state.drawer = { type: "course", competencies: {} }; render(); return; }
  if (action === "edit-course") { const id = target.dataset.id || target.closest("tr")?.dataset.rowId; const row = courseRows.find((x) => x.id === id); state.drawer = { type: "course", id, competencies: { __all__: courseCompetencyDraft(row?.competencies) } }; render(); return; }
  if (action === "add-model") { state.drawer = { type: "model", competencies: {} }; render(); return; }
  if (action === "edit-model") { const id = target.dataset.id || target.closest("tr")?.dataset.rowId; const row = modelRows.find((x) => x.id === id); const items = flattenCompetencies(row?.competencies ?? previewModelCompetencies()); state.drawer = { type: "model", id, competencies: { __all__: structuredClone(items) } }; render(); return; }
  if (action === "copy-model") { const row = modelRows.find((x) => x.id === target.closest("tr")?.dataset.rowId); if (row) { modelRows.unshift({ ...row, id: `model-${Date.now()}`, name: `${row.name}（副本）`, editable: true }); render(); showToast("模型已复制"); } return; }
  if (action === "add-dictionary") { state.drawer = { type: "dictionary", levels: normalizeDictionaryLevels(), levelIndex: 0 }; render(); return; }
  if (action === "edit-dictionary") { const id = target.dataset.id || target.closest("tr")?.dataset.rowId; const row = dictRows.find((x) => x.id === id) || {}; state.drawer = { type: "dictionary", id, name: row.name || "", category: row.category || "", dimension: row.dimension || "", definition: row.definition || "", levels: normalizeDictionaryLevels(row.levels), levelIndex: 0 }; render(); return; }
  if (action === "copy-dictionary") { const row = dictRows.find((x) => x.id === (target.closest("tr")?.dataset.rowId)); if (row) { dictRows.unshift({ ...row, id: `dict-${Date.now()}`, name: `${row.name}（副本）` }); render(); showToast("胜任力已复制"); } return; }
  if (action === "delete-row" || action === "bulk-delete") { if (action === "delete-row") { const row = target.closest("tr"); const id = row?.querySelector("[data-select]")?.dataset.select || row?.dataset.rowId; if (id) state.selected = new Set([id]); } if (!state.selected.size) return showToast("请先选择数据"); state.modal = { type: "confirm-delete" }; render(); return; }
  if (action === "confirm-delete") { const ids = state.selected; jobs = jobs.filter((x) => !ids.has(x.id)); people = people.filter((x) => !ids.has(x.id)); modelRows = modelRows.filter((x) => !ids.has(x.id)); dictRows = dictRows.filter((x) => !ids.has(x.id)); [projects, courseRows].forEach((rows) => { for (let i = rows.length - 1; i >= 0; i -= 1) if (ids.has(rows[i].id)) rows.splice(i, 1); }); state.selected.clear(); state.modal = null; render(); showToast("删除成功"); return; }
  if (action.startsWith("import-")) { openImport(action.slice(7)); return; }
  if (action === "modify-import") { openImport("dictionary"); return; }
  if (action.startsWith("export-")) { exportRows(action.slice(7)); return; }
  if (action === "online-model") { showToast("线上胜任力模型已同步"); return; }
  if (action === "job-new-radar") {
    openRadarEditor({ picked: [] });
    return;
  }
  if (action === "job-edit-radar") {
    const index = Number(target.dataset.index);
    const radar = state.drawer?.radars?.[index];
    if (!radar) return;
    openRadarEditor({ index, name: radar.name, picked: structuredClone(flattenCompetencies(radar.competencies)) });
    return;
  }
  if (action === "job-radar-page") {
    const { index, page } = target.dataset;
    const layout = $(".job-config-layout");
    const scrollTop = layout.scrollTop;
    state.drawer.radarPages ||= [];
    state.drawer.radarPages[Number(index)] = Number(page);
    render();
    $(".job-config-layout").scrollTop = scrollTop;
    $(`[data-action="job-radar-page"][data-index="${index}"][aria-current="page"]`)?.focus({ preventScroll: true });
    return;
  }
  if (action === "job-clear-radar") {
    if (!state.drawer) return;
    state.drawer.radars = [];
    state.drawer.radarPages = [];
    state.drawer.dirty = true;
    state.drawer.clearedRadars = true;
    render();
    return;
  }
  if (action === "job-models") { state.modal = { type: "model-picker", title: "从模型库选择", picked: [] }; render(); return; }
  if (action === "save-job" || action === "save-person" || action === "save-course" || action === "save-model" || action === "save-dictionary") { saveDrawer(); return; }
  if (action === "remove-radar") {
    const index = Number(target.dataset.index);
    state.drawer?.radars?.splice(index, 1);
    state.drawer?.radarPages?.splice(index, 1);
    state.drawer.dirty = true;
    render();
    return;
  }
  if (action === "remove-drawer-competency") {
    const { kind, index } = target.dataset;
    const data = state.drawer;
    const items = kind === "__all__" ? flattenCompetencies(data.competencies) : data.competencies?.[kind];
    if (items) {
      items.splice(Number(index), 1);
      if (kind === "__all__") data.competencies = { __all__: items };
    }
    if (data.bulk || (data.type === "person" && data.id)) data.dirty = true;
    render();
    return;
  }
  if (action === "person-select") { openPersonShuttle(); return; }
  if (action === "course-select") { openCourseShuttle(); return; }
  if (action === "course-scope-remove") {
    const courses = state.drawer.selectedCourses;
    const index = courses.findIndex((course) => course.id === target.dataset.id);
    if (index === -1) return;
    const scrollTop = $(".course-form-drawer .drawer-body").scrollTop;
    courses.splice(index, 1);
    render();
    $(".course-form-drawer .drawer-body").scrollTop = scrollTop;
    const buttons = $$('[data-action="course-scope-remove"]');
    (buttons[index] || buttons.at(-1) || $("#course-select-trigger")).focus({ preventScroll: true });
    return;
  }
  if (action === "picker-item" && state.modal?.type === "model-picker") { state.modal.picked = [target.dataset.value]; render(); return; }
  if (action === "picker-confirm") {
    if (state.modal?.type === "model-picker") { const row = modelRows.find((x) => x.id === state.modal.picked?.[0]); if (row && state.drawer?.type === "job") { state.drawer.radars ||= []; state.drawer.radars.push({ name: row.name, competencies: structuredClone(flattenCompetencies(row.competencies)) }); state.drawer.dirty = true; } state.modal = null; render(); return; }
    state.modal = null; render(); return;
  }
  if (action === "person-history") { const row = people.find((x) => x.id === target.closest("tr")?.querySelector("[data-select]")?.dataset.select); state.modal = { type: "history", name: row?.name }; render(); return; }
  if (action === "student-view") { const row = people.find((x) => x.id === target.closest("tr")?.querySelector("[data-select]")?.dataset.select); state.modal = { type: "student", name: row?.name }; render(); return; }
  if (action === "radar-remove") { state.modal.picked = []; render(); return; }
  if (action === "radar-remove-item") { state.modal.picked.splice(Number(target.dataset.index), 1); render(); return; }
  if (action === "settings-save") {
    const names = JSON.stringify(state.settings.levelsByLanguage);
    const { personalRadar, otherSource } = state.settings;
    if (personalRadar !== savedSettings.personalRadar || otherSource !== savedSettings.otherSource) {
      try {
        localStorage.setItem(personSourcesStorageKey, JSON.stringify({ personalRadar, otherSource }));
      } catch {
        showToast("人员胜任力数据来源保存失败，当前浏览器存储不可用");
        return;
      }
    }
    if (names !== JSON.stringify(savedSettings.levelsByLanguage)) {
      try {
        localStorage.setItem(levelNamesStorageKey, names);
      } catch {
        showToast("等级名称保存失败，当前浏览器存储不可用");
        return;
      }
    }
    savedSettings = structuredClone(state.settings);
    showToast("系统设置已保存");
    return;
  }
  if (action === "settings-reset") { state.settings = JSON.parse(JSON.stringify(savedSettings)); render(); return; }
  if (action === "tree-settings") { state.modal = { type: "tree-settings", kind: state.section }; render(); return; }
});

render();
