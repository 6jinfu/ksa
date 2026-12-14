const radarWidth = 430;
const radarHeight = 440;
const radarRadius = 129;
const centerX = radarWidth / 2;
const centerY = radarHeight / 2;

const radarSeries = [
  { key: "required", label: "岗位所需", color: "#f25246" },
  { key: "before", label: "前测", color: "#1890ff" },
  { key: "after", label: "后测", color: "#f4ac4c" }
];
const cardCategories = ["专业技能", "AI素养", "人机协同"];
const requiredCourseOrder = [8, 2, 5, 10];
const abilitySelections = learnerRadars.map(() => ({ all: true, names: new Set() }));
const tooltip = document.querySelector("#radar-tooltip");
let recommendationMode = "advanced";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function radarPoint(index, distance, count) {
  const angle = -Math.PI / 2 - index * Math.PI * 2 / count;
  return [centerX + Math.cos(angle) * distance, centerY + Math.sin(angle) * distance];
}

function radarGrid(abilities) {
  const count = abilities.length;
  const rings = [];
  for (let level = 1; level <= 5; level += 1) {
    const distance = radarRadius * level / 5;
    const points = abilities.map((_, index) => radarPoint(index, distance, count).join(","));
    rings.push(`<polygon points="${points.join(" ")}" fill="none" stroke="#e8ebf0"/>`);
    rings.push(`<text x="${centerX - 8}" y="${centerY - distance}" fill="#403f4675" text-anchor="end" dominant-baseline="central">L${level}</text>`);
  }
  const axes = abilities.map(({ name }, index) => {
    const [x, y] = radarPoint(index, radarRadius, count);
    const [labelX, labelY] = radarPoint(index, radarRadius + 15, count);
    const onCenter = Math.abs(labelX - centerX) < 1;
    const anchor = onCenter ? "middle" : labelX < centerX ? "end" : "start";
    const labelOffset = onCenter ? (labelY < centerY ? -6 : 6) : 0;
    return `<line x1="${centerX}" y1="${centerY}" x2="${x}" y2="${y}" stroke="#e8ebf0"/><text x="${labelX}" y="${labelY + labelOffset}" text-anchor="${anchor}" dominant-baseline="central" fill="#403f46">${escapeHtml(name)}</text>`;
  });
  return rings.concat(axes).join("");
}

function showRadarTooltip(chart, ability, series) {
  const level = ability[series.key] || 0;
  const score = series.key === "before" && ability.score ? ` 胜任力得分: ${ability.score}` : "";
  tooltip.innerHTML = `<p>${escapeHtml(ability.name)}</p><p>等级：${level ? `L${level}` : "--"}${escapeHtml(score)}</p><p>详细描述：${escapeHtml(ability.descriptions?.[level] || "暂无")}</p>`;
  tooltip.style.borderColor = series.color;
  tooltip.hidden = false;
  const bounds = chart.getBoundingClientRect();
  tooltip.style.left = `${Math.max(12, Math.min(bounds.left + bounds.width / 2, window.innerWidth - tooltip.offsetWidth - 12))}px`;
  tooltip.style.top = `${Math.max(12, Math.min(bounds.top + bounds.height / 2, window.innerHeight - tooltip.offsetHeight - 12))}px`;
}

