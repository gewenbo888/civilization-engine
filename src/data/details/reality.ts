import { DetailMap } from "../types";

export const realityDetails: DetailMap = {
  "matter-engine": {
    tagline: {
      en: "The stage on which all physics is performed — fields, particles, and the mass that resists motion.",
      zh: "一切物理过程的舞台——场、粒子与抵抗运动的质量。",
    },
    whatIs: {
      en: "Matter is everything that has mass and occupies space. At the deepest level, it is not made of tiny billiard balls but of quantum fields whose excitations we perceive as particles. The Standard Model catalogues twelve fundamental fermions — quarks and leptons — plus the bosons that mediate their interactions.",
      zh: "物质是所有具有质量、占据空间的存在。在最基础的层面，物质并非由微小的小球构成，而是量子场的激发态。标准模型列举了十二种基本费米子——夸克与轻子——以及传递相互作用的玻色子。",
    },
    whyExists: {
      en: "Why there is something rather than nothing remains the deepest open question in physics. The current understanding is that a tiny asymmetry between matter and antimatter in the early universe — one part in a billion — left a residue that became all the matter we observe. Without that asymmetry, mutual annihilation would have produced a universe of pure radiation.",
      zh: "为何存在某物而非虚无，至今仍是物理学最深刻的未解之谜。目前的理解是：宇宙早期物质与反物质之间存在十亿分之一的微小不对称性，这一残余成为了我们所能观察到的一切物质。若没有这种不对称，物质与反物质相互湮灭后只会留下纯粹的辐射宇宙。",
    },
    howWorks: {
      en: "Quarks are bound by the strong force into protons and neutrons; these nucleons are held in nuclei by the residual strong force; electrons are bound to nuclei by electromagnetism to form atoms; atoms bond chemically to form molecules. Every step is a different energy scale and a different effective theory. Mass itself arises from the Higgs field, which permeates all of space and gives elementary particles their inertia.",
      zh: "夸克通过强相互作用结合成质子和中子；这些核子通过剩余强力聚合成原子核；电子依靠电磁力被束缚于核周围形成原子；原子再通过化学键形成分子。每一层级对应不同的能量尺度和有效理论。质量本身来自希格斯场——这个场弥漫于整个空间，赋予基本粒子惯性。",
    },
    history: {
      en: "Ancient atomism (Democritus, 5th century BCE) intuited indivisible units. Dalton's chemical atomism (1803) was empirically grounded. Thomson discovered the electron (1897), Rutherford the nucleus (1911), Chadwick the neutron (1932). The quark model emerged in the 1960s (Gell-Mann, Zweig), and the Higgs boson was confirmed at CERN in 2012, completing the Standard Model.",
      zh: "古代原子论（德谟克利特，公元前5世纪）直觉性地提出了不可分割的基本单位。道尔顿的化学原子论（1803年）奠定了实验基础。汤姆逊发现电子（1897年），卢瑟福发现原子核（1911年），查德威克发现中子（1932年）。夸克模型在20世纪60年代由盖尔曼和茨威格提出，2012年希格斯玻色子在欧洲核子研究中心被证实，标准模型由此完成。",
    },
    current: {
      en: "The Standard Model is the most precisely tested theory in science, yet it is demonstrably incomplete. It does not explain gravity at quantum scales, dark matter, dark energy, or the matter-antimatter asymmetry. Dark matter — five times more abundant than ordinary matter — has been inferred gravitationally but never directly detected.",
      zh: "标准模型是迄今为止经过最精确验证的科学理论，但它显然并不完整。它无法解释量子尺度上的引力、暗物质、暗能量，以及物质-反物质的不对称性。暗物质的丰度是普通物质的五倍，虽已通过引力效应被间接推断，却从未被直接探测到。",
    },
    future: {
      en: "Searches for physics beyond the Standard Model include supersymmetry, extra dimensions, and new gauge bosons. Direct dark matter detection experiments grow in sensitivity each decade. A theory of quantum gravity — perhaps string theory or loop quantum gravity — would unify matter with spacetime itself, dissolving the boundary between the two.",
      zh: "超越标准模型的物理学探索包括超对称理论、额外维度和新的规范玻色子。暗物质直接探测实验的灵敏度每十年持续提升。量子引力理论——无论是弦理论还是圈量子引力——若能实现，将把物质与时空统一起来，消弭二者之间的界限。",
    },
    relationships: ["energy-engine", "quantum-engine", "information-engine", "gravity-engine", "entropy-engine", "cosmos-engine"],
  },

  "energy-engine": {
    tagline: {
      en: "The currency of change — nothing in the universe moves, transforms, or thinks without it.",
      zh: "变化的货币——宇宙中没有任何运动、转化或思考能离开它。",
    },
    whatIs: {
      en: "Energy is the capacity to do work or transfer heat. It is not a substance but a mathematical invariant — a conserved quantity that takes many forms: kinetic, potential, electromagnetic, thermal, chemical, nuclear, and rest-mass energy via E = mc2. All these forms interconvert while the total remains constant in any closed system.",
      zh: "能量是做功或传热的能力。它不是一种物质，而是一个数学守恒量，以多种形式存在：动能、势能、电磁能、热能、化学能、核能，以及通过E = mc²表达的静质量能。这些形式可以相互转化，但在任何封闭系统中，总量保持不变。",
    },
    whyExists: {
      en: "Energy conservation is a direct consequence of the universe being symmetric under time translation — a deep result known as Noether's theorem. In other words, the laws of physics do not change from moment to moment, and energy is the invariant quantity that reflects that constancy. Without this symmetry, consistent causal physics would be impossible.",
      zh: "能量守恒是宇宙在时间平移下具有对称性的直接推论——这正是诺特定理所揭示的深刻结果。换言之，物理定律不随时间改变，而能量正是反映这种恒定性的守恒量。若没有这种对称性，因果物理学将无从建立。",
    },
    howWorks: {
      en: "At the fundamental level, energy is carried by quantum fields: photons carry electromagnetic energy, gluons mediate the strong force, and the Higgs field endows mass-energy. Thermodynamically, energy flows spontaneously from high-concentration regions to low ones (heat flows from hot to cold), a tendency governed by the second law. Useful work is extracted only when energy flows down a gradient.",
      zh: "在基本层面，能量由量子场携带：光子传递电磁能，胶子传递强相互作用，希格斯场赋予静质量能。从热力学角度看，能量自发地从高浓度区域流向低浓度区域（热量从热流向冷），这一趋势受热力学第二定律支配。只有当能量沿梯度流动时，才能提取有用功。",
    },
    history: {
      en: "The concept of vis viva (living force) was introduced by Leibniz in 1686. Joule's experiments in the 1840s established the mechanical equivalent of heat, leading to the formal statement of energy conservation by Helmholtz (1847). Einstein's 1905 special relativity merged mass and energy into a single concept. Noether proved the symmetry-conservation link in 1915.",
      zh: "莱布尼茨于1686年提出了\"活力\"（vis viva）概念。焦耳在19世纪40年代的实验确立了热的机械当量，赫尔姆霍兹于1847年正式提出能量守恒定律。爱因斯坦1905年的狭义相对论将质量与能量融为一体。诺特于1915年证明了对称性与守恒量之间的深刻联系。",
    },
    current: {
      en: "Humanity's energy civilisation is built on combustion, electromagnetism, and nuclear fission. Photovoltaic and wind generation now add capacity faster than any prior technology. The global challenge is decarbonisation — shifting primary energy from carbon-releasing combustion to electricity from renewable or nuclear sources — while meeting growing demand from AI compute, electric transport, and industrialisation.",
      zh: "人类的能源文明建立在燃烧、电磁与核裂变之上。光伏和风力发电的新增装机速度已超越历史上任何一种技术。当前全球面临的核心挑战是脱碳——将主要能源从释放碳的燃烧转向可再生能源或核能发电——同时满足人工智能计算、电动交通和工业化带来的持续增长需求。",
    },
    future: {
      en: "Controlled nuclear fusion — the sun's mechanism — has been the 'thirty years away' promise for decades, but net-energy-gain milestones at NIF (2022) and private ventures suggest a real inflection. Beyond fusion, harvesting vacuum energy, beamed space solar power, and civilisational Dyson structures represent progressively more speculative but physically non-excluded futures.",
      zh: "受控核聚变——太阳的能量来源——数十年来始终被称为\"三十年后就能实现\"的承诺，但美国国家点火设施（2022年）及多家私营公司实现净能量增益的里程碑，预示着真正的转折点已近。更长远来看，真空能量的提取、太空太阳能波束传输，乃至戴森球式的文明级能量结构，代表着越来越大胆但在物理上并非不可能的未来图景。",
    },
    relationships: ["matter-engine", "entropy-engine", "quantum-engine", "fusion-engine", "energy-revolution-engine", "cosmos-engine"],
  },

  "information-engine": {
    tagline: {
      en: "The pattern that persists — information is what the universe remembers about itself.",
      zh: "持存的模式——信息是宇宙对自身的记忆。",
    },
    whatIs: {
      en: "Information, in Shannon's formulation, is the reduction of uncertainty: a message carries one bit whenever it halves the number of possibilities. More broadly, information is any physical distinction that can influence future physical states. Landauer's principle establishes that information is not merely abstract — erasing one bit of information dissipates a minimum of kT ln 2 joules of heat, linking logic to thermodynamics.",
      zh: "在香农的表述中，信息是不确定性的消减：一条消息每当使可能性减半时，就携带一比特信息。更广泛地说，信息是任何能够影响未来物理状态的物理区分。朗道尔原理确立了信息并非纯粹抽象的事物——抹去一比特信息至少耗散kT ln 2焦耳的热量，将逻辑与热力学紧密相连。",
    },
    whyExists: {
      en: "Information exists wherever physical states are distinguishable and causally connected. The universe's tendency to differentiate — to produce structure from uniformity — is simultaneously a production of information. Some physicists (Wheeler's 'it from bit') argue that information is more fundamental than matter or energy, and that physical reality is ultimately informational in nature.",
      zh: "凡是物理状态可被区分且存在因果关联之处，信息便存在。宇宙从均匀性中产生结构的趋势，同时也是信息的生成过程。部分物理学家（惠勒的\"万物源于比特\"）认为信息比物质或能量更为根本，物理实在的本质是信息性的。",
    },
    howWorks: {
      en: "Classical information is encoded in distinguishable physical states and copied without loss. Quantum information, by contrast, obeys the no-cloning theorem — arbitrary quantum states cannot be perfectly copied — and can be entangled across space. Computation is physical manipulation of information states; communication is their faithful transfer. The Church-Turing thesis bounds what can be computed; the holographic principle bounds how much information a region of space can hold.",
      zh: "经典信息编码于可区分的物理状态中，可无损复制。量子信息则遵循不可克隆定理——任意量子态不能被完美复制——且可在空间中纠缠关联。计算是对信息状态的物理操控；通信是信息状态的忠实传递。邱奇-图灵论题划定了可计算的边界；全息原理划定了一个空间区域所能承载的信息上限。",
    },
    history: {
      en: "Leibniz's binary arithmetic (1703) was the first formal encoding of information. Babbage and Lovelace conceived mechanical computation in the 1840s. Shannon's 'A Mathematical Theory of Communication' (1948) founded information theory. Turing's theoretical work (1936) defined computation formally. The transistor (1947) and the integrated circuit (1958) turned theory into civilisational infrastructure.",
      zh: "莱布尼茨的二进制算术（1703年）是信息正式编码的先驱。巴贝奇和洛夫莱斯在19世纪40年代构想了机械计算。香农的《通信的数学理论》（1948年）奠定了信息论基础。图灵的理论工作（1936年）正式定义了计算。晶体管（1947年）和集成电路（1958年）将理论转化为文明的基础设施。",
    },
    current: {
      en: "Humanity now generates and stores more information per year than in all prior history combined. Large language models have demonstrated that statistical compression of text at scale produces emergent reasoning capabilities. Quantum computers exploit superposition and entanglement to process information in ways classically intractable, though fault-tolerant quantum computation at scale remains an engineering frontier.",
      zh: "人类每年生成和存储的信息量已超过此前所有历史的总和。大型语言模型表明，对大规模文本进行统计压缩可涌现出推理能力。量子计算机利用叠加态和纠缠态，以经典方法难以实现的方式处理信息，但大规模容错量子计算仍是工程学的前沿课题。",
    },
    future: {
      en: "If the holographic principle is correct, the universe processes and stores information at its boundary, suggesting that reality itself is a computation. Reversible computing architectures that approach Landauer's limit could reduce data-centre energy consumption by orders of magnitude. A unified theory of quantum information and spacetime geometry might reveal that gravity itself is an informational phenomenon — as suggested by the ER = EPR conjecture.",
      zh: "如果全息原理是正确的，宇宙在其边界处处理和存储信息，这意味着现实本身就是一种计算。接近朗道尔极限的可逆计算架构有望将数据中心能耗降低数个数量级。量子信息与时空几何的统一理论或许将揭示引力本身是一种信息现象——正如ER = EPR猜想所暗示的那样。",
    },
    relationships: ["quantum-engine", "entropy-engine", "ai-engine", "llm-engine", "matter-engine", "consciousness-engine"],
  },

  "spacetime-engine": {
    tagline: {
      en: "The fabric of everything — not a container but a dynamic participant in the physics it hosts.",
      zh: "万物的织体——不是容器，而是其中物理过程的动态参与者。",
    },
    whatIs: {
      en: "Spacetime is the four-dimensional continuum that unifies the three dimensions of space and one of time into a single geometric entity. In general relativity, spacetime is not a passive backdrop but a dynamical field whose curvature is what we experience as gravity. Events are points in spacetime; their causal relationships are determined by the spacetime interval, which is invariant under all inertial frames.",
      zh: "时空是将三维空间与一维时间统一为单一几何实体的四维连续体。在广义相对论中，时空不是被动的背景，而是一个动态场，其曲率就是我们所感受到的引力。事件是时空中的点；其因果关系由时空间隔决定，该间隔在所有惯性参考系中保持不变。",
    },
    whyExists: {
      en: "The union of space and time was not a philosophical choice but a mathematical necessity discovered by Minkowski (1908) as the geometric framework required by Einstein's special relativity. Time is inseparable from space because the speed of light is the same for all observers, which means time and space trade off against each other under boosts. The deeper question — why spacetime is four-dimensional — remains unanswered.",
      zh: "时空的统一并非哲学选择，而是闵可夫斯基（1908年）为满足爱因斯坦狭义相对论的几何框架而发现的数学必然性。时间之所以与空间不可分割，是因为光速对所有观测者都相同，这意味着在洛伦兹变换下时间与空间相互转化。更深层的问题——为何时空是四维的——至今仍无答案。",
    },
    howWorks: {
      en: "Einstein's field equations relate the curvature of spacetime (encoded in the Einstein tensor) to the distribution of energy and momentum (encoded in the stress-energy tensor). Mass curves spacetime; curved spacetime tells matter how to move. Gravitational waves are ripples in spacetime itself, propagating at the speed of light. Near massive objects, time runs slower — a measurable effect exploited by GPS systems.",
      zh: "爱因斯坦场方程将时空的曲率（由爱因斯坦张量表达）与能量和动量的分布（由应力-能量张量表达）关联起来。质量弯曲时空；弯曲的时空告诉物质如何运动。引力波是时空本身的涟漪，以光速传播。在大质量天体附近，时间流逝变慢——这是GPS系统所利用的可测量效应。",
    },
    history: {
      en: "Newton treated space and time as absolute and independent (Principia, 1687). Lorentz and Poincare developed transformation rules for electromagnetism. Einstein's special relativity (1905) abolished absolute simultaneity. Minkowski's geometric reformulation (1908) made four-dimensional spacetime the natural language. Einstein's general relativity (1915) made spacetime dynamic. Gravitational waves were directly detected by LIGO in 2016.",
      zh: "牛顿将空间与时间视为绝对且相互独立的（《原理》，1687年）。洛伦兹和庞加莱为电磁学建立了变换规则。爱因斯坦的狭义相对论（1905年）否定了绝对同时性。闵可夫斯基的几何重构（1908年）使四维时空成为自然的语言。爱因斯坦的广义相对论（1915年）使时空成为动态实体。引力波于2016年被LIGO直接探测到。",
    },
    current: {
      en: "General relativity has passed every experimental test: perihelion precession, gravitational lensing, frame-dragging (Gravity Probe B), gravitational waves, and the imaging of black hole shadows (Event Horizon Telescope, 2019). Yet it is fundamentally incompatible with quantum mechanics — the two pillars of modern physics do not yet share a consistent foundation.",
      zh: "广义相对论通过了所有实验检验：近日点进动、引力透镜、参考系拖曳（引力探针B）、引力波，以及黑洞阴影成像（事件视界望远镜，2019年）。然而，广义相对论与量子力学在根本上不兼容——现代物理学的两大支柱至今尚未建立一个一致的共同基础。",
    },
    future: {
      en: "Pulsar timing arrays may soon map the gravitational wave background — a stochastic hum from merging supermassive black holes — providing a new cosmological probe. Quantum gravity theories (string theory, loop quantum gravity, causal dynamical triangulations) each predict departures from classical spacetime at the Planck scale (10-35 m). Future space-based interferometers such as LISA will probe gravitational wave frequencies inaccessible on Earth.",
      zh: "脉冲星计时阵列有望很快绘制出引力波背景图谱——来自超大质量黑洞并合的随机引力波\"嗡嗡声\"——为宇宙学提供全新探针。量子引力理论（弦理论、圈量子引力、因果动态三角剖分）各自预测在普朗克尺度（10-35米）下经典时空将出现偏离。未来的空间引力波探测器（如LISA）将探测地球上无法探测的引力波频段。",
    },
    relationships: ["gravity-engine", "cosmos-engine", "quantum-engine", "matter-engine", "higher-dimension-engine", "time-travel-engine"],
  },

  "gravity-engine": {
    tagline: {
      en: "The weakest force, yet the architect of every large structure in the cosmos.",
      zh: "最弱的力，却是宇宙中一切宏观结构的建筑师。",
    },
    whatIs: {
      en: "Gravity is the mutual attraction between all forms of mass and energy. In Newtonian mechanics, it is a force proportional to mass and inversely proportional to the square of distance. In general relativity, it is not a force at all but the curvature of spacetime caused by energy-momentum — free-falling objects follow the straightest possible paths (geodesics) through that curved geometry.",
      zh: "引力是所有质量和能量形式之间的相互吸引。在牛顿力学中，它是与质量成正比、与距离平方成反比的力。在广义相对论中，引力根本不是一种力，而是由能量-动量引起的时空弯曲——自由落体沿弯曲几何中最直的可能路径（测地线）运动。",
    },
    whyExists: {
      en: "Within general relativity, gravity emerges necessarily from the requirement that the laws of physics hold in any reference frame and that spacetime responds to energy-momentum. In a deeper sense, the existence of gravity reflects the fact that mass is both the source of spacetime curvature and the response to it. Why gravity is so much weaker than the other forces — the hierarchy problem — is one of the major unsolved puzzles in theoretical physics.",
      zh: "在广义相对论框架内，引力是物理定律在任意参考系中成立、时空对能量-动量做出响应这一要求的必然结果。从更深层面看，引力的存在反映了质量既是时空曲率的来源，又是对其的响应这一事实。为何引力远弱于其他三种力——即层级问题——是理论物理学中尚未解决的重大谜题之一。",
    },
    howWorks: {
      en: "Einstein's equations: G_mu_nu = 8 pi G / c^4 * T_mu_nu describe how the Einstein curvature tensor (geometry) equals a constant times the stress-energy tensor (matter and energy content). Solutions describe everything from planetary orbits to the Schwarzschild metric of a non-rotating black hole to the Friedmann equations of cosmological expansion. Gravitational waves arise when mass accelerates asymmetrically, radiating energy as metric perturbations.",
      zh: "爱因斯坦方程G_mu_nu = 8piG/c^4 * T_mu_nu描述了爱因斯坦曲率张量（几何）如何等于常数乘以应力-能量张量（物质与能量内容）。方程的解涵盖从行星轨道、非自转黑洞的史瓦西度规，到宇宙学膨胀的弗里德曼方程。引力波在质量不对称加速时产生，以度规扰动的形式辐射能量。",
    },
    history: {
      en: "Aristotle held that heavy objects fall faster. Galileo's experiments at Pisa showed all objects fall at the same rate. Newton's Principia (1687) gave the first mathematical law of universal gravitation. Le Verrier's prediction of Neptune (1846) from orbital perturbations was gravity's greatest Newtonian triumph. Einstein replaced Newton in 1915; the bending of starlight confirmed during the 1919 solar eclipse made it international news.",
      zh: "亚里士多德认为重物下落更快。伽利略在比萨的实验证明所有物体以相同速率下落。牛顿的《原理》（1687年）给出了第一个万有引力数学定律。勒维耶（1846年）从轨道摄动中预测出海王星的存在，是牛顿引力的最大胜利。爱因斯坦于1915年取代了牛顿的理论；1919年日食期间对星光弯曲的观测确认使这一成就成为国际头条新闻。",
    },
    current: {
      en: "The LIGO-Virgo-KAGRA network has detected over 90 gravitational-wave events, primarily from binary black hole and neutron star mergers. The Event Horizon Telescope imaged Sagittarius A* and M87*, confirming the shadow predicted by GR. Modified gravity theories — MOND, f(R), tensor-scalar — are tested against galaxy rotation curves and large-scale structure, though none yet outperforms GR plus dark matter.",
      zh: "LIGO-Virgo-KAGRA引力波探测网络已探测到超过90个引力波事件，主要来自双黑洞和双中子星并合。事件视界望远镜成像了人马座A*和M87*，证实了广义相对论预测的阴影形态。修正引力理论——MOND、f(R)、张量-标量理论——正在被用于检验星系旋转曲线和大尺度结构，但迄今尚无理论在与广义相对论加暗物质的比较中占优。",
    },
    future: {
      en: "The unification of gravity with quantum mechanics — quantum gravity — is the central unsolved problem in fundamental physics. String theory and loop quantum gravity offer competing frameworks. Detecting gravitons directly is likely impossible with foreseeable technology. Primordial gravitational waves from cosmic inflation, if detected by future experiments such as the Simons Observatory or CMB-S4, would give the energy scale of inflation and probe physics near the Planck era.",
      zh: "将引力与量子力学统一起来——即量子引力——是基础物理学的核心未解难题。弦理论和圈量子引力提供了相互竞争的框架。以可预见的技术直接探测引力子几乎是不可能的。若宇宙暴胀产生的原初引力波被西蒙斯天文台或CMB-S4等未来实验探测到，将揭示暴胀的能量尺度，并让我们得以窥探普朗克时代附近的物理学。",
    },
    relationships: ["spacetime-engine", "matter-engine", "cosmos-engine", "quantum-engine", "higher-dimension-engine", "fusion-engine"],
  },

  "entropy-engine": {
    tagline: {
      en: "The arrow in the equations — the reason time has a direction and complexity has a cost.",
      zh: "方程中的箭头——时间有方向、复杂性有代价的根本原因。",
    },
    whatIs: {
      en: "Entropy is a measure of the number of microscopic configurations (microstates) consistent with a system's observable macrostate. High entropy means many equivalent arrangements; low entropy means few. The second law of thermodynamics states that entropy never decreases in an isolated system — a statement not about energy but about the statistical overwhelming likelihood of disorder. Entropy is also the measure of information missing about a system's microstate.",
      zh: "熵是与系统可观察宏观态相对应的微观构型（微观态）数目的度量。高熵意味着大量等价排列；低熵意味着极少的可能排列。热力学第二定律指出，孤立系统中的熵永不减少——这不是关于能量的陈述，而是关于无序状态在统计上具有压倒性概率的陈述。熵也是衡量一个系统微观态所缺失信息的尺度。",
    },
    whyExists: {
      en: "Entropy's tendency to increase is not a fundamental law in the way that energy conservation is — it emerges from the overwhelming asymmetry in the number of disordered states versus ordered ones. A shuffled deck has more arrangements than an ordered one by a factor of 10^68; the probability of spontaneous ordering is negligible. The deep mystery is why the universe started in such a low-entropy state — the 'past hypothesis' — which is currently without a physical explanation.",
      zh: "熵增趋势并不像能量守恒那样是基本定律——它源于无序状态相较有序状态在数量上的压倒性不对称。一副洗乱的牌拥有比有序牌多10^68倍的排列数；自发变有序的概率微乎其微。深层的谜题在于宇宙为何起始于如此低熵的状态——即\"过去假说\"——这至今仍无物理学解释。",
    },
    howWorks: {
      en: "Boltzmann's S = k ln W relates macroscopic entropy S to the logarithm of the number of microstates W, with k the Boltzmann constant. Heat engines can convert thermal energy to work only by allowing entropy to increase — Carnot's limit caps efficiency at 1 - T_cold / T_hot. Living systems maintain local low entropy by exporting entropy to their environment, consuming free energy (ordered energy) to do so. Maxwell's demon thought experiment shows that information erasure is the true source of entropy production in any computation.",
      zh: "玻尔兹曼公式S = k ln W将宏观熵S与微观态数W的对数关联起来，k为玻尔兹曼常数。热机只能通过允许熵增来将热能转化为功——卡诺效率上限为1 - T冷/T热。生命系统通过向环境输出熵来维持局部低熵状态，消耗自由能（有序能量）来实现这一过程。麦克斯韦妖思想实验表明，信息抹除才是任何计算中熵产生的真正根源。",
    },
    history: {
      en: "Carnot established the efficiency limit of heat engines in 1824. Clausius coined 'entropy' in 1865 and stated the second law. Boltzmann gave entropy its statistical interpretation (1877), connecting thermodynamics to atomic theory. Gibbs developed statistical mechanics systematically. Shannon's 1948 information entropy mirrored Boltzmann's formula, unifying thermodynamics with information theory. Landauer's principle (1961) showed information erasure produces heat.",
      zh: "卡诺于1824年建立了热机效率极限。克劳修斯于1865年提出\"熵\"的概念并表述了第二定律。玻尔兹曼给出了熵的统计诠释（1877年），将热力学与原子理论相连接。吉布斯系统地发展了统计力学。香农1948年提出的信息熵与玻尔兹曼公式形式相同，将热力学与信息论统一起来。朗道尔原理（1961年）证明了信息抹除会产生热量。",
    },
    current: {
      en: "Entropy production rates are measurable at the molecular scale using single-molecule experiments and nanoscale calorimetry. Non-equilibrium thermodynamics — Prigogine's dissipative structures — shows how entropy-exporting systems spontaneously self-organise into complex ordered patterns (convection cells, chemical oscillators, living cells). Understanding entropy flow in black holes and the information paradox remains one of the deepest open problems in physics.",
      zh: "熵产生速率可通过单分子实验和纳米量热法在分子尺度上测量。非平衡热力学——普里高金的耗散结构——揭示了输出熵的系统如何自发地自组织成复杂有序的模式（对流胞、化学振荡子、生命细胞）。理解黑洞中的熵流与信息悖论仍是物理学中最深刻的未解问题之一。",
    },
    future: {
      en: "The thermodynamic arrow of time — the direction in which entropy increases — may be key to understanding why conscious observers experience time as flowing forward. If the universe's ultimate fate is heat death (maximum entropy, thermodynamic equilibrium), then all structure — stars, life, minds — is a temporary fluctuation. Reversible computing approaching Landauer's limit and the development of quantum thermodynamics may reshape our understanding of computation's physical costs.",
      zh: "热力学时间箭头——熵增的方向——可能是理解为何有意识的观察者感受到时间向前流动的关键。如果宇宙的最终命运是热寂（最大熵、热力学平衡），那么所有结构——恒星、生命、心智——都是暂时的涨落。接近朗道尔极限的可逆计算以及量子热力学的发展，可能从根本上重塑我们对计算物理代价的认知。",
    },
    relationships: ["information-engine", "energy-engine", "quantum-engine", "life-engine", "consciousness-engine", "cosmos-engine"],
  },

  "quantum-engine": {
    tagline: {
      en: "Reality at its smallest — superposition, entanglement, and the measurement that collapses the cloud of possibility into fact.",
      zh: "最小尺度的实在——叠加、纠缠，以及将可能性云雾坍缩为事实的测量。",
    },
    whatIs: {
      en: "Quantum mechanics is the fundamental theory governing the behaviour of matter and energy at atomic and subatomic scales. Its central object is the wave function — a complex-valued probability amplitude whose squared modulus gives the probability of observing a particle in any given state. Quantum systems can exist in superpositions of multiple states simultaneously and can be entangled so that measuring one instantly constrains the other, regardless of separation.",
      zh: "量子力学是支配原子及亚原子尺度上物质与能量行为的基本理论。其核心对象是波函数——一个复值概率幅，其模的平方给出在任意给定状态下观测到粒子的概率。量子系统可以同时处于多个状态的叠加态，并可相互纠缠——测量其中一个会立即约束另一个，无论二者相距多远。",
    },
    whyExists: {
      en: "Quantum mechanics was forced on physics by the failure of classical theory to explain blackbody radiation (solved by Planck in 1900 with energy quantisation), the photoelectric effect (Einstein, 1905), and atomic stability (Bohr, 1913). Each experiment demanded a non-classical description. Quantum theory is not an approximation but a fundamental departure: the universe at small scales is irreducibly probabilistic and non-local.",
      zh: "量子力学是被经典理论在解释黑体辐射（普朗克1900年通过能量量子化解决）、光电效应（爱因斯坦，1905年）和原子稳定性（玻尔，1913年）时的失败所迫，才登上物理学舞台的。每一个实验都要求一种非经典描述。量子理论并非近似，而是根本性的背离：小尺度的宇宙是不可约简地概率性和非定域的。",
    },
    howWorks: {
      en: "The Schrodinger equation governs how a wave function evolves deterministically in time. Measurement is a separate, probabilistic process: the wave function 'collapses' to an eigenstate of the measured observable with probability given by the Born rule. Heisenberg's uncertainty principle prevents simultaneous precise knowledge of conjugate variables such as position and momentum. Quantum field theory extends this framework to relativistic speeds, treating particles as excitations of underlying fields.",
      zh: "薛定谔方程支配着波函数如何随时间确定性地演化。测量是一个独立的概率性过程：波函数按玻恩定则给出的概率\"坍缩\"到被测可观测量的本征态上。海森堡不确定性原理阻止了同时精确知道共轭变量（如位置和动量）的可能性。量子场论将这一框架推广到相对论速度，将粒子视为底层场的激发态。",
    },
    history: {
      en: "Planck (1900) quantised energy; Einstein (1905) proposed photons; Bohr (1913) quantised atomic orbits. Heisenberg's matrix mechanics (1925) and Schrodinger's wave mechanics (1926) were proven equivalent by Dirac, who also unified quantum mechanics with special relativity (1928). The EPR paradox (1935) questioned non-locality; Bell's theorem (1964) made it testable; Aspect's experiments (1982) confirmed entanglement. Quantum field theory reached its peak with the Standard Model in the 1970s.",
      zh: "普朗克（1900年）量子化了能量；爱因斯坦（1905年）提出了光子；玻尔（1913年）量子化了原子轨道。海森堡的矩阵力学（1925年）和薛定谔的波动力学（1926年）由狄拉克证明等价，狄拉克还将量子力学与狭义相对论统一（1928年）。EPR佯谬（1935年）质疑了非定域性；贝尔定理（1964年）使其可被检验；阿斯佩的实验（1982年）证实了纠缠的存在。量子场论在20世纪70年代随标准模型的建立达到顶峰。",
    },
    current: {
      en: "Quantum technology is transitioning from science to engineering. Superconducting and trapped-ion quantum processors now exceed 1000 qubits, though error rates remain high. Quantum key distribution networks operate over metropolitan distances. Quantum sensors (atomic clocks, gravimeters, magnetometers) outperform classical instruments in precision. The interpretation of quantum mechanics — Copenhagen, many-worlds, pilot wave — remains an open philosophical debate with empirically equivalent predictions.",
      zh: "量子技术正从科学向工程领域过渡。超导和离子阱量子处理器现已超过1000个量子比特，尽管错误率依然较高。量子密钥分发网络已在城市级距离上运行。量子传感器（原子钟、重力仪、磁力计）在精度上超越了经典仪器。量子力学的诠释——哥本哈根诠释、多世界诠释、导波诠释——在经验预测等价的情况下，仍是一个开放的哲学争论。",
    },
    future: {
      en: "Fault-tolerant quantum computers with millions of logical qubits would break current public-key cryptography and simulate molecular systems — revolutionising drug discovery and materials science. Quantum networks could create distributed quantum computation and fundamentally secure communication. The deeper question is whether quantum mechanics is the final theory or whether it will be superseded by a deeper deterministic or geometric framework, as Einstein hoped.",
      zh: "拥有数百万逻辑量子比特的容错量子计算机将打破现有公钥密码体系，并能模拟分子系统——从而革命性地推进药物研发和材料科学。量子网络可以实现分布式量子计算和从根本上安全的通信。更深层的问题是：量子力学是最终理论，还是将被更深层的确定性或几何框架所取代——正如爱因斯坦所希望的那样。",
    },
    relationships: ["information-engine", "entropy-engine", "matter-engine", "spacetime-engine", "gravity-engine", "bci-engine"],
  },

  "cosmos-engine": {
    tagline: {
      en: "Thirteen billion years of emergent structure — from a hot dense quantum state to galaxies, stars, and minds.",
      zh: "百三十亿年的涌现结构——从高温致密的量子初态到星系、恒星与心智。",
    },
    whatIs: {
      en: "The cosmos is the totality of spacetime, matter, energy, and the laws governing them — the universe as a single coherent object of study. Observational cosmology treats it as a system with initial conditions (the Big Bang), evolution governed by the Friedmann equations, and a current state measurable through the cosmic microwave background, large-scale structure, and the abundance of light elements. The cosmos contains roughly 10^24 stars in 2 trillion galaxies.",
      zh: "宇宙是时空、物质、能量及其支配法则的总和——作为单一连贯研究对象的整体。观测宇宙学将其视为一个具有初始条件（大爆炸）、由弗里德曼方程支配演化、并通过宇宙微波背景辐射、大尺度结构和轻元素丰度可测量现状的系统。宇宙中大约有2万亿个星系，包含约10^24颗恒星。",
    },
    whyExists: {
      en: "Why the universe exists at all is beyond current scientific explanation — it may be unanswerable. Why the universe has the specific physical constants it does (the fine-tuning problem) is addressed variously by the anthropic principle, multiverse theories, or yet-undiscovered deeper laws. The observable universe emerged from a Big Bang approximately 13.8 billion years ago, with inflation providing an explanation for its remarkable large-scale uniformity.",
      zh: "宇宙为何存在超出了当前科学的解释范围——这个问题或许根本无法回答。宇宙为何具有特定的物理常数（精细调节问题）被人择原理、多元宇宙理论或尚未发现的更深层规律以不同方式解答。可观测宇宙大约在138亿年前诞生于大爆炸，暴胀理论为其大尺度上的显著均匀性提供了解释。",
    },
    howWorks: {
      en: "The Friedmann equations describe how the scale factor of the universe evolves under the competing influences of matter density, radiation, and the cosmological constant (dark energy). After the Big Bang, the universe cooled through nucleosynthesis (forming hydrogen and helium), recombination (forming neutral atoms and releasing the CMB), structure formation (gravitational collapse of dark matter haloes), stellar ignition, and galaxy assembly. Today's expansion is accelerating, driven by dark energy.",
      zh: "弗里德曼方程描述宇宙的尺度因子如何在物质密度、辐射和宇宙学常数（暗能量）的竞争作用下演化。大爆炸后，宇宙经历了冷却、核合成（形成氢和氦）、复合（形成中性原子并释放宇宙微波背景辐射）、结构形成（暗物质晕的引力坍缩）、恒星点燃，以及星系组装等过程。当今宇宙的膨胀正在加速，由暗能量驱动。",
    },
    history: {
      en: "Ancient cosmologies placed Earth at the centre. Copernicus (1543) displaced it; Hubble (1929) discovered the expanding universe by measuring galactic recession velocities. Gamow and colleagues predicted the Big Bang's thermal afterglow in 1948; Penzias and Wilson discovered it accidentally in 1964. Inflation was proposed by Guth (1980). Supernova surveys discovered dark energy in 1998 (Perlmutter, Riess, Schmidt — Nobel 2011). The Planck satellite (2009-2013) produced the most precise CMB map.",
      zh: "古代宇宙观将地球置于中心。哥白尼（1543年）打破了这一格局；哈勃（1929年）通过测量星系退行速度发现了宇宙膨胀。伽莫夫等人于1948年预言了大爆炸的热余辉；彭齐亚斯和威尔逊于1964年偶然发现了它。古斯（1980年）提出了暴胀理论。超新星巡天于1998年发现了暗能量（珀尔马特、里斯、施密特——2011年诺贝尔奖）。普朗克卫星（2009-2013年）绘制出了最精确的宇宙微波背景辐射图。",
    },
    current: {
      en: "The Lambda-CDM concordance model fits all major cosmological observations, but two tensions threaten it: the Hubble tension (discrepancy in H0 between CMB-based and distance-ladder-based measurements) and the S8 tension (structure growth rate). The James Webb Space Telescope is discovering mature galaxies at unexpectedly high redshifts, challenging models of early structure formation. Dark energy and dark matter together constitute 95% of the cosmos yet remain unidentified.",
      zh: "Lambda-CDM一致性模型符合所有主要宇宙学观测，但两个张力正在威胁它：哈勃张力（基于宇宙微波背景辐射和距离阶梯测量的哈勃常数H0之间的差异）和S8张力（结构增长率的差异）。詹姆斯·韦伯太空望远镜正在发现意外高红移处的成熟星系，对早期结构形成模型提出了挑战。暗能量和暗物质合计占宇宙总量的95%，却至今身份不明。",
    },
    future: {
      en: "Next-generation surveys — the Vera Rubin Observatory, Euclid, and Roman Space Telescope — will map billions of galaxies, constraining dark energy's equation of state. If dark energy is a cosmological constant, the universe will expand forever, growing cold and empty. If it is dynamical, the fate is less certain. The multiverse — a prediction of eternal inflation — is untestable by current methods but shapes our understanding of physical constants as environmental facts rather than fundamental necessities.",
      zh: "下一代巡天望远镜——薇拉·鲁宾天文台、欧几里得望远镜和罗曼太空望远镜——将绘制数十亿个星系的地图，约束暗能量的状态方程。若暗能量是宇宙学常数，宇宙将永远膨胀下去，变得寒冷而空洞。若它是动态的，宇宙的命运则更难确定。多元宇宙——永恒暴胀的一个预言——以目前的方法无法检验，但它重塑了我们对物理常数的理解：它们是环境事实，而非基本必然性。",
    },
    relationships: ["spacetime-engine", "matter-engine", "energy-engine", "entropy-engine", "gravity-engine", "space-colonization-engine"],
  },

  "higher-dimension-engine": {
    tagline: {
      en: "Beyond the four we can see — extra dimensions that might unify forces, house strings, and hide in plain sight.",
      zh: "超越我们可见的四维——额外维度或许能统一各种力、容纳弦，并隐藏于我们眼前。",
    },
    whatIs: {
      en: "Higher-dimensional physics posits that spacetime has more than four dimensions, with the additional dimensions curled up (compactified) at scales too small to detect directly. In string theory, ten or eleven dimensions are required for mathematical consistency. Kaluza-Klein theory showed that five-dimensional general relativity, reduced to four dimensions, naturally produces both Einstein gravity and electromagnetism, suggesting unification through geometry.",
      zh: "高维物理学假设时空拥有超过四个维度，其余维度在极小尺度上卷曲（紧致化），无法被直接探测。弦理论要求十或十一个维度以保证数学上的自洽性。卡鲁扎-克莱因理论表明，五维广义相对论在降维到四维后自然地同时产生爱因斯坦引力和电磁学，暗示了通过几何实现统一的可能性。",
    },
    whyExists: {
      en: "Extra dimensions are motivated by the hierarchy problem (why is gravity so much weaker than other forces?), the need for string theory's mathematical consistency, and the unification of all forces in a single geometric framework. The Randall-Sundrum model proposes that gravity leaks into a bulk extra dimension, naturally explaining why it appears weak in our four-dimensional brane. Large extra dimensions could become accessible to the LHC at the TeV scale.",
      zh: "额外维度的动机来自层级问题（为何引力远弱于其他力？）、弦理论数学自洽性的需求，以及在单一几何框架内统一所有力的愿望。兰德尔-桑德拉姆模型提出引力渗漏进体积维度，自然地解释了引力在我们的四维膜上显得如此微弱的原因。大额外维度可能在LHC的太电子伏特能标下变得可探测。",
    },
    howWorks: {
      en: "In string theory, fundamental objects are one-dimensional strings (or higher-dimensional branes) whose vibrational modes correspond to different particles. The geometry of the extra dimensions — a Calabi-Yau manifold in the simplest case — determines the particle spectrum and coupling constants of the effective four-dimensional theory. The holographic principle (AdS/CFT correspondence) is a concrete realisation of a duality between a gravitational theory in n+1 dimensions and a conformal field theory in n dimensions.",
      zh: "在弦理论中，基本对象是一维的弦（或更高维的膜），其振动模式对应不同的粒子。额外维度的几何形状——在最简单的情形下是卡拉比-丘流形——决定了有效四维理论的粒子谱和耦合常数。全息原理（AdS/CFT对应）是n+1维引力理论与n维共形场论之间对偶性的具体实现。",
    },
    history: {
      en: "Nordstrom (1914) and independently Kaluza (1921) first added a fifth dimension to unify gravity and electromagnetism. Klein (1926) explained why the fifth dimension is invisible by curling it into a circle of Planck-scale radius. String theory developed through the 1970s-1980s; the 'superstring revolution' (1984) showed it could be anomaly-free in ten dimensions. Witten's M-theory (1995) unified the five string theories in eleven dimensions.",
      zh: "诺德斯特罗姆（1914年）和卡鲁扎（1921年）分别独立地提出增加第五个维度以统一引力和电磁学。克莱因（1926年）通过将第五维卷曲成普朗克尺度半径的圆来解释其不可见性。弦理论在20世纪70至80年代发展起来；\"超弦革命\"（1984年）表明它在十个维度中可以是无反常的。威滕的M理论（1995年）在十一个维度中统一了五种弦理论。",
    },
    current: {
      en: "The LHC has found no evidence of extra dimensions, supersymmetry, or microscopic black holes up to the multi-TeV scale, constraining but not ruling out models. AdS/CFT correspondence is actively used as a computational tool in condensed matter physics and nuclear physics, where the duality maps strongly-coupled field theory problems onto tractable gravitational calculations. The string theory landscape — 10^500 possible vacua — raises uncomfortable questions about predictivity.",
      zh: "LHC在多太电子伏特能标内未发现额外维度、超对称或微观黑洞的证据，对相关模型形成了约束但并未排除它们。AdS/CFT对应作为计算工具被积极应用于凝聚态物理和核物理，其中对偶性将强耦合场论问题映射为可处理的引力计算。弦理论的景观——10^500个可能的真空——提出了关于可预言性的令人不安的问题。",
    },
    future: {
      en: "Future colliders operating at 100 TeV (such as the proposed Future Circular Collider) could probe energy scales where Kaluza-Klein excitations of Standard Model particles might appear. Gravitational wave detectors may one day detect signatures of extra-dimensional gravity. Regardless of physical realisation, higher-dimensional mathematics — topology, differential geometry, fibre bundles — is now the native language of fundamental physics and will remain indispensable.",
      zh: "在100太电子伏特能标运行的未来加速器（如拟议中的未来环形对撞机）可能探测到标准模型粒子的卡鲁扎-克莱因激发态出现的能量尺度。引力波探测器有朝一日或许能探测到额外维度引力的信号。无论其物理实现如何，高维数学——拓扑学、微分几何、纤维丛——如今已是基础物理学的母语，并将永久不可或缺。",
    },
    relationships: ["spacetime-engine", "gravity-engine", "quantum-engine", "cosmos-engine", "matter-engine", "time-travel-engine"],
  },

  "time-travel-engine": {
    tagline: {
      en: "Closed timelike curves, paradoxes, and the strange permission slips that general relativity almost grants.",
      zh: "封闭类时曲线、时间悖论，以及广义相对论几乎颁发的那张许可证。",
    },
    whatIs: {
      en: "Time travel refers to directed movement to a point in time different from one's own — either to the future or the past. Forward time travel is not just permitted but mandated by special and general relativity: clocks run slow in moving frames or strong gravitational fields, so a traveller returning from a high-speed journey or a black hole vicinity genuinely arrives in a relative future. Backward time travel would require a closed timelike curve (CTC) — a worldline that loops back on itself in spacetime.",
      zh: "时间旅行是指有方向地移动到与自身所在时间不同的时间点——无论是未来还是过去。向前的时间旅行不仅被狭义和广义相对论所允许，而且是被强制规定的：运动参考系或强引力场中的时钟走得更慢，因此从高速旅行或黑洞附近返回的旅行者确实到达了相对意义上的未来。向后的时间旅行则需要一条封闭类时曲线（CTC）——在时空中回到自身的世界线。",
    },
    whyExists: {
      en: "The question of time travel is not metaphysical but structural: general relativity's field equations permit solutions (Godel's rotating universe, traversable wormholes, Alcubierre warp drives) that contain CTCs. The existence of such spacetime geometries depends on exotic matter with negative energy density, which may be forbidden by quantum energy conditions. Hawking's chronology protection conjecture argues that quantum effects always prevent CTCs from forming.",
      zh: "时间旅行的问题不是形而上学问题，而是结构性问题：广义相对论的场方程允许包含封闭类时曲线的解（哥德尔旋转宇宙、可穿越虫洞、阿尔库比耶翘曲驱动）。这类时空几何的存在取决于具有负能量密度的奇异物质，而量子能量条件可能禁止这类物质的存在。霍金的时序保护猜想认为量子效应始终阻止封闭类时曲线的形成。",
    },
    howWorks: {
      en: "A traversable wormhole — a tunnel through spacetime connecting two distant regions — could be used for backward time travel if one mouth is accelerated to relativistic speeds and then returned, creating a time offset between the two entrances. The tidal forces near a wormhole throat would need to be tamed by exotic matter satisfying a negative average null energy condition. The Godel metric is an exact solution of Einstein's equations describing a rotating universe with CTCs threading every point.",
      zh: "一个可穿越的虫洞——连接时空中两个遥远区域的隧道——若其一端被加速到相对论速度后返回，从而在两个入口之间产生时间偏移，则可用于向后时间旅行。虫洞喉部附近的潮汐力需要由满足负平均零能量条件的奇异物质来抑制。哥德尔度规是爱因斯坦方程的精确解，描述了一个旋转宇宙，封闭类时曲线贯穿每一个时空点。",
    },
    history: {
      en: "H. G. Wells popularised the concept in 'The Time Machine' (1895). Einstein's special relativity (1905) made forward time dilation a physical fact. Godel found CTCs in his 1949 rotating universe solution. Thorne and colleagues (1988) proposed that traversable wormholes might exist, sparking serious physics literature on time travel. Hawking published the chronology protection conjecture in 1992. Experimental forward time dilation is confirmed daily in GPS satellite corrections.",
      zh: "H.G.威尔斯在《时间机器》（1895年）中普及了这一概念。爱因斯坦的狭义相对论（1905年）使向前的时间膨胀成为物理事实。哥德尔于1949年在其旋转宇宙解中发现了封闭类时曲线。索恩等人（1988年）提出可穿越虫洞可能存在，引发了关于时间旅行的严肃物理学文献。霍金于1992年发表了时序保护猜想。向前的时间膨胀每天都在GPS卫星的时钟校正中得到实验确认。",
    },
    current: {
      en: "There is no experimental evidence for backward time travel or CTCs. Quantum gravity research explores whether CTCs are forbidden by fundamental principles; studies using quantum circuit models of CTCs (Deutsch's model) suggest they might resolve paradoxes by imposing self-consistency constraints. Precision measurements of time dilation — with atomic clocks in aircraft, on satellites, and in gravitational gradient experiments — continue to confirm relativistic forward time travel with extraordinary precision.",
      zh: "目前没有任何向后时间旅行或封闭类时曲线的实验证据。量子引力研究正在探索封闭类时曲线是否被基本原理所禁止；利用封闭类时曲线量子电路模型（多伊奇模型）的研究表明，自洽性约束或许能化解时间悖论。利用飞机、卫星上的原子钟以及引力梯度实验对时间膨胀进行的精密测量，持续以极高精度确认着相对论意义上的向前时间旅行。",
    },
    future: {
      en: "A complete theory of quantum gravity may definitively settle whether CTCs are physically possible or always forbidden. If the many-worlds interpretation of quantum mechanics is correct, 'going back in time' might be reinterpreted as branching into a parallel history rather than altering a single timeline, dissolving the grandfather paradox. Precision time dilation technology — exploiting relativistic effects — may become practically relevant for long-duration space missions exceeding decades.",
      zh: "完整的量子引力理论或许能最终确定封闭类时曲线在物理上是否可能，抑或永远被禁止。若量子力学的多世界诠释是正确的，\"回到过去\"可能被重新诠释为分支到一段平行历史，而非改变单一时间线，从而化解祖父悖论。利用相对论效应的精密时间膨胀技术，在持续数十年的长期太空任务中或许将具有实际意义。",
    },
    relationships: ["spacetime-engine", "quantum-engine", "higher-dimension-engine", "entropy-engine", "cosmos-engine", "gravity-engine"],
  },
};
