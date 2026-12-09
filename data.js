/**
 * Weijian — 个人主页配置文件
 * 随时修改这里的内容，打造属于伟健的个人空间。
 */
window.WEIJIAN_DATA = {
  nameEn: 'Weijian',
  nameCn: '伟健',
  tagline: '保持好奇，打磨作品，也留出足够的时间看风景。',
  taglineEn: 'Building thoughtful things, taking slow notes, and staying curious.',
  bio: [
    '你好，这里是 Weijian 的个人空间。平时喜欢探索新技术、做一些顺手的小工具，也记录一路上的观察与阅读笔记。',
    '希望这里像一间安静的工作室——放着正在打磨的项目、写给自己的备忘，以及通往 Ours 共同空间的门。'
  ],
  focus: [
    { label: '在造 · Building', value: 'huixin-weijian.github.io 私人多站点数字空间' },
    { label: '关注 · Exploring', value: 'AI 工具工作流、产品体验与简洁设计' },
    { label: '在读 · Reading', value: '关于系统思考、建筑美学与工程实践的书' },
    { label: '坐标 · Orbit', value: '保持节律，长期主义' }
  ],
  projects: [
    {
      id: 'proj-1',
      year: '2026',
      tag: 'Web · 架构',
      title: 'H & W 四仓库联动站点体系',
      excerpt: '用一个 GitHub Organization 串联总门户、共同空间与两个独立主页，轻量化零依赖部署。',
      content: [
        '为了让每个空间既能独立维护、又有统一的整体体验，我们将网站拆成了四个仓库：总门户负责入口导航，Ours 负责共同记忆，Huixin 与 Weijian 则是各自独立的个人主页。',
        '全站采用原生 HTML / CSS / JavaScript 与分离的 data.js 配置文件，无需复杂构建链路，打开 GitHub 就能直接修改内容并自动发布。'
      ]
    },
    {
      id: 'proj-2',
      year: '2026',
      tag: '思考笔记',
      title: '少即是多：关于「长期耐看」的个人网站',
      excerpt: '比起堆满炫酷动效的页面，排版舒服、加载迅速、三年后再打开依然顺眼才更难得。',
      content: [
        '做个人网站很容易陷入过度设计的陷阱。真正能陪伴很久的页面，往往像一本排版克制的纸质杂志：有呼吸感的留白、耐读的字距、和真正属于自己的文字与照片。',
        '把技术复杂性藏在背后，把简洁和温度留给打开网页的人。'
      ]
    },
    {
      id: 'proj-3',
      year: 'Plan',
      tag: '路线图',
      title: '下一站：绑定独立域名与更多小实验',
      excerpt: '预留了未来升级自有域名（方案 C）的平滑结构，随时可以把整套空间迁入专属门牌。',
      content: [
        '所有站内资源都采用相对路径，跨站导航使用统一根路径。等以后挑到一个满意的独立域名，只需在 GitHub Pages 配置 CNAME 即可无缝切换。',
        '接下来也计划在这里陆续放一些有趣的小工具、摄影集与读书索引。'
      ]
    }
  ]
};