function renderRadarCharts() {
  const container = document.querySelector("#radar-charts");
  container.innerHTML = learnerRadars.map((radar, index) => `
    <section aria-labelledby="radar-title-${index}">
      <h2 id="radar-title-${index}" class="radar-title">${escapeHtml(radar.name)}</h2>
      <div class="radar-chart">
        <svg viewBox="0 0 ${radarWidth} ${radarHeight}" role="group" aria-label="${escapeHtml(radar.name)}雷达图">
          ${radarGrid(radar.abilities)}
          ${[radarSeries[0], radarSeries[2], radarSeries[1]].map((series) => {
            const points = radar.abilities.map((ability, position) => radarPoint(position, radarRadius * (ability[series.key] || 0) / 5, radar.abilities.length));
            const visiblePoints = series.key === "after" ? [points.at(-1)] : points;
            return `<g data-series="${series.key}">
              <polygon points="${points.map((point) => point.join(",")).join(" ")}" fill="none" stroke="${series.color}" stroke-width="2"/>
              ${visiblePoints.map(([x, y], position) => {
                const abilityIndex = series.key === "after" ? radar.abilities.length - 1 : position;
                const ability = radar.abilities[abilityIndex];
                const level = ability[series.key];
                const label = `${series.label}，${ability.name}，${level ? `L${level}` : "暂无等级"}`;
                return `<circle cx="${x}" cy="${y}" r="4" fill="${series.color}" tabindex="0" role="button" aria-label="${escapeHtml(label)}" data-ability="${abilityIndex}"/>`;
              }).join("")}
            </g>`;
          }).join("")}
        </svg>
        <div class="radar-legend" aria-label="图例">
          ${radarSeries.map((series) => `<button type="button" aria-pressed="true" data-legend="${series.key}"><span class="dot" style="--series-color:${series.color}"></span>${series.label}</button>`).join("")}
        </div>
      </div>
    </section>`).join("");

  for (const [index, chart] of [...container.querySelectorAll(".radar-chart")].entries()) {
    chart.addEventListener("pointerleave", () => { tooltip.hidden = true; });
    for (const button of chart.querySelectorAll("[data-legend]")) {
      button.addEventListener("click", () => {
        const isVisible = button.getAttribute("aria-pressed") === "true";
        button.setAttribute("aria-pressed", String(!isVisible));
        chart.querySelector(`[data-series="${button.dataset.legend}"]`).toggleAttribute("hidden", isVisible);
        tooltip.hidden = true;
      });
    }
    for (const point of chart.querySelectorAll("[data-ability]")) {
      const ability = learnerRadars[index].abilities[Number(point.dataset.ability)];
      const series = radarSeries.find((item) => item.key === point.parentElement.dataset.series);
      const show = () => showRadarTooltip(chart, ability, series);
      point.addEventListener("pointerenter", show);
      point.addEventListener("pointerleave", () => { tooltip.hidden = true; });
      point.addEventListener("focus", show);
      point.addEventListener("blur", () => { tooltip.hidden = true; });
      point.addEventListener("click", show);
      point.addEventListener("keydown", (event) => {
        if (event.key === "Escape") tooltip.hidden = true;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          show();
        }
      });
    }
  }
}

function renderCourseFilters() {
  const container = document.querySelector("#course-filters");
  container.innerHTML = learnerRadars.map((radar, index) => `
    <div class="filter-row">
      <span class="truncate" title="${escapeHtml(radar.name)}" id="filter-group-${index}">${escapeHtml(radar.name)}</span>
      <div class="filter-options" role="group" aria-labelledby="filter-group-${index}" data-group="${index}">
        <button class="filter-option" type="button" data-all aria-pressed="true">全部</button>
        ${radar.abilities.map(({ name }) => `<button class="filter-option" type="button" data-ability="${escapeHtml(name)}" aria-pressed="false">${escapeHtml(name)}</button>`).join("")}
      </div>
    </div>`).join("");

  container.addEventListener("click", (event) => {
    const button = event.target.closest(".filter-option");
    if (!button) return;
    const group = button.closest("[data-group]");
    const selection = abilitySelections[Number(group.dataset.group)];
    if (button.hasAttribute("data-all")) {
      selection.all = !selection.all;
      selection.names.clear();
    } else {
      selection.all = false;
      const name = button.dataset.ability;
      if (selection.names.has(name)) selection.names.delete(name);
      else selection.names.add(name);
    }
    for (const option of group.querySelectorAll(".filter-option")) {
      const selected = option.hasAttribute("data-all") ? selection.all : selection.names.has(option.dataset.ability);
      option.setAttribute("aria-pressed", String(selected));
    }
    renderCourseResults();
  });
}

function matchingCourses() {
  const activeAbilities = new Map(learnerRadars.flatMap((radar, index) => {
    const selection = abilitySelections[index];
    return radar.abilities.filter(({ name }) => selection.all || selection.names.has(name)).map((ability) => [ability.name, ability]);
  }));
  const matches = learnerCourses.filter((course) => course.tags.filter(Boolean).some(([name, level]) => {
    const ability = activeAbilities.get(name);
    return ability && (recommendationMode === "required" ? level === ability.required : level > ability.before);
  }));
  if (recommendationMode === "required") {
    matches.sort((a, b) => requiredCourseOrder.indexOf(a.number) - requiredCourseOrder.indexOf(b.number));
  }
  return matches;
}

