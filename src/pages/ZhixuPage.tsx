import IconArrowRight from '@douyinfe/semi-icons/lib/es/icons/IconArrowRight';
import IconBolt from '@douyinfe/semi-icons/lib/es/icons/IconBolt';
import IconBookOpenStroked from '@douyinfe/semi-icons/lib/es/icons/IconBookOpenStroked';
import IconCheckCircleStroked from '@douyinfe/semi-icons/lib/es/icons/IconCheckCircleStroked';
import IconClockStroked from '@douyinfe/semi-icons/lib/es/icons/IconClockStroked';
import IconCodeStroked from '@douyinfe/semi-icons/lib/es/icons/IconCodeStroked';
import IconFile from '@douyinfe/semi-icons/lib/es/icons/IconFile';
import IconFolderOpenStroked from '@douyinfe/semi-icons/lib/es/icons/IconFolderOpenStroked';
import IconGlobe from '@douyinfe/semi-icons/lib/es/icons/IconGlobe';
import IconLayers from '@douyinfe/semi-icons/lib/es/icons/IconLayers';
import IconSearchStroked from '@douyinfe/semi-icons/lib/es/icons/IconSearchStroked';
import IconSend from '@douyinfe/semi-icons/lib/es/icons/IconSend';
import IconTemplateStroked from '@douyinfe/semi-icons/lib/es/icons/IconTemplateStroked';
import { useId, useState } from 'react';
import { PageMeta } from '../components/PageMeta';
import { SiteHeader } from '../components/SiteHeader';
import { ZhixuMark } from '../components/ZhixuMark';
import { ZHIXU_WEB_URL } from '../config/productUrls';
import { useHomeEffects } from '../hooks/useHomeEffects';

const heroModules = [
  { label: '深度调研', tone: 'blue', icon: IconSearchStroked },
  { label: '写文档', tone: 'emerald', icon: IconFile },
  { label: 'HTML 页面', tone: 'cyan', icon: IconCodeStroked },
  { label: '在线演示', tone: 'violet', icon: IconLayers },
  { label: '知识库', tone: 'indigo', icon: IconBookOpenStroked },
  { label: '资产', tone: 'blue', icon: IconFolderOpenStroked },
  { label: '推荐模板', tone: 'violet', icon: IconTemplateStroked },
  { label: '后台任务', tone: 'emerald', icon: IconClockStroked },
] as const;

const recentPreviewCards = [
  {
    type: '文档',
    tone: 'blue',
    title: '海外 app 竞品调研 skill 使用说明',
    time: '8 天前',
    snippet: '目标拆解 · 竞品矩阵与采集流程规范',
  },
  {
    type: 'HTML 页面',
    tone: 'cyan',
    title: '东南亚消费金融数据看板',
    time: '刚刚更新',
    snippet: '交互式指标面板 · 支持在线浏览',
  },
  {
    type: '演示文稿',
    tone: 'violet',
    title: '同业 APK 安全与关联指纹分析',
    time: '12 页',
    snippet: '结构化叙事 · 在线播放与分享',
  },
] as const;

const templateCards = [
  {
    title: '行业调研',
    tone: 'blue',
    description: '全面的行业研究与趋势分析框架',
  },
  {
    title: '竞品分析',
    tone: 'emerald',
    description: '多维度竞品对比矩阵与商业洞察',
  },
  {
    title: '技术方案演示',
    tone: 'violet',
    description: '面向架构评审与路演的演示模板',
  },
] as const;

