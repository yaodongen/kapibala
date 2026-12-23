# Changelog · 更新日志

All notable changes to Kapibala, newest first. One entry per released version: date, version, one line per language. Dates follow the commit date of that version in git.

## 1.12.13 — 2026-12-23

- Dragging a task to reschedule or reorder it in the continuous calendar (including from the sticky **Still open** shelf) now selects that task automatically so the highlight and detail pane follow it, after saving any in-progress edit in the previously selected task.
- 在连续日历（含顶部「待续」托盘）中拖动任务改期或排序后，焦点和右侧详情栏会自动切换到被拖动的这条任务，并在此前先妥善保存上一条任务中尚未提交的编辑。

## 1.12.12 — 2026-12-20

- Past **Important** and **Doing** tasks now stay visible in a sticky **Still open** shelf at the top of the continuous calendar (column-aligned with the grid below, with a subtle left stripe, click-to-jump dates, drag-to-reschedule and a missed-occurrence badge for fixed recurring tasks that must be caught up one by one); ordinary past tasks stay tucked away in the past, and **Next 7 days** keeps them folded at the bottom instead of counting them into the sidebar badge. The sidebar is trimmed to six views (dropping Today, Next 30 days and Calendar 7d, with old `ui.json` entries mapped seamlessly), and every view now shares one compact single-row header.
- 过去未完成的「**重要**」与「**Doing**」任务现在会固定留在连续日历顶部的**待续**托盘里（与下方日历按列对齐、仅保留左侧红竖条、支持点日期跳转定位与直接拖到任意一天改期；固定周期任务会标出截至昨天「欠 N 次」，需逐次补完）；普通过往任务不再撑爆「最近 7 天」的侧栏计数，统一收进列表底部的默认折叠区。侧边栏精简为 6 项（撤掉今天 / 最近 30 天 / 日历视图 7d，老 `ui.json` 自动折算），全部界面统一为紧凑单行顶栏。

## 1.12.11 — 2026-12-06

- The detail pane now has a standing **completion history** for recurring tasks: each completion's date, weekday and time, newest first, five rows tall, scrolling in place with the scrollbar hidden and zebra-striped rows. The old "Done N times" badge is gone — the history header already shows the count.
- 详情栏新增一块常驻的**完成记录**：按完成时间从近到远列出每一期的日期、周几和几点几分，固定露出 5 行、区域内滚动（不显示滚动条），行与行用浅色交替。原来的「已做过 N 次」标签去掉了 —— 次数由完成记录标题里的「共 N 次」显示。

## 1.12.10 — 2026-11-09

- The recurring-task list on the Stats screen now includes only tasks completed in the selected period: rows with zero completions are hidden, the header count follows the rows actually shown, and an empty period says so instead of leaving a blank panel.
- 统计页的「周期性任务分别做了几次」只列本期完成过的任务：本期 0 次的整行不再显示，标题里的件数跟着实际显示的行走，整块为空时写明「本期还没有完成过周期性任务」。

## 1.12.9 — 2026-11-08

- A new **Stats** view counts how many times each recurring task has been done: three headline numbers (everything completed, recurring tasks, the last 30 days), a GitHub-style rolling 53-week grid and one row per recurring task with its count for the selected period, its all-time count and its first/last completion. Series are grouped by `seriesId`, so renaming one halfway through does not split it; same-title one-off tasks are not treated as recurring, though their completions still count in the totals. The detail pane shows the running count for a series and ticks it up as soon as you complete an occurrence, and nothing new is stored (it is all derived from `completedAt`; trashed or unchecked occurrences do not count as completions). One shared **Week / Month / Year** switch drives the capsule-bar chart and the task list: the chart spreads completions over the period, the list is sorted by that period's count, and each row carries the same bars for its own completions; previous/next arrows move through periods, and there is no day level. Each row also shows **"done N / M times"** with a progress bar: M is how many times the repeat rule scheduled in that period up to now, and deleting an occurrence does not shrink it. Recurring tasks whose current cycle is longer than 7 days stay out of this list, a series whose pending occurrence was trashed with nothing left to do drops out too, and the grid follows GitHub's contribution chart (53 rolling weeks ending with the current one). On this screen the detail pane is hidden, hovering a bar, a grid cell or the per-row score shows its count immediately, and there are no streaks — days still to come are simply left blank.
- 新增**统计**一屏：累计完成 / 周期性任务 / 最近 30 天三个数字、仿 GitHub 的滚动 53 周点阵，以及每件周期性任务一行（本期次数、累计次数、第一次和最近一次完成）；周期性任务按 `seriesId` 归组，中途改标题不会拆开；没设周期的同名任务不算周期性任务，但完成记录仍算进累计。详情栏显示这个系列累计做过几次、勾完一期当场 +1，全部从现有 `completedAt` 算出来、不写新字段，垃圾桶里 / 取消勾选的不算完成。周 / 月 / 年**共用一处切换**：柱状图和排行榜看同一期，排行榜按本期次数排，每行再画同桶的小柱；前后箭头翻期，不做「日」。每行右上角是**「完成 N/M 次」**：M 是按重复规则在本期排到此刻的次数，删掉某一期不会让分母变小；当前周期超过 7 天的不进这份排行，把待做的一期删掉又没有后续的系列也不再列入。点阵固定 53 列、最后一列是本周；统计页不显示右侧详情栏，悬浮柱子、点阵格子或每行分数会立刻显示次数。没有连续打卡，未来几天留白。

