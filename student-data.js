const designCompetencyDescription = [
  "1. 能够根据相关人员的反馈， 制定或修改产品设计流程，确保流程的可执行性",
  "2. 能够准确把握国际市场流行的产品设计思路，并能够将其熟练地应用到现实的产品设计过程中",
  "3. 能够指导他人完成产品设计工作，并能够对问题较多的环节进行总结，以供相关人员借鉴"
].join("\n");

// The descriptions are indexed by level. A score is shown only when the original displays one.
const learnerRadars = [
  {
    name: "产品技能养成",
    abilities: [
      { name: "产品市场分析能力", required: 3, before: 2, score: "1.1", descriptions: {
        2: "熟悉方法工具，能独立进行市场分析",
        3: "丰富的理论实践，成功主导中型项目，可预测1-2年行业方向"
      } },
      { name: "运营数据分析", required: 3, before: 2, score: "1.1", descriptions: {
        2: "深入理解指标，能独立分析并找到规律",
        3: "灵活使用多种工具，能找出隐含规律，推动产品规划"
      } },
      { name: "创意设计能力", required: 3, before: 3, score: "1.1", descriptions: {
        3: "深谙本企业品牌的风格与文化、市场定位、战略规划，通过分析和感悟行业或相关领域的流行与发展趋势，能够独立完成创意设计任务"
      } },
      { name: "产品规划能力", required: 4, before: 5, score: "1.1", descriptions: {
        4: "丰富的理论和实践，能独立完成长短期规划和版本迭代",
        5: "成功主导过多个任务，能将需求与版本完美结合"
      } },
      { name: "产品设计能力", required: 3, before: 3, score: "1.1", descriptions: { 3: designCompetencyDescription } }
    ]
  },
  {
    name: "产品思维素养",
    abilities: [
      { name: "搜集信息", required: 4, before: 5, descriptions: { 4: "-", 5: "-" } },
      { name: "战略思维", required: 3, before: 2, descriptions: { 2: "-", 3: "-" } },
      { name: "业务视角", required: 4, before: 4, descriptions: { 4: "-" } },
      { name: "产品设计", required: 4, before: 3, descriptions: { 3: "-", 4: "-" } },
      { name: "客户导向", required: 4, before: 3, descriptions: { 3: "-", 4: "-" } }
    ]
  },
  {
    name: "产品经理知识构建",
    abilities: [
      { name: "采购知识", required: 3, before: 3, descriptions: {
        3: "熟练掌握三类知识的操作运用原理，精通各种采购、供应商管理以及各 类货物运输技巧"
      } },
      { name: "营销知识", required: 2, before: 1, descriptions: {
        1: "了解 A 、 B 、 C 类的 一般概念及内容框架、 一般原理和方法，对市场较敏 感，有营销意识，能运用营销的理念进行初级的市场开发工作或客户管 理工作",
        2: "1.掌握 A 、 B 、 C 中任意 一 两类营销知识的操作运用原理，对销售工作 有所了解，并有 一定的经验积累 \n2.可综合利用各种 营 销策划知识，开展部分项目的市场调研 、 客户调查 与分析以及指导销售工作，编制简单的营销策划方案"
      } },
      { name: "项目管理知识", required: 3, before: 3, descriptions: {
        3: "1.熟练掌握三类知识的操作运用原理\n2.精通项目所需的各项工作技巧"
      } },
      { name: "专业技术知识_云", required: 3, before: 3, descriptions: {
        3: "1.精通与本领域工作相关的基础理论知识和专业技术知识、技术标准、规范和规程\n2. 熟悉本行业的技术状况和发展趋势，能分析并处理重大技术问题，并能够总结经验"
      } }
    ]
  }
];

const learnerCourseRows = [
  ["内训需求挖掘的望闻问切四步法", "png", "e149cef6a01b4b6fb8c2f4b6cb39c65a", "钟婧", "0.24", "217", "4.7", null, ["战略思维", 4]],
  ["作战主官：目标管理和计划执行", "png", "bb4c5b6a9eb54d0dbb7634f71bbb4b52", "孙春岭", "1.5", "191", "4.8", null, ["战略思维", 3]],
  ["【Monday培训】2020年上半年营销工作总结及下半年重点工作部署", "jpg", "2dbf089a49c44c798e84324f5bfbe121", "暂无", "1", "365", "4.9", null, ["战略思维", 4], "details"],
  ["数字化转型，实现弯道超车的秘诀", "png", "d8b3668ca1b91783f65b652cbb1ef4d7", "李博", "1.5", "130", "5", ["运营数据分析", 4], ["方法论建设", 4]],
  ["基于用户需求的产品设计原则", "png", "1149b25d149d406dedcee85a5de16aaf", "李博", "2.5", "58", "5", ["产品市场分析能力", 3], ["方法论建设", 5]],
  ["企业文化建设与落地：正确认识企业文化", "png", "bb1112512c0365eb5d392fbc7b6cbc63", "陈松", "1", "197", "4", null, ["战略思维", 5], "details"],
  ["Scrapy爬虫的基础操作与应用", "jpg", "1abb00b6d8dd1226bebc2cec3d47828b", "专家团", "1", "29", "5", null, ["战略思维", 5]],
  ["产品情报局系列微课", "jpg", "aaac3ae02e6d4e71a7efc21ccae93d3d", "暂无", "8.33", "675", "5", null, ["战略思维", 3]],
  ["目标转型：不仅用户认可还要资本认可", "png", "e8d87998b92bc0c5e39145d7f373c184", "刘维", "1.5", "184", "4.9", null, ["战略思维", 4]],
  ["思维转型：从产品走向价值的四大驱动", "png", "792769c1032615bee0522c1f5d88220e", "刘维", "1", "530", "4.9", null, ["战略思维", 3], "play", "完成"],
  ["数据分析实战：市场分析", "jpg", "7f113e6615aa1cbf2ed73573a3166f1b", "专家团", "4", "141", "5", ["产品市场分析能力", 4], null]
];

const learnerCourses = learnerCourseRows.map(([title, extension, id, instructor, hours, views, rating, skill, quality, destination = "play", status = ""], index) => ({
  number: index + 1,
  title,
  cover: `./student-assets/course-${String(index + 1).padStart(2, "0")}.${extension}`,
  url: destination === "details"
    ? `https://tbc.21tb.com/els/html/course/course.courseInfo.do?courseId=${id}&courseType=NEW_COURSE_CENTER`
    : `https://tbc.21tb.com/courseSetting/courseLearning/play?courseType=NEW_COURSE_CENTER&courseId=${id}`,
  instructor,
  hours,
  credits: hours,
  views,
  rating,
  tags: [skill, quality, null],
  status
}));
