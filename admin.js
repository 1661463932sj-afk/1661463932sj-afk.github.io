const state = {
  data: window.PortfolioStore.load()
};

const personalFields = {
  name: document.getElementById("personal-name"),
  jobDirection: document.getElementById("personal-direction"),
  heroTitle: document.getElementById("personal-title"),
  heroSubtitle: document.getElementById("personal-subtitle"),
  introduction: document.getElementById("personal-introduction"),
  contact: document.getElementById("personal-contact")
};

const skillsEditor = document.getElementById("skills-editor");
const projectsEditor = document.getElementById("projects-editor");
const saveStatus = document.getElementById("save-status");

const saveButtons = [
  document.getElementById("save-button"),
  document.getElementById("save-button-inline")
];
const resetButtons = [
  document.getElementById("reset-button"),
  document.getElementById("reset-button-inline")
];
const exportButtons = [
  document.getElementById("export-button"),
  document.getElementById("export-button-inline")
];
const importInputs = [
  document.getElementById("import-file"),
  document.getElementById("import-file-inline")
];

function setStatus(message) {
  saveStatus.textContent = message;
}

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function markDirty() {
  setStatus("当前状态：有未保存修改");
}

function syncPersonalFromInputs() {
  state.data.personal = {
    ...state.data.personal,
    name: personalFields.name.value.trim(),
    jobDirection: personalFields.jobDirection.value.trim(),
    heroTitle: personalFields.heroTitle.value.trim(),
    heroSubtitle: personalFields.heroSubtitle.value.trim(),
    introduction: personalFields.introduction.value.trim(),
    contact: personalFields.contact.value.trim()
  };
  markDirty();
}

function bindPersonalFields() {
  personalFields.name.value = state.data.personal.name;
  personalFields.jobDirection.value = state.data.personal.jobDirection;
  personalFields.heroTitle.value = state.data.personal.heroTitle;
  personalFields.heroSubtitle.value = state.data.personal.heroSubtitle;
  personalFields.introduction.value = state.data.personal.introduction;
  personalFields.contact.value = state.data.personal.contact;

  Object.values(personalFields).forEach((input) => {
    input.oninput = syncPersonalFromInputs;
  });
}

function buildSkillCard(skill, index) {
  return `
    <article class="editor-card" data-skill-id="${escapeHtml(skill.id)}">
      <div class="editor-card-head">
        <div>
          <span class="editor-card-index">技能 ${index + 1}</span>
          <h3>技能卡片</h3>
        </div>
        <button class="mini-button danger" type="button" data-remove-skill="${escapeHtml(skill.id)}">删除</button>
      </div>
      <div class="form-grid compact">
        <label class="field">
          <span>技能标题</span>
          <input type="text" data-skill-field="title" data-skill-id="${escapeHtml(skill.id)}" value="${escapeHtml(skill.title)}">
        </label>
        <label class="field full">
          <span>技能说明</span>
          <textarea rows="3" data-skill-field="description" data-skill-id="${escapeHtml(skill.id)}">${escapeHtml(skill.description)}</textarea>
        </label>
      </div>
    </article>
  `;
}

function renderSkillsEditor() {
  skillsEditor.innerHTML = state.data.skills.map(buildSkillCard).join("");

  skillsEditor.querySelectorAll("[data-skill-field]").forEach((field) => {
    field.addEventListener("input", (event) => {
      const skill = state.data.skills.find((item) => item.id === event.target.dataset.skillId);
      if (!skill) {
        return;
      }
      skill[event.target.dataset.skillField] = event.target.value;
      markDirty();
    });
  });

  skillsEditor.querySelectorAll("[data-remove-skill]").forEach((button) => {
    button.addEventListener("click", () => {
      state.data.skills = state.data.skills.filter((item) => item.id !== button.dataset.removeSkill);
      renderSkillsEditor();
      markDirty();
    });
  });
}

function buildImageEditor(asset, projectId, detailId, type, label) {
  const source = window.PortfolioStore.resolveImage(asset);
  return `
    <div class="image-editor" data-project-id="${escapeHtml(projectId)}" data-detail-id="${escapeHtml(detailId || "")}" data-image-type="${escapeHtml(type)}">
      <div class="image-preview ${source ? "" : "is-empty"}">
        ${source ? `<img src="${escapeHtml(source)}" alt="${escapeHtml(label)}">` : `<span>暂无预览</span>`}
      </div>
      <div class="image-fields">
        <label class="field full">
          <span>${escapeHtml(label)}路径</span>
          <input type="text" data-image-field="path" value="${escapeHtml(asset.path)}" placeholder="images/main-images/case1-main.jpg">
        </label>
        <label class="field full">
          <span>上传本地图片预览</span>
          <input type="file" data-image-upload accept="image/*">
        </label>
        <button class="mini-button" type="button" data-clear-image>清除本地预览</button>
      </div>
    </div>
  `;
}

