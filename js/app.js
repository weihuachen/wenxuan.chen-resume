/**
 * 个人简历网站双语交互与渲染逻辑 (js/app.js)
 * 支持中英文实时无缝切换（含 localStorage 记忆与 ?lang=en 网址参数）。
 */

(function () {
  const rootData = window.RESUME_DATA;
  if (!rootData) {
    console.error("未能加载 RESUME_DATA，请检查 js/data.js 是否正确引入。");
    return;
  }

  const SUPPORTED_LANGS = ["zh", "en"];
  const STORAGE_KEY = "personal-resume-lang";

  // 安全读取初始语言：URL 参数 ?lang= > localStorage > defaultLang
  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const queryLang = params.get("lang");
      if (SUPPORTED_LANGS.includes(queryLang)) return queryLang;
    } catch (_) {}

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (_) {}

    return SUPPORTED_LANGS.includes(rootData.defaultLang) ? rootData.defaultLang : "zh";
  }

  function saveLangPreference(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {}
  }

  // 安全转义工具函数
  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // 按点路径读取嵌套文本（例如 "nav.about"）
  function getNested(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : ""), obj);
  }

  // 状态管理
  let currentLang = detectInitialLang();
  let currentActivityFilter = "all";
  let currentHonorFilter = "all";
  let activeModalContext = null; // 记住打开中的弹窗，切换语言时实时同步内容

  function getData() {
    return rootData[currentLang] || rootData.zh;
  }

  // 0. 同步静态 UI 文案与语言切换按钮状态
  function renderStaticUI() {
    const data = getData();
    const ui = data.ui;

    document.documentElement.lang = data.htmlLang || currentLang;
    document.title = data.profile.siteTitle || "Personal Resume";

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && data.profile.metaDescription) {
      metaDesc.setAttribute("content", data.profile.metaDescription);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getNested(ui, el.dataset.i18n);
      if (value) el.textContent = value;
    });

    const printBtn = document.getElementById("print-btn");
    if (printBtn) printBtn.title = ui.actions.printTitle;

    const mobileBtn = document.getElementById("mobile-menu-btn");
    if (mobileBtn) mobileBtn.setAttribute("aria-label", ui.actions.menuLabel);

    const modalClose = document.getElementById("modal-close");
    if (modalClose) modalClose.setAttribute("aria-label", ui.actions.closeModal);

    // 同步语言按钮高亮状态
    document.querySelectorAll("#lang-switch .lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  // 1. 渲染首屏 Hero 与基本信息
  function renderProfile() {
    const data = getData();
    const p = data.profile;
    const ui = data.ui;

    document.getElementById("brand-name").textContent = p.brandName;
    document.getElementById("hero-status").textContent = p.statusPill;
    document.getElementById("hero-title").innerHTML =
      `${escapeHtml(p.greetingPrefix)} <span class="accent-text">${escapeHtml(p.name)}</span>`;
    document.getElementById("hero-subtitle").textContent = p.subtitle;
    document.getElementById("hero-bio").textContent = p.bio;

    const tagsEl = document.getElementById("hero-tags");
    tagsEl.innerHTML = p.tags
      .map(
        (tag) =>
          `<span class="hero-tag"><span aria-hidden="true">${escapeHtml(tag.emoji)}</span>${escapeHtml(tag.label)}</span>`
      )
      .join("");

    const photoFrame = document.getElementById("profile-photo-frame");
    if (p.avatar) {
      photoFrame.classList.add("has-image");
      photoFrame.innerHTML = `<img src="${escapeHtml(p.avatar)}" alt="${escapeHtml(p.name)}" />`;
    } else {
      photoFrame.classList.remove("has-image");
      photoFrame.innerHTML = `
        <div class="avatar-placeholder-icon" aria-hidden="true">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        </div>
        <p class="avatar-placeholder-title">${escapeHtml(ui.hero.avatarPlaceholderTitle)}</p>
        <p class="avatar-placeholder-hint">${escapeHtml(p.avatarHint)}</p>
      `;
    }

    const statsEl = document.getElementById("hero-stats");
    statsEl.innerHTML = p.quickStats
      .map(
        (s) => `
          <div class="quick-stat">
            <span class="quick-stat-value">${escapeHtml(s.value)}</span>
            <span class="quick-stat-label">${escapeHtml(s.label)}</span>
          </div>
        `
      )
      .join("");
  }

  // 2. 渲染课内成绩板块
  function renderAcademics() {
    const a = getData().academics;
    document.getElementById("academics-desc").textContent = a.description;
    document.getElementById("academics-term-label").textContent = a.termLabel;

    const highlightsEl = document.getElementById("academic-highlights");
    highlightsEl.innerHTML = a.highlights
      .map(
        (h) => `
          <div class="stat-card">
            <div class="stat-label">${escapeHtml(h.label)}</div>
            <div class="stat-value">${escapeHtml(h.value)}</div>
            <div class="stat-note">${escapeHtml(h.note)}</div>
          </div>
        `
      )
      .join("");

    const subjectsEl = document.getElementById("subject-list");
    subjectsEl.innerHTML = a.subjects
      .map((s) => {
        const pct = Math.max(0, Math.min(100, Number(s.percent) || 0));
        return `
          <div class="subject-item">
            <div class="subject-item-top">
              <div class="subject-name-wrap">
                <span class="subject-name">${escapeHtml(s.name)}</span>
                <span class="subject-tag">${escapeHtml(s.tag)}</span>
              </div>
              <span class="subject-score">${escapeHtml(s.scoreText)}</span>
            </div>
            <div class="progress-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(s.name)}">
              <div class="progress-fill" style="width: ${pct}%"></div>
            </div>
            ${s.note ? `<p class="subject-note">${escapeHtml(s.note)}</p>` : ""}
          </div>
        `;
      })
      .join("");

    const strengthsEl = document.getElementById("academic-strengths");
    strengthsEl.innerHTML = a.strengths.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

    document.getElementById("teacher-quote").textContent = a.teacherQuote.text;
    document.getElementById("teacher-quote-author").textContent = a.teacherQuote.author;
  }

  // 3. 渲染课外活动筛选栏与卡片
  function renderActivityFilters() {
    const data = getData();
    const filterEl = document.getElementById("activity-filters");
    const categories = [{ key: "all", label: data.ui.filters.all }];
    const seen = new Set();

    data.activities.forEach((act) => {
      if (!seen.has(act.category)) {
        seen.add(act.category);
        categories.push({ key: act.category, label: act.categoryLabel });
      }
    });

    // 若当前筛选值在新语言中不存在则回退到 all
    if (!categories.some((c) => c.key === currentActivityFilter)) {
      currentActivityFilter = "all";
    }

    filterEl.innerHTML = categories
      .map(
        (cat) => `
          <button
            type="button"
            class="filter-pill ${cat.key === currentActivityFilter ? "active" : ""}"
            data-filter="${escapeHtml(cat.key)}"
            role="tab"
            aria-selected="${cat.key === currentActivityFilter}"
          >
            ${escapeHtml(cat.label)}
          </button>
        `
      )
      .join("");

    filterEl.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentActivityFilter = btn.dataset.filter;
        renderActivityFilters();
        renderActivities();
      });
    });
  }

  function renderActivities() {
    const data = getData();
    const gridEl = document.getElementById("activities-grid");
    const list =
      currentActivityFilter === "all"
        ? data.activities
        : data.activities.filter((act) => act.category === currentActivityFilter);

    gridEl.innerHTML = list
      .map(
        (act) => `
          <article class="activity-card" data-theme="${escapeHtml(act.theme)}" data-id="${escapeHtml(act.id)}" tabindex="0" role="button" aria-label="${escapeHtml(act.title)}">
            <div class="activity-top">
              <div class="activity-icon-box" aria-hidden="true">${escapeHtml(act.icon)}</div>
              <div class="activity-meta-right">
                <span class="activity-badge">${escapeHtml(act.categoryLabel)}</span>
                <span class="activity-period">${escapeHtml(act.period)}</span>
              </div>
            </div>

            <div>
              <h3 class="activity-title">${escapeHtml(act.title)}</h3>
              <p class="activity-role">${escapeHtml(act.role)}</p>
            </div>

            <p class="activity-summary">${escapeHtml(act.summary)}</p>

            <ul class="activity-highlights">
              ${act.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>

            <div class="activity-footer">
              <div class="activity-tags">
                ${act.tags.map((t) => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("")}
              </div>
              <span class="activity-more">${escapeHtml(data.ui.cards.viewDetails)}</span>
            </div>
          </article>
        `
      )
      .join("");

    gridEl.querySelectorAll(".activity-card").forEach((card) => {
      const open = () => {
        const act = getData().activities.find((a) => a.id === card.dataset.id);
        if (act) openActivityModal(act);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // 4. 渲染荣誉奖项筛选与列表
  function renderHonorFilters() {
    const data = getData();
    const filterEl = document.getElementById("honor-filters");
    const categories = [{ key: "all", label: data.ui.filters.all }];
    const seen = new Set();

    data.honors.forEach((h) => {
      if (!seen.has(h.category)) {
        seen.add(h.category);
        categories.push({ key: h.category, label: h.categoryLabel });
      }
    });

    if (!categories.some((c) => c.key === currentHonorFilter)) {
      currentHonorFilter = "all";
    }

    filterEl.innerHTML = categories
      .map(
        (cat) => `
          <button
            type="button"
            class="filter-pill ${cat.key === currentHonorFilter ? "active" : ""}"
            data-filter="${escapeHtml(cat.key)}"
            role="tab"
            aria-selected="${cat.key === currentHonorFilter}"
          >
            ${escapeHtml(cat.label)}
          </button>
        `
      )
      .join("");

    filterEl.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentHonorFilter = btn.dataset.filter;
        renderHonorFilters();
        renderHonors();
      });
    });
  }

  function renderHonors() {
    const data = getData();
    const listEl = document.getElementById("honors-list");
    const list =
      currentHonorFilter === "all"
        ? data.honors
        : data.honors.filter((h) => h.category === currentHonorFilter);

    listEl.innerHTML = list
      .map(
        (h) => `
          <div class="honor-row">
            <span class="honor-year">${escapeHtml(h.year)}</span>
            <div>
              <h3 class="honor-title">${escapeHtml(h.title)}</h3>
              <p class="honor-org">${escapeHtml(h.org)} · ${escapeHtml(h.categoryLabel)}</p>
            </div>
            <span class="honor-level">${escapeHtml(h.level)}</span>
          </div>
        `
      )
      .join("");
  }

  // 5. 渲染精彩瞬间画廊
  function renderGallery() {
    const data = getData();
    const gridEl = document.getElementById("gallery-grid");
    gridEl.innerHTML = data.gallery
      .map(
        (item) => `
          <article class="gallery-card" data-id="${escapeHtml(item.id)}" tabindex="0" role="button" aria-label="${escapeHtml(item.title)}">
            <div class="gallery-thumb theme-${escapeHtml(item.theme)}">
              ${
                item.image
                  ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />`
                  : `
                    <span class="gallery-placeholder-emoji" aria-hidden="true">${escapeHtml(item.emoji)}</span>
                    <span class="gallery-placeholder-note">${escapeHtml(data.ui.cards.galleryPlaceholderNote)}</span>
                  `
              }
              <span class="gallery-cat-pill">${escapeHtml(item.category)}</span>
            </div>
            <div class="gallery-info">
              <h3 class="gallery-title">${escapeHtml(item.title)}</h3>
              <p class="gallery-caption">${escapeHtml(item.caption)}</p>
            </div>
          </article>
        `
      )
      .join("");

    gridEl.querySelectorAll(".gallery-card").forEach((card) => {
      const open = () => {
        const item = getData().gallery.find((g) => g.id === card.dataset.id);
        if (item) openGalleryModal(item);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // 6. 渲染联系方式与页脚
  function renderContact() {
    const c = getData().contact;
    document.getElementById("contact-desc").textContent = c.description;
    document.getElementById("footer-copy").textContent = c.footerCopy;

    const itemsEl = document.getElementById("contact-items");
    itemsEl.innerHTML = c.items
      .map((item) => {
        const inner = `
          <span class="contact-pill-icon" aria-hidden="true">${escapeHtml(item.icon)}</span>
          <div>
            <span class="contact-pill-label">${escapeHtml(item.label)}</span>
            <span class="contact-pill-value">${escapeHtml(item.value)}</span>
          </div>
        `;
        return item.href
          ? `<a class="contact-pill" href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer">${inner}</a>`
          : `<div class="contact-pill">${inner}</div>`;
      })
      .join("");
  }

  // 7. 弹窗控制（活动详情 & 图片预览）
  const backdrop = document.getElementById("modal-backdrop");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close");

  function openModal(html, context) {
    activeModalContext = context || null;
    modalBody.innerHTML = html;
    backdrop.hidden = false;
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeModal() {
    activeModalContext = null;
    backdrop.hidden = true;
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    modalBody.querySelectorAll("audio, video").forEach((el) => el.pause());
  }

  function openActivityModal(act) {
    const ui = getData().ui.cards;
    const d = act.detail || {};
    const imageHtml = d.image
      ? `<div class="modal-media-preview"><img src="${escapeHtml(d.image)}" alt="${escapeHtml(act.title)}" /></div>`
      : "";
    const audioHtml = d.audioUrl
      ? `
        <div class="modal-audio-box">
          <strong>${escapeHtml(d.audioTitle || ui.defaultAudioTitle)}</strong>
          <audio controls src="${escapeHtml(d.audioUrl)}">${escapeHtml(ui.audioFallback)}</audio>
        </div>
      `
      : "";

    openModal(
      `
        <div class="modal-header-meta">
          <span class="badge badge-blue">${escapeHtml(act.icon)} ${escapeHtml(act.categoryLabel)}</span>
          <span class="card-subtitle" style="margin:0">${escapeHtml(act.period)}</span>
        </div>
        <h2 class="modal-title" id="modal-title">${escapeHtml(act.title)}</h2>
        <p class="modal-subtitle">${escapeHtml(act.role)}</p>
        ${imageHtml}
        <p>${escapeHtml(d.story || act.summary)}</p>
        ${
          d.milestones && d.milestones.length
            ? `
              <h3 class="modal-section-title">${escapeHtml(ui.milestonesTitle)}</h3>
              <ul class="highlight-list">
                ${d.milestones.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}
              </ul>
            `
            : ""
        }
        ${audioHtml}
        ${
          !d.image && d.mediaHint
            ? `<p class="card-subtitle" style="margin-top:18px;">${escapeHtml(ui.mediaHintPrefix)}${escapeHtml(d.mediaHint)}</p>`
            : ""
        }
      `,
      { type: "activity", id: act.id }
    );
  }

  function openGalleryModal(item) {
    const ui = getData().ui.cards;
    openModal(
      `
        <div class="modal-header-meta">
          <span class="badge badge-blue">${escapeHtml(item.emoji)} ${escapeHtml(item.category)}</span>
        </div>
        <h2 class="modal-title" id="modal-title">${escapeHtml(item.title)}</h2>
        ${
          item.image
            ? `<div class="modal-media-preview"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" /></div>`
            : `
              <div class="gallery-thumb theme-${escapeHtml(item.theme)}" style="border-radius:14px; margin:16px 0;">
                <span class="gallery-placeholder-emoji" aria-hidden="true">${escapeHtml(item.emoji)}</span>
                <span class="gallery-placeholder-note">${escapeHtml(ui.galleryModalEmptyNote)}</span>
              </div>
            `
        }
        <p style="margin:0; color: var(--text-secondary);">${escapeHtml(item.caption)}</p>
      `,
      { type: "gallery", id: item.id }
    );
  }

  modalCloseBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !backdrop.hidden) closeModal();
  });

  // 8. 切换语言并全量刷新页面
  function renderAll() {
    renderStaticUI();
    renderProfile();
    renderAcademics();
    renderActivityFilters();
    renderActivities();
    renderHonorFilters();
    renderHonors();
    renderGallery();
    renderContact();

    // 若当前弹窗打开，也同步刷新为新语言
    if (activeModalContext && !backdrop.hidden) {
      if (activeModalContext.type === "activity") {
        const act = getData().activities.find((a) => a.id === activeModalContext.id);
        if (act) openActivityModal(act);
      } else if (activeModalContext.type === "gallery") {
        const item = getData().gallery.find((g) => g.id === activeModalContext.id);
        if (item) openGalleryModal(item);
      }
    }
  }

  function setLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang) || lang === currentLang) return;
    currentLang = lang;
    saveLangPreference(lang);
    renderAll();
  }

  // 9. 初始化导航、双语切换器、打印按钮
  function initInteractions() {
    // 双语切换按钮
    document.querySelectorAll("#lang-switch .lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setLanguage(btn.dataset.lang);
      });
    });

    // 移动端菜单
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const nav = document.getElementById("main-nav");
    const navLinks = Array.from(nav.querySelectorAll(".nav-link"));

    mobileBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    // 打印 / 导出 PDF
    document.getElementById("print-btn").addEventListener("click", () => {
      window.print();
    });

    // 滚动追踪当前板块高亮
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");
              navLinks.forEach((l) => {
                l.classList.toggle("active", l.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }
  }

  // 10. 滚动渐显动画
  function initScrollReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    els.forEach((el) => observer.observe(el));
  }

  // 启动
  renderAll();
  initInteractions();
  initScrollReveal();
})();