const workflowStages = [
  {
    number: '01',
    title: '输入目标',
    subtitle: '一句话直达 AI 创作',
    badge: 'PROMPT · 首页即工作台',
    headline: '今天想完成什么？说清目标即可开工',
    description: '在首页目标栏直接描述任务，或从深度调研、写文档、在线演示、知识库与推荐模板一键起步，省去繁琐配置。',
    points: [
      '支持自然语言目标输入，自动匹配合适创作形态',
      '内置深度调研、写文档、在线演示、知识库四大快捷入口',
      '提供行业调研、竞品分析、技术方案演示等开箱即用模板',
    ],
    previewHeader: '首页目标入口 · 个人空间',
    previewState: '就绪',
    previewRows: [
      { tag: '目标', title: '帮我调研越南消费金融市场与头部产品格局', meta: '已识别为深度调研任务 · 准备推荐范围' },
      { tag: '快捷', title: '深度调研 · 写文档 · 在线演示 · 知识库', meta: '四大创作工具一键进入对应工作流' },
      { tag: '模板', title: '行业调研 / 竞品分析 / 技术方案演示', meta: '点击“使用模板”立即生成结构化大纲' },
    ],
  },
  {
    number: '02',
    title: '后台调研',
    subtitle: '异步执行实时播报',
    badge: 'RESEARCH · 任务中心',
    headline: '输入目标 → AI 推荐范围 → 后台持续执行',
    description: '发起深度调研后，任务在后台独立推进并在首页实时播报步骤进度。你可以随时关闭页面，回来直接验收报告、来源与数据。',
    points: [
      'AI 先推荐研究范围与关键维度，确认后自动进入后台队列',
      '首页任务条实时播报当前步骤进度，不阻塞手头其他创作',
      '完整沉淀过程记录、引用来源与提取数据，随时可回溯',
    ],
    previewHeader: '后台任务队列 · 实时进度播报',
    previewState: '执行中 3/4',
    previewRows: [
      { tag: '范围', title: 'AI 已推荐 4 个核心研究维度与信源清单', meta: '行业规模 · 监管政策 · 头部产品 · 获客与风控' },
      { tag: '后台', title: '正在交叉核验市场渗透率与竞品财报数据', meta: '已核验 18 处来源 · 可随时关闭页面' },
      { tag: '交付', title: '即将输出完整调研报告、来源列表与结构化数据', meta: '完成后自动同步至“最近内容”与“任务”' },
    ],
  },
  {
    number: '03',
    title: '多形态产出',
    subtitle: '文档 · HTML 页面 · 演示',
    badge: 'CREATE · 多格式可视化预览',
    headline: '同一份研究与思考，落成最趁手的成果形态',
    description: '知序支持结构化文档、交互式 HTML 页面与在线演示文稿三种核心产出，并在“最近内容”自动生成真实封面预览，随时接续编辑。',
    points: [
      '写文档：AI 协助起草、润色与长文结构化排版',
      'HTML 页面：直接生成可交互页面、数据看板与专题展示',
      '在线演示：把调研与技术方案转化为分页清晰的演示文稿',
    ],
    previewHeader: '最近内容 · 继续上次的创作',
    previewState: '3 种形态',
    previewRows: [
      { tag: '文档', title: '海外 app 竞品调研 skill 使用说明', meta: '封面预览已生成 · 支持持续修订与导出' },
      { tag: 'HTML', title: '交互式指标看板与专题页面', meta: '独立 HTML 页面形态 · 可直接预览效果' },
      { tag: '演示', title: '同业 APK 安全与关联指纹分析（12 页）', meta: '在线演示文稿 · 面向评审与团队汇报' },
    ],
  },
  {
    number: '04',
    title: '资产与沉淀',
    subtitle: '空间、知识库与 ⌘K 检索',
    badge: 'KNOWLEDGE · 资产持续复用',
    headline: '让每次探索沉淀为可检索、可复用的知识体系',
    description: '左侧统一收纳文档、资产与知识库，配合全局搜索 ⌘K 与个人空间切换，让历史素材与成品持续滋养下一轮创作。',
    points: [
      '文档、资产与知识库清晰分层，原始材料与成品统一归档',
      '按下 ⌘K 秒级搜索全局文档、任务、演示与知识片段',
      '接入拾光统一账号、通知中心与积分体系，跨产品协同',
    ],
    previewHeader: '全局工作台 · ⌘K 知识唤醒',
    previewState: '已索引',
    previewRows: [
      { tag: '资产', title: '原始白皮书、数据文件与网页资料统一归档', meta: '作为权威参考资产供调研与写作直接调用' },
      { tag: '知识库', title: '按主题构建团队或个人知识体系', meta: '跨文档语义关联 · 越用越懂你的业务背景' },
      { tag: '⌘K', title: '全局内容搜索与空间切换', meta: '个人空间随时切入 · 通知与积分状态实时同步' },
    ],
  },
] as const;