function buildDetailEditor(project, detail, detailIndex) {
  return `
    <div class="detail-editor" data-project-id="${escapeHtml(project.id)}" data-detail-id="${escapeHtml(detail.id)}">
      <div class="detail-editor-head">
        <strong>详情图 ${detailIndex + 1}</strong>
        <button class="mini-button danger" type="button" data-remove-detail="${escapeHtml(detail.id)}" data-project-id="${escapeHtml(project.id)}">删除详情图</button>
      </div>
      <div class="form-grid compact">
        <label class="field full">
          <span>详情图片标题</span>
          <input type="text" data-detail-field="title" data-project-id="${escapeHtml(project.id)}" data-detail-id="${escapeHtml(detail.id)}" value="${escapeHtml(detail.title)}">
        </label>
      </div>
      ${buildImageEditor(detail.asset, project.id, detail.id, "detail", `详情图 ${detailIndex + 1}`)}
    </div>
  `;
}

function buildProjectCard(project, index) {
  return `
    <article class="editor-card project-editor" data-project-id="${escapeHtml(project.id)}">
      <div class="editor-card-head">
        <div>
          <span class="editor-card-index">案例 ${index + 1}</span>
          <h3>${escapeHtml(project.title || "未命名案例")}</h3>
        </div>
        <button class="mini-button danger" type="button" data-remove-project="${escapeHtml(project.id)}">删除案例</button>
      </div>
      <div class="form-grid">
        <label class="field full">
          <span>案例标题</span>
          <input type="text" data-project-field="title" data-project-id="${escapeHtml(project.id)}" value="${escapeHtml(project.title)}">
        </label>
        <label class="field">
          <span>项目类型</span>
          <input type="text" data-project-field="type" data-project-id="${escapeHtml(project.id)}" value="${escapeHtml(project.type)}">
        </label>
        <label class="field full">
          <span>项目背景</span>
          <textarea rows="3" data-project-field="background" data-project-id="${escapeHtml(project.id)}">${escapeHtml(project.background)}</textarea>
        </label>
        <label class="field full">
          <span>设计目标</span>
          <textarea rows="3" data-project-field="goal" data-project-id="${escapeHtml(project.id)}">${escapeHtml(project.goal)}</textarea>
        </label>
        <label class="field full">
          <span>我的工作</span>
          <textarea rows="3" data-project-field="myWork" data-project-id="${escapeHtml(project.id)}">${escapeHtml(project.myWork)}</textarea>
        </label>
        <label class="field">
          <span>使用工具</span>
          <input type="text" data-project-field="tools" data-project-id="${escapeHtml(project.id)}" value="${escapeHtml(project.tools)}">
        </label>
        <label class="field">
          <span>适配平台</span>
          <input type="text" data-project-field="platforms" data-project-id="${escapeHtml(project.id)}" value="${escapeHtml(project.platforms)}">
        </label>
        <label class="field full">
          <span>最终产出</span>
          <textarea rows="3" data-project-field="deliverables" data-project-id="${escapeHtml(project.id)}">${escapeHtml(project.deliverables)}</textarea>
        </label>
      </div>

      <div class="subsection-block">
        <div class="subsection-head">
          <h4>首页封面图</h4>
        </div>
        ${buildImageEditor(project.cover, project.id, "", "cover", "封面图")}
      </div>

      <div class="subsection-block">
        <div class="subsection-head">
          <h4>详情图片列表</h4>
          <button class="mini-button" type="button" data-add-detail="${escapeHtml(project.id)}">新增详情图</button>
        </div>
        <div class="detail-list">
          ${project.details.map((detail, detailIndex) => buildDetailEditor(project, detail, detailIndex)).join("") || `<p class="empty-hint">当前还没有详情图片，点击“新增详情图”开始添加。</p>`}
        </div>
      </div>
    </article>
  `;
}

function getProject(projectId) {
  return state.data.projects.find((item) => item.id === projectId);
}

function getDetail(project, detailId) {
  return project.details.find((item) => item.id === detailId);
}

function updateImagePreview(wrapper, asset) {
  const preview = wrapper.querySelector(".image-preview");
  const source = window.PortfolioStore.resolveImage(asset);
  preview.classList.toggle("is-empty", !source);
  preview.innerHTML = source ? `<img src="${escapeHtml(source)}" alt="图片预览">` : `<span>暂无预览</span>`;
}

