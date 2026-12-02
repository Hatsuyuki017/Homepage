/* ============================================================
   data.js — every fact on the page lives here, taken from the CV.
   Each text field is { en, zh }. Edit this file to update the site;
   index.html and main.js only lay the data out.
   ============================================================ */

window.SITE = {
  name: { en: 'Junzhou (Thomas) Shang', zh: 'Junzhou (Thomas) Shang' },
  pill: { en: 'Academic Homepage', zh: '学术主页' },
  tagline: {
    en: 'Undergraduate Research Fellow · B.Math (Honours), Applied Mathematics, Adelaide University',
    zh: '本科科研学者 · 阿德莱德大学应用数学方向数学荣誉学士'
  },
  about: {
    en: 'I am a third-year undergraduate majoring in Applied Mathematics at Adelaide University, interested in understanding intelligent systems through the combined perspectives of mathematics and machine learning. I currently work as an Undergraduate Research Fellow on computer vision theory and the Con-MedSAM project, and I also contribute to joint-discipline research that brings mathematical modelling to marine science.',
    zh: '我是阿德莱德大学应用数学专业的三年级本科生，希望从数学与机器学习相结合的视角理解智能系统。目前我作为本科科研学者参与计算机视觉理论研究与 Con-MedSAM 项目，同时参与将数学建模应用于海洋科学的交叉学科研究。'
  },
  location: { en: 'Adelaide, Australia', zh: '澳大利亚 · 阿德莱德' },
  email: 'a3220954@adelaide.edu.au',
  github: 'https://github.com/Hatsuyuki017',
  // Leave a link empty ('') to hide its icon.
  linkedin: 'https://www.linkedin.com/in/junzhou-shang-757831423/',
  orcid: 'https://orcid.org/0009-0000-0199-3807'
};

/* News: dated milestones from the CV, newest first.
   type: research | paper | award | study */
window.NEWS = [
  { date: '2026-12', type: 'paper', highlight: true,
    en: 'Paper published in Fishes (JCR Q1): “Contrasting Environmental Associations of Model-Derived Age-Group Indicators for Atlantic Bigeye Tuna”, Fishes 2026, 11(12), 708. Third author (second student author).',
    zh: '论文在 Fishes（JCR Q1）正式见刊：“Contrasting Environmental Associations of Model-Derived Age-Group Indicators for Atlantic Bigeye Tuna”，Fishes 2026, 11(12), 708。本人为第三作者（学生第二作者）。' },
  { date: '2026-10', type: 'research', highlight: true,
    en: 'Started a new project on support coverage in sparse autoencoders.',
    zh: '开启新课题：稀疏自编码器中的支撑覆盖（support coverage）。' },
  { date: '2026-08', type: 'research', highlight: true,
    en: 'Joined Adelaide University as an Undergraduate Research Fellow with Tim Chen (AIML), working on computer vision theory and Con-MedSAM.',
    zh: '在阿德莱德大学担任本科科研学者，跟随 AIML 的 Tim Chen 老师研究计算机视觉理论与 Con-MedSAM 项目。' },
  { date: '2026-08', type: 'study',
    en: 'Began the Bachelor of Mathematics (Honours), Applied Mathematics, at Adelaide University.',
    zh: '开始在阿德莱德大学攻读数学荣誉学士（应用数学方向）。' },
  { date: '2026-07', type: 'paper',
    en: 'Joint-discipline series on marine science and mathematical modelling: Atlantic bigeye tuna paper for Fishes (JCR Q1) as third author (second student author); first-author manuscript on South Orkney krill transport finished.',
    zh: '海洋科学与数学建模交叉研究系列：大西洋大眼金枪鱼论文投稿 Fishes（JCR Q1），本人为第三作者（学生第二作者）；南奥克尼群岛磷虾短期输运机制的第一作者稿件已完成。' },
  { date: '2025-12', type: 'award',
    en: 'Second Prize, Shandong Provincial Undergraduate Mathematics Competition.',
    zh: '获山东省大学生数学竞赛二等奖。' },
  { date: '2025-11', type: 'award',
    en: 'First Prize (Shandong Division), China Undergraduate Mathematical Contest in Modeling (CUMCM).',
    zh: '获全国大学生数学建模竞赛（CUMCM）山东赛区一等奖。' },
  { date: '2025-11', type: 'award',
    en: 'Third Class Scholarship, Ocean University of China.',
    zh: '获中国海洋大学三等奖学金。' }
];

