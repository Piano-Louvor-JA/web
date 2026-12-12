// ZH locale — traduções aplicadas (glossário BARRA).
export default {
  app: {
    name: '赞美 JA',
    nameLouvor: '赞美',
    nameJa: 'JA'
  },
  common: {
    comingSoon: '即将推出',
    cancel: '取消',
    apply: '应用',
    on: '开',
    off: '关'
  },
  community: {
    edits: {
      title: '我的编辑',
      empty: '您还没有编辑过目录中的任何歌曲。',
      musicLabel: '歌曲 #{id}',
      publish: '发布修改',
      delete: '删除',
      published: '修改已发布 — 等待审核。',
      publishFailed: '无法发布：{error}',
      statusPublished: '已发布',
      statusDraft: '草稿'
    }
  },
  nav: {
    main: '主导航',
    home: '首页',
    albums: '媒体中心',
    liturgy: '崇拜程序',
    bible: '圣经',
    community: '社群',
    utilities: '实用工具',
    settings: '设置'
  },
  popupCount: {
    label: '屏幕',
    tooltip: '选择投影屏幕'
  },
  monitors: {
    selectScreens: '选择屏幕',
    hint: '勾选需要投影该功能的屏幕。可用数量来自 设置 → 投影与屏幕。',
    screenLabel: '屏幕 {index}',
    selectedCount: '已选 {count} 个'
  },
  popupControls: {
    closeAll: '关闭所有屏幕',
    openScreens: '打开投影屏幕',
    clearScreen: '清除投影屏幕'
  },
  eula: {
    title: '软件许可协议',
    intro: '继续之前，请阅读并接受 LouvorJA - PIANO 的软件许可协议（EULA）条款。',
    accept: '我接受条款',
    decline: '我不接受',
    scrollHint: '向下滚动阅读完整条款',
    version: '版本',
    fullTextA11y: '完整许可文本',
    confirmTitle: '确定吗？',
    confirmMessage: '如果您不接受条款，将无法使用应用。确定要拒绝吗？',
    confirmYes: '是的，拒绝',
    confirmNo: '返回',
    exitMessage: '您未接受 EULA 条款。应用无法使用。您可以关闭此页面。'
  },
  mobile: {
    desktopOnly: {
      title: '仅限桌面版',
      description: '此功能仅在 Louvor JA 桌面版中提供。',
      actionLabel: '返回首页',
      dismiss: '关闭',
      hint: '请使用桌面应用访问此功能。'
    },
    projection: {
      desktopOnly: {
        title: '仅限桌面版',
        description: '投影仅在 Louvor JA 桌面版中提供。',
        actionLabel: '返回首页',
        dismiss: '关闭',
        hint: '请使用桌面应用进行投影。'
      }
    }
  },
  uiZoom: {
    label: '界面缩放',
    zoomIn: '放大',
    zoomOut: '缩小'
  },
  countdown: {
    title: '计时器',
    backToUtilities: '返回实用工具',
    mode: '模式',
    modeHint: '在标准模式和安息日学之间切换',
    modeSabbath: '安息日学',
    config: '计时器设置',
    personalize: '自定义',
    projecting: '投影中',
    start: '开始',
    pause: '暂停',
    reset: '重置',
    save: '保存',
    addMinute: '+1 分钟',
    subMinute: '-1 分钟',
    addFiveMinutes: '+5 分钟',
    subFiveMinutes: '-5 分钟',
    sabbathSchedule: '安息日学日程',
    sabbathScheduleHint: '设置结束时间（必填）和可选的开始时间',
    scheduleEndOnly: '仅结束时间',
    scheduleStartEnd: '开始和结束'
  },
  sync: {
    downloadQueue: {
      title: '下载',
      clearFinished: '清除已完成',
      retry: '重试',
      cancel: '取消'
    }
  },
  palcoCloud: {
    idle: '等待内容…',
    onlineHint: '在线视频:请在操作员弹窗中打开(电视无法播放网页链接)。',
    audioLocal: '本地音频',
    videoLocal: '本地视频',
    openPopupSuffix: '请在操作员弹窗中打开',
    notProjectable: '此屏幕无法投影该内容',

    audioUnavailable: '无法通过浏览器在电视上使用 (文件仅在操作员电脑上)。'
  },
  fallbacks: {
    noTitle: '无标题',
    confirmDeleteCollection: '删除合集 "{name}" 及其所有歌曲?',
    confirmDeleteMusic: '删除歌曲 "{name}"?',

    slidesLjaMissing: "在 .slja 文件中找不到 'slides.lja'"
  },
  operator: {
    escapeTitle: '结束投影?',
    escapeMessage: '当前有正在进行的投影。现在结束?',
    escapeConfirm: '结束'
  },
  languages: {
    ptBR: '葡萄牙语',
    en: '英语',
    es: '西班牙语',
    ru: '俄语',
    uk: '乌克兰语',
    fr: '法语',
    ja: '日语',
    ko: '韩语',
    zh: '中文',
    tr: '土耳其语',
    ar: '阿拉伯语',
    hi: '印地语',
    it: '意大利语',
    nl: '荷兰语',
    pl: '波兰语',
  },
}
