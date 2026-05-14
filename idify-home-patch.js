(() => {
  const services = [
    {
      title: "Web & App Design",
      copy: "Your website isn't a brochure. It's your hardest-working employee. We design and develop websites that look great, load fast, and actually do their job: convert visitors into customers. No templates. No generic themes. Every site is built around your brand, your audience, and your goals.",
      label: "WHAT WE BUILD",
      items: [
        "Shopify Stores",
        "WordPress Websites",
        "Webflow & Wix Sites",
        "Custom Web Applications",
        "Mobile-First Responsive Design",
        "CMS Setup & Training",
        "Third-Party Integrations",
        "Post-Launch Support",
      ],
      cta: "Let's build yours.",
    },
    {
      title: "Ecommerce",
      copy: "Running an online store is hard enough. Setting one up shouldn't be. We help brands build, manage, and grow their ecommerce presence without the headaches. Shopify is our home base, but we go wherever your business needs to be.",
      label: "WHAT WE DO",
      items: [
        "Store Setup & Design",
        "Product Catalog Management",
        "Checkout & Payment Optimization",
        "Migration & Replatforming",
        "Ongoing Store Management",
        "Apps & Integrations",
        "Analytics & Conversion Tracking",
      ],
      cta: "Let's build yours.",
    },
    {
      title: "Email Marketing",
      copy: "The highest-ROI channel in marketing - and most businesses are barely using it. We build email systems that run in the background, nurture your audience, bring back lost customers, and drive consistent revenue on autopilot. Klaviyo, Mailchimp, ActiveCampaign - we work with whatever fits.",
      label: "WHAT WE BUILD",
      items: [
        "Email Strategy & Audit",
        "Flow & Automation Setup",
        "Campaign Management",
        "List Segmentation & Cleaning",
        "Custom Template Design",
        "A/B Testing & Optimization",
        "Monthly Reporting",
      ],
      cta: "Let's build yours.",
    },
    {
      title: "Marketing & Branding",
      copy: "A logo doesn't make a brand. Consistency, clarity, and showing up in the right places - that does. We help you define who you are, how you look, and how the world sees you. Then we put that identity to work across every channel that matters.",
      label: "WHAT WE DO",
      items: [
        "Brand Identity Design",
        "Brand Strategy & Positioning",
        "Social Media Management",
        "Paid Advertising (Meta & Google)",
        "Content Creation",
        "Brand Guidelines",
        "Competitor & Market Research",
      ],
      cta: "Let's build yours.",
    },
    {
      title: "AI Automation",
      copy: "Stop doing manually what a machine can do in seconds. We find the bottlenecks in your business and build smart systems that eliminate them - using AI tools, workflow automation, and custom integrations. This is how small businesses compete with big ones.",
      label: "WHAT WE BUILD",
      items: [
        "AI Chatbots & Customer Support",
        "Workflow Automation (Zapier, Make, n8n)",
        "AI Content & Copy Systems",
        "Custom GPTs & AI Tools",
        "Business Process Automation",
        "Data Syncing & Integration",
        "Documentation & Training",
      ],
      cta: "Let's build yours.",
    },
    {
      title: "White-Label Partnership",
      copy: "Your brand. Our hands. Nobody has to know. If you're a marketing agency, consultancy, or freelancer who needs technical execution without hiring in-house - we're your invisible backend team. Deliverables come unbranded and ready for you to present.",
      label: "WHAT WE WHITE-LABEL",
      items: [
        "Website Design & Development",
        "Ecommerce Store Builds",
        "Email Marketing Systems",
        "Brand Identity & Design",
        "Social & Ad Management",
        "AI Automation & Chatbots",
        "Dedicated Support & Scaling",
      ],
      cta: "Let's talk partnership.",
    },
  ];

  const approachCards = [
    {
      title: "One team. Full picture.",
      paragraphs: [
        "Every member of our team is trained across multiple disciplines - design, development, marketing, and automation. That means fewer handoffs, faster execution, and people who actually understand how all the pieces fit together.",
        "When you work with IDIFY, you don't get a revolving door of freelancers. You get a dedicated team that sees the full picture - from your first logo to your thousandth sale.",
      ],
    },
    {
      title: "Built for the busy.",
      paragraphs: [
        "We built IDIFY for people who are too busy building their business to build everything around it. Small business owners, solopreneurs, startups - if you've ever thought \"I just need someone to handle this for me,\" that's exactly why we exist.",
        "No five-agency circus. No explaining your brand from scratch every time. One team that learns your business once and remembers.",
      ],
    },
    {
      title: "Your invisible backend.",
      paragraphs: [
        "For agencies and freelancers, we work under your brand, on your timelines, with your clients - and you take all the credit. White-label, no ego, your brand front and center.",
        "Need one project a month? Great. Need five this week? We scale with you. No retainers required unless you want one. Lean team, fair pricing, zero fluff.",
      ],
    },
  ];

  function setMeta(selector, attr, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  function renderServices() {
    const servicesList = document.querySelector(".services_list");
    if (!servicesList) return;

    servicesList.innerHTML =
      '<div class="flex flex-col gap-2" data-module="Accordion"><div class="flex flex-col gap-2 items-end w-full"><div class="services_item w-full flex flex-row items-end min-h-160 px-20 gap-10 py-13 bg-white s:min-h-80 s:px-cont s:py-10"><h4 class="_35 sm_18 font-semibold">Services</h4><div class="_15 sm_9 f-mono uppercase -translate-y-2">/what we do</div></div><div class="flex flex-col gap-2 items-end w-full">' +
      services
        .map(
          (service) =>
            `<div class="services_item white-gradient-light flex flex-col backdrop-blur-2xl accordion w-full"><div class="flex flex-row items-center gap-10 px-20 py-20 accordion_top cursor-pointer s:px-cont s:py-15"><div class="accordion_icon w-16 h-16 s:w-13 s:h-13 relative flex items-center justify-center"><div class="accordion_icon-line absolute w-full h-2 bg-current"></div><div class="accordion_icon-line absolute w-2 h-full bg-current"></div></div><div class="_35 sm_18">${service.title}</div></div><div class="accordion_content"><div class="relative overflow-hidden"><div class="pt-50 px-20 flex flex-row gap-148 items-center services_content s:pt-10 s:flex-col s:gap-30 s:px-cont s:pb-cont"><div class="flex flex-col gap-20 max-w-380 pb-70 self-start s:pb-0"><p class="_20 sm_14 leading-1 s:max-w-260">${service.copy}</p></div><div class="flex flex-col justify-between self-stretch"><div class="flex flex-col gap-20 self-start s:gap-10"><div class="_10 sm_8 f-mono font-bold uppercase">${service.label}</div><div class="flex flex-col">${service.items
              .map((item) => `<div class="_12 sm_8 sm_14 leading-1.2 f-mono">${item}</div>`)
              .join("")}</div></div><div class="service_cta relative flex flex-col self-start text-black pb-20 mt-150 s:mt-50 s:-mb-cont s:w-[calc(100%+var(--cont)*2)] s:bg-main s:py-10 s:-mx-cont s:flex-row s:justify-between s:items-center s:px-cont" style="--bg: url(nav-cta-bg.CV6qVoLY_oLToK.svg)"><div class="_15 sm_10 relative z-1">${service.cta}</div><div class="service_mail-parent cursor-pointer relative" data-mail="hello@idify.in"><div class="absolute left-[70%] bottom-31 mail-copied bg-white rounded-40 px-12 py-6 _7 f-mono uppercase font-bold">Copied!</div><div class="relative"><div class="_15 sm_18 relative z-1 service-mail">hello@idify.in</div><div class="_15 sm_18 z-1 service-mail absolute left-0 top-0 w-max">hello@idify.in</div></div></div></div></div></div></div></div></div>`
        )
        .join("") +
      "</div></div></div>";
  }

  function setupLoaderGreeting() {
    const loader = document.querySelector(".loader");
    if (!loader) return;

    const lineParent = loader.querySelector(".loader_line-parent");
    if (lineParent) {
      lineParent.style.opacity = "0";
      lineParent.style.pointerEvents = "none";
      lineParent.setAttribute("aria-hidden", "true");
    }

    const source = loader.querySelector(".loader-span-parent > span:last-child");
    if (source) {
      source.id = "loader-pct-source";
      source.textContent = source.textContent.trim() || "0%";
    }

    if (!loader.querySelector(".loader-greeting")) {
      const greeting = document.createElement("div");
      greeting.className = "loader-greeting";
      greeting.setAttribute("aria-label", "Loading");
      greeting.innerHTML = `
        <div class="loader-greeting__stage">
          <span class="loader-greeting__word" style="--i:0">Hello</span>
          <span class="loader-greeting__word" style="--i:1">Hola</span>
          <span class="loader-greeting__word" style="--i:2">Bonjour</span>
          <span class="loader-greeting__word" style="--i:3">こんにちは</span>
          <span class="loader-greeting__word" style="--i:4">你好</span>
          <span class="loader-greeting__word" style="--i:5">مرحباً</span>
          <span class="loader-greeting__word" style="--i:6">नमस्ते</span>
          <span class="loader-greeting__word" style="--i:7">Ciao</span>
        </div>
        <div class="loader-greeting__footer">
          <span class="loader-greeting__pct" id="loader-pct-display">0%</span>
        </div>
      `;
      loader.appendChild(greeting);
    }

    const src = document.getElementById("loader-pct-source");
    const dst = document.getElementById("loader-pct-display");
    if (!src || !dst) return;

    const sync = () => {
      dst.textContent = src.textContent.trim() || "0%";
    };

    sync();

    if (!src.dataset.loaderObserverBound) {
      new MutationObserver(sync).observe(src, {
        childList: true,
        characterData: true,
        subtree: true,
      });
      src.dataset.loaderObserverBound = "true";
    }
  }

  function setupApproachHorizontal() {
    const title = document.querySelector(".nerves > [data-module='SectionHeading'] .section-title");
    if (title) {
      ["we", "build", "foundations."].forEach((text, i) => {
        if (title.children[i]) title.children[i].textContent = text;
      });
    }

    const section = document.querySelector(".nerves [data-section='Approach']");
    if (!section) return;

    section.querySelectorAll(".nerves_item").forEach((card, index) => {
      const data = approachCards[index];
      if (!data) return;
      const heading = card.querySelector("h3");
      if (heading) heading.textContent = data.title;
      const paragraphs = card.querySelectorAll("p");
      data.paragraphs.forEach((text, pIndex) => {
        if (paragraphs[pIndex]) paragraphs[pIndex].textContent = text;
      });
      for (let i = data.paragraphs.length; i < paragraphs.length; i += 1) {
        paragraphs[i].remove();
      }
    });

    if (!section.classList.contains("approach-horizontal")) {
      const sticky = document.createElement("div");
      const track = document.createElement("div");
      sticky.className = "approach-horizontal__sticky";
      track.className = "approach-horizontal__track";
      while (section.firstChild) track.appendChild(section.firstChild);
      sticky.appendChild(track);
      section.className = "relative z-2 approach-horizontal";
      section.appendChild(sticky);
    }

    const track = section.querySelector(".approach-horizontal__track");
    if (!track) return;

    let distance = 0;
    let frame = 0;

    const clamp = (value) => Math.min(Math.max(value, 0), 1);

    const update = () => {
      frame = 0;
      const scrollable = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = clamp(-section.getBoundingClientRect().top / scrollable);
      section.style.setProperty("--approach-x", `${distance * progress * -1}px`);
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const measure = () => {
      section.style.setProperty("--approach-x", "0px");
      const visibleWidth = Math.max(window.innerWidth - track.getBoundingClientRect().left, 1);
      distance = Math.max(track.scrollWidth - visibleWidth, 0);
      section.style.setProperty("--approach-scroll-height", `${window.innerHeight + distance}px`);
      requestUpdate();
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", measure);
    section.querySelectorAll("img").forEach((img) => {
      if (!img.complete) img.addEventListener("load", measure, { once: true });
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    measure();
  }

  function patchFooter() {
    const footer = document.querySelector(".footer[data-module='Footer']");
    if (!footer) return;

    const title = footer.querySelector(".footer_title-parent");
    if (title) {
      const bits = title.querySelectorAll(".footer_title, .footer_change");
      if (bits[0]) bits[0].textContent = "You've got enough on";
      if (bits[1]) bits[1].textContent = "your plate.";
      if (bits[2]) bits[2].textContent = "Let us take care of the rest.";
    }

    const cols = footer.querySelectorAll(".footer_col");
    if (cols[0]) {
      const heading = cols[0].querySelector("._12");
      if (heading) heading.textContent = "NAVIGATE";
      const labels = cols[0].querySelectorAll(".link_text ._32");
      ["Philosophy", "Philosophy", "Trust", "Trust", "Services", "Services"].forEach((text, i) => {
        if (labels[i]) labels[i].textContent = text;
      });
      const items = cols[0].querySelectorAll(".footer_anchor");
      if (items[3]) items[3].remove();
    }

    if (cols[1]) {
      const heading = cols[1].querySelector("._12");
      if (heading) heading.textContent = "COMPANY";
      const link = cols[1].querySelector("a");
      if (link) link.href = "https://idify.in";
      cols[1].querySelectorAll(".link_text ._32").forEach((el) => {
        el.textContent = "Website";
      });
    }

    if (cols[2]) {
      const links = cols[2].querySelectorAll("a");
      if (links[0]) {
        links[0].href = "https://www.instagram.com/idify.co/";
        links[0].querySelectorAll(".link_text ._32").forEach((el) => {
          el.textContent = "Instagram";
        });
      }
      if (links[1]) {
        links[1].href = "https://www.linkedin.com/company/idify/";
        links[1].querySelectorAll(".link_text ._32").forEach((el) => {
          el.textContent = "LinkedIn";
        });
      }
    }

    if (cols[3]) {
      const heading = cols[3].querySelector("._12");
      if (heading) heading.textContent = "LET'S TALK";
      const mail = cols[3].querySelector("[data-mail]");
      if (mail) mail.setAttribute("data-mail", "hello@idify.in");
    }

    footer.querySelectorAll(".footer-mail").forEach((el) => {
      el.textContent = "hello@idify.in";
    });

    const blocks = footer.querySelectorAll(".block");
    if (blocks[1] && blocks[1].firstElementChild) {
      blocks[1].firstElementChild.textContent = "AHMEDABAD, INDIA";
    }
    if (blocks[0]) {
      const copyright = blocks[0].querySelector(".font-bold");
      if (copyright) copyright.textContent = "© COPYRIGHT 2026 IDIFY CO.";
    }
    if (blocks[2]) {
      const line = blocks[2].querySelector(".font-bold");
      if (line) line.textContent = "RELAX. WE BUILD IT ALL.";
    }

    const footerLogo = footer.querySelector(".footer_logo .relative");
    if (footerLogo) {
      footerLogo.innerHTML = `<svg class="absolute inset-0" width="100%" height="100%" viewBox="0 0 792 187" fill="none" xmlns="http://www.w3.org/2000/svg"><text x="0" y="158" font-family="Denim-bf84c35855646dde, Arial, sans-serif" font-weight="500" font-size="180" fill="currentColor" textLength="792" lengthAdjust="spacingAndGlyphs">IDIFY CO.</text></svg>`;
    }
  }

  function applyPatch() {
    document.title = "IDIFY - Relax. We Build It All.";
    setMeta(
      'meta[name="description"]',
      "content",
      "IDIFY is a multi-disciplinary team of designers, marketers, builders, and automation specialists based in Ahmedabad, serving brands globally since 2012. Web, ecommerce, email, branding, AI - one team, every skill, no gaps."
    );
    setMeta('meta[property="og:title"]', "content", "IDIFY - Relax. We Build It All.");
    setMeta(
      'meta[property="og:description"]',
      "content",
      "IDIFY is a multi-disciplinary team of designers, marketers, builders, and automation specialists. Web, ecommerce, email, branding, AI - one team, every skill, no gaps."
    );
    setMeta('meta[property="og:url"]', "content", "https://idify.in");
    setMeta('meta[property="og:image"]', "content", "https://idify.in/og.png");
    setMeta('meta[property="twitter:title"]', "content", "IDIFY - Relax. We Build It All.");
    setMeta(
      'meta[property="twitter:description"]',
      "content",
      "IDIFY is a multi-disciplinary team of designers, marketers, builders, and automation specialists. Web, ecommerce, email, branding, AI - one team, every skill, no gaps."
    );
    setMeta('meta[property="twitter:image"]', "content", "https://idify.in/og.png");

    document.body.classList.add("bg-black", "text-white", "white-nav", "high-noise", "idify-home");
    document.body.classList.remove("bg-grey", "text-black");

    document.querySelectorAll("[data-mail]").forEach((el) => {
      el.setAttribute("data-mail", "hello@idify.in");
    });
    document.querySelectorAll(".nav-mail,.service-mail,.footer-mail").forEach((el) => {
      el.textContent = "hello@idify.in";
    });
    setupLoaderGreeting();

    const hero = document.querySelector(".hero_row .h1");
    if (hero) hero.innerHTML = "we take it from<br>here.";

    document.querySelectorAll(".hero_btn .btn_text ._32").forEach((el) => {
      el.textContent = "Let's talk";
    });

    const heroTitles = document.querySelectorAll(".hero_title .section-title");
    if (heroTitles[0]) {
      ["You shouldn't", "need five agencies", "to launch one business."].forEach((text, i) => {
        if (heroTitles[0].children[i]) heroTitles[0].children[i].textContent = text;
      });
    }
    if (heroTitles[1]) {
      ["One team", "that gets", "everything", "done."].forEach((text, i) => {
        if (heroTitles[1].children[i]) heroTitles[1].children[i].textContent = text;
      });
    }

    const trustTitle = document.querySelector(".memory [data-module='SectionHeading'] .section-title");
    if (trustTitle) {
      ["we", "earn", "trust."].forEach((text, i) => {
        if (trustTitle.children[i]) trustTitle.children[i].textContent = text;
      });
    }

    const reel = document.querySelector(".real_bottom .real_bottom-contnet:last-child ._12");
    if (reel) reel.textContent = "IDIFY SHOWREEL ■";

    renderServices();
    patchFooter();
    setupApproachHorizontal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyPatch, { once: true });
  } else {
    applyPatch();
  }

  document.addEventListener("astro:page-load", applyPatch);
  document.addEventListener("astro:after-swap", applyPatch);
})();