function WorkspaceFlow() {
  const [active, setActive] = useState(0);
  const id = useId();
  const stage = workflowStages[active];

  const handleKeyDown = (index: number, key: string) => {
    const count = workflowStages.length;
    const next = key === 'ArrowRight' || key === 'ArrowDown'
      ? (index + 1) % count
      : key === 'ArrowLeft' || key === 'ArrowUp'
        ? (index - 1 + count) % count
        : key === 'Home'
          ? 0
          : key === 'End'
            ? count - 1
            : null;
    if (next !== null) {
      setActive(next);
      document.getElementById(`${id}-stage-${next}`)?.focus();
    }
  };

  return (
    <div className="zhixu-lifecycle-shell reveal">
      <div className="zhixu-stage-tabs" role="tablist" aria-label="知序工作流阶段">
        {workflowStages.map((item, index) => {
          const selected = active === index;
          return (
            <button
              key={item.number}
              type="button"
              role="tab"
              id={`${id}-stage-${index}`}
              aria-controls={`${id}-stage-panel`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              className={`zhixu-stage-tab${selected ? ' is-active' : ''}`}
              onClick={() => setActive(index)}
              onKeyDown={(e) => handleKeyDown(index, e.key)}
            >
              <span>{item.number}</span>
              <div>
                <strong>{item.title}</strong>
                <small>{item.subtitle}</small>
              </div>
            </button>
          );
        })}
      </div>

      <div
        className="zhixu-stage-panel"
        role="tabpanel"
        id={`${id}-stage-panel`}
        aria-labelledby={`${id}-stage-${active}`}
        tabIndex={0}
      >
        <div className="zhixu-stage-copy">
          <span className="zhixu-panel-badge">{stage.badge}</span>
          <h3>{stage.headline}</h3>
          <p>{stage.description}</p>
          <ul>
            {stage.points.map((point) => (
              <li key={point}><IconCheckCircleStroked aria-hidden="true" /><span>{point}</span></li>
            ))}
          </ul>
        </div>
        <div className="zhixu-stage-preview">
          <div className="zhixu-preview-header">
            <span>{stage.previewHeader}</span>
            <em>{stage.previewState}</em>
          </div>
          <div className="zhixu-preview-list">
            {stage.previewRows.map((row) => (
              <div key={row.title} className="zhixu-preview-row">
                <span className="zhixu-preview-tag">{row.tag}</span>
                <div>
                  <strong>{row.title}</strong>
                  <small>{row.meta}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ZhixuPage() {
  useHomeEffects();

  return (
    <div className="page-shell zhixu-page">
      <PageMeta
        title="知序 · AI 知识与创作空间 | 拾光"
        description="知序把深度调研、写文档、HTML 页面、在线演示、资产与知识库放进同一个 AI 工作空间，一句话输入目标即可后台推进与持续沉淀。"
      />
      <SiteHeader productPage />
      <main id="top">
        <section className="zhixu-hero">
          <div className="container zhixu-hero-inner">
            <div className="zhixu-hero-copy reveal">
              <div className="zhixu-product-lockup">
                <ZhixuMark />
                <span>知序 · 拾光 AI 知识与创作空间</span>
              </div>
              <h1>
                让信息有序，<br />
                让知识<em>持续生长</em>
              </h1>
              <p>
                把深度调研、写文档、HTML 页面、在线演示、资产与知识库放进同一个 AI 工作台。输入目标即可后台推进，沉淀为可预览、可复用、可持续积累的知识成果。
              </p>
              <div className="zhixu-hero-actions">
                <a className="btn btn-primary btn-lg" href={ZHIXU_WEB_URL} target="_blank" rel="noopener noreferrer">
                  <IconGlobe aria-hidden="true" />进入知序
                </a>
                <a className="btn btn-ghost btn-lg" href="#solutions">了解能力</a>
              </div>
              <div className="zhixu-assurances" aria-label="产品特点">
                <span><IconCheckCircleStroked />后台异步调研实时播报</span>
                <span><IconCheckCircleStroked />文档 / HTML / 演示多形态</span>
                <span><IconCheckCircleStroked />推荐模板 · ⌘K 全局检索</span>
              </div>
            </div>

            <div className="zhixu-hero-stage reveal">
              <div className="zhixu-product-visual">
                <img
                  src="/assets/zhixu-workspace-v2.webp"
                  width={1920}
                  height={992}
                  alt="知序实际工作台界面，包含悬浮侧栏导航、新建创作、目标输入框、四大快捷工具、后台任务条、最近内容封面预览与推荐模板"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <div className="zhixu-visual-pills" aria-label="知序核心能力模块">
                {heroModules.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span key={item.label} className={`tone-${item.tone}`}>
                      <Icon aria-hidden="true" />
                      {item.label}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section id="solutions" className="zhixu-bento-section section-space">
          <div className="container">
            <div className="section-heading reveal">
              <span className="section-kicker">WORKSPACE IN ACTION</span>
              <h2>从一句话目标，到多形态创作成果</h2>
              <p>知序围绕真实创作流程重新组织工作台：目标输入、后台调研、封面预览接续与开箱模板一气呵成。</p>
            </div>

            <div className="zhixu-bento-grid">
              <article className="zhixu-bento-card reveal">
                <div className="zhixu-widget zhixu-widget-prompt" aria-hidden="true">
                  <div className="widget-prompt-box">
                    <span>描述你的目标，例如：帮我调研越南消费金融市场...</span>
                    <b><IconSend /></b>
                  </div>
                  <div className="widget-bg-task">
                    <span className="bg-task-dot" />
                    <div>
                      <strong>后台调研执行中 · 步骤 3/4</strong>
                      <small>正在交叉核验来源与数据，可随时关闭页面</small>
                    </div>
                    <em>查看进度 →</em>
                  </div>
                </div>
                <div className="zhixu-bento-text">
                  <span className="zhixu-bento-label blue"><IconSearchStroked />深度调研与后台任务</span>
                  <h3>一句话发起调研，后台实时播报进度</h3>
                  <p>输入目标后由 AI 推荐调研范围并转入后台执行，首页实时播报步骤进度，无需守候，完成后自动输出报告、来源与数据。</p>
                </div>
              </article>

              <article className="zhixu-bento-card reveal" style={{ transitionDelay: '70ms' }}>
                <div className="zhixu-widget zhixu-widget-recent" aria-hidden="true">
                  <div className="widget-bar">
                    <span>最近内容 · 继续上次的创作</span>
                    <em>查看全部 →</em>
                  </div>
                  <div className="widget-recent-grid">
                    {recentPreviewCards.map((card) => (
                      <div key={card.title} className="recent-mini-card">
                        <div className={`recent-mini-cover tone-${card.tone}`}>
                          <span>{card.snippet}</span>
                        </div>
                        <strong>{card.title}</strong>
                        <div className="recent-mini-foot">
                          <span className={`recent-type tone-${card.tone}`}>{card.type}</span>
                          <small>{card.time}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="zhixu-bento-text">
                  <span className="zhixu-bento-label emerald"><IconFile />多形态创作与封面预览</span>
                  <h3>支持文档、HTML 页面与在线演示文稿</h3>
                  <p>不仅能写文档，还能直接生成可交互 HTML 页面与在线演示文稿。每份作品自动生成封面预览，从“最近内容”一键接续创作。</p>
                </div>
              </article>

              <article className="zhixu-bento-card reveal" style={{ transitionDelay: '140ms' }}>
                <div className="zhixu-widget zhixu-widget-templates" aria-hidden="true">
                  <div className="widget-bar">
                    <span>推荐模板 · 开箱即用的结构化创作范式</span>
                    <em>全部模板 →</em>
                  </div>
                  <div className="widget-template-list">
                    {templateCards.map((tpl) => (
                      <div key={tpl.title} className="template-mini-row">
                        <span className={`template-dot tone-${tpl.tone}`} />
                        <div>
                          <strong>{tpl.title}</strong>
                          <small>{tpl.description}</small>
                        </div>
                        <em>使用模板</em>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="zhixu-bento-text">
                  <span className="zhixu-bento-label violet"><IconTemplateStroked />推荐模板</span>
                  <h3>开箱即用的结构化创作范式</h3>
                  <p>内置行业调研、竞品分析与技术方案演示等常用模板，一键套用成熟框架与输出格式，大幅缩短从零构思的时间。</p>
                </div>
              </article>

              <article className="zhixu-bento-card reveal" style={{ transitionDelay: '210ms' }}>
                <div className="zhixu-widget zhixu-widget-space" aria-hidden="true">
                  <div className="widget-space-top">
                    <span className="space-pill">个人空间 ⌄</span>
                    <span className="search-pill"><IconSearchStroked />搜索全局内容… <b>⌘K</b></span>
                  </div>
                  <div className="widget-kb-tree">
                    <div className="kb-node is-active"><IconFile /><span>文档</span><b>长文撰写与协作修订</b></div>
                    <div className="kb-node"><IconFolderOpenStroked /><span>资产</span><b>原始素材与参考文件</b></div>
                    <div className="kb-node"><IconBookOpenStroked /><span>知识库</span><b>结构化沉淀持续复用</b></div>
                  </div>
                </div>
                <div className="zhixu-bento-text">
                  <span className="zhixu-bento-label indigo"><IconBookOpenStroked />资产、知识库与全局检索</span>
                  <h3>文档、资产与知识库同处一个空间</h3>
                  <p>统一管理创作文档、原始资产与知识库体系，随时按下 ⌘K 全局检索过往内容，让积累的知识直接服务下一项任务。</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="zhixu-lifecycle">
          <div className="container">
            <div className="section-heading reveal">
              <span className="section-kicker">ONE UNIFIED WORKFLOW</span>
              <h2>四步闭环：从输入目标到成果沉淀</h2>
              <p>紧贴知序实际工作台路径，点击切换查看每一步的交互方式与内容形态。</p>
            </div>
            <WorkspaceFlow />
          </div>
        </section>

        <section className="zhixu-pillars container reveal" aria-label="空间保障">
          <article>
            <span className="pillar-icon blue"><IconClockStroked aria-hidden="true" /></span>
            <h3>后台异步推进，可随时关闭页面</h3>
            <p>发起深度调研后由后台持续执行并实时播报步骤进度，不打断当下工作，随时回来直接查看完整结果。</p>
          </article>
          <article>
            <span className="pillar-icon violet"><IconBolt aria-hidden="true" /></span>
            <h3>三种内容形态与模板协同</h3>
            <p>同一空间内完成文档、HTML 页面与在线演示文稿创作，配合行业调研、竞品分析、技术方案演示模板稳定输出。</p>
          </article>
          <article>
            <span className="pillar-icon emerald"><IconLayers aria-hidden="true" /></span>
            <h3>统一空间、积分与 ⌘K 检索</h3>
            <p>打通拾光统一账号、个人空间切换、通知中心与积分体系，沉淀的资产与知识库随时可被全局检索复用。</p>
          </article>
        </section>

        <section className="zhixu-final-cta" id="developers">
          <div className="container zhixu-final-inner reveal">
            <div><span>让每次探索都有下文</span><h2>打开知序，描述你的下一个目标</h2></div>
            <a className="btn btn-primary btn-lg" href={ZHIXU_WEB_URL} target="_blank" rel="noopener noreferrer">
              进入知序 <IconArrowRight aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer id="about" className="site-footer zhixu-footer">
        <div className="container footer-bottom">
          <span>© 2026 拾光 Shiguang. 知序，让知识有序生长。</span>
          <span id="resources">Web · 调研 · 文档 · HTML · 演示 · 知识库</span>
        </div>
      </footer>
    </div>
  );
}
