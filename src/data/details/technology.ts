import { DetailMap } from "../types";

export const technologyDetails: DetailMap = {
  "chip-engine": {
    tagline: {
      en: "Transistors etched at atomic scale encode every computation civilization runs.",
      zh: "在原子尺度蚀刻的晶体管，承载着文明运行的每一次计算。"
    },
    whatIs: {
      en: "A chip engine is the integrated-circuit stack — logic, memory, and interconnect — that executes arithmetic and stores state at semiconductor speeds. Modern chips pack tens of billions of silicon transistors into dies measuring a few square centimeters, operating at GHz clock rates with sub-nanosecond switching.",
      zh: "芯片引擎是集成电路的完整堆栈——逻辑、存储与互连——以半导体速度执行运算并保存状态。现代芯片在几平方厘米的裸片上集成数百亿个硅晶体管，以GHz时钟频率和亚纳秒级开关速度运行。"
    },
    whyExists: {
      en: "Physical computation requires a substrate that can switch reliably at low energy cost and be manufactured reproducibly at scale. Silicon MOS transistors met that requirement and, through lithographic miniaturization, have sustained exponential cost-per-operation decline for sixty years.",
      zh: "物理计算需要一种能以低能耗可靠切换、并可规模化批量制造的基底。硅MOS晶体管满足了这一要求，并通过光刻微缩化，在六十年间维持了每次运算成本的指数级下降。"
    },
    howWorks: {
      en: "Photolithography projects circuit patterns from a mask onto a photoresist-coated wafer using deep-UV or EUV light; wet and dry etching sculpt features down to 2-3 nm. Doping introduces p- and n-type regions that form CMOS transistor pairs, switching states by modulating gate voltage. Multiple metal interconnect layers route signals between billions of devices.",
      zh: "光刻技术使用深紫外或极紫外光，将电路图案从掩模投影到涂有光刻胶的晶圆上；湿法和干法刻蚀将特征尺寸缩小至2-3纳米。掺杂形成p型和n型区域，构成CMOS晶体管对，通过调节栅极电压实现状态切换。多层金属互连层在数十亿器件间路由信号。"
    },
    history: {
      en: "The bipolar transistor arrived in 1947; the integrated circuit in 1958. Intel's 4004 (1971) put 2,300 transistors on a single die. Moore's 1965 observation — transistor count doubles roughly every two years — became a self-fulfilling industry roadmap. The shift from NMOS to CMOS in the 1980s slashed power; extreme-UV lithography from 2019 pushed nodes below 7 nm.",
      zh: "双极型晶体管于1947年问世，集成电路于1958年诞生。英特尔4004（1971年）在单个裸片上集成了2300个晶体管。摩尔1965年的观察——晶体管数量大约每两年翻一番——成为行业自我实现的路线图。1980年代从NMOS向CMOS的转变大幅降低了功耗；2019年起的极紫外光刻将节点推进到7纳米以下。"
    },
    current: {
      en: "TSMC and Samsung produce volume wafers at 3 nm; gate-all-around nanosheet transistors are entering production at 2 nm. High-bandwidth memory stacks die-to-die using through-silicon vias. AI accelerators (Nvidia H100, Google TPUv5) now consume the majority of advanced-node wafer starts. Power delivery and heat removal are the dominant design constraints.",
      zh: "台积电和三星已实现3纳米量产；环绕栅纳米片晶体管正在2纳米节点进入量产。高带宽存储器通过硅通孔实现裸片间堆叠。AI加速器（英伟达H100、谷歌TPUv5）目前消耗了先进节点晶圆产能的大部分。电源输送和散热是主导设计约束。"
    },
    future: {
      en: "Angstrom-scale CFET and 3D monolithic integration will continue node scaling into the early 2030s. Beyond silicon, III-V compounds, 2D materials (MoS2), and photonic co-integration offer new switching mechanisms. Chiplet disaggregation and heterogeneous integration via advanced packaging will reshape the economics of the die.",
      zh: "埃级CFET和三维单片集成将把节点缩放延续至2030年代初。超越硅之后，III-V族化合物、二维材料（MoS2）和光子协同集成提供了新的开关机制。小芯片解耦与先进封装的异构集成将重塑裸片经济学。"
    },
    relationships: [
      "semiconductor-civilization-engine",
      "ai-engine",
      "materials-engine",
      "quantum-engine",
      "energy-revolution-engine",
      "information-engine"
    ]
  },

  "semiconductor-civilization-engine": {
    tagline: {
      en: "The global fab supply chain is the most concentrated critical infrastructure in human history.",
      zh: "全球晶圆代工供应链，是人类历史上最集中的关键基础设施。"
    },
    whatIs: {
      en: "The semiconductor civilization engine encompasses the entire supply chain — from sand to system — that delivers chips: materials refining, equipment manufacturing, wafer fabrication, design IP, EDA tools, OSAT packaging, and the geopolitical governance structures that route all of the above. It is a trillion-dollar annual industry on which every digital system depends.",
      zh: "半导体文明引擎涵盖从沙子到系统的完整供应链：材料提炼、设备制造、晶圆代工、设计IP、EDA工具、OSAT封装，以及协调上述一切的地缘政治治理结构。这是一个年产值逾万亿美元的产业，所有数字系统都依赖于此。"
    },
    whyExists: {
      en: "No single nation or firm can economically replicate the entire semiconductor stack. Physics and economics jointly favor geographic specialization: the Netherlands produces EUV scanners, Japan dominates photoresist and specialty gases, Taiwan leads logic foundry, South Korea leads memory. The result is a brittle, interdependent global network.",
      zh: "没有任何单一国家或企业能在经济上复制整条半导体栈。物理规律与经济逻辑共同推动了地域专业化：荷兰生产极紫外光刻机，日本主导光刻胶和特种气体，台湾领导逻辑代工，韩国领导存储器。其结果是一个脆弱而高度相互依赖的全球网络。"
    },
    howWorks: {
      en: "ASML EUV scanners (the only global source) expose wafers at 13.5 nm wavelength using laser-driven tin-plasma light sources and multi-layer mirrors achieving NA of 0.33-0.55. TSMC operates fabs with ISO-class-1 cleanrooms, thousands of process steps, and yields measured in defects-per-square-centimeter. Design houses use EDA software from Synopsys and Cadence to synthesize RTL into foundry-specific cell libraries.",
      zh: "ASML极紫外光刻机（全球唯一来源）利用激光驱动的锡等离子体光源和多层反射镜，在数值孔径0.33-0.55的条件下，以13.5纳米波长曝光晶圆。台积电运营ISO一级洁净室晶圆厂，经历数千道工序，以每平方厘米缺陷数衡量良率。设计公司使用新思科技和楷登电子的EDA软件，将RTL综合为代工厂专用的标准单元库。"
    },
    history: {
      en: "Fairchild and Texas Instruments pioneered planar IC manufacturing in the 1960s. US dominance eroded as Japan captured DRAM in the 1980s and South Korea recaptured it by the 1990s. Taiwan Semiconductor Manufacturing Company, founded 1987, created the pure-play foundry model, enabling fabless design. ASML's EUV program, launched in the 1990s, took 20 years and billions of euros before first-light commercial insertion in 2019.",
      zh: "仙童半导体和德州仪器在1960年代开创了平面IC制造。随着日本在1980年代占领DRAM市场，美国主导地位逐渐式微，韩国在1990年代重夺市场。台积电1987年成立，开创了纯代工模式，使无晶圆厂设计成为可能。ASML的极紫外项目始于1990年代，耗时20年、投入数十亿欧元，于2019年实现首次商业量产。"
    },
    current: {
      en: "US export controls enacted in 2022-2024 restrict advanced-node equipment and EDA tools to China, triggering a global industrial-policy arms race: the CHIPS Act ($52 bn), EU Chips Act, Japan revival subsidies, and a $150 bn+ Chinese domestic push. TSMC N3 and N2 nodes remain the frontier; Intel and Samsung are rebuilding advanced-process competitiveness through 2026.",
      zh: "2022-2024年实施的美国出口管制限制了先进节点设备和EDA工具对华出口，引发全球产业政策军备竞赛：《芯片与科学法案》（520亿美元）、欧洲芯片法案、日本复兴补贴，以及中国逾1500亿美元的自主化推进。台积电N3和N2节点仍是前沿；英特尔和三星正在2026年前重建先进工艺竞争力。"
    },
    future: {
      en: "High-NA EUV (NA 0.55) will enable sub-2 nm patterning from the late 2020s. The US, EU, and Japan are attempting to re-shore at least one full-stack node. China is projected to close the gap to 5-7 nm domestically by the late 2020s under sanctions pressure. Chiplet ecosystems and UCIe interconnect standards may partially decouple design from leading-edge fab access.",
      zh: "高数值孔径极紫外（NA 0.55）将在2020年代末实现2纳米以下的图案化。美国、欧盟和日本正试图在本土重建至少一条完整节点供应链。在制裁压力下，中国预计在2020年代末自主实现5-7纳米。小芯片生态系统和UCIe互连标准或将设计与领先代工访问权部分解耦。"
    },
    relationships: [
      "chip-engine",
      "ai-engine",
      "materials-engine",
      "energy-revolution-engine",
      "planetary-operations-engine",
      "digital-nation-engine"
    ]
  },

  "autonomous-mobility-engine": {
    tagline: {
      en: "Self-driving systems replace human reaction with continuous sensor-fused probabilistic inference.",
      zh: "自动驾驶系统以连续的传感融合概率推断，取代人类的反应判断。"
    },
    whatIs: {
      en: "Autonomous mobility encompasses the perception, prediction, planning, and actuation stack that enables vehicles to navigate complex environments without human input. The system spans robotaxis, highway autopilots, autonomous trucking, and last-mile delivery robots — each with distinct speed, environment, and safety-critical requirements.",
      zh: "自动驾驶涵盖感知、预测、规划与执行的完整技术栈，使车辆无需人工干预即可在复杂环境中行驶。该系统横跨无人出租车、高速公路自动驾驶仪、自动驾驶卡车和末端配送机器人，各有不同的速度、环境和安全关键需求。"
    },
    whyExists: {
      en: "Human drivers cause 94 percent of serious road crashes; the global toll exceeds 1.35 million deaths annually. Autonomous systems promise to eliminate most of that risk while also enabling more efficient road utilization, extended mobility for non-drivers, and continuous-operation freight logistics.",
      zh: "人类驾驶员造成了94%的严重道路事故；全球每年死亡人数超过135万。自动驾驶系统有望消除大部分风险，同时提升道路利用效率、为无驾驶能力人群提供出行服务，并实现持续运营的货运物流。"
    },
    howWorks: {
      en: "Camera arrays, LiDAR point clouds, and radar returns are fused into a real-time 3D occupancy map. A neural perception stack classifies objects and estimates their trajectories; a prediction module models agent intent. A motion-planning layer — typically sampling-based or learned — generates a trajectory that satisfies safety constraints. Drive-by-wire systems execute throttle, brake, and steer commands at millisecond latency.",
      zh: "摄像头阵列、激光雷达点云和雷达回波融合成实时三维占据栅格地图。神经感知栈对物体进行分类并估计其轨迹；预测模块对交通参与者意图建模。运动规划层——通常基于采样或学习——生成满足安全约束的轨迹。线控驾驶系统以毫秒级延迟执行油门、制动和转向指令。"
    },
    history: {
      en: "DARPA Urban Challenge (2007) demonstrated the feasibility of autonomous urban driving. Google launched its self-driving car project in 2009, spun out as Waymo in 2016. Tesla Autopilot's 2014 ADAS deployment reached millions of vehicles, generating vast real-world data. Uber ATG, GM Cruise, and Aurora followed. Numerous high-profile crashes led to tightened NHTSA and NTSB oversight from 2018 onward.",
      zh: "DARPA城市挑战赛（2007年）验证了城市自动驾驶的可行性。谷歌于2009年启动自动驾驶汽车项目，2016年拆分为Waymo。特斯拉2014年部署的Autopilot辅助驾驶覆盖数百万辆汽车，积累了海量真实道路数据。Uber ATG、通用Cruise和Aurora相继跟进。多起高关注度事故促使NHTSA和NTSB自2018年起加强监管。"
    },
    current: {
      en: "Waymo operates commercial driverless robotaxi service in San Francisco and Phoenix at scale, logging millions of paid rides. Zoox is building a purpose-built bidirectional robotaxi. Tesla FSD v12 uses end-to-end neural networks trained on video from 5 million cars. Autonomous trucking (Aurora, Kodiak) is entering commercial long-haul operations on select US corridors. China (Baidu Apollo, Pony.ai) operates large robotaxi fleets in Wuhan, Beijing, and Guangzhou.",
      zh: "Waymo在旧金山和凤凰城规模化运营商业无人驾驶出租车服务，已完成数百万次付费出行。Zoox正在打造专用双向无人驾驶出租车。特斯拉FSD v12采用端到端神经网络，以500万辆汽车的视频数据训练。自动驾驶卡车（Aurora、Kodiak）正在美国部分走廊进入商业长途运营。中国（百度Apollo、小马智行）在武汉、北京和广州运营大型无人出租车队。"
    },
    future: {
      en: "Level 4 autonomy will expand from geo-fenced urban zones to mixed-highway networks through the late 2020s. Affordable solid-state LiDAR and commodity compute will drive down sensor-suite costs below $1,000. The economic disruption for trucking (3.5 million US drivers) and ride-hailing is projected to materialize in the 2030s. Fully driverless level 5 in unstructured environments remains an open research problem.",
      zh: "L4级自动驾驶将在2020年代末从地理围栏城区扩展至混合高速路网。经济型固态激光雷达和商用计算将推动传感器套件成本降至1000美元以下。对卡车运输（350万名美国司机）和网约车行业的经济冲击预计将在2030年代显现。在非结构化环境中的完全无人驾驶L5级仍是开放的研究难题。"
    },
    relationships: [
      "humanoid-robotics-engine",
      "ai-engine",
      "chip-engine",
      "materials-engine",
      "energy-revolution-engine",
      "world-model-engine"
    ]
  },

  "humanoid-robotics-engine": {
    tagline: {
      en: "A general-purpose body that can operate human tools in human spaces redefines labor economics.",
      zh: "能在人类空间中操作人类工具的通用机体，将重新定义劳动经济学。"
    },
    whatIs: {
      en: "Humanoid robotics combines bipedal locomotion, dexterous manipulation, multi-modal sensing, and foundation-model reasoning to produce machines that can perform diverse physical tasks in environments designed for humans. The humanoid form factor matters because it can inherit existing infrastructure — factories, vehicles, homes — without redesigning that infrastructure.",
      zh: "人形机器人融合双足运动、灵巧操控、多模态感知与基础模型推理，制造出能在为人类设计的环境中执行多样物理任务的机器。人形形态至关重要，因为它可以继承现有基础设施——工厂、交通工具、家居——而无需重新设计这些环境。"
    },
    whyExists: {
      en: "Labor shortages in manufacturing, logistics, elder care, and hazardous environments create demand for flexible physical agents. A robot that can operate a forklift, assemble electronics, and carry a patient shares infrastructure costs across tasks in a way that specialized automation cannot. The AI capability jump of 2022-2024 made real-time task understanding plausible for the first time.",
      zh: "制造业、物流、老年护理和危险环境中的劳动力短缺，催生了对灵活物理代理的需求。能操作叉车、组装电子产品并搬运患者的机器人，能以专用自动化无法实现的方式跨任务共享基础设施成本。2022-2024年AI能力的跃升，使实时任务理解首次成为可能。"
    },
    howWorks: {
      en: "Bipedal balance relies on whole-body model-predictive control or reinforcement-learned locomotion policies that stabilize center-of-mass trajectories under perturbation. Dexterous hands use tendon-driven or direct-drive actuators with high-bandwidth torque sensing. A vision-language-action (VLA) model processes camera and proprioceptive streams to generate motor primitives. Sim-to-real transfer trains policies in physics simulation before deployment.",
      zh: "双足平衡依赖于全身模型预测控制或强化学习运动策略，在扰动下稳定质心轨迹。灵巧手采用腱驱动或直驱执行器，配以高带宽力矩传感。视觉-语言-动作（VLA）模型处理摄像头和本体感受数据流，生成运动原语。仿真到现实的迁移在物理仿真中训练策略后再部署。"
    },
    history: {
      en: "Honda ASIMO (2000) demonstrated controlled humanoid walking. Boston Dynamics Atlas introduced dynamic acrobatics in the 2010s. The transformer wave enabled large-scale imitation learning from video; Google DeepMind RT-2 (2023) showed vision-language policies generalizing to novel objects. Tesla Optimus, Figure AI, and Agility Robotics Digit began production-scale programs in 2023-2024.",
      zh: "本田ASIMO（2000年）展示了受控双足行走。波士顿动力Atlas在2010年代引入了动态杂技。Transformer浪潮使基于视频的大规模模仿学习成为可能；谷歌DeepMind RT-2（2023年）展示了视觉-语言策略对新物体的泛化。特斯拉Optimus、Figure AI和Agility Robotics Digit于2023-2024年启动了量产规模计划。"
    },
    current: {
      en: "As of mid-2020s, Boston Dynamics Spot and Stretch are in commercial deployment; Atlas (humanoid) is in beta testing at Hyundai. Tesla Optimus Gen 2 performs factory assembly tasks under human supervision. Figure 02 and Apptronik Apollo are in pilot programs with BMW and NASA. China's Unitree H1 and UBTECH Walker S are active in logistics pilots. No humanoid yet operates fully autonomously at commercial scale.",
      zh: "截至2020年代中期，波士顿动力Spot和Stretch已商业部署；Atlas（人形）正在现代汽车进行Beta测试。特斯拉Optimus第二代在人类监督下执行工厂装配任务。Figure 02和Apptronik Apollo正在宝马和NASA进行试点。中国的宇树H1和优必选Walker S活跃于物流试点。目前尚无人形机器人在商业规模上完全自主运行。"
    },
    future: {
      en: "Cost-learning curves suggest humanoid platforms could fall below $20,000 by the early 2030s as actuator and compute costs normalize. Widespread deployment in manufacturing and logistics could absorb the equivalent of tens of millions of labor-hours annually by 2035. The hardest challenge remains robust dexterity in unstructured environments — fine manipulation failure rates are still orders of magnitude above human performance.",
      zh: "成本学习曲线显示，随着执行器和计算成本趋于正常，人形平台价格可能在2030年代初降至2万美元以下。到2035年，在制造业和物流业的广泛部署每年可吸收相当于数千万工时的劳动。最难的挑战仍是非结构化环境中的鲁棒灵巧操作——精细操作失败率仍比人类高出数个数量级。"
    },
    relationships: [
      "autonomous-mobility-engine",
      "ai-engine",
      "agent-civilization-engine",
      "reinforcement-learning-engine",
      "materials-engine",
      "chip-engine"
    ]
  },

  "additive-manufacturing-engine": {
    tagline: {
      en: "Layer-by-layer deposition converts digital geometry directly into physical structure, collapsing the design-to-part cycle.",
      zh: "逐层沉积将数字几何直接转化为物理结构，压缩了从设计到零件的整个周期。"
    },
    whatIs: {
      en: "Additive manufacturing (3D printing) is a family of processes that build objects by selectively depositing or solidifying material layer by layer from a digital model. It encompasses fused deposition modeling, selective laser sintering/melting, stereolithography, binder jetting, directed energy deposition, and bioprinting — each suited to different materials, resolutions, and production volumes.",
      zh: "增材制造（3D打印）是一系列工艺的总称，通过从数字模型逐层选择性沉积或固化材料来构建物体。它涵盖熔融沉积成型、选择性激光烧结/熔化、立体光刻、粘结剂喷射、定向能量沉积和生物打印——每种工艺适用于不同的材料、分辨率和生产量。"
    },
    whyExists: {
      en: "Subtractive manufacturing removes material from stock, generating waste and limiting geometric complexity. Additive processes enable internal lattices, conformal cooling channels, and patient-specific geometries that are impossible to machine. For low-volume, high-complexity parts — aerospace brackets, surgical implants, custom consumer goods — additive is economically and geometrically superior.",
      zh: "减材制造从原料中去除材料，产生废料并限制几何复杂度。增材工艺能实现内部点阵、共形冷却通道和患者定制几何，这些都是机加工无法实现的。对于小批量、高复杂度零件——航空支架、外科植入物、定制消费品——增材制造在经济性和几何能力上均占优势。"
    },
    howWorks: {
      en: "In selective laser melting (SLM), a fiber laser fuses metal powder (Ti-6Al-4V, Inconel, stainless steel) in an inert-gas build chamber, scanning each layer from a CAD-sliced cross-section at micron-level precision. In stereolithography (SLA), a UV laser or LCD masks cure photopolymer resin layer by layer. Bioprinting uses pneumatic extrusion or inkjet heads to deposit cell-laden hydrogels that self-organize into tissue architectures.",
      zh: "在选择性激光熔化（SLM）中，光纤激光器在惰性气体构建腔中熔化金属粉末（Ti-6Al-4V、因康镍合金、不锈钢），按CAD切片截面逐层扫描，精度达微米级。在立体光刻（SLA）中，紫外激光或LCD掩模逐层固化光聚合物树脂。生物打印使用气动挤出或喷墨头沉积含细胞水凝胶，自组织成组织架构。"
    },
    history: {
      en: "Chuck Hull patented stereolithography in 1986; 3D Systems and Stratasys commercialized FDM and SLA through the 1990s. GE Aviation adopted direct metal laser melting for jet-engine fuel nozzles in 2016, legitimizing aerospace AM. The RepRap open-source movement (2005) democratized desktop FDM. Bioprinting of vascularized ear cartilage structures reached laboratory demonstration around 2022.",
      zh: "Chuck Hull于1986年申请了立体光刻专利；3D Systems和Stratasys在1990年代将FDM和SLA商业化。通用航空于2016年将直接金属激光熔化应用于喷气发动机燃油喷嘴，使航空AM合法化。RepRap开源运动（2005年）普及了桌面FDM。血管化耳软骨结构的生物打印约于2022年实现实验室演示。"
    },
    current: {
      en: "Industrial metal AM (SLM Solutions, EOS, Trumpf, GE Additive) produces certified aerospace and medical parts at scale. Desktop resin and FDM printers ship millions of units annually. Relativity Space and Rocket Lab use large-scale metal printing for rocket structures. 3D-printed houses using concrete extrusion are commercially available in the US, Europe, and China. Multi-material bioprinters from Organovo and Aspect Biosystems are entering organ-on-chip and drug-testing markets.",
      zh: "工业金属AM（SLM Solutions、EOS、通快、GE Additive）规模化生产经认证的航空和医疗零件。桌面树脂和FDM打印机每年出货数百万台。Relativity Space和Rocket Lab将大型金属打印用于火箭结构。使用混凝土挤出的3D打印房屋在美国、欧洲和中国已商业化。Organovo和Aspect Biosystems的多材料生物打印机正进入器官芯片和药物测试市场。"
    },
    future: {
      en: "Continuous liquid interface production (CLIP) and high-area rapid printing (HARP) are pushing photopolymer speeds toward injection-molding equivalence. AM-native alloy design — compositions optimized for layer-by-layer solidification — will exceed wrought properties for specific applications. In-space additive manufacturing using regolith feedstock is a long-term enabler of off-Earth construction.",
      zh: "连续液体界面生产（CLIP）和大面积快速打印（HARP）正在将光聚合物速度推向注塑成型的等效水平。AM原生合金设计——针对逐层凝固优化的成分——将在特定应用中超越锻造性能。利用月壤原料的太空增材制造是地球以外建造的长期使能技术。"
    },
    relationships: [
      "materials-engine",
      "space-industry-engine",
      "health-engine",
      "gene-editing-engine",
      "product-engine",
      "energy-revolution-engine"
    ]
  },

  "materials-engine": {
    tagline: {
      en: "Every technology is ultimately a materials problem: properties emerge from structure, and structure is now designable.",
      zh: "每一项技术归根结底都是材料问题：性能源于结构，而结构现在已可设计。"
    },
    whatIs: {
      en: "The materials engine encompasses the discovery, synthesis, characterization, and deployment of solid-state matter engineered for specific functional properties — mechanical strength, electrical conductivity, optical transparency, thermal stability, magnetic response, or biocompatibility. It spans metals, ceramics, polymers, composites, semiconductors, biomaterials, and emergent 2D and metamaterial families.",
      zh: "材料引擎涵盖固态物质的发现、合成、表征和部署，这些物质被设计用于特定功能特性——机械强度、电导率、光学透明度、热稳定性、磁响应或生物相容性。它横跨金属、陶瓷、聚合物、复合材料、半导体、生物材料，以及新兴的二维材料和超材料家族。"
    },
    whyExists: {
      en: "Physical systems are limited by the properties of available materials. Turbine efficiency is bounded by blade alloy temperature tolerance; battery energy density by electrode electrochemistry; chip density by dielectric and conductor properties. Materials discovery unlocks entire technology families — graphene enabled 2D electronics; lithium nickel manganese cobalt oxide enabled electric vehicles.",
      zh: "物理系统受限于可用材料的性能。涡轮效率受叶片合金耐温度的限制；电池能量密度受电极电化学的限制；芯片密度受介电和导体性能的限制。材料发现开启了整个技术家族——石墨烯开启了二维电子学；锂镍锰钴氧化物开启了电动汽车。"
    },
    howWorks: {
      en: "Density-functional theory (DFT) computes electronic structure from quantum mechanics, predicting formation energies, band gaps, and elastic moduli before synthesis. High-throughput combinatorial synthesis sweeps composition and process-parameter space robotically. Characterization with synchrotron X-ray diffraction, electron microscopy (STEM/EELS), and atom-probe tomography resolves structure at atomic resolution. Machine-learning interatomic potentials (MLIPs) accelerate atomistic simulation by orders of magnitude over DFT.",
      zh: "密度泛函理论（DFT）从量子力学计算电子结构，在合成前预测形成能、带隙和弹性模量。高通量组合合成以机器人方式扫描成分和工艺参数空间。同步辐射X射线衍射、电子显微镜（STEM/EELS）和原子探针层析表征以原子分辨率解析结构。机器学习原子间势（MLIP）将原子模拟速度比DFT提升数个数量级。"
    },
    history: {
      en: "The Bronze Age and Iron Age were defined by smelting breakthroughs. Bakelite (1907) opened synthetic polymers; nylon (1935) showed designed molecular architecture. Silicon transistors (1947) and III-V semiconductors (1960s) drove microelectronics. Carbon fiber composites entered aerospace in the 1970s; high-temperature superconductors were discovered in 1986. Graphene isolated in 2004 launched the 2D materials era.",
      zh: "青铜时代和铁器时代由冶炼突破定义。胶木（1907年）开启了合成聚合物；尼龙（1935年）展示了分子结构的设计。硅晶体管（1947年）和III-V族半导体（1960年代）推动了微电子学。碳纤维复合材料在1970年代进入航空航天；高温超导体于1986年被发现。2004年分离的石墨烯开启了二维材料时代。"
    },
    current: {
      en: "Google DeepMind GNoME (2023) predicted 2.2 million stable crystal structures, the largest materials-discovery dataset ever generated. Solid-state electrolytes are within 3-5 years of commercial lithium batteries. High-entropy alloys with exceptional toughness-strength combinations are entering aerospace applications. Perovskite-silicon tandem solar cells exceeded 33 percent efficiency in laboratory settings in 2024.",
      zh: "谷歌DeepMind GNoME（2023年）预测了220万种稳定晶体结构，是迄今最大的材料发现数据集。固态电解质距商业化锂电池还有3-5年。具有优异韧强组合的高熵合金正进入航空航天应用。钙钛矿-硅叠层太阳能电池在2024年实验室测试中效率超过33%。"
    },
    future: {
      en: "AI-accelerated materials discovery will compress the lab-to-deployment cycle from decades to years. Room-temperature superconductors remain a transformative prize: confirmed discovery would enable lossless power grids, compact MRI, and viable magnetic fusion. Programmable matter — materials whose structure reconfigures on command — is an emerging research frontier enabled by soft robotics, MEMS, and active matter science.",
      zh: "AI加速的材料发现将把实验室到部署的周期从数十年压缩至数年。室温超导体仍是变革性突破的奖项：一旦确认发现，将使无损电网、紧凑型MRI和可行的磁约束聚变成为现实。可编程物质——结构可按指令重新配置的材料——是由软体机器人、MEMS和活性物质科学催生的新兴研究前沿。"
    },
    relationships: [
      "chip-engine",
      "energy-revolution-engine",
      "fusion-engine",
      "additive-manufacturing-engine",
      "quantum-engine",
      "matter-engine"
    ]
  },

  "energy-revolution-engine": {
    tagline: {
      en: "Solar photovoltaics and lithium-ion batteries are following semiconductor-style learning curves, making clean electrons cheaper than combustion.",
      zh: "太阳能光伏和锂离子电池正沿着半导体式的学习曲线发展，使清洁电力比燃烧更便宜。"
    },
    whatIs: {
      en: "The energy revolution engine encompasses the electrification of primary energy supply through solar PV, wind, grid-scale batteries, and long-distance HVDC transmission, displacing fossil combustion across electricity generation, transportation, and industrial heat. It is driven by technology learning curves, not policy mandates alone.",
      zh: "能源革命引擎涵盖通过太阳能光伏、风能、电网规模电池和长距离高压直流输电实现一次能源供应的电气化，在发电、交通运输和工业热能中取代化石燃烧。它由技术学习曲线驱动，而不仅仅是政策指令。"
    },
    whyExists: {
      en: "Fossil fuels concentrate ancient solar energy at the cost of CO2 release and geopolitical resource concentration. Every watt-hour of solar and wind energy is thermodynamically direct — no combustion, no Carnot limit on conversion from sunlight to electrons. Declining costs have made new solar and wind the cheapest source of new electricity in most markets since around 2020.",
      zh: "化石燃料以CO2排放和地缘政治资源集中为代价浓缩了古代太阳能。每瓦时太阳能和风能在热力学上是直接的——无需燃烧，从阳光到电子的转换没有卡诺极限。成本下降使新建太阳能和风能自约2020年起在大多数市场成为最便宜的新增电力来源。"
    },
    howWorks: {
      en: "Silicon solar cells exploit the photovoltaic effect: photons above the bandgap (1.1 eV for Si) excite electron-hole pairs that are separated by a p-n junction and collected as current. Single-junction Si cells are limited to ~29 percent (Shockley-Queisser), but tandem perovskite-Si cells can exceed 33 percent. Lithium-ion batteries store energy through reversible intercalation of Li+ ions in graphite anodes and layered-oxide cathodes, achieving 250-300 Wh/kg at cell level.",
      zh: "硅太阳能电池利用光伏效应：能量高于带隙（Si为1.1 eV）的光子激发电子-空穴对，由p-n结分离并收集为电流。单结硅电池效率上限约为29%（Shockley-Queisser极限），但钙钛矿-硅叠层电池可超过33%。锂离子电池通过Li+离子在石墨负极和层状氧化物正极中的可逆嵌入储存能量，在电芯层面实现250-300 Wh/kg。"
    },
    history: {
      en: "Bell Labs demonstrated the first practical silicon solar cell in 1954 at 6 percent efficiency. Oil shocks of the 1970s spurred PV and wind research. German feed-in tariffs and Spanish solar mandates in the 2000s drove first-generation scale-up. Chinese manufacturing scale-up after 2010 drove solar module costs down 90 percent in a decade. Tesla Gigafactory (2016) applied automotive manufacturing logic to battery packs.",
      zh: "贝尔实验室于1954年展示了效率6%的首个实用硅太阳能电池。1970年代的石油危机刺激了光伏和风能研究。2000年代德国上网电价和西班牙太阳能指令推动了第一代规模化。2010年后中国制造规模化使太阳能组件成本在十年内下降90%。特斯拉超级工厂（2016年）将汽车制造逻辑应用于电池组。"
    },
    current: {
      en: "Solar PV is being deployed at over 500 GW per year globally (2024); wind at over 120 GW. Grid-scale battery storage (LFP chemistry) is doubling installations annually. EV sales exceeded 14 million units in 2023, representing 18 percent of global new car sales. China produces roughly 80 percent of the world's solar panels and 75 percent of lithium-ion battery cells. US IRA and EU Green Deal subsidies are attempting to reshore supply chains.",
      zh: "太阳能光伏全球年部署量超过500 GW（2024年）；风能超过120 GW。电网规模电池储能（磷酸铁锂化学）装机容量每年翻番。2023年电动汽车销量超过1400万辆，占全球新车销量的18%。中国生产全球约80%的太阳能电池板和75%的锂离子电池。美国《通胀削减法案》和欧盟绿色协议补贴正试图回流供应链。"
    },
    future: {
      en: "Solid-state batteries promise 400-500 Wh/kg, enabling 1,000 km EV ranges and grid storage at $50/kWh. Green hydrogen via electrolysis will decarbonize steel, ammonia, and shipping in the 2030s. Long-duration storage (iron-air, flow batteries, compressed CO2) will close the renewable intermittency gap. By 2050, solar alone could supply the entire current global primary energy demand given sufficient storage and grid investment.",
      zh: "固态电池有望实现400-500 Wh/kg，使电动汽车续航达1000公里，电网储能成本降至50美元/千瓦时。电解制绿氢将在2030年代使钢铁、氨和航运脱碳。长时储能（铁-空气电池、液流电池、压缩CO2）将弥合可再生能源的间歇性缺口。在足够的储能和电网投资下，到2050年仅太阳能就能满足当前全球全部一次能源需求。"
    },
    relationships: [
      "fusion-engine",
      "carbon-capture-engine",
      "materials-engine",
      "energy-engine",
      "chip-engine",
      "planetary-operations-engine"
    ]
  },

  "fusion-engine": {
    tagline: {
      en: "Controlled hydrogen plasma at 100 million degrees reproduces stellar nucleosynthesis on Earth to generate net electricity.",
      zh: "在地球上将氢等离子体控制在1亿摄氏度，重现恒星核合成过程，以产生净电力。"
    },
    whatIs: {
      en: "Nuclear fusion is the process by which light nuclei — primarily deuterium and tritium isotopes of hydrogen — are forced together at extreme temperature and pressure to form helium, releasing energy from the mass deficit via E=mc2. A fusion power plant would confine this reaction long enough to extract net electrical energy from the plasma heat.",
      zh: "核聚变是指氢的轻核——主要是氘和氚同位素——在极端温度和压力下被迫聚合形成氦，通过E=mc2从质量亏损中释放能量的过程。聚变发电厂需要将这一反应维持足够长的时间，从等离子体热量中提取净电能。"
    },
    whyExists: {
      en: "A fusion power plant running on seawater-extracted deuterium and lithium-bred tritium would provide effectively limitless low-carbon baseload energy with no long-lived radioactive waste. The fuel supply is geographically uniform; proliferation risks are low compared to fission. These properties make fusion a long-sought but persistently deferred energy source.",
      zh: "以从海水中提取的氘和从锂增殖的氚为燃料的聚变发电厂，可提供近乎无限的低碳基荷能源，且无长期放射性废物。燃料供应地理分布均匀；与裂变相比，扩散风险较低。这些特性使聚变成为长期追求但持续推迟的能源。"
    },
    howWorks: {
      en: "Magnetic confinement fusion (tokamak, stellarator) uses powerful superconducting magnets to contain a plasma of deuterium-tritium ions at 100-150 million degrees Celsius in a toroidal vacuum vessel. Plasma must achieve the Lawson criterion — triple product of density, temperature, and confinement time — to achieve ignition. Inertial confinement fusion (NIF approach) uses 192 laser beams to compress a peppercorn-sized fuel pellet to 100x solid density, igniting a microsecond burn.",
      zh: "磁约束聚变（托卡马克、仿星器）使用强大的超导磁体，在环形真空室中将氘-氚离子等离子体维持在1-1.5亿摄氏度。等离子体必须达到劳森判据——密度、温度和约束时间的三乘积——才能实现点火。惯性约束聚变（NIF方案）使用192束激光将花椒粒大小的燃料靶丸压缩至固体密度的100倍，在微秒内点火燃烧。"
    },
    history: {
      en: "Lev Artsimovich built the first tokamak at Kurchatov Institute in 1958. JET in the UK achieved 16 MW of fusion power in 1997. ITER, a 35-nation international megaproject in southern France, began first-plasma preparations in the 2020s. The National Ignition Facility at Livermore achieved scientific ignition in December 2022 — the first laboratory fusion reaction to produce more energy than the laser energy absorbed by the target.",
      zh: "列夫·阿尔齐莫维奇于1958年在库尔恰托夫研究所建造了第一个托卡马克。英国JET于1997年实现16兆瓦聚变功率。国际热核实验堆（ITER）——一个位于法国南部的35国国际大科学工程——在2020年代开始了首次等离子体的准备工作。劳伦斯利弗莫尔国家点火装置于2022年12月实现科学点火——首次实验室聚变反应产生的能量超过了靶丸吸收的激光能量。"
    },
    current: {
      en: "ITER is under construction; first plasma is targeted for 2025, D-T operations for the early 2030s. Private fusion companies (Commonwealth Fusion Systems, TAE Technologies, Helion Energy, General Fusion) have raised over $6 billion cumulatively and target demonstration plants in the late 2020s. Commonwealth Fusion's SPARC tokamak using high-temperature superconducting (HTS) magnets is the most capital-advanced private program. Helion has a power-purchase agreement with Microsoft for electricity delivery by 2028.",
      zh: "ITER正在建设中；首次等离子体目标为2025年，氘-氚运行目标为2030年代初。私人聚变公司（Commonwealth Fusion Systems、TAE Technologies、Helion Energy、General Fusion）累计融资超过60亿美元，目标是在2020年代末建成示范工厂。使用高温超导（HTS）磁体的Commonwealth Fusion的SPARC托卡马克是资本最为先进的私人计划。Helion已与微软签订2028年前供电的购电协议。"
    },
    future: {
      en: "If any of the leading private programs succeeds on schedule, demonstration fusion electricity could arrive by 2030-2035. Commercial power plants at competitive levelized cost would follow by 2040-2050. Fusion is most valuable as a firm low-carbon source complementing variable renewables on a decarbonized grid. Fusion-fission hybrids could also breed tritium and transmute fission waste.",
      zh: "如果任何一个领先私人计划按计划成功，示范性聚变电力可能在2030-2035年间到来。具有竞争性平准化成本的商业发电站将在2040-2050年相继出现。在去碳化电网中，聚变作为补充可变可再生能源的坚强低碳电源最具价值。聚变-裂变混合堆还可增殖氚和嬗变裂变废料。"
    },
    relationships: [
      "energy-revolution-engine",
      "energy-engine",
      "materials-engine",
      "quantum-engine",
      "space-industry-engine",
      "entropy-engine"
    ]
  },

  "carbon-capture-engine": {
    tagline: {
      en: "Reversing the atmospheric carbon imbalance requires capturing CO2 faster than civilization currently emits it.",
      zh: "逆转大气碳失衡，需要以超过文明当前排放速度来捕获CO2。"
    },
    whatIs: {
      en: "Carbon capture encompasses biological, chemical, and geological processes that remove CO2 from either point-source flue gas (carbon capture and storage, CCS) or the open atmosphere (direct air capture, DAC). At scale, it forms the negative-emissions component of credible 1.5 degree climate pathways. Technologies range from aminosorbent solid-state DAC to ocean alkalinity enhancement to reforestation.",
      zh: "碳捕获涵盖从点源烟气（碳捕获与封存，CCS）或开放大气（直接空气捕获，DAC）中去除CO2的生物、化学和地质过程。规模化后，它构成可信1.5摄氏度气候路径中的负排放组成部分。技术从氨基吸附剂固态DAC到海洋碱度增强再到植树造林不等。"
    },
    whyExists: {
      en: "Residual emissions from cement, steel, aviation, and agriculture cannot feasibly reach zero by 2050 through efficiency and electrification alone. The IPCC AR6 synthesis report finds that most scenarios limiting warming below 2 degrees require removing 100-1,000 billion tonnes of CO2 cumulatively over the century. Carbon capture also enables carbon-neutral synthetic fuels and chemicals that preserve existing infrastructure.",
      zh: "来自水泥、钢铁、航空和农业的剩余排放，单靠效率提升和电气化在2050年前难以实现零排放。IPCC第六次评估综合报告发现，将升温限制在2摄氏度以下的大多数情景，需要在本世纪累计去除1000亿至1万亿吨CO2。碳捕获还能制造碳中性合成燃料和化学品，延续现有基础设施的使用。"
    },
    howWorks: {
      en: "Solid sorbent DAC (Climeworks, Carbon Engineering approach) passes ambient air over amine-functionalized solid sorbents at ambient temperature; the CO2-loaded sorbent is then heated to 80-120 degrees Celsius to release concentrated CO2, which is compressed and injected into basaltic rock for permanent mineralization. Liquid solvent DAC uses potassium hydroxide to scrub air at ambient conditions; regeneration requires high-temperature calcination at 900 degrees Celsius using natural gas or electric kilns.",
      zh: "固体吸附剂DAC（Climeworks、Carbon Engineering方案）在常温下将空气通过氨基功能化固体吸附剂；吸附CO2的吸附剂随后被加热至80-120摄氏度释放浓缩CO2，经压缩后注入玄武岩中永久矿化。液体溶剂DAC使用氢氧化钾在常温下洗涤空气；再生需要在900摄氏度下用天然气或电窑进行高温煅烧。"
    },
    history: {
      en: "Keeling Curve monitoring began in 1958, establishing the rising CO2 baseline. Post-combustion CCS was first demonstrated at commercial scale at the Sleipner natural-gas platform in Norway in 1996. Lackner proposed direct air capture as a concept in 1999. Carbon Engineering built a pilot DAC plant in British Columbia in 2015; Climeworks opened its first commercial DAC plant Orca in Iceland in 2021.",
      zh: "基林曲线监测始于1958年，确立了CO2上升基准。燃烧后CCS于1996年在挪威斯莱普纳天然气平台首次实现商业规模示范。Lackner于1999年提出直接空气捕获概念。Carbon Engineering于2015年在不列颠哥伦比亚省建立了试点DAC工厂；Climeworks于2021年在冰岛开放了首个商业DAC工厂Orca。"
    },
    current: {
      en: "Global CCS capacity (all industrial sources) stands at roughly 50 million tonnes CO2 per year in 2024, versus annual global emissions of 37 billion tonnes — a factor-of-700 gap. Climeworks Mammoth plant in Iceland (2024) captures 36,000 tonnes per year at roughly $1,000 per tonne. 1PointFive Stratos in Texas (2024) uses Carbon Engineering technology at similar scale. Cost reduction to under $100 per tonne by 2035 is considered necessary for deployment at gigatonne scale.",
      zh: "2024年全球CCS容量（所有工业来源）约为每年5000万吨CO2，而全球年排放量为370亿吨——相差700倍。Climeworks在冰岛的Mammoth工厂（2024年）每年捕获36000吨，成本约1000美元/吨。1PointFive在德克萨斯州的Stratos（2024年）使用Carbon Engineering技术实现类似规模。到2035年将成本降至100美元/吨以下被认为是实现十亿吨级规模部署的必要条件。"
    },
    future: {
      en: "Second-generation DAC using moisture-swing sorbents or electrochemical approaches could reduce energy requirements by 50-80 percent. Ocean-based approaches — alkalinity enhancement, kelp farming, ocean iron fertilization — could potentially scale faster and more cheaply than terrestrial DAC. The 45Q US tax credit and emerging voluntary carbon markets are establishing initial demand. By 2050, DAC must plausibly reach 1-10 gigatonnes per year to close Paris Agreement carbon budgets.",
      zh: "使用湿度摆动吸附剂或电化学方法的第二代DAC可将能耗降低50-80%。基于海洋的方法——碱度增强、海带养殖、海洋铁施肥——可能比陆地DAC扩展更快、成本更低。美国45Q税收抵免和新兴自愿碳市场正在建立初始需求。到2050年，DAC必须合理地达到每年10亿至100亿吨，以弥合《巴黎协定》碳预算。"
    },
    relationships: [
      "energy-revolution-engine",
      "energy-engine",
      "entropy-engine",
      "materials-engine",
      "planetary-operations-engine",
      "vertical-agriculture-engine"
    ]
  },

  "space-industry-engine": {
    tagline: {
      en: "Reusable rockets collapsed launch costs by 30x, converting space from a government monopoly into an industrial frontier.",
      zh: "可重复使用火箭将发射成本降低了30倍，将太空从政府垄断领域转变为工业前沿。"
    },
    whatIs: {
      en: "The space industry engine encompasses launch vehicles, satellite constellations, orbital stations, in-space logistics, and the emerging off-Earth resource and manufacturing economy. It is undergoing a structural shift from expendable government-procured rockets at $10,000-20,000 per kilogram to orbit, to partially or fully reusable commercial systems at $1,500-3,000 per kilogram and falling.",
      zh: "太空工业引擎涵盖运载火箭、卫星星座、轨道空间站、太空内物流，以及正在兴起的地球以外资源和制造经济体。它正在经历从一次性政府采购火箭（每公斤1-2万美元入轨成本）到部分或完全可重复使用商业系统（每公斤1500-3000美元且持续下降）的结构性转变。"
    },
    whyExists: {
      en: "Earth orbit provides unique vantage for communications, Earth observation, navigation, and science. Microgravity enables manufacturing of optical fiber, protein crystals, and semiconductor materials impossible to produce in gravity wells. The long-term vision — asteroid mining, lunar water-ice extraction, Mars settlement — motivates near-term infrastructure investment. Strategic defense and surveillance drives sovereign launch programs.",
      zh: "地球轨道为通信、对地观测、导航和科学提供了独特的有利位置。微重力使光纤、蛋白质晶体和重力井中无法生产的半导体材料的制造成为可能。长期愿景——小行星采矿、月球水冰开采、火星定居——激励着近期基础设施投资。战略防御和侦察驱动着主权发射计划。"
    },
    howWorks: {
      en: "A rocket converts chemical propellant energy into kinetic energy to achieve orbital velocity (~7.8 km/s for LEO). Falcon 9 reuses its first stage by executing a propulsive vertical landing; Starship uses full-stack reusability with methane-oxygen (Raptor) engines rated for hundreds of flights. Satellite constellations (Starlink, OneWeb) use phased-array electronically steered antennas and inter-satellite laser links to provide global broadband at low latency from LEO altitudes of 350-600 km.",
      zh: "火箭将化学推进剂能量转化为动能，以达到轨道速度（近地轨道约7.8 km/s）。猎鹰9号通过执行推进式垂直着陆来重复使用一级；星舰使用甲烷-氧气（猛禽）发动机实现全级重复使用，设计寿命达数百次飞行。卫星星座（星链、OneWeb）使用相控阵电子转向天线和星间激光链路，在350-600公里的近地轨道高度提供低延迟全球宽带。"
    },
    history: {
      en: "Sputnik (1957) opened the space age; Apollo 11 (1969) marked peak state-driven ambition. The Space Shuttle (1981-2011) demonstrated reusability at high cost and operational complexity. SpaceX Falcon 9 first-stage landing in 2015 was the decisive commercial turning point. Starlink launched its first batch in 2019 and reached 6 million subscribers by 2024. The Commercial Crew program returned human launch to US soil in 2020.",
      zh: "斯普特尼克（1957年）开启了太空时代；阿波罗11号（1969年）标志着国家主导雄心的顶峰。航天飞机（1981-2011年）以高成本和运营复杂度展示了可重复使用性。2015年SpaceX猎鹰9号一级着陆是决定性的商业转折点。星链于2019年发射首批卫星，2024年达到600万用户。商业乘员计划于2020年将载人发射重新带回美国本土。"
    },
    current: {
      en: "SpaceX dominates global launch, flying over 90 missions per year with Falcon 9/Heavy and beginning Starship flight tests. Starlink provides broadband to over 6 million subscribers across 100 countries. Amazon Kuiper and China SatNet are building competing LEO constellations. The Artemis program is returning humans to lunar orbit; Gateway station is in development. Rocket Lab Electron serves the small-sat market; ISRO PSLV and the emerging New Space sector in India, UAE, and Japan are expanding access.",
      zh: "SpaceX主导全球发射市场，猎鹰9号/重型猎鹰每年执行超过90次任务，星舰飞行测试已启动。星链向100多个国家的600多万用户提供宽带服务。亚马逊柯伊伯和中国卫星网络正在建设竞争性近地轨道星座。阿尔忒弥斯计划正在将人类送回月球轨道；月球门户空间站正在开发中。火箭实验室电子号服务于小卫星市场；印度、阿联酋和日本的ISRO PSLV和新兴新太空部门正在扩大进入渠道。"
    },
    future: {
      en: "Starship at full reusability could reduce launch costs to below $100 per kilogram, enabling industrial-scale orbital manufacturing and lunar/Mars logistics. Cislunar economy — fuel depots, regolith processing, helium-3 prospecting — could emerge in the 2030s-2040s. Space solar power (collecting sunlight 24/7 in GEO and beaming to Earth) is technically feasible and being actively studied by ESA, JAXA, and China. The strategic rivalry between US, China, and emerging actors will shape access to orbital and lunar assets through international governance frameworks.",
      zh: "星舰实现完全可重复使用后，发射成本可能降至每公斤100美元以下，使工业规模的轨道制造和月球/火星物流成为可能。顺月轨道经济体——燃料补给站、月壤加工、氦-3勘探——可能在2030-2040年代涌现。太空太阳能（在地球静止轨道全天候收集太阳光并向地球传输）在技术上可行，欧空局、JAXA和中国正在积极研究。美国、中国和新兴参与者之间的战略竞争，将通过国际治理框架塑造对轨道和月球资产的准入。"
    },
    relationships: [
      "space-colonization-engine",
      "energy-revolution-engine",
      "materials-engine",
      "additive-manufacturing-engine",
      "fusion-engine",
      "planetary-operations-engine"
    ]
  }
};
