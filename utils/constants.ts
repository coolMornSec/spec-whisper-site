export const navItems = [
  { label: '首页', to: '/' },
  { label: '技术文档', to: '/docs' },
  { label: 'AI 工具箱', to: '/toolbox' },
  { label: '在线编辑器', to: '/editors' },
  { label: '科技军事', to: '/intel' }
]

export const moduleCards = [
  {
    label: 'CORE MODULE',
    title: '技术文档',
    to: '/docs',
    description: '用 Markdown 沉淀技术总结、知识库和长期积累内容。',
    status: '优先落地'
  },
  {
    label: 'PLACEHOLDER',
    title: 'AI 工具箱',
    to: '/toolbox',
    description: '统一承载图片处理、问答与日常辅助工具能力。',
    status: '规划中'
  },
  {
    label: 'PLACEHOLDER',
    title: '在线编辑器',
    to: '/editors',
    description: '把 JSON、HTML、LaTeX 和 SQL 编辑体验集中到模块页。',
    status: '预留中'
  },
  {
    label: 'PLACEHOLDER',
    title: '科技军事',
    to: '/intel',
    description: '后续接入资讯聚合、专题跟踪与信息源说明。',
    status: '结构先行'
  }
]

export const quickActions = [
  { label: '进入文档首页', to: '/docs' },
  { label: '查看工具箱规划', to: '/toolbox' },
  { label: '打开 JSON 编辑器', to: '/editors/json' }
]

export const toolboxItems = [
  { name: '图片高清修复', description: '后续接入图像增强与清晰化处理能力。', group: '图像处理', status: '规划中' },
  { name: '去水印', description: '后续接入去除水印和结果预览能力。', group: '图像处理', status: '规划中' },
  { name: '周公解梦', description: '后续做成问答型工具页，支持结构化输入。', group: '知识问答', status: '预留中' },
  { name: '黄帝内经问答', description: '后续接知识库问答与上下文解释。', group: '知识问答', status: '预留中' },
  { name: '午饭吃什么', description: '作为轻量推荐工具保留固定入口。', group: '日常辅助', status: '预留中' },
  { name: '翻译工具', description: '后续接入多语言切换和结果输出能力。', group: '日常辅助', status: '规划中' }
]

export const editorItems = [
  { name: 'JSON', slug: 'json', description: '格式化、校验和结构预览。', status: '预留中' },
  { name: 'HTML', slug: 'html', description: '源码编辑与预览分栏。', status: '预留中' },
  { name: 'LaTeX', slug: 'latex', description: '公式输入与渲染预览。', status: '预留中' },
  { name: 'SQL', slug: 'sql', description: '查询编辑、格式化与结果展示。', status: '预留中' }
]

export const intelSections = [
  { title: '科技资讯区', description: '后续接入技术社区、AI 新闻与产品更新聚合。', status: '结构保留' },
  { title: '军事情报区', description: '后续聚合公开来源、专题跟踪与时间线整理。', status: '结构保留' },
  { title: '信息源说明', description: '先说明计划接入的来源与更新策略，而不是留下一页空白。', status: '说明优先' }
]
