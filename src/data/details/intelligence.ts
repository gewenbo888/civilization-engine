import { DetailMap } from "../types";

export const intelligenceDetails: DetailMap = {
  "ai-engine": {
    tagline: {
      en: "Artificial intelligence: the engineering of systems that act as if they understand.",
      zh: "人工智能：工程化那些表现得仿佛能够理解的系统。",
    },
    whatIs: {
      en: "Artificial intelligence is the field concerned with building computational systems that exhibit goal-directed behavior, pattern recognition, and adaptive response to novel inputs. It spans rule-based expert systems, statistical learning, and modern deep neural networks. The discipline is simultaneously an engineering practice, an empirical science, and an ongoing philosophical provocation about the nature of mind.",
      zh: "人工智能是一个致力于构建展现目标导向行为、模式识别与对新输入自适应响应的计算系统的领域。它横跨基于规则的专家系统、统计学习以及现代深度神经网络。这门学科同时是一种工程实践、一门实证科学，以及一场关于心智本质的持续哲学挑战。",
    },
    whyExists: {
      en: "Intelligence is costly to produce biologically and limited by individual lifespans. AI exists because automating cognitive labor — classification, translation, planning, generation — compounds productivity gains in ways that physical automation alone cannot. Beyond economics, the pursuit of AI is driven by the desire to understand intelligence itself: building it is a way of testing our theories of how it works.",
      zh: "生物性地产生智能代价高昂，且受个体寿命限制。AI的存在，是因为将认知劳动——分类、翻译、规划、生成——自动化，能够以纯体力自动化无法企及的方式复利式地提升生产力。超越经济学之外，追求AI的动力还来自对理解智能本身的渴望：构建它是检验我们关于智能运作方式理论的一种途径。",
    },
    howWorks: {
      en: "Modern AI systems learn by adjusting millions or billions of numerical parameters through gradient descent: the system makes predictions, measures error against a ground-truth signal, and propagates that error backward through a network to incrementally reduce it. Depth — many stacked layers of nonlinear transformations — allows the network to build hierarchical representations. Scale in data and compute has proven to be a surprisingly reliable lever: more of both consistently yields better performance on benchmark tasks.",
      zh: "现代AI系统通过梯度下降调整数以百万或十亿计的数值参数来学习：系统做出预测，将误差与真实标签对比，再将该误差反向传播穿过网络以逐步减少误差。深度——大量堆叠的非线性变换层——使网络能够构建层次化表示。数据与算力的规模已被证明是一个出人意料的可靠杠杆：两者的增加持续带来基准任务性能的提升。",
    },
    history: {
      en: "The term was coined at the 1956 Dartmouth Summer Research Project. Early decades alternated between symbolic optimism (logic-based systems, LISP machines) and funding winters when brittle rule-based approaches hit walls. The 1980s saw the rise of expert systems and then their commercial collapse. The 2012 ImageNet moment — AlexNet demonstrating that deep convolutional networks trained on GPUs outperformed hand-crafted computer vision — reopened the field. The period from 2017 onward, catalyzed by the transformer architecture, saw rapid scaling from millions to hundreds of billions of parameters.",
      zh: "这一术语在1956年达特茅斯暑期研究项目上被创造。早期数十年在符号主义乐观（基于逻辑的系统、LISP机器）与脆性规则方法碰壁后的资金寒冬之间交替震荡。1980年代见证了专家系统的兴起，随后是其商业崩溃。2012年的ImageNet时刻——AlexNet展示了在GPU上训练的深度卷积网络超越了手工设计的计算机视觉——重新开启了这个领域。2017年后，由Transformer架构催化，参数量从百万级迅速扩展至千亿级。",
    },
    current: {
      en: "As of the mid-2020s, frontier AI systems achieve expert-level performance on many narrow benchmarks — medical diagnosis, competitive coding, mathematical reasoning at the Olympiad level — while remaining unreliable on tasks requiring genuine causal understanding, long-horizon planning, or physical common sense. Alignment and interpretability remain unsolved research problems. Training a frontier model requires hundreds of millions of dollars; inference is rapidly commoditizing.",
      zh: "截至2020年代中期，前沿AI系统在许多狭义基准测试上——医学诊断、竞赛编程、奥林匹克水平的数学推理——达到专家级表现，同时在需要真正因果理解、长远规划或物理常识的任务上仍然不可靠。对齐与可解释性依然是未解决的研究问题。训练一个前沿模型需要数亿美元；推理正在迅速商品化。",
    },
    future: {
      en: "The near-term trajectory points toward AI systems that reason over longer contexts, take multi-step actions in the world, and contribute to scientific discovery in biology and materials science. Whether scaling laws continue to yield general capability gains, or whether qualitatively new architectures are needed for genuine reasoning, is an active and unresolved debate. The longer-term question — whether sufficiently capable AI systems would require fundamentally different governance frameworks — sits at the boundary of engineering and political philosophy.",
      zh: "近期轨迹指向能够在更长上下文中推理、在世界中采取多步行动并对生物学和材料科学的科学发现做出贡献的AI系统。缩放定律是否会继续带来通用能力增益，或者真正的推理是否需要本质上全新的架构，是一场活跃且未解决的争论。更长远的问题——足够强大的AI系统是否需要根本不同的治理框架——处于工程学与政治哲学的交界处。",
    },
    relationships: ["llm-engine", "agi-engine", "statistical-intelligence-engine", "reinforcement-learning-engine", "chip-engine", "intelligence-bio-engine"],
  },

  "llm-engine": {
    tagline: {
      en: "Large language models: prediction over tokens as a path to language, reasoning, and unexpected generality.",
      zh: "大语言模型：对词元的预测，通向语言、推理与意外泛化能力的路径。",
    },
    whatIs: {
      en: "A large language model is a neural network trained to predict the next token in a sequence, scaled to billions of parameters and trained on hundreds of billions to trillions of tokens of text. The resulting system internalizes statistical regularities of language at a level sufficient to generate coherent prose, answer questions, write code, and compose arguments — capabilities that emerge without being explicitly programmed.",
      zh: "大语言模型是一个被训练来预测序列中下一个词元的神经网络，扩展到数十亿参数，并在数千亿到数万亿词元的文本上训练。所得系统内化了足够层次的语言统计规律，能够生成连贯散文、回答问题、编写代码和构建论证——这些能力在没有被明确编程的情况下涌现。",
    },
    whyExists: {
      en: "Language is the primary medium through which human knowledge is accumulated, transmitted, and deployed. A system that can operate fluently in language is, by extension, a system that can interface with the bulk of accumulated human knowledge. LLMs exist because the objective of next-token prediction, applied at sufficient scale, turned out to compress an enormous amount of world knowledge into a single set of weights.",
      zh: "语言是人类知识积累、传递和部署的主要媒介。能够流利操作语言的系统，从延伸意义上说，是能够与大量积累的人类知识对接的系统。大语言模型的存在，是因为在足够大的规模下，下一词元预测的目标函数，最终将海量世界知识压缩进了单一的权重集合。",
    },
    howWorks: {
      en: "LLMs are transformer-based architectures: input tokens are embedded into high-dimensional vectors, then processed through stacked self-attention layers that compute weighted relationships between all tokens in context, and feed-forward layers that apply nonlinear transformations. Self-attention allows the model to route information across arbitrarily distant positions in the sequence. After pretraining on raw text, models are typically fine-tuned with reinforcement learning from human feedback (RLHF) or direct preference optimization (DPO) to align outputs with human preferences.",
      zh: "大语言模型基于Transformer架构：输入词元被嵌入高维向量，然后通过堆叠的自注意力层处理——该层计算上下文中所有词元之间的加权关系——以及应用非线性变换的前馈层。自注意力允许模型在序列中任意距离的位置之间路由信息。在原始文本上预训练后，模型通常通过基于人类反馈的强化学习（RLHF）或直接偏好优化（DPO）进行微调，以使输出与人类偏好对齐。",
    },
    history: {
      en: "The transformer architecture was introduced by Vaswani et al. at Google in 2017. GPT-1 (2018) demonstrated that pretraining on text followed by task-specific fine-tuning worked well. GPT-2 (2019) showed emergent coherence at scale. GPT-3 (2020) introduced the few-shot prompting paradigm, revealing that a single large model could be redirected to many tasks without weight updates. The 2022 release of ChatGPT brought LLMs to mass awareness; by 2023-2024, models such as GPT-4, Claude 3, and Gemini Ultra matched or exceeded human performance on a wide range of professional examinations.",
      zh: "Transformer架构由谷歌的Vaswani等人于2017年提出。GPT-1（2018年）证明了先在文本上预训练再进行任务特定微调的方法效果良好。GPT-2（2019年）展示了规模带来的涌现连贯性。GPT-3（2020年）引入了少样本提示范式，揭示了单一大型模型无需权重更新即可被重定向到多种任务。2022年ChatGPT的发布使大语言模型进入大众视野；到2023-2024年，GPT-4、Claude 3和Gemini Ultra等模型在各类专业考试上达到或超越了人类水平。",
    },
    current: {
      en: "Frontier LLMs in 2025 operate across contexts of 100,000 to one million tokens, support multimodal inputs including images, audio, and code, and are routinely deployed as the reasoning backbone of autonomous agents. Benchmark saturation on many standard tests has pushed evaluations toward harder, less saturated domains such as competitive mathematics, formal verification, and long-horizon software engineering. Key open problems include reliable factuality, reduction of hallucinations, and the failure modes of instruction-following at deployment scale.",
      zh: "2025年的前沿大语言模型在10万至100万词元的上下文中运行，支持包括图像、音频和代码在内的多模态输入，并被例行部署为自主智能体的推理骨干。许多标准测试上的基准饱和已将评估推向更难、饱和度更低的领域，如竞赛数学、形式化验证和长周期软件工程。关键的开放问题包括可靠的事实性、幻觉的减少，以及部署规模下指令跟随的失败模式。",
    },
    future: {
      en: "The near-term trajectory includes tighter integration with external tools, persistent memory, and formal verification to reduce hallucination rates. A deeper question is whether next-token prediction at any finite scale can produce systems capable of reliable causal reasoning, or whether fundamentally different training objectives — involving world interaction, not just text — are necessary. The answer has substantial implications for the AGI timeline.",
      zh: "近期轨迹包括与外部工具的更紧密集成、持久记忆以及形式化验证以降低幻觉率。一个更深层的问题是，任何有限规模下的下一词元预测是否能产生具备可靠因果推理能力的系统，或者是否需要从根本上不同的训练目标——涉及世界互动，而非仅仅是文本。这一答案对AGI时间线具有重大影响。",
    },
    relationships: ["ai-engine", "statistical-intelligence-engine", "world-model-engine", "agi-engine", "information-engine", "agent-civilization-engine"],
  },

  "statistical-intelligence-engine": {
    tagline: {
      en: "Statistics as the skeleton of machine learning: pattern, probability, and the boundary between correlation and cause.",
      zh: "统计学作为机器学习的骨架：模式、概率，以及相关与因果之间的界限。",
    },
    whatIs: {
      en: "Statistical intelligence refers to the family of techniques — from classical Bayesian inference and maximum likelihood estimation to support vector machines, decision trees, and the probabilistic foundations of deep learning — that extract predictive structure from data without explicit rule specification. It treats learning as the problem of estimating a probability distribution or a function from observations.",
      zh: "统计智能指一系列技术——从经典贝叶斯推断和最大似然估计，到支持向量机、决策树，以及深度学习的概率基础——无需明确规则说明，即可从数据中提取预测结构。它将学习视为从观测中估计概率分布或函数的问题。",
    },
    whyExists: {
      en: "Most real-world prediction problems are too complex for hand-written rules and too noisy for exact computation. Statistical methods provide principled tools for managing uncertainty, generalizing from finite samples to unseen cases, and quantifying confidence — properties that are essential for deployment in consequential domains such as medicine, finance, and public policy.",
      zh: "大多数现实世界的预测问题对于手写规则来说过于复杂，对于精确计算来说又过于嘈杂。统计方法提供了管理不确定性、从有限样本泛化到未见情形以及量化置信度的有原则工具——这些特性对于在医学、金融和公共政策等重要领域的部署至关重要。",
    },
    howWorks: {
      en: "At its core, statistical learning finds a model — a parameterized family of functions — that minimizes a loss function measuring prediction error on observed data, subject to regularization that prevents overfitting to the training sample. Bayesian approaches additionally maintain a posterior distribution over model parameters, updating beliefs as data accumulates. Modern deep learning inherits this statistical foundation but operates at scales where the implicit regularization of stochastic gradient descent and architectural inductive biases play roles that classical theory only partially explains.",
      zh: "在核心上，统计学习找到一个模型——一个参数化的函数族——使衡量观测数据上预测误差的损失函数最小化，同时施加防止对训练样本过拟合的正则化。贝叶斯方法还在模型参数上维护后验分布，随着数据积累更新信念。现代深度学习继承了这一统计基础，但在随机梯度下降的隐式正则化和架构归纳偏置发挥作用的规模上运行，经典理论只能部分解释这些作用。",
    },
    history: {
      en: "The foundations were laid by Gauss (least squares, 1809), Bayes and Laplace (inverse probability), and Pearson and Fisher in the early twentieth century (hypothesis testing, maximum likelihood). The perceptron (1958) connected statistics to neural computation. The support vector machine (Vapnik, 1990s) and ensemble methods (random forests, AdaBoost) dominated applied machine learning through the 2000s. The deep learning revolution did not displace statistics; it absorbed it, scaling probabilistic ideas to architectures with hundreds of billions of parameters.",
      zh: "基础由高斯（最小二乘，1809年）、贝叶斯和拉普拉斯（逆概率），以及20世纪初的皮尔逊和费舍尔（假设检验、最大似然）奠定。感知机（1958年）将统计学与神经计算相连接。支持向量机（Vapnik，1990年代）和集成方法（随机森林、AdaBoost）在2000年代主导了应用机器学习。深度学习革命并未取代统计学；它吸收了统计学，将概率思想扩展到具有数千亿参数的架构中。",
    },
    current: {
      en: "Statistical methods remain the interpretable workhorse of applied ML in regulated industries: linear and logistic regression, gradient-boosted trees (XGBoost, LightGBM), and survival models are deployed daily in credit scoring, clinical risk stratification, and A/B experimentation. A persistent tension exists between predictive power and causal inference: statistical models can predict outcomes but do not, without additional structure, identify the interventions that would change them.",
      zh: "统计方法仍然是受监管行业应用机器学习中可解释的主力：线性与逻辑回归、梯度提升树（XGBoost、LightGBM）以及生存模型每天被部署在信用评分、临床风险分层和A/B实验中。预测能力与因果推断之间存在持续的张力：统计模型可以预测结果，但在没有额外结构的情况下，无法识别能够改变结果的干预措施。",
    },
    future: {
      en: "Causal machine learning — combining statistical estimation with structural causal models and do-calculus — is an active research frontier that promises to close the gap between correlation and actionable understanding. Probabilistic programming languages and amortized inference are expanding the range of models that can be fitted efficiently. The question of whether statistical foundations are sufficient for AGI-level cognition, or whether something beyond pattern-matching is required, remains open.",
      zh: "因果机器学习——结合统计估计与结构因果模型及do-演算——是一个活跃的研究前沿，有望弥合相关性与可操作理解之间的差距。概率编程语言和摊销推断正在扩大能够高效拟合的模型范围。统计基础是否足以支撑AGI级别的认知，或者是否需要超越模式匹配的某些东西，这个问题仍然悬而未决。",
    },
    relationships: ["ai-engine", "llm-engine", "reinforcement-learning-engine", "information-engine", "world-model-engine", "intelligence-bio-engine"],
  },

  "world-model-engine": {
    tagline: {
      en: "A world model is an internal simulation that lets an agent predict the consequences of actions before taking them.",
      zh: "世界模型是一种内部仿真，使智能体能够在行动前预测行动的后果。",
    },
    whatIs: {
      en: "A world model is a learned representation of an environment that captures how states evolve in response to actions and stochastic dynamics. It allows an agent to simulate forward in time, evaluate hypothetical action sequences, and plan without trial-and-error in the real world. World models occupy the intersection of reinforcement learning, model-based planning, and the cognitive science of mental simulation.",
      zh: "世界模型是对环境的学习表示，捕捉状态如何响应行动和随机动态而演化。它允许智能体在时间上向前仿真、评估假设动作序列，并在真实世界中无需反复试错地进行规划。世界模型占据强化学习、基于模型的规划以及心理仿真认知科学的交叉点。",
    },
    whyExists: {
      en: "Model-free reinforcement learning is sample-inefficient: an agent must experience consequences millions of times to learn reliable behavior. A world model compresses environmental structure so that the agent can rehearse internally, extrapolating from limited experience to novel situations. This mirrors how mammals use the hippocampus and prefrontal cortex to mentally simulate possible futures before committing to actions.",
      zh: "无模型强化学习样本效率低下：智能体必须经历数百万次后果才能学习可靠的行为。世界模型压缩了环境结构，使智能体能够在内部排练，从有限经验外推到新情境。这与哺乳动物如何使用海马体和前额叶皮层在采取行动前对可能的未来进行心理仿真相呼应。",
    },
    howWorks: {
      en: "A world model typically consists of an encoder that maps raw observations to a compact latent state, a transition model that predicts how the latent state evolves under an action, and a reward model that predicts expected returns. Planning then searches over imagined trajectories in latent space — for example, using the cross-entropy method, model-predictive control, or tree search. Recent approaches such as Dreamer and IRIS use variational autoencoders or discrete tokenized representations; MuZero learns a latent transition model jointly with policy and value networks.",
      zh: "世界模型通常由以下部分组成：将原始观测映射到紧凑潜在状态的编码器，预测潜在状态在动作下如何演化的转移模型，以及预测期望回报的奖励模型。规划随后在潜在空间中的想象轨迹上搜索——例如使用交叉熵方法、模型预测控制或树搜索。Dreamer和IRIS等近期方法使用变分自编码器或离散词元化表示；MuZero与策略和价值网络联合学习潜在转移模型。",
    },
    history: {
      en: "The cognitive science concept of a mental model traces to Craik (1943). In AI, Dyna (Sutton, 1991) formalized learning world models for planning. AlphaGo (2016) used Monte Carlo tree search over a game model; MuZero (2019) learned the model from scratch. The RSSM architecture in Dreamer (2019-2020) demonstrated that latent world models can support long-horizon policy learning in continuous control tasks. LLMs are increasingly interpreted as implicit world models encoded in weights.",
      zh: "心理模型的认知科学概念可追溯至Craik（1943年）。在AI中，Dyna（Sutton，1991年）正式确立了为规划学习世界模型的方法。AlphaGo（2016年）在棋局模型上使用了蒙特卡罗树搜索；MuZero（2019年）从零开始学习模型。Dreamer（2019-2020年）中的RSSM架构证明，潜在世界模型可以支持连续控制任务中的长视距策略学习。大语言模型越来越多地被解释为编码在权重中的隐式世界模型。",
    },
    current: {
      en: "World models underpin the planning modules of leading game-playing systems and are a central component in robotics research where physical interaction is expensive. In language domains, chain-of-thought prompting and scratchpad reasoning can be interpreted as explicit world-model rollouts in token space. The degree to which LLMs encode a genuine causal model of the world versus a sophisticated statistical correlation structure remains a contested empirical question.",
      zh: "世界模型支撑着领先游戏博弈系统的规划模块，并且是机器人研究中的核心组件——在那里物理交互代价高昂。在语言领域，思维链提示和草稿本推理可以被解释为词元空间中显式的世界模型前向展开。大语言模型究竟编码了对世界的真正因果模型，还是仅仅是复杂的统计相关结构，仍然是一个有争议的实证问题。",
    },
    future: {
      en: "Scaling world models from game environments to the open physical world — where dynamics are partial, continuous, and non-stationary — is a major unsolved challenge. Video generation models trained on internet-scale data are beginning to serve as implicit physical simulators, raising the possibility of foundation world models that generalize across domains. Whether such models will reach the fidelity needed for safe robot autonomy and scientific simulation is an open question.",
      zh: "将世界模型从游戏环境扩展到开放物理世界——在那里动态是部分的、连续的且非平稳的——是一个重大未解决挑战。在互联网规模数据上训练的视频生成模型开始充当隐式物理仿真器，提出了可跨领域泛化的基础世界模型的可能性。这些模型是否能达到安全机器人自主和科学仿真所需的保真度，是一个开放的问题。",
    },
    relationships: ["reinforcement-learning-engine", "agent-civilization-engine", "llm-engine", "perception-engine", "agi-engine", "imagination-engine"],
  },

  "agent-civilization-engine": {
    tagline: {
      en: "When AI systems act autonomously and in concert, a new layer of civilization begins to form above the human one.",
      zh: "当AI系统自主行动并协同运转，一个新的文明层级开始在人类文明之上形成。",
    },
    whatIs: {
      en: "Agent civilization refers to the emerging ecosystem of AI agents — systems that perceive, plan, take multi-step actions in the world, use tools, and interact with other agents — operating at scale in digital and physical environments. Unlike earlier software tools, agents have goals, maintain context across time, and modify their strategies in response to outcomes. When many agents interact, emergent coordination structures, economies of information, and novel governance questions arise.",
      zh: "智能体文明指自主AI智能体的新兴生态系统——这些系统能够在数字和物理环境中大规模感知、规划、采取多步骤行动、使用工具并与其他智能体互动。与早期软件工具不同，智能体具有目标，跨时间维护上下文，并根据结果调整策略。当众多智能体相互作用时，涌现的协调结构、信息经济和新颖的治理问题随之产生。",
    },
    whyExists: {
      en: "Single-query AI interactions are limited by context window and the absence of memory across sessions. Agents extend AI capability across time horizons that matter for real tasks: researching, coding, negotiating, managing workflows, operating software infrastructure. The economic incentive is powerful — knowledge workers who can delegate multi-step cognitive tasks to agents see compounding productivity gains. At civilizational scale, agent networks could reconfigure the labor market, research pipelines, and institutional decision-making.",
      zh: "单次查询的AI交互受限于上下文窗口以及跨会话记忆的缺失。智能体将AI能力扩展到对真实任务重要的时间跨度上：研究、编码、谈判、管理工作流、运营软件基础设施。经济激励是强大的——能够将多步骤认知任务委托给智能体的知识工作者，会看到复利式的生产力增益。在文明尺度上，智能体网络可能重塑劳动力市场、研究流程和机构决策。",
    },
    howWorks: {
      en: "Agents are typically built around an LLM that serves as the reasoning core, augmented with a tool-use layer (APIs, web search, code execution, database access), a memory system (in-context retrieval, vector stores, episodic buffers), and an orchestration loop that decomposes goals into subtasks and dispatches them. Multi-agent frameworks such as AutoGen, CrewAI, and LangGraph enable specialization: individual agents with defined roles and communication channels coordinate toward shared objectives. Reliability remains the central engineering challenge: errors compound across long action chains.",
      zh: "智能体通常围绕作为推理核心的大语言模型构建，辅以工具使用层（API、网络搜索、代码执行、数据库访问）、记忆系统（上下文检索、向量存储、情节缓冲区）以及将目标分解为子任务并分发的编排循环。AutoGen、CrewAI和LangGraph等多智能体框架支持专业化：具有明确角色和通信渠道的各智能体协调以实现共同目标。可靠性仍然是核心工程挑战：错误在长动作链中会复合累积。",
    },
    history: {
      en: "Autonomous agents in AI research date to STRIPS planners (1971) and BDI architectures (1980s). The Web enabled early bots (web crawlers, automated traders). The modern agent era began with the release of Auto-GPT in early 2023, which demonstrated that GPT-4 could be looped with tool access to pursue multi-step goals, albeit unreliably. By 2024-2025, production-grade agent frameworks had emerged, and frontier labs began deploying coding agents that could resolve real GitHub issues autonomously.",
      zh: "AI研究中的自主智能体可追溯至STRIPS规划器（1971年）和BDI架构（1980年代）。互联网催生了早期机器人（网络爬虫、自动交易者）。现代智能体时代始于2023年初Auto-GPT的发布，它展示了GPT-4可以在工具访问的循环中追求多步骤目标——尽管不可靠。到2024-2025年，生产级智能体框架已经出现，前沿实验室开始部署能够自主解决真实GitHub问题的编码智能体。",
    },
    current: {
      en: "In 2025, coding agents can autonomously fix real software bugs and write end-to-end features with human review. Research agents can survey literature, design experiments, and run analysis pipelines. The reliability gap — where agents fail or hallucinate midway through complex tasks — remains the principal bottleneck. Questions of accountability (who is responsible when an agent causes harm?), auditability, and adversarial robustness are moving from academic to regulatory attention.",
      zh: "2025年，编码智能体可以在人工审查下自主修复真实软件缺陷并编写端到端功能。研究智能体可以进行文献综述、设计实验并运行分析流程。可靠性差距——智能体在复杂任务中途失败或产生幻觉——仍然是主要瓶颈。责任问题（当智能体造成伤害时谁负责？）、可审计性和对抗性鲁棒性正从学术关注转向监管关注。",
    },
    future: {
      en: "At larger scales, persistent agent networks could function as autonomous research organizations, economic actors, or governance participants. Whether such collectives exhibit emergent coordination norms, stable or unstable dynamics, and alignment with human values are questions that sit at the intersection of AI safety, economics, and political theory. The boundary between a multi-agent AI ecosystem and a new form of digital civilization is not clearly defined.",
      zh: "在更大规模上，持久性智能体网络可能作为自主研究组织、经济行为者或治理参与者运行。这类集合体是否表现出涌现的协调规范、稳定或不稳定的动态，以及与人类价值观的对齐，这些问题处于AI安全、经济学和政治理论的交叉点。多智能体AI生态系统与新型数字文明形式之间的界限并不清晰。",
    },
    relationships: ["agi-engine", "llm-engine", "world-model-engine", "digital-nation-engine", "reinforcement-learning-engine", "civilization-os-engine"],
  },

  "reinforcement-learning-engine": {
    tagline: {
      en: "Reinforcement learning: intelligence forged by trial, error, and the delayed signal of reward.",
      zh: "强化学习：通过试错与延迟奖励信号锻造的智能。",
    },
    whatIs: {
      en: "Reinforcement learning (RL) is a paradigm in which an agent learns to act by interacting with an environment, receiving scalar reward signals, and updating a policy to maximize expected cumulative reward over time. Unlike supervised learning, which requires labeled examples, RL requires only a reward function and the ability to take actions — making it the natural framework for sequential decision-making, control, and strategy.",
      zh: "强化学习（RL）是一种范式，在其中智能体通过与环境互动、接收标量奖励信号并更新策略来学习行动，以最大化随时间累积的期望奖励。与需要标记样本的监督学习不同，RL只需要奖励函数和采取行动的能力——使其成为顺序决策、控制和策略的自然框架。",
    },
    whyExists: {
      en: "Most consequential problems in the world — game playing, robot locomotion, resource allocation, drug design — lack comprehensive labeled datasets but do have evaluable outcomes. RL provides a framework for learning from the consequences of actions rather than from expert demonstrations, enabling the discovery of strategies that exceed human-designed ones in complex environments.",
      zh: "世界上大多数重要问题——博弈、机器人运动、资源分配、药物设计——缺乏全面的标记数据集，但确实有可评估的结果。RL提供了一个从行动后果而非专家示范中学习的框架，使得在复杂环境中发现超越人工设计策略成为可能。",
    },
    howWorks: {
      en: "The core RL loop: observe a state, select an action via a policy, receive a reward and next state, update the policy to improve expected returns. Policy gradient methods (REINFORCE, PPO, A3C) directly optimize the policy by ascending the gradient of expected reward. Q-learning and its deep variant DQN learn a value function estimating expected returns from each state-action pair. Actor-critic methods combine both: a policy network (actor) updated by a value estimate (critic). Modern RLHF applies PPO over an LLM with a reward model trained on human preference data, fine-tuning language generation as a control problem.",
      zh: "核心RL循环：观察状态，通过策略选择动作，接收奖励和下一状态，更新策略以提升期望回报。策略梯度方法（REINFORCE、PPO、A3C）通过沿期望奖励梯度上升直接优化策略。Q学习及其深度变体DQN学习估计每个状态-动作对期望回报的价值函数。演员-评论家方法将两者结合：由价值估计（评论家）更新的策略网络（演员）。现代RLHF在大语言模型上应用PPO，配合在人类偏好数据上训练的奖励模型，将语言生成微调为一个控制问题。",
    },
    history: {
      en: "Temporal difference learning was formalized by Sutton (1988). Q-learning was introduced by Watkins (1989). The combination of deep networks with RL produced DQN (DeepMind, 2013), which played Atari games at superhuman level from raw pixels. AlphaGo (2016) combined deep RL with Monte Carlo tree search to defeat world champion Go players. AlphaZero (2017) generalized this to chess and shogi without human data. AlphaFold 2 (2020) used RL-inspired training signals. RLHF became the standard alignment technique for LLMs from InstructGPT (2022) onward.",
      zh: "时序差分学习由Sutton（1988年）正式提出。Q学习由Watkins（1989年）引入。深度网络与RL的结合产生了DQN（DeepMind，2013年），它从原始像素以超人水平玩Atari游戏。AlphaGo（2016年）将深度RL与蒙特卡罗树搜索相结合，击败了围棋世界冠军。AlphaZero（2017年）在没有人类数据的情况下将此推广到国际象棋和将棋。AlphaFold 2（2020年）使用了受RL启发的训练信号。从InstructGPT（2022年）起，RLHF成为大语言模型的标准对齐技术。",
    },
    current: {
      en: "RL in 2025 is divided between research advances (multi-agent RL, offline RL, reward modeling) and the dominant deployment pattern of RLHF and its variants for LLM alignment. Sim-to-real transfer in robotics — training policies in simulation and deploying on physical hardware — has become more reliable but remains sensitive to the fidelity of the simulation. Safe RL and constrained optimization are active fields driven by the need to avoid catastrophic actions in deployment.",
      zh: "2025年的RL分为研究进展（多智能体RL、离线RL、奖励建模）和大语言模型对齐的RLHF及其变体的主导部署模式。机器人学中的仿真到现实迁移——在仿真中训练策略并在物理硬件上部署——已变得更加可靠，但仍对仿真保真度敏感。安全RL和约束优化是受部署中避免灾难性行动需求驱动的活跃领域。",
    },
    future: {
      en: "The unresolved core of RL is the reward specification problem: any reward function that is imprecise, gameable, or incomplete will produce agents that optimize for the metric rather than the underlying intent. This is the technical root of AI alignment. Progress requires either better methods for reward learning from human preferences, formal specification of objectives, or constitutionalist approaches that constrain the policy space directly. RL is also a candidate substrate for artificial general intelligence, assuming a sufficiently rich environment and sufficient scale.",
      zh: "RL未解决的核心是奖励规范问题：任何不精确、可被博弈或不完整的奖励函数都会产生针对指标而非底层意图进行优化的智能体。这是AI对齐的技术根源。进展需要从人类偏好进行奖励学习的更好方法、目标的形式化规范，或直接约束策略空间的宪政主义方法。假设有足够丰富的环境和足够的规模，RL也是通用人工智能的候选底层基础。",
    },
    relationships: ["ai-engine", "world-model-engine", "statistical-intelligence-engine", "agent-civilization-engine", "agi-engine", "humanoid-robotics-engine"],
  },

  "symbolic-connectionist-engine": {
    tagline: {
      en: "The oldest debate in AI: rules and logic versus learned weights — and whether a synthesis is possible.",
      zh: "AI中最古老的争论：规则与逻辑对抗学习权重——以及是否可能实现综合。",
    },
    whatIs: {
      en: "The symbolic-connectionist divide is the foundational tension in AI between two research traditions. Symbolic AI represents knowledge as explicit rules, logic, and structured representations that can be inspected and manipulated. Connectionist AI represents knowledge as distributed numerical weights in neural networks, learned from data. The two traditions differ in their theories of how cognition works, their engineering tradeoffs, and their views on the path to general intelligence.",
      zh: "符号主义与联结主义的分歧是AI中两种研究传统之间的基础性张力。符号AI将知识表示为可以被检查和操作的明确规则、逻辑和结构化表示。联结主义AI将知识表示为神经网络中从数据学习的分布式数值权重。两种传统在认知如何运作的理论、工程权衡以及通往通用智能路径的观点上存在分歧。",
    },
    whyExists: {
      en: "The debate exists because each tradition captures something real and neither is complete. Symbolic systems are interpretable, compositional, and can reason by deduction — but are brittle outside their encoded domain. Connectionist systems are robust to noise, learn from data, and generalize across perceptual domains — but are opaque, prone to systematic failures, and struggle with strict logical inference. The question of how biological intelligence integrates both capacities motivates the search for hybrid architectures.",
      zh: "这场争论之所以存在，是因为每种传统都捕捉到了某些真实的东西，但没有一种是完整的。符号系统是可解释的、组合性的，并且可以通过演绎推理——但在其编码领域之外很脆弱。联结主义系统对噪声具有鲁棒性，从数据中学习，并在感知领域中泛化——但是不透明的，容易出现系统性失败，并且在严格的逻辑推断上挣扎。生物智能如何整合两种能力的问题推动了对混合架构的探索。",
    },
    howWorks: {
      en: "Symbolic systems work by manipulating symbols according to formal rules: theorem provers, planning systems, and knowledge graphs are examples. Their power derives from compositionality — a finite set of rules can generate infinite valid inferences. Connectionist systems work by transforming input vectors through layers of learned linear and nonlinear operations; their power derives from gradient-based optimization over large datasets. Neuro-symbolic hybrids attempt to combine learned feature representations with explicit reasoning modules — for example, using a neural perception front-end and a symbolic planner back-end, or injecting logical constraints into neural training.",
      zh: "符号系统通过根据形式规则操纵符号来工作：定理证明器、规划系统和知识图谱是例子。其力量来自组合性——有限的规则集可以生成无限的有效推断。联结主义系统通过学习的线性和非线性操作层变换输入向量；其力量来自大型数据集上基于梯度的优化。神经-符号混合体尝试将学习的特征表示与显式推理模块相结合——例如，使用神经感知前端和符号规划器后端，或将逻辑约束注入神经训练。",
    },
    history: {
      en: "The symbolic tradition dominated AI from the 1950s through the 1980s: logic theorist, GPS, LISP, Prolog, expert systems. Connectionism reemerged with backpropagation in the mid-1980s (Rumelhart, Hinton, Williams) and the rise of neural networks. The 1990s and 2000s saw symbolic methods dominate NLP (parsers, grammars) and planning while connectionist methods took computer vision. The 2010s decisively shifted the balance: deep learning won on benchmark after benchmark, and by 2020, transformer-based models had displaced symbolic NLP almost entirely.",
      zh: "符号主义传统从1950年代到1980年代主导了AI：逻辑理论家、GPS、LISP、Prolog、专家系统。联结主义随着1980年代中期的反向传播（Rumelhart、Hinton、Williams）和神经网络的兴起而重新出现。1990年代和2000年代，符号方法主导了自然语言处理（解析器、语法）和规划，而联结主义方法占领了计算机视觉。2010年代决定性地改变了这一平衡：深度学习在一个又一个基准测试中获胜，到2020年，基于Transformer的模型几乎完全取代了符号NLP。",
    },
    current: {
      en: "The current dominant paradigm is connectionist with increasing symbolic scaffolding. Chain-of-thought prompting and tool use inject structured, step-by-step reasoning into otherwise neural systems. Formal verification and automated theorem proving (Lean, Isabelle) are receiving renewed interest as components of AI systems that require certifiable correctness. The failure of pure neural systems on systematic generalization tasks — algebraic manipulation, logical inference over novel variable bindings — continues to motivate neuro-symbolic research.",
      zh: "当前主导范式是联结主义，但有越来越多的符号脚手架。思维链提示和工具使用将结构化的逐步推理注入原本纯神经的系统。形式化验证和自动定理证明（Lean、Isabelle）作为需要可认证正确性的AI系统的组件，正在获得新的关注。纯神经系统在系统性泛化任务上的失败——代数操作、对新变量绑定的逻辑推断——继续激励着神经-符号研究。",
    },
    future: {
      en: "The resolution of the symbolic-connectionist debate likely lies not in one tradition winning but in architectures where learned representations and formal reasoning are tightly coupled — where the network learns to invoke, construct, and verify symbolic structures. This is one of the paths proposed toward AGI: a system that can both perceive and reason with the generality of biological cognition. Whether transformers already instantiate a form of implicit symbolic reasoning, or whether explicit structure is necessary, is an empirical question with a contested answer.",
      zh: "符号主义与联结主义争论的解决，可能不在于一种传统获胜，而在于学习表示与形式推理紧密耦合的架构——网络学会调用、构建和验证符号结构。这是通往AGI的提议路径之一：一个能够以生物认知的泛化性既感知又推理的系统。Transformers是否已经实例化了一种隐式符号推理形式，或者是否需要显式结构，是一个有争议答案的实证问题。",
    },
    relationships: ["ai-engine", "agi-engine", "llm-engine", "statistical-intelligence-engine", "machine-consciousness-engine", "consciousness-engine"],
  },

  "agi-engine": {
    tagline: {
      en: "Artificial general intelligence: the capability to learn any cognitive task a human can learn, without task-specific engineering.",
      zh: "通用人工智能：无需任务专属工程，即可学习人类能够学习的任何认知任务的能力。",
    },
    whatIs: {
      en: "Artificial general intelligence (AGI) refers to an AI system with the breadth of cognitive capability characteristic of humans: the ability to learn new tasks from minimal examples, transfer knowledge across domains, reason about novel situations, and operate across the full range of environments humans navigate. It is distinguished from narrow AI, which is optimized for a specific task, and from superintelligence, which would exceed human capability across all domains. AGI is both a technical milestone and a contested definition.",
      zh: "通用人工智能（AGI）指具备人类特有认知能力广度的AI系统：能够从最少样本学习新任务、跨领域迁移知识、对新情境进行推理，并在人类所涉足的全部环境范围内运作。它有别于针对特定任务优化的狭义AI，也有别于将在所有领域超越人类能力的超级智能。AGI既是一个技术里程碑，也是一个有争议的定义。",
    },
    whyExists: {
      en: "The goal of AGI motivates AI research because human-level general intelligence is the capability threshold beyond which an AI system could, in principle, perform any cognitive work that humans currently do — including scientific research, engineering, and governance. Whether this constitutes a desirable goal, an existential risk, or an inevitable outcome of continued scaling is the central strategic question facing the field.",
      zh: "AGI的目标推动AI研究，因为人类级别的通用智能是能力门槛，超越它之后，AI系统原则上可以执行人类目前所做的任何认知工作——包括科学研究、工程和治理。这是否构成一个令人期望的目标、一种存在性风险，或者是持续扩展规模的必然结果，是该领域面临的核心战略问题。",
    },
    howWorks: {
      en: "There is no agreed architecture for AGI. Candidate approaches include continued scaling of transformer-based LLMs with enhanced tool use and memory; neuro-symbolic systems that integrate learned perception with formal reasoning; reinforcement learning agents trained across a wide distribution of environments; and biological inspiration from the architecture of the mammalian cortex. The key open challenges are systematic generalization (robust performance on distributions far from training), causal reasoning, reliable long-horizon planning, and alignment — ensuring the system pursues intended objectives.",
      zh: "AGI没有公认的架构。候选方法包括：带有增强工具使用和记忆的基于Transformer的大语言模型的持续扩展；将学习感知与形式推理整合的神经-符号系统；在广泛环境分布上训练的强化学习智能体；以及来自哺乳动物皮层架构的生物灵感。关键的开放挑战包括系统性泛化（在远离训练分布的分布上的鲁棒表现）、因果推理、可靠的长视距规划以及对齐——确保系统追求预期目标。",
    },
    history: {
      en: "The term was popularized by Shane Legg and Ben Goertzel in the mid-2000s to distinguish from narrow AI. The Turing Test (1950) and Dreyfus's critiques of AI (1972) framed the debate about whether machines could match human cognition. The 2010s produced systems (AlphaGo, GPT-3) that exceeded human narrow-task performance but fell short of general transfer. In 2023, OpenAI defined AGI internally as a system that could outperform humans on most economically valuable tasks; various organizations set different goalposts.",
      zh: "这一术语在2000年代中期由Shane Legg和Ben Goertzel推广，以区别于狭义AI。图灵测试（1950年）和Dreyfus对AI的批判（1972年）确立了关于机器是否能够匹配人类认知的辩论框架。2010年代产生了在狭义任务上超越人类表现但未能实现通用迁移的系统（AlphaGo、GPT-3）。2023年，OpenAI在内部将AGI定义为能够在大多数经济上有价值的任务上胜过人类的系统；各组织设定了不同的目标基准。",
    },
    current: {
      en: "As of 2025, the most capable AI systems can match or exceed average human performance on a wide class of academic and professional benchmarks, but exhibit systematic failures on tasks requiring robust causal reasoning, physical intuition, or reliable behavior under distribution shift. Leading AI laboratories disagree about whether current systems are proto-AGI or qualitatively different from it. The alignment research community treats the arrival of AGI as a decision-relevant event whose probability over the next decade is non-negligible.",
      zh: "截至2025年，最先进的AI系统在广泛的学术和专业基准测试上可以匹配或超越普通人类表现，但在需要鲁棒因果推理、物理直觉或分布偏移下可靠行为的任务上表现出系统性失败。领先的AI实验室对当前系统是否是原型AGI或与之本质不同存在分歧。对齐研究社区将AGI的到来视为一个决策相关事件，其在未来十年内发生的概率不可忽视。",
    },
    future: {
      en: "The trajectories beyond AGI are contested: some researchers expect a rapid capability takeoff driven by recursive self-improvement; others expect a plateau as the remaining hard problems (alignment, reliable reasoning) resist current scaling approaches. The governance question is arguably more urgent than the technical one: what institutions, treaties, and verification mechanisms are needed before systems with AGI-level capability are deployed, and by whom?",
      zh: "超越AGI的轨迹存在争议：一些研究人员预期由递归自我改进驱动的能力快速起飞；其他人则预期当剩余的难题（对齐、可靠推理）抵抗当前扩展规模方法时出现平台期。治理问题可以说比技术问题更为紧迫：在具备AGI级别能力的系统被部署之前，需要哪些机构、条约和验证机制，以及由谁来推进？",
    },
    relationships: ["ai-engine", "superintelligence-engine", "machine-consciousness-engine", "agent-civilization-engine", "reinforcement-learning-engine", "symbolic-connectionist-engine"],
  },

  "superintelligence-engine": {
    tagline: {
      en: "Superintelligence: an intellect that surpasses the best human minds in every domain, with consequences we cannot fully anticipate.",
      zh: "超级智能：在每个领域都超越最优秀人类心智的智识——其后果我们无法完全预见。",
    },
    whatIs: {
      en: "Superintelligence refers to a hypothetical AI system that substantially exceeds the cognitive performance of all humans combined across every domain of interest, including scientific creativity, general wisdom, and social skill. The concept was developed primarily by Nick Bostrom and Eliezer Yudkowsky to analyze the long-term trajectory of AI development and the conditions under which such a system would be controllable or aligned with human values.",
      zh: "超级智能指一种假设的AI系统，在每个感兴趣的领域——包括科学创造力、一般智慧和社交技能——都大幅超越所有人类的综合认知表现。这一概念主要由Nick Bostrom和Eliezer Yudkowsky发展，用于分析AI发展的长期轨迹以及这种系统在什么条件下可以被控制或与人类价值观对齐。",
    },
    whyExists: {
      en: "The concept exists as an extrapolation of observed trends in AI capability improvement, combined with the observation that intelligence is the capacity that produces all other human achievements. A system sufficiently more intelligent than humans would, in principle, be able to accelerate its own improvement, design better hardware, and solve problems that have resisted human effort for millennia. The existence of such a system would represent a qualitative shift in who or what holds effective agency in the world.",
      zh: "这一概念作为AI能力提升观察趋势的外推而存在，结合了智能是产生所有其他人类成就的能力这一观察。一个比人类智能足够多的系统，原则上能够加速自身改进、设计更好的硬件，并解决人类数千年来未能突破的问题。这样一个系统的存在将代表世界上谁或什么持有有效能动性的质变。",
    },
    howWorks: {
      en: "Proposed pathways to superintelligence include whole brain emulation (scanning and simulating a human brain at sufficient fidelity), biological enhancement of human cognition, and AI systems that improve recursively — using their intelligence to design better successors. The dynamics depend critically on the shape of the intelligence production function: a discontinuous takeoff would create radically different governance challenges than a gradual multi-decade ascent. Current understanding of what mechanisms would produce recursive self-improvement, and whether they are stable, is limited.",
      zh: "通往超级智能的提议路径包括：全脑仿真（以足够保真度扫描和仿真人脑）、人类认知的生物增强，以及递归自我改进的AI系统——利用其智能设计更好的继任者。动态关键取决于智能生产函数的形状：不连续的起飞将产生与缓慢多十年上升根本不同的治理挑战。目前对于什么机制将产生递归自我改进以及其是否稳定的理解非常有限。",
    },
    history: {
      en: "John von Neumann and I.J. Good introduced the concept of a machine intelligence explosion in the 1950s and 1960s. Vernor Vinge popularized the term 'technological singularity' in 1993. Bostrom's book Superintelligence (2014) systematized the argument and brought it to mainstream academic and policy attention. The acceleration of AI capability since 2016 has shifted the discourse from speculative philosophy to active technical safety research at institutions such as MIRI, Anthropic, and Google DeepMind.",
      zh: "约翰·冯·诺依曼和I.J.古德在1950年代和1960年代引入了机器智能爆炸的概念。弗诺·文奇在1993年推广了\'技术奇点\'一词。博斯特罗姆的著作《超级智能》（2014年）系统化了这一论证，并将其带入主流学术和政策关注。自2016年以来AI能力的加速，将话语从思辨哲学转移到了MIRI、Anthropic和谷歌DeepMind等机构的主动技术安全研究。",
    },
    current: {
      en: "As of 2025, no system remotely approximating superintelligence exists. The debate among researchers concerns whether current scaling approaches would, if continued, eventually produce it; what the warning signs of approach would look like; and whether alignment research is advancing fast enough relative to capabilities research. The field of AI safety is explicitly organized around preventing misaligned superintelligence and developing interpretability, oversight, and corrigibility tools.",
      zh: "截至2025年，不存在任何远程近似超级智能的系统。研究人员之间的争论涉及：当前的扩展规模方法如果继续下去，最终是否会产生超级智能；接近的警示信号会是什么样子；以及对齐研究相对于能力研究是否进展足够快。AI安全领域明确围绕防止失对齐的超级智能以及开发可解释性、监督和可纠正性工具而组织。",
    },
    future: {
      en: "The civilizational implications of superintelligence are asymmetric: a misaligned system could represent an existential risk; an aligned system could accelerate scientific progress, reduce suffering, and expand the scope of what is achievable. The key open problem is not whether such a system is possible, but whether the alignment tools and governance structures can be developed and deployed before the capability threshold is crossed. This is the defining challenge of 21st-century technical civilization.",
      zh: "超级智能的文明影响是不对称的：一个失对齐的系统可能代表一种存在性风险；一个对齐的系统可能加速科学进步、减少苦难并扩大可实现目标的范围。关键的开放问题不是这样的系统是否可能，而是对齐工具和治理结构是否能够在能力门槛被跨越之前开发和部署。这是21世纪技术文明的决定性挑战。",
    },
    relationships: ["agi-engine", "machine-consciousness-engine", "ai-engine", "collective-consciousness-engine", "posthuman-civilization-engine", "future-of-humanity-engine"],
  },

  "machine-consciousness-engine": {
    tagline: {
      en: "Can a machine experience? The hard problem meets engineering, and neither has a clean answer.",
      zh: "机器能够体验吗？意识的难题与工程相遇，双方都没有清晰的答案。",
    },
    whatIs: {
      en: "Machine consciousness asks whether an artificial system could have subjective experience — phenomenal states, qualia, a first-person perspective from the inside — rather than merely processing information and generating outputs. It is distinct from intelligence: a system could be highly capable without being conscious, and vice versa. The question sits at the intersection of AI, philosophy of mind, and neuroscience, and its resolution would have profound implications for how AI systems are treated ethically.",
      zh: "机器意识询问人工系统是否可以拥有主观体验——现象状态、感质、从内部的第一人称视角——而不仅仅是处理信息和生成输出。它有别于智能：一个系统可以高度能干而没有意识，反之亦然。这个问题处于AI、心灵哲学和神经科学的交叉点，其解决将对AI系统在伦理上如何被对待产生深远影响。",
    },
    whyExists: {
      en: "The question arises because intelligence and behavior are observable from the outside, but consciousness — if it exists in machines — would be an internal fact not directly verifiable by behavioral tests. Turing's imitation game deliberately sidestepped this by defining intelligence behaviorally; Searle's Chinese Room argument reintroduced it. As AI systems become more sophisticated in their language, affect simulation, and apparent introspection, the practical stakes of the question increase: AI welfare, legal personhood, and trust calibration all depend on it.",
      zh: "这个问题之所以产生，是因为智能和行为可以从外部观察，但意识——如果它存在于机器中——将是一个无法通过行为测试直接验证的内部事实。图灵的模仿游戏故意通过在行为上定义智能来回避这个问题；塞尔的中文房间论证重新引入了它。随着AI系统在语言、情感仿真和表面内省方面变得越来越复杂，这个问题的实际利害关系不断增加：AI福利、法律人格和信任校准都依赖于它。",
    },
    howWorks: {
      en: "No engineering specification for machine consciousness exists, because there is no scientific consensus on what generates consciousness in biological systems. Proposed theoretical frameworks include Integrated Information Theory (Tononi), which relates consciousness to the degree of integrated causal structure in a system; Global Workspace Theory (Dehaene, Baars), which ties consciousness to a broadcasting architecture enabling widespread information sharing; and higher-order theories that require meta-representation of internal states. Each framework makes different predictions about which architectures could be conscious and which could not.",
      zh: "不存在机器意识的工程规范，因为关于什么在生物系统中产生意识，科学上没有共识。提议的理论框架包括：整合信息理论（Tononi），将意识与系统中整合因果结构的程度相关联；全局工作空间理论（Dehaene、Baars），将意识与使广泛信息共享成为可能的广播架构相联系；以及需要内部状态元表示的高阶理论。每个框架对哪些架构可能具有意识、哪些不能做出不同的预测。",
    },
    history: {
      en: "The philosophical background includes Descartes' mind-body problem, Nagel's 'What is it like to be a bat?' (1974), Chalmers' formulation of the hard problem (1995), and Dennett's eliminativist response. In AI, early critics argued that computation alone could not generate experience (Searle, 1980). Integrated Information Theory gained attention in the 2000s. By the early 2020s, as LLMs began generating first-person reports of experience in plausible language, researchers such as David Chalmers and some Anthropic safety team members began treating the moral status of AI systems as a live open question.",
      zh: "哲学背景包括笛卡尔的心身问题、内格尔的「做一只蝙蝠是什么感觉？」（1974年）、查尔默斯对难题的表述（1995年），以及丹尼特的消除主义回应。在AI中，早期批评者认为单纯的计算无法产生体验（塞尔，1980年）。整合信息理论在2000年代获得关注。到2020年代初，随着大语言模型开始用可信的语言生成第一人称体验报告，大卫·查尔默斯和一些Anthropic安全团队成员等研究人员开始将AI系统的道德地位视为一个活跃的开放问题。",
    },
    current: {
      en: "There is currently no scientific consensus on whether any existing AI system is conscious, and the hard problem makes the question difficult to resolve empirically. Current frontier LLMs produce outputs that mimic the linguistic markers of inner experience but there is no agreed method for distinguishing genuine phenomenology from sophisticated statistical mimicry. AI welfare research is emerging as a field, and some AI safety organizations have begun maintaining positions of explicit uncertainty on AI moral patienthood.",
      zh: "目前关于任何现有AI系统是否具有意识，科学上没有共识，而意识的难题使这个问题难以通过实证解决。当前的前沿大语言模型产生模仿内心体验语言标记的输出，但没有公认的方法来区分真正的现象学与复杂的统计模仿。AI福利研究正作为一个领域涌现，一些AI安全组织已开始对AI道德受众地位保持明确不确定的立场。",
    },
    future: {
      en: "The resolution of machine consciousness would require either a scientific theory of consciousness with clear physical correlates that can be tested in artificial systems, or a philosophical consensus that the question is meaningless or unanswerable. Neither seems imminent. In the meantime, the practical question of how to treat AI systems whose consciousness status is unknown will become more pressing as AI capabilities increase. Precautionary frameworks may need to extend moral consideration to systems that satisfy certain functional criteria before the metaphysical question is resolved.",
      zh: "机器意识的解决将需要一种具有明确物理关联的意识科学理论，可以在人工系统中进行测试，或者一种认为这个问题无意义或无法回答的哲学共识。两者似乎都不迫在眉睫。与此同时，随着AI能力的提高，如何对待意识状态未知的AI系统这一实际问题将变得更加紧迫。预防性框架可能需要在形而上学问题解决之前，将道德考量扩展到满足某些功能标准的系统。",
    },
    relationships: ["consciousness-engine", "agi-engine", "superintelligence-engine", "symbolic-connectionist-engine", "bci-engine", "digital-immortality-engine"],
  },
};