## 1.12.8 — 2026-11-06

- Recurring tasks can now be skipped from the right-click menu: **Skip to the next date** (the target date is shown in the item) moves this occurrence to the next one without marking it done or creating a new task — if it is several periods overdue, one click jumps to the first occurrence today or later, and it lands after the existing tasks of that day. The item works in every view and only appears on unfinished fixed-schedule tasks. The "every N days" field also opens empty now and accepts digits only (full-width digits are converted, pasted and IME input is cleaned up), so changing an interval no longer means deleting the prefilled number first.
- 周期任务可以在右键菜单里**跳到下一个日期**了：把这一期挪到规则里的下一次（菜单上直接写着目标日期），不标完成、也不另生成任务；逾期好几期时一次点就追到今天或之后的第一期，落在目标那天已有任务的后面。每个视图都能用，只在未完成的固定周期任务上出现。「每 N 天」的输入框也改成打开时是空的、只收数字（全角数字自动转半角，粘贴和输入法带进来的字符会被洗干净），改天数时不用先删掉旧值，也没有数字输入框的上下箭头了。

## 1.12.7 — 2026-10-18

- The README is now a landing page: a screenshot banner, a ten-second recording of the real app (scrolling the continuous calendar, dragging a task to another day, opening its Markdown notes), a three-line pitch, a comparison with cloud to-do apps, a one-click download and a star ask. Every screenshot is retaken from 1.12.7 — the old ones still showed the removed 14-day view.
- README 重做成一张落地页：顶图、10 秒真机录屏（滚动连续日历、把任务拖到另一天、打开 Markdown 备注）、三句话卖点、和云端待办的对比表、一键下载和 star 引导。截图全部按 1.12.7 重截 —— 旧图里还挂着已经删掉的 14d 视图。

## 1.12.6 — 2026-10-18

- Repeat can now be said in the title: type `每天看书` or `每周末都需要跑步` in the add bar and the repeat rule (plus the first date) is filled in for you — daily, every N days, weekly on a day, weekdays, weekends, monthly on a date / the nth weekday / the last day, yearly, in Chinese or English. The title is left exactly as typed, and a repeat you picked by hand is never overwritten. The repeat menu also gained **Weekends (Sat–Sun)**.
- 重复可以直接写在标题里了：在添加栏敲「每天看书」「每周末跑步」，重复下拉会自动选上、第一次的日期也排好 —— 每天 / 每 N 天 / 每周某天 / 工作日 / 周末 / 每月某日 / 每月第几个周几 / 每月最后一天 / 每年，中英文都认。标题原样保留，手动选过的重复不会被覆盖；重复选项里同时补上了「周末（周六和周日）」。

## 1.12.5 — 2026-10-18

- In the continuous calendar, **today**'s date is now a filled accent-coloured pill: a solid block instead of the accent-coloured text that weekends use, so the two no longer look alike — including when today itself falls on a weekend.
- 连续日历里**今天**那天的日期改成实心强调色胶囊：今天是一个实心块、周末是彩色字，两者不再长得一样 —— 今天正好落在周末时也分得清。

## 1.12.4 — 2026-10-17

- Marking a task **Doing** now also moves it to the top of its day: below any important tasks, or — if the task was already important — to the very front, ahead of them. The position is written into the data the same way marking Important already worked, so you can still drag it back down afterwards.
- 标记 **Doing** 的任务现在也会排到它所在那一天的最前面：在重要任务后面；本来就标了重要的那条则顶到重要任务的最前面 —— 一条已经在做的重要任务就是当下最该露头的那条。位置照样写进数据，标完想拖回去还是拖得动。

