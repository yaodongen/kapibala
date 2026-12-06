/**
 * 界面文案。主进程和渲染进程共用这一份 —— 右键菜单在主进程、任务列表在渲染进程，
 * 同一句话不能有两份写法。
 *
 * 没有运行时依赖，也不碰 node：渲染进程那一份是 browser 目标的 bundle。
 * 带参数的文案写成函数，不做 "{0}" 这类占位符替换 —— 类型检查抓不到占位符写错。
 */

// 语言这个类型定义在 core 里（重复规则的描述也要按语言走），这里只是转出来
import type { Lang } from '@kapibala/core/rrule'
// 平台只影响两个写法：快捷键提示和"在访达/资源管理器里显示"。i18n 不碰 node，
// 所以由调用方把 preload 给的平台传进来（见 ipc 的 Platform）
import type { Platform } from '@kapibala/ipc'
export type { Lang }
export const LANGS: Lang[] = ['zh', 'en']
export const isLang = (x: unknown): x is Lang => x === 'zh' || x === 'en'

/** 快捷键提示按平台写：Mac 上是 ⌘↩，Windows 上写 Ctrl+Enter 才认得出来 */
const shortcut = (p: Platform) => (p === 'darwin' ? '⌘↩' : 'Ctrl+Enter')
/** 打开日志所在文件夹用的文件管理器名字 */
const fileManager = (p: Platform) => (p === 'darwin' ? 'Finder' : '文件资源管理器')

/**
 * 连续日历格子上那个完整日期：2026-10-01。中英文共用这一个写法 ——
 * 格子只有几十像素宽，"10月1日 / Oct 1"都写不下，而没有年份就认不出这是哪一年
 * （这一屏能一路滚到几年前、几年后）。数字写法在两种语言里都读得通。
 */
const cellDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

/**
 * 按平台变的那几句统一放这里（两边语言各一份，形状由 EN: typeof ZH 卡住）。
 * 单列一处有两个好处：写新句子时一眼看到"这一句两个平台都得有说法"，
 * 以及 i18n.test.ts 能把这一组**自动**在两个平台上各过一遍 —— 加句子不用改测试。
 */
const ZH_PLATFORM = {
  notesHint: (p: Platform) => `自动保存 · ${shortcut(p)} 收起`,
  logReveal: (p: Platform) => `在${fileManager(p)}中显示`,
}
const EN_PLATFORM: typeof ZH_PLATFORM = {
  notesHint: (p) => `Saved automatically · ${shortcut(p)} to close`,
  logReveal: (p) => (p === 'darwin' ? 'Show in Finder' : 'Show in File Explorer'),
}

/**
 * 系统语言 → 界面语言。只有明确是英文才用英文，其余（法语、日语、拿不到语言）
 * 一律回到中文。宁可给出一种用户大概率看得懂的语言，也不猜。
 */
export function langOf(locale: string | undefined | null): Lang {
  return /^en(-|_|$)/i.test((locale ?? '').trim()) ? 'en' : 'zh'
}

/** 周几。完成记录里每条日期都要带上它 —— 周期任务看"哪一天"往往就是看周几 */
const ZH_WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
const EN_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const

