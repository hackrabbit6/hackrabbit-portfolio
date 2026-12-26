(() => {
  "use strict";

  const header = document.querySelector("[data-header]");
  const navLinks = [...document.querySelectorAll("[data-nav]")];
  const contact = document.querySelector("#contact");
  const darkSections = [...document.querySelectorAll("[data-dark-section]")];
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileMenu = document.querySelector("[data-mobile-menu]");
  const mobileMenuLinks = mobileMenu ? [...mobileMenu.querySelectorAll("a")] : [];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let menuOpen = false;

  /* ---------- Header + active section ---------- */

  function updateHeader() {
    if (!header) return;

    const headerHeight = header.offsetHeight;
    const scrollY = window.scrollY;
    const contactRect = contact ? contact.getBoundingClientRect() : null;
    const inContact = Boolean(
      contactRect &&
      contactRect.top <= headerHeight + 1 &&
      contactRect.bottom > headerHeight
    );
    // 深色区块（夜间实验室 / 联系）滑到顶栏下方时，顶栏同步切成深色。
    const onDarkSection = darkSections.some((section) => {
      const rect = section.getBoundingClientRect();
      return rect.top <= headerHeight + 1 && rect.bottom > headerHeight;
    });

    header.classList.toggle("is-scrolled", scrollY > 8);
    header.classList.toggle("is-dark", onDarkSection && !menuOpen);

    let current = "";
    navLinks.forEach((link) => {
      const section = document.getElementById(link.dataset.nav);
      if (section && section.getBoundingClientRect().top <= headerHeight + 150) {
        current = link.dataset.nav;
      }
    });

    navLinks.forEach((link) => {
      if (!inContact && link.dataset.nav === current) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  let scrollFrame = 0;
  function requestHeaderUpdate() {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      updateHeader();
      scrollFrame = 0;
    });
  }

  window.addEventListener("scroll", requestHeaderUpdate, { passive: true });
  window.addEventListener("resize", requestHeaderUpdate);
  updateHeader();

  /* ---------- Mobile menu ---------- */

  function setMenu(open, returnFocus = false) {
    if (!menuToggle || !mobileMenu) return;
    menuOpen = open;

    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    mobileMenu.classList.toggle("is-open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.documentElement.classList.toggle("menu-open", open);
    header?.classList.toggle("is-menu-open", open);

    if ("inert" in mobileMenu) {
      mobileMenu.inert = !open;
    } else if (open) {
      mobileMenu.removeAttribute("inert");
    } else {
      mobileMenu.setAttribute("inert", "");
    }

    if (open) {
      header?.classList.remove("is-dark");
      window.setTimeout(() => mobileMenuLinks[0]?.focus({ preventScroll: true }), 60);
    } else {
      updateHeader();
      if (returnFocus) {
        menuToggle.focus({ preventScroll: true });
        // 点击菜单链接后，浏览器可能把焦点交还给已隐藏的链接；下一帧再收回。
        window.setTimeout(() => {
          if (!menuOpen) menuToggle.focus({ preventScroll: true });
        }, 0);
      }
    }
  }

  menuToggle?.addEventListener("click", () => setMenu(!menuOpen));
  mobileMenuLinks.forEach((link) => link.addEventListener("click", () => setMenu(false, true)));
  document.querySelector(".site-header .brand")?.addEventListener("click", () => {
    if (menuOpen) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuOpen) {
      setMenu(false, true);
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980 && menuOpen) setMenu(false);
  });

  setMenu(false);

  /* ---------- Reveal on scroll ---------- */

  const revealItems = [...document.querySelectorAll("[data-reveal]")];

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -7% 0px" }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ---------- Project filters ---------- */

  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const projectCards = [...document.querySelectorAll("[data-project-card]")];
  const workCount = document.querySelector("[data-work-count]");

  const padNumber = (number) => String(number).padStart(2, "0");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      let visible = 0;

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);

        if (matches) {
          visible += 1;
          card.classList.add("is-visible");
        }
      });

      if (workCount) workCount.textContent = `${padNumber(visible)} 个项目`;
    });
  });

  /* ---------- Case study dialog ---------- */

  const projects = {
    sdk: {
      kicker: "01 / 03 · 工作项目 · 脱敏案例",
      title: "H5 游戏发行 SDK",
      subtitle: "与充值体系：把重复的账号、支付与合规接入，收敛成一条可维护、可联调、可上线的链路。",
      theme: "sdk",
      tags: ["Vue3", "TypeScript", "Vite", "postMessage", "WeixinJSBridge", "Hybrid"],
      meta: [
        ["角色", "前端开发 / 联调交付"],
        ["场景", "H5 · iframe · 微信与移动端"],
        ["边界", "脱敏案例，不公开公司代码与数据"],
      ],
      challenge:
        "同一套账号、支付、角色与合规能力，要在多款游戏、多个渠道、多种运行环境里各接一遍。运行环境横跨普通浏览器、iframe 游戏容器、微信内置浏览器、微信 / 抖音小游戏和 iOS / Android 壳包；支付渠道又分微信、支付宝与米大师。真正的风险不是多写几个 API，而是环境差异、通信时序和支付状态不一致——页面看起来能点，不代表完整链路可以安全上线。",
      approach: [
        "统一接入面：把多款游戏共同需要的能力收敛为稳定接口，游戏侧通过一套 postMessage 协议与容器通信，让联调问题能在同一层定位。",
        "先定义通信契约：围绕 postMessage、回调与状态上报明确消息结构、来源和失败分支，不靠隐式约定。",
        "支付按链路验收：不把「成功拉起支付」当完成，逐段检查渠道识别、拉起、回调、订单状态与异常恢复。",
        "安全中心收进悬浮球：实名、防沉迷、礼包、公告、客服做成可挂载的悬浮球能力，游戏不必各自实现，行为也可预期。",
        "小游戏侧交付两套 SDK：微信（米大师支付、客服会话、内容安全校验）与抖音（余额 / 发货、原生支付轮询、事件上报）。",
      ],
      results: [
        ["3 代", "充值页持续演进"],
        ["2 套", "微信 / 抖音小游戏 SDK"],
        ["多端", "H5 · iframe · 壳包实测联调"],
      ],
      note:
        "由于是工作期脱敏案例，这里不展示公司代码、客户名称、接口域名、订单数据或未经授权的业务指标。可以确认的交付，是登录、支付、角色上报、浮窗、实名、防沉迷等能力，以及围绕真实环境完成的逐段联调。",
      links: [{ label: "聊聊类似的项目", href: "mailto:hackrabbit6@gmail.com" }],
    },
    music: {
      kicker: "02 / 03 · 个人项目 · 开源代码",
      title: "Neon Composer",
      subtitle: "AI 音乐生成工具：一段提示词进，歌词、音乐、封面三样成品出，还能留下来再听一遍。",
      theme: "music",
      tags: ["React", "TypeScript", "Bun", "Hono", "SQLite", "MiniMax API"],
      meta: [
        ["角色", "个人项目 / 独立完成"],
        ["范围", "生成流水线 / 作品库 / 界面"],
        ["证据", "开源代码 · 附端到端测试"],
      ],
      challenge:
        "拿到 AI 的 API key，一个晚上就能跑出 demo。但 demo 和产品之间隔着一整条产品工程：多个生成步骤怎么编排？某一步失败了，是全部作废还是只重试那一步？生成结果怎么保存、怎么在下次会话里找回来？Neon Composer 把这一整条跑通：输入提示词，输出歌词、音乐、封面三样成品，每一件都能留下来、找回来、再听一遍。",
      approach: [
        "四步流水线各自独立：提示词 → 歌词 → 音乐 → 封面，每步是独立服务，各有自己的供应商密钥与错误处理；某一步失败只重试那一步。",
        "每次生成都落库：全部结果写入 SQLite，配套可搜索的作品库，跨会话可回放；用户关掉页面再回来，之前的东西还在。",
        "音频本地优先：生成的 mp3 与元数据直接落磁盘，前端从后端流式播放，带完整播放控制；文件是自己的，不锁在第三方。",
        "前后端类型化分离：React + Vite 界面与 Hono（Bun）API 之间走类型化路由，接口改了前端立刻编译报错，不靠人肉对字段。",
        "三层测试兜底：单元、集成与 Playwright 端到端测试覆盖核心生成流程；API 密钥不进仓库，仓库里的 .env.example 写明需要配置什么。",
      ],
      results: [
        ["4 步", "提示词 → 歌词 → 音乐 → 封面"],
        ["SQLite", "作品落库，可搜索回放"],
        ["3 层", "单元 / 集成 / Playwright E2E"],
      ],
      links: [{ label: "查看代码 · github.com/hackrabbit6/music", href: "https://github.com/hackrabbit6/music" }],
    },
    loved: {
      kicker: "03 / 03 · 个人项目 · 开源代码",
      title: "数字亲人",
      subtitle: "会说「我不知道」的记忆 AI：把「不编造」写进代码层，而不是写在提示词里。",
      theme: "loved",
      tags: ["Go", "React", "TypeScript", "RAG", "Grounding"],
      meta: [
        ["角色", "个人项目 / 独立完成"],
        ["技术", "Go 标准库 HTTP · React"],
        ["重点", "先校验，后生成"],
      ],
      challenge:
        "AI 问答系统最怕的不是答不出，是编。用户被坑一次，就不再信任整个系统。常见做法是在提示词里写「请不要编造」，但提示词约束在长对话里会被冲掉。数字亲人换了条路：上传聊天记录、笔记与录音，构建可对话的私有记忆库；证据不足或来源互相矛盾时，让系统根本没有生成这个动作，并明确回答「我不知道」。",
      approach: [
        "先校验，后生成：每次回答前过一道 grounding 校验；检索不充分、或来源互相矛盾，代码层直接阻断生成、回复「我不知道」并标注原因。",
        "证据与解读分开存：原文摘录逐字保存，并与主题节点关联；不同来源的事实冲突会被检测、标出，而不是被模型悄悄平均成一个「看起来合理」的答案。",
        "记忆有版本：主题节点每次更新都归档（_v1、_v2……），知识有历史、可回溯，改了什么、什么时候改的查得到。",
        "存储层接口化：全部代码通过 memory.Store 接口读写，默认落 JSON 文件，可切换到嵌入式数据库；单机起步，需要时平滑升级。",
        "把判断写进文档：仓库里的 docs/CASE_STUDY.md 逐层讲清校验时机与阻断逻辑，后端用 Go 标准库 HTTP，依赖少、可读性高。",
      ],
      results: [
        ["先校验", "证据不足，不进入生成"],
        ["逐字存", "证据与解读分开保存"],
        ["可回溯", "记忆带版本，冲突会标出"],
      ],
      note:
        "适合在意答案可信度的场景：AI 客服、私有知识库或合规敏感的问答。换掉资料源和领域，grounding 层可以照搬。",
      links: [{ label: "查看代码 · github.com/hackrabbit6/digital-loved-one", href: "https://github.com/hackrabbit6/digital-loved-one" }],
    },
  };

  const dialog = document.querySelector("[data-dialog]");
  const dialogContent = document.querySelector("[data-dialog-content]");
  const dialogClose = document.querySelector("[data-dialog-close]");
  let lastFocused = null;

  function renderProject(project) {
    const externalLinks = (project.links || []).map((link) => {
      const external = link.href.startsWith("http");
      return `<a class="dialog-link" href="${link.href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${link.label} <span aria-hidden="true">↗</span></a>`;
    }).join("");

    return `
      <div class="dialog-hero dialog-hero--${project.theme}">
        <p class="dialog-kicker">${project.kicker}</p>
        <h2 id="case-dialog-title">${project.title}<span>${project.subtitle}</span></h2>
        <ul class="dialog-tags">${project.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
      </div>
      <div class="dialog-body">
        <div class="dialog-meta">
          ${project.meta.map(([label, value]) => `<div><span>${label}</span><strong>${value}</strong></div>`).join("")}
        </div>
        <section class="dialog-section">
          <h3>挑战</h3>
          <p>${project.challenge}</p>
        </section>
        <section class="dialog-section">
          <h3>我的做法</h3>
          <ul class="dialog-list">${project.approach.map((item) => `<li>${item}</li>`).join("")}</ul>
        </section>
        <section class="dialog-section">
          <h3>可确认的结果</h3>
          <div class="dialog-results">
            ${project.results.map(([value, label]) => `<div><strong>${value}</strong><span>${label}</span></div>`).join("")}
          </div>
          ${project.note ? `<p class="dialog-note">${project.note}</p>` : ""}
        </section>
        ${externalLinks ? `<div class="dialog-links">${externalLinks}</div>` : ""}
      </div>
    `;
  }

  function openProject(id) {
    const project = projects[id];
    if (!project || !dialog || !dialogContent) return;

    lastFocused = document.activeElement;
    dialogContent.innerHTML = renderProject(project);
    document.documentElement.classList.add("modal-open");

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }

    dialog.querySelector("[data-dialog-close]")?.focus({ preventScroll: true });
  }

  function closeProject() {
    if (!dialog) return;

    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute("open");
      document.documentElement.classList.remove("modal-open");
    }

    if (lastFocused instanceof HTMLElement) {
      lastFocused.focus({ preventScroll: true });
    }
  }

  document.querySelectorAll("[data-open-project]").forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.openProject));
  });

  dialogClose?.addEventListener("click", closeProject);

  dialog?.addEventListener("click", (event) => {
    if (event.target === dialog) closeProject();
  });

  dialog?.addEventListener("close", () => {
    document.documentElement.classList.remove("modal-open");
    if (dialogContent) dialogContent.innerHTML = "";
  });

  /* ---------- Copy email + toast ---------- */

  const toast = document.querySelector("[data-toast]");
  let toastTimer = 0;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  async function copyEmail(email) {
    try {
      await navigator.clipboard.writeText(email);
      showToast("邮箱已复制到剪贴板");
    } catch {
      const field = document.createElement("textarea");
      field.value = email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
      showToast("邮箱已复制到剪贴板");
    }
  }

  document.querySelectorAll("[data-copy-email]").forEach((button) => {
    button.addEventListener("click", () => copyEmail(button.dataset.email));
  });

  /* ---------- Footer utilities ---------- */

  document.querySelector("[data-back-to-top]")?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion.matches ? "auto" : "smooth",
    });
  });

  const localTime = document.querySelector("[data-local-time]");

  function updateLocalTime() {
    if (!localTime) return;
    try {
      const formatter = new Intl.DateTimeFormat("zh-CN", {
        timeZone: "Asia/Shanghai",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      localTime.textContent = `北京时间 ${formatter.format(new Date())}`;
    } catch {
      localTime.textContent = "北京时间";
    }
  }

  updateLocalTime();
  window.setInterval(updateLocalTime, 30000);

  /* ---------- Hero parallax ---------- */

  const hero = document.querySelector(".hero");
  const parallaxLayers = [...document.querySelectorAll(".hero [data-parallax]")];
  const finePointer = window.matchMedia("(pointer: fine)");

  if (hero && parallaxLayers.length && finePointer.matches && !reduceMotion.matches) {
    hero.addEventListener("pointermove", (event) => {
      const rect = hero.getBoundingClientRect();
      const x = event.clientX / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      parallaxLayers.forEach((layer) => {
        layer.style.setProperty("--px", `${x * 14}px`);
        layer.style.setProperty("--py", `${y * 12}px`);
      });
    });

    hero.addEventListener("pointerleave", () => {
      parallaxLayers.forEach((layer) => {
        layer.style.setProperty("--px", "0px");
        layer.style.setProperty("--py", "0px");
      });
    });
  }
})();