## 1.12.3 — 2026-10-17

- The calendar now knows when the day has turned: after midnight, or when the window comes back into focus after a sleep, every view re-renders on the new day instead of still showing yesterday's "today", and the continuous calendar keeps the days it has already laid out and its scroll position — only the today marker moves. Its grid is now anchored to 2026-01-01, so a date always lands in the same column no matter when you open it. The 14d view is gone (the continuous calendar covers it); an `ui.json` that still says `calendar14` opens the continuous calendar instead.
- 跨天之后界面会自己翻篇：过了午夜，或者合盖睡醒、窗口重新拿到焦点时，每个页面上的「今天」都会更新，不用再切一下 tab；连续日历不重铺已经排好的日子、也不动滚动位置，只把那道「今天」的高亮挪到新的一天。连续日历的排版固定从 2026-01-01 起算，同一天不管什么时候打开都落在同一列。撤掉「日历视图（14d）」这一栏（连续日历已经覆盖它），`ui.json` 里还存着 `calendar14` 的会落到连续日历。

## 1.12.2 — 2026-10-07

- The command line has a manual now: [`docs/cli.md`](./docs/cli.md) / [`docs/cli.zh.md`](./docs/cli.zh.md) covers every vault and task command, what `--at` accepts, `--repeat`'s two modes, running alongside the desktop app, and exit codes. Writing it down turned up two fixes: `--at fri` lands on the nearest Friday instead of skipping a week, and an unknown command exits 1 instead of 0.
- 补了命令行手册（[`docs/cli.zh.md`](./docs/cli.zh.md)）：库和任务的每条命令、`--at` 认得哪些写法、`--repeat` 的两种模式、和桌面版同时用时的锁、退出码。写文档时顺手修了两处：`--at 周五` 现在落在最近的那个周五（原先会滑到下一周），未知命令的退出码从 0 改成 1。

## 1.12.1 — 2026-10-06

- Long task titles now show in full in the detail pane. The title was a single-line field, so anything past the right edge was simply cut off; it wraps onto as many lines as it needs and the pane grows with it. Enter still saves and closes the title, as before.
- 详情栏的标题改成折行显示：以前是个单行输入框，长标题超出右边界的部分直接被截掉，现在按需要排成几行、整条都看得见，详情栏跟着长高。回车保存并收起的老规矩没变。

## 1.12.0 — 2026-10-05

- The README now leads with the **Continuous calendar** — what it is, how to read it, what dragging and projection do — and then says out loud what the app is *for*: today's cell holds today's load, nothing unfinished is rescheduled for you, and no figure tells you how much you "owe". No notifications, no badges, no streaks, nothing chasing you. Two new screenshots, freshly taken from the real app.
- Fix: repeat badges inside calendar cells no longer print over the neighbouring day. `.tag.rep` is `flex:none` + `nowrap` — right for a wide list row, wrong for a 163px cell, where a long rule name (`Monthly on the 2nd Tuesday` measures 165px) stuck out sideways onto the next cell's times; Chinese hits the same at 7 columns. Inside cells the badge is now clamped to the cell and truncates with an ellipsis, with the full rule on hover and in the detail pane.
- README 改成以「**连续日历**」为主线：这一屏是什么、怎么看、拖一下和推演各是干什么的，然后把这套东西背后的想法讲明白 —— 今天这一格就是今天的量，没做完的事不会顺延到明天，也没有任何数字告诉你"欠了多少"；没有通知、没有红点、没有连续打卡，你不开它，它不来找你。两张截图都是从真机上重新截的。
- 修：日历格子里的重复标签不再压在隔壁那一天上。`.tag.rep` 是 `flex:none` + `nowrap`（在列表行里这么写没错），可放进 163px 的格子就出事了：英文长规则名（`Monthly on the 2nd Tuesday` 量出来 165px）横着捅出去，盖住隔壁格的时间；中文 7 列时"每月第二个周二"同样会。格子里改成宽度封顶 + 省略号，全文在悬浮提示和详情栏里。

## 1.11.11 — 2026-10-05