function renderCourseCard(course) {
  const title = escapeHtml(course.title);
  const tags = cardCategories.map((category, index) => {
    const tag = course.tags[index];
    const label = tag ? `${tag[0]} | L${tag[1]}` : "暂无";
    return `<dt class="truncate" title="${category}">${category}</dt><dd>${tag ? `<span class="course-tag" title="${escapeHtml(label)}">${escapeHtml(label)}</span>` : "暂无"}</dd>`;
  }).join("");
  return `<article class="course-card">
    <a class="course-cover" href="${escapeHtml(course.url)}" target="_blank" rel="noopener noreferrer" aria-label="打开课程：${title}">
      <img src="${escapeHtml(course.cover)}" alt="" loading="lazy" />
      ${course.status ? `<span class="course-ribbon">${escapeHtml(course.status)}</span>` : ""}
    </a>
    <h3 class="course-title truncate" title="${title}">${title}</h3>
    <dl class="course-tags">${tags}</dl>
    <div class="course-meta">
      <span class="truncate" title="讲师：${escapeHtml(course.instructor)}">讲师：${escapeHtml(course.instructor)}</span>
      <span>学时：${escapeHtml(course.hours)}</span><span class="divider" aria-hidden="true"></span><span>学分：${escapeHtml(course.credits)}</span>
    </div>
    <div class="course-stats">
      <img src="./student-assets/views.svg" width="14" height="14" alt="浏览量" /><span>${escapeHtml(course.views)}</span>
      <span class="divider" aria-hidden="true"></span>
      <img src="./student-assets/rating.svg" width="14" height="14" alt="评分" /><span>${escapeHtml(course.rating)}</span>
    </div>
  </article>`;
}

function renderCourseResults() {
  const matches = matchingCourses();
  document.querySelector("#course-results").innerHTML = matches.length
    ? matches.map(renderCourseCard).join("")
    : `<div class="course-empty"><img src="./student-assets/empty.png" width="170" height="170" alt="" /><p>该能力下无对应的课程</p></div>`;
  document.querySelector("#course-announcement").textContent = matches.length ? `找到 ${matches.length} 门课程` : "该能力下无对应的课程";
}

function wireRecommendationMode() {
  const picker = document.querySelector("#course-mode-picker");
  const button = document.querySelector("#course-mode");
  const menu = document.querySelector("#course-mode-options");
  const options = [...menu.querySelectorAll("[role=option]")];

  function setOpen(open, restoreFocus = false) {
    menu.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    if (open) options.find((option) => option.dataset.mode === recommendationMode).focus();
    else if (restoreFocus) button.focus();
  }

  function selectOption(option) {
    recommendationMode = option.dataset.mode;
    button.textContent = option.textContent;
    button.setAttribute("aria-label", `课程推荐方式：${option.textContent}`);
    options.forEach((item) => item.setAttribute("aria-selected", String(item === option)));
    setOpen(false, true);
    renderCourseResults();
  }

  button.addEventListener("click", () => setOpen(menu.hidden));
  button.addEventListener("keydown", (event) => {
    if (["ArrowDown", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      setOpen(true);
    }
  });
  menu.addEventListener("click", (event) => {
    const option = event.target.closest("[role=option]");
    if (option) selectOption(option);
  });
  menu.addEventListener("keydown", (event) => {
    const index = options.indexOf(document.activeElement);
    if (event.key === "Escape") setOpen(false, true);
    else if (event.key === "Tab") setOpen(false, true);
    else if (event.key === "Enter" || event.key === " ") selectOption(options[index]);
    else if (event.key === "Home") options[0].focus();
    else if (event.key === "End") options.at(-1).focus();
    else if (event.key === "ArrowDown") options[Math.min(index + 1, options.length - 1)].focus();
    else if (event.key === "ArrowUp") options[Math.max(index - 1, 0)].focus();
    else return;
    if (event.key !== "Tab") event.preventDefault();
  });
  document.addEventListener("pointerdown", (event) => {
    if (!menu.hidden && !picker.contains(event.target)) setOpen(false);
  });
}

const backToTop = document.querySelector("#back-to-top");
backToTop.addEventListener("click", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
});
window.addEventListener("scroll", () => {
  backToTop.hidden = window.scrollY < 200;
  tooltip.hidden = true;
}, { passive: true });

renderRadarCharts();
renderCourseFilters();
wireRecommendationMode();
renderCourseResults();
