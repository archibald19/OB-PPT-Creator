# OB-PPT-Creator

![版本 v1.0.0 · ChatGPT · SVG 与 PNG](docs/images/badges.svg)

**面向妇幼卫生领域的 PPT 制作工具**，适用于妇产科学、儿科学、妇幼保健、临床流行病学和公共卫生领域的科研汇报、项目答辩、临床工作总结与会议授课。

可根据听众和汇报时长梳理提纲、精简文字，沿用已有 PowerPoint 母版。支持用可编辑图表展示趋势和组间差异，用矢量插图讲解临床流程和研究设计。

[下载 v1.0.0 安装包](https://github.com/archibald19/OB-PPT-Creator/releases/download/OB-PPT-Creator-v1.0.0/OB-PPT-Creator-v1.0.0.zip) · [安装与调用](#安装与调用) · [协作指南](ob-ppt-creator/references/guide.md) · [发行说明](https://github.com/archibald19/OB-PPT-Creator/releases/tag/OB-PPT-Creator-v1.0.0)

## 五套配色

**B、C 两套方案采用北京大学标准色「北大红」**。PPT 与矢量图统一采用[北京大学标识管理办公室](https://vim.pku.edu.cn/cjwt/index.htm)公布的 RGB 数值（139，0，18），换算为 `#8B0012`。学术蓝、高级灰等搭配色由本项目选定。

![五套配色的色卡及同一图表的效果对比。A 深蓝＋砖红，B 北大红＋学术蓝，C 北大红＋高级灰，D 医学蓝＋青绿，E 靛蓝＋科技蓝。](docs/images/palettes.svg)

可直接指定方案编号或自定义色值。选色时，可以用同一页内容对比两到三套方案，选定后再应用到整套报告。

## 妇幼卫生与科研图标

以下 32 个图标均取自内置图库，按八类用途排列。图中采用 **B 方案「北大红＋学术蓝」**，可在离线图库中切换配色，单独下载或批量导出。

![妇幼卫生、产前保健、临床诊疗、医学人工智能、临床研究、科研分析、项目管理与学术交流八组图标，每组四个。](docs/images/icons.svg)

## 六种图形版式

以下均为独立制作的教学与科研示意图。点击任一幅图可放大查看。

<table>
<tr>
<td width="50%" align="center"><strong>研究流程 · 多中心临床研究</strong><br><a href="docs/images/flow.svg"><img src="docs/images/flow.svg" width="100%" alt="从研究设计、各中心入组、数据汇总到统计分析"></a></td>
<td width="50%" align="center"><strong>方案对照 · 门诊与线上随访</strong><br><a href="docs/images/compare.svg"><img src="docs/images/compare.svg" width="100%" alt="比较两种随访的交流、资料收集和反馈方式"></a></td>
</tr>
<tr>
<td width="50%" align="center"><strong>阶段计划 · 科研项目进度</strong><br><a href="docs/images/plan.svg"><img src="docs/images/plan.svg" width="100%" alt="筹备期、试行期、实施期和总结期的任务与交付物"></a></td>
<td width="50%" align="center"><strong>成果总结 · 科研产出分类</strong><br><a href="docs/images/results.svg"><img src="docs/images/results.svg" width="100%" alt="分类展示研究资料、教学资源和研究报告"></a></td>
</tr>
<tr>
<td width="50%" align="center"><strong>教学拆解 · 儿童生长曲线读图</strong><br><a href="docs/images/teaching.svg"><img src="docs/images/teaching.svg" width="100%" alt="通过问题、读图示范和练习讲解儿童身长变化"></a></td>
<td width="50%" align="center"><strong>决策分支 · 健康服务回访</strong><br><a href="docs/images/decision.svg"><img src="docs/images/decision.svg" width="100%" alt="根据家庭意愿安排后续回访或结束回访"></a></td>
</tr>
</table>

## 学术汇报排版

默认采用 16∶9 白底画布。提供母版时，按母版的实际尺寸和内容区域排版。

| 项目 | 排版规则 |
| --- | --- |
| 章节导航 | 右上角显示目录，主题色、加粗和短下划线标出当前章节 |
| 正文 | 中文用微软雅黑，引用原文可用楷体，英文和数字用 Times New Roman。常规文字用纯黑，重点信息用主题色 |
| 图表 | 优先采用可编辑图表和表格，标明单位、时间范围和统计口径，跨页保持分组颜色一致 |
| 参考文献 | 仅列论文、指南、政策、官方统计等外部来源。页脚左侧单行排版，中文宋体，英文和数字 Times New Roman，黑色 12 pt。完整出处可放讲者备注 |
| 页码 | 右下角，微软雅黑，黑色加粗，12 pt，与参考文献基线对齐 |

正文插图有两种规格，**宽度相同，按标题下方是否保留说明行选择高度**。

| 规格 | 宽 × 高 | 高清 PNG | 适用场景 |
| --- | --- | --- | --- |
| 宽版 | 30.8 × 14 cm | 6160 × 2800 px | 标题下方直接放图 |
| 窄版 | 30.8 × 11.2 cm | 6160 × 2240 px | 标题下方保留一行说明 |

## 安装与调用

1. 下载 [OB-PPT-Creator-v1.0.0.zip](https://github.com/archibald19/OB-PPT-Creator/releases/download/OB-PPT-Creator-v1.0.0/OB-PPT-Creator-v1.0.0.zip)。
2. 在支持上传技能的 ChatGPT 账号中打开技能管理页，选择从电脑上传，直接选中 ZIP 文件。
3. 在对话中输入 `@`，选择 **OB-PPT-Creator**，说明听众、时长、用途和配色。已有模板或材料时可一并提供。

若使用命令行，技能标识为 `ob-ppt-creator`，可通过 `$ob-ppt-creator` 调用。

**学术会议汇报**

> @OB-PPT-Creator 请为妇幼保健专业人员准备一份 15 分钟的学术报告，采用 B 方案。先整理提纲，再用一页正文展示排版效果。

**科研项目答辩**

> @OB-PPT-Creator 请依据项目申请书制作答辩 PPT，重点讲清科学问题、创新点、研究基础和技术路线。请区分已完成的工作与计划开展的研究。

**医学矢量插图**

> @OB-PPT-Creator 请用宽版绘制多中心临床研究流程图，突出各中心的入组和数据核查环节，同时导出 SVG 和高清 PNG。

**离线图库**　解压安装包，在浏览器中打开 `ob-ppt-creator/assets/gallery.html`，即可选择配色、编辑示例文字和导出图形。

## 版本信息

**v1.0.0** 为首个正式版本，提供五套配色、32 个矢量图标、六种图形版式及学术汇报排版规范。

<details>
<summary>构建与维护</summary>

在项目根目录运行 `python3 tools/package.py`，安装包和 SHA-256 校验文件会生成在 `dist` 目录。构建需要 Python 3.9 及以上版本和 Node.js 18 及以上版本。通过命令行将 SVG 转为 PNG 时还需要 Inkscape。

更新时先核对 ChatGPT 中已保存的文件，再按[维护说明](AGENTS.md)更新本仓库。提交新版本号后，GitHub Actions 会执行检查、打包并发布。首页展示图片位于 `docs/images/`，不进入安装包。

</details>
