// Each entry pairs the English and Chinese text. Shared demos link to their specific sections.
const PROJECTS = [
  {
    id:'arm', group:'robot', repo:'motorbrain', img:'motor', tags:'MuJoCo · NumPy',
    title:['MotorBrain','MotorBrain 机械臂'],
    metric:"41 → 93 / 96",
    intro:["Successful reaches in a MuJoCo comparison after reducing step size near the goal.","MuJoCo 对照实验中，接近目标时缩小步幅，成功到达的场景数增加了 52 个。"],
    body:[["In this independent MuJoCo experiment, the arm often stopped just outside the target. Within 100 mm, dividing each candidate velocity by four turned 52 timeouts into successful reaches and preserved all 41 original successes.","在这组独立的 MuJoCo 仿真中，机械臂经常停在目标范围之外。进入最后 100 毫米后，把候选速度缩小到四分之一，原本超时的 52 个场景成功到达，之前成功的 41 个全部保留。"],["The trade-off shows up in the 41 shared successes. The median increase was two planning rounds. Three wide-obstacle cases still timed out before refinement could start.","在两种方法都成功的 41 个场景里，规划轮数的配对增量中位数为 2。另有 3 个大禁区场景在进入细调范围之前就超时了。"],["My original MotorBrain project tested a different change. Conditional scoring matched full scoring in 24,320 trials. Across 10,240 main trials, 85.08% of rounds skipped full scoring and controller CPU time fell 6.36% against a streamlined baseline with identical storage.","我的 MotorBrain 原项目考察的是按需评分。24,320 次仿真中，动作与完整评分一致。10,240 次主任务中，85.08% 的回合跳过完整评分，相比存储方式相同的精简基线，控制器 CPU 耗时减少了 6.36%。"]],
    note:["The AI-assisted public comparison uses 24 targets, four layouts and one initial pose. It checks sampled tip positions only. The replay and command grids below are separate examples.","AI 辅助的公开对照包含 24 个目标、4 种布局和一个起始姿态，只检查离散时刻的末端位置。下方的轨迹回放和指令网格是另外两个示例。"]
  },
  {
    id:'food', group:'vision', repo:'FreshGuard_v22', img:'fresh', tags:'TypeScript · React · Supabase',
    title:['FreshGuard','FreshGuard 食材管家'],
    metric:"65 → 0",
    intro:["Category errors on 703 unambiguous English and Chinese dictionary terms.","逐一检查 703 个分类明确的中英文词条，修复关键词误匹配。"],
    body:[["I built an Android inventory app that lets people review receipt items before saving them. A bug in its fallback rules classified “egg” as a vegetable because it matched “eggplant”. The fix checks word boundaries and gives complete phrases priority.","我开发了一个可以在入库前核对小票的 Android 应用。原来的分类规则会把 egg 匹配到 eggplant，误归为蔬菜。修复后，英文按单词边界匹配，完整短语优先。"],["I compared OCR with YOLO, YOLO alone, a CNN and a multimodal model. I chose multimodal recognition and built the review and batch-management flow with React, TypeScript, Supabase and Capacitor.","我比较了 OCR 配合 YOLO、单独使用 YOLO、卷积神经网络和多模态模型。选定多模态识别后，用 React、TypeScript、Supabase 和 Capacitor 实现商品核对和库存批次管理。"]],
    note:["In the AI-assisted regression suite, errors on 703 unambiguous dictionary terms fell from 65 to zero. This tests rule consistency only. Photo recognition was not evaluated. The receipt exercise uses invented prices.","这次 AI 辅助的回归测试覆盖 703 个分类明确的中英文词条，错分从 65 个降至 0 个。这里只验证文字规则与词典的一致性，未评估真实照片识别准确率。下方小票使用虚构价格。"]
  },
  {
    id:'heat', group:'ml', repo:'heating-fault-lab', img:'heat', tags:'Anomaly detection · Python',
    title:['Heating fault detection','供暖故障检测'],
    metric:"1,096 → 16",
    intro:["Alarms outside simulated fault windows after correcting a fixed sensor offset.","修正固定传感器偏移后，合成实验中故障时段外的新增告警减少了 1,080 次。"],
    body:[["A sensor reading 0.6 °C high can leave event detection almost unchanged while flooding the operator with alarms. In 100 synthetic runs, subtracting the mean error of a known fault-free first day cut reference alarms from 1,096 to 16.","传感器读数偏高 0.6°C 时，故障检出数几乎不变，告警却会猛增。100 组模拟中，利用已知无故障的第一天估算偏差并扣除，故障时段外的新增告警从 1,096 次降到 16 次。"],["In my original public-data pilot, I compared four room-only methods over 159 evaluable injections. All missed the 12 stuck-open hot-water valve events. A coil model found five of the twelve with 6.25 new alarms per 100 reference hours.","在原先的公开数据实验中，我在 159 次可评估的故障注入上比较了四种只用房间信号的方法。它们均漏掉全部 12 次热水阀常开故障。引入设备信号的盘管模型检出 5 次，每 100 个参考小时产生 6.25 次新告警。"]],
    note:["The AI-assisted offset study repeats six fault windows across 100 seeds and pools 30,125 reference hours. The threshold example below uses one independent run with a longer test window.","AI 辅助的偏移实验在 100 个种子下重复同样的 6 个故障窗口，共 30,125 个参考小时。下方的阈值示例使用一次单独运行，测试窗口更长。"]
  },
  {
    id:'car',group:'robot',repo:'embedded-vision-lab',anchor:'1-is-the-ball-aligned-with-the-goal',tags:'OpenCV · C++ · Raspberry Pi',
    title:['Autonomous vision car','视觉自主小车'],
    intro:['Locating a ball and goal from a Raspberry Pi camera.','用树莓派摄像头定位球和球门。'],
    body:[['I used C++ and OpenCV to detect traffic lights and signs. For a ball-kicking task, the vehicle used the positions of the ball and goal to steer, approach and kick.','我用 C++ 和 OpenCV 识别交通灯与路标。在踢球任务中，小车根据球和球门的位置转向、接近目标并完成踢球。']],
    note:['The synthetic Python example finds a 55-pixel horizontal offset. A mirror test checks the direction. It contains no vehicle controller.','独立的 Python 合成示例检测出 55 像素的水平偏差，并用镜像测试验证方向。示例不包含原车控制程序。']
  },
  {
    id:'edit',group:'vision',repo:'edit-strength',tags:'NumPy · Bootstrap · CLIP',
    title:['Edit Strength','图像编辑力度选择'],
    intro:["One semantic violation in 150 outcomes, compared with 5.4 expected from matched random selection.","在 150 个图像与种子组合中，风险策略出现 1 次语义偏差，匹配的随机策略平均为 5.4 次。"],
    body:[["Which 12 of 75 images should get a weaker edit? Holding each category’s budget fixed, a risk rule reduced CLIP-based semantic violations from 3.60% to 0.67%. An exact count shows how often a random selection would do as well.","75 张图中，哪 12 张适合减弱编辑？固定每类的弱编辑数量后，风险策略将按 CLIP 定义的语义偏差率从 3.60% 降到 0.67%。下图统计了随机选择能取得同等或更好结果的比例。"],["Dynamic programming counts 32,280,373,125 possible assignments from the existing scores. Only 2.10% had at most one violation. Mean background error rose slightly, so the original joint target was missed.","用动态规划基于现有评分统计了 32,280,373,125 种分配方案。只有 2.10% 的方案最多出现一次偏差。但背景平均误差略有上升，未达到原来的联合目标。"]],
    note:["The follow-up reuses 750 anonymous scores from 75 images, two seeds and five strengths. The chart below shows the original 5,000 paired bootstrap samples’ interval estimates.","后续分析复用 75 张图、2 个随机种子和 5 个编辑力度的 750 条匿名测量。下图是原实验 5,000 次配对重采样的区间估计。"]
  },
  {
    id:'shift',group:'vision',repo:'vision-shortcuts',tags:'Python · NumPy · Machine learning',
    title:['Vision Shortcuts','视觉模型的背景偏差'],
    intro:["With equal training budgets, the share of objects whose label changed with the background fell from 7.92% to 0.83%.","在相同训练预算下，熟悉配色中换背景后预测改变的物体占比从 7.92% 降至 0.83%。"],
    body:[["Average accuracy on familiar colours barely changed, from 84.14% to 84.06%. But when the same shape appeared on three backgrounds, training with every colour per object made its predictions much more consistent.","熟悉配色上的平均准确率从 84.14% 到 84.06%，几乎不变。但将同一形状放到三种背景上时，训练阶段让每个物体都见过三种颜色，能明显减少预测变化。"],["The comparison holds the training objects, sample count, noise and class-by-colour totals fixed. On unfamiliar checkerboard backgrounds the advantage disappeared. The share correct on all three variants went from 66.92% to 66.58%.","对照固定了训练物体、样本量、噪声和每种类别与颜色的组合数量。换成未见棋盘纹理后，三种背景都预测正确的物体占比从 66.92% 到 66.58%，优势消失。"]],
    note:["An AI-assisted synthetic experiment with five paired seeds and 240 test objects per seed. The chart below shows the original unequal-budget comparison.","本实验为 AI 辅助的合成对照，用五个配对种子，每个种子评估 240 个测试物体。下图展示最初训练数量不同的实验。"]
  },
  {
    id:'arena',group:'ml',repo:'arena-lab',tags:'C# · NumPy · Imitation learning',
    title:['Arena Lab','Arena Lab 模仿学习'],
    intro:["Mean win rate rose from 57.73% to 70.27% over five paired runs against fixed scripted opponents.","面对固定脚本对手，五次配对训练的平均胜率从 57.73% 提升到 70.27%。"],
    body:[["A C# simulator generates demonstrations for a NumPy policy. After behaviour cloning, searching only the final layer improved wins in all five runs on the same 600-game schedule.","C# 仿真器生成示范轨迹，NumPy 策略学习模仿。行为克隆后只搜索输出层参数，在同一份 600 场测试赛程上，五次训练的胜场都有增加。"],["The paired gain was 12.53 percentage points before rounding. Against an opponent that switched tactics every 20 seconds, four runs improved and one dropped from 171 to 167 wins out of 200.","按未四舍五入的数据计算，平均提升 12.53 个百分点。面对每 20 秒切换策略的对手，四组有提升，另一组从 200 场中的 171 胜降至 167 胜。"]],
    note:["The follow-up repeats the same test scenarios while changing training seeds. The switching opponent combines existing scripts. These are simulated matches.","复测改变训练种子并复用相同的测试场景。切换策略的对手由现有脚本组合而成。所有比赛均为仿真。"]
  },
  {
    id:'pcb',group:'vision',repo:'embedded-vision-lab',anchor:'2-which-annotations-need-review',tags:'Computer vision · Data quality',
    title:['PCB label review','电路板图像标注核查'],
    intro:['Finding missed, duplicated and misclassified components.','定位漏标、重复标注和元器件类别冲突。'],
    body:[['Reviewing mistakes in PCB images during a vision internship raised a practical question. Two annotations can have the same number of boxes, yet disagree about both location and class.','在视觉实习中，我比对了电路板元器件的错误预测和标注。即便两组标注框总数相同，位置和类别也可能不同。']],
    note:['The public example compares invented boxes by overlap, then checks labels. All company material is excluded.','公开演示对合成标注框按重叠程度匹配，再检查标签。示例不含企业资料。']
  },
  {
    id:'crop',group:'vision',repo:'embedded-vision-lab',anchor:'3-how-does-a-greenness-threshold-change-the-result',tags:'Computer vision · Segmentation',
    title:['Crop cover estimation','作物覆盖估计'],
    intro:['Testing how weeds and yellow leaves affect a vegetation mask.','分析杂草与黄叶对植被分割的影响。'],
    body:[['In an agricultural UAV internship I worked on flight controller integration and separate offline crop analysis. This example revisits the image analysis question with a synthetic canopy.','农业无人机实习涉及飞控集成和独立的离线作物分析。公开示例用合成冠层图像重现图像分析中的一个问题。']],
    note:['Changing the green threshold can raise pixel overlap while making the estimated cover less accurate. All images are synthetic.','改变绿色阈值可能提高像素重合度，却让覆盖率估计偏离真值。图片均为合成图。']
  },
  {
    id:'dab',group:'eng',repo:'converter-models',tags:'Power electronics · Control',
    title:['Power converters','功率变换器'],
    intro:['Cascaded PI control and transformer reset in two converter designs.','研究串级 PI 控制响应与变压器磁通复位。'],
    body:[['I modelled a 22 kW, 150 kHz dual-active-bridge converter in PLECS and varied loads and parameters to investigate startup instability. In a separate project, I assembled and debugged a two-switch forward converter.','我在 PLECS 中建立了 22 kW、150 kHz 双有源桥模型，通过负载阶跃与参数变化分析启动失稳条件。在另一个项目中，我完成了双开关正激变换器的装配与调试。']],
    note:['Two dimensionless Python examples illustrate feedback and volt-second balance. Original models and hardware settings are excluded.','公开的两个无量纲 Python 示例说明反馈和伏秒平衡，未包含原模型或硬件参数。']
  },
  {
    id:'energy',group:'eng',repo:'energy-systems-lab',tags:'CoolProp · Python',
    title:['Energy Systems Lab','能源系统仿真'],
    intro:['Heat pump cycles and process-level energy balance checks.','热泵循环与逐工序的能量守恒检查。'],
    body:[['One example sweeps the temperature lift in a four-state cycle. A second traces a unit mismatch through a process graph, checking energy and mass independently.','一个示例在四状态循环中扫描温升，另一个沿工序依赖图追踪单位错误，分别核对质量和能量平衡。']],
    note:['Both demonstrations use synthetic inputs.','两段演示均使用合成工况。']
  },
  {
    id:'android',group:'eng',repo:'Final-project_FreshGuard',tags:'Kotlin · Room',
    title:['FreshGuard Native','FreshGuard 原生端'],
    intro:['A local Android inventory with a 72-hour expiry view.','用原生 Android 查看未来 72 小时到期的食材。'],
    body:[['Room keeps an ordered inventory on the device. A separate query powers the list of ingredients approaching their expiry date.','Room 在本机按到期时间维护库存，独立查询展示即将到期的食材。']],
    note:['The debug build and JVM tests passed. Device behavior is unverified.','已通过调试构建和 JVM 测试，尚未进行真机验证。']
  },
  {
    id:'pantry',group:'eng',repo:'receipt-mobile',tags:'Expo · React Native',
    title:['Receipt Pantry','小票核对工具'],
    intro:['Reviewing line items and reconciling totals in integer pence.','用整数便士逐行核对购物金额。'],
    body:[['An in-memory Expo prototype checks the sum of receipt text against a supplied total. It keeps repeated items separate so the user can mark them as used individually.','Expo 原型逐行读取小票文本，与给定总额核对，重复的商品也可以逐项标记为已使用。']],
    note:['The prototype accepts text only and clears its inventory on reload.','原型仅接受文本输入，重新加载后清空清单。']
  },
  {
    id:'master',group:'eng',repo:'freshmaster',tags:'Next.js · SQLite',
    title:['FreshMaster','FreshMaster 时鲜管家'],
    intro:['Separating a grocery catalogue from individual purchase batches.','把商品目录和每一次购买的库存批次分开。'],
    body:[['A Next.js prototype explores barcode search, calendar-based expiry rules and per-user inventory records. Its sample product lookup runs without camera access.','Next.js 网页原型探索条码查找、按日历日期到期的规则和分用户库存。示例查询无需调用摄像头。']],
    note:['Sample data powers the web demo. The desktop integration is incomplete.','网页使用示例数据，桌面端集成尚未完成。']
  },
  {
    id:'trades',group:'eng',repo:'paper-trading-lab',tags:'Python · Simulation',
    title:['Paper Trading Lab','模拟交易账本'],
    intro:['Testing settlement rules and reconciling a simulated ledger.','在模拟账本中测试交收规则与对账。'],
    body:[['Synthetic trades illustrate how stale quotes, delayed settlement and transaction costs affect a ledger. Seventy offline tests check accounting and decision rules.','合成交易展示过期报价、延迟交收和交易费用如何影响账本，70 项离线测试核对记账和决策规则。']],
    note:['No live accounts, trades or investment returns are involved.','不接入实际账户，不含实盘交易或投资收益。']
  }
];
