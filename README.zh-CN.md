> **Presentation revision v0.1.13**: concise homepage, independent task/demo/results/evidence pages. Existing cohorts and outcomes are unchanged; the record index includes development/reference controls. Independent API comparisons and full ScienceCUA remain pending.

<div align="center">
  <img src="dist/mark.svg" width="48" alt="SkydivetoLab 标志">
  <h1>SkydivetoLab</h1>
  <p><strong>让 Skydive 空降到实验室。</strong></p>
  <p>科学场景机器人任务、仪器操作与屏幕代理实测平台。</p>
  <p><a href="README.md">English</a> · <strong>简体中文</strong></p>
  <p><a href="https://haochengwang23.github.io/SkydivetoLab/">项目网站</a> · <a href="https://haochengwang23.github.io/SkydivetoLab/demos.html">演示</a> · <a href="docs/AGENT_QUICKSTART.md">运行代理</a> · <a href="docs/SETUP.md">安装说明</a></p>
  <p><sub>v0.1.12 · 开放科学任务平台</sub></p>
</div>

[![Skydive 双臂移液：夹持试管、吸液与撤离](dist/media/dual-arm-pipetting-preview.jpg)](dist/media/dual-arm-pipetting-preview.mp4)

SkydivetoLab 让屏幕代理使用人也能操作的界面完成科学任务：选择场景，观察相机或仪器画面，执行操作，再导出结果。

目前提供 **6 项机器人任务、7 项科学仪器流程和 3 项浏览器实验**，包含统一任务目录、中英文界面、演示录像和评测结果页。

目前现有 **17 个有效任务入口、12 个已尝试的有效任务、55 轮保留的 Skydive 尝试**。网站采用单页导航，仪器按家族分组。机器人短预览按原始指令记录以 60 帧重新渲染、省略代理等待，均控制在 10–20 秒，并保留原始实测录屏。

新增 **烧杯搬运**实测：抓取、搬运、放置、撤离后提交，4 项任务检查全部通过。[运行记录](evidence/skydive-beaker-transport-seed17.json) · [原始录屏](dist/media/skydive-beaker-transport-seed17-1x.mp4)。

## 12 月 18–19 日评测更新

平台现有 **17 个有效任务入口**，保留 **55 次 Skydive 尝试**：首版 6 次精选演示、39 次前瞻性仪器尝试、10 次原生 AutoBio 机器人尝试（5 次试管转移、5 次开盖）。其中 7 次使用了后来停用的任务定义，仅作审计，不参与模型比较。另有 1 次录屏启动错误单独记录。

| 任务 | 仅目标指令 | 静态流程说明 |
| --- | ---: | ---: |
| EDS 点分析 | 3/3 | 3/3 |
| SEM 准备 | 1/3 | 3/3 |
| XRD 准备 | 3/3 | 3/3 |
| 已停用的 EDS 混合分支任务 | 仅作审计 | 仅作审计 |

初次 XRD、SEM 完整采集各缺少一项检查。新增预设批次统一采用 180 秒预算、每项 3 次：EDS 点分析 3/3、修订后的 Area 合成图 3/3、SEM 采集 0/3（各缺一项）、XRD 采集 0/3（均未触发显式修改角度的 S4）。这些是前端检查器结果，不能直接等同于科学输出有效性。额外一轮 EDS 诊断保留了跨 3 次页面文档的 26 次点击，确认误触 Retake 会重置原判分和旧日志。旧记录的零次点击不能解释为没有操作；新日志已保留跨重载事件。[后续审计](docs/evaluation/EDS_AUDIT_20261219.md)发现旧 EDS 任务混用了 Point/Area 分支，上游还把 Composite 误判为硅元素选择。旧任务已停用；新 Area 任务保留原始检查输出，增加明确标注的合成图检查，并已通过空操作与正常操作的负向、正向验证。试管转移在预设种子 101–105 上为 4/5，未提交算失败。这些是小样本探索性结果，不是模型排行榜，也不是 ScienceCUA 的完整复现。

