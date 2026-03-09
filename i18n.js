/* ===================================================
   Sibyl Research System — i18n (EN / 中文)
   Lightweight data-attribute based translation system
   =================================================== */

(function () {
    'use strict';

    // ============================================================
    // CHINESE TRANSLATIONS
    // ============================================================
    const zh = {
        // Navigation
        'nav.features': '核心特性',
        'nav.pipeline': 'Pipeline',
        'nav.agents': 'Agent 团队',
        'nav.evolution': '自我进化',
        'nav.quickstart': '快速上手',

        // Hero
        'hero.badge': '全自主 · 自我进化 · Claude Code 原生',
        'hero.desc': '20+ 专业化 AI Agent 在辩论中碰撞想法、设计并执行 GPU 实验、撰写论文、严格自我审查——全程无需人工干预。系统自身也在不断进化。',
        'hero.cta': '快速上手 →',
        'hero.stat1': 'Pipeline 阶段',
        'hero.stat2': '专业化 Agent',
        'hero.stat3': '单元测试',
        'hero.stat4': '进化维度',

        // Features
        'features.label': '核心特性',
        'features.title': '为前沿<em>科研</em>而生',
        'features.subtitle': '不是辅助人类研究者的工具，而是一个自主运转的研究组织——从文献调研到论文投稿，全自动完成。',
        'features.f1.title': '19 阶段 Pipeline',
        'features.f1.desc': '从 arXiv 文献检索到 camera-ready 论文的端到端自动化，状态机编排 19 个精确阶段。',
        'features.f2.title': '多 Agent 协作',
        'features.f2.desc': '6 Agent 创意辩论、6 Agent 结果分析、6 Agent 并行写作——多视角碰撞产生真正创新想法。',
        'features.f3.title': 'GPU 并行调度',
        'features.f3.desc': '拓扑排序 + 动态派发，最大化 GPU 集群利用率。自动管理任务依赖，智能贪心分配。',
        'features.f4.title': '全维度自主迭代',
        'features.f4.desc': '质量门控自动判定继续迭代、转向新想法或终止。研究的每个维度都在迭代中自动优化。',
        'features.f5.title': '自我进化系统',
        'features.f5.desc': '从 8 个维度提取经验、追踪有效性、淘汰无效经验——每个项目都让所有未来项目受益。',
        'features.f6.title': '多模型协作',
        'features.f6.desc': 'Claude Opus/Sonnet + GPT-5.4 独立交叉审查，多模型视角确保研究质量无盲区。',

        // Pipeline
        'pipeline.label': 'Pipeline 流程',
        'pipeline.title': '<em>19</em> 阶段状态机',
        'pipeline.subtitle': '三大模块协同工作：研究迭代产出实验数据，论文写作产出学术论文，审查反思驱动系统进化。',
        'pipeline.col1.header': '研究迭代',
        'pipeline.col1.s1.title': '文献检索',
        'pipeline.col1.s1.desc': 'arXiv + Web 双源调研',
        'pipeline.col1.s1.badge': '单 Agent',
        'pipeline.col1.s2.title': '创意辩论',
        'pipeline.col1.s2.desc': '6 视角头脑风暴',
        'pipeline.col1.s2.badge': '6-Agent 团队',
        'pipeline.col1.s3.title': '实验规划',
        'pipeline.col1.s3.desc': '生成含依赖关系的执行计划',
        'pipeline.col1.s3.badge': '单 Agent',
        'pipeline.col1.s4.title': '先导实验',
        'pipeline.col1.s4.desc': '小规模可行性验证',
        'pipeline.col1.s4.badge': '单 Agent',
        'pipeline.col1.s5.title': '完整实验',
        'pipeline.col1.s5.desc': 'GPU 并行拓扑排序调度',
        'pipeline.col1.s5.badge': 'GPU 调度器',
        'pipeline.col1.s6.title': '结果辩论',
        'pipeline.col1.s6.desc': '实验结果多维分析',
        'pipeline.col1.s6.badge': '6-Agent 团队',
        'pipeline.col1.s7.title': '监督决策',
        'pipeline.col1.s7.desc': 'PIVOT 或 PROCEED',
        'pipeline.col1.s7.badge': '决策 Agent',

        'pipeline.col2.header': '论文写作',
        'pipeline.col2.s1.title': '大纲生成',
        'pipeline.col2.s1.desc': '结构化论文框架',
        'pipeline.col2.s1.badge': '单 Agent',
        'pipeline.col2.s2.title': '章节写作',
        'pipeline.col2.s2.desc': '顺序 / 并行 / Codex 模式',
        'pipeline.col2.s2.badge': '可配置',
        'pipeline.col2.s3.title': '交叉评审',
        'pipeline.col2.s3.desc': '6 Agent 并行评审各章节',
        'pipeline.col2.s3.badge': '6-Agent 并行',
        'pipeline.col2.s4.title': '整合编辑',
        'pipeline.col2.s4.desc': '编辑整合为完整论文',
        'pipeline.col2.s4.badge': '单 Agent',
        'pipeline.col2.s5.title': '终审',
        'pipeline.col2.s5.desc': 'NeurIPS / ICML 级别评审',
        'pipeline.col2.s5.badge': '循环修改',
        'pipeline.col2.s6.title': 'LaTeX 编译',
        'pipeline.col2.s6.desc': '转换 NeurIPS 格式 → PDF',
        'pipeline.col2.s6.badge': '自动编译',

        'pipeline.col3.header': '审查与反思',
        'pipeline.col3.s1.title': '多维审查',
        'pipeline.col3.s1.desc': 'Critic + Supervisor + Codex',
        'pipeline.col3.s1.badge': '并行 Skills',
        'pipeline.col3.s2.title': '反思提炼',
        'pipeline.col3.s2.desc': '8 维度分类问题与经验',
        'pipeline.col3.s2.badge': '单 Agent',
        'pipeline.col3.s3.title': '飞书同步',
        'pipeline.col3.s3.desc': '数据同步到云文档',
        'pipeline.col3.s3.badge': '自动同步',
        'pipeline.col3.s4.title': '质量门控',
        'pipeline.col3.s4.desc': '≥ 8.0 分 且 ≥ 2 轮迭代',
        'pipeline.col3.s4.badge': '自动评估',

        // Agents
        'agents.label': 'Agent 团队',
        'agents.title': '<em>20+</em> 专业化 Agent',
        'agents.subtitle': '每个 Agent 拥有独立的视角与职责，通过辩论与协作产生远超单一模型的洞察深度。',
        'agents.creative.title': '创意生成团队',
        'agents.creative.a1.name': '创新者',
        'agents.creative.a1.role': '跨领域方法论迁移',
        'agents.creative.a2.name': '实用主义者',
        'agents.creative.a2.role': '工程可行性把关',
        'agents.creative.a3.name': '理论家',
        'agents.creative.a3.role': '数学基础与证明',
        'agents.creative.a4.name': '反对者',
        'agents.creative.a4.role': '挑战假设寻找盲点',
        'agents.creative.a5.name': '跨学科者',
        'agents.creative.a5.role': '认知/物理/生物类比',
        'agents.creative.a6.name': '实验主义者',
        'agents.creative.a6.role': '可复现性与数据质量',
        'agents.analysis.title': '结果分析团队',
        'agents.analysis.a1.name': '乐观者',
        'agents.analysis.a1.role': '发掘正面结果',
        'agents.analysis.a2.name': '怀疑者',
        'agents.analysis.a2.role': '统计显著性审查',
        'agents.analysis.a3.name': '战略家',
        'agents.analysis.a3.role': '资源分配与方向',
        'agents.analysis.a4.name': '方法论者',
        'agents.analysis.a4.role': '内外部效度评估',
        'agents.analysis.a5.name': '比较者',
        'agents.analysis.a5.role': 'SOTA 对标分析',
        'agents.analysis.a6.name': '修正者',
        'agents.analysis.a6.role': '基于结果调整假设',

        // Evolution
        'evo.label': '自我进化',
        'evo.title': '<em>双循环</em>架构',
        'evo.subtitle': '运行你研究的系统，本身也在不断进化。每个项目都让所有未来项目受益。',
        'evo.inner.label': '内循环 — 研究迭代',
        'evo.inner.title': '项目内自动优化',
        'evo.inner.desc': '根据实验结果修正假设、重新规划实验、改写论文、在需要时转向备选想法——直到质量达到发表标准。',
        'evo.outer.label': '外循环 — 系统自进化',
        'evo.outer.title': '跨项目经验学习',
        'evo.outer.desc': '每轮迭代结束后，系统自动从 8 个维度分类问题，追踪哪些改进措施真正有效，并自动更新 Agent Prompt、调度策略和架构模式。',
        'evo.why.title': '为什么自进化<br>能真正生效？',
        'evo.why.d1': '<strong>无状态架构</strong> — 每次 prompt 都从磁盘实时加载，进化引擎修改 prompt 后立即生效',
        'evo.why.d2': '<strong>独立子进程</strong> — 每个 Agent 在全新进程中执行，代码变更即时生效',
        'evo.why.d3': '<strong>实时配置</strong> — Config 每次调用都重新解析，参数调整下一轮立即生效',
        'evo.why.d4': '<strong>经验 Overlay</strong> — 提炼的经验写入文件，自动注入下一次 Agent 调用',
        'evo.why.d5': '<strong>安全机制</strong> — 所有修改必须通过测试并 git commit，确保可逆可审计',
        'evo.why.d6': '<strong>自动淘汰</strong> — 无效经验 0.3x 降权，防止错误建议持续影响系统',

        // Quick Start
        'qs.label': '快速上手',
        'qs.title': '三步<em>启动</em>研究',
        'qs.subtitle': '让 Claude 自动完成全部配置，你只需提供 GPU 服务器信息。',
        'qs.code.c1': '# 1. 克隆仓库',
        'qs.code.c2': '# 2. 启动 Claude Code（带插件）',
        'qs.code.c3': '# 3. 一句话自动配置',
        'qs.code.config1': '"帮我配置 Sibyl Research System，',
        'qs.code.config2': ' 读取 docs/setup-guide.md 然后自动配置所有环境。"',
        'qs.code.c4': '# 4. 开始研究!',
        'qs.code.c5': '# 创建研究项目',
        'qs.code.c6': '# 启动全自主研究',
        'qs.step1.title': '克隆 & 启动',
        'qs.step1.desc': '克隆仓库，用 <code>--plugin-dir</code> 加载 Sibyl 插件命令，进入 Claude Code 环境。',
        'qs.step2.title': '自动配置',
        'qs.step2.desc': 'Claude 自动检测环境、安装依赖、配置 MCP 服务器，只在需要时询问 GPU 服务器信息。',
        'qs.step3.title': '启动研究',
        'qs.step3.desc': '初始化项目后，系统自主运行 19 阶段 Pipeline，从文献调研到论文投稿，全程自动。',
        'qs.step4.title': '环境要求',
        'qs.step4.desc': 'Python 3.12+、Node.js 18+、Claude Code CLI、可 SSH 访问的 GPU 服务器。',

        // Comparison
        'cmp.label': '横向对比',
        'cmp.title': '超越<em>前沿</em>',
        'cmp.subtitle': '与其他 AI 科研系统的核心差异一目了然。',
        'cmp.th.feature': '特性',
        'cmp.r1.feature': '架构',
        'cmp.r1.sibyl': 'Claude Code 原生（Skills, Teams, MCP）',
        'cmp.r1.ais': 'API 封装',
        'cmp.r1.ar': '单文件脚本',
        'cmp.r2.feature': 'Agent 数量',
        'cmp.r2.sibyl': '20+ 专业化 Agent',
        'cmp.r2.ais': '单个 LLM',
        'cmp.r2.ar': '单 Agent',
        'cmp.r3.feature': '创意生成',
        'cmp.r3.sibyl': '6 Agent 多视角辩论',
        'cmp.r3.ais': 'LLM 头脑风暴',
        'cmp.r3.ar': '无',
        'cmp.r4.feature': '实验执行',
        'cmp.r4.sibyl': 'GPU 并行 + 拓扑排序调度',
        'cmp.r4.ais': '模板化执行',
        'cmp.r4.ar': '单 GPU 循环',
        'cmp.r5.feature': '论文写作',
        'cmp.r5.sibyl': '多 Agent 写作 + 评审 + 修改',
        'cmp.r5.ais': 'LLM 生成',
        'cmp.r5.ar': '无',
        'cmp.r6.feature': '自我进化',
        'cmp.r6.sibyl': '跨项目经验学习',
        'cmp.r6.ais': '无',
        'cmp.r6.ar': '无',
        'cmp.r7.feature': '质量控制',
        'cmp.r7.sibyl': '多轮审查 + 质量门控',
        'cmp.r7.ais': '自动审查',
        'cmp.r7.ar': '基于指标',
        'cmp.r8.feature': '人工干预',
        'cmp.r8.sibyl': '全自主',
        'cmp.r8.ais': '极少',
        'cmp.r8.ar': '极少',

        // Footer
        'footer.brand': '全自主 AI 科研系统，具备自我进化能力。从文献调研到论文投稿，端到端自动化。',
        'footer.docs': '文档',
        'footer.docs.start': '快速上手',
        'footer.docs.config': '配置参考',
        'footer.docs.arch': '系统架构',
        'footer.docs.plugin': '插件命令',
        'footer.integrations': '集成',
        'footer.int.feishu': '飞书同步',
        'footer.community': '社区',
        'footer.tagline': '为自主科学发现而生。'
    };

    // ============================================================
    // ENGLISH (stored for restoration — matches HTML defaults)
    // ============================================================
    const en = {};
    // We capture the original English content from the DOM on first load
    let originalTexts = {};

    // ============================================================
    // STATE
    // ============================================================
    let currentLang = localStorage.getItem('sibyl-lang') || 'en';

    // ============================================================
    // CORE FUNCTIONS
    // ============================================================

    /** Cache original English content from the DOM */
    function cacheOriginal() {
        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            const key = el.getAttribute('data-i18n');
            originalTexts[key] = el.innerHTML;
        });
    }

    /** Apply a specific language */
    function applyLang(lang) {
        const dict = lang === 'zh' ? zh : originalTexts;

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        // Update html lang attribute
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

        // Update page title & meta
        if (lang === 'zh') {
            document.title = 'Sibyl Research System — 全自主 AI 科研系统';
            const metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc) metaDesc.setAttribute('content', 'Sibyl 是一个全自动科学发现系统，能自主驱动从文献调研到论文投稿的完整 ML 研究流程。20+ 个专业化 AI Agent 协作，具备自我进化能力。');
        } else {
            document.title = 'Sibyl Research System — Fully Autonomous AI Research';
            const metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc) metaDesc.setAttribute('content', 'Sibyl is a fully autonomous scientific discovery system that drives the complete ML research pipeline from literature review to paper submission. 20+ specialized AI Agents with self-evolution capability.');
        }

        // Update toggle button label
        const toggle = document.getElementById('langToggle');
        if (toggle) {
            const label = toggle.querySelector('.lang-label');
            if (label) label.textContent = lang === 'zh' ? 'EN' : '中文';
        }

        currentLang = lang;
        localStorage.setItem('sibyl-lang', lang);
    }

    /** Toggle between languages */
    function toggleLang() {
        applyLang(currentLang === 'en' ? 'zh' : 'en');
    }

    // ============================================================
    // INIT
    // ============================================================
    function init() {
        // Cache English content from DOM before any switching
        cacheOriginal();

        // Bind toggle button
        const toggle = document.getElementById('langToggle');
        if (toggle) {
            toggle.addEventListener('click', toggleLang);
        }

        // Apply saved language preference (or default 'en')
        if (currentLang === 'zh') {
            applyLang('zh');
        }
        // If 'en', no need to apply — DOM is already in English
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