- **Today** in the calendar views is now marked by an accent-coloured line under the day header that curves up at both ends, with the date and the weekday turning accent-coloured to match. The solid 2px outline and the tinted header block are gone — one line does the job, and it is the separator that was already there.
- The small count next to the weekday in the continuous calendar shows **only while projection is on**: turn projection off and the header is just the date and the weekday.
- That weekday is written out in full — `周一`, not a single `一`.
- 日历三屏的**今天**改成表头底下一道强调色的线：两头顺着圆角往上翘一小段，日期和周几跟着变强调色。原来那圈 2px 实心描边和表头底色都撤了 —— 一道线就够，而且它本来就是表头底下那条分隔线。
- 连续日历表头那个小条数**只在「推演」开着时报**：关掉推演，表头就只剩日期 + 周几。
- 表头的周几写全（`周一`），不再是一个字。

## 1.11.10 — 2026-10-05

- The **Calendar** view is now the **Continuous calendar**: days run one after another with no month blocks at all. Scroll up or down endlessly and it loads more as you reach an edge; each row holds three to seven cells (five by default, picked from the toolbar) and every cell carries its own full date plus the weekday, so a glance tells you which day and which month you are looking at — the toolbar names the month as you scroll. Cells now look exactly like the 7d / 14d ones: same type sizes, same two-line header, no grey background, and the same task rows.
- **Calendar (custom)** is gone. Everything it was for is covered here: keeping cells from being cramped on a small screen is now the columns-per-row setting, and the span you used to pick as a range is simply a scroll away. An `ui.json` that still says `calendarCustom`, or `calendarMonth` (this view's previous name), opens this one instead.
- 「日历视图」改成「**连续日历**」：**不分月**，日子一天接一天铺下去 —— 上下无限滚动，滚到边就自动往下接。每行放 3~7 个格子（默认 5，顶栏可选），每格自带完整日期和周几，扫一眼就知道这是哪天、哪个月；顶栏那行字跟着滚动报当前月份。格子的字号、两行式表头（日期一行、周几和条数一行）和背景都改成了和「日历视图（7d / 14d）」一模一样，任务行也是同一套。
- 撤掉「日历视图（自定义）」：它要的东西这一屏全有了 —— 「格子别太挤」是每行几列（3~7，默认 5），「看某一段日子」滚过去就是。以前存过自定义日历（`ui.json` 里的 `calendarCustom`）、或者这一屏的上一个名字（`calendarMonth`），下次打开都落到这里。

## 1.11.9 — 2026-10-05

- New **Calendar** view: a real month calendar — one block per month, one week per row (Monday first), scrolling endlessly in both directions. It opens with three months either side of today and loads more as you reach an edge, lands on today's row, and the toolbar names the month you are looking at and offers **Back to today**. The "today" highlight is now just the day header strip rather than the whole cell, the same in all four calendar views.
- That calendar also **projects future repeats**: a fixed-schedule task such as "read 20 minutes a day" is drawn on the days it will land on as greyed-out rows — display only, they cannot be ticked off, dragged or deleted, and they stay out of the sidebar count. "N days after completion" repeats are left alone (their dates depend on when you tick one off, so they cannot be known) and an `UNTIL` in the rule still ends the series. There is a toggle in the toolbar, on by default, and projection reaches one year ahead at most.
- 新增「日历视图」：真正的月历 —— 一月一块、一周一行（周一开头），上下无限滚动（先铺今天所在月 ±3 个月，滚到边再接），进来就停在今天那一行；顶栏报当前月份，另有一枚「回到今天」。今天的高亮收成只点亮表头那一条，不再整格染色，四屏日历一致。
- 月历还会**推演**周期任务未来会排到哪几天：「每天读书 20 分钟」这类固定周期任务往后画成置灰的行 —— 只展示，勾不了、拖不动、也删不掉，侧栏条数里也不算它们。「完成后 N 天再来」那种日期取决于你什么时候勾，算不出来，不推；规则里写了 `UNTIL` 的到那天就停。顶栏有开关（默认开），最远推到今天 + 1 年。

## 1.11.8 — 2026-10-01

- The custom calendar now names the span you picked instead of keeping its own name: the heading reads `25 Sep – 7 Oct · 13 days`, counting the days for you, and the line under it drops to just the columns since the dates are already up there. Go back to picking a new range and the heading returns to Calendar (custom) — the old range is still the one in effect until you pick another.
- 「日历视图（自定义）」选好范围之后，大标题直接报这段日子本身（`9月25日 – 10月7日 共 13 天`），不再挂着「日历视图（自定义）」这个固定名字 —— 一共几天替你数好了，省得对着格子数；日期上了标题，下面那行小字就只剩「5 列」。点「重选范围」时标题退回固定名字：那时旧范围仍然作数，新的还没选出来。

## 1.11.7 — 2026-10-01

- Clicking an important task no longer turns its row grey — a selected row keeps the same slightly deeper red it shows on hover. Marking a task important now also puts it first on its day, exactly as if you had dragged it there: move it afterwards and it stays where you put it. In the places you cannot reorder by hand — Overdue, Unscheduled, and the calendar's Overdue cell — important tasks float to the top, and the next instance of an important repeating task starts at the top of its day too.
- 重要任务点中之后不再变灰：选中那一行是更深一档的红，和悬浮时一样。标记为重要现在还会把它排到那一天最前面（等于替你拖了一次），之后你想拖到哪儿就是哪儿 —— 手排的位置说了算。手排管不着的那几处（已逾期、未安排、日历的已逾期格）重要的一律置顶，重要的周期任务派生出的下一期也从那天第一条开始。

## 1.11.6 — 2026-09-30

- The "show completed" toggle now belongs to all three calendar views, the custom date range included. Completed tasks stay on **the day they were planned for** instead of moving to the day you ticked them off, so finishing something early no longer shifts it to another cell or makes it vanish from a range that doesn't cover today; within a cell they still sink below the open ones, most recently finished first. When the completion day differs from the day the row sits on, the row now carries that date as well — `✓ 28 Sep 15:00` — so an entry finished early or ticked off later is not mistaken for one finished on its planned day.
- 日历视图的「显示已完成」开关现在三个视图都有，自定义的日期范围那一屏也算在内。已完成的任务一律留在**原来安排的那天**，不再挪到勾掉它的那天 —— 提前做完既不会换格子，也不会从你选的、不含今天的范围里消失；一格之内它们照旧沉在未完成的下面，最近完成的排最前。完成日和这一行所在的那天不是同一天时，行上还会把完成日期带上（如 `✓ 9月28日 15:00`），提前做完或事后补勾都不会被当成当天了结的。

## 1.11.5 — 2026-09-30

- Instance IDs now chain off **the previous instance** instead of off a date, and the next occurrence is counted from **that occurrence's own date** rather than from the moment you tick it off. Dragging an occurrence back onto an earlier day and completing it used to derive a date whose ID was already taken: the app quietly wrote nothing and the series ended right there. Dragging the next one onto today used to spend a future day and push the schedule out a little further each time. Ticking one off on its planned day no longer shoves the schedule out by a whole period, two devices completing the same occurrence no longer derive two different dates, and opening a vault repairs series the old scheme already broke. A day you deleted or emptied from the trash is never resurrected.
- 周期实例的 ID 改成链在**上一期**上（不再是"系列 + 那一天的日期"），下一期也只从**这一期自己的日期**往后算，不再从"你点完成的那一刻"算。以前把派生出来的某一期拖回早先的日子再完成，算出来的日期会撞上已经用过的 ID —— 勾了完成什么都不写，系列从此断掉；把"下一期"拖到今天再勾，又会把未来那一天提前用掉，日期一次比一次往后漂。现在在计划上那一天点完成不会再被推后一个周期，两台机器完成同一次也不会各算出一个日期，打开库还会自愈已经被老写法断掉的系列；你删掉或清空过的那一期一律不复活。

## 1.11.4 — 2026-09-27

- Automatic date detection is now held to a window of this year through ten years out (2026–2036). Anything outside it is left unscheduled, because out-of-range dates are almost always an order number, an amount, or a mistyped year: `991231`, `000630` and `20990630` no longer become dates, and neither does `11 years from now`. A number string split by `-`, `/` or `.` can no longer have a date picked out of its middle, and there is a new reference page listing every supported wording in both languages: [`docs/dates.zh.md`](./docs/dates.zh.md).
- 自动认日期收进了「今年到今年 + 10 年」这个窗口（2026 年就是 2026–2036），超出的不再认 —— 那些几乎都是编号、金额或写错的年份：`991231`、`000630`、`20990630` 不再变成日期，`11年后` 也不认；被 `-` `/` `.` 切开的数字串也不会再从中间抠出一个日期。另加了一份中英文日期时间写法清单：[`docs/dates.zh.md`](./docs/dates.zh.md)。

## 1.11.3 — 2026-09-27

- Compact and dot-separated dates are picked up as well: `20260630`, `260630`, `0630` (this year, or next if that day has already passed) and `2026.06.30` all schedule the task, and a compact time can ride along — `20260630T1930` or `260630 1930`. A four-digit year accepts `-`, `/` and `.` as separators. Note that a bare four-digit number is read as month-day, so `1130` means 30 November rather than 11:30.
- 紧凑写法和点分隔的日期也认了：`20260630`、`260630`、`0630`（今年这天已经过了就算明年）、`2026.06.30` 都能定到日子，后面还能跟上紧凑时刻 —— `20260630T1930`、`260630 1930`；四位数年份后面的分隔符 `-`、`/`、`.` 都行。注意 4 位纯数字按「月日」读，`1130` 是 11 月 30 日而不是 11:30。

## 1.11.2 — 2026-09-27

- Dates and times typed into a task title are picked up and filled in for you — “明天下午3点” and “next Monday at 3pm” alike — so the task lands where you meant without touching either picker. The title itself stays exactly as typed, any box you set by hand is never overwritten, and a new time field beside the date field makes a task timed to the minute; leave it blank and the task stays all-day.
- 标题里写的日期和时间会被认出来、自动填进旁边的日期/时间框 ——「明天下午3点」「下周五」「tomorrow at 9:30am」都认，不用再手动点两个选择器；标题原文一个字不动，你手动改过的框也不会被覆盖。日期框旁边多了一个时间框，填了就是定了点，留空仍是全天。

## 1.11.1 — 2026-09-27

- In the calendar views, the row you are renaming no longer drags: while its title is an input, pressing and moving inside it just selects text, so a half-typed title and the task both stay where they are. Leave the edit (Enter, Esc or a click elsewhere) and the row drags again; dragging rows in the list is unchanged.
- 日历视图里正在就地改标题的那一行不给拖了：标题变成输入框时，按住划一下只是选字，打了一半的标题和这条任务都留在原地；退出编辑（回车 / esc / 点别处）之后又能拖。列表里的拖动照旧。

## 1.11.0 — 2026-09-26

- A third calendar view, Calendar (custom), where you drag across the days to pick the span you want — up to 36 days, laid out three to six to a row — and it stays picked: the range is stored as real dates in `ui.json`, so the next time you open the app, or come back from another list, it is still that calendar, with the earliest day of the range on the first row. The sidebar entry shows the span underneath it, and the toolbar can pick a new range, clear it, or change the columns per row. The three calendar views now share one set of preferences: window size and whether the detail pane is collapsed are the same in 7d, 14d and custom. The range picker opens on the current month, and its Back to today button is gone.
- 新增第三个日历视图「日历视图（自定义）」：在日期上划过去选出想看的那几天（最多 36 天，一行放 3~6 列），选中之后就一直作数 —— 范围按绝对日期存进 `ui.json`，下次打开、或者从别的列表切回来，看到的还是这段日历，而且范围里最早那天就在第一行。侧栏那一项下面显示范围，顶栏可以重选范围、清空范围、改每行几列。三个日历视图现在还共用一份配置：窗口大小、详情栏收没收起，7d / 14d / 自定义都是同一个样子。重选范围时从当前月份看起，那一屏的「回到今天」按钮去掉了（进来本来就停在那儿）。

## 1.10.0 — 2026-09-26

- Kapibala runs on Windows now. Closing the window hides it to the system tray instead of quitting — right-click the tray icon and pick Quit to really exit — and the window buttons are drawn by Windows itself, so the app keeps the same borderless look as on the Mac. Local data lives in `%APPDATA%\Kapibala`, and every release from now on ships a Windows installer (`Kapibala-<version>-x64-setup.exe`) next to the macOS dmg. The sync wording is no longer Mac-and-iCloud specific: put the vault folder in OneDrive, Dropbox, Nutstore or iCloud Drive and your tasks follow you across machines; `Ctrl+Enter` closes the note editor on Windows.
- 支持 Windows 了。关掉窗口会收进系统托盘而不是退出（右键托盘图标选「退出」才真的退出），窗口按钮交给系统画在右上角，界面和 Mac 上一样没有标题栏；本机数据放在 `%APPDATA%\Kapibala`，以后每个版本都会同时出一个 Windows 安装包（`Kapibala-<版本>-x64-setup.exe`）和 macOS 的 dmg。同步相关的文案也不再写死 Mac 和 iCloud —— 库放进 OneDrive、Dropbox、坚果云或 iCloud Drive 都行，多台设备共用一个文件夹即可；Windows 上收起备注编辑框是 `Ctrl+Enter`。

## 1.9.1 — 2026-09-26

- Both side panes can be collapsed to give the task list or the calendar the whole window: the `«` button at the right of the sidebar header hides the sidebar (a `☰` button at the front of the main header brings it back), and the `»` button at the right of that header hides the detail pane. Both states are remembered in `ui.json`, and while the detail pane is hidden clicking a task only selects it instead of pulling the pane back.
- 左右两侧栏都能收起了，专心看任务列表或日历时可以把窗口全让出来：侧边栏品牌行右端的 `«` 收起侧边栏（收起后主区标题行最前面出现 `☰`，点它展开），标题行右端的 `»` 收起详情栏。两个状态都记进 `ui.json`，详情栏收着时点任务只换选中，不会把详情栏拽回来。

## 1.9.0 — 2026-09-25

- The app reopens on the list you left it on — Today, Next 7 days, Next 30 days, Calendar 7d, Calendar 14d or All, remembered in `ui.json`, with the window size for that view; Completed and Trash are never remembered, and switching vaults keeps you on the same list. A task can be marked important from the right-click menu, which gives its row a red bar and a faint red tint in both the list and the calendar, and the next occurrence of a recurring task inherits the mark. The right-click menu drops Notes and Complete (notes live in the detail pane, completing is the circle at the start of the row) and the Doing item now reads Mark Doing / Unmark Doing.
- 打开会回到上次停的那个列表（今天 / 最近 7 天 / 最近 30 天 / 日历 7d / 日历 14d / 全部，连同那一屏的窗口大小记进 `ui.json`；已完成和垃圾桶不记，切库也沿用同一屏）；任务可以标记为「重要」，列表和日历里那一行给左侧一道红竖条加极淡红底，周期任务勾完成时派生的下一个实例继承这个标记；右键菜单去掉「备注」和「完成」（备注在详情栏写、完成点行首的圆圈），「Doing」改叫「标记 Doing / 取消 Doing」。

## 1.8.1 — 2026-09-25

- Tasks can be reordered by dragging: in a calendar cell or in a date group in the list, drop the row where you want it and a 2px line shows exactly which task it will land in front of; dragging it onto another day reschedules it and puts it at that spot, the list scrolls by itself when you drag near its edge, and a newly added task goes to the end of its day instead of into the middle of a hand-sorted list.
- 任务可以拖动排序了：日历格子和列表的日期分组里都能拖，落点画一根 2px 的横线，指到哪条任务前面就插到哪；拖到别的天就是改期并顺手排到那个位置，拖到列表上下边缘会自动滚；新加的任务落在当天末尾，不再插进手排过的顺序中间。

## 1.8.0 — 2026-09-25

- Added a "completed" switch to the calendar views (7d and 14d, remembered in `ui.json`): turn it on and each cell also lists the tasks finished that day, placed by the day you completed them and with the most recently finished on top; the dark-mode switch moved to the bottom-left corner next to the version number.
- 日历视图新增「显示已完成」开关（7d / 14d 共用，状态记进 `ui.json`）：打开后每格也会列出那天完成的任务，按完成日归格、最后完成的排最前；夜间模式的开关挪到左下角版本号旁边。

## 1.7.2 — 2026-09-25

- Added an "in progress" mark: right-click a task to set it, and its row lights up in the list with a `Doing` badge until you complete or trash the task; calendar rows now keep the title on one line with an ellipsis (the full title is in the tooltip), cells in a row share the same height, and an in-progress task shows its `Doing` badge in the top-right corner of its cell.
- 新增「进行中」标记：右键任务即可标记，列表里那一行会高亮并带上 `Doing` 徽标，勾完成或删进垃圾桶时自动取消；日历里的标题改成一行加省略号（全文在悬浮提示里），同一行的格子高度对齐，进行中的任务在格子右上角显示 `Doing` 徽标。

## 1.7.1 — 2026-09-25

- Added two tiled calendar views (7d and 14d) that lay the days out as cells with overdue in its own cell, and you can drag a task from one day to another to reschedule it; the bottom-left corner now shows the version number (clicking it opens the log), and window size is remembered separately for each calendar view.
- 新增两个平铺的日历视图（7d / 14d），逾期单独占一格，可以把任务从一天拖到另一天改期；左下角显示版本号（点它就是查看日志），窗口大小按视图分别记住。

## 1.7.0 — 2026-09-15

- Finishing a recurring task now moves the detail pane on to the next occurrence once the finished one has faded out of the list, and the divider between the list and the detail pane can be dragged to widen it — the width is remembered in `ui.json`.
- 完成周期任务后，列表里那条淡出、详情栏自动跟到下一个周期；列表和详情栏之间的分隔线可以拖动加宽，宽度记进 `ui.json`。

## 1.6.1 — 2026-09-13

- Fixed the note preview in the list crawling upwards line by line while scrolling (browser scroll anchoring miscalculated on a full re-render; the list now anchors the topmost visible task itself and `.list` sets `overflow-anchor: none`).
- 修好点列表里的备注预览会一行行往上跑（整块重建时浏览器 scroll anchoring 算歪锚点，改成自己锚住视口最上面那条任务并关掉 `.list` 的 `overflow-anchor`）。

## 1.6.0 — 2026-09-13

- Added a dark mode that follows your Mac until you touch the theme switch, then sticks to your choice in `ui.json`; the toggle sits at the top right of the list, and the theme is decided before the window is created so the first frame never flashes.
- 支持夜间模式，没碰过开关就跟系统、切过就固定并存进 `ui.json`；主题开关放在列表页右上角，建窗口前先定好主题免得第一帧闪。

## 1.5.3 — 2026-09-13

- Notes in the detail pane now support `- [x]` checklists with centred checkboxes, and changing the repeat days in the detail pane no longer leaks into the default repeat of newly created tasks.
- 详情页备注支持 `- [x]` 任务清单（勾选框居中）；修好详情页改重复天数会串成新建任务的默认重复。

## 1.5.2 — 2026-09-13

- Blank lines in detail-pane notes are preserved — press Enter five times and you keep five lines — and an empty list item also counts as a blank line.
- 详情页备注的空行不再被压掉，按几个回车就留几行；空列表项也按空行算。

## 1.5.1 — 2026-09-13

- The Completed view groups by the day you finished a task with the time of day on the left of each row, and titles in the list are no longer struck through.
- 已完成列表按完成日期分组、行首显示完成时间，列表里的标题不再划删除线。

## 1.5.0 — 2026-09-11

- The calendar and repeat dropdown in the detail pane open on the first click, and the detail pane follows along after a task is created.
- 详情栏的日历和周期下拉第一下点不开；新建任务后详情栏跟着切过去。

## 1.4.3 — 2026-09-08

- Clicking into the notes now closes any in-progress title edit first, so the first click types.
- 点备注要先关掉正在编辑的标题，否则第一下打不了字。

## 1.4.2 — 2026-09-06

- Fixed the Dock icon looking a size too big because the artwork filled the whole canvas.
- 修好 Dock 图标铺满画布显得比系统应用大一圈。

## 1.4.1 — 2026-09-04

- The app opens on "Next 7 days", and clicking a second time no longer drops you out of title editing.
- 打开默认停在"最近 7 天"；点第二下不再退出改标题。

## 1.4.0 — 2026-09-02

- Reading another device's changes now shows a cover that lifts by itself once the read finishes.
- 读别的设备的改动时盖一层挡板，读完自动收。

## 1.3.2 — 2026-08-30

- Added a "last day of every month" repeat preset, and shortened the fade-out after completing a task from 1 second to 450 ms.
- 重复预设加一条"每月最后一天"；勾完的淡出从 1 秒缩到 450ms。

## 1.3.1 — 2026-08-30

- Click anywhere in the notes and the caret lands right there, and clicking a link no longer navigates the app away.
- 点备注哪里，光标就停在哪里；修好点链接会把应用导航走。

## 1.3.0 — 2026-08-29

- Custom repeat intervals in days, auto-save, overdue tasks showing their original date, and a fade-out on completion.
- 自定义重复天数、自动保存、逾期显示原日期、勾完淡出。

## 1.2.1 — 2026-08-28

- One click on the circle in the list completes the task.
- 列表里点一下圆圈就能完成任务。

## 1.2.0 — 2026-08-27

- Closing the window only tucks the app away instead of quitting, the trash empties in one click, a Next 30 days view, and the repeat label moved to the end of the row.
- 关窗口只收起来，不退出应用；垃圾桶一键清空、最近 30 天视图、重复标签挪到行末。

## 1.1.0 — 2026-08-26

- The interface speaks English and Chinese.
- 界面支持中英文。

## 1.0.0 — 2026-08-26

- First release: full RRULE repeats, search across titles and notes, and an English version of the docs.
- 第一个正式版：完整的 RRULE、搜索、文档英文版。