const ZH = {
  htmlLang: 'zh-CN',
  brand: '卡皮巴拉',

  // ── 侧边栏 ──
  searchPlaceholder: '搜索',
  vaultSwitch: '切换库',
  vaultTip: (path: string, device: string, devices: number) =>
    `${path}\n${device} · 共 ${devices} 台设备\n\n点击切换库`,
  viewLog: '查看日志',
  /** 语言切换按钮上写的是"切过去的那个语言"，所以中文界面上写 English */
  langOther: 'English',
  langSwitchTip: '切换界面语言',
  /** 主题开关的悬停提示写"点了会变成什么"，和语言按钮一个规矩 */
  themeToDark: '切换到夜间模式',
  themeToLight: '切换到日间模式',
  /**
   * 日历视图的「显示已完成」开关。和主题开关一样，提示语写"点了会变成什么"：
   * 打开后格子里会多出打过钩的任务，它们仍在**原来安排的那天**（不是完成那天）
   */
  showDoneOn: '显示已完成的任务',
  showDoneOff: '不显示已完成的任务',
  /**
   * 日历视图的「推演」开关：把周期任务**未来会排到哪几天**也画在格子里（置灰、只读，
   * 勾不了也拖不动）。和上面那个开关一个规矩，提示语写"点了会变成什么"。
   * 不推演的是"完成后 N 天再来"那种 —— 下一期取决于你什么时候勾，算不出来。
   */
  projectOn: '推演周期任务未来的安排',
  projectOff: '不推演周期任务的未来安排',
  /** 推演出来的行、以及格子上那个"几条真实 + 几条推演"里的标记 */
  projectTag: '推演',
  /**
   * 「连续日历」每行放几列。3~7 任选、默认 5（见 ipc 的 MONTH_CAL_COLS）——
   * 5 列是"小屏幕上日期还读得全"的那一档。列数只改一行摆几个格子，不改这一屏看的是哪些天。
   */
  calendarCols: (n: number) => `${n} 列`,
  calendarColsLabel: '每行放几列',
  /** 格子角上那个完整日期（2026-10-01）：这一屏不分月，格子的身份全靠它 */
  cellDay: cellDate,
  /**
   * 「连续日历」—— 日子一天接一天铺下去、上下无限滚的那一屏。**不分月**：
   * 没有"一月一块"，哪一天是几月几号由每格自己那串完整日期说（见 cellDay）。
   * 名字就按这个概念取，别叫"日历视图"——旁边 7d 那一屏已经叫「日历视图」了，
   * 而这一屏跟"一个月"没有关系。
   */
  calendarFlow: '连续日历',
  calendarFlowSub: '一天接一天排下去，上下滚动看前后',
  /** 连续日历顶栏那枚按钮：滚到几年以外之后一键回到今天那一格 */
  calendarToday: '回到今天',
  /**
   * 收起/展开两侧栏的按钮提示。和主题开关一样写"点了会变成什么"：
   * 侧边栏那枚长在侧边栏里（收起后整块都不在了），展开那枚长在主区标题行最前面
   */
  sidebarCollapseTip: '收起侧边栏，只看任务',
  sidebarExpandTip: '展开侧边栏',
  detailCollapseTip: '收起详情栏，只看任务',
  detailExpandTip: '展开详情栏，写备注',

  // ── 视图 ──
  today: '今天',
  todaySub: (label: string, wd: string) => `${label} ${wd}`,
  next7: '最近 7 天',
  next7Sub: '按日期分组，逾期置顶',
  calendar7: '日历视图（7d）',
  calendar7Sub: '逾期 + 未来 7 天，4 列 × 2 行',
  next30: '最近 30 天',
  next30Sub: '一个月内的安排，按日期分组',
  all: '全部任务',
  allSub: '所有未完成的任务',
  done: '已完成',
  doneSub: '按完成日期分组，最近完成的排在前面',
  stats: '统计',
  statsSub: '周期性任务做过几次，都记在这儿',
  trash: '垃圾桶',
  trashSub: '右键可以恢复或彻底删除',

  // ── 统计 ──
  /** 三张概览卡。数字本身就是主角，标签只说它是什么口径 */
  statsTotal: '累计完成',
  statsTotalNote: (n: number) => `其中周期性任务 ${n} 次`,
  statsSeries: '周期性任务',
  statsSeriesNote: '按 seriesId 归组，同名任务不会合并',
  statsLast30: '最近 30 天',
  statsLast30Note: '含今天',
  /** 滚动最近一年（53 周）的点阵。未来几天留白，不写「还差几天」 */
  statsHeatTitle: '最近一年',
  statsActiveDays: (n: number) => `${n} 天有过完成`,
  statsHeatTip: (d: string, n: number) => `${d} · ${n} 次`,
  statsHeatHint: '完成才算数 · 不记连续打卡',
  statsHeatLess: '少',
  statsHeatMore: '多',
  /** 周期柱状图的面板标题（区间写在标题右边） */
  statsChartTitle: '完成分布',
  /** 每件周期性任务：本期次数、累计次数、第一次和最近一次、本期的胶囊柱 */
  statsSection: '周期性任务分别做了几次',
  statsSectionSub: (n: number) => `按本期次数排 · 本期完成过 ${n} 件 · 周期 > 7 天 / 已删除不列入`,
  statsTimes: (n: number) => `${n} 次`,
  /** 「完成 12/15 次」那枚徽标。分母只算到此刻，悬浮时把口径说全 */
  statsDoneWord: '完成',
  statsTimesUnit: (_n: number) => '次',
  statsExpectedTip: (done: number, expected: number) =>
    `本期按规则已排到 ${expected} 次（只算到此刻；本期之前的排期不累计），已完成 ${done} 次`,
  /** 列表里大数字是本期次数，累计退到下面那行 —— 成就感仍然看得到 */
  statsAllTime: (n: number) => `累计 ${n} 次`,
  statsFirst: (d: string) => `第一次 ${d}`,
  statsLast: (d: string) => `最近 ${d}`,
  statsEmpty: '还没有完成过周期性任务',
  statsEmptySub: '勾完一件周期性任务，这里就会记上一笔',
  /** 有历史、但当前这一期一次都没做过：列表按本期过滤，整块空着时用这句 */
  statsEmptyPeriod: '本期还没有完成过周期性任务',
  statsEmptyPeriodSub: '勾完一件，这里就会按本期记上一笔',
  /**
   * 详情栏里的完成记录（固定高度的一块，列表自己滚）。每条只写日期和几点几分 ——
   * 这个系列是怎么重复的已经在旁边的下拉里了，列表里再重复一遍是噪音。
   * 日期带年：一个系列能跨好几年。默认（也是唯一一种）就是整段历史。
   */
  doneLogTitle: '完成记录',
  doneLogCount: (n: number) => `共 ${n} 次`,
  doneLogDate: (d: Date) =>
    `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日 ${ZH_WEEKDAYS[d.getDay()]}`,
  // ── 周期视图：周 / 月 / 年（不做「日」这一档） ──
  statsPeriodLabel: '时间范围',
  statsPeriodWeek: '周',
  statsPeriodMonth: '月',
  statsPeriodYear: '年',
  statsPeriodPrev: '上一期',
  statsPeriodNext: '下一期',
  /** 年视图的悬浮提示：把月份说全（柱子底下只写数字） */
  statsMonthName: (d: Date) => `${d.getMonth() + 1}月`,

  // ── 列表 ──
  addPlaceholder: '添加任务，回车保存',
  addDateTip: '日期（可留空）',
  addTimeTip: '时间（留空为全天）',
  /**
   * 进行中任务行上那个徽标。中英文都用 "Doing" —— 列表行很窄，这个位置
   * 放三个字（"进行中"）比放五个字母还占地方，用一个词更清爽。
   * 它只是徽标，右键菜单里仍然是中文的"进行中 / 取消进行中"
   */
  inProgress: 'Doing',
  unmarkInProgress: '取消 Doing',
  noRepeat: '不重复',
  repeatCustom: '自定义天数…',
  customEvery: '每',
  customDaysUnit: '天',
  customDaysTip: '输入天数后回车，比如 17',
  overdue: '已逾期',
  unscheduled: '未安排',
  dayToday: '今天',
  dayTomorrow: '明天',
  dayYesterday: '昨天',
  /** 日期分组的标题：8月26日 */
  dayLabel: (d: Date) => `${d.getMonth() + 1}月${d.getDate()}日`,
  weekdays: ZH_WEEKDAYS,
  emptyTrash: '垃圾桶是空的',
  purgeAll: '清空垃圾桶',
  purgeAllAsk: (n: number) => `彻底删除垃圾桶里的 ${n} 个任务？`,
  purgeAllDetail: '它们不会再出现在任何列表里。库文件里仍然留有历史记录 —— 存储层从不物理删除。',
  purgeAllOk: '清空',
  cancel: '取消',
  emptyDone: '还没有完成的任务',
  emptyList: '没有任务，去泡个澡',
  emptySearch: '没有匹配的任务',
  searchTitle: '搜索',
  searchSub: (q: string, n: number) => `“${q}” 命中 ${n} 条`,

  // ── 详情栏 ──
  titlePlaceholder: '任务标题',
  clearTime: '清除时间，改成全天',
  isDone: '已完成',
  isTrashed: '在垃圾桶里',
  notesLabel: '备注',
  notesEmpty: '写点备注…（支持 Markdown）',
  notesNoSelection: '选中一个任务，在这里写备注。<br>支持 Markdown。',
  notesEditPlaceholder: '支持 Markdown：**粗体** *斜体* `代码` - 列表 [链接](https://…)',
  /** 左边缘那条可拖动的分隔线 */
  detailResizeTip: '拖动调整宽度，双击恢复默认',

  // ── 提示条 ──
  bannerReadOnly: '这个库的格式比当前版本新，已按只读打开',
  bannerForked: '这个设备目录不属于本机（库被复制或迁移过），已换用新的设备身份',
  bannerIncomplete: '有文件还没从同步盘下载下来，任务可能显示不全，落地后会自动补上',
  bannerBadLines: (n: number) => `跳过了 ${n} 行坏数据`,

  // ── 库列表 ──
  vaultSheetTitle: '切换库',
  vaultOpenOther: '打开其他文件夹…',
  vaultForgetNote: '关闭只是把它从这个列表里去掉，文件夹和里面的任务不会被删除',
  vaultForget: '从列表关闭',
  vaultForgetTip: '从列表关闭，不删除文件夹',
  vaultMissing: '找不到',
  vaultCantOpen: (msg: string) => `打不开：${msg}`,
  close: '关闭',

  // ── 引导页 ──
  welcomeTitle: '请选择一个目录存储数据',
  welcomeSync: '<b>要在多台设备之间同步</b>，选一个同步盘里的目录（iCloud / OneDrive / 坚果云都行）',
  welcomeLocal: '<b>只想留在本机</b>，选「文稿」或任何别的地方',
  welcomeUndo: '<b>随时能反悔</b>，之后可以换库；删掉 App，文件夹还是你的',
  welcomePick: '选择文件夹…',
  welcomeOpening: '正在打开…',
  welcomeHint: '空文件夹会新建一个库；已经有 Kapibala 库的文件夹会直接打开。',
  welcomeLog: '出问题了？查看日志',
  welcomeFailed: (msg: string) => `打不开这个文件夹：${msg}`,

  // ── 日志面板 ──
  syncTitle: '正在同步…',
  syncSub: '在读别的设备刚才的改动，读完就能继续',
  logTitle: '日志',
  logCopy: '复制全部',
  logCopied: '已复制',

  // ── 主进程：对话框和右键菜单 ──
  pickTitle: '选择一个文件夹作为 Kapibala 库',
  pickMessage: '想在多台设备之间同步，就选同步盘里的目录',
  pickButton: '使用这个文件夹',
  pickFailed: '这个文件夹不能用作库',
  ok: '好',
  /**
   * 右键菜单里"进行中"那一项的文案。中英文都带上 Doing —— 和行上那个徽标同一个词，
   * 点下去任务行上会出现什么，菜单里就先写着什么
   */
  menuInProgress: '标记 Doing',
  menuImportant: '标记重要',
  menuUnimportant: '取消重要',
  /**
   * 右键菜单里"跳到下一个日期"那一项。**把目标日期写进标题**：菜单一关就看不到
   * 它跳到哪天去了，写出来点之前就知道会落到哪一天（日期由主进程按当前语言拼好）。
   */
  menuSkipTo: (day: string) => `跳到下一个日期（${day}）`,
  menuDelete: '删除',
  menuRestore: '恢复',
  menuPurge: '彻底删除',
  dockOpen: '打开主界面',
  /** 托盘菜单里的退出。macOS 没有托盘，这句只出现在 Windows 上 */
  trayQuit: '退出',
  /** 第一次收起窗口时弹的气泡：告诉用户应用没关，只是躲在托盘里了 */
  trayHint: 'Kapibala 还在后台运行，点托盘图标可以回来',
  errNoVault: '还没有打开任何库',
  errVaultGone: '这个库已经不在列表里了',

  // 按平台变的几句单列在文件开头，见 ZH_PLATFORM
  platform: ZH_PLATFORM,
}