[全部结果与尝试清单](dist/research/results.json) · [评测协议与流程说明](docs/EVALUATION_20261218.md) · [试管转移操作台](https://haochengwang23.github.io/SkydivetoLab/transfer.html)

## 看 Skydive 操作机器人

我们已通过非官方 **Freefall v0.4.2** 客户端接入实际 OpenAI Skydive 服务，完成试剂瓶抓取。方向控制实测只使用 XYZ 移动、步长和夹爪按钮，Skydive 自己观察画面，在多次抓空后调整位置，最终自行提交通过；运行中没有人工纠正。

| 控制方式 | 结果 | 机器人指令 | 重置至提交 | 瓶子抬升高度 |
| --- | --- | ---: | ---: | ---: |
| 方向与夹爪按钮 | 通过 · 已记录 1 轮 | 68 | 121.97 秒 | 139.26 毫米 |
| 机器人技能按钮 | 通过 · 已记录 1 轮 | 4 | 45.28 秒 | 168.61 毫米 |

[完整方向控制录像 · 原速](dist/media/skydive-direct-pick-seed17-1x.mp4) · [预览 · 3 倍速](dist/media/skydive-direct-pick-seed17-3x.mp4) · [运行记录](evidence/skydive-direct-pick-seed17.json) · [任务提示词](dist/prompts/skydive-direct-bottle-pick.txt)

每种控制方式目前各一轮，随机种子为 17，用于展示已跑通的流程，尚不能代表稳定成功率或速度对比。两种方式均使用近距离抓取辅助和逆运动学，指令间仿真暂停；实际用时包含启动准备。具体条件见[客户端与实测说明](docs/AGENT_OPTIONS.md)。

原始 **AutoBio 双臂移液**任务也已完成一轮 Skydive 实测：8 个机器人技能动作，原始检查器通过，仿真用时 14.23 秒。[观看原速录像](dist/media/skydive-autobio-pipette-seed17-1x.mp4) · [查看记录](evidence/skydive-autobio-pipette-seed17.json)。该轮没有单独记录任务实际用时，结果页相应留空。

原始 **LabOSBench EDS 点分析**流程也已实测通过：所选任务的 4 项检查全部完成，6 次仪器界面点击，从开始到提交用时 7.72 秒。[观看录像](dist/media/skydive-eds-point-1x.mp4) · [查看记录](evidence/skydive-eds-point.json)。本轮保留原界面的可见教程提示，覆盖点分析，不包含完整元素面扫描流程。

原始 **AutoBio 热循环仪关盖**任务也已实测通过：7 个机器人技能动作加提交，原始检查器通过，仿真用时 21.2 秒。[观看录像](dist/media/skydive-autobio-thermal-seed17-1x.mp4) · [查看记录](evidence/skydive-autobio-thermal-seed17.json)。五个演示场景现已包含 Skydive 实测，新增烧杯搬运任务。

## 现有哪些任务

| 类别 | 可用任务 | 实现方式 |
| --- | --- | --- |
| 机器人操作 | 双臂移液、热循环仪关盖、试管跨架转移 | 原始 AutoBio 物理仿真、控制器与任务检查 |
| 科学机器人操作 | 抓取试剂瓶、搬运烧杯 | MuJoCo 任务移植，使用 LabUtopia 的位置判定条件 |
| 称量准备 | 天平门、称量舟放置与去皮 | Labimus 公开流程的准备环节；当前参考运行尚未全部通过 |
| 科学仪器 | SEM、XRD、EDS、SPM 共七项流程 | 原始 LabOSBench 界面与前端检查 |
| 浏览器实验 | 未知浓度测量、连续稀释、仪器恢复 | 独立浏览器仿真 |

[项目目录](dist/catalog.json)区分已接入、计划接入和持续关注的环境。进入目录不代表该项目已经接入或完成测评。

## 本地启动

网页需要 **Node.js 20 以上版本**，无需安装 npm 依赖。

```bash
git clone https://github.com/HaochengWang23/SkydivetoLab.git
cd SkydivetoLab
npm start
# http://127.0.0.1:8765
```

启动后即可浏览录像、任务说明和评测结果，并操作浏览器实验。实时机器人与仪器操作需要另行启动对应本机服务。

方向控制机器人工作台需要 **Python 3.11**、可用的 EGL/OpenGL 驱动与 `uv`：

```bash
uv venv --python 3.11
python3 scripts/setup_task_ports.py
uv pip install --python .venv/bin/python -r adapters/task-ports/requirements.txt
.venv/bin/python scripts/task_ports.py
# 另开终端保持 npm start 运行。
# http://127.0.0.1:8765/robots.html?task=labutopia-pick&control=direct&view=focus
```

对照主视角和俯视角，选择 10／20／50 毫米步长，控制夹爪，最后提交并导出结果。[完整安装说明](docs/SETUP.md)包含原始 AutoBio 任务、科学仪器和静态网站部署；[代理使用说明](docs/AGENT_QUICKSTART.md)包含任务入口与提示词。

## 查看测评结果

结果页分别统计代理实测、人工操作和开发检查，记录任务判定、实际用时、仿真时间与机器人／浏览器操作次数。不同任务版本和控制方式分别成组；尚未记录的模型调用、token 与延迟数据留空。

```bash
npm test
npm run check:site
npm run report -- evidence/skydive-direct-pick-seed17.json
```

可查阅[指标说明](docs/METRICS.md)、[实测规则](docs/TRIAL_PROTOCOL.md)和[首发检查清单](docs/FIRST_RELEASE_CHECKLIST.md)。导入的记录保留在当前浏览器中，不会自动公开。

## 任务来源与参与方式

任务与检查使用 [AutoBio](https://github.com/autobio-bench/AutoBio)、[LabOSBench](https://github.com/Su-ISE-2001/LABOSBENCH)、[LabUtopia](https://github.com/Rui-li023/LabUtopia) 和 [Labimus 公开流程](https://labimus.github.io/)。原始环境、任务移植和计划接入分别标明。

欢迎按照 [CONTRIBUTING.md](CONTRIBUTING.md) 增加任务、适配器与实测记录。本项目原创代码采用 MIT 许可证，上游软件、资产及渲染内容保留各自使用条款，详见[第三方说明](THIRD_PARTY_NOTICES.md)。

### 其他模型接口

新增 **26 次真实 CLI 代理尝试**（请求标识 Terra、Sol、Luna），与另外冻结的 12 轮 Skydive 仪器测评对照。CLI 中 21 次有可计分结果、5 次为基础设施错误；Luna 限流后剩余 10 个计划单元未运行。各可计分系统的 EDS 两任务均为 3/3；SEM 分别为 Skydive 0/3、Terra 1/2（另 1 次接口错误）、Sol 3/3；XRD 分别为 0/3、0/1（另 2 次接口错误）、0/3。这是小样本代理系统比较，不能当作基础模型排名。[协议、局限与完整尝试账本](docs/evaluation/CLI_COMPARISON_20261219.md)。

另外完成 **六轮静态流程说明条件实测**：保持相同 Sol 请求标识和 180 秒协议，SEM 为 3/3，XRD 从仅目标条件的 0/3 变为说明条件的 3/3。说明在基线失败分析后编写、在新增测评前冻结，属于了解任务后的顺序探索对照，不是未见任务证据或 ScienceCUA 复现。[结果、说明及完整原始录像](docs/evaluation/STATIC_NOTES_20261219.md)。三组 [XRD 脚本对照](docs/evaluation/XRD_S4_AUDIT_20261219.md) 验证了 S4 不能证明角度真的改变。仪器类 CLI 合计 32 次尝试，其中 27 次可计分、5 次基础设施错误。

Responses / 兼容 Chat 测评程序也已实现并联调；API 模型与 ScienceCUA 运行仍待可用余额，模拟联调不计分。参见[接口配置](docs/evaluation/MODEL_API_SETUP.md)。静态提示对照不作为 ScienceCUA 方法复现。


## 独立浏览器实验（v0.1.7）

新冻结并完成 **18 次尝试**：请求 Sol 与 Terra 两种 CLI 会话，在种子 301–303 上测评浓度估计、稀释目标和读数仪故障恢复，预算独立为 360 秒 / 80 次策略请求。**17 次获得评分并通过，另一次 Terra 浓度估计因请求超时而保留未知结果**，没有整轮重跑。11 次数值提交相对仿真真值的最大浓度误差为 **0.463%**。六次稀释实测均达到 40/20/10 µM、每孔至少 100 µL；原判分只检查终点，不强制串行路径。其中三次直接由母液分别制备，三次包含孔间转移。事后重放审计未发现这六轮的最后有效测量浓度与最终浓度不一致；独立开发对照保留了历史读数规则的局限。

新增首个预设 Sol 浓度实验 demo，保留完整 61.1 秒原始录像及统一四倍速预览，等待没有被裁剪。本批次与 180 秒仪器测评分开，也不是 ScienceCUA 复现或真实物理实验。三类研究累计 CLI 尝试 **50 次（44 次有评分、6 次基础设施错误）**。[评测协议](docs/evaluation/BROWSER_EXPERIMENT_PROTOCOL.md)、[任务边界审计](docs/evaluation/BROWSER_TASK_SCOPE_AUDIT.md)、[全部 18 次尝试摘要](dist/research/browser-comparison.json)、[录像来源](dist/media/browser-recording.json)。

### 串行稀释任务（v2）

新增独立任务要求按 S1→A1→A2→A3 转移，并测量各孔最终状态。原稀释目标任务与已有成绩保留，参见[任务规则与开发对照](docs/evaluation/BROWSER_SERIAL_V2.md)。新版模型对照使用单独冻结的批次，开发对照不计入代理成绩。

## 连续稀释 v2 结果（v0.1.8）

六轮预设尝试：请求 Sol 完成 2/3 次有效评分尝试；Terra 完成 2/2，另有一轮请求超时、结果未知。四次提交均满足路径与最终状态读数要求。首次直接返回 `done`、没有实验操作的失败被保留，未重跑。[完整记录](dist/research/browser-serial-cli-20261219-v2.json)、[结果审计](dist/research/browser-serial-outcome-audit.json)和[公开 JSON 状态回放](https://haochengwang23.github.io/SkydivetoLab/replay.html)分别说明结果与时间含义。新增原始录屏留在本地，等待单独完成公开前隐私检查。


## 标定实验普通／备忘方法对照（v0.1.9）

12 轮预设尝试交叉请求 Sol／Terra、均保留会话历史的普通／显式备忘方法和种子 501–503。12 轮均提交并通过，没有基础设施故障或整轮重跑；四组各为 3/3（Wilson 95% 区间 43.9–100%）。提交浓度相对仿真真值的最大误差 0.774%。两种方法均使用界面自带 OLS 拟合和逆预测，备忘条件增加不超过 1,200 字符的模型自写操作备忘，不是 ScienceCUA。每个模型请求标识只有三组配对，不能据此排名。[完整结果](dist/research/calibration-memory-comparison.json)、[冻结协议](docs/evaluation/CALIBRATION_MEMORY_COMPARISON.md)、[任务规则](docs/evaluation/CALIBRATION_TASK.md)。

新增首个预设 Sol 普通方法实测的公开 JSON 交互回放，省略策略等待，明确不是原始录屏。新增原始录像保持私有。截至 v0.1.9，共有 19 项任务、131 条公开索引记录（包括开发检查）；当时 CLI 累计 68 次实际尝试，其中 61 次可计分、7 次基础设施结果未知，与 55 次 Skydive 服务尝试分开。旧任务的规则与结果不变。

v0.1.9 后续分析：[六组配对用时与请求差值](dist/research/calibration-paired-description.json)、[事后分析范围说明](docs/evaluation/CALIBRATION_PAIRED_DESCRIPTION.md)已补充。备忘条件四组更慢、两组更快，十二次尝试均通过；这是确定顺序下已知任务的描述，不能据此判断因果效果或排名。原 v0.1.9 压缩包保持不变。

## 相同总预算的规划方法对照（v0.1.10）

新增十二次独立冻结的串行稀释 v2 测评：请求 Sol/Terra，种子 601–603，对照保留会话的直接执行器与独立的同模型截图规划器加执行器。规划请求也计入相同的 480 秒、100 次策略请求预算。十一项可评分尝试全部通过；首个 Sol 规划请求在生成回复或操作界面前超时，结果保持未知，不重跑。其余未运行单元经过绑定哈希的审查后按原设置继续。这是本项目自定义规划基线，不是 ScienceCUA 复现。

- [全部十二次尝试、配对结果与来源绑定](dist/research/serial-planning-comparison.json)、[冻结协议](docs/evaluation/SERIAL_PLANNING_COMPARISON.md)、[中断恢复审查](docs/evaluation/serial-planning-continuation-20261219-1.json)。
- 五组可观测配对均在两种方法下通过；规划条件多消耗一至六次总请求。配对提交用时差值（规划减直接）的中位数为 Sol +22.90 秒（两组）、Terra +48.67 秒（三组）。固定顺序的已知任务重复不能支持因果效果或排名。
- 新增首个已提交规划案例（Terra/601）的公开 JSON 实验状态回放。它是事后按可用性选取的案例；更早的预设 Sol/601 未知结果仍保留。原始计划与新增原始录屏保持私有。

v0.1.10 时为 **19 项任务、14 个演示卡片、142 条公开索引记录（包含开发检查）**；CLI 共 **80 次实际尝试、72 次可评分、8 次基础设施结果未知**，与 **55 次 Skydive 服务尝试**分开。公开核验命令已按记录版本调用 v1/v2/v3 原始引擎。旧版本压缩包和原始成绩保持不变。

## 变化初始化的规划对照（v0.1.11）

新增独立版本的自适应串行稀释任务：种子改变原液浓度、目标浓度、有序孔位和光学噪声。每孔最终至少保留 120 µL，必须完成三段样品转移并取得最终状态有效读数。八种配置属于一个已知生成器，不是八个独立任务族或未见任务划分。

预设 Sol/Terra × 直接执行/规划执行 × 种子 701–703 的 **12 次实际尝试全部保留：8/8 次可评分结果通过，4 次请求超时后结果未知**。两种条件共享 480 秒/100 次总请求；规划请求计入同一预算。未重跑整轮或提高超时。固定顺序、极小样本与重复超时限制比较结论；仅对可评分尝试计算的通过率不能纠正缺失偏差。

- [全部尝试、配对结果与来源](dist/research/serial-flex-planning-comparison.json)、[冻结协议和中断恢复审查](docs/evaluation/SERIAL_FLEX_COMPARISON.md)、[任务与判分开发对照](docs/evaluation/SERIAL_FLEX_TASK.md)。
- 新演示采用预设首个规划组合 Sol/701 的公开科学 JSON 重建；是状态示意回放，省略策略等待，不是原始屏幕录像。新原始计划和录像保留私有。
- v0.1.11 历史快照为 **20 项任务、15 个演示卡片、150 条公开索引记录（包含开发检查）**；该版本 CLI 总计 **92 次实际尝试、80 次可评分、12 次基础设施结果未知**；另有 55 次 Skydive 服务尝试。v1/v2/v3/v4 各按原始引擎重放。

这仍是项目自定义规划基线，不是 ScienceCUA 复现、因果收益或模型排名。ScienceCUA 的 CLI 路径已通过一次真实协议检查，并保留两次仅基于来源的构建尝试：首轮14次请求完成，但只导出与 XRD 操作无关的许可来源技能；第二轮14次请求完成、一次传输失败，也只导出许可技能。这两套产物仍不用于评测。离线审计发现任务类别未覆盖根节点中的操作文字；第三次预先声明的来源格式开发仅增加章节标题，13次请求全部完成，生成一项有原文引用的操作技能并冻结。后续独立开发验证读取了它、完成扫描保存并提交原始8/9检查；开发验证不计入正式方法对照，也没有完整 ScienceCUA 成绩。参见[诊断和边界](docs/evaluation/SCIENCECUA_CATEGORY_DIAGNOSTIC.md)。[首轮审阅](dist/research/sciencecua-construction-20261219-1.json)与[第二轮开发记录](dist/research/sciencecua-construction-20261219-2.json)和 Agent 试验分开。旧版成绩和发行包保留。


## 冻结来源技能的方法对照（v0.1.12）

已实际运行原版 Resource-to-Skill 构建器，并在明确记录的来源章节格式适配后得到一项 XRD 操作技能。原有七条界面说明和完整署名均保留；此前两次无关或中断的构建没有删除。第三轮13次请求完成，六步技能逐项核对原文引用后固定，再进行评测。这是构建组件加本地检索接口的适配，不是完整 ScienceCUA 或在线演化。

- 十二次独立冻结的对照，交叉请求 Sol／Terra、仅目标／允许技能查询和三次重复；同为180秒、40次策略请求，文档查询也计入预算。所有尝试及两次保留超时记录的续接均保留，不重跑单元。
- 九次提交均为原始8/9检查，缺少 S4；三次请求超时保持未知。九次保存时电源和参数配置均满足单独的仿真状态指标，但它不是图谱科学有效性的独立认证。原始主指标仍为未通过，没有重算。
- 六次允许检索的轮次中，只有一次实际读取技能正文。提供检索不等于实际使用，不能声称方法收益或因果排名。四组可观测提交配对在检索条件下均更慢；缺失配对、固定顺序和小样本限制一并报告。
- 当前 **20项任务、15个演示卡片、159条公开索引记录（含开发检查）**；CLI总计 **104次实际尝试、89次可评分、15次基础设施结果未知**；另有 **55次 Skydive 服务尝试**。来源构建和开发验证不计入正式对照次数。

[全部十二次结果和来源](dist/research/xrd-resource-comparison.json) · [冻结协议和解释](docs/evaluation/XRD_RESOURCE_COMPARISON.md) · [来源格式诊断](docs/evaluation/SCIENCECUA_CATEGORY_DIAGNOSTIC.md)。旧版成绩、发行包及报告版本保持不变。