/* Research: publications and ongoing projects.
   kind: paper | manuscript | project. "me" is bolded in author lines. */
window.RESEARCH = [
  { kind: 'project', status: { en: 'Ongoing', zh: '进行中' }, period: { en: 'Oct 2026 – now', zh: '2026.10 – 至今' },
    title: 'Support Coverage in Sparse Autoencoders',
    venue: { en: 'Research project', zh: '科研项目' },
    desc: {
      en: 'Investigates how support coverage helps sparse autoencoders recover factors that stay consistent when their co-occurrence frequencies change.',
      zh: '研究支撑覆盖如何帮助稀疏自编码器在因子共现频率变化时，仍能恢复保持一致的因子。'
    } },
  { kind: 'project', status: { en: 'Ongoing', zh: '进行中' }, period: { en: 'Aug 2026 – now', zh: '2026.08 – 至今' },
    title: 'Con-MedSAM: Prompt Robustness of SAM Models in Medical Segmentation',
    venue: { en: 'Research project · Adelaide University', zh: '科研项目 · 阿德莱德大学' },
    desc: {
      en: 'How the Segment Anything Model (SAM) can be adapted for reliable medical image segmentation, starting with ultrasound. Built nnU-Net, SegFormer and SAM baselines on the BUSI dataset; evaluated DINO and USFM encoder replacements; independently implemented the Stable-SAM DSP/DRP plug-ins and robust training strategy, verified equivalence with the original method, and extended it to four frozen backbones: SAM, MedSAM, SAMUS and UltraSam.',
      zh: '研究如何让 Segment Anything Model（SAM）可靠地用于医学图像分割，首先聚焦超声影像。在 BUSI 数据集上搭建 nnU-Net、SegFormer 与 SAM 基线；评估 DINO 与 USFM 编码器替换的表现；独立实现 Stable-SAM 的 DSP/DRP 插件与鲁棒训练策略，验证与原方法等价，并扩展到 SAM、MedSAM、SAMUS、UltraSam 四个冻结主干。'
    } },
  { kind: 'paper', status: { en: 'Published', zh: '已见刊' }, period: { en: 'Dec 2026', zh: '2026.12' },
    title: 'Contrasting Environmental Associations of Model-Derived Age-Group Indicators for Atlantic Bigeye Tuna',
    venue: { en: 'Fishes 2026, 11(12), 708 (JCR Q1) · third author (second student author)', zh: 'Fishes 2026, 11(12), 708（JCR Q1）· 第三作者（学生第二作者）' },
    authors: ['Peng Lian', 'Haoran Yu', 'Junzhou Shang', 'Jingcheng Li', 'Lei Xu', 'Xiaomei Wang', 'Wenbo Yang'],
    me: 'Junzhou Shang',
    doi: '10.3390/fishes11120708',
    desc: {
      en: 'Part of the joint-discipline series on marine science and mathematical modelling with Assoc. Prof. Ruojun Zhang (Ocean University of China).',
      zh: '海洋科学与数学建模交叉研究系列的一部分，合作导师为中国海洋大学Ruojun Zhang 副教授。'
    } },
  { kind: 'manuscript', status: { en: 'Manuscript', zh: '稿件' }, period: { en: 'Marine science series', zh: '海洋科学交叉系列' },
    title: 'Short-term transport mechanism interpretation for South Orkney Island krill groups',
    venue: { en: 'Manuscript finished · first author', zh: '稿件已完成 · 第一作者' },
    desc: {
      en: 'Part of the joint-discipline series on marine science and mathematical modelling.',
      zh: '海洋科学与数学建模交叉研究系列的一部分。'
    } },
  { kind: 'manuscript', status: { en: 'In progress', zh: '进行中' }, period: { en: 'Marine science series', zh: '海洋科学交叉系列' },
    title: 'Remote-sensing-informed delay dynamics of post-moratorium harvesting risk in the Engraulis japonicus–Scomberomorus niphonius system',
    venue: { en: 'Joint-discipline research', zh: '交叉学科研究' },
    desc: {
      en: 'Part of the joint-discipline series on marine science and mathematical modelling.',
      zh: '海洋科学与数学建模交叉研究系列的一部分。'
    } }
];

