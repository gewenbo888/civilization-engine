import { DetailMap } from "../types";

export const lifeDetails: DetailMap = {
  "life-engine": {
    tagline: {
      en: "The improbable chemistry that turns matter into agency.",
      zh: "将物质转化为能动性的非凡化学。",
    },
    whatIs: {
      en: "Life is a class of far-from-equilibrium chemical systems that maintain themselves by continuously importing energy and exporting entropy. Every living cell is simultaneously a factory, a library, and a self-replicating machine encoded in nucleic acids. The boundary between living and non-living is not a sharp line but a gradient of increasing organizational complexity and autonomy.",
      zh: "生命是一类远离平衡态的化学系统，通过持续输入能量、输出熵来维持自身。每个活细胞同时是工厂、图书馆和以核酸编码的自我复制机器。生与非生之间并无截然分界，而是一个组织复杂性与自主性不断提升的连续梯度。",
    },
    whyExists: {
      en: "Life exists because the second law of thermodynamics, paradoxically, permits local reductions in entropy when driven by an external energy source — on Earth, the sun. The deep question is not merely thermodynamic but informational: how did self-replicating information-bearing molecules arise from a prebiotic soup? This question sits at the intersection of chemistry, physics, and the philosophy of emergence.",
      zh: "生命之所以存在，是因为热力学第二定律在外部能源（太阳）驱动下，矛盾地允许局部熵减。深层问题不仅是热力学的，更是信息学的：携带信息的自我复制分子如何从前生命化学汤中涌现？这一问题横跨化学、物理学与涌现哲学的交叉地带。",
    },
    howWorks: {
      en: "At the molecular level, life operates through coupled cycles: metabolism converts chemical energy into usable forms (ATP), replication copies genetic information with high fidelity, and transcription-translation executes the genetic program. Cells maintain homeostasis through feedback loops, respond to environmental signals via receptor cascades, and reproduce by coordinating genome duplication with cell division. Natural selection acts on heritable variation to produce adaptation over geological time.",
      zh: "在分子层面，生命通过耦合循环运作：代谢将化学能转化为可用形式（ATP），复制以高保真度拷贝遗传信息，转录翻译执行遗传程序。细胞通过反馈回路维持稳态，经由受体级联响应环境信号，并通过基因组复制与细胞分裂的协调完成繁殖。自然选择作用于可遗传变异，在地质时间尺度上产生适应性。",
    },
    history: {
      en: "The mechanistic study of life began with Harvey's circulation (1628) and Lavoisier's demonstration that respiration is combustion. Darwin and Wallace unified biology under descent with modification in 1859. The discovery of DNA structure by Watson, Crick, Franklin, and Wilkins in 1953 revealed the molecular basis of heredity. The complete sequencing of the human genome (2003) and the subsequent metagenomics revolution exposed the staggering diversity of the biosphere.",
      zh: "生命的机械论研究始于哈维的循环论（1628年）和拉瓦锡证明呼吸即燃烧。1859年，达尔文与华莱士以共同祖先与变异统一了生物学。1953年，沃森、克里克、富兰克林和威尔金斯揭示了DNA结构，奠定了遗传的分子基础。人类基因组的完整测序（2003年）与随后的宏基因组学革命，揭示了生物圈令人震撼的多样性。",
    },
    current: {
      en: "Synthetic biology now designs organisms with non-natural amino acids, expanded genetic alphabets, and minimal genomes (JCVI-syn3A has 473 genes). Single-cell RNA sequencing resolves the transcriptional identity of every cell in an organism. AlphaFold2 and its successors have largely solved the protein-folding problem, accelerating drug discovery and enzyme engineering. The origin-of-life field is converging on the RNA World as the most plausible early replicator, though the precise chemistry of the first cell membrane remains contested.",
      zh: "合成生物学如今已能设计含非天然氨基酸、扩展遗传字母表和最简基因组的生命体（JCVI-syn3A仅含473个基因）。单细胞RNA测序可解析生物体中每个细胞的转录身份。AlphaFold2及其后继者基本解决了蛋白质折叠问题，加速了药物发现与酶工程进展。生命起源领域正逐渐汇聚于RNA世界假说，尽管最初细胞膜的精确化学机制仍存争议。",
    },
    future: {
      en: "The creation of fully synthetic life forms with custom metabolisms could open routes to programmable materials and living medicines. Understanding the universal principles of life — if they exist — may reveal whether life is a rare cosmic accident or a near-inevitable thermodynamic attractor. The discovery of biosignatures on other worlds would be the most consequential finding in the history of science, transforming life from a local curiosity into a cosmic category.",
      zh: "创造具有定制代谢的完全合成生命体，可能开辟可编程材料与活体药物的新路径。理解生命的普遍原理——若其存在——将揭示生命究竟是宇宙中罕见的偶然，还是近乎不可避免的热力学吸引子。在其他星球发现生物特征将是科学史上最重大的发现，使生命从局部奇特现象升华为宇宙级别的范畴。",
    },
    relationships: [
      "entropy-engine",
      "information-engine",
      "consciousness-engine",
      "gene-editing-engine",
      "health-engine",
      "matter-engine",
    ],
  },

  "consciousness-engine": {
    tagline: {
      en: "The hard problem of why anything feels like something.",
      zh: "为何任何事物都会有所感受——意识的难题。",
    },
    whatIs: {
      en: "Consciousness is the presence of subjective experience: the redness of red, the pain of pain, the sense of being a unified self persisting through time. It encompasses phenomenal experience (qualia), access consciousness (information available for report and reasoning), and self-awareness. Despite a century of neuroscience, no consensus explanation accounts for why physical processes give rise to inner experience.",
      zh: "意识是主观体验的存在：红色之红、疼痛之痛、作为一个在时间中持续存在的统一自我的感受。它涵盖现象体验（感质）、通达意识（可供报告与推理的信息）以及自我意识。尽管神经科学已有百年积累，仍无共识性解释能说明物理过程为何会产生内在体验。",
    },
    whyExists: {
      en: "From an evolutionary perspective, consciousness may confer selective advantages by enabling flexible, context-sensitive behavior that rigid reflex arcs cannot provide. Yet why this information integration must be accompanied by subjective feeling — Chalmers' hard problem — has no agreed answer. Some theorists argue consciousness is computationally necessary for certain kinds of learning; others treat it as an epiphenomenon riding on functional processes.",
      zh: "从进化角度看，意识可能通过实现刚性反射弧无法提供的灵活、情境敏感行为而带来选择优势。然而，为何这种信息整合必须伴随主观感受——查默斯的难题——至今无共识答案。部分理论家认为意识在特定类型的学习中是计算上必要的；另一些人则将其视为功能性过程上的附带现象。",
    },
    howWorks: {
      en: "Leading mechanistic theories include Global Workspace Theory (Baars, Dehaene), which proposes that consciousness arises when information is broadcast across a distributed cortical workspace, enabling widespread cognitive access. Integrated Information Theory (Tononi) defines consciousness as a mathematical property (phi) of causal integration in a system. Predictive Processing frameworks (Friston) cast conscious perception as the brain actively minimizing surprise by updating a generative model of the world. Neural correlates of consciousness (NCCs) are mapped using EEG, fMRI, and single-unit recordings.",
      zh: "主要机制理论包括：全局工作空间理论（巴尔斯、德阿纳）——提出当信息在分布式皮层工作空间中广播时意识涌现，实现广泛的认知通达；整合信息理论（托诺尼）——将意识定义为系统因果整合的数学属性（phi）；预测加工框架（弗里斯顿）——将有意识的感知描述为大脑通过更新世界生成模型主动最小化惊异。意识的神经相关物通过脑电图、功能磁共振和单单元记录进行映射。",
    },
    history: {
      en: "Descartes separated mind and body as distinct substances, inaugurating the mind-body problem. James described the stream of consciousness as continuous and selective in 1890. Freud charted unconscious mental processes, establishing that much cognition is inaccessible to introspection. The cognitive revolution of the 1950s-60s re-admitted mental representations to scientific discourse. Crick and Koch launched the modern neuroscience of consciousness in 1990 with their NCC program, turning the question from philosophy into empirical science.",
      zh: "笛卡尔将心灵与身体分为不同实体，开启了身心问题。詹姆斯于1890年将意识流描述为连续且有选择性的。弗洛伊德绘制了无意识心理过程的图景，确立了大量认知对内省不可及的事实。1950至60年代的认知革命将心理表征重新引入科学话语。克里克与科赫于1990年启动神经相关物研究计划，将意识问题从哲学转化为实证科学。",
    },
    current: {
      en: "Large-scale adversarial collaborations now test IIT, GWT, and Higher-Order Theories using pre-registered experiments with standardized stimuli. The Allen Institute's MindScope project maps visual cortex at synapse resolution. Studies of unresponsive patients using TMS-EEG complexity measures (Perturbational Complexity Index) are distinguishing vegetative from minimally conscious states with clinical precision. The relationship between attention and consciousness is being disentangled: they dissociate in perceptual rivalry and inattentional blindness paradigms.",
      zh: "大规模对抗性合作研究正通过预先注册的标准化刺激实验，检验整合信息理论、全局工作空间理论和高阶理论。艾伦脑科学研究所的MindScope项目以突触分辨率绘制视觉皮层图谱。利用TMS-EEG复杂度测量（扰动复杂度指数）对无反应患者进行研究，正以临床精度区分植物状态与微意识状态。注意与意识之间的关系正被厘清：两者在知觉竞争与非注意性盲目范式中出现分离。",
    },
    future: {
      en: "If consciousness can be mathematically characterized, it may become possible to build a consciousness-meter useful in medicine and AI ethics. The question of machine consciousness will intensify as large models exhibit increasingly sophisticated introspective reports. Understanding consciousness could reframe our treatment of animals, neonates, and future AI systems. The deepest possibility — that consciousness is a fundamental feature of reality rather than a derivative of computation — remains philosophically open.",
      zh: "若意识能被数学刻画，或许可以建造在医学与人工智能伦理中有用的意识测量仪。随着大型模型展现出日益复杂的内省报告，机器意识问题将更加迫切。理解意识可能重塑我们对待动物、新生儿以及未来人工智能系统的方式。最深层的可能性——意识是现实的基本特征而非计算的派生物——在哲学上仍是开放问题。",
    },
    relationships: [
      "life-engine",
      "perception-engine",
      "intelligence-bio-engine",
      "machine-consciousness-engine",
      "bci-engine",
      "imagination-engine",
    ],
  },

  "perception-engine": {
    tagline: {
      en: "Reality is a controlled hallucination the brain constructs to survive.",
      zh: "现实是大脑为求生存而构建的受控幻觉。",
    },
    whatIs: {
      en: "Perception is the active construction of a model of the world from noisy, incomplete sensory signals. It is not passive reception but a process of inference: the brain combines prior expectations with incoming evidence to produce a best-guess representation. The result is a vivid, seamless phenomenal world that systematically departs from the physical stimulus in ways that reveal the brain's generative model.",
      zh: "知觉是从嘈杂、不完整的感官信号中主动构建世界模型的过程。它不是被动接收，而是一种推理过程：大脑将先验期望与传入证据相结合，产生最优猜测的表征。结果是一个生动、无缝的现象世界，它以揭示大脑生成模型的方式系统性地偏离物理刺激。",
    },
    whyExists: {
      en: "Accurate perception of the environment is a prerequisite for adaptive behavior. Natural selection shaped sensory systems not to represent the world truthfully but to extract action-relevant information efficiently — which is why perception is fast, automatic, and prone to predictable illusions at ecological boundaries. The gap between stimulus and percept is where evolution's trade-offs are most visible.",
      zh: "对环境的准确感知是适应性行为的前提。自然选择塑造感官系统的目的，不是真实地表征世界，而是高效提取与行动相关的信息——这正是为何知觉既快速自动又在生态边界处容易产生可预测幻觉的原因。刺激与感知之间的鸿沟，是进化权衡最为显现的地方。",
    },
    howWorks: {
      en: "In vision, photoreceptors transduce light into neural signals that undergo hierarchical processing: V1 encodes edges and orientation, V2/V4 encode color and texture, IT cortex encodes objects and faces. Predictive coding proposes that higher areas send top-down predictions while lower areas relay only the prediction error. In the auditory system, the cochlea performs a mechanical Fourier transform; subsequent processing extracts pitch, timbre, and spatial location. Multisensory integration obeys Bayesian principles: cues are combined weighted by their reliability.",
      zh: "在视觉中，光感受器将光转换为神经信号，经过层级处理：V1区编码边缘与方向，V2/V4区编码颜色与纹理，颞下皮层编码物体与面孔。预测编码理论提出，高级区域发送自上而下的预测，低级区域只传递预测误差。在听觉系统中，耳蜗执行机械傅里叶变换；后续处理提取音高、音色和空间位置。多感官整合遵循贝叶斯原则：线索按其可靠性加权合并。",
    },
    history: {
      en: "Helmholtz introduced the concept of perception as unconscious inference in the 19th century, anticipating modern Bayesian accounts. Gestalt psychology catalogued organizational principles (figure-ground, grouping) that top-down theories later mechanized. Gibson challenged computationalism with his ecological theory of direct perception (affordances), arguing the environment contains sufficient information without internal modeling. Hubel and Wiesel's Nobel-winning work on orientation-selective neurons in cat V1 (1959) anchored the neural basis of feature detection.",
      zh: "亥姆霍兹于19世纪引入知觉作为无意识推理的概念，预示了现代贝叶斯理论。格式塔心理学归纳了组织原则（图底、分组），这些原则后来被自上而下的理论机械化。吉布森以其生态直接知觉理论（可供性）挑战了计算主义，认为环境本身包含充足信息而无需内部建模。胡贝尔和维瑟尔关于猫V1区方向选择神经元的诺贝尔获奖研究（1959年）奠定了特征探测的神经基础。",
    },
    current: {
      en: "Deep convolutional networks trained on ImageNet achieve human-level object recognition and their intermediate representations align with primate ventral-stream neurons at multiple levels, providing a computational existence proof for hierarchical feature learning. But they fail systematically on adversarial examples and out-of-distribution images in ways biological vision does not, suggesting biological perception uses richer priors. Neural population codes, decoded by high-density ECoG, can now reconstruct heard speech and viewed images from cortical signals.",
      zh: "在ImageNet上训练的深度卷积网络达到了人类水平的物体识别能力，其中间表征在多个层次上与灵长类腹侧流神经元对齐，为层级特征学习提供了计算存在性证明。但它们在对抗样本和分布外图像上的系统性失败与生物视觉不同，暗示生物知觉使用了更丰富的先验。通过高密度皮层脑电图解码的神经元群编码，现已能从皮层信号重建听到的语音和看到的图像。",
    },
    future: {
      en: "Brain-computer interfaces will soon allow real-time decoding of perceptual experience, with potential therapeutic uses in restoring vision and hearing. Synthetic perceptual channels — delivering information in non-natural modalities through sensory substitution — may expand the effective bandwidth of human cognition. Fundamental questions about perceptual binding (how disparate features are unified into a single object) and the neural basis of attention remain unsolved and consequential for AI architectures.",
      zh: "脑机接口将很快实现对感知体验的实时解码，在恢复视觉和听觉方面具有潜在的治疗用途。通过感官替代传递非自然模态信息的合成感知通道，可能扩展人类认知的有效带宽。关于感知绑定（不同特征如何统一为单一物体）和注意力神经基础的根本问题仍未解决，对人工智能架构具有重要意义。",
    },
    relationships: [
      "consciousness-engine",
      "intelligence-bio-engine",
      "bci-engine",
      "ai-engine",
      "virtual-reality-engine",
      "life-engine",
    ],
  },

  "intelligence-bio-engine": {
    tagline: {
      en: "Five hundred million years of brains solving survival problems.",
      zh: "五亿年大脑进化解决生存难题的历程。",
    },
    whatIs: {
      en: "Biological intelligence is the capacity of nervous systems to acquire, represent, and use information to guide adaptive behavior. It spans reflex arcs in sea slugs, the spatial navigation of insects, the episodic memory of corvids, the causal reasoning of great apes, and the recursive language and abstract thought of Homo sapiens. Intelligence is not a single faculty but a family of computations instantiated in neural architectures shaped by evolutionary pressure.",
      zh: "生物智力是神经系统获取、表征和利用信息以指导适应性行为的能力。它涵盖海蛞蝓的反射弧、昆虫的空间导航、鸦科鸟类的情节记忆、类人猿的因果推理，以及智人的递归语言和抽象思维。智力不是单一能力，而是一族由进化压力塑造的神经架构所实现的计算。",
    },
    whyExists: {
      en: "Intelligence evolved because environments are complex, variable, and partially predictable: fixed behavioral programs cannot cope with the full range of ecological contingencies. Neural tissue is metabolically expensive — the human brain uses 20% of resting energy — so intelligence persists only when its benefits in survival and reproduction outweigh its costs. The evolution of large brains in primates correlates with social complexity (Dunbar's social brain hypothesis) and ecological flexibility.",
      zh: "智力之所以进化，是因为环境复杂、多变且部分可预测：固定的行为程序无法应对全部生态偶然性。神经组织在代谢上代价高昂——人类大脑消耗静息能量的20%——因此智力只有在生存与繁殖收益超过代价时才得以持续。灵长类大脑的进化与社会复杂性（邓巴的社会脑假说）和生态灵活性相关。",
    },
    howWorks: {
      en: "Nervous systems implement intelligence through specialized circuits: the hippocampus constructs cognitive maps and consolidates episodic memories; the prefrontal cortex supports working memory, planning, and cognitive control; the cerebellum fine-tunes motor prediction; the amygdala assigns emotional salience. At the cellular level, synaptic plasticity (LTP and LTD) is the substrate of learning. The neocortex — uniquely expanded in mammals — operates as a hierarchical prediction machine, with six layers exchanging feedforward and feedback signals.",
      zh: "神经系统通过专门化回路实现智力：海马体构建认知地图并巩固情节记忆；前额叶皮层支持工作记忆、计划与认知控制；小脑精细化运动预测；杏仁核赋予情绪显著性。在细胞层面，突触可塑性（长时程增强与长时程抑制）是学习的基础。在哺乳动物中独特扩展的新皮层作为层级预测机器运行，六层结构交换前馈与反馈信号。",
    },
    history: {
      en: "Aristotle ranked animals by complexity of soul, laying the first comparative framework. Darwin extended this to propose continuity of mind across species in The Descent of Man (1871). Pavlov and Skinner mapped associative learning in dogs and pigeons, founding behaviorism. Tolman's cognitive map experiments with rats (1948) demonstrated internal representations, anticipating cognitive science. The discovery of place cells (O'Keefe, 1971) and grid cells (Moser et al., 2005) grounded spatial cognition in identifiable neural circuits.",
      zh: "亚里士多德按灵魂的复杂性对动物进行排列，建立了最早的比较框架。达尔文在《人类的由来》（1871年）中将其扩展，提出跨物种心智连续性。巴甫洛夫和斯金纳在狗和鸽子身上绘制了联结学习的图景，奠定了行为主义。托尔曼对大鼠认知地图的实验（1948年）证明了内部表征的存在，预示了认知科学的到来。位置细胞（奥基夫，1971年）和网格细胞（莫泽尔等，2005年）的发现，将空间认知扎根于可识别的神经回路。",
    },
    current: {
      en: "Comparative cognition studies reveal tool use in crows and octopuses, metacognition in monkeys, and theory of mind in great apes, dissolving anthropocentric boundaries. Optogenetics and calcium imaging allow millisecond-resolution tracking of circuits during learning. The Human Connectome Project and Janelia's FlyEM project (complete Drosophila connectome, 2023) are providing wiring diagrams to constrain computational models. Large-scale twin studies partition variance in g (general intelligence) into genetic (~50%) and environmental components.",
      zh: "比较认知研究揭示了乌鸦和章鱼的工具使用、猴子的元认知以及类人猿的心理理论，消解了以人类为中心的界限。光遗传学和钙成像技术允许在学习过程中以毫秒分辨率追踪回路。人类连接组计划和加内利亚的FlyEM项目（2023年完成果蝇连接组）正在提供用以约束计算模型的接线图。大规模双胞胎研究将一般智力（g因子）的方差分解为遗传（约50%）和环境成分。",
    },
    future: {
      en: "Neuralink-class BCIs may augment human working memory and sensorimotor precision within a decade. The key open question is the neural code: how information is represented in population activity patterns across brain regions. Solving this would unlock the ability to read and write neural states arbitrarily. The evolutionary history of intelligence also raises questions about alternative cognitive architectures — distributed nervous systems in cephalopods suggest intelligence does not require centralization.",
      zh: "Neuralink级别的脑机接口可能在十年内增强人类的工作记忆和感觉运动精度。核心开放问题是神经编码：信息如何在跨脑区的神经元群活动模式中表征。解决这一问题将开启任意读写神经状态的能力。智力的进化史也引发了关于替代认知架构的思考——头足类动物的分布式神经系统表明，智力并不要求集中化。",
    },
    relationships: [
      "life-engine",
      "consciousness-engine",
      "perception-engine",
      "ai-engine",
      "imagination-engine",
      "gene-editing-engine",
    ],
  },

  "imagination-engine": {
    tagline: {
      en: "The mind simulates futures that do not yet exist in order to build them.",
      zh: "心灵模拟尚不存在的未来，以便将其创造出来。",
    },
    whatIs: {
      en: "Imagination is the cognitive capacity to represent states of affairs that are not currently perceived: memories of the past, simulations of the future, counterfactual alternatives to the present, and entirely fictional worlds. It is the generative engine of planning, empathy, creativity, and narrative. Unlike perception, imagination operates predominantly on internally generated signals, though it recruits overlapping neural substrates.",
      zh: "想象力是表征当前未被感知之事态的认知能力：过去的记忆、对未来的模拟、对现实的反事实替代，以及完全虚构的世界。它是规划、共情、创造力和叙事的生成引擎。与知觉不同，想象力主要作用于内部生成的信号，尽管它调用了与感知重叠的神经底物。",
    },
    whyExists: {
      en: "Mental simulation of future scenarios allows organisms to evaluate options before committing costly real-world actions — a form of virtual natural selection over behavioral possibilities. Prospective memory, counterfactual reasoning, and theory of mind all depend on imaginative capacity. From an evolutionary standpoint, imagination may have co-evolved with language, since both involve combinatorial composition of elements to produce novel structures.",
      zh: "对未来情景的心理模拟，使生命体能够在付出高昂现实代价之前评估选项——一种针对行为可能性的虚拟自然选择。前瞻性记忆、反事实推理和心理理论都依赖于想象能力。从进化角度看，想象力可能与语言共同进化，因为两者都涉及元素的组合以产生新颖结构。",
    },
    howWorks: {
      en: "The default mode network (DMN) — medial prefrontal cortex, posterior cingulate, hippocampus, and angular gyrus — is the neural substrate of internally directed cognition, active during rest, daydreaming, future planning, and narrative comprehension. The hippocampus performs scene construction by binding disparate elements into spatiotemporal contexts; its role is not merely archival but generative. Mental imagery recruits early visual cortex in a retinotopic fashion, demonstrating that perception and imagination share representational machinery.",
      zh: "默认模式网络（DMN）——内侧前额叶皮层、后扣带回、海马体和角回——是内部导向认知的神经底物，在休息、白日梦、未来规划和叙事理解期间处于活跃状态。海马体通过将不同元素绑定到时空背景中来执行场景构建；其作用不仅是存档，更是生成。心理意象以视网膜拓扑方式调用早期视觉皮层，证明知觉与想象共享表征机制。",
    },
    history: {
      en: "Galton's 1880 questionnaire on mental imagery revealed striking individual differences in vividness, founding the scientific study of imagination. Bartlett's Remembering (1932) showed memory as reconstructive rather than reproductive, linking imagination to recall. Tulving's episodic memory framework (1972) identified the hippocampus as crucial for mental time travel. The discovery that patients with hippocampal damage are impaired not only in remembering the past but in imagining the future (Hassabis et al., 2007) established the constructive memory hypothesis.",
      zh: "高尔顿1880年关于心理意象的调查揭示了生动性上显著的个体差异，开创了想象力的科学研究。巴特利特的《记忆》（1932年）表明记忆是重构性而非复现性的，将想象与回忆联系起来。图尔文的情节记忆框架（1972年）确定了海马体对心理时间旅行的关键作用。海马体损伤患者不仅难以回忆过去、也难以想象未来的发现（哈萨比斯等，2007年）确立了建构性记忆假说。",
    },
    current: {
      en: "Task-based fMRI has mapped the DMN's fine-grained organization and identified its anticorrelation with task-positive networks, suggesting imagination and focused execution compete for neural resources. Aphantasia — the absence of visual mental imagery in 2-4% of the population — offers a natural experiment dissociating imagination from creativity (aphantasics can be highly creative verbally). AI generative models trained on image and text datasets perform a form of artificial imagination, raising questions about whether the computational process shares features with the biological one.",
      zh: "任务态功能磁共振成像已绘制出默认模式网络的精细组织，并发现其与任务正向网络的反相关，表明想象与专注执行竞争神经资源。幻象缺失症——2-4%的人群缺乏视觉心理意象——提供了将想象与创造力分离的自然实验（幻象缺失者在语言方面可以极具创造力）。在图像和文本数据集上训练的人工智能生成模型执行了一种人工想象，引发了关于该计算过程是否与生物过程共享特征的问题。",
    },
    future: {
      en: "Decoding imaginative content from neural signals using BCIs could allow direct mind-to-mind or mind-to-screen communication, with profound implications for art and communication. Pharmacological and neurofeedback modulation of DMN activity may enhance creative imagination or treat its disorders (intrusive rumination in depression). The deepest open question is how imagination contributes to consciousness: is the felt quality of a mental image the same kind of thing as the felt quality of a percept, or a fundamentally different phenomenon?",
      zh: "利用脑机接口从神经信号中解码想象内容，可能实现直接的心灵间或心灵到屏幕的通信，对艺术与通信具有深远影响。通过药理学和神经反馈调节默认模式网络活动，可能增强创造性想象力或治疗其障碍（抑郁症中的侵入性沉思）。最深层的开放问题是想象如何参与意识：心理意象的感受质与知觉的感受质是同类事物，还是根本不同的现象？",
    },
    relationships: [
      "consciousness-engine",
      "intelligence-bio-engine",
      "creativity-engine",
      "perception-engine",
      "ai-engine",
      "virtual-reality-engine",
    ],
  },

  "creativity-engine": {
    tagline: {
      en: "Novelty that survives the test of usefulness, beauty, or truth.",
      zh: "经得住实用性、美或真理检验的新颖性。",
    },
    whatIs: {
      en: "Creativity is the capacity to generate ideas, artifacts, or solutions that are both novel and valuable in a given domain. It is not randomness — arbitrary variation produces noise — but structured exploration of possibility spaces, guided by aesthetic or functional judgment. Creativity operates across scales: from improvisational jazz to Darwinian evolution, from a child combining words in a new way to Ramanujan deriving unexpected theorems.",
      zh: "创造力是在特定领域产生新颖且有价值的想法、作品或解决方案的能力。它不是随机性——任意变异只会产生噪声——而是在美学或功能判断的引导下，对可能性空间的有结构探索。创造力跨越尺度运作：从即兴爵士到达尔文进化，从儿童以新方式组合词汇到拉马努金推导出意想不到的定理。",
    },
    whyExists: {
      en: "Creativity is a response to novelty in the environment and the limits of existing solutions. It provides adaptive value when the cost-benefit ratio of existing behaviors deteriorates. In human culture, creativity is the engine of cumulative technological and artistic progress — each generation inherits, modifies, and extends the accumulated solutions of previous generations in a process analogous to genetic evolution but operating at the speed of ideas.",
      zh: "创造力是对环境新颖性和现有解决方案局限性的回应。当现有行为的成本收益比恶化时，它提供适应性价值。在人类文化中，创造力是累积性技术和艺术进步的引擎——每一代人都在一个类似基因进化但以思想速度运作的过程中，继承、修改和扩展前辈积累的解决方案。",
    },
    howWorks: {
      en: "Cognitive theories of creativity emphasize three processes: generation (producing candidate ideas through association, analogy, or recombination), evaluation (testing candidates against domain constraints), and elaboration (refining and implementing selected ideas). The brain's default mode network generates divergent possibilities; the executive control network provides convergent evaluation; high creativity correlates with dynamic coupling between these normally anticorrelated networks. The incubation effect — creative insights emerging after periods of rest — may reflect unconscious constraint relaxation.",
      zh: "创造力的认知理论强调三个过程：生成（通过联想、类比或重组产生候选想法）、评估（根据领域约束检验候选想法）和精化（精炼并实施选定想法）。大脑的默认模式网络产生发散性可能性；执行控制网络提供收敛性评估；高创造力与这两个通常反相关网络之间的动态耦合相关。孵化效应——创意洞见在休息后涌现——可能反映了无意识的约束松弛。",
    },
    history: {
      en: "For most of Western history, creativity was attributed to divine inspiration or genius, not psychological mechanism. Galton's Hereditary Genius (1869) treated it as a heritable trait. Wallas (1926) proposed the four-stage model (preparation, incubation, illumination, verification) that structured research for decades. Guilford's divergent production construct (1950) made creativity measurable, launching psychometric studies. Csikszentmihalyi shifted focus from the individual to the systems model: creativity emerges at the intersection of domain knowledge, field gatekeepers, and individual variation (1988).",
      zh: "在西方历史的大部分时间里，创造力被归因于神圣灵感或天才，而非心理机制。高尔顿的《遗传的天才》（1869年）将其视为可遗传特征。华拉斯（1926年）提出的四阶段模型（准备、孵化、顿悟、验证）主导了数十年的研究。吉尔福德的发散性生产构念（1950年）使创造力可测量，开启了心理测量研究。齐克森米哈里将焦点从个体转向系统模型：创造力涌现于领域知识、领域守门人与个体差异的交汇处（1988年）。",
    },
    current: {
      en: "Generative AI systems (diffusion models, large language models, AlphaCode) produce artifacts judged by human evaluators as creative — yet they operate without intrinsic motivation, aesthetic experience, or cumulative cultural embedding. This challenges definitions but also provides a new experimental tool: by ablating components of generative models, researchers can test theories of what is computationally sufficient for creative output. Neuroimaging studies confirm that highly creative individuals show stronger default-executive coupling and richer semantic spreading activation.",
      zh: "生成式人工智能系统（扩散模型、大语言模型、AlphaCode）产生的作品被人类评估者判断为具有创造性——但它们在没有内在动机、审美体验或累积文化嵌入的情况下运作。这对定义提出了挑战，也提供了一种新的实验工具：通过消融生成模型的组件，研究人员可以检验什么在计算上足以产生创造性输出的理论。神经成像研究证实，高创造力个体表现出更强的默认-执行耦合和更丰富的语义扩散激活。",
    },
    future: {
      en: "Human-AI co-creative systems may shift the bottleneck of artistic and scientific production from ideation to curation and integration. The crucial unresolved question is whether creativity requires genuine understanding — the ability to grasp why an idea matters — or whether it can be fully characterized as a combinatorial search process. If the former, then truly creative AI will require a solution to the understanding problem, likely entangled with consciousness.",
      zh: "人类-人工智能协同创造系统可能将艺术和科学生产的瓶颈从构思转移到策划与整合。关键的未解问题是：创造力是否需要真正的理解——把握一个想法为何重要的能力——还是可以完全被描述为一个组合搜索过程。如果是前者，那么真正具有创造力的人工智能将需要解决理解问题，这很可能与意识问题纠缠在一起。",
    },
    relationships: [
      "imagination-engine",
      "intelligence-bio-engine",
      "consciousness-engine",
      "ai-engine",
      "llm-engine",
      "happiness-engine",
    ],
  },

  "happiness-engine": {
    tagline: {
      en: "Hedonic signals that were never designed for the world we built.",
      zh: "从未为我们所建造的世界而设计的享乐信号。",
    },
    whatIs: {
      en: "Happiness encompasses both hedonic experience (momentary pleasure and the absence of pain) and eudaimonic well-being (a life of meaning, engagement, and flourishing). At the neural level it is implemented by reward and affective systems: dopaminergic circuits encoding prediction errors, opioid circuits mediating pleasure, and serotonergic circuits modulating mood and social belonging. These systems evolved to guide adaptive behavior but produce systematic mismatches in modern environments rich with supernormal stimuli.",
      zh: "幸福包括享乐体验（瞬间快乐与痛苦的缺失）和幸福感（有意义、投入与繁荣的生活）。在神经层面，它由奖励和情感系统实现：编码预测误差的多巴胺能回路、介导快乐的阿片类回路，以及调节情绪和社会归属感的血清素能回路。这些系统进化为引导适应性行为，但在充满超常刺激的现代环境中产生系统性错配。",
    },
    whyExists: {
      en: "Affective states evolved as compressed evaluative signals: pain signals tissue damage, pleasure signals resource acquisition or social bonding, boredom signals the opportunity cost of current activity. They function as a fast heuristic layer beneath slower deliberative reasoning. The set-point theory proposes a genetically anchored baseline happiness that circumstances temporarily perturb; adaptation brings returns to baseline, explaining both hedonic adaptation and the limited long-term impact of most life events on subjective well-being.",
      zh: "情感状态进化为压缩的评估信号：疼痛信号组织损伤，快乐信号资源获取或社会纽带，无聊信号当前活动的机会成本。它们在较慢的审议性推理之下发挥快速启发式层的作用。设定值理论提出一种基因锚定的基线幸福感，环境会暂时扰动它；适应将其带回基线，解释了享乐适应以及大多数生活事件对主观幸福感影响有限的原因。",
    },
    howWorks: {
      en: "The mesolimbic dopamine pathway projects from the ventral tegmental area to the nucleus accumbens and prefrontal cortex, encoding reward prediction errors that drive learning. But dopamine signals wanting rather than liking: opioid hotspots in the nucleus accumbens and ventral pallidum generate the hedonic gloss of pleasure. The amygdala and anterior insula process negative affect and pain. Cortisol and the HPA axis mediate the sustained negative affect of stress. Positive psychology research identifies consistent predictors of well-being: social connection, autonomy, competence, meaning, and mindful engagement.",
      zh: "中脑边缘多巴胺通路从腹侧被盖区投射至伏隔核和前额叶皮层，编码驱动学习的奖励预测误差。但多巴胺信号的是渴望而非喜欢：伏隔核和腹侧苍白球中的阿片类热点产生快乐的享乐光泽。杏仁核和前岛叶处理负性情感和疼痛。皮质醇和下丘脑-垂体-肾上腺轴介导压力的持续负性情感。积极心理学研究确定了幸福感的一致预测因子：社会联结、自主性、胜任感、意义和正念投入。",
    },
    history: {
      en: "Epicurus distinguished kinetic pleasure (active enjoyment) from katastematic pleasure (tranquil contentment), anticipating the hedonic-eudaimonic distinction. Bentham's utilitarianism (1789) proposed pleasure and pain as the sovereign masters of conduct, motivating the scientific measurement of happiness. Skinner's operant conditioning framed behavior entirely in terms of reinforcement. Seligman and Csikszentmihalyi launched positive psychology as a discipline in 2000, redirecting clinical psychology from pathology to flourishing. The Easterlin Paradox (1974) — that rising national income does not produce rising national happiness — challenged simple economic models of welfare.",
      zh: "伊壁鸠鲁区分了动态快乐（积极享受）与静态快乐（平静满足），预示了享乐与幸福感的区分。边沁的功利主义（1789年）将快乐与痛苦视为行为的主权主人，推动了幸福感的科学测量。斯金纳以强化的角度构建了全部行为。塞利格曼和齐克森米哈里于2000年将积极心理学作为一门学科启动，将临床心理学从病理学重新导向繁荣。伊斯特林悖论（1974年）——国家收入增长并不带来国家幸福感增长——挑战了简单的经济福利模型。",
    },
    current: {
      en: "The World Happiness Report tracks subjective well-being across 150 countries, consistently finding that social trust, health, and autonomy outweigh material wealth beyond a subsistence threshold. Affective neuroscience using real-time fMRI and ESM (experience sampling) is mapping the temporal dynamics of mood. The relationship between social media use and adolescent mental health is intensely debated, with robust correlational evidence for negative effects on girls. Ketamine and psilocybin are entering clinical use for treatment-resistant depression, suggesting that rapid plasticity induction can shift affective set-points.",
      zh: "世界幸福报告追踪150个国家的主观幸福感，持续发现社会信任、健康和自主性在超过维持生计门槛后优于物质财富。使用实时功能磁共振成像和经验抽样法的情感神经科学正在绘制情绪的时间动态。社交媒体使用与青少年心理健康之间的关系受到激烈争论，有关女孩负面影响的强有力相关证据已出现。氯胺酮和裸盖菇素正进入难治性抑郁症的临床应用，表明快速可塑性诱导能够改变情感设定值。",
    },
    future: {
      en: "Precision affective medicine — targeting specific circuits with closed-loop neurostimulation or pharmacology based on individual neural phenotype — may enable reliable treatment of mood disorders without global side effects. Brain-computer interfaces that sense and modulate affective states raise profound questions about authenticity and autonomy: is a pharmacologically induced state of well-being genuinely one's own? The long-term challenge is designing institutions, technologies, and social environments that are compatible with human flourishing rather than optimized for engagement at the expense of it.",
      zh: "精准情感医学——基于个体神经表型，通过闭环神经刺激或药理学靶向特定回路——可能实现无全身副作用的情绪障碍可靠治疗。感知和调节情感状态的脑机接口引发了关于真实性和自主性的深刻问题：药理学诱导的幸福状态是否真正属于自己？长期挑战在于设计与人类繁荣相容的机构、技术和社会环境，而非以牺牲繁荣为代价优化参与度。",
    },
    relationships: [
      "consciousness-engine",
      "health-engine",
      "intelligence-bio-engine",
      "creativity-engine",
      "life-engine",
      "human-rights-engine",
    ],
  },

  "health-engine": {
    tagline: {
      en: "The dynamic equilibrium between an organism and every threat to its continuity.",
      zh: "生命体与一切威胁其持续存在之力量之间的动态平衡。",
    },
    whatIs: {
      en: "Health is the sustained capacity of an organism to maintain homeostasis — the coordinated regulation of temperature, pH, osmolarity, blood glucose, immune status, and hundreds of other variables within viable ranges — in the face of internal and external perturbations. It is not a static state but a dynamic process of continuous adaptation. Disease is the failure or dysregulation of homeostatic mechanisms, whether by pathogen invasion, genetic error, environmental insult, or the cumulative damage of aging.",
      zh: "健康是生命体面对内外扰动，持续维持稳态的能力——对温度、pH值、渗透压、血糖、免疫状态及数百个其他变量在可存活范围内的协调调节。它不是静止状态，而是持续适应的动态过程。疾病是稳态机制的失败或失调，无论是病原体入侵、基因错误、环境侵害，还是衰老的累积损伤。",
    },
    whyExists: {
      en: "Life requires health because metabolism, reproduction, and behavior all depend on the integrity of molecular and cellular machinery. The investment of multicellular organisms in immune systems, DNA repair, cellular quality control (autophagy, proteostasis), and antioxidant defenses reflects the constant evolutionary pressure from pathogens, mutagens, and the thermodynamic tendency toward disorder. Health, in this sense, is the ongoing victory of organized complexity over entropy.",
      zh: "生命需要健康，因为代谢、繁殖和行为都依赖分子与细胞机制的完整性。多细胞生物对免疫系统、DNA修复、细胞质量控制（自噬、蛋白稳态）和抗氧化防御的投资，反映了来自病原体、诱变剂以及热力学走向无序趋势的持续进化压力。在这个意义上，健康是有组织的复杂性对熵的持续胜利。",
    },
    howWorks: {
      en: "Homeostasis is implemented through nested feedback loops: the autonomic nervous system provides fast second-to-second regulation; the endocrine system provides slower hour-to-day regulation via hormones; the immune system provides adaptive long-term defense through clonal selection of lymphocytes. Inflammation is a double-edged sword: acute inflammation clears pathogens and repairs tissue, but chronic low-grade inflammation drives cardiovascular disease, neurodegeneration, and metabolic syndrome. Epigenetic regulation links environmental inputs to gene expression, making health partially a product of biography as well as genetics.",
      zh: "稳态通过嵌套反馈回路实现：自主神经系统提供秒级的快速调节；内分泌系统通过激素提供较慢的小时至天级调节；免疫系统通过淋巴细胞的克隆选择提供适应性长期防御。炎症是一把双刃剑：急性炎症清除病原体并修复组织，但慢性低度炎症驱动心血管疾病、神经退行性变和代谢综合征。表观遗传调控将环境输入与基因表达联系起来，使健康部分成为传记的产物，而不仅仅是遗传学的产物。",
    },
    history: {
      en: "Hippocrates grounded medicine in natural causation (humoral theory) rather than supernatural agency. Pasteur and Koch's germ theory (1850s-1880s) established pathogens as specific causal agents, revolutionizing epidemiology. Fleming's discovery of penicillin (1928) and Waksman's streptomycin opened the antibiotic era, dramatically reducing infectious mortality. The identification of DNA structure enabled molecular medicine: understanding disease as molecular malfunction rather than merely clinical syndrome. The Human Genome Project accelerated the search for genetic risk factors and targeted therapies.",
      zh: "希波克拉底将医学植根于自然因果（体液理论），而非超自然力量。巴斯德和科赫的细菌理论（1850-1880年代）确立了病原体作为特定因果因子，彻底改变了流行病学。弗莱明发现青霉素（1928年）和瓦克斯曼的链霉素开启了抗生素时代，大幅降低了感染性死亡率。DNA结构的确认使分子医学成为可能：将疾病理解为分子功能障碍，而非仅仅是临床综合征。人类基因组计划加速了对遗传风险因素和靶向疗法的探索。",
    },
    current: {
      en: "Multi-omics approaches (genomics, proteomics, metabolomics, microbiomics) are replacing single-biomarker medicine with systems-level phenotyping. AlphaFold2 is accelerating structure-based drug design. CAR-T cell therapy achieves durable remissions in some hematologic cancers previously deemed untreatable. GLP-1 receptor agonists (semaglutide, tirzepatide) are producing unprecedented weight loss and cardiometabolic benefits, suggesting obesity has a treatable neuroendocrine basis. Wearable biosensors enable continuous monitoring of glucose, heart rate variability, and sleep architecture, shifting medicine toward proactive rather than reactive care.",
      zh: "多组学方法（基因组学、蛋白质组学、代谢组学、微生物组学）正在用系统水平的表型分析取代单一生物标志物医学。AlphaFold2加速了基于结构的药物设计。CAR-T细胞疗法在一些以前被认为无法治愈的血液学癌症中实现了持久缓解。GLP-1受体激动剂（司美格鲁肽、替扎帕肽）产生了前所未有的减重和心脏代谢获益，表明肥胖具有可治疗的神经内分泌基础。可穿戴生物传感器实现了对血糖、心率变异性和睡眠结构的连续监测，将医学从反应性转向主动性护理。",
    },
    future: {
      en: "The convergence of AI-based diagnostics, gene editing, and synthetic biology points toward personalized medicine at scale: therapies designed for an individual's molecular profile rather than population averages. The central challenge is not technological but systems-level: how to distribute these capabilities equitably, and how to govern the dual-use risks of technologies that can both cure and enhance. Aging itself is increasingly treated as a modifiable risk factor rather than an immutable biological fate.",
      zh: "基于人工智能的诊断、基因编辑与合成生物学的融合，指向规模化个性化医学：针对个体分子特征而非群体平均值设计的疗法。核心挑战不是技术性的，而是系统层面的：如何公平分配这些能力，以及如何治理既能治愈又能增强的技术的两用风险。衰老本身越来越被视为可修改的风险因素，而非不可改变的生物命运。",
    },
    relationships: [
      "life-engine",
      "immortality-engine",
      "gene-editing-engine",
      "happiness-engine",
      "entropy-engine",
      "bci-engine",
    ],
  },

  "immortality-engine": {
    tagline: {
      en: "The oldest human longing meets the youngest sciences.",
      zh: "人类最古老的渴望遭遇最年轻的科学。",
    },
    whatIs: {
      en: "Immortality research encompasses the scientific program to understand, slow, and ultimately reverse biological aging, as well as speculative trajectories toward mind uploading, digital continuity of identity, and cryonic preservation. Aging is now understood not as a programmed necessity but as the accumulation of molecular damage — genomic instability, telomere attrition, epigenetic drift, loss of proteostasis, mitochondrial dysfunction, cellular senescence, stem cell exhaustion, and altered intercellular communication (Lopez-Otin's Hallmarks of Aging, 2013).",
      zh: "永生研究涵盖理解、减缓并最终逆转生物衰老的科学项目，以及关于心灵上传、数字身份连续性和低温保存的推测性轨迹。衰老现在被理解为不是程序性的必然，而是分子损伤的积累——基因组不稳定性、端粒磨损、表观遗传漂移、蛋白稳态丧失、线粒体功能障碍、细胞衰老、干细胞耗竭和细胞间通讯改变（洛佩兹-奥廷的衰老标志，2013年）。",
    },
    whyExists: {
      en: "Aging was tolerated by evolution because selection pressure declines steeply after reproductive age: there is no fitness cost to dying at 90 because most ancestors did not survive to 90. This evolutionary logic means aging is not optimized to be fatal at a specific time — it is simply not optimized against at all past reproductive age. This opens the conceptual door to intervention: unlike death by predation or infection, aging is a process without a specific molecular target but also without a fundamental evolutionary defense.",
      zh: "衰老被进化所容忍，是因为选择压力在生殖年龄后急剧下降：在90岁死亡没有适应性代价，因为大多数祖先没能活到90岁。这种进化逻辑意味着衰老并未被优化为在特定时间致死——它只是在生殖年龄后完全没有被优化对抗。这从概念上为干预打开了大门：与被捕食或感染导致的死亡不同，衰老是一个没有特定分子靶点、但也没有根本进化防御的过程。",
    },
    howWorks: {
      en: "Caloric restriction and rapamycin extend lifespan in model organisms by activating AMPK and inhibiting mTORC1, shifting cellular metabolism toward maintenance over growth. Senolytic drugs (navitoclax, dasatinib plus quercetin) selectively clear senescent cells, restoring tissue function in mouse models. Yamanaka factor reprogramming (Oct4, Sox2, Klf4, c-Myc) can reset the epigenetic clock of aged cells without erasing cellular identity when applied transiently. Parabiosis experiments revealed that young blood plasma factors (GDF11, Klotho) can partially rejuvenate aged tissues, launching a wave of plasma fraction therapies.",
      zh: "卡路里限制和雷帕霉素通过激活AMPK并抑制mTORC1，将细胞代谢从生长转向维护，从而延长模式生物的寿命。衰老细胞清除药物（纳维托克拉布、达沙替尼加槲皮素）选择性地清除衰老细胞，在小鼠模型中恢复组织功能。山中伸弥因子重编程（Oct4、Sox2、Klf4、c-Myc）在短暂应用时可重置衰老细胞的表观遗传时钟，而不擦除细胞身份。异种共生实验揭示了年轻血浆因子（GDF11、Klotho）可以部分逆转衰老组织，引发了血浆分组疗法的浪潮。",
    },
    history: {
      en: "Brown-Sequard's self-injections of testicular extracts (1889) represent an early, misguided attempt at rejuvenation science. Mechnikov proposed that intestinal bacteria produce aging toxins, inspiring Metchnikoff's yogurt cult. McCay's caloric restriction experiments in rats (1935) provided the first reproducible lifespan extension in a vertebrate. Hayflick's discovery of replicative senescence (1961) and the subsequent telomere hypothesis linked cellular aging to molecular clocks. Kenyon's discovery that a single mutation in daf-2 (the C. elegans insulin receptor) doubles worm lifespan (1993) electrified the field by demonstrating that aging is genetically modifiable.",
      zh: "布朗-塞卡德对睾丸提取物的自我注射（1889年）代表了早期对返老还童科学的错误尝试。梅奇尼科夫提出肠道细菌产生衰老毒素，激发了梅奇尼科夫的酸奶崇拜。麦凯对大鼠的卡路里限制实验（1935年）为脊椎动物提供了首个可重现的寿命延长。海弗利克对复制性衰老的发现（1961年）和随后的端粒假说将细胞衰老与分子时钟联系起来。肯扬发现daf-2（秀丽隐杆线虫胰岛素受体）中的单一突变使蠕虫寿命翻倍（1993年），通过证明衰老是遗传可修改的，使该领域大为振奋。",
    },
    current: {
      en: "Altos Labs and the Hevolution Foundation are funding large-scale reprogramming research with over a billion dollars in capital. Epigenetic clocks (Horvath clock, DunedinPACE) provide reliable biological age estimates from methylation patterns, enabling clinical trials to measure aging itself as an endpoint. NAD+ precursors, senolytics, and metformin are in human trials. The TAME trial (Targeting Aging with Metformin) would be the first FDA trial with aging as its primary endpoint. Longevity escape velocity — extending lifespan faster than time passes — remains a provocative framing for the field's ambition.",
      zh: "Altos Labs和Hevolution基金会正以超过十亿美元的资本资助大规模重编程研究。表观遗传时钟（霍瓦斯时钟、DunedinPACE）通过甲基化模式提供可靠的生物年龄估计，使临床试验能够将衰老本身作为终点进行测量。NAD+前体、衰老细胞清除药物和二甲双胍正在进行人体试验。TAME试验（以二甲双胍靶向衰老）将是首个以衰老为主要终点的FDA试验。长寿逃逸速度——以快于时间流逝的速度延长寿命——仍是该领域雄心壮志的挑衅性框架。",
    },
    future: {
      en: "If epigenetic reprogramming can safely reset biological age in humans, the distinction between treatment and enhancement collapses. Mind uploading — transferring a brain's functional organization to a computational substrate — raises unresolved questions of personal identity: is a digital copy of you the same person, or a copy? Cryonics preserves biological tissue at liquid nitrogen temperatures pending future resuscitation technologies that do not yet exist. The social consequences of radical life extension — pension systems, intergenerational equity, political gerontocracy — may prove more tractable than the biology, or more intractable.",
      zh: "如果表观遗传重编程能够安全重置人类生物年龄，治疗与增强之间的区别将会消解。心灵上传——将大脑的功能组织转移到计算基底——引发了个人身份的未解问题：你的数字副本是同一个人，还是一个复制品？低温保存在液氮温度下保存生物组织，等待尚不存在的未来复苏技术。激进延长寿命的社会后果——养老金体系、代际公平、政治老人统治——可能比生物学问题更容易解决，也可能更难解决。",
    },
    relationships: [
      "health-engine",
      "gene-editing-engine",
      "life-engine",
      "consciousness-engine",
      "entropy-engine",
      "digital-immortality-engine",
    ],
  },

  "gene-editing-engine": {
    tagline: {
      en: "For the first time, evolution has an editor.",
      zh: "进化史上第一次，有了一位编辑。",
    },
    whatIs: {
      en: "Gene editing is the precise modification of DNA sequences in living cells using molecular tools — most prominently CRISPR-Cas9, base editors, and prime editors — that locate specific genomic addresses and make targeted changes: cuts, insertions, deletions, or single-letter substitutions. It extends to gene therapy (delivering corrective sequences to somatic cells), synthetic biology (designing novel genetic circuits), and germline editing (heritable modifications to embryos). The foundational insight is that the genome is a read-write medium, not merely a read-only archive.",
      zh: "基因编辑是使用分子工具——最主要的是CRISPR-Cas9、碱基编辑器和先导编辑器——对活细胞中的DNA序列进行精确修改，这些工具能定位特定的基因组地址并进行靶向改变：切割、插入、缺失或单字母替换。它扩展到基因治疗（向体细胞传递矫正序列）、合成生物学（设计新型基因回路）和生殖系编辑（对胚胎进行可遗传修改）。其基础洞见是：基因组是一种可读写的介质，而非仅仅是只读档案。",
    },
    whyExists: {
      en: "The need for gene editing arises from the existence of genetic diseases (over 10,000 known monogenic disorders), the limits of pharmacological approaches that address symptoms rather than causes, and the ambition to engineer organisms with new capabilities — whether microbes that produce biofuels or crops resistant to drought. At the civilizational scale, the ability to deliberately direct evolution represents a qualitative shift in the relationship between life and intelligence.",
      zh: "基因编辑的需求源于遗传性疾病的存在（已知超过10,000种单基因疾病）、药理方法治标不治本的局限性，以及工程化具有新能力的生物体的雄心——无论是产生生物燃料的微生物还是抗旱作物。在文明尺度上，有意识地引导进化的能力代表了生命与智慧之间关系的质的转变。",
    },
    howWorks: {
      en: "CRISPR-Cas9 uses a guide RNA to direct the Cas9 endonuclease to a complementary DNA sequence, where it creates a double-strand break. The cell's repair machinery then either disrupts the gene (non-homologous end joining) or inserts a provided template (homology-directed repair). Base editors convert one DNA base to another without cutting both strands, reducing off-target indels. Prime editing uses a reverse-transcriptase-fused Cas9 nickase guided by a pegRNA to write new sequences directly, with greater precision and a broader range of edit types. In vivo delivery uses lipid nanoparticles or AAV vectors to carry editing machinery into target tissues.",
      zh: "CRISPR-Cas9使用引导RNA将Cas9核酸内切酶引导至互补DNA序列，在那里产生双链断裂。细胞的修复机制随后要么破坏基因（非同源末端连接），要么插入提供的模板（同源定向修复）。碱基编辑器在不切割双链的情况下将一个DNA碱基转换为另一个，减少脱靶插入缺失。先导编辑使用融合了逆转录酶的Cas9切口酶，由pegRNA引导，直接写入新序列，具有更高的精度和更广泛的编辑类型。体内递送使用脂质纳米颗粒或AAV载体将编辑机制携带到靶组织中。",
    },
    history: {
      en: "The discovery of restriction enzymes in the 1970s and recombinant DNA technology enabled the first generation of genetic engineering. Zinc-finger nucleases and TALENs provided early programmable editing platforms (2000s). Doudna and Charpentier's 2012 Science paper adapting the bacterial CRISPR immune system into a programmable editing tool transformed the field, earning the 2020 Nobel Prize in Chemistry. Casgevy (exagamglogene autotemcel), the first CRISPR therapy approved by the FDA (2023), treats sickle cell disease and beta-thalassemia by reactivating fetal hemoglobin, providing proof of concept for curative genome medicine.",
      zh: "20世纪70年代限制性内切酶的发现和重组DNA技术使第一代基因工程成为可能。锌指核酸酶和TALENs提供了早期可编程编辑平台（2000年代）。杜德纳和沙尔庞捷2012年将细菌CRISPR免疫系统改造为可编程编辑工具的《科学》论文彻底改变了该领域，并荣获2020年诺贝尔化学奖。Casgevy（exagamglogene autotemcel），首个获FDA批准的CRISPR疗法（2023年），通过重新激活胎儿血红蛋白治疗镰状细胞病和β-地中海贫血，为治愈性基因组医学提供了概念验证。",
    },
    current: {
      en: "In vivo base editing has corrected transthyretin amyloidosis in a single infusion, achieving sustained near-complete knockdown of a disease-causing protein for over two years in human trials. CAR-T cells engineered with CRISPR for allogeneic use are in trials for multiple cancers. Epigenome editors that modulate gene expression without altering sequence are expanding the toolkit beyond sequence changes. Gene drives — CRISPR constructs that bias inheritance to spread through wild populations — are under development to suppress malaria-transmitting mosquitoes but raise profound ecological governance questions.",
      zh: "体内碱基编辑已通过单次输注矫正转甲状腺素蛋白淀粉样变性，在人体试验中实现了超过两年的致病蛋白持续近完全敲低。用于同种异体使用的CRISPR工程CAR-T细胞正在多种癌症试验中进行。在不改变序列的情况下调节基因表达的表观基因组编辑器正在将工具包扩展到序列改变之外。基因驱动器——偏向遗传以在野生种群中传播的CRISPR构建体——正在开发中以抑制传播疟疾的蚊子，但引发了深刻的生态治理问题。",
    },
    future: {
      en: "Multiplex editing — simultaneous modification of dozens of genomic sites — is moving toward the redesign of complex polygenic traits, including disease resistance and metabolic efficiency. Germline editing for heritable human enhancement remains globally controversial and is subject to moratoriums in most jurisdictions, but the scientific capability is advancing regardless of governance. Programmable synthetic chromosomes could eventually deliver entire metabolic pathways as modular genetic devices. The deepest question is not whether gene editing will change the human species but what governance structures are adequate to a technology that operates at the level of heredity itself.",
      zh: "多重编辑——同时修改数十个基因组位点——正在向重新设计包括疾病抗性和代谢效率在内的复杂多基因性状迈进。用于可遗传人类增强的生殖系编辑在全球范围内仍有争议，并在大多数司法管辖区受到暂停令约束，但科学能力在不受治理约束的情况下不断推进。可编程合成染色体最终可能以模块化基因设备的形式传递整个代谢途径。最深层的问题不是基因编辑是否会改变人类物种，而是什么样的治理结构足以应对一种在遗传本身层面运作的技术。",
    },
    relationships: [
      "life-engine",
      "health-engine",
      "immortality-engine",
      "intelligence-bio-engine",
      "entropy-engine",
      "posthuman-civilization-engine",
    ],
  },
};
