import { DetailMap } from "../types";

export const digitalDetails: DetailMap = {
  "virtual-reality-engine": {
    tagline: {
      en: "Constructing inhabitable synthetic worlds that borrow the full bandwidth of human perception.",
      zh: "构建可居住的合成世界，调用人类感知的全部带宽。",
    },
    whatIs: {
      en: "Virtual reality is a class of computer-generated environments that replace or augment the user's sensory inputs — primarily vision and hearing — to produce a convincing sense of presence in a non-physical space. Modern VR systems combine head-mounted displays, 6-degrees-of-freedom tracking, spatial audio, and haptic feedback to close the perception loop.",
      zh: "虚拟现实是一类由计算机生成的环境，通过替换或增强用户的感官输入——主要是视觉和听觉——在非物理空间中产生真实的临场感。现代VR系统将头戴式显示器、六自由度追踪、空间音频和触觉反馈结合起来，形成完整的感知闭环。",
    },
    whyExists: {
      en: "Humans are embodied creatures: presence and emotional engagement are tied to sensorimotor experience, not just information. VR exists because flat screens and text interfaces surrender most of that bandwidth; immersive environments restore it, enabling training, therapy, collaboration, and creative expression at fidelities impossible in the physical world.",
      zh: "人类是具身生物：临场感与情感投入源于感觉运动体验，而非单纯的信息摄入。VR的存在正是因为平面屏幕和文字界面放弃了大部分感知带宽；沉浸式环境将其恢复，使现实世界无法实现的训练、治疗、协作和创意表达成为可能。",
    },
    howWorks: {
      en: "A VR headset renders two slightly offset images — one per eye — at refresh rates above 90 Hz to suppress motion sickness caused by the vestibulo-ocular reflex. Inside-out tracking uses onboard cameras and SLAM algorithms to locate the headset in 3D space without external beacons. Foveated rendering concentrates GPU resources on the gaze point detected by eye-tracking, reducing pixel budget by up to 10x. Spatial audio engines model head-related transfer functions so that sounds appear to originate from specific physical directions.",
      zh: "VR头显为双眼各渲染一张略有偏移的图像，刷新率超过90Hz，以抑制前庭-眼反射引发的晕动症。由内而外的追踪利用机载摄像头和SLAM算法在无外部基站的情况下定位头显的三维位置。注视点渲染将GPU资源集中在眼动追踪检测到的注视点上，可将像素预算降低至原来的十分之一。空间音频引擎对头部相关传递函数建模，使声音看起来从特定物理方向发出。",
    },
    history: {
      en: "Ivan Sutherland's Sword of Damocles (1968) was the first head-mounted display. NASA and military flight simulators industrialized immersive training through the 1980s. Jaron Lanier coined 'virtual reality' and commercialized early data gloves at VPL Research. The 1990s arcade wave (Virtuality) collapsed under weight, latency, and cost. Oculus Rift's 2012 Kickstarter restarted the cycle; subsequent generations from Sony, Valve, Meta, and Apple have progressively resolved the display, tracking, and ergonomics stack.",
      zh: "伊万·萨瑟兰的\"达摩克利斯之剑\"（1968年）是第一款头戴式显示器。20世纪80年代，NASA和军用飞行模拟器将沉浸式训练产业化。贾伦·拉尼尔在VPL研究公司创造了\"虚拟现实\"一词并将早期数据手套商业化。90年代的街机浪潮因重量、延迟和成本而崩溃。Oculus Rift 2012年的众筹活动重启了这一周期；此后索尼、Valve、Meta和苹果等公司的产品不断改善了显示、追踪和人体工学的技术栈。",
    },
    current: {
      en: "Meta Quest 3 and Apple Vision Pro represent the consumer and prosumer poles of the market as of 2025. Standalone wireless form factors have displaced PC-tethered headsets for most use cases. Enterprise adoption in surgical training, architectural visualization, and military simulation has outpaced consumer entertainment in revenue. Persistent social VR platforms remain limited by the absence of a compelling default activity and avatar fidelity gaps.",
      zh: "截至2025年，Meta Quest 3和Apple Vision Pro分别代表消费级和专业消费级市场的两极。无线独立形态已在大多数使用场景中取代了需连接PC的头显。企业在外科手术培训、建筑可视化和军事模拟中的应用收入已超过消费娱乐。持久性社交VR平台因缺乏引人注目的默认活动和虚拟形象逼真度不足而受限。",
    },
    future: {
      en: "Retinal-resolution displays, sub-millisecond motion-to-photon latency, and full-hand haptic gloves are the near-term engineering targets. Neural interfaces may eventually bypass the display entirely, injecting sensory signals upstream of the retina. At scale, shared persistent virtual environments could host economic activity, legal contracts, and cultural institutions, blurring the boundary between VR and the broader metaverse.",
      zh: "视网膜分辨率显示、亚毫秒运动-光子延迟和全手触觉手套是近期的工程目标。神经接口最终可能完全绕过显示器，在视网膜上游直接注入感官信号。在大规模应用中，共享的持久性虚拟环境可以承载经济活动、法律合同和文化机构，模糊VR与更广泛的元宇宙之间的边界。",
    },
    relationships: [
      "bci-engine",
      "metaverse-engine",
      "perception-engine",
      "digital-physical-reality-engine",
      "consciousness-engine",
    ],
  },

  "bci-engine": {
    tagline: {
      en: "Bridging neurons and silicon to extend the reach of mind.",
      zh: "连接神经元与芯片，延伸思维的边界。",
    },
    whatIs: {
      en: "A brain-computer interface is a system that reads, writes, or bidirectionally exchanges signals between neural tissue and external hardware. BCIs range from non-invasive electroencephalography headsets that detect coarse cortical rhythms to fully implanted electrode arrays that record and stimulate individual neurons at millisecond resolution.",
      zh: "脑机接口是一种在神经组织与外部硬件之间读取、写入或双向交换信号的系统。BCIs的范围从无创脑电图头带（检测粗略的皮层节律）到全植入电极阵列（以毫秒分辨率记录并刺激单个神经元）不等。",
    },
    whyExists: {
      en: "Neural degeneration, paralysis, and sensory loss sever the pathways that translate intention into action. BCIs exist first as restorative medicine: giving communication and motor control back to people locked in by ALS, spinal injury, or stroke. The same technology subsequently extends into augmentation — expanding working memory, enabling silent speech, or coupling a human mind directly to AI processing.",
      zh: "神经退化、瘫痪和感觉丧失切断了将意图转化为行动的通路。BCI首先作为恢复性医疗而存在：为因肌萎缩侧索硬化症、脊髓损伤或中风而无法与外界沟通的人恢复交流和运动控制能力。同一技术随后延伸至增强领域——扩展工作记忆、实现无声语音，或将人类思维直接与AI处理系统耦合。",
    },
    howWorks: {
      en: "Invasive arrays (Utah array, Neuralink's N1 chip) record local field potentials and single-unit spikes. Decoded movement intent is extracted by training machine-learning decoders on covariation between spike patterns and observed or imagined movements. Closed-loop systems additionally deliver stimulation pulses timed to neural oscillations to suppress tremor or restore somatosensory feedback. Non-invasive EEG systems rely on slower, lower-SNR signals — sufficient for P300 spellers and motor imagery but not fine motor decoding.",
      zh: "侵入性电极阵列（犹他阵列、Neuralink的N1芯片）记录局部场电位和单单元锋电位。通过训练机器学习解码器来分析锋电位模式与观察到的或想象中的运动之间的协变关系，从而提取运动意图。闭环系统还能发送与神经振荡同步的刺激脉冲，以抑制震颤或恢复体感反馈。非侵入性EEG系统依赖更慢、信噪比更低的信号——足以用于P300拼写器和运动想象，但无法解码精细运动。",
    },
    history: {
      en: "Hans Berger recorded the first human EEG in 1924. Jacques Vidal coined 'brain-computer interface' in 1973 and demonstrated cursor control via EEG. The BrainGate consortium implanted the first Utah array in a paralyzed human in 2004, enabling cursor control at 15 words per minute. DARPA's REPAIR and N3 programs pushed toward high-bandwidth non-invasive interfaces through the 2010s. Neuralink's first human implant in early 2024 and BrainGate's 25-electrode wireless system demonstrated the rapid pace of miniaturization.",
      zh: "汉斯·伯格于1924年记录了第一个人类脑电图。雅克·维达尔于1973年创造了\"脑机接口\"一词，并展示了通过EEG控制光标的能力。BrainGate团队于2004年在一名瘫痪患者身上植入了首个犹他阵列，实现了每分钟15个单词的光标控制速度。DARPA的REPAIR和N3项目在2010年代推动了高带宽非侵入性接口的发展。Neuralink于2024年初完成的首例人体植入和BrainGate的25电极无线系统展示了快速的小型化进程。",
    },
    current: {
      en: "As of 2025, FDA Breakthrough Device status covers several implanted motor BCIs, and the first subjects have streamed text at over 60 words per minute via spiking neural decoders. Consumer non-invasive BCIs (Muse, Neurosity) remain limited to meditation feedback and coarse attention state. The gap between medical-grade invasive and consumer non-invasive systems is wide; bridging it requires either better signal processing or less invasive but higher-bandwidth recording modalities such as ECoG or stentrode.",
      zh: "截至2025年，FDA突破性医疗器械资质已涵盖多种植入式运动BCI，首批受试者通过锋电位神经解码器实现了每分钟超过60个单词的文字流传输。消费级非侵入性BCI（Muse、Neurosity）仍局限于冥想反馈和粗略的注意力状态识别。医疗级侵入性与消费级非侵入性系统之间存在巨大差距；弥合这一差距需要更好的信号处理，或侵入性更低但带宽更高的记录方式，如ECoG或血管内电极。",
    },
    future: {
      en: "High-count wireless implants targeting 10,000-plus channels could enable real-time full-sentence speech synthesis and fine-grained motor prosthetics. Combined with VR and AI, a closed-loop BCI could allow a paralyzed person to operate a full embodied avatar in a virtual or robotic body. Longer term, bidirectional high-bandwidth interfaces raise questions of cognitive sovereignty — who controls the read-write access to a mind.",
      zh: "目标超过10,000个通道的高密度无线植入设备可以实现实时整句语音合成和精细运动假肢控制。结合VR和AI，闭环BCI可以让瘫痪者在虚拟或机器人身体中操控完整的具身虚拟形象。从长远来看，双向高带宽接口引发了关于认知主权的问题——谁来控制对一个思维的读写权限。",
    },
    relationships: [
      "virtual-reality-engine",
      "consciousness-engine",
      "perception-engine",
      "intelligence-bio-engine",
      "ai-engine",
      "metaverse-engine",
    ],
  },

  "digital-identity-engine": {
    tagline: {
      en: "Who you are online, and who gets to decide.",
      zh: "你在网上是谁，以及谁有权决定这一点。",
    },
    whatIs: {
      en: "Digital identity is the set of attributes, credentials, and proofs that establish who an entity is in a networked system. It encompasses authentication (proving identity), authorization (controlling access), and attestation (third-party endorsement of claims). Identity can be centralized — managed by a single authority — or decentralized, where the subject controls their own credentials.",
      zh: "数字身份是在网络化系统中证明实体身份的属性、凭证和证明的集合。它涵盖认证（证明身份）、授权（控制访问）和证明（第三方对声明的背书）。身份可以是集中式的——由单一权威机构管理——也可以是去中心化的，由主体自己控制其凭证。",
    },
    whyExists: {
      en: "Every digital interaction requires trust about who the counterparty is. Without robust identity infrastructure, systems default to surveillance capitalism — platforms accumulate identity data as a strategic asset — or to fraud and impersonation at scale. Identity also underpins access to public services, financial systems, and legal rights, making it a foundational layer of digital civilization.",
      zh: "每一次数字交互都需要对交易对手身份的信任。没有健全的身份基础设施，系统会默认走向监控资本主义——平台将身份数据作为战略资产积累——或走向大规模欺诈和冒充。身份还是获得公共服务、金融系统和法律权利的基础，使其成为数字文明的基础层。",
    },
    howWorks: {
      en: "Classical systems use passwords and cookies against centralized databases. Public-key infrastructure (PKI) improves this: a user holds a private key; certificates signed by a certificate authority link the public key to an identity claim. Self-sovereign identity (SSI) frameworks such as W3C Decentralized Identifiers (DIDs) and Verifiable Credentials let users hold their own credentials in a digital wallet and present selective disclosures without a central directory. Zero-knowledge proofs enable identity claims ('I am over 18') without revealing the underlying data.",
      zh: "经典系统使用密码和Cookie对照集中式数据库进行验证。公钥基础设施（PKI）改进了这一点：用户持有私钥；由证书颁发机构签名的证书将公钥与身份声明关联。W3C去中心化标识符（DID）和可验证凭证等自主身份（SSI）框架让用户在数字钱包中持有自己的凭证，并在无需中央目录的情况下进行选择性披露。零知识证明可以在不泄露基础数据的情况下验证身份声明（如\"我已年满18岁\"）。",
    },
    history: {
      en: "ARPANET relied on institutional trust; the web's stateless HTTP required cookies and sessions as workarounds. X.509 certificates standardized PKI in the 1990s. OAuth 2.0 and OpenID Connect became the de-facto federated identity layer for the web after 2010. Estonia's e-Residency (2014) showed that national digital identity could enable cross-border government services. The W3C DID specification reached Recommendation status in 2022, anchoring the SSI ecosystem.",
      zh: "ARPANET依赖机构信任；网络的无状态HTTP需要Cookie和会话作为变通方案。X.509证书在20世纪90年代将PKI标准化。2010年后，OAuth 2.0和OpenID Connect成为网络事实上的联合身份层。爱沙尼亚的电子居民计划（2014年）表明国家数字身份可以实现跨境政府服务。W3C DID规范于2022年达到推荐状态，为SSI生态系统奠定了基础。",
    },
    current: {
      en: "Most internet identity remains siloed in platform accounts (Google, Apple, WeChat) or government databases. The EU's eIDAS 2.0 regulation mandates a digital identity wallet for all EU citizens by 2026. Decentralized identity projects (ENS on Ethereum, Worldcoin's biometric proof-of-personhood) are live but fragmented. AI-generated deepfakes are eroding document-based identity verification, accelerating demand for cryptographic liveness proofs.",
      zh: "大多数互联网身份仍然孤立于平台账号（谷歌、苹果、微信）或政府数据库中。欧盟的eIDAS 2.0法规要求在2026年前为所有欧盟公民提供数字身份钱包。去中心化身份项目（以太坊上的ENS、Worldcoin的生物特征人格证明）已经上线但较为分散。AI生成的深度伪造正在侵蚀基于文件的身份验证，加速了对加密活体证明的需求。",
    },
    future: {
      en: "A mature digital identity layer would let users carry portable, privacy-preserving credentials across services, jurisdictions, and virtual worlds — presenting only what is necessary for each context. Combined with ZK proofs, this enables regulatory compliance (KYC/AML) without surveillance. In a world of autonomous AI agents, machine identities will outnumber human ones, requiring robust provenance and delegation frameworks.",
      zh: "成熟的数字身份层将使用户能够在服务、司法管辖区和虚拟世界间携带可移植的、保护隐私的凭证——每次仅呈现特定场景所需的信息。结合ZK证明，这可以在无需监控的情况下实现监管合规（KYC/AML）。在自主AI代理的世界中，机器身份数量将超过人类身份，这需要健全的来源和委托框架。",
    },
    relationships: [
      "privacy-engine",
      "psy-protocol-engine",
      "web3-engine",
      "digital-nation-engine",
      "rule-of-law-engine",
    ],
  },

  "digital-physical-reality-engine": {
    tagline: {
      en: "Atoms and bits merging into a single operational medium.",
      zh: "原子与比特融合为单一的操作介质。",
    },
    whatIs: {
      en: "Digital-physical reality — also called cyber-physical systems, digital twins, or the Industrial Internet of Things — refers to the tight coupling between physical infrastructure and its digital representation. Sensors stream real-world state into models; actuators translate model outputs back into physical action, creating a continuous feedback loop between the digital and material worlds.",
      zh: "数实融合——也称为信息物理系统、数字孪生或工业物联网——是指物理基础设施与其数字表示之间的紧密耦合。传感器将现实世界的状态流式传输到模型中；执行器将模型输出转化为物理动作，在数字世界和物质世界之间创建持续的反馈回路。",
    },
    whyExists: {
      en: "Physical systems are expensive to experiment on, slow to observe, and difficult to optimize in real time. A high-fidelity digital twin allows engineers to run thousands of simulations before touching hardware, predict failures before they occur, and continuously tune operations against live sensor data. At city or grid scale, digital-physical coupling is the only tractable path to managing complexity that exceeds human cognitive bandwidth.",
      zh: "对物理系统进行实验成本高昂、观测缓慢，且难以实时优化。高保真数字孪生允许工程师在接触硬件之前运行数千次模拟，在故障发生前预测故障，并根据实时传感器数据持续优化运营。在城市或电网规模上，数实融合是管理超出人类认知带宽的复杂性的唯一可行路径。",
    },
    howWorks: {
      en: "Edge sensors (IoT nodes, LiDAR, cameras) generate telemetry at high frequency. A data ingestion layer (MQTT, OPC-UA, Kafka) routes streams to a digital-twin platform (NVIDIA Omniverse, Azure Digital Twins, AWS IoT TwinMaker). The twin maintains a physics-grounded state model — often a graph of objects and their relationships — that is updated in near-real-time. AI models trained on historical twin state predict anomalies; control loops close through PLCs or robotics controllers.",
      zh: "边缘传感器（IoT节点、激光雷达、摄像头）以高频率生成遥测数据。数据摄入层（MQTT、OPC-UA、Kafka）将数据流路由到数字孪生平台（NVIDIA Omniverse、Azure Digital Twins、AWS IoT TwinMaker）。孪生体维护一个基于物理的状态模型——通常是对象及其关系的图结构——并以接近实时的方式更新。基于历史孪生状态训练的AI模型预测异常；控制回路通过PLC或机器人控制器闭合。",
    },
    history: {
      en: "NASA used digital models of Apollo spacecraft to manage missions from the ground — an early conceptual twin. Michael Grieves formally proposed the digital twin concept in 2002 in a PLM context. The 2010s saw industrial IoT platforms from GE (Predix), Siemens, and PTC productize the idea for manufacturing and energy infrastructure. Smart-city programs in Singapore (Virtual Singapore), Helsinki, and Shenzhen scaled the approach to urban environments. NVIDIA Omniverse (2019 onward) introduced a real-time 3D collaboration layer for industrial digital twins.",
      zh: "NASA使用阿波罗航天器的数字模型从地面管理任务——这是早期的数字孪生概念。迈克尔·格里夫斯于2002年在PLM背景下正式提出了数字孪生概念。2010年代，通用电气（Predix）、西门子和PTC的工业物联网平台将这一理念产品化，应用于制造业和能源基础设施。新加坡（虚拟新加坡）、赫尔辛基和深圳的智慧城市项目将这一方法扩展到城市环境。NVIDIA Omniverse（2019年起）为工业数字孪生引入了实时3D协作层。",
    },
    current: {
      en: "By 2025, digital twins are standard practice in aerospace, semiconductor fabrication, and grid management. TSMC runs digital twins of its fabs to predict yield losses before process changes. City-scale digital twins increasingly feed autonomous vehicle navigation and urban planning. The bottleneck has shifted from sensor cost to data-model synchronization latency and the shortage of engineers who can maintain physics-grounded models at scale.",
      zh: "到2025年，数字孪生已成为航空航天、半导体制造和电网管理的标准实践。台积电运行晶圆厂的数字孪生，以在工艺变更前预测良率损失。城市规模的数字孪生越来越多地为自动驾驶导航和城市规划提供数据。瓶颈已从传感器成本转移到数据-模型同步延迟，以及能够大规模维护基于物理模型的工程师短缺。",
    },
    future: {
      en: "A planetary digital twin — a continuously updated computational model of Earth's infrastructure, climate, and ecosystems — is the logical extension. Projects like Destination Earth (EU) and NVIDIA Earth-2 are early steps. At full resolution, such a system would enable real-time policy simulation: testing a carbon tax or a grid topology change against a model calibrated to today's physical reality before deployment.",
      zh: "地球数字孪生——一个持续更新的地球基础设施、气候和生态系统计算模型——是合乎逻辑的延伸。\"目标地球\"（欧盟）和NVIDIA Earth-2等项目是早期尝试。在全分辨率下，这样的系统将实现实时政策模拟：在部署前，根据今天物理现实校准的模型测试碳税或电网拓扑变更。",
    },
    relationships: [
      "virtual-reality-engine",
      "chip-engine",
      "energy-revolution-engine",
      "carbon-capture-engine",
      "planetary-operations-engine",
      "autonomous-mobility-engine",
    ],
  },

  "web3-engine": {
    tagline: {
      en: "Rebuilding internet infrastructure on cryptographic consensus rather than institutional trust.",
      zh: "在密码学共识而非机构信任的基础上重建互联网基础设施。",
    },
    whatIs: {
      en: "Web3 is a set of protocols and applications built on public blockchains, characterized by user-owned assets, transparent state transitions, and governance without a single controlling entity. Core primitives include distributed ledgers, smart contracts, tokens, and decentralized autonomous organizations. The term distinguishes this architecture from Web1 (read-only pages) and Web2 (platform-mediated read-write with centralized identity and value capture).",
      zh: "Web3是建立在公共区块链上的一套协议和应用，其特征是用户拥有资产、状态转换透明，以及无单一控制实体的治理。核心原语包括分布式账本、智能合约、代币和去中心化自治组织。该术语将这种架构与Web1（只读页面）和Web2（平台中介的读写，具有中心化身份和价值捕获）区分开来。",
    },
    whyExists: {
      en: "Web2 platforms accumulated extraordinary network-effect advantages and subsequently exercised them through data monopoly, de-platforming, and rent extraction. Web3 proposes an alternative: if the state machine is public and rules are encoded in open-source contracts, no single party can unilaterally change the terms. This matters most for financial services, digital property rights, and infrastructure that must remain neutral to be useful at global scale.",
      zh: "Web2平台积累了非凡的网络效应优势，并随后通过数据垄断、下架和租金提取来行使这些优势。Web3提出了一种替代方案：如果状态机是公开的，规则编码在开源合约中，则任何单一方都无法单方面改变条款。这对于金融服务、数字产权和必须在全球范围内保持中立才能发挥作用的基础设施尤为重要。",
    },
    howWorks: {
      en: "A blockchain is a replicated state machine: all nodes execute the same transactions and reach consensus via a Sybil-resistant mechanism — proof-of-work (mining) or proof-of-stake (validator bonds). Smart contracts are programs deployed to the chain whose execution is deterministic and whose outputs are final once included in a block. Layer-2 systems (rollups) batch many transactions, post a compressed proof to Layer 1 for security, and reduce fees by orders of magnitude. Token standards (ERC-20 for fungible, ERC-721 for non-fungible) provide composable primitives that any contract can call.",
      zh: "区块链是一个复制的状态机：所有节点执行相同的交易，并通过防女巫攻击机制达成共识——工作量证明（挖矿）或权益证明（验证者保证金）。智能合约是部署到链上的程序，其执行是确定性的，一旦包含在区块中其输出即为最终结果。Layer-2系统（rollup）批量处理大量交易，将压缩证明发布到Layer 1以保证安全性，并将手续费降低数个数量级。代币标准（ERC-20用于同质化代币，ERC-721用于非同质化代币）提供了任何合约都可以调用的可组合原语。",
    },
    history: {
      en: "Bitcoin's 2008 whitepaper by Satoshi Nakamoto solved the double-spend problem without a trusted third party. Ethereum (2015) generalized the blockchain to a programmable platform. The 2017 ICO boom and 2020 DeFi summer demonstrated the composability of on-chain financial primitives. NFT markets peaked in 2021-22 and subsequently contracted sharply. The 2022 collapse of FTX and the Luna/USDT-T implosion sharpened regulatory focus on exchange custody and stablecoin backing.",
      zh: "中本聪2008年的比特币白皮书在没有可信第三方的情况下解决了双重支付问题。以太坊（2015年）将区块链推广为可编程平台。2017年的ICO热潮和2020年的DeFi之夏展示了链上金融原语的可组合性。NFT市场在2021-22年达到峰值后急剧收缩。2022年FTX的崩溃和Luna/USDT-T的内爆使监管重点集中在交易所托管和稳定币储备上。",
    },
    current: {
      en: "Ethereum's transition to proof-of-stake (The Merge, 2022) reduced its energy footprint by over 99%. Layer-2 rollups (Arbitrum, Optimism, Base, zkSync) now process more transactions than Ethereum mainnet. Real-world asset tokenization (BlackRock BUIDL, Franklin Templeton on-chain funds) is bringing institutional capital on-chain. Regulatory clarity is advancing in the EU (MiCA, 2024) and cautiously in the US, while China maintains a mining and trading ban.",
      zh: "以太坊转向权益证明（合并，2022年）将其能源消耗降低了99%以上。Layer-2 rollup（Arbitrum、Optimism、Base、zkSync）处理的交易量现已超过以太坊主网。真实世界资产代币化（贝莱德BUIDL、富兰克林邓普顿链上基金）正在将机构资本引入链上。监管清晰度在欧盟（MiCA，2024年）正在推进，在美国则谨慎推进，而中国维持对挖矿和交易的禁令。",
    },
    future: {
      en: "Account abstraction and chain abstraction are moving toward a web3 experience as seamless as Web2, where users interact with applications without managing keys or gas fees manually. ZK-proofs are enabling private smart contract execution, closing the transparency-privacy tradeoff. If identity, money, and governance infrastructure successfully migrate on-chain, web3 becomes the settlement layer for digital civilization rather than a niche financial subculture.",
      zh: "账户抽象和链抽象正在推动Web3体验像Web2一样无缝，用户无需手动管理密钥或Gas费即可与应用交互。ZK证明正在实现私密智能合约执行，消除透明度与隐私之间的权衡。如果身份、货币和治理基础设施成功迁移上链，Web3将成为数字文明的结算层，而不仅仅是一个小众金融亚文化。",
    },
    relationships: [
      "privacy-engine",
      "psy-protocol-engine",
      "money-engine",
      "digital-identity-engine",
      "digital-nation-engine",
      "wealth-engine",
    ],
  },

  "privacy-engine": {
    tagline: {
      en: "Control over what you reveal, to whom, and when.",
      zh: "对你向谁、何时披露何种信息的掌控。",
    },
    whatIs: {
      en: "Privacy is the capacity of individuals or groups to control information about themselves, including the conditions under which it is disclosed, processed, and used. In digital systems, privacy is enforced through legal frameworks, technical mechanisms, and architectural choices. It is distinct from secrecy (total concealment) and from anonymity (unlinkability), though it overlaps with both.",
      zh: "隐私是个人或群体控制关于自身信息的能力，包括信息被披露、处理和使用的条件。在数字系统中，隐私通过法律框架、技术机制和架构选择来执行。它与保密（完全隐藏）和匿名（不可关联性）不同，尽管与两者都有重叠。",
    },
    whyExists: {
      en: "Information asymmetry is power asymmetry. When one party holds extensive knowledge about another — governments over citizens, platforms over users, employers over workers — the less-informed party cannot exercise genuine autonomy in negotiation, expression, or association. Privacy infrastructure corrects this asymmetry and is therefore a precondition for political freedom, commercial competition, and personal dignity.",
      zh: "信息不对称就是权力不对称。当一方对另一方拥有广泛的了解——政府了解公民、平台了解用户、雇主了解员工——信息较少的一方在谈判、表达或结社中无法行使真正的自主权。隐私基础设施纠正了这种不对称，因此是政治自由、商业竞争和个人尊严的前提条件。",
    },
    howWorks: {
      en: "Technical privacy primitives include: encryption (rendering data unreadable without the key), differential privacy (injecting calibrated noise into statistical outputs so individual records cannot be inferred), secure multi-party computation (multiple parties jointly compute a function without revealing inputs to each other), and zero-knowledge proofs (proving a statement is true without revealing the witness). Privacy-enhancing technologies (PETs) compose these into practical systems — encrypted messaging, private analytics, anonymous credentials, and confidential smart contracts.",
      zh: "技术隐私原语包括：加密（在没有密钥的情况下使数据不可读）、差分隐私（在统计输出中注入经过校准的噪声，使单个记录无法被推断）、安全多方计算（多方联合计算一个函数而不向彼此透露输入）以及零知识证明（在不透露见证的情况下证明一个陈述为真）。隐私增强技术（PET）将这些原语组合成实用系统——加密通讯、私密分析、匿名凭证和机密智能合约。",
    },
    history: {
      en: "Warren and Brandeis articulated the 'right to be let alone' in 1890. OECD Privacy Guidelines (1980) and the EU Data Protection Directive (1995) established early legal frameworks. Zimmermann's PGP (1991) democratized public-key encryption. The Snowden revelations (2013) catalyzed mass-market adoption of end-to-end encryption. GDPR (2018) set a global template for data subject rights. The proliferation of surveillance capitalism and state surveillance in the 2010s-20s made privacy engineering a competitive differentiator.",
      zh: "沃伦和布兰迪斯于1890年阐明了\"被独处的权利\"。OECD隐私准则（1980年）和欧盟数据保护指令（1995年）建立了早期法律框架。Zimmermann的PGP（1991年）使公钥加密大众化。斯诺登事件（2013年）催化了端对端加密的大众市场采用。GDPR（2018年）为数据主体权利设定了全球模板。监控资本主义和国家监控在2010-20年代的扩散使隐私工程成为竞争差异化因素。",
    },
    current: {
      en: "Apple's App Tracking Transparency and Chrome's phasing out of third-party cookies mark a platform-level renegotiation of tracking economics. The EU's Digital Markets Act and AI Act add sectoral obligations. On the technical frontier, fully homomorphic encryption (FHE) has crossed the threshold of practical usability for limited workloads. Confidential computing enclaves (Intel TDX, AMD SEV) allow cloud processing of sensitive data without the cloud provider seeing plaintext.",
      zh: "苹果的应用追踪透明度和Chrome淘汰第三方Cookie标志着平台层面对追踪经济学的重新谈判。欧盟的数字市场法和AI法案增加了行业义务。在技术前沿，全同态加密（FHE）已跨越了有限工作负载实际可用性的门槛。机密计算飞地（Intel TDX、AMD SEV）允许在云端处理敏感数据，而无需云提供商看到明文。",
    },
    future: {
      en: "A privacy-native internet would combine ZK proofs for identity and computation, FHE for data-in-use protection, and on-chain auditability for consent management — producing systems where data utility and privacy are not in tension. AI inference on encrypted data could allow personalization without the AI model ever seeing unencrypted user inputs. The governance challenge is ensuring these tools are available to individuals and civil society, not only to state and corporate actors.",
      zh: "以隐私为原生的互联网将结合用于身份和计算的ZK证明、用于使用中数据保护的FHE，以及用于同意管理的链上可审计性——创造数据效用和隐私不再对立的系统。对加密数据的AI推断可以在AI模型从未看到未加密用户输入的情况下实现个性化。治理挑战在于确保这些工具对个人和公民社会可用，而不仅仅是对国家和企业行为者。",
    },
    relationships: [
      "psy-protocol-engine",
      "web3-engine",
      "digital-identity-engine",
      "human-rights-engine",
      "ai-engine",
    ],
  },

  "psy-protocol-engine": {
    tagline: {
      en: "Programmable privacy on a ZK Layer-2: confidential transactions without sacrificing verifiability.",
      zh: "ZK Layer-2 上的可编程隐私：在不牺牲可验证性的前提下实现机密交易。",
    },
    whatIs: {
      en: "Psy Protocol is a zero-knowledge Layer-2 blockchain designed to provide programmable, user-controlled privacy for digital assets and on-chain computation. It uses ZK proof systems to allow users to transact and interact with smart contracts while concealing transaction amounts, counterparty identities, and asset types from public observers — while still ensuring that every state transition is cryptographically valid.",
      zh: "Psy Protocol 是一个零知识 Layer-2 区块链，旨在为数字资产和链上计算提供可编程的、用户控制的隐私。它使用ZK证明系统，允许用户在交易和与智能合约交互时，对公共观察者隐藏交易金额、交易对手身份和资产类型——同时确保每次状态转换在密码学上是有效的。",
    },
    whyExists: {
      en: "Public blockchains are fully transparent by design: every transaction is visible to every participant forever. This transparency, which provides auditability, simultaneously exposes users to surveillance, front-running, and competitive intelligence leakage. Psy exists to decouple these properties — preserving the verifiability and finality of public consensus while restoring the selective disclosure model that privacy-preserving commerce and governance require.",
      zh: "公共区块链在设计上是完全透明的：每笔交易对每个参与者永久可见。这种提供可审计性的透明度，同时也将用户暴露于监控、抢先交易和竞争情报泄露的风险中。Psy的存在是为了解耦这些属性——在保留公共共识的可验证性和最终性的同时，恢复隐私保护商业和治理所需的选择性披露模型。",
    },
    howWorks: {
      en: "Psy's core privacy layer uses Plonky2 — a recursive SNARK proof system over the Goldilocks field — which produces succinct proofs that can be verified cheaply on-chain. Private notes are commitments to (asset, amount, owner) tuples stored in a Poseidon-hashed Merkle tree; spending a note produces a nullifier that prevents double-spend without revealing which note was spent. Bridging from Layer 1 uses a two-phase commit-reveal pattern with a ZK proof of deposit inclusion. The relayer network forwards user transactions to avoid IP-address linkage, and the Psy wallet extension manages key material and proof generation client-side.",
      zh: "Psy的核心隐私层使用Plonky2——一种在Goldilocks域上的递归SNARK证明系统——它产生可以在链上廉价验证的简洁证明。私密便条是存储在Poseidon哈希Merkle树中的（资产、金额、所有者）元组承诺；花费一个便条会产生一个废止符，在不透露哪个便条被花费的情况下防止双重支付。从Layer 1的桥接使用带有存款包含ZK证明的两阶段提交-揭示模式。中继网络转发用户交易以避免IP地址关联，Psy钱包扩展在客户端管理密钥材料和证明生成。",
    },
    history: {
      en: "Psy Protocol grew out of QED Protocol's research into practical recursive ZK proof systems. The Plonky2 proof system, developed by Polygon Zero, was adopted for its ability to generate Groth16-compatible proofs efficiently on consumer hardware. Early internal testnets validated the circuit design for private transfers and bridge operations. The Poseidon hash function was selected for its ZK-friendly arithmetic over the Goldilocks prime field, minimizing constraint count in the proving circuit.",
      zh: "Psy Protocol 源于 QED Protocol 对实用递归ZK证明系统的研究。Plonky2证明系统由Polygon Zero开发，因其能在消费级硬件上高效生成Groth16兼容证明而被采用。早期内部测试网验证了私密转账和桥接操作的电路设计。Poseidon哈希函数因其在Goldilocks素数域上对ZK友好的算术而被选用，最大限度地减少了证明电路中的约束数量。",
    },
    current: {
      en: "The Psy protocol is in active testnet development as of 2025, with a working bridge from Ethereum Sepolia to the Psy L2, private note transfers, and a browser-based wallet extension. The core proving pipeline — user client generates a Plonky2 proof, submits to a relayer, relayer posts to the Psy node, coordinator batches to L1 — is operational. Engineering focus is on reducing proof generation time on consumer hardware and resolving circuit-key drift between the SDK WASM prover and the node-side verifier.",
      zh: "截至2025年，Psy协议正处于积极的测试网开发阶段，具备从以太坊Sepolia到Psy L2的工作桥接、私密便条转账和基于浏览器的钱包扩展。核心证明流程——用户客户端生成Plonky2证明、提交给中继器、中继器发布到Psy节点、协调器批量提交到L1——已经可以运行。工程重点是减少消费级硬件上的证明生成时间，以及解决SDK WASM证明器与节点端验证器之间的电路密钥漂移问题。",
    },
    future: {
      en: "The roadmap targets programmable privacy beyond asset transfers — private smart contract state, confidential DeFi, and selective disclosure for regulatory compliance via ZK identity proofs. A mature Psy could serve as privacy infrastructure for web3 applications that currently face an all-or-nothing transparency choice. Cross-chain privacy bridges to other L2 ecosystems and eventual mainnet deployment are the next milestones.",
      zh: "路线图目标是资产转账以外的可编程隐私——私密智能合约状态、机密DeFi，以及通过ZK身份证明实现监管合规的选择性披露。成熟的Psy可以作为Web3应用程序的隐私基础设施，这些应用目前面临全透明或全不透明的两难选择。跨链隐私桥接到其他L2生态系统以及最终主网部署是下一个里程碑。",
    },
    relationships: [
      "privacy-engine",
      "web3-engine",
      "digital-identity-engine",
      "money-engine",
      "information-engine",
    ],
  },

  "money-engine": {
    tagline: {
      en: "The technology that turns trust into transferable claims on value.",
      zh: "将信任转化为可转让价值主张的技术。",
    },
    whatIs: {
      en: "Money is a social technology: a medium of exchange, unit of account, and store of value that allows economic coordination between parties who do not need to trust each other directly. In digital form, money is a ledger entry — a record of who holds a claim on value — maintained by a trusted institution, a distributed network, or a cryptographic protocol.",
      zh: "货币是一种社会技术：一种交换媒介、记账单位和价值储存工具，使无需直接相互信任的各方能够进行经济协调。以数字形式存在时，货币是一种账本条目——由可信机构、分布式网络或密码学协议维护的关于谁持有价值主张的记录。",
    },
    whyExists: {
      en: "Without money, every transaction requires a double coincidence of wants: I have what you want, and you have what I want, simultaneously. Money eliminates this constraint by introducing a common intermediate good. The shift from commodity money to fiat to digital money reflects a progressive abstraction: each step increases programmability, reduces friction, and — if well-governed — extends financial inclusion.",
      zh: "没有货币，每笔交易都需要双重需求巧合：我有你想要的，你也恰好有我想要的。货币通过引入一种共同的中间商品消除了这一约束。从商品货币到法定货币再到数字货币的转变反映了一种渐进式抽象：每一步都提高了可编程性、减少了摩擦，并且——如果治理良好——扩大了金融包容性。",
    },
    howWorks: {
      en: "Commercial bank money is created when banks make loans — the deposit and the loan are simultaneous ledger entries. Central bank money (reserves and cash) is the ultimate settlement asset. Central bank digital currencies (CBDCs) replicate this on programmable rails: the central bank issues digital tokens redeemable at face value, settleable in real time. Stablecoins peg their value to a reference asset (USD, gold, a basket) through fiat reserves, overcollateralized crypto, or algorithmic supply adjustment. Bitcoin uses proof-of-work and a fixed issuance schedule to make the ledger manipulation-resistant without any issuer.",
      zh: "商业银行货币在银行发放贷款时产生——存款和贷款是同步的账本条目。中央银行货币（准备金和现金）是最终结算资产。央行数字货币（CBDC）在可编程轨道上复制了这一点：中央银行发行按面值可赎回、可实时结算的数字代币。稳定币通过法定储备、超额抵押加密资产或算法供应调整，将其价值与参考资产（美元、黄金、一篮子资产）挂钩。比特币使用工作量证明和固定发行时间表，在没有任何发行者的情况下使账本具有抗操纵性。",
    },
    history: {
      en: "Mesopotamian clay tablet debts (circa 3000 BCE) predate coinage; money as credit may be older than money as commodity. Coinage standardized value portability from circa 600 BCE. The Bretton Woods system (1944) anchored global trade to the USD-gold peg; Nixon's 1971 suspension of convertibility completed the transition to pure fiat. Bitcoin (2008) and the subsequent crypto ecosystem introduced programmable, bearer-instrument digital money outside the banking system. China's e-CNY pilot (2020 onward) is the largest CBDC deployment to date.",
      zh: "美索不达米亚泥板债务（约公元前3000年）早于铸币；作为信用的货币可能比作为商品的货币更古老。铸币从约公元前600年起标准化了价值的可携带性。布雷顿森林体系（1944年）将全球贸易与美元-黄金挂钩；尼克松1971年暂停可兑换性完成了向纯法定货币的过渡。比特币（2008年）和随后的加密生态系统在银行体系之外引入了可编程的、无记名的数字货币。中国的数字人民币试点（2020年起）是迄今为止最大规模的CBDC部署。",
    },
    current: {
      en: "As of 2025, over 130 countries have CBDC programs in research or pilot phase. The dollar stablecoin ecosystem (USDC, USDT) has reached over 200 billion USD in circulation, functioning as a parallel dollar clearing layer for crypto markets and cross-border payments. Stripe's reacquisition of Bridge and the integration of stablecoin rails into fintech infrastructure signals that programmable money is entering the mainstream payments stack.",
      zh: "截至2025年，超过130个国家拥有处于研究或试点阶段的CBDC项目。美元稳定币生态系统（USDC、USDT）流通量已超过2000亿美元，作为加密市场和跨境支付的并行美元清算层运作。Stripe重新收购Bridge以及将稳定币轨道整合进金融科技基础设施，标志着可编程货币正在进入主流支付栈。",
    },
    future: {
      en: "Programmable money — where payments can be conditioned on verifiable events, time-locks, or smart contract logic — enables escrow, micropayments, automated compliance, and machine-to-machine payments at a granularity that legacy banking rails cannot support. If ZK privacy is integrated into the settlement layer (as Psy Protocol proposes for its ecosystem), it becomes possible to have both regulatory auditability and user-level payment privacy simultaneously.",
      zh: "可编程货币——支付可以以可验证的事件、时间锁或智能合约逻辑为条件——以传统银行轨道无法支持的粒度实现托管、微支付、自动合规和机器间支付。如果ZK隐私被整合到结算层（正如Psy Protocol为其生态系统所提议的），则有可能同时实现监管可审计性和用户层面的支付隐私。",
    },
    relationships: [
      "web3-engine",
      "psy-protocol-engine",
      "wealth-engine",
      "digital-nation-engine",
      "equality-engine",
    ],
  },

  "digital-nation-engine": {
    tagline: {
      en: "Governance architectures that operate on code and consensus rather than geography and coercion.",
      zh: "在代码与共识而非地理与强制上运作的治理架构。",
    },
    whatIs: {
      en: "A digital nation is a polity whose membership, governance rules, and service delivery are primarily constituted by software and network infrastructure rather than by physical territory and monopoly on violence. The concept spans e-governance (digitizing state services), network states (opt-in communities forming around shared values online before seeking physical territory), DAOs as governance primitives, and the extension of existing state authority into cyberspace.",
      zh: "数字国家是一种政体，其成员资格、治理规则和服务提供主要由软件和网络基础设施构成，而非由物理领土和暴力垄断。这一概念涵盖电子政务（将国家服务数字化）、网络国家（围绕共同价值观在网络上形成的选择性社区，随后寻求物理领土）、作为治理原语的DAO，以及现有国家权力向网络空间的延伸。",
    },
    whyExists: {
      en: "Nation-states were optimized for governing populations within contiguous physical territories; they are poorly suited to governing relationships that exist primarily across networks, or to providing services to populations whose economic activity is geographically unbounded. Digital governance infrastructure reduces the transaction cost of collective decisions, extends state services to underserved populations, and — in the network state model — allows communities to form and govern themselves before they have land.",
      zh: "民族国家被优化为治理连续物理领土内的人口；它们不适合治理主要存在于网络中的关系，也不适合向经济活动地理上无界限的人口提供服务。数字治理基础设施降低了集体决策的交易成本，将国家服务扩展到服务不足的人口，并且——在网络国家模型中——允许社区在获得土地之前形成并自我治理。",
    },
    howWorks: {
      en: "E-governance systems layer digital identity (authenticated access), digital signing (legally binding electronic documents), and digital payments (tax collection, benefits disbursement) over existing legal frameworks — Estonia's X-Road is the canonical architecture. Network states, as theorized by Balaji Srinivasan, aggregate first through social networks and shared digital infrastructure, build economic density through tokens and on-chain governance, and then negotiate for physical territory or diplomatic recognition. DAOs encode governance rules in smart contracts: token-weighted voting, multisig treasuries, and on-chain proposal execution replace boards and bylaws.",
      zh: "电子政务系统在现有法律框架之上叠加数字身份（认证访问）、数字签名（具有法律效力的电子文件）和数字支付（税收、福利发放）——爱沙尼亚的X-Road是典范架构。正如Balaji Srinivasan所理论化的，网络国家首先通过社交网络和共享数字基础设施聚合，通过代币和链上治理建立经济密度，然后为物理领土或外交承认进行谈判。DAO将治理规则编码在智能合约中：代币加权投票、多签名金库和链上提案执行取代了董事会和章程。",
    },
    history: {
      en: "Estonia's e-Residency program (2014) demonstrated that a state could extend digital citizenship and services to non-residents globally. Singapore's digital government initiatives set the benchmark for integrated public-sector digital delivery. The DAO concept emerged with Ethereum in 2015; The DAO hack (2016) demonstrated governance risks at scale. Balaji Srinivasan's The Network State (2022) articulated the most systematic case for new sovereign entities forming online-first. Próspera in Honduras and several charter city experiments are physical instantiations of opt-in governance models.",
      zh: "爱沙尼亚的电子居民计划（2014年）证明了一个国家可以向全球非居民扩展数字公民身份和服务。新加坡的数字政府计划为集成式公共部门数字服务树立了基准。DAO概念随以太坊在2015年兴起；The DAO黑客事件（2016年）展示了大规模治理风险。Balaji Srinivasan的《网络国家》（2022年）阐述了网络优先形成新主权实体的最系统案例。洪都拉斯的Próspera和几个特许城市实验是选择性治理模式的物理实例。",
    },
    current: {
      en: "Ukraine's Diia app, which delivers over 100 state services via smartphone, has become the most cited example of a high-functionality digital government stack under extreme stress. The UAE and Singapore compete for the title of most frictionless digital government. DAO governance remains immature for large-scale coordination: plutocratic token-weighted voting and low participation rates are persistent problems. Regulatory arbitrage around tokenized governance is attracting enforcement attention from the SEC and equivalent bodies.",
      zh: "乌克兰的Diia应用程序通过智能手机提供超过100项国家服务，已成为极端压力下高功能数字政府栈最受引用的例子。阿联酋和新加坡竞争最无摩擦数字政府的头衔。DAO治理在大规模协调方面仍然不成熟：寡头制的代币加权投票和低参与率是持续存在的问题。围绕代币化治理的监管套利正在吸引SEC及同类机构的执法关注。",
    },
    future: {
      en: "As digital identity, programmable money, and on-chain governance mature, the infrastructure for digital polities becomes increasingly practical. Credibly neutral infrastructure — where the rules are enforced by code rather than by officials — could enable opt-in jurisdictions for global talent, businesses, and eventually communities seeking to externalize governance from territorial states. The long-run tension is whether digital sovereignty complements or fragments the existing state system.",
      zh: "随着数字身份、可编程货币和链上治理的成熟，数字政体的基础设施变得越来越实用。可信中立的基础设施——规则由代码而非官员执行——可以为全球人才、企业，乃至最终寻求从领土国家外化治理的社区提供选择性管辖区。长期的张力在于数字主权是补充还是分裂现有的国家体系。",
    },
    relationships: [
      "democracy-engine",
      "web3-engine",
      "digital-identity-engine",
      "rule-of-law-engine",
      "money-engine",
      "public-service-engine",
    ],
  },

  "metaverse-engine": {
    tagline: {
      en: "A persistent, shared, three-dimensional internet where presence replaces pageviews.",
      zh: "持久共享的三维互联网，以临场感取代页面浏览。",
    },
    whatIs: {
      en: "The metaverse is a hypothetical successor to the current internet: a network of persistent, interconnected virtual environments supporting real-time social interaction, economic activity, and user-generated content, accessible through VR headsets, AR glasses, or conventional screens. It is distinguished from individual VR experiences by its persistence (the world continues when you leave), interoperability (assets and identity move across environments), and concurrent scale (millions of simultaneous users).",
      zh: "元宇宙是当前互联网的假设继任者：一个支持实时社交互动、经济活动和用户生成内容的持久、互联虚拟环境网络，可通过VR头显、AR眼镜或传统屏幕访问。它与单个VR体验的区别在于其持久性（当你离开时世界继续存在）、互操作性（资产和身份在环境间移动）和并发规模（数百万同时在线用户）。",
    },
    whyExists: {
      en: "The existing web was designed for documents, not for presence and embodied social interaction. As human activity — work, entertainment, commerce, education, civic life — increasingly occurs via screens, there is architectural demand for shared environments that better match the spatial and social structure of human cognition. The metaverse concept captures that demand and the infrastructure required to meet it.",
      zh: "现有的网络是为文档而非临场感和具身社交互动而设计的。随着人类活动——工作、娱乐、商业、教育、公民生活——越来越多地通过屏幕发生，对于更好匹配人类认知空间和社会结构的共享环境存在架构上的需求。元宇宙概念捕捉了这种需求和满足它所需的基础设施。",
    },
    howWorks: {
      en: "A metaverse platform requires: a real-time 3D rendering engine (Unreal Engine, Unity, or custom) with networked state synchronization across thousands of concurrent users; a spatial computing layer for presence and avatar representation; an economic layer for digital asset ownership and exchange; and an identity layer for persistent cross-environment reputation. Interoperability standards (OpenXR for hardware, USD/glTF for 3D assets, OAuth/DID for identity) are the unsolved coordination layer that would allow a true open metaverse rather than a collection of walled gardens.",
      zh: "元宇宙平台需要：具备跨数千名并发用户网络化状态同步的实时3D渲染引擎（虚幻引擎、Unity或自定义）；用于临场感和虚拟形象表示的空间计算层；用于数字资产所有权和交换的经济层；以及用于持久跨环境声誉的身份层。互操作性标准（硬件的OpenXR、3D资产的USD/glTF、身份的OAuth/DID）是未解决的协调层，这将允许一个真正开放的元宇宙而非一系列围墙花园。",
    },
    history: {
      en: "Neal Stephenson coined 'metaverse' in Snow Crash (1992). Second Life (2003) was the first commercially significant persistent virtual world with a user-driven economy. Minecraft and Roblox demonstrated that user-generated 3D content at scale was commercially viable. Fortnite's live concerts (2019-20) showed that game engines could host mass social events. Meta's renaming in 2021 and subsequent 10-billion-dollar annual investment in Reality Labs made metaverse infrastructure a mainstream capital allocation.",
      zh: "尼尔·斯蒂芬森在《雪崩》（1992年）中创造了\"元宇宙\"一词。第二人生（2003年）是第一个具有用户驱动经济的商业上重要的持久虚拟世界。Minecraft和Roblox证明了大规模用户生成3D内容在商业上是可行的。堡垒之夜的现场音乐会（2019-20年）展示了游戏引擎可以承载大规模社交活动。Meta于2021年更名以及随后每年对Reality Labs的100亿美元投资，使元宇宙基础设施成为主流资本配置。",
    },
    current: {
      en: "The 2022-24 period saw a significant retrenchment in metaverse investment after the NFT market collapse removed speculative demand for virtual real estate and digital fashion. Roblox and Fortnite continue as the largest persistent social virtual worlds by daily active users, but without the interoperability that the metaverse vision requires. Apple Vision Pro's spatial computing framing repositioned the concept away from full immersion toward productivity-adjacent mixed reality.",
      zh: "随着NFT市场崩溃消除了对虚拟房地产和数字时尚的投机性需求，2022-24年期间元宇宙投资大幅收缩。按日活跃用户计算，Roblox和堡垒之夜仍是最大的持久性社交虚拟世界，但不具备元宇宙愿景所要求的互操作性。Apple Vision Pro的空间计算定位将这一概念从完全沉浸重新定位为接近生产力的混合现实。",
    },
    future: {
      en: "The metaverse's realization depends on convergence of VR hardware (reaching consumer price-performance parity with smartphones), networking infrastructure (sub-10ms latency at scale), AI-generated content (filling virtual worlds without armies of developers), and open standards for asset portability. If these converge, persistent virtual spaces could host a significant fraction of human social and economic activity, raising questions about governance, property rights, and the legal status of virtual events and contracts.",
      zh: "元宇宙的实现取决于VR硬件（达到与智能手机相当的消费级性价比）、网络基础设施（大规模下10毫秒以下延迟）、AI生成内容（无需大量开发者即可填充虚拟世界）以及资产可移植性开放标准的融合。如果这些因素融合，持久性虚拟空间可能承载人类社交和经济活动的相当大比例，引发关于治理、产权以及虚拟事件和合同法律地位的问题。",
    },
    relationships: [
      "virtual-reality-engine",
      "bci-engine",
      "digital-identity-engine",
      "web3-engine",
      "digital-physical-reality-engine",
      "ai-engine",
    ],
  },
};
