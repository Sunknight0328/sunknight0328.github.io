// Each entry pairs the English and Chinese text. Shared demos link to their specific sections.
const PROJECTS = [
  {
    id:'arm', group:'robot', repo:'motorbrain', img:'motor', tags:'MuJoCo · NumPy',
    title:['MotorBrain','MotorBrain 机械臂'],
    intro:['When can a two-joint arm skip a calculation and still choose the same next move?','双关节机械臂能否少做一些计算，却依然选出相同的下一个动作？'],
    body:[
      ['In the original project, I compared scoring every candidate with scoring only when a decision might change. The conservative version kept the exclusion checks and selected the same commands across 24,320 simulated trials in four settings.','原项目把逐次完整评分与按需评分进行比较。保守策略保留禁区检查，在四种条件下的 24,320 次仿真中，选出的动作始终与完整评分一致。'],
      ['In 10,240 main trials, 85.08% of rounds avoided a full rescore. Controller CPU time fell by 6.36% against a streamlined baseline that used the same storage layout.','在 10,240 次主任务中，85.08% 的回合无需完整评分。与存储结构相同的精简基线相比，控制器 CPU 耗时降低了 6.36%。']
    ],
    note:['A new, AI-assisted demonstration uses a cost lower bound. It matches all 2,048 synthetic decisions and winning costs. A separate MuJoCo run reduced tip error from 557.3 to 23.9 mm in eight decisions. The draggable arm on this page illustrates inverse kinematics only.','新编的 AI 辅助演示通过代价下界筛选动作，2,048 次合成决策的动作和对应得分全部一致。另一段 MuJoCo 演示用 8 次决策把末端误差从 557.3 毫米降至 23.9 毫米。首页可拖动的机械臂仅演示逆运动学。']
  },
  {
    id:'food', group:'vision', repo:'FreshGuard_v22', img:'fresh', tags:'TypeScript · React · Supabase',
    title:['FreshGuard','FreshGuard 食材管家'],
    intro:['Turning receipts and grocery photos into an inventory people can check and correct.','将购物小票和多件食材照片转换成可核对、可修正的库存记录。'],
    body:[
      ['I compared OCR with YOLO, YOLO alone, a convolutional network and a multimodal model. I selected the multimodal approach for recognition and integrated recipe suggestions based on the available ingredients.','我比较了 OCR 配合 YOLO、单独使用 YOLO、卷积神经网络和多模态模型，最终采用多模态识别，并按现有食材提供菜谱建议。'],
      ['The app lets people review items, adjust storage suggestions and decide whether two similar entries belong to the same batch. I built the interface with React and TypeScript, stored records in Supabase and used Capacitor for Android.','用户可以逐项确认、更改储存方式，也能决定将相似记录合并还是单独保留。我用 React 与 TypeScript 开发界面，用 Supabase 保存记录，通过 Capacitor 部署到 Android。']
    ],
    note:['The public app relies on external services. The Receipt Pantry project below offers a separate offline text review flow.','公开应用依赖外部服务。下方的 Receipt Pantry 项目提供了可单独运行的离线文本核对流程。']
  },
  {
    id:'heat', group:'ml', repo:'heating-fault-lab', img:'heat', tags:'Anomaly detection · Python',
    title:['Heating fault detection','供暖故障检测'],
    intro:['Can room temperatures alone reveal a valve that is stuck open?','只看房间温度，能发现热水阀卡在开启位置吗？'],
    body:[
      ['In a public-data pilot I compared physical residuals, Isolation Forest, regression and masked self-supervision over 159 evaluable fault injections. I counted both events detected and alarms starting during reference periods.','我在公开数据的 159 起可评估故障注入上，对比了物理残差、孤立森林、回归和掩码自监督方法，同时统计事件命中数和参考时段内的新增告警。'],
      ['All four room-only methods missed the 12 stuck-open hot-water valve events. A coil model using equipment signals caught five of the twelve, with 6.25 new alarms per 100 reference hours.','仅使用室温的四种方法都漏掉了 12 起热水阀常开故障。加入设备信号的盘管模型识别出其中 5 起，代价是每 100 个参考小时出现 6.25 次新告警。']
    ],
    note:['The independent, AI-assisted demo simulates six events. It illustrates chronological calibration and alarm onset counting. The pilot results above came from a separate study.','独立的 AI 辅助示例模拟了 6 次故障，演示按时间划分校准集与统计告警起点的方法。上面的试验结果来自原研究。']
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
    intro:['Evaluating selective edits against a matched random baseline.','用匹配编辑数量的随机基线检验力度选择策略。'],
    body:[['The evaluation uses 750 measurements from 75 images. At the same number of weak edits in each category, a risk-based policy lowered the semantic violation rate from 3.60% to 0.67%.','评估基于 75 张图像的 750 条测量。在各类别弱编辑数量相同的条件下，风险筛选策略把语义偏差率从 3.60% 降至 0.67%。'],['The background error rose slightly. The interval for that change included zero, and the strategy missed its joint target.','背景误差略有增加，差值的置信区间包含零，策略未达到预设的联合目标。']],
    note:['Replay the statistics with anonymous scores and 5,000 paired bootstrap samples. Images and pretrained models are excluded.','可用匿名分数和 5,000 次配对自助重采样复算统计量。公开版本不含原始图片和预训练模型。']
  },
  {
    id:'shift',group:'vision',repo:'vision-shortcuts',tags:'Python · NumPy · Machine learning',
    title:['Vision Shortcuts','视觉模型的背景偏差'],
    intro:['Changing only the background of a shape classifier’s input.','保持物体和噪声不变，单独替换背景颜色。'],
    body:[['On synthetic shapes, a classifier trained with a strong color correlation scored 100% on matched backgrounds and 0% after a color rotation. Training with every background yielded 84.3% in both settings across five seeds.','在合成形状数据中，训练背景与类别强关联时，匹配背景的准确率为 100%，轮换颜色后降至 0%。用全部背景训练后，五个随机种子下两种评估的平均准确率均为 84.3%。']],
    note:['The paired policy sees three times as many images. The experiment cannot isolate pairing from extra exposure.','配对训练使用了三倍的图像数量，单凭这次实验还无法分离配对与样本量增加的影响。']
  },
  {
    id:'arena',group:'ml',repo:'arena-lab',tags:'C# · NumPy · Imitation learning',
    title:['Arena Lab','Arena Lab 模仿学习'],
    intro:['Refining a cloned policy in a simulated environment.','在仿真环境中改进行为克隆策略。'],
    body:[['A C# simulator generates demonstrations. A small NumPy network learns the policy, then a search over its last layer evaluates perturbations. In one run, wins rose from 365 to 422 on a matched schedule of 600 games against scripted opponents.','C# 仿真器生成示范轨迹，NumPy 神经网络学习策略，再通过搜索改进输出层参数。在一次训练中，使用相同的 600 场脚本对手赛程，胜场由 365 增加到 422。']],
    note:['The opponents belong to the same rule families as the teachers. Further tests would need new opponent strategies and training seeds.','测试对手与示范策略使用相同规则家族，仍需用新策略和独立训练种子评估泛化。']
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
