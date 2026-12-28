/* =====================================================================
 * 个人主页内容配置 —— 你只需要改这一个文件（内容为英文）
 * ---------------------------------------------------------------------
 * · 字符串支持少量 HTML：<b>bold</b>、<a href="...">link</a>
 * · 某个板块不需要？把对应数组改成 [] 即可，导航栏会自动隐藏它
 * · 图片放进 assets/ 文件夹，然后写 "assets/xxx.jpg"；留空 "" 则自动生成占位图
 * ===================================================================== */
window.SITE = {
  /* ---------- Identity (sidebar) ---------- */
  name: "Tianzhao Shi",
  nameAlt: "时天昭",
  headline: "Ph.D. Student · Dept. of Navigation Systems, AIRCAS, UCAS<br>Trustworthy Multi-Sensor Fusion · GNSS / LiDAR / LEO PNT",
  avatar: "",                        // e.g. "assets/avatar.jpg"; empty → initials
  location: "Beijing, China",
  affiliation: "AIRCAS, UCAS",
  links: [
    // icon: mail / github / scholar / linkedin / cv / blog / bilibili / x / link
    { icon: "mail",     label: "Email",          href: "mailto:shitianzhao24@mails.ucas.ac.cn" },
    { icon: "github",   label: "GitHub",         href: "https://github.com/NorthZhao" },
    // { icon: "cv",       label: "CV (PDF)",       href: "assets/cv.pdf" },
    // { icon: "scholar",  label: "Google Scholar", href: "#" },
    // { icon: "linkedin", label: "LinkedIn",       href: "#" },
  ],

  /* ---------- About ---------- */
  about: [
    "Hi! I'm <b>Tianzhao Shi (时天昭)</b>, a Ph.D. student in Signal &amp; Communication Engineering at the Department of Navigation Systems, <a href=\"http://www.aircas.cas.cn/\" target=\"_blank\" rel=\"noopener\">Aerospace Information Research Institute (AIRCAS)</a>, <a href=\"https://www.ucas.ac.cn/\" target=\"_blank\" rel=\"noopener\">University of Chinese Academy of Sciences (UCAS)</a>. Prior to that, I received my B.Eng. in Communication Engineering from Chongxin College, <a href=\"https://www.sdu.edu.cn/\" target=\"_blank\" rel=\"noopener\">Shandong University</a> in 2024.",
    "My research focuses on <b>trustworthy multi-sensor fusion positioning for autonomous driving</b>, with emphasis on GNSS robustness in occluded and degraded environments — including <b>LiDAR-aided GNSS cycle-slip detection and repair</b>, <b>TDCP / LIO-SAM factor-graph fusion</b>, and <b>LEO-aided GNSS/INS tightly coupled navigation</b>.",
    "I have a strong foundation in GNSS positioning (RTK, PPP, TDCP), inertial navigation, and engineering deployment in C++ / MATLAB / Python on Linux. Feel free to reach out by email for academic discussions or collaborations.",
  ],

  /* ---------- News (newest first) ---------- */
  news: [
    { date: "2026.03", text: "Started research on <b>LiDAR-aided GNSS cycle-slip detection &amp; repair</b> and TDCP / LIO-SAM factor-graph fusion (manuscript in preparation)." },
    { date: "2025.11", text: "Won <b>1st Place (Champion)</b> at the Rock Climbing Challenge." },
    { date: "2024.09", text: "Started my Ph.D. at <b>AIRCAS, UCAS</b>; won <b>Second Prize (Beijing Division)</b> in the China International College Students' Innovation Competition." },
    { date: "2024.06", text: "Graduated with a B.Eng. in Communication Engineering from <b>Shandong University</b> (Chongxin College)." },
  ],

  /* ---------- Education ---------- */
  education: [
    {
      logo: "",
      org: "University of Chinese Academy of Sciences (UCAS)",
      url: "https://www.ucas.ac.cn/",
      date: "2024.09 – Present",
      role: "Ph.D. Student · Dept. of Navigation Systems, AIRCAS",
      note: "Signal &amp; Communication Engineering · GPA 3.63 / 5.0",
    },
    {
      logo: "",
      org: "Shandong University",
      url: "https://www.sdu.edu.cn/",
      date: "2020.09 – 2024.06",
      role: "B.Eng. in Communication Engineering (Chongxin College)",
      note: "GPA 4.092 / 5.000 · Rank 6 / 23",
    },
  ],

  /* ---------- Experience ---------- */
  experience: [
    {
      logo: "",
      org: "Qingsoft Innovation Technology Group",
      url: "#",
      date: "2024.12 – 2025.01",
      role: "R&amp;D Intern · Computer Vision",
      points: [
        "Assisted in developing computer-vision-based robotic arm control and autonomous driving mini-car systems.",
        "Debugged Python control pipelines for robotic arm tasks and verified lane-keeping / vehicle pose estimation models.",
      ],
    },
    {
      logo: "",
      org: "Qingdao Ouhaixing Aerospace Technology Research Institute",
      url: "#",
      date: "2023.09 – 2023.11",
      role: "Communication Engineer Intern · R&amp;D Dept.",
      points: [
        "Reproduced satellite signal processing algorithms from research papers in MATLAB, including blind Doppler frequency estimation for satellite signals.",
      ],
    },
  ],

  /* ---------- Projects ---------- */
  projects: [
    {
      title: "LiDAR-Aided GNSS Cycle-Slip Detection &amp; TDCP/LIO-SAM Fusion",
      badge: "Research · 2026",
      image: "",
      thumbStyle: "scatter",
      links: [],
      tags: ["GNSS / TDCP", "LIO-SAM", "Factor Graph", "C++", "MATLAB"],
      points: [
        "Constructed Time-Differenced Carrier Phase (TDCP) observations from SPP results and broadcast ephemerides to estimate epoch-wise position increments via least squares.",
        "Proposed a single-frequency cycle-slip detection and repair algorithm using satellite observation residuals.",
        "Integrated TDCP increments into LIO-SAM front-end/back-end factor-graph optimization, achieving <b>cm-level</b> accuracy comparable to RTK-aided LIO-SAM without base stations or PPP external products.",
      ],
    },
    {
      title: "LEO-Aided GNSS/INS Tightly Coupled Integrated Navigation",
      badge: "B.Eng. Thesis · 2024",
      image: "",
      thumbStyle: "orbit",
      links: [],
      tags: ["LEO / GNSS", "INS", "IEKF", "PSINS", "STK"],
      points: [
        "Built a LEO-aided GNSS/INS tightly coupled navigation system on the open-source PSINS framework.",
        "Simulated vehicle trajectories, IMU measurements, and STK-based LEO satellite orbits, pseudoranges, and Doppler observations.",
        "Jointly processed GNSS and LEO measurements and fused them with INS via an Iterated Extended Kalman Filter (IEKF).",
      ],
    },
    {
      title: "One Student One Chip (YSYX): RISC-V Processor Design",
      badge: "Hardware · 2023",
      image: "",
      thumbStyle: "grid",
      links: [],
      tags: ["RISC-V (RV64IM)", "Verilog", "C", "Linux"],
      points: [
        "Independently implemented an RV64IM processor core (NPC) in Verilog on Linux, along with a C-based ISA simulator, debugger, trace, and DiffTest verification flow.",
        "Built the full stack from hardware and ISA to Abstract Machine (AM: TRM, IOE for UART/timer/keyboard/VGA, klib) supporting bare-metal applications.",
      ],
    },
    {
      title: "Real-Time License Plate Recognition with YOLOv5 + LPRNet",
      badge: "Industry · 2022",
      image: "",
      thumbStyle: "chart",
      links: [],
      tags: ["YOLOv5", "LPRNet", "ONNX", "SOPHGO SE5"],
      points: [
        "Built a license plate detection and recognition pipeline in collaboration with SOPHGO, achieving <b>96.5%</b> accuracy at <b>2 ms/image</b>.",
        "Fine-tuned LPRNet on augmented CCPD data, added perspective rectification between YOLOv5 and LPRNet, and deployed the ONNX model onto an SE5 edge micro-server.",
      ],
    },
    {
      title: "LLM Lens: An Interactive Lab for Attention and Temperature Sampling",
      badge: "Side Project",
      image: "",
      thumbStyle: "attn",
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
    // 论文投稿/录用后取消注释并填写：
    // {
    //   title: "LiDAR-Aided Single-Frequency GNSS Cycle-Slip Detection and TDCP/LIO-SAM Fusion",
    //   venue: "Under Review", venueUrl: "#",
    //   authors: "<b>Tianzhao Shi</b>, ...",
    //   badge: "2026", image: "", thumbStyle: "skyplot",
    //   links: [{ label: "PDF", href: "#" }],
    //   points: ["One sentence summarizing the contribution."],
    // },
  ],

  /* ---------- Skills ---------- */
  skills: [
    { group: "Research",  items: ["GNSS (RTK / PPP / TDCP)", "Multi-Sensor Fusion", "LIO-SAM", "LEO / INS Navigation", "Signal Processing"] },
    { group: "Languages", items: ["C++", "MATLAB", "Python", "Verilog", "LaTeX"] },
    { group: "Tools",     items: ["Linux", "STK", "PSINS", "ONNX", "Git"] },
  ],

  /* ---------- Honors ---------- */
  honors: [
    { date: "2025.11", text: "<b>Champion</b>, Rock Climbing Challenge" },
    { date: "2024.09", text: "<b>Second Prize (Beijing Division)</b>, China International College Students' Innovation Competition" },
    { date: "2023.04", text: "<b>1st Place (Preliminary)</b>, Huawei Software Elite Challenge" },
    { date: "2022.10", text: "<b>First-Class Special Talent Scholarship</b>, Shandong University" },
    { date: "2022.09", text: "<b>Third Prize (Provincial)</b>, National Undergraduate Electronics Design Contest" },
    { date: "2022.05", text: "<b>First Prize (Provincial)</b>, 12th National College Mathematics Competition" },
    { date: "2021.12", text: "<b>National First Prize (Rank 51 in Province)</b>, 12th National College Mathematics Competition" },
    { date: "2021.10", text: "<b>First-Class Academic Scholarship</b>, Shandong University" },
  ],

  /* ---------- Footer ---------- */
  updated: "Dec 2026",
};
