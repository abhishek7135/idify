(() => {
  function setMeta(selector, attr, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  function patchSectionTitles() {
    const titles = document.querySelectorAll(".about_titles");
    if (titles[0]) {
      const h2s = titles[0].querySelectorAll(".about_title");
      if (h2s[0]) h2s[0].innerHTML = "Let's talk about <br> Mantids.";
      if (h2s[1]) h2s[1].innerHTML = "Mantids are intentional, <br> strategic creatures.";
    }

    const firstCols = document.querySelectorAll(".grid-mantids")[0]?.querySelectorAll(".about_col");
    if (firstCols && firstCols[0]) {
      const headings = ["They don't waste energy.", "They see in stereo.", "They tune out the noise."];
      const copies = [
        [
          "Experience sharpens instinct.",
          "With three decades in the industry, we've learned how to focus effort where it counts-delivering precise results across every discipline.",
        ],
        [
          "We approach every project with a 360 degree view-from big-picture thinking to boots-on-the-ground execution.",
          "Lean teams give us more space to focus on what matters: delivering great work, not managing layers.",
        ],
        [
          "We move through the world with a childlike curiosity-and the discipline to stay focused.",
          "Inspiration is everywhere. The trick is knowing what to let in, and what to leave out.",
        ],
      ];

      firstCols.forEach((col, index) => {
        const heading = col.querySelector(".font-medium");
        if (heading) heading.textContent = headings[index];
        const paragraphs = col.querySelectorAll("p");
        copies[index].forEach((text, pIndex) => {
          if (paragraphs[pIndex]) paragraphs[pIndex].textContent = text;
        });
      });
    }
  }

  function patchFooter() {
    const footer = document.querySelector(".footer[data-module='FooterAbout Footer']");
    if (!footer) return;

    const title = footer.querySelector(".footer_title-parent");
    if (title) {
      const bits = title.querySelectorAll(".footer_title, .footer_change");
      if (bits[0]) bits[0].textContent = "Let's build your next";
      if (bits[1]) bits[1].textContent = "experiential";
      if (bits[2]) bits[2].textContent = "project together.";
    }

    const cols = footer.querySelectorAll(".footer_col");
    if (cols[2]) {
      const links = cols[2].querySelectorAll("a");
      if (links[0]) links[0].href = "https://www.instagram.com/idify.co/";
      if (links[1]) {
        links[1].href = "https://www.linkedin.com/company/idify/";
        links[1].querySelectorAll(".link_text ._32").forEach((el) => {
          el.textContent = "LinkedIn";
        });
      }
    }

    if (cols[3]) {
      const mail = cols[3].querySelector("[data-mail]");
      if (mail) mail.setAttribute("data-mail", "hello@idify.in");
    }

    footer.querySelectorAll(".footer-mail,.nav-mail").forEach((el) => {
      el.textContent = "hello@idify.in";
    });
  }

  function applyPatch() {
    document.title = "About - IDIFY";
    setMeta(
      'meta[name="description"]',
      "content",
      "IDIFY is a multi-disciplinary team of designers, marketers, builders, and automation specialists based in Ahmedabad, serving brands globally since 2012. One team, every skill, no gaps."
    );
    setMeta('meta[property="og:title"]', "content", "About - IDIFY");
    setMeta(
      'meta[property="og:description"]',
      "content",
      "IDIFY is a multi-disciplinary team of designers, marketers, builders, and automation specialists. One team, every skill, no gaps. Since 2012."
    );
    setMeta('meta[property="og:url"]', "content", "https://idify.in/about");
    setMeta('meta[property="og:image"]', "content", "https://idify.in/og.png");
    setMeta('meta[property="twitter:title"]', "content", "About - IDIFY");
    setMeta(
      'meta[property="twitter:description"]',
      "content",
      "IDIFY is a multi-disciplinary team of designers, marketers, builders, and automation specialists. One team, every skill, no gaps. Since 2012."
    );
    setMeta('meta[property="twitter:image"]', "content", "https://idify.in/og.png");

    document.querySelectorAll("[data-mail]").forEach((el) => {
      el.setAttribute("data-mail", "hello@idify.in");
    });
    document.querySelectorAll(".nav-mail,.footer-mail").forEach((el) => {
      el.textContent = "hello@idify.in";
    });

    patchSectionTitles();
    patchFooter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyPatch, { once: true });
  } else {
    applyPatch();
  }

  document.addEventListener("astro:page-load", applyPatch);
  document.addEventListener("astro:after-swap", applyPatch);
})();
