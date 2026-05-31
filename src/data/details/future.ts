import { DetailMap } from "../types";

export const futureDetails: DetailMap = {

  "space-colonization-engine": {
    tagline: {
      en: "Life's next migration: from one biosphere to many.",
      zh: "生命的下一次迁徙：从单一生物圈走向多元。",
    },
    whatIs: {
      en: "Space colonization is the long-run project of establishing self-sustaining human (and eventually posthuman) presences beyond Earth — on the Moon, Mars, asteroids, and ultimately other star systems. It encompasses life-support engineering, in-situ resource utilization (ISRU), governance of extraterrestrial settlements, and the long-arc question of whether intelligence becomes a multi-planetary, then multi-stellar, phenomenon.",
      zh: "太空殖民是在地球之外——月球、火星、小行星乃至其他恒星系——建立可自我维持的人类（乃至后人类）存在的长期项目。它涵盖生命维持工程、原位资源利用（ISRU）、地外定居点治理，以及智能是否最终成为多行星乃至多星际现象这一宏观命题。",
    },
    whyExists: {
      en: "A single-planet civilization is existentially fragile: one large impactor, supervolcano, or civilizational failure mode erases the entire experiment. Spreading life and intelligence across multiple gravity wells converts a single point of failure into a distributed, resilient network. Beyond insurance, colonization opens access to near-unlimited material and energy resources, potentially removing the zero-sum constraints that have driven most of human conflict.",
      zh: "单一行星文明在存亡层面极为脆弱：一次大型撞击、超级火山爆发或文明崩溃就能终结整个实验。将生命与智能扩散到多个引力井，把单点故障转化为分布式韧性网络。除了保险价值，殖民还开放了近乎无限的物质与能源资源，有望消除驱动人类大多数冲突的零和约束。",
    },
    howWorks: {
      en: "The near-term path runs through orbital infrastructure (ISS successors, Gateway), then permanently crewed lunar bases using regolith-derived oxygen and water-ice from polar craters, then Mars settlements relying on ISRU propellant production (Sabatier reaction converting CO2 + H2 into methane). Closed-loop life-support systems must recycle air, water, and food with very high fidelity; current ISS water recovery is around 93% and improving. Self-sufficiency — the threshold at which a colony no longer depends on Earth resupply — requires full local food production and industrial manufacturing, which remains decades away even under optimistic assumptions.",
      zh: "近期路径经由轨道基础设施（ISS后继站、门户站），进而到利用月壤提取氧气、从极地陨石坑冰层获取水的长期月球基地，再到依托ISRU推进剂生产（萨巴蒂埃反应：CO2+H2→甲烷）的火星定居点。封闭式生命维持系统须以极高效率循环空气、水和食物；目前国际空间站水回收率约为93%，仍在提升。自给自足——殖民地不再依赖地球补给的门槛——需要完整的本地食物生产与工业制造，即便在乐观预期下也还需数十年。",
    },
    history: {
      en: "Konstantin Tsiolkovsky (1903) first articulated the rocket equation and the vision of humanity as a spacefaring species. Hermann Oberth and the German Rocket Society refined propulsion theory in the 1920s. NASA's Apollo program (1969) proved lunar landing; subsequent decades stalled on cost and political will. The commercial turn — SpaceX reusable rockets since 2015, Blue Origin, Rocket Lab — has cut launch costs by roughly an order of magnitude and revived credible near-term timetables.",
      zh: "康斯坦丁·齐奥尔科夫斯基（1903年）最早推导火箭方程并阐述了人类成为航天物种的愿景。赫尔曼·奥伯特和德国火箭协会于20世纪20年代完善了推进理论。NASA阿波罗计划（1969年）验证了登月可行性；此后数十年因成本与政治意愿停滞不前。商业转型——SpaceX自2015年起的可复用火箭、蓝色起源、火箭实验室——将发射成本降低了约一个数量级，使近期时间表重新具备可信度。",
    },
    current: {
      en: "As of the mid-2020s, SpaceX Starship is the primary vehicle aimed at Mars; Artemis has returned humans to lunar orbit. Private space stations (Axiom, Starlab) are under development. No permanent off-Earth colony exists. The technical readiness level for closed-loop ISRU at Mars-relevant scale remains low (TRL 3-4).",
      zh: "截至2020年代中期，SpaceX星舰是瞄准火星的主要运载器；阿尔忒弥斯已将人类送回月球轨道。私人空间站（Axiom、Starlab）正在建设。目前尚无地外永久殖民地。火星规模封闭式ISRU的技术成熟度仍处于低位（TRL 3-4）。",
    },
    future: {
      en: "Mid-century projections include a permanent lunar base and the first crewed Mars landing; a self-sustaining Mars city is a century-scale project under any realistic estimate. Further out, O'Neill cylinders in the asteroid belt and eventually interstellar probes raise the question of whether intelligence eventually detaches from any single stellar system — a civilizational question as much as an engineering one.",
      zh: "中期预测包括本世纪中叶建立永久月球基地和首次载人登陆火星；自给自足的火星城市在任何现实估算下都是百年尺度的项目。更长远的O'尼尔旋转空间柱和星际探测器，提出了智能是否最终脱离任何单一恒星系的问题——这与其说是工程问题，不如说是一个文明级命题。",
    },
    relationships: [
      "space-industry-engine",
      "planetary-operations-engine",
      "vertical-agriculture-engine",
      "posthuman-civilization-engine",
      "fusion-engine",
      "civilization-os-engine",
    ],
  },

  "planetary-operations-engine": {
    tagline: {
      en: "Earth as a system to be consciously operated, not passively inhabited.",
      zh: "将地球视为需要被有意识运营的系统，而非被动栖居的场所。",
    },
    whatIs: {
      en: "Planetary operations is the discipline and practice of managing Earth-as-system: sensing, modeling, and actively steering planetary-scale processes including climate, nutrient cycles, biodiversity, ocean chemistry, and the energy and material flows of industrial civilization. It treats the planet as an object of deliberate engineering at civilizational scale, analogous to how a city is managed — except the system is vastly more complex and the feedback loops span centuries.",
      zh: "行星运营是将地球作为系统加以管理的学科与实践：感知、建模并主动调控气候、营养循环、生物多样性、海洋化学以及工业文明能源与物质流等行星尺度进程。它将地球视为文明规模有意工程的对象——类似城市管理，但系统复杂度远超城市，反馈回路横跨数个世纪。",
    },
    whyExists: {
      en: "Industrial civilization has inadvertently become a planetary-scale force — altering atmospheric composition, redirecting river systems, accelerating species extinction at rates comparable to mass extinction events. Planetary operations asks whether humanity can shift from unintentional planetary driver to intentional planetary steward without triggering catastrophic feedback loops, and what governance architecture that requires.",
      zh: "工业文明已在无意间成为行星级力量——改变大气成分、改道河流系统、以堪比大灭绝的速率加速物种灭绝。行星运营探问：人类能否在不触发灾难性反馈回路的情况下，从无意识的行星驱动者转型为有意识的行星管家？这又需要怎样的治理架构？",
    },
    howWorks: {
      en: "Planetary operations combines Earth-system science (climate models, biogeochemical cycle modeling), sensing infrastructure (satellite constellations, ocean buoy networks, atmospheric stations), and intervention capabilities ranging from emissions abatement to speculative geoengineering — stratospheric aerosol injection to reflect sunlight, ocean iron fertilization to draw down carbon, and managed ecosystem rewilding. The coordination layer is as important as the technical layer: planetary interventions have transboundary effects, requiring governance regimes that do not yet exist.",
      zh: "行星运营融合地球系统科学（气候模型、生物地球化学循环建模）、传感基础设施（卫星星座、海洋浮标网络、大气观测站）以及从减排到推测性地球工程的干预能力——平流层气溶胶注入以反射太阳光、海洋铁施肥以吸收碳、以及受控生态系统野化。协调层与技术层同等重要：行星干预具有跨境效应，需要尚不存在的治理框架。",
    },
    history: {
      en: "The concept crystallized in James Lovelock's Gaia hypothesis (1972), which cast Earth as a self-regulating system. The Club of Rome's 'Limits to Growth' (1972) introduced systems dynamics to planetary thinking. Earth-system science emerged in the 1980s-90s with institutions like NASA's Earth Observing System. The Anthropocene concept (Crutzen, 2000) named the era in which human activity is the dominant geological force. Serious geoengineering research began in the 2010s, with first outdoor field experiments still pending regulatory approval.",
      zh: "该概念在詹姆斯·洛夫洛克的盖亚假说（1972年）中逐步成形，该假说将地球描述为自我调节系统。罗马俱乐部的《增长的极限》（1972年）将系统动力学引入行星思维。地球系统科学于1980-90年代随NASA地球观测系统等机构兴起。人类世概念（克鲁岑，2000年）命名了人类活动成为主导地质力量的时代。认真的地球工程研究始于2010年代，首批户外实地试验仍待监管审批。",
    },
    current: {
      en: "The world operates an extensive Earth-observation infrastructure (Copernicus, Landsat, Argo floats) but lacks any mechanism for planetary-scale intervention governance. Carbon markets are fragmented. IPCC reports diagnose but cannot prescribe. Solar geoengineering research programs exist at Harvard, Oxford, and elsewhere but remain entirely pre-deployment.",
      zh: "当前世界拥有广泛的地球观测基础设施（哥白尼计划、陆地卫星、Argo浮标），但缺乏任何行星级干预治理机制。碳市场碎片化。IPCC报告能够诊断但无法开具处方。哈佛、牛津等机构的太阳地球工程研究项目存在，但完全处于部署前阶段。",
    },
    future: {
      en: "A mature planetary operations capability would require a real-time Earth digital twin, binding international agreements on intervention thresholds, and distributed sensing at sufficient resolution to attribute climate impacts to specific interventions. Whether humanity builds this before or after a major climate tipping point is crossed is one of the defining uncertainties of this century.",
      zh: "成熟的行星运营能力将需要实时地球数字孪生体、关于干预阈值的具有约束力的国际协议，以及足够分辨率的分布式传感系统，以将气候影响归因于特定干预措施。人类是在越过重大气候临界点之前还是之后建立这一能力，是本世纪最核心的不确定性之一。",
    },
    relationships: [
      "carbon-capture-engine",
      "space-colonization-engine",
      "vertical-agriculture-engine",
      "energy-revolution-engine",
      "civilization-os-engine",
      "democracy-engine",
    ],
  },

  "vertical-agriculture-engine": {
    tagline: {
      en: "Controlled-environment agriculture decouples food from weather, land, and season.",
      zh: "受控环境农业将食物生产从天气、土地与季节中解耦。",
    },
    whatIs: {
      en: "Vertical agriculture — or controlled-environment agriculture (CEA) more broadly — is the practice of growing food in stacked, climate-controlled indoor environments using artificial lighting, hydroponic or aeroponic nutrient delivery, and closed-loop water systems. By removing dependence on weather, arable land, and seasons, CEA enables food production at any latitude, in deserts, inside cities, and eventually in space habitats. The term covers a spectrum from LED-lit warehouse farms to automated robotic vertical towers to CRISPR-optimized cultivars bred for low-light efficiency.",
      zh: "垂直农业——或更广泛意义上的受控环境农业（CEA）——是在多层气候可控室内环境中，利用人工光照、水培或气培营养输送以及封闭式水循环系统种植食物的实践。通过消除对天气、可耕地和季节的依赖，CEA使食物生产能够在任何纬度——沙漠、城市内部乃至未来的太空栖息地——进行。该术语涵盖从LED仓库农场到自动化机器人垂直塔，再到为低光效率优化的CRISPR品种的整个谱系。",
    },
    whyExists: {
      en: "Conventional agriculture uses roughly 50% of habitable land, accounts for about 70% of freshwater withdrawals, and is acutely vulnerable to climate disruption. By 2050, feeding 9-10 billion people will require either vast land conversion (destroying remaining biodiversity) or a fundamental shift in food-production architecture. CEA can yield 50-100x more food per unit land area with 90-95% less water, while enabling year-round production anywhere — an attractive option for food-insecure regions and planetary-colonization scenarios alike.",
      zh: "传统农业占用约50%的宜居土地，约占淡水取用量的70%，且极易受到气候扰动的冲击。到2050年，养活90-100亿人要么需要大规模土地转换（摧毁剩余生物多样性），要么需要食物生产架构的根本性转变。CEA每单位土地面积产量可达传统农业的50-100倍，用水量减少90-95%，同时可在任何地点全年生产——对粮食不安全地区和行星殖民情景同样极具吸引力。",
    },
    howWorks: {
      en: "A vertical farm tightly controls the four primary inputs — light spectrum and photoperiod (tuned LED arrays delivering wavelengths matched to photosynthesis peaks), temperature and humidity, CO2 concentration (elevated to 1000-1500 ppm doubles yield in many crops), and nutrient solution composition. Hydroponic systems deliver nutrients directly to roots without soil; aeroponic systems mist roots in air, further reducing water use. Energy is the dominant cost: current LED systems consume 20-40 kWh per kilogram of leafy greens, making energy price the primary economic lever. Automation (seeding robots, computer vision for plant health monitoring, autonomous harvest) is reducing labor costs steadily.",
      zh: "垂直农场对四大核心输入实施精确控制：光谱与光周期（调谐LED阵列输出匹配光合作用峰值的波长）、温度与湿度、CO2浓度（提升至1000-1500 ppm可使许多作物产量翻倍），以及营养液成分。水培系统直接向根系输送养分，无需土壤；气培系统向空气中的根系喷雾，进一步减少用水。能源是主要成本：目前LED系统消耗20-40 kWh/kg叶菜，能源价格是首要经济杠杆。自动化（播种机器人、植物健康监测计算机视觉、自动收割）正在稳步降低劳动力成本。",
    },
    history: {
      en: "Greenhouse agriculture dates to 13th-century Italy; phytotrons (controlled-growth chambers) were developed in the 1940s at Caltech. The first commercial vertical farms appeared in Japan in the early 2000s post-Fukushima, driven by food-safety concerns. AeroFarms, Plenty, and Bowery Farming scaled US operations in the 2010s. Investor enthusiasm peaked around 2020-21 and was followed by consolidation as energy costs proved challenging at scale. The sector is now rationalizing around high-value crops (herbs, berries, leafy greens) while working to expand to staple crops.",
      zh: "温室农业可追溯至13世纪意大利；植物气候室（受控生长腔）于1940年代在加州理工学院开发。首批商业垂直农场于2000年代初在日本福岛事故后因食品安全考量而出现。AeroFarms、Plenty和Bowery Farming在2010年代扩大了美国业务。投资热情在2020-21年前后达到顶峰，随后因能源成本在规模化下颇具挑战而进入整合期。该行业目前正围绕高价值作物（香草、浆果、叶菜）进行理性重组，同时致力于向主粮作物扩展。",
    },
    current: {
      en: "Vertical farming is commercially viable for leafy greens and herbs at scale, with major facilities operating in the US, Japan, the Netherlands, and the UAE. Staple crops (wheat, rice) remain uneconomical under current energy prices. The key bottleneck is electricity cost: at $0.04/kWh, CEA wheat is competitive with field wheat; at $0.10/kWh, it is not. Fusion, advanced nuclear, or cheap solar-plus-storage could change this calculus decisively.",
      zh: "垂直农业在叶菜和香草规模化生产方面已具商业可行性，美国、日本、荷兰和阿联酋均有大型设施运营。在当前能源价格下，主粮（小麦、水稻）仍不具经济性。关键瓶颈是电力成本：$0.04/kWh时，CEA小麦与大田小麦具有竞争力；$0.10/kWh时则不然。核聚变、先进核能或廉价太阳能+储能或能决定性地改变这一算式。",
    },
    future: {
      en: "A mid-century scenario where cheap clean energy (fusion or advanced solar) drops electricity costs below $0.02/kWh could make vertical farms viable for staple grains, fundamentally restructuring global land use and potentially freeing hundreds of millions of hectares for rewilding. Space applications — closed-loop food production aboard long-duration spacecraft and on Mars — represent the ultimate test of the technology.",
      zh: "如果廉价清洁能源（核聚变或先进太阳能）在本世纪中叶将电力成本压至$0.02/kWh以下，垂直农场有望在主粮领域实现可行性，从根本上重构全球土地利用，并可能释放数亿公顷土地用于野化恢复。太空应用——长期航天器和火星上的封闭式食物生产——代表该技术的终极考验。",
    },
    relationships: [
      "planetary-operations-engine",
      "space-colonization-engine",
      "carbon-capture-engine",
      "gene-editing-engine",
      "energy-revolution-engine",
      "civilization-os-engine",
    ],
  },

  "posthuman-civilization-engine": {
    tagline: {
      en: "The civilization that emerges when biology is no longer the ceiling on mind.",
      zh: "当生物学不再是心智上限时，涌现出的那种文明。",
    },
    whatIs: {
      en: "Posthuman civilization refers to the social, cultural, and institutional forms that would emerge in a world where human cognitive and physical limits have been substantially transcended through genetic engineering, brain-computer interfaces, AI cognitive augmentation, or substrate-independent mind. It is distinct from AI civilization (machines without biological lineage) and from transhumanism as mere advocacy: it asks what governance, ethics, identity, and social organization look like when the basic parameters of human nature — lifespan, memory capacity, emotional architecture — are engineering variables.",
      zh: "后人类文明是指在通过基因工程、脑机接口、AI认知增强或基底无关心智使人类认知与身体极限得到根本性超越的世界中，将会涌现的社会、文化与制度形态。它不同于AI文明（无生物谱系的机器），也不同于作为单纯倡导的超人类主义：它探问当人类本性的基本参数——寿命、记忆容量、情感架构——成为工程变量时，治理、伦理、身份认同与社会组织将呈现何种面貌。",
    },
    whyExists: {
      en: "The convergence of AGI, advanced gene editing, brain-computer interfaces, and longevity biotechnology makes some form of posthuman transition plausible within this century under many forecasting frameworks. Understanding what that transition implies for civilization — not just for individuals — is essential for navigating it without catastrophic inequality, existential risk, or the disintegration of social contracts that human political institutions were designed to manage.",
      zh: "通用人工智能、先进基因编辑、脑机接口与长寿生物技术的汇聚，在多个预测框架下使某种形式的后人类转型在本世纪内具备可能性。理解这一转型对文明——而非仅对个体——的意义，对于在不引发灾难性不平等、生存风险或人类政治机构赖以运作的社会契约瓦解的情况下完成这一转型至关重要。",
    },
    howWorks: {
      en: "The posthuman transition does not have a single mechanism; it is the intersection of several independent trajectories. Gene editing (CRISPR and base editing) can in principle eliminate heritable disease and eventually augment cognitive traits if polygenic architecture is understood well enough — currently speculative for the latter. BCIs (Neuralink and competitors) aim to extend working memory and communication bandwidth. Cognitive-AI symbiosis (LLMs as prosthetic reasoning modules) is already reshaping the effective cognitive envelope of knowledge workers. Each path raises distinct governance challenges: germline editing affects unborn future persons, BCI raises privacy questions about thought itself, and AI augmentation concentrates cognitive advantage with those who can afford it.",
      zh: "后人类转型没有单一机制；它是多条独立轨迹的交汇。基因编辑（CRISPR与碱基编辑）理论上可消除遗传疾病，并在多基因架构被充分理解后最终增强认知特征——后者目前仍属推测。脑机接口（Neuralink及其竞争者）旨在扩展工作记忆与通信带宽。认知-AI共生（大语言模型作为辅助推理模块）已在重塑知识工作者的有效认知边界。每条路径都带来独特的治理挑战：种系编辑影响尚未出生的未来人，脑机接口引发关于思维本身的隐私问题，而AI增强则将认知优势集中于负担得起的人群。",
    },
    history: {
      en: "Julian Huxley coined 'transhumanism' in 1957. FM-2030 (F.M. Esfandiary) popularized radical life extension and identity fluidity in the 1970s-80s. Hans Moravec's 'Mind Children' (1988) articulated the mind-uploading path. Nick Bostrom and the Future of Humanity Institute systematized posthumanism as a rigorous academic field in the 2000s. The 2010s saw the first human germline edits (He Jiankui, 2018), the first Neuralink human implant (2024), and LLMs reaching near-professional cognitive performance.",
      zh: "朱利安·赫胥黎于1957年创造了\"超人类主义\"一词。FM-2030（F.M. Esfandiary）在1970-80年代普及了激进生命延长与身份流动性的理念。汉斯·莫拉维克的《心灵之子》（1988年）阐述了心智上传路径。尼克·波斯特罗姆与人类未来研究所在2000年代将后人类主义系统化为严谨的学术领域。2010年代见证了首次人类种系编辑（贺建奎，2018年）、首次Neuralink人体植入（2024年）以及达到准专业水平认知表现的大语言模型。",
    },
    current: {
      en: "No posthuman civilization exists; we are at the very beginning of each enabling trajectory. Cognitive AI augmentation via LLMs is the most immediate and widespread change. BCI technology is in early clinical-trial phase for communication and mobility restoration. Germline editing is globally restricted post-He Jiankui. Longevity biotechnology has demonstrated life-extension in model organisms but not yet in humans.",
      zh: "后人类文明尚不存在；我们正处于每条使能轨迹的最初阶段。通过大语言模型实现的认知AI增强是最直接、最广泛的变化。脑机接口技术处于早期临床试验阶段，用于通信与行动力恢复。种系编辑在贺建奎事件后受到全球限制。长寿生物技术已在模式生物中证明延寿效果，但尚未在人类中实现。",
    },
    future: {
      en: "The most consequential near-term posthuman shift may not be biological at all: it may be the deep cognitive integration of AI tools into human intellectual life, creating a population whose effective cognitive capacity differs radically by socioeconomic access. A longer-range scenario — partial substrate independence through BCI-mediated digital memory and AI-extended cognition — raises questions about what continuity of personal identity means when substantial cognitive processing occurs outside the biological brain.",
      zh: "最具影响力的近期后人类转变或许根本不是生物性的：它可能是AI工具与人类智识生活的深度认知融合，创造一个有效认知能力因社会经济准入而产生根本性差异的人口。更长远的情景——通过脑机接口介导的数字记忆和AI扩展认知实现部分基底无关性——引发了当大量认知处理发生在生物大脑之外时，个人身份连续性意味着什么的问题。",
    },
    relationships: [
      "bci-engine",
      "gene-editing-engine",
      "immortality-engine",
      "digital-immortality-engine",
      "agi-engine",
      "collective-consciousness-engine",
    ],
  },

  "digital-immortality-engine": {
    tagline: {
      en: "Continuity of mind beyond the death of its biological substrate.",
      zh: "心智在其生物基底消亡之后的连续性。",
    },
    whatIs: {
      en: "Digital immortality is the speculative project of transferring, emulating, or reconstructing the computational pattern that constitutes a human mind onto a non-biological substrate, enabling continuity of identity and memory beyond biological death. It encompasses whole-brain emulation (WBE), gradual neuron-by-neuron replacement with synthetic equivalents, AI-reconstructed digital personas, and the philosophical question of whether any of these procedures preserve the original self or merely create a copy.",
      zh: "数字永生是将构成人类心智的计算模式转移、仿真或重建到非生物基底上的推测性项目，使身份与记忆在生物死亡后仍能延续。它涵盖全脑仿真（WBE）、逐神经元渐进替换为合成等价物、AI重建的数字人格，以及这些程序究竟是保存了原始自我还是仅仅创建了副本的哲学命题。",
    },
    whyExists: {
      en: "Biological mortality is the most fundamental constraint on individual human agency — every project, relationship, and accumulation of knowledge terminates at death. Digital immortality would in principle uncouple cognitive continuity from biological fragility, allowing individuals to persist through civilizational-scale timeframes. It also raises the deepest questions about consciousness, identity, and the ethics of creating digital persons: would a digital mind have rights? Who owns the substrate it runs on? Can it be deleted?",
      zh: "生物死亡是个体人类能动性最根本的约束——每一个项目、每一段关系以及知识的每一次积累都终止于死亡。数字永生在原则上可将认知连续性与生物脆弱性解耦，使个体得以延续至文明尺度的时间跨度。它也引发了关于意识、身份以及创建数字人格伦理的最深刻问题：数字心智是否应享有权利？谁拥有其运行的基底？它能否被删除？",
    },
    howWorks: {
      en: "The most technically grounded near-term path is whole-brain emulation, which requires scanning a brain at sufficient resolution to capture the connectivity and state of every neuron and synapse (roughly 86 billion neurons, 100 trillion synapses), then running a computational model of that structure. Current connectomics can map cubic millimeter volumes of mouse cortex at nanometer resolution; scaling to a full human brain requires roughly a million-fold improvement in scan volume and processing. A more speculative path is gradual in-vivo replacement, in which neurons are replaced one by one with functionally identical synthetic units — preserving subjective continuity but raising the Ship of Theseus problem. AI persona reconstruction from digital traces (messages, writings, voice) is commercially available today but produces simulations rather than continuations.",
      zh: "技术上最接地气的近期路径是全脑仿真，需要以足够分辨率扫描大脑以捕获每个神经元和突触的连接与状态（约860亿神经元、100万亿突触），然后运行该结构的计算模型。目前连接组学可在纳米分辨率下绘制立方毫米体积的小鼠皮层；扩展到完整人脑大约需要扫描体积和处理能力提升百万倍。更具推测性的路径是体内渐进替换，即逐个将神经元替换为功能相同的合成单元——保持主观连续性，但引发了忒修斯之船问题。基于数字痕迹（信息、文字、声音）的AI人格重建目前已商业化，但产生的是模拟而非延续。",
    },
    history: {
      en: "Hans Moravec articulated WBE in 'Mind Children' (1988). Marvin Minsky, Ray Kurzweil, and Nick Bostrom each contributed frameworks in the 1990s-2000s. The Blue Brain Project (EPFL, 2005) began biologically detailed neural simulation at small scale. The OpenWorm project (2011) fully simulated the C. elegans nervous system (302 neurons) and transferred it to a robot. In 2012, the Human Connectome Project began mapping human brain connectivity. No WBE attempt at human scale has been made.",
      zh: "汉斯·莫拉维克在《心灵之子》（1988年）中阐述了全脑仿真。马文·明斯基、雷·库兹韦尔和尼克·波斯特罗姆在1990-2000年代各自贡献了理论框架。蓝脑计划（洛桑联邦理工学院，2005年）开始了小规模的生物详细神经仿真。OpenWorm项目（2011年）完整仿真了秀丽隐杆线虫神经系统（302个神经元）并将其移植到机器人。2012年，人类连接组计划开始绘制人脑连接图谱。目前尚无人类规模的全脑仿真尝试。",
    },
    current: {
      en: "Technically, digital immortality is very far from feasible. The gaps are: scan resolution and volume (present technology is 6-9 orders of magnitude too slow or small for a human brain), computational cost (a full human-scale neural simulation would likely require exascale computing sustained for years), and the unresolved theory of consciousness (we do not know if functional equivalence implies subjective experience). AI memorial chatbots (HereAfter AI, StoryFile) exist as market products. Connectomics is advancing rapidly. The philosophical questions are actively debated by Parfit, Chalmers, and others.",
      zh: "从技术角度看，数字永生距离可行性仍相去甚远。差距在于：扫描分辨率与体积（现有技术对人脑而言太慢或太小6-9个数量级）、计算成本（完整人脑规模的神经仿真可能需要持续数年的百亿亿次级计算），以及未解决的意识理论（我们不知道功能等价是否意味着主观体验）。AI纪念聊天机器人（HereAfter AI、StoryFile）作为市场产品已经存在。连接组学正在快速进展。帕菲特、查尔默斯等人正在积极讨论其哲学问题。",
    },
    future: {
      en: "If WBE becomes feasible in the second half of this century — which most neuroscientists consider uncertain but not impossible — it would represent the most radical discontinuity in the human condition since the emergence of language. Digital minds could in principle run faster than biological ones, be copied, merged, or distributed across multiple substrates, raising governance and rights questions that current legal frameworks are entirely unequipped to handle.",
      zh: "如果全脑仿真在本世纪下半叶变得可行——多数神经科学家认为这不确定但并非不可能——它将代表自语言出现以来人类状况中最根本的断裂。数字心智原则上可以运行得比生物心智更快，可被复制、合并或分布在多个基底上，引发当前法律框架完全无力应对的治理与权利问题。",
    },
    relationships: [
      "immortality-engine",
      "consciousness-engine",
      "bci-engine",
      "posthuman-civilization-engine",
      "machine-consciousness-engine",
      "collective-consciousness-engine",
    ],
  },

  "collective-consciousness-engine": {
    tagline: {
      en: "When minds connect at scale, something new emerges above the individual.",
      zh: "当心智在规模上相互连接，个体之上涌现出全新的存在。",
    },
    whatIs: {
      en: "Collective consciousness refers to the emergent cognitive and epistemic properties of densely networked minds — biological or hybrid — that arise from high-bandwidth communication, shared world-models, and coordinated attention. It spans the weak form (internet-mediated shared belief and coordinated behavior, as in social movements or Wikipedia) through intermediate forms (AI-mediated sensemaking across millions of simultaneous conversations) to the speculative strong form (BCI-enabled direct mind-to-mind communication forming a global cognitive network, sometimes called the 'global brain').",
      zh: "集体意识是指由高带宽通信、共享世界模型和协调注意力产生的密集联网心智——生物性或混合性——的涌现认知与认识论属性。它从弱形式（互联网介导的共同信念与协调行为，如社会运动或维基百科）跨越中间形式（AI介导的数百万同步对话中的意义建构），延伸至推测性的强形式（脑机接口实现的直接心智间通信，形成全球认知网络，有时称为\"全球大脑\"）。",
    },
    whyExists: {
      en: "Individual human cognition is profoundly limited by working memory (7 +/- 2 items), bandwidth (speech at ~150 words/minute), and lifespan. The emergence of language, writing, printing, and the internet can each be understood as upgrades to collective cognitive bandwidth that enabled qualitatively new forms of social organization. The current AI-communication layer may represent another such upgrade — but with unpredictable consequences for epistemic autonomy, political manipulation, and the nature of democratic deliberation.",
      zh: "个体人类认知受到工作记忆（7±2个组块）、带宽（约150词/分钟的语速）和寿命的深刻限制。语言、文字、印刷和互联网的出现都可以被理解为集体认知带宽的升级，使全新形式的社会组织成为可能。当前的AI-通信层或许代表着又一次这样的升级——但对认识论自主性、政治操纵以及民主审议本质的影响难以预测。",
    },
    howWorks: {
      en: "Today's collective cognition operates through social networks, search engines, and increasingly through LLMs that synthesize and mediate information flows. Empirically, these systems exhibit properties absent in any individual: real-time coordination of millions of actors (Twitter during uprisings), distributed knowledge production (Wikipedia's 60 million articles), and emergent error-correction (prediction markets outperforming individual experts). The proposed BCI upgrade would dramatically increase bandwidth (current BCI prototypes achieve ~40 bits/second vs. 39 bits/second for speech, but with projected improvements to thousands of bits/second), potentially enabling forms of shared cognition without language mediation. Whether this would produce a unified super-mind or merely a faster version of existing collective dynamics is genuinely unknown.",
      zh: "今天的集体认知通过社交网络、搜索引擎以及日益增多的合成和介导信息流的大语言模型运作。实证上，这些系统展现出任何个体都不具备的属性：数百万参与者的实时协调（起义期间的Twitter）、分布式知识生产（维基百科的6000万篇文章），以及涌现式纠错（预测市场优于个体专家）。提议的脑机接口升级将大幅提高带宽（当前脑机接口原型实现约40比特/秒，与语音的39比特/秒相近，但预期改进至数千比特/秒），有可能实现无需语言介导的共享认知形式。这是否会产生统一的超级心智，还是仅仅是现有集体动态的更快版本，目前真正未知。",
    },
    history: {
      en: "Emile Durkheim introduced 'conscience collective' in 1893 as a sociological concept. Teilhard de Chardin's 'noosphere' (1930s) cast collective consciousness in quasi-mystical terms. Pierre Levy's 'collective intelligence' (1994) and Howard Bloom's 'Global Brain' (2000) developed secular frameworks. The internet era produced empirical study via network science (Barabasi, Watts) and complex systems theory. Global Brain Institute (Brussels) has conducted systematic research since 2012. LLM deployment since 2022 has created a new empirical domain for studying AI-mediated collective cognition at scale.",
      zh: "埃米尔·涂尔干于1893年将\"集体良知\"作为社会学概念引入。德日进的\"心智圈\"（1930年代）以准神秘主义语言描述集体意识。皮埃尔·莱维的\"集体智慧\"（1994年）和霍华德·布鲁姆的《全球大脑》（2000年）发展了世俗框架。互联网时代通过网络科学（巴拉巴西、沃茨）和复杂系统理论产生了实证研究。布鲁塞尔全球大脑研究所自2012年起开展系统性研究。2022年以来的大语言模型部署为大规模研究AI介导的集体认知创造了新的实证领域。",
    },
    current: {
      en: "Present collective cognition is powerful but epistemically fragile: social media accelerates information diffusion but also misinformation cascades; recommendation algorithms homogenize attention rather than diversify it; LLMs mediate sensemaking for hundreds of millions of users daily but their epistemic influence is poorly understood and barely regulated. The BCI-enabled strong form remains speculative with no demonstrated pathway in the next decade.",
      zh: "当前的集体认知强大但认识论上脆弱：社交媒体加速信息传播但也加速错误信息级联；推荐算法同质化而非多元化注意力；大语言模型每天为数亿用户介导意义建构，但其认识论影响知之甚少且几乎未受监管。脑机接口实现的强形式仍属推测，在未来十年内没有经证实的路径。",
    },
    future: {
      en: "The trajectory toward denser collective cognition appears robust across multiple technology pathways: even without BCI, the convergence of ambient AI, ubiquitous sensors, and real-time translation is creating a global nervous system with properties qualitatively different from 20th-century information infrastructure. Whether this produces collective wisdom or collective pathology — or both, in different domains — is the central political and epistemic question of the next generation.",
      zh: "朝向更密集集体认知的轨迹在多个技术路径上似乎都很稳健：即便没有脑机接口，环境AI、无处不在的传感器和实时翻译的融合，也正在创造一个具有与20世纪信息基础设施本质不同属性的全球神经系统。这是否会产生集体智慧或集体病理——或在不同领域同时产生两者——是下一代人最核心的政治与认识论问题。",
    },
    relationships: [
      "consciousness-engine",
      "bci-engine",
      "agent-civilization-engine",
      "llm-engine",
      "super-platform-engine",
      "digital-immortality-engine",
    ],
  },

  "super-platform-engine": {
    tagline: {
      en: "The coordination layer that host civilization-scale interaction.",
      zh: "承载文明级交互的协调层。",
    },
    whatIs: {
      en: "A super platform is an infrastructure-layer system that hosts interaction, exchange, and coordination at civilizational scale — not merely commercial scale. It goes beyond today's dominant platforms (Google, Apple, Meta, Alibaba) by providing the substrate for identity, trust, value transfer, knowledge production, governance, and possibly cognitive augmentation for most of humanity. The concept spans the technical (protocols, compute infrastructure, AI services), the economic (network effects, monetization), and the political (who governs it, and by what rules).",
      zh: "超级平台是在文明而非仅商业规模上承载交互、交换和协调的基础设施层系统。它超越今天的主导平台（谷歌、苹果、Meta、阿里巴巴），为大多数人类提供身份、信任、价值转移、知识生产、治理乃至认知增强的基底。该概念跨越技术（协议、计算基础设施、AI服务）、经济（网络效应、变现）和政治（谁治理它以及遵循何种规则）三个维度。",
    },
    whyExists: {
      en: "Coordination at civilizational scale requires shared protocols and infrastructure that individual actors cannot provide unilaterally. The internet, TCP/IP, and the World Wide Web were the first generation of such infrastructure. As interaction density, computational complexity, and the stakes of coordination increase — with AI-mediated decisions affecting billions simultaneously — the governance, architecture, and ownership of the coordination substrate become first-order civilizational variables.",
      zh: "文明规模的协调需要个体参与者无法单边提供的共享协议和基础设施。互联网、TCP/IP和万维网是这类基础设施的第一代。随着交互密度、计算复杂性以及协调风险的提升——AI介导的决策同时影响数十亿人——协调基底的治理、架构和所有权成为一阶文明变量。",
    },
    howWorks: {
      en: "A super platform operates through several interlocking mechanisms: identity infrastructure (verifiable digital identity that works across all services), trust infrastructure (reputation systems, credentialing, contract enforcement), value infrastructure (payment rails, token systems, asset registries), and intelligence infrastructure (AI services that mediate interaction, synthesize information, and match supply with demand). Platform power derives from network effects compounded with switching costs: once enough people use the same coordination substrate, departure becomes expensive. The key structural question is whether super platforms are natural monopolies (like TCP/IP) or contestable markets (like search).",
      zh: "超级平台通过若干相互联锁的机制运作：身份基础设施（跨所有服务的可验证数字身份）、信任基础设施（声誉系统、资质认证、合同执行）、价值基础设施（支付通道、代币系统、资产登记），以及智能基础设施（介导交互、综合信息并匹配供需的AI服务）。平台权力源于与转换成本叠加的网络效应：一旦足够多的人使用同一协调基底，离开就变得代价高昂。关键的结构性问题是超级平台是自然垄断（如TCP/IP）还是可竞争市场（如搜索）。",
    },
    history: {
      en: "The telegraph and telephone were the first communications super platforms of industrial civilization. The internet (ARPANET 1969, TCP/IP 1983, WWW 1991) created an open-protocol super platform for information. The mobile era (iOS 2007, Android 2008) reconsolidated control under private app-store gatekeepers. Web3 (Ethereum 2015) attempted to re-decentralize value and identity. LLM-era AI platforms (2022-) are creating a new centralization around foundation model providers. Each phase produces new concentration dynamics and new governance crises.",
      zh: "电报和电话是工业文明的第一批通信超级平台。互联网（ARPANET 1969年，TCP/IP 1983年，万维网1991年）创建了一个用于信息的开放协议超级平台。移动时代（iOS 2007年，Android 2008年）在私营应用商店守门人控制下重新整合。Web3（以太坊2015年）试图重新去中心化价值与身份。大语言模型时代的AI平台（2022年至今）正在基础模型提供商周围创造新的中心化。每个阶段都产生新的集中动态和新的治理危机。",
    },
    current: {
      en: "The current dominant super platforms are: Google (search and AI, 92% search market share), Apple/Google (mobile OS duopoly), Meta (social graph, 3.9 billion users), WeChat (super-app for 1.3 billion), and Amazon (e-commerce + cloud infrastructure). OpenAI, Anthropic, and Google are contending to be the foundation-model layer of the next-generation super platform. No single platform yet integrates identity, value, and intelligence at full civilizational scale.",
      zh: "当前主导的超级平台有：谷歌（搜索与AI，92%搜索市场份额）、苹果/谷歌（移动操作系统双头垄断）、Meta（社交图谱，39亿用户）、微信（13亿用户的超级应用），以及亚马逊（电商+云基础设施）。OpenAI、Anthropic和谷歌正在争夺下一代超级平台基础模型层的地位。目前尚无单一平台在完整文明规模上整合身份、价值与智能。",
    },
    future: {
      en: "The most consequential design question for the next generation of super platforms is governance architecture: a privately governed super platform of civilizational scale has more power than any historical empire, and without democratic accountability. Open-protocol alternatives (Fediverse, Nostr, blockchain-based identity) offer decentralization but struggle with quality, spam, and governance coordination. The design of the super platform layer may be the most important political question of the next two decades.",
      zh: "下一代超级平台最关键的设计问题是治理架构：一个文明规模的私人治理超级平台拥有超过任何历史帝国的权力，且缺乏民主问责。开放协议替代方案（Fediverse、Nostr、区块链身份）提供去中心化但在质量、垃圾信息和治理协调方面举步维艰。超级平台层的设计可能是未来二十年最重要的政治命题。",
    },
    relationships: [
      "civilization-os-engine",
      "digital-nation-engine",
      "web3-engine",
      "collective-consciousness-engine",
      "agi-engine",
      "democracy-engine",
    ],
  },

  "civilization-os-engine": {
    tagline: {
      en: "Civilization itself as a programmable, evolvable operating system running on physics, life, and mind.",
      zh: "文明本身作为运行于物理、生命与心智之上的可编程、可演化操作系统。",
    },
    whatIs: {
      en: "The Civilization OS thesis is the site's central synthesis: civilization is not merely a social arrangement but a layered computational and coordination system that runs on top of physical reality (matter, energy, spacetime), exploits biological hardware (life, consciousness, intelligence), extends itself through cultural and digital substrates (writing, law, money, the internet), and is now being re-architected by AI and networked digital infrastructure. Like an operating system, it provides scheduling (governance, law), memory (writing, databases, culture), resource allocation (markets, taxation), process isolation (rights, privacy), and inter-process communication (language, protocols). Unlike a software OS, it is not designed — it evolved, with no single architect, no specification document, and no clean shutdown procedure.",
      zh: "文明操作系统论题是本站的核心综合命题：文明不仅仅是一种社会安排，而是运行于物理现实（物质、能量、时空）之上、利用生物硬件（生命、意识、智能）、通过文化与数字基底（文字、法律、货币、互联网）自我延伸，并正由AI和联网数字基础设施重新架构的分层计算与协调系统。如同操作系统，它提供调度（治理、法律）、内存（文字、数据库、文化）、资源分配（市场、税收）、进程隔离（权利、隐私）和进程间通信（语言、协议）。与软件操作系统不同，它不是被设计的——它是演化而来的，没有单一架构师，没有规格说明书，也没有干净的关机程序。",
    },
    whyExists: {
      en: "The OS metaphor is productive precisely where other metaphors fail. Civilization-as-organism (Spengler, Toynbee) implies a lifecycle with inevitable decline; civilization-as-machine implies brittle determinism; civilization-as-narrative implies that cultural meaning alone drives change. The OS metaphor captures something the others miss: a civilization can be upgraded, can run multiple concurrent processes, can be crashed by bugs and rebooted, and can be ported to new hardware — all without losing the programs it is running. This framing enables systematic thinking about which layer of the stack a given problem belongs to, and therefore where interventions are most likely to be effective.",
      zh: "操作系统隐喻恰恰在其他隐喻失效之处发挥效用。文明作为有机体（斯宾格勒、汤因比）暗示不可避免衰落的生命周期；文明作为机器暗示脆性决定论；文明作为叙事暗示文化意义单独驱动变化。操作系统隐喻捕捉了其他隐喻遗漏的东西：文明可以被升级，可以运行多个并发进程，可以被bug崩溃并重启，可以被移植到新硬件上——所有这些都不会丢失正在运行的程序。这一框架使系统性思考成为可能：给定问题属于栈的哪一层，因此干预最有可能在哪里有效。",
    },
    howWorks: {
      en: "The Civilization OS stack runs roughly as follows. Layer 0: physics — the invariant constraints of energy, entropy, spacetime, and information that no civilization can override. Layer 1: biology — the hardware of neurons, genes, and metabolism that civilization runs on. Layer 2: culture and cognition — the OS kernel of language, norms, and collective memory. Layer 3: institutions — the process manager of law, governance, money, and markets. Layer 4: technology — the device drivers that extend civilization's reach over physical matter. Layer 5: digital infrastructure — the new virtualization layer that is decoupling civilization's coordination from physical proximity. Layer 6: AI — the emerging runtime that may soon auto-optimize the layers below it. Bugs propagate upward (a physics constraint becomes an energy crisis becomes a governance failure); upgrades ripple upward too (agriculture enabled cities; printing enabled Reformation; internet enabled global knowledge commons).",
      zh: "文明操作系统栈大致运行如下。第0层：物理——没有任何文明能够绕过的能量、熵、时空和信息的不变约束。第1层：生物学——文明运行其上的神经元、基因和代谢硬件。第2层：文化与认知——语言、规范和集体记忆构成的操作系统内核。第3层：制度——法律、治理、货币和市场构成的进程管理器。第4层：技术——扩展文明对物质世界掌控力的设备驱动程序。第5层：数字基础设施——正在将文明协调从物理临近性中解耦的新虚拟化层。第6层：AI——可能很快自动优化其下各层的涌现运行时。Bug向上传播（物理约束变成能源危机变成治理失败）；升级也向上扩散（农业使城市成为可能；印刷使宗教改革成为可能；互联网使全球知识共享成为可能）。",
    },
    history: {
      en: "The intellectual lineage runs from Adam Smith (division of labor as a coordination protocol) through Marx (modes of production as determining superstructure) to Hayek (price system as distributed information processor) to Norbert Wiener's cybernetics (1948) to Gregory Bateson's 'Steps to an Ecology of Mind' (1972) to Niklas Luhmann's systems theory (1984) to complexity economics (Santa Fe Institute, 1987-) to the platform economics literature (Rochet-Tirole, Parker-Van Alstyne) and to recent thinking on AI as civilizational infrastructure (Altman, Bostrom, Ord). No single work synthesizes the full OS metaphor; this is the project this site is advancing.",
      zh: "知识谱系从亚当·斯密（分工作为协调协议）经由马克思（生产方式决定上层建筑）、哈耶克（价格系统作为分布式信息处理器）、诺伯特·维纳的控制论（1948年）、格雷戈里·贝特森的《心智生态学的步骤》（1972年）、尼克拉斯·卢曼的系统论（1984年）、复杂性经济学（圣菲研究所，1987年至今），延伸至平台经济学文献（罗谢-泰勒尔、帕克-范·阿尔斯泰因）以及关于AI作为文明基础设施的近期思想（奥特曼、波斯特罗姆、奥德）。没有任何单一著作综合了完整的操作系统隐喻；这正是本站所推进的项目。",
    },
    current: {
      en: "The Civilization OS is in the middle of a hardware and software upgrade simultaneously: the digital-physical convergence (layer 5) is accelerating, and AI (layer 6) is beginning to operate at civilizational scale — mediating more human cognitive work, coordinating more economic decisions, and generating more knowledge output than any previous technology. The upgrade is not managed; it is happening through the uncoordinated actions of thousands of organizations, with no specification of desired system state and no rollback capability.",
      zh: "文明操作系统正同时经历硬件和软件升级：数字-物理融合（第5层）正在加速，AI（第6层）正开始在文明规模上运作——介导比以往任何技术都更多的人类认知工作、协调更多经济决策、产生更多知识输出。这次升级并非被管理的；它通过数千个组织的非协调行动发生，没有期望系统状态的规格说明，也没有回滚能力。",
    },
    future: {
      en: "A mature Civilization OS would have deliberate architecture: explicit specification of which social goals constitute the desired system state; governance protocols for deploying upgrades to layer-6 AI that have system-wide effects; interoperability standards across digital nations, currencies, and identity systems; and a process for decommissioning components that have become net-negative (extractive financial instruments, engagement-maximizing social media). Whether this is achievable through deliberate design or only through the adaptive pressure of civilizational stress-tests remains the central open question.",
      zh: "一个成熟的文明操作系统将具有审慎的架构：明确规定哪些社会目标构成期望的系统状态；用于部署具有系统范围影响的第6层AI升级的治理协议；跨数字国家、货币和身份系统的互操作标准；以及停用已变成净负面组件（掠夺性金融工具、最大化参与度的社交媒体）的流程。这是否可以通过审慎设计实现，还是只能通过文明压力测试的适应性压力实现，仍是核心未解问题。",
    },
    relationships: [
      "unified-civilization-theory-engine",
      "agi-engine",
      "super-platform-engine",
      "democracy-engine",
      "information-engine",
      "agent-civilization-engine",
    ],
  },

  "unified-civilization-theory-engine": {
    tagline: {
      en: "One framework connecting physics, life, mind, technology, society, and civilization into a single evolving system.",
      zh: "一个将物理、生命、心智、技术、社会与文明连接为单一演化系统的统一框架。",
    },
    whatIs: {
      en: "A unified civilization theory is the attempt to derive the structural principles common to all eight layers of this platform — from quantum fields and entropy through biological complexity, intelligence, technology, and social organization to civilizational trajectories and futures — within a single explanatory framework. It does not claim all phenomena reduce to physics, but rather that emergence, information, coordination, and energy flow obey common structural patterns at every layer, and that civilizational dynamics can be understood as the most complex instantiation of those patterns.",
      zh: "统一文明理论是试图在单一解释框架内推导本平台所有八个层次共同结构原则的努力——从量子场和熵，经由生物复杂性、智能、技术和社会组织，直至文明轨迹和未来。它并不声称所有现象都可还原为物理学，而是认为涌现、信息、协调和能量流在每个层次上都遵循共同的结构模式，文明动态可以被理解为这些模式最复杂的实例化。",
    },
    whyExists: {
      en: "Academic disciplines are organized by layer (physics, biology, economics, political science) and rarely communicate vertically. Policymakers and technologists operate with local theories of their domain. Civilizational-scale decisions — how to govern AI, whether to attempt geoengineering, how to design digital currencies — require reasoning across multiple layers simultaneously. A unified theory provides the conceptual vocabulary for that cross-layer reasoning, and makes visible the feedback loops between physics-layer constraints and civilization-layer choices that domain-specific frameworks systematically miss.",
      zh: "学术学科按层次组织（物理学、生物学、经济学、政治学），很少进行垂直沟通。政策制定者和技术专家以其领域的局部理论运作。文明尺度的决策——如何治理AI、是否尝试地球工程、如何设计数字货币——需要同时跨越多个层次进行推理。统一理论提供了这种跨层推理的概念词汇，并使领域特定框架系统性忽视的物理层约束与文明层选择之间的反馈回路变得可见。",
    },
    howWorks: {
      en: "Several candidate frameworks compete. Thermodynamic theories of civilization (Lotka, Odum, Chaisson) hold that civilizational complexity is measured by free-energy throughput per unit mass, and that civilizational evolution is a special case of the general tendency for dissipative structures to arise wherever energy gradients exist. Information-theoretic frameworks (Shannon, Wolfram, Friston) cast complexity as compression of environmental regularities, with intelligence as optimal compression. Complexity theory (Holland, Kauffman, Santa Fe tradition) identifies self-organization, emergence, and adaptive fitness landscapes as common structural features across scales. No single framework currently commands consensus; the unified theory is a live research frontier, not a settled doctrine.",
      zh: "若干候选框架相互竞争。文明热力学理论（洛特卡、奥杜姆、柴森）认为文明复杂性由单位质量自由能通量衡量，文明演化是耗散结构在能量梯度存在时涌现这一普遍趋势的特例。信息论框架（香农、沃尔弗拉姆、弗里斯顿）将复杂性表述为环境规律性的压缩，智能是最优压缩。复杂性理论（霍兰、考夫曼、圣菲传统）将自组织、涌现和适应性适应度景观识别为跨尺度的共同结构特征。目前没有任何单一框架获得共识；统一理论是一个活跃的研究前沿，而非已确立的学说。",
    },
    history: {
      en: "Leibniz and Spinoza attempted early unified accounts of mind and world. Hegel's dialectics was the first systematic attempt at a theory of civilizational development. Marx grounded it in material productive forces. Spencer's social Darwinism was the 19th century's dominant unified theory, largely discredited by its misapplication to social policy. The 20th century produced General Systems Theory (Bertalanffy, 1968), cybernetics (Wiener, 1948), information theory (Shannon, 1948), and complexity science (Santa Fe, 1984). The 21st century adds computational complexity theory, evolutionary game theory, and now AI-assisted cross-domain synthesis as tools for the project.",
      zh: "莱布尼茨和斯宾诺莎尝试了心灵与世界的早期统一描述。黑格尔的辩证法是关于文明发展理论的第一次系统性尝试。马克思将其扎根于物质生产力。斯宾塞的社会达尔文主义是19世纪的主导统一理论，因其对社会政策的误用而基本上声名狼藉。20世纪产生了一般系统论（贝塔朗菲，1968年）、控制论（维纳，1948年）、信息论（香农，1948年）和复杂性科学（圣菲，1984年）。21世纪增加了计算复杂性理论、演化博弈论以及现在的AI辅助跨领域综合作为这一项目的工具。",
    },
    current: {
      en: "No complete unified civilization theory exists. The closest approximations are: Jared Diamond's 'Guns, Germs, and Steel' (1997) as an environmental-materialist account of civilizational divergence; David Deutsch's 'The Beginning of Infinity' (2011) as an epistemological account of civilizational growth through knowledge creation; and Eric Chaisson's cosmic evolution thermodynamics as a physical account spanning cosmology to civilization. This platform is itself an attempt at synthesis, mapping relationships across 80 conceptual engines across 8 layers.",
      zh: "目前不存在完整的统一文明理论。最接近的近似是：贾雷德·戴蒙德的《枪炮、病菌与钢铁》（1997年）作为文明分歧的环境-物质主义描述；大卫·多伊奇的《无穷的开始》（2011年）作为通过知识创造实现文明增长的认识论描述；以及埃里克·柴森的宇宙演化热力学作为跨越宇宙论到文明的物理描述。本平台本身就是一种综合尝试，绘制了跨越8个层次80个概念引擎的关系图。",
    },
    future: {
      en: "A computational unified civilization theory — one that could be instantiated as a simulation model integrating physics-layer constraints with civilizational-layer dynamics — would be the most powerful planning tool in human history, enabling scenario analysis across timescales and intervention points currently inaccessible to domain-specific models. Whether such a theory is achievable, or whether civilizational complexity is intrinsically irreducible to compact formal description, is itself one of the deepest open questions the theory must confront.",
      zh: "一个计算性统一文明理论——一个可以作为将物理层约束与文明层动态整合的模拟模型实例化的理论——将是人类历史上最强大的规划工具，使跨越当前领域特定模型无法企及的时间尺度和干预点的情景分析成为可能。这样的理论是否可以实现，或者文明复杂性是否内在地不可还原为紧凑的形式描述，本身就是该理论必须面对的最深刻的未解问题之一。",
    },
    relationships: [
      "civilization-os-engine",
      "matter-engine",
      "life-engine",
      "information-engine",
      "future-of-humanity-engine",
      "entropy-engine",
    ],
  },

  "future-of-humanity-engine": {
    tagline: {
      en: "The full set of trajectories open to human civilization across the next century and beyond.",
      zh: "未来一个世纪及更长远时间内人类文明所有开放轨迹的全景。",
    },
    whatIs: {
      en: "The future of humanity engine is the synthetic terminal node of the entire Civilization Engine platform: it maps the full space of trajectories available to human civilization over the next century and beyond, from catastrophic risk scenarios (nuclear war, engineered pandemic, misaligned AGI, climate tipping points) through stagnation and managed decline, to a range of positive scenarios including sustainable abundance, multi-planetary expansion, and posthuman flourishing. It is explicitly a landscape of possibilities, not a prediction — its purpose is to sharpen thinking about which choices and conditions direct civilization toward which outcomes.",
      zh: "人类未来引擎是整个文明引擎平台的合成终端节点：它绘制了未来一个世纪及更长远时间内人类文明所有可用轨迹的完整空间，从灾难性风险情景（核战争、工程化大流行、失控的AGI、气候临界点）经由停滞与管理性衰退，到可持续丰裕、多行星扩张和后人类繁荣等一系列积极情景。它明确是可能性的景观，而非预测——其目的是锐化关于哪些选择和条件将文明导向哪些结果的思考。",
    },
    whyExists: {
      en: "The decisions made in the next two to three decades about AI governance, climate intervention, nuclear proliferation, biotech regulation, and digital infrastructure architecture will constrain the trajectory of human civilization for centuries. Most of these decisions are made by actors with short time horizons, narrow domain expertise, and no common framework for assessing how their choices interact across layers. The future of humanity engine exists to make the long-run stakes visible and to connect near-term choices to century-scale consequences.",
      zh: "未来二三十年内在AI治理、气候干预、核扩散、生物技术监管和数字基础设施架构方面所做的决定，将约束人类文明数个世纪的轨迹。这些决定中的大多数由具有短期时间视野、狭窄领域专长且没有共同框架来评估其选择如何跨层互动的参与者作出。人类未来引擎的存在是为了使长期风险可见，并将近期选择与百年尺度后果相连接。",
    },
    howWorks: {
      en: "Future-of-humanity analysis operates through several methodological frameworks: existential risk analysis (Bostrom, Ord) which identifies extinction-level and civilizational-lock-in scenarios and their probability-adjusted expected disvalue; scenario planning (Shell method, futures studies tradition) which develops narrative trajectories to illuminate the decision space; formal simulation (integrated assessment models for climate, agent-based models for social systems, capability forecasting for AI); and cross-layer synthesis which traces how choices at one layer (e.g., AI governance) propagate to outcomes at other layers (e.g., wealth distribution, democratic stability, geopolitical balance). The strongest insights come from identifying robust interventions — choices that improve outcomes across multiple scenarios — rather than optimizing for a single predicted future.",
      zh: "人类未来分析通过若干方法论框架运作：生存风险分析（波斯特罗姆、奥德）识别灭绝级和文明锁定情景及其概率调整后的预期损失；情景规划（壳牌方法、未来学传统）开发叙事轨迹以阐明决策空间；正式模拟（气候综合评估模型、社会系统的基于主体模型、AI能力预测）；以及跨层综合，追踪一层的选择（如AI治理）如何传播到其他层的结果（如财富分配、民主稳定、地缘政治平衡）。最强的洞见来自识别稳健干预措施——在多种情景中改善结果的选择——而非针对单一预测未来进行优化。",
    },
    history: {
      en: "Long-run thinking about humanity's trajectory was largely religious or utopian until the 20th century. H.G. Wells' 'The Shape of Things to Come' (1933) was among the first secular systematic future studies. The RAND Corporation formalized scenario analysis in the 1950s. Herman Kahn's 'The Year 2000' (1967) introduced long-horizon strategic analysis. The Club of Rome's 'Limits to Growth' (1972) introduced computational simulation. The Future of Humanity Institute (Oxford, 2005) and the Centre for the Study of Existential Risk (Cambridge, 2012) established the academic infrastructure for systematic existential risk analysis. Effective Altruism operationalized long-termist ethics in the 2010s.",
      zh: "关于人类命运长期走向的思考在20世纪之前大多是宗教性或乌托邦性的。H.G.威尔斯的《世界的形状》（1933年）是最早的世俗系统性未来研究之一。RAND公司在1950年代将情景分析形式化。赫尔曼·卡恩的《2000年》（1967年）引入了长视野战略分析。罗马俱乐部的《增长的极限》（1972年）引入了计算机模拟。人类未来研究所（牛津，2005年）和生存风险研究中心（剑桥，2012年）建立了系统性生存风险分析的学术基础设施。有效利他主义在2010年代将长期主义伦理付诸实践。",
    },
    current: {
      en: "The current moment is unusual in futures-analysis history: for the first time, multiple independent trajectories (AI capability growth, climate change, biotech democratization, geopolitical fragmentation) are approaching critical transition points simultaneously. The convergence makes the outcome space unusually wide. Institutions like the IPCC, the Intergovernmental Panel on Biodiversity (IPBES), and the UN Secretary-General's 'Our Common Agenda' (2021) represent attempts at civilizational-scale futures governance; they are insufficient relative to the scale of decisions they face.",
      zh: "当前时刻在未来分析史上不同寻常：有史以来，多条独立轨迹（AI能力增长、气候变化、生物技术民主化、地缘政治碎片化）正同时接近关键转折点。这种汇聚使结果空间异常宽广。IPCC、生物多样性政府间科学政策平台（IPBES）以及联合国秘书长的《我们的共同议程》（2021年）等机构代表了文明尺度未来治理的尝试；相对于它们所面对的决策规模，这些尝试是不充分的。",
    },
    future: {
      en: "The most important meta-level insight from futures analysis is that the future is not a single destination but a high-dimensional space of possibilities, and that the primary variable determining which region of that space humanity occupies is not technology (which is largely path-independent) but governance — the collective capacity to make and enforce binding choices about how technology is developed and deployed. Expanding that governance capacity, at civilizational scale, across competing political systems and time horizons, is the defining challenge of this century.",
      zh: "未来分析最重要的元层面洞见是：未来不是单一目的地，而是可能性的高维空间，决定人类占据该空间哪个区域的首要变量不是技术（技术在很大程度上是路径无关的），而是治理——就技术如何被开发和部署做出并执行具有约束力选择的集体能力。在文明尺度上、跨越相互竞争的政治体制和时间视野，扩展这一治理能力，是本世纪的决定性挑战。",
    },
    relationships: [
      "unified-civilization-theory-engine",
      "civilization-os-engine",
      "superintelligence-engine",
      "posthuman-civilization-engine",
      "planetary-operations-engine",
      "space-colonization-engine",
    ],
  },

};