window.EDUCATION = [
  { period: { en: 'Aug 2026 – now', zh: '2026.08 – 至今' },
    institution: { en: 'Adelaide University', zh: '阿德莱德大学' },
    degree: { en: 'Bachelor of Mathematics (Honours), Applied Mathematics', zh: '数学荣誉学士（应用数学方向）' },
    note: { en: 'Ongoing GPA 7/7 · statistical tools and mathematics for artificial intelligence', zh: '当前 GPA 7/7 · 侧重统计工具与人工智能数学' } },
  { period: { en: 'Aug 2024', zh: '2024.08' },
    institution: { en: 'Ocean University of China', zh: '中国海洋大学' },
    degree: { en: 'Bachelor of Applied Mathematics · joint Sino-Australian program', zh: '应用数学学士 · 中澳联合培养项目' },
    note: { en: 'Cumulative GPA 3.54/4.00 · Algorithm and Data Structure Analysis 95, Statistical Modelling and Inference 97, Probability and Statistics 94', zh: '累计 GPA 3.54/4.00 · 算法与数据结构分析 95，统计建模与推断 97，概率统计 94' } }
];

window.EXPERIENCE = [
  { period: { en: 'Aug 2026 – now', zh: '2026.08 – 至今' }, tag: 'RESEARCH',
    institution: { en: 'Adelaide University', zh: '阿德莱德大学' },
    role: { en: 'Undergraduate Research Fellow, with Tim Chen (AIML)', zh: '本科科研学者，指导老师 Tim Chen（AIML）' } },
  { period: { en: 'Jul 2026 – now', zh: '2026.07 – 至今' }, tag: 'RESEARCH',
    institution: { en: 'Mathematics School, Ocean University of China', zh: '中国海洋大学数学学院' },
    role: { en: 'Joint-discipline research with Assoc. Prof. Ruojun Zhang', zh: '与Ruojun Zhang 副教授开展交叉学科研究' } }
];

window.AWARDS = [
  { period: { en: 'Dec 2025', zh: '2025.12' },
    title: { en: 'Second Prize, Shandong Provincial Undergraduate Mathematics Competition', zh: '山东省大学生数学竞赛二等奖' },
    issuer: { en: 'Shandong Provincial Organizing Committee', zh: '山东省竞赛组委会' },
    rate: { en: 'Award rate < 9%', zh: '获奖比例 < 9%' } },
  { period: { en: 'Nov 2025', zh: '2025.11' },
    title: { en: 'First Prize (Shandong Division), CUMCM', zh: '全国大学生数学建模竞赛山东赛区一等奖' },
    issuer: { en: 'Shandong Provincial Organizing Committee', zh: '山东省竞赛组委会' },
    rate: { en: 'Award rate < 6%', zh: '获奖比例 < 6%' } },
  { period: { en: 'Nov 2025', zh: '2025.11' },
    title: { en: 'Third Class Scholarship', zh: '三等奖学金' },
    issuer: { en: 'Ocean University of China', zh: '中国海洋大学' } }
];

window.SKILLS = [
  { group: { en: 'Mathematics', zh: '数学' }, items: ['Math for AI', 'Statistical Modelling', 'Mathematical Modelling', 'Optimisation'] },
  { group: { en: 'AI & CV', zh: 'AI 与计算机视觉' }, items: ['Computer Vision', 'Deep Learning', 'Large Language Models'] },
  { group: { en: 'Programming', zh: '编程' }, items: ['Python', 'C', 'C++', 'MATLAB', 'Linux', 'Git'] },
  { group: { en: 'Joint Discipline', zh: '交叉学科' }, items: ['Oceanography', 'Aquatic Science', 'Bioinformatics'] },
  { group: { en: 'Languages', zh: '语言' }, items: ['Chinese (native)', 'English (C2)'] }
];