/** 英文那份必须和中文一一对应，类型对不上就编译不过 */
const EN: typeof ZH = {
  htmlLang: 'en',
  brand: 'Kapibala',

  searchPlaceholder: 'Search',
  vaultSwitch: 'Switch vault',
  vaultTip: (path, device, devices) =>
    `${path}\n${device} · ${devices} device${devices === 1 ? '' : 's'}\n\nClick to switch vault`,
  viewLog: 'View log',
  langOther: '中文',
  langSwitchTip: 'Switch interface language',
  themeToDark: 'Switch to dark mode',
  themeToLight: 'Switch to light mode',
  showDoneOn: 'Show completed tasks',
  showDoneOff: 'Hide completed tasks',
  projectOn: 'Project future repeats onto the calendar',
  projectOff: 'Stop projecting future repeats',
  projectTag: 'Projected',
  calendarCols: (n) => `${n} columns`,
  calendarColsLabel: 'Columns per row',
  cellDay: cellDate,
  calendarFlow: 'Continuous calendar',
  calendarFlowSub: 'One day after another — scroll up or down for more',
  calendarToday: 'Back to today',
  sidebarCollapseTip: 'Hide the sidebar and focus on the tasks',
  sidebarExpandTip: 'Show the sidebar',
  detailCollapseTip: 'Hide the detail pane and focus on the tasks',
  detailExpandTip: 'Show the detail pane to write notes',

  today: 'Today',
  todaySub: (label, wd) => `${label}, ${wd}`,
  next7: 'Next 7 days',
  next7Sub: 'Grouped by date, overdue on top',
  calendar7: 'Calendar (7d)',
  calendar7Sub: 'Overdue + the next 7 days, 4 × 2',
  next30: 'Next 30 days',
  next30Sub: 'The month ahead, grouped by date',
  all: 'All tasks',
  allSub: 'Everything not done yet',
  done: 'Completed',
  doneSub: 'Grouped by the day you finished, most recent first',
  stats: 'Stats',
  statsSub: 'A quiet record of your recurring tasks',
  trash: 'Trash',
  trashSub: 'Right-click to restore or delete for good',

  statsTotal: 'Completed in total',
  statsTotalNote: (n) => `${n} from recurring tasks`,
  statsSeries: 'Recurring tasks',
  statsSeriesNote: 'Grouped by series ID, not by title',
  statsLast30: 'Last 30 days',
  statsLast30Note: 'Including today',
  statsHeatTitle: 'Last year',
  statsActiveDays: (n) => `${n} day${n === 1 ? '' : 's'} with a completion`,
  statsHeatTip: (d, n) => `${d} · ${n} time${n === 1 ? '' : 's'}`,
  statsHeatHint: 'Only completed tasks count · no streaks',
  statsHeatLess: 'Less',
  statsHeatMore: 'More',
  statsChartTitle: 'Completion spread',
  statsSection: 'How many times each recurring task',
  statsSectionSub: (n) => `Sorted by this period · ${n} completed this period · >7-day cycles / deleted excluded`,
  statsTimes: (n) => `${n} time${n === 1 ? '' : 's'}`,
  statsDoneWord: 'Done',
  statsTimesUnit: (n) => n === 1 ? 'time' : 'times',
  statsExpectedTip: (done, expected) =>
    `${expected} scheduled this period up to now (earlier periods are not counted) · ${done} done`,
  statsAllTime: (n) => `${n} in total`,
  statsFirst: (d) => `First on ${d}`,
  statsLast: (d) => `Last on ${d}`,
  statsEmpty: 'No recurring task completed yet',
  statsEmptySub: 'Finish a recurring task and it will show up here',
  statsEmptyPeriod: 'No recurring task completed this period',
  statsEmptyPeriodSub: 'Finish one and it will be counted here for this period',
  // 详情栏窄：标题用短词，给右边的时间列留空间
  doneLogTitle: 'History',
  doneLogCount: (n) => `${n} in total`,
  doneLogDate: (d) =>
    `${EN_WEEKDAYS[d.getDay()]}, ${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`,
  statsPeriodLabel: 'Period',
  statsPeriodWeek: 'Week',
  statsPeriodMonth: 'Month',
  statsPeriodYear: 'Year',
  statsPeriodPrev: 'Previous period',
  statsPeriodNext: 'Next period',
  statsMonthName: (d) => d.toLocaleDateString('en-US', { month: 'short' }),

  addPlaceholder: 'Add a task, press ⏎',
  addDateTip: 'Date (optional)',
  addTimeTip: 'Time (blank = all-day)',
  inProgress: 'Doing',
  unmarkInProgress: 'Unmark Doing',
  noRepeat: 'No repeat',
  repeatCustom: 'Every N days…',
  customEvery: 'Every',
  customDaysUnit: 'days',
  customDaysTip: 'Type a number of days and press return, e.g. 17',
  overdue: 'Overdue',
  unscheduled: 'Unscheduled',
  dayToday: 'Today',
  dayTomorrow: 'Tomorrow',
  dayYesterday: 'Yesterday',
  dayLabel: (d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  weekdays: [...EN_WEEKDAYS],
  emptyTrash: 'The trash is empty',
  purgeAll: 'Empty trash',
  purgeAllAsk: (n) => `Delete ${n} task${n === 1 ? '' : 's'} in the trash for good?`,
  purgeAllDetail: 'They will not show up in any list again. A record stays in the vault files — the storage layer never physically deletes anything.',
  purgeAllOk: 'Empty trash',
  cancel: 'Cancel',
  emptyDone: 'Nothing completed yet',
  emptyList: 'No tasks. Go take a bath',
  emptySearch: 'Nothing matches',
  searchTitle: 'Search',
  searchSub: (q, n) => `${n} result${n === 1 ? '' : 's'} for “${q}”`,

  titlePlaceholder: 'Task title',
  clearTime: 'Clear the time, make it all-day',
  isDone: 'Completed',
  isTrashed: 'In the trash',
  notesLabel: 'Notes',
  notesEmpty: 'Write a note… (Markdown supported)',
  notesNoSelection: 'Select a task to write a note here.<br>Markdown supported.',
  notesEditPlaceholder: 'Markdown: **bold** *italic* `code` - list [link](https://…)',
  detailResizeTip: 'Drag to resize, double-click to reset',

  bannerReadOnly: 'This vault was written by a newer version, so it is open read-only',
  bannerForked: 'This device folder belongs to another computer (the vault was copied or migrated), so a new device identity is in use',
  bannerIncomplete: 'Some files have not come down from your sync drive yet, so tasks may be missing. They will appear once they land',
  bannerBadLines: (n) => `Skipped ${n} bad line${n === 1 ? '' : 's'}`,

  vaultSheetTitle: 'Switch vault',
  vaultOpenOther: 'Open another folder…',
  vaultForgetNote: 'Closing only takes it off this list — the folder and the tasks inside are left alone',
  vaultForget: 'Close, keep the folder',
  vaultForgetTip: 'Take it off this list without deleting the folder',
  vaultMissing: 'missing',
  vaultCantOpen: (msg) => `Cannot open: ${msg}`,
  close: 'Close',

  welcomeTitle: 'Pick a folder to keep your data in',
  welcomeSync: '<b>To sync across devices</b>, pick a folder inside a sync drive (iCloud, OneDrive, Dropbox, …)',
  welcomeLocal: '<b>To stay on this computer only</b>, pick Documents or anywhere else',
  welcomeUndo: '<b>Nothing is locked in</b> — you can switch vaults later, and deleting the app leaves the folder yours',
  welcomePick: 'Choose folder…',
  welcomeOpening: 'Opening…',
  welcomeHint: 'An empty folder becomes a new vault; a folder that already holds a Kapibala vault just opens.',
  welcomeLog: 'Something wrong? View the log',
  welcomeFailed: (msg) => `Cannot open this folder: ${msg}`,

  syncTitle: 'Syncing…',
  syncSub: 'Reading what your other device just changed — one moment',
  logTitle: 'Log',
  logCopy: 'Copy all',
  logCopied: 'Copied',

  pickTitle: 'Pick a folder for your Kapibala vault',
  pickMessage: 'To sync across devices, pick a folder inside a sync drive',
  pickButton: 'Use this folder',
  pickFailed: 'This folder cannot be used as a vault',
  ok: 'OK',
  menuInProgress: 'Mark Doing',
  menuImportant: 'Mark as important',
  menuUnimportant: 'Clear important',
  menuSkipTo: (day) => `Skip to the next date (${day})`,
  menuDelete: 'Delete',
  menuRestore: 'Restore',
  menuPurge: 'Delete for good',
  dockOpen: 'Open Kapibala',
  trayQuit: 'Quit',
  trayHint: 'Kapibala is still running in the background — click the tray icon to bring it back',
  errNoVault: 'No vault is open yet',
  errVaultGone: 'That vault is no longer on the list',

  platform: EN_PLATFORM,
}

export type Strings = typeof ZH

export const t = (lang: Lang): Strings => (lang === 'en' ? EN : ZH)
