// 前台和后台共用的数据结构与本地存储方法。
(function attachPortfolioStore() {
  const STORAGE_KEY = "liumingyuan-portfolio-data-v1";
  const CURRENT_DATA_VERSION = 2;

  const defaultPortfolioData = {
    dataVersion: CURRENT_DATA_VERSION,
    personal: {
      name: "刘明远",
      jobDirection: "跨境电商美工 / 新媒体视觉设计 / AI辅助电商设计",
      heroTitle: "刘明远｜跨境电商视觉设计作品集",
      heroSubtitle: "PS精修 × AI出图 × 详情页设计 × 短视频剪辑",
      introduction: "我擅长将 Photoshop 电商设计能力与 AI 工具结合，完成从产品素材处理、主图设计、SKU图精修、详情页制作到短视频剪辑的视觉内容闭环，能根据亚马逊、速卖通、Shopee、淘宝、拼多多等平台风格进行差异化设计。",
      contact: "手机：15655198695 / 微信：lmy6623205"
    },
    skills: [
      { id: "skill-1", title: "PS电商精修", description: "抠图、调色、光影、合成、材质增强" },
      { id: "skill-2", title: "主图/SKU图设计", description: "卖点图、白底图、规格图、套餐图" },
      { id: "skill-3", title: "详情页设计", description: "痛点、卖点、场景、参数、对比、购买理由" },
      { id: "skill-4", title: "AI图片生成", description: "产品场景图、AI模特图、背景生成、批量套图" },
      { id: "skill-5", title: "AI视频素材", description: "可灵、Runway、Pika 类工具生成动态素材" },
      { id: "skill-6", title: "剪辑能力", description: "剪映、PR、字幕、配音、节奏、封面" },
      { id: "skill-7", title: "平台适配", description: "Amazon、AliExpress、Shopee、淘宝、拼多多" },
      { id: "skill-8", title: "工作闭环", description: "素材整理、出图、上架配合、数据复盘" }
    ],
    projects: [
      {
        id: "case1",
        title: "家居收纳产品跨境电商视觉设计",
        type: "主图 / SKU图 / 详情页 / 场景图 / 视频封面",
        background: "模拟跨境电商家居收纳类产品上架需求，需要完成从产品主图、SKU图、详情页到短视频封面的完整视觉内容。",
        goal: "围绕“大容量、加厚耐用、多场景适用”三个核心卖点，提升商品点击率和用户理解效率，让买家快速看懂产品用途、材质、尺寸和使用场景。",
        myWork: "负责整套产品上架视觉内容策划与设计执行，包括白底主图、卖点图、场景图、SKU图、详情页长图和短视频封面，同时利用 AI 工具辅助生成场景方向、文案整理和页面结构提炼，再进入 Photoshop 完成精修与统一输出。",
        tools: "Photoshop、ChatGPT、AI图片生成工具、剪映",
        platforms: "Amazon、AliExpress、Shopee、淘宝、拼多多",
        deliverables: "主图1张、卖点图2张、场景图2张、SKU图1张、详情页长图1张、短视频封面1张。",
        cover: {
          path: "images/main-images/case1-main.png",
          fileData: ""
        },
        details: [
          {
            id: "case1-detail-1",
            title: "主图白底图：产品主体展示",
            asset: {
              path: "images/main-images/case1-main.png",
              fileData: ""
            }
          },
          {
            id: "case1-detail-2",
            title: "卖点图：大容量收纳卖点",
            asset: {
              path: "images/main-images/case1-selling-01.png",
              fileData: ""
            }
          },
          {
            id: "case1-detail-3",
            title: "卖点图：加厚耐用细节",
            asset: {
              path: "images/main-images/case1-selling-02.png",
              fileData: ""
            }
          },
          {
            id: "case1-detail-4",
            title: "场景图：卧室收纳应用",
            asset: {
              path: "images/ai-scenes/case1-bedroom.png",
              fileData: ""
            }
          },
          {
            id: "case1-detail-5",
            title: "场景图：浴室洗护收纳",
            asset: {
              path: "images/ai-scenes/case1-bathroom.png",
              fileData: ""
            }
          },
          {
            id: "case1-detail-6",
            title: "SKU图：颜色可选与尺寸参数",
            asset: {
              path: "images/sku-images/case1-sku.png",
              fileData: ""
            }
          },
          {
            id: "case1-detail-7",
            title: "详情页：完整商品长图",
            asset: {
              path: "images/detail-pages/case1-detail.png",
              fileData: ""
            }
          },
          {
            id: "case1-detail-8",
            title: "短视频封面：收纳前后对比",
            asset: {
              path: "images/video-covers/case1-cover.png",
              fileData: ""
            }
          }
        ]
      },
      {
        id: "case2",
        title: "耳环饰品跨境电商视觉设计",
        type: "主图 / 模特佩戴图 / 详情页 / 视频封面",
        background: "模拟饰品类跨境电商上架需求，围绕耳环产品完成白底主图、佩戴图、卖点图、详情图和短视频封面设计，突出轻奢感与上身效果。",
        goal: "围绕“上耳显脸小、轻盈百搭、通勤聚会都能戴”三个方向，提升产品点击率和佩戴代入感，让买家快速理解款式气质、细节质感和搭配场景。",
        myWork: "负责整套饰品视觉方向制定与输出，包括主图构图、AI 模特佩戴图生成、卖点排版、细节特写、详情页长图和短视频封面设计，并统一金属质感、肤色和页面风格。",
        tools: "Photoshop、ChatGPT、AI图片生成工具、剪映",
        platforms: "Amazon、AliExpress、Shopee、淘宝",
        deliverables: "主图1张、卖点图2张、佩戴场景图2张、SKU图1张、详情页长图1张、短视频封面1张。",
        cover: {
          path: "images/main-images/case2-main.png",
          fileData: ""
        },
        details: [
          { id: "case2-detail-1", title: "主图：耳环白底展示", asset: { path: "images/main-images/case2-main.png", fileData: "" } },
          { id: "case2-detail-2", title: "卖点图：轻奢气质展示", asset: { path: "images/main-images/case2-selling-01.png", fileData: "" } },
          { id: "case2-detail-3", title: "卖点图：细节质感展示", asset: { path: "images/main-images/case2-selling-02.png", fileData: "" } },
          { id: "case2-detail-4", title: "场景图：通勤佩戴氛围", asset: { path: "images/ai-scenes/case2-scene-01.png", fileData: "" } },
          { id: "case2-detail-5", title: "场景图：约会佩戴氛围", asset: { path: "images/ai-scenes/case2-scene-02.png", fileData: "" } },
          { id: "case2-detail-6", title: "SKU图：款式与尺寸说明", asset: { path: "images/sku-images/case2-sku.png", fileData: "" } },
          { id: "case2-detail-7", title: "详情页：完整商品长图", asset: { path: "images/detail-pages/case2-detail.png", fileData: "" } },
          { id: "case2-detail-8", title: "短视频封面：耳环上身展示", asset: { path: "images/video-covers/case2-cover.png", fileData: "" } }
        ]
      },
      {
        id: "case3",
        title: "便携榨汁机跨境电商视觉设计",
        type: "主图 / 参数图 / 场景图 / 详情页 / 视频封面",
        background: "模拟便携榨汁机类产品的跨境电商上架需求，需要输出白底主图、功能卖点图、场景图、规格参数图、详情页与短视频封面。",
        goal: "围绕“便携轻巧、快速榨汁、居家外出都能用”三个核心卖点，强化商品点击吸引力和功能理解效率，让买家快速看懂使用场景、容量、结构和清洗方式。",
        myWork: "负责榨汁机整套上架视觉设计，包括主图、功能卖点图、使用场景图、参数图、详情页长图和视频封面，并统一页面信息层级与产品质感。",
        tools: "Photoshop、ChatGPT、AI图片生成工具、剪映",
        platforms: "Amazon、AliExpress、Shopee、淘宝、拼多多",
        deliverables: "主图1张、卖点图2张、场景图2张、参数图1张、详情页长图1张、短视频封面1张。",
        cover: {
          path: "images/main-images/case3-main.png",
          fileData: ""
        },
        details: [
          { id: "case3-detail-1", title: "主图：榨汁机白底展示", asset: { path: "images/main-images/case3-main.png", fileData: "" } },
          { id: "case3-detail-2", title: "卖点图：便携轻巧", asset: { path: "images/main-images/case3-selling-01.png", fileData: "" } },
          { id: "case3-detail-3", title: "卖点图：快速榨汁功能", asset: { path: "images/main-images/case3-selling-02.png", fileData: "" } },
          { id: "case3-detail-4", title: "场景图：厨房使用场景", asset: { path: "images/ai-scenes/case3-scene-01.png", fileData: "" } },
          { id: "case3-detail-5", title: "场景图：外出携带场景", asset: { path: "images/ai-scenes/case3-scene-02.png", fileData: "" } },
          { id: "case3-detail-6", title: "SKU图：颜色与容量参数", asset: { path: "images/sku-images/case3-sku.png", fileData: "" } },
          { id: "case3-detail-7", title: "详情页：完整商品长图", asset: { path: "images/detail-pages/case3-detail.png", fileData: "" } },
          { id: "case3-detail-8", title: "短视频封面：鲜榨果汁展示", asset: { path: "images/video-covers/case3-cover.png", fileData: "" } }
        ]
      },
      {
        id: "case4",
        title: "户外折叠收纳箱电商视觉设计",
        type: "主图 / 卖点图 / 场景图 / 详情页 / 视频封面",
        background: "模拟户外折叠收纳箱产品的电商上架需求，需要围绕露营、后备箱收纳和家用整理等方向完成整套视觉展示内容。",
        goal: "围绕“可折叠、省空间、大容量、户外家用两用”几个核心卖点，提升产品点击率和场景代入感，让买家快速看懂产品用途、展开方式、容量和收纳优势。",
        myWork: "负责户外折叠收纳箱整套产品视觉策划与执行，包括主图、卖点图、露营场景图、车载场景图、参数图、详情页长图及短视频封面输出，并统一版式和风格表达。",
        tools: "Photoshop、ChatGPT、AI图片生成工具、剪映",
        platforms: "Amazon、AliExpress、Shopee、淘宝、拼多多",
        deliverables: "主图1张、卖点图2张、场景图2张、参数图1张、详情页长图1张、短视频封面1张。",
        cover: {
          path: "images/main-images/case4-main.png",
          fileData: ""
        },
        details: [
          { id: "case4-detail-1", title: "主图：折叠收纳箱白底展示", asset: { path: "images/main-images/case4-main.png", fileData: "" } },
          { id: "case4-detail-2", title: "卖点图：可折叠省空间", asset: { path: "images/main-images/case4-selling-01.png", fileData: "" } },
          { id: "case4-detail-3", title: "卖点图：大容量承重展示", asset: { path: "images/main-images/case4-selling-02.png", fileData: "" } },
          { id: "case4-detail-4", title: "场景图：户外露营使用", asset: { path: "images/ai-scenes/case4-scene-01.png", fileData: "" } },
          { id: "case4-detail-5", title: "场景图：后备箱收纳使用", asset: { path: "images/ai-scenes/case4-scene-02.png", fileData: "" } },
          { id: "case4-detail-6", title: "SKU图：尺寸结构参数", asset: { path: "images/sku-images/case4-sku.png", fileData: "" } },
          { id: "case4-detail-7", title: "详情页：完整商品长图", asset: { path: "images/detail-pages/case4-detail.png", fileData: "" } },
          { id: "case4-detail-8", title: "短视频封面：折叠前后对比", asset: { path: "images/video-covers/case4-cover.png", fileData: "" } }
        ]
      }
    ],
    platforms: [
      { id: "platform-1", name: "Amazon", description: "真实、干净、白底、专业" },
      { id: "platform-2", name: "AliExpress", description: "卖点明确、参数清晰、促销感" },
      { id: "platform-3", name: "Shopee", description: "移动端优先、色彩活跃、活动氛围" },
      { id: "platform-4", name: "淘宝", description: "详情完整、场景丰富、转化导向" },
      { id: "platform-5", name: "拼多多", description: "利益点突出、对比强、信息直接" }
    ],
    workflow: [
      "产品资料接收",
      "竞品分析",
      "卖点提炼",
      "AI生成素材",
      "PS精修合成",
      "主图 / SKU / 详情页输出",
      "短视频剪辑",
      "配合运营上架",
      "数据反馈优化",
      "模板沉淀复用"
    ],
    interview: [
      {
        id: "interview-1",
        question: "我擅长哪些品类？",
        answer: "我比较擅长家居收纳、小家电、饰品配件、礼品摆件这类对视觉表达要求比较高的品类。这些品类既看主图点击率，也依赖详情页和场景图去表达材质、氛围感和使用方式，所以我会根据不同品类调整画面重点和信息表达方式。"
      },
      {
        id: "interview-2",
        question: "AI工具具体怎么用？",
        answer: "我使用 AI 的核心不是完全替代设计，而是提升素材生产效率。前期可以用 AI 生成场景背景、模特图或动态素材，再进入 Photoshop 做结构修正、光影统一、质感精修和商用化处理，这样既快，也更适合电商上架使用。"
      },
      {
        id: "interview-3",
        question: "入职后怎么开展工作？",
        answer: "入职后我会先熟悉公司的核心品类、平台重点和现有爆款视觉，再把工作梳理成固定流程，包括资料接收、竞品分析、卖点提炼、主图详情页输出、上架配合和数据复盘。前期快速接上团队节奏，后期再通过模板化和 AI 工具提升效率。"
      }
    ],
    externalLink: {
      label: "外部资料",
      title: "跨境电商面试技能整理",
      description: "可作为面试前复习材料，也适合在现场展示补充说明。",
      url: "https://chatgpt.com/s/m_69fac30e316081918735d13efbd66207"
    }
  };

  function deepClone(data) {
    return JSON.parse(JSON.stringify(data));
  }

  function getPinnedDefaultProjects() {
    return deepClone(defaultPortfolioData.projects);
  }

  function safeStorage(action, fallback) {
    try {
      return action();
    } catch (error) {
      return fallback;
    }
  }

  function createId(prefix) {
    return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
  }

  function normalizeAsset(asset) {
    return {
      path: asset?.path || "",
      fileData: asset?.fileData || ""
    };
  }

  function normalizeSkill(skill) {
    return {
      id: skill?.id || createId("skill"),
      title: skill?.title || "",
      description: skill?.description || ""
    };
  }

  function normalizeProject(project) {
    return {
      id: project?.id || createId("project"),
      title: project?.title || "",
      type: project?.type || "",
      background: project?.background || "",
      goal: project?.goal || "",
      myWork: project?.myWork || "",
      tools: project?.tools || "",
      platforms: project?.platforms || "",
      deliverables: project?.deliverables || "",
      cover: normalizeAsset(project?.cover),
      details: Array.isArray(project?.details)
        ? project.details.map((detail) => ({
            id: detail?.id || createId("detail"),
            title: detail?.title || "",
            asset: normalizeAsset(detail?.asset)
          }))
        : []
    };
  }

  function normalizeData(rawData) {
    const fallback = deepClone(defaultPortfolioData);
    const rawVersion = Number(rawData?.dataVersion || 0);

    const normalizedProjects = Array.isArray(rawData?.projects)
      ? rawData.projects.map(normalizeProject)
      : fallback.projects;

    if (rawVersion < CURRENT_DATA_VERSION) {
      const pinnedProjects = getPinnedDefaultProjects();

      pinnedProjects.forEach((pinnedProject) => {
        const targetIndex = normalizedProjects.findIndex((project) => project.id === pinnedProject.id);
        if (targetIndex >= 0) {
          normalizedProjects[targetIndex] = pinnedProject;
        } else {
          normalizedProjects.push(pinnedProject);
        }
      });
    }

    return {
      dataVersion: CURRENT_DATA_VERSION,
      personal: {
        ...fallback.personal,
        ...(rawData?.personal || {})
      },
      skills: Array.isArray(rawData?.skills)
        ? rawData.skills.map(normalizeSkill)
        : fallback.skills,
      projects: normalizedProjects,
      platforms: Array.isArray(rawData?.platforms) && rawData.platforms.length
        ? rawData.platforms.map((platform) => ({
            id: platform?.id || createId("platform"),
            name: platform?.name || "",
            description: platform?.description || ""
          }))
        : fallback.platforms,
      workflow: Array.isArray(rawData?.workflow) && rawData.workflow.length
        ? rawData.workflow.map((item) => String(item || ""))
        : fallback.workflow,
      interview: Array.isArray(rawData?.interview) && rawData.interview.length
        ? rawData.interview.map((item) => ({
            id: item?.id || createId("interview"),
            question: item?.question || "",
            answer: item?.answer || ""
          }))
        : fallback.interview,
      externalLink: {
        ...fallback.externalLink,
        ...(rawData?.externalLink || {})
      }
    };
  }

  function load() {
    const raw = safeStorage(() => window.localStorage.getItem(STORAGE_KEY), null);

    if (!raw) {
      return deepClone(defaultPortfolioData);
    }

    try {
      return normalizeData(JSON.parse(raw));
    } catch (error) {
      return deepClone(defaultPortfolioData);
    }
  }

  function save(data) {
    const normalized = normalizeData(data);
    safeStorage(() => {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
      return true;
    }, false);
    return normalized;
  }

  function reset() {
    const cloned = deepClone(defaultPortfolioData);
    save(cloned);
    return cloned;
  }

  function clear() {
    safeStorage(() => window.localStorage.removeItem(STORAGE_KEY), null);
  }

  function resolveImage(asset) {
    if (!asset) {
      return "";
    }

    if (typeof asset === "string") {
      return asset;
    }

    return asset.fileData || asset.path || "";
  }

  function exportData(data) {
    const blob = new Blob([JSON.stringify(normalizeData(data), null, 2)], {
      type: "application/json"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "portfolio-data.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function readFileAsText(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(reader.error);
      reader.readAsText(file, "utf-8");
    });
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }

  window.PortfolioStore = {
    STORAGE_KEY,
    defaultData: deepClone(defaultPortfolioData),
    deepClone,
    createId,
    normalizeData,
    resolveImage,
    load,
    save,
    reset,
    clear,
    exportData,
    readFileAsText,
    readFileAsDataUrl
  };
})();