function bindImageEditors() {
  projectsEditor.querySelectorAll(".image-editor").forEach((wrapper) => {
    const project = getProject(wrapper.dataset.projectId);
    if (!project) {
      return;
    }

    const asset = wrapper.dataset.imageType === "cover"
      ? project.cover
      : getDetail(project, wrapper.dataset.detailId)?.asset;

    if (!asset) {
      return;
    }

    const pathInput = wrapper.querySelector("[data-image-field='path']");
    const uploadInput = wrapper.querySelector("[data-image-upload]");
    const clearButton = wrapper.querySelector("[data-clear-image]");

    pathInput.addEventListener("input", () => {
      asset.path = pathInput.value.trim();
      updateImagePreview(wrapper, asset);
      markDirty();
    });

    uploadInput.addEventListener("change", async () => {
      const [file] = uploadInput.files || [];
      if (!file) {
        return;
      }

      asset.fileData = await window.PortfolioStore.readFileAsDataUrl(file);
      updateImagePreview(wrapper, asset);
      markDirty();
    });

    clearButton.addEventListener("click", () => {
      asset.fileData = "";
      uploadInput.value = "";
      updateImagePreview(wrapper, asset);
      markDirty();
    });
  });
}

function renderProjectsEditor() {
  projectsEditor.innerHTML = state.data.projects.map(buildProjectCard).join("");

  projectsEditor.querySelectorAll("[data-project-field]").forEach((field) => {
    field.addEventListener("input", (event) => {
      const project = getProject(event.target.dataset.projectId);
      if (!project) {
        return;
      }
      project[event.target.dataset.projectField] = event.target.value;
      markDirty();
    });
  });

  projectsEditor.querySelectorAll("[data-detail-field]").forEach((field) => {
    field.addEventListener("input", (event) => {
      const project = getProject(event.target.dataset.projectId);
      const detail = project ? getDetail(project, event.target.dataset.detailId) : null;
      if (!detail) {
        return;
      }
      detail[event.target.dataset.detailField] = event.target.value;
      markDirty();
    });
  });

  projectsEditor.querySelectorAll("[data-remove-project]").forEach((button) => {
    button.addEventListener("click", () => {
      state.data.projects = state.data.projects.filter((item) => item.id !== button.dataset.removeProject);
      renderProjectsEditor();
      markDirty();
    });
  });

  projectsEditor.querySelectorAll("[data-add-detail]").forEach((button) => {
    button.addEventListener("click", () => {
      const project = getProject(button.dataset.addDetail);
      if (!project) {
        return;
      }
      project.details.push({
        id: window.PortfolioStore.createId("detail"),
        title: "新的详情图",
        asset: {
          path: "",
          fileData: ""
        }
      });
      renderProjectsEditor();
      markDirty();
    });
  });

  projectsEditor.querySelectorAll("[data-remove-detail]").forEach((button) => {
    button.addEventListener("click", () => {
      const project = getProject(button.dataset.projectId);
      if (!project) {
        return;
      }
      project.details = project.details.filter((item) => item.id !== button.dataset.removeDetail);
      renderProjectsEditor();
      markDirty();
    });
  });

  bindImageEditors();
}

function saveAll() {
  syncPersonalFromInputs();
  state.data = window.PortfolioStore.save(state.data);
  setStatus("当前状态：已保存到浏览器本地");
}

function resetAll() {
  state.data = window.PortfolioStore.reset();
  renderAll();
  setStatus("当前状态：已恢复默认数据");
}

function exportAll() {
  syncPersonalFromInputs();
  window.PortfolioStore.exportData(state.data);
  setStatus("当前状态：已导出 portfolio-data.json");
}

async function importData(file) {
  if (!file) {
    return;
  }

  const raw = await window.PortfolioStore.readFileAsText(file);
  const parsed = JSON.parse(raw);
  state.data = window.PortfolioStore.normalizeData(parsed);
  window.PortfolioStore.save(state.data);
  renderAll();
  setStatus("当前状态：已导入作品集数据");
}

function renderAll() {
  bindPersonalFields();
  renderSkillsEditor();
  renderProjectsEditor();
}

document.getElementById("add-skill-button").addEventListener("click", () => {
  state.data.skills.push({
    id: window.PortfolioStore.createId("skill"),
    title: "新的技能标题",
    description: "请输入技能说明"
  });
  renderSkillsEditor();
  markDirty();
});

document.getElementById("add-project-button").addEventListener("click", () => {
  state.data.projects.push({
    id: window.PortfolioStore.createId("project"),
    title: "新的作品案例",
    type: "项目类型",
    background: "请输入项目背景",
    goal: "请输入设计目标",
    myWork: "请输入我的工作",
    tools: "请输入使用工具",
    platforms: "请输入适配平台",
    deliverables: "请输入最终产出",
    cover: {
      path: "",
      fileData: ""
    },
    details: []
  });
  renderProjectsEditor();
  markDirty();
});

saveButtons.forEach((button) => button.addEventListener("click", saveAll));
resetButtons.forEach((button) => button.addEventListener("click", resetAll));
exportButtons.forEach((button) => button.addEventListener("click", exportAll));

importInputs.forEach((input) => {
  input.addEventListener("change", async () => {
    const [file] = input.files || [];
    if (!file) {
      return;
    }

    try {
      await importData(file);
    } catch (error) {
      setStatus("当前状态：导入失败，请检查 JSON 文件格式");
    }

    input.value = "";
  });
});

renderAll();
setStatus("当前状态：已加载本地作品集数据");
