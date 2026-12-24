/* =====================================================================
 * 个人主页内容配置 —— 你只需要改这一个文件（内容为英文）
 * ---------------------------------------------------------------------
 * · 字符串支持少量 HTML：<b>bold</b>、<a href="...">link</a>
 * · 某个板块不需要？把对应数组改成 [] 即可，导航栏会自动隐藏它
 * · 图片放进 assets/ 文件夹，然后写 "assets/xxx.jpg"；留空 "" 则自动生成占位图
 * ===================================================================== */
window.SITE = {
  /* ---------- Identity (sidebar) ---------- */
  name: "Your Name",
  nameAlt: "",                       // 可选：中文名，例如 "你的名字"；留空不显示
  headline: "M.S. Student in Information &amp; Communication Engineering<br>Satellite Communications · GNSS / LEO Positioning",
  avatar: "",                        // e.g. "assets/avatar.jpg"; empty → initials
  location: "City, Country",
  affiliation: "Your University",
  links: [
    // icon: mail / github / scholar / linkedin / cv / blog / bilibili / x / link
    { icon: "mail",     label: "Email",          href: "mailto:you@example.com" },
    { icon: "cv",       label: "CV (PDF)",       href: "assets/cv.pdf" },
    { icon: "github",   label: "GitHub",         href: "https://github.com/yourname" },
    { icon: "scholar",  label: "Google Scholar", href: "#" },
    { icon: "linkedin", label: "LinkedIn",       href: "#" },
  ],

  /* ---------- About ---------- */
  about: [
    "Hi! I'm <b>Your Name</b>, a second-year M.S. student in Information and Communication Engineering at <a href=\"#\">Your University</a>, advised by <a href=\"#\">Prof. Advisor</a>. I received my B.Eng. in Communication Engineering from <a href=\"#\">Another University</a>.",
    "My research focuses on <b>LEO satellite communications</b> and <b>GNSS / LEO-based positioning, navigation and timing (PNT)</b> — including signal acquisition and tracking, Doppler estimation, and constellation-level system modeling.",
    "I am currently looking for <b>full-time positions in satellite communications, GNSS or wireless signal processing</b> starting in 2027. Feel free to reach out by email.",
  ],

  /* ---------- News (newest first) ---------- */
  news: [
    { date: "2026.12", text: "One paper on LEO opportunistic positioning submitted to <b>Some Journal</b>." },
    { date: "2026.09", text: "Joined <b>Some Satellite Company</b> as a Communication Algorithm Intern." },
    { date: "2026.06", text: "Received the <b>Some Scholarship</b>." },
    { date: "2026.03", text: "One paper accepted to <b>ION GNSS+ 2026</b> (placeholder)." },
    { date: "2025.09", text: "Started my M.S. at <b>Your University</b>." },
  ],

  /* ---------- Education ---------- */
  education: [
    { logo: "", org: "Your University",    url: "#", date: "2025.09 – Present", role: "M.S. in Information &amp; Communication Engineering", note: "GPA 3.8 / 4.0" },
    { logo: "", org: "Another University", url: "#", date: "2021.09 – 2025.06", role: "B.Eng. in Communication Engineering", note: "Ranked top 5%" },
  ],

  /* ---------- Experience ---------- */
  experience: [
    { logo: "", org: "Some Satellite Company", url: "#", date: "2026.09 – Present", role: "Communication Algorithm Intern",
      points: ["Designed a Doppler pre-compensation scheme for LEO downlinks, reducing residual frequency offset by <b>XX%</b>.", "Built a link-budget and coverage simulation toolkit for a XX-satellite constellation."] },
    { logo: "", org: "Some Research Lab", url: "#", date: "2026.03 – 2026.08", role: "Research Intern · GNSS",
      points: ["Implemented a multi-GNSS RTK pipeline; achieved <b>cm-level</b> accuracy in open-sky tests."] },
  ],

  /* ---------- Projects (the most important section for job hunting) ---------- */
  projects: [
    {
      title: "Positioning with LEO Signals of Opportunity",
      badge: "Research",
      image: "",            // e.g. "assets/leo.png"; empty → generated thumbnail
      thumbStyle: "orbit",   // generated thumbnail: skyplot / orbit / spectrum / scatter / attn / chart / grid / wave
      links: [{ label: "Paper", href: "#" }, { label: "Code", href: "#" }],
      tags: ["LEO", "Doppler Positioning", "MATLAB"],
      points: [
        "Estimated user position from Doppler measurements of non-cooperative LEO broadband satellites.",
        "Achieved XX m horizontal accuracy with XX satellites over a XX-minute window.",
      ],
    },
    {
      title: "Software-Defined GNSS Receiver: Acquisition &amp; Tracking",
      badge: "SDR",
      image: "", thumbStyle: "spectrum",
      links: [{ label: "Code", href: "#" }],
      tags: ["GPS L1 C/A", "Python", "USRP"],
      points: ["Implemented parallel code-phase acquisition and DLL/PLL tracking loops on recorded IF data.", "Acquired XX satellites with C/N₀ down to XX dB-Hz."],
    },
    {
      title: "Multi-GNSS RTK Positioning in Urban Canyons",
      badge: "Course Project",
      image: "", thumbStyle: "scatter",
      links: [{ label: "Report", href: "#" }],
      tags: ["RTKLIB", "C++", "Kalman Filter"],
      points: ["Fused GPS / BDS / Galileo observations; analyzed fix rate and CEP under multipath."],
    },
    {
      title: "LLM Lens: An Interactive Lab for Attention and Temperature Sampling",
      badge: "Side Project",
      image: "", thumbStyle: "attn",
      links: [
        { label: "Demo", href: "https://northzhao.github.io/LLM/" },
        { label: "Code", href: "https://github.com/NorthZhao/LLM" },
      ],
      tags: ["JavaScript", "Visualization"],
      points: ["A zero-dependency web explainer for self-attention and Top-K / Top-P sampling."],
    },
  ],

  /* ---------- Publications (set to [] if none) ---------- */
  pubNote: "† denotes equal contribution",
  publications: [
    {
      title: "Paper Title Goes Here: e.g. Doppler-Based Positioning Using LEO Mega-Constellations",
      venue: "ION GNSS+ 2026 (placeholder)", venueUrl: "#",
      authors: "<b>Your Name</b>†, Coauthor A†, Coauthor B, Advisor C",
      badge: "Conf 2026", image: "", thumbStyle: "skyplot",
      links: [{ label: "PDF", href: "#" }, { label: "Code", href: "#" }],
      points: ["One sentence summarizing the contribution."],
    },
  ],

  /* ---------- Skills ---------- */
  skills: [
    { group: "Domains",   items: ["LEO SatCom", "GNSS / PNT", "Doppler Positioning", "Link Budget", "OFDM"] },
    { group: "Languages", items: ["MATLAB", "Python", "C++"] },
    { group: "Tools",     items: ["STK", "RTKLIB", "GNU Radio", "USRP", "Git / Linux"] },
  ],

  /* ---------- Honors ---------- */
  honors: [
    { date: "2026", text: "Some Scholarship (top 2%)" },
    { date: "2024", text: "First Prize, National XX Electronic Design Contest" },
    { date: "2023", text: "Outstanding Student Award" },
  ],

  /* ---------- Footer ---------- */
  updated: "Dec 2026",
};
