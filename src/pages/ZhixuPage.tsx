import IconArchive from '@douyinfe/semi-icons/lib/es/icons/IconArchive';
import IconArrowRight from '@douyinfe/semi-icons/lib/es/icons/IconArrowRight';
import IconBookOpenStroked from '@douyinfe/semi-icons/lib/es/icons/IconBookOpenStroked';
import IconCheckCircleStroked from '@douyinfe/semi-icons/lib/es/icons/IconCheckCircleStroked';
import IconFile from '@douyinfe/semi-icons/lib/es/icons/IconFile';
import IconFolderOpenStroked from '@douyinfe/semi-icons/lib/es/icons/IconFolderOpenStroked';
import IconGlobe from '@douyinfe/semi-icons/lib/es/icons/IconGlobe';
import IconLayers from '@douyinfe/semi-icons/lib/es/icons/IconLayers';
import IconLock from '@douyinfe/semi-icons/lib/es/icons/IconLock';
import IconSearchStroked from '@douyinfe/semi-icons/lib/es/icons/IconSearchStroked';
import IconShareStroked from '@douyinfe/semi-icons/lib/es/icons/IconShareStroked';
import { useId, useState } from 'react';
import { PageMeta } from '../components/PageMeta';
import { SiteHeader } from '../components/SiteHeader';
import { ZhixuMark } from '../components/ZhixuMark';
import { ZHIXU_WEB_URL } from '../config/productUrls';
import { useHomeEffects } from '../hooks/useHomeEffects';

const lifecycleStages = [
  {
    number: '01',
    title: '收集资料',
    subtitle: '多格式资产一站汇入',
    description: '上传 PDF、Word、表格与 Markdown，导入网页资料或关联本地笔记库，原始素材与元数据同步保留。',
    badge: 'INPUT · 多源导入',
    headline: '从零散文件到统一资料池',
    points: ['支持文档、表格、网页剪藏与已有成果引用', '自动提取正文结构、页码与来源链接', '入库即建立个人或团队目录归属'],
    previewItems: [
      { tag: 'PDF', name: '越南消费金融市场白皮书.pdf', meta: '48 页 · 已解析段落索引' },
      { tag: 'WEB', name: '监管政策与牌照动态汇总', meta: '来源链接已保留 · 刚刚导入' },
      { tag: 'MD', name: '竞品产品结构拆解笔记.md', meta: '版本 v1.2 · 已关联知识库' },
    ],
  },
  {
    number: '02',
    title: '组织知识',
    subtitle: '目录、语义与权限并行',
    description: '按个人空间与团队项目整理知识库，既保持清晰目录结构，也让跨文档语义检索秒级命中上下文。',
    badge: 'ORGANIZE · 结构化沉淀',
    headline: '让团队围绕同一份可信事实协作',
    points: ['个人草稿与团队共享空间权限清晰隔离', '按主题构建知识库，自动建立文档关联', '检索结果直达原始段落而非孤立摘要'],
    previewItems: [
      { tag: '空间', name: '产品战略与市场研究库', meta: '14 份文档 · 6 名团队协作者' },
      { tag: '索引', name: '命中片段：本地支付渗透率与获客成本', meta: '来自 3 份文档 · 可信度高' },
      { tag: '权限', name: '只读引用 / 协同编辑分级授权', meta: '跨任务安全共享上下文' },
    ],
  },
  {
    number: '03',
    title: '让 AI 推进',
    subtitle: '深度调研、写作与演示协同',
    description: '围绕明确目标发起深度调研、长文档撰写或在线演示生成，每一步推理、检索与引用过程透明可查。',
    badge: 'CREATE · 任务持续推进',
    headline: '从一次提问走向完整交付物',
    points: ['拆解调研大纲并多轮交叉验证资料', '正文结论自动挂载引用编号与来源页码', '支持随时中断补充要求或切换创作形态'],
    previewItems: [
      { tag: '步骤 1', name: '拆解 4 个核心研究维度并检索知识库', meta: '已核验 18 处引用来源' },
      { tag: '步骤 2', name: '生成《消费金融 App 竞品分析》正文', meta: '含 12 条可溯源脚注 [1]~[12]' },
      { tag: '步骤 3', name: '同步转换为 12 页在线演示结构', meta: '可继续微调版式与内容' },
    ],
  },
  {
    number: '04',
    title: '发布与复用',
    subtitle: '交付即沉淀为下一份资产',
    description: '把文档、调研报告与在线演示通过安全链接分享给协作者，同时作为可引用知识继续滋养下一项任务。',
    badge: 'REUSE · 成果可持续生长',
    headline: '每次探索都成为下一次工作的起点',
    points: ['一键生成在线演示与受控分享链接', '保留完整生成轨迹、来源文档与修订版本', '新成果自动回流知识库，越用越懂你的业务'],
    previewItems: [
      { tag: '演示', name: '线上汇报演示文稿 · 12 页', meta: '已开启团队内访问 · v2.0' },
      { tag: '版本', name: '保留草稿、定稿与来源快照关联', meta: '支持任意节点回溯对比' },
      { tag: '复用', name: '已设为“Q4 产品规划”任务参考上下文', meta: '持续产生复利价值' },
    ],
  },
] as const;

function LifecycleWorkspace() {
  const [active, setActive] = useState(0);
  const id = useId();
  const stage = lifecycleStages[active];

  const handleKeyDown = (index: number, key: string) => {
    const count = lifecycleStages.length;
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
        {lifecycleStages.map((item, index) => {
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
            <span>工作空间实时视图</span>
            <em>步骤 {stage.number} / 04</em>
          </div>
          <div className="zhixu-preview-list">
            {stage.previewItems.map((row) => (
              <div key={row.name} className="zhixu-preview-row">
                <span className="zhixu-preview-tag">{row.tag}</span>
                <div>
                  <strong>{row.name}</strong>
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
        description="知序把文档、知识库、深度调研、任务与在线演示放进同一个 AI 工作空间，让每次探索都沉淀为可复用成果。"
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
                把文档、知识库、深度调研、复杂任务与在线演示放进同一个工作空间。从一份原始资料出发，沉淀为可追溯、可发布、可持续复用的知识资产。
              </p>
              <div className="zhixu-hero-actions">
                <a className="btn btn-primary btn-lg" href={ZHIXU_WEB_URL} target="_blank" rel="noopener noreferrer">
                  <IconGlobe aria-hidden="true" />进入知序
                </a>
                <a className="btn btn-ghost btn-lg" href="#solutions">了解能力</a>
              </div>
              <div className="zhixu-assurances" aria-label="产品特点">
                <span><IconCheckCircleStroked />个人与团队空间</span>
                <span><IconCheckCircleStroked />引用来源可回溯</span>
                <span><IconCheckCircleStroked />统一账号即开即用</span>
              </div>
            </div>

            <div className="zhixu-hero-stage reveal">
              <div className="zhixu-product-visual">
                <img
                  src="/assets/zhixu-workspace.webp"
                  width={1593}
                  height={987}
                  alt="知序工作台，展示文档、知识库、调研、任务和在线演示的统一工作空间"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <div className="zhixu-visual-pills" aria-label="知序四大核心模块">
                <span><IconSearchStroked aria-hidden="true" />深度调研</span>
                <span><IconFile aria-hidden="true" />写文档</span>
                <span><IconLayers aria-hidden="true" />在线演示</span>
                <span><IconBookOpenStroked aria-hidden="true" />知识库</span>
              </div>
            </div>
          </div>
        </section>

        <section id="solutions" className="zhixu-bento-section section-space">
          <div className="container">
            <div className="section-heading reveal">
              <span className="section-kicker">KNOWLEDGE INTO OUTCOMES</span>
              <h2>不是多一个文件夹，而是让知识持续产生价值</h2>
              <p>知序把内容、上下文、调研任务与交付物连在一起，让个人与团队围绕同一份可信事实创作。</p>
            </div>

            <div className="zhixu-bento-grid">
              <article className="zhixu-bento-card reveal">
                <div className="zhixu-widget zhixu-widget-research" aria-hidden="true">
                  <div className="widget-bar">
                    <span>深度调研报告</span>
                    <em>已核验 12 条来源</em>
                  </div>
                  <p className="widget-quote">
                    头部平台在东南亚市场的获客成本同比下降 18%<mark>[1]</mark>，主要依托本地钱包直连与自动化风控<mark>[2]</mark>。
                  </p>
                  <div className="widget-citations">
                    <span>[1] 2026 消费金融白皮书 · P.14</span>
                    <span>[2] 竞品访谈纪要.md</span>
                  </div>
                </div>
                <div className="zhixu-bento-text">
                  <span className="zhixu-bento-label emerald"><IconSearchStroked />研究过程有据可查</span>
                  <h3>每条结论都能回到原始来源</h3>
                  <p>从目标拆解、证据检索到成稿完整留痕，关键数据自动标注引用出处，不再只得到一段黑盒文本。</p>
                </div>
              </article>

              <article className="zhixu-bento-card reveal" style={{ transitionDelay: '70ms' }}>
                <div className="zhixu-widget zhixu-widget-kb" aria-hidden="true">
                  <div className="widget-bar">
                    <span>团队知识库</span>
                    <em>语义索引就绪</em>
                  </div>
                  <div className="widget-kb-tree">
                    <div className="kb-node is-active"><IconFolderOpenStroked /><span>市场调研与竞品分析</span><b>14 篇</b></div>
                    <div className="kb-node"><IconFolderOpenStroked /><span>产品规划与需求文档</span><b>28 篇</b></div>
                    <div className="kb-node"><IconFolderOpenStroked /><span>项目复盘与规范沉淀</span><b>19 篇</b></div>
                  </div>
                </div>
                <div className="zhixu-bento-text">
                  <span className="zhixu-bento-label violet"><IconBookOpenStroked />知识沉淀即可复用</span>
                  <h3>让历史资料变成可共享上下文</h3>
                  <p>把文档、网页和已有成果组织进结构化知识库，后续每次问答、写作与调研都直接建立在已有积淀之上。</p>
                </div>
              </article>

              <article className="zhixu-bento-card reveal" style={{ transitionDelay: '140ms' }}>
                <div className="zhixu-widget zhixu-widget-files" aria-hidden="true">
                  <div className="widget-file-row">
                    <span className="file-badge blue">DOC</span>
                    <div><strong>越南信用贷 App 竞品分析</strong><small>v2.4 · 关联 6 份参考资料</small></div>
                    <em>2 小时前</em>
                  </div>
                  <div className="widget-file-row">
                    <span className="file-badge emerald">PDF</span>
                    <div><strong>Q3 用户留存与渠道归因表</strong><small>数据集 · 已纳入团队空间</small></div>
                    <em>已归档</em>
                  </div>
                </div>
                <div className="zhixu-bento-text">
                  <span className="zhixu-bento-label blue"><IconFile />文档与资产统一管理</span>
                  <h3>多格式文件保持版本与关联</h3>
                  <p>文档、PDF、数据集与关联草稿留在同一个空间，彻底告别散落在网盘、聊天记录和本地文件夹里的混乱。</p>
                </div>
              </article>

              <article className="zhixu-bento-card reveal" style={{ transitionDelay: '210ms' }}>
                <div className="zhixu-widget zhixu-widget-slides" aria-hidden="true">
                  <div className="widget-slide-deck">
                    <div className="slide-preview">
                      <span>ONLINE DECK · 12 页</span>
                      <strong>市场格局与增长策略汇报</strong>
                      <div className="slide-bars"><i /><i /><i /></div>
                    </div>
                    <div className="slide-meta">
                      <span><IconShareStroked />安全链接已生成</span>
                      <small>支持在线播放 · 版本可回溯</small>
                    </div>
                  </div>
                </div>
                <div className="zhixu-bento-text">
                  <span className="zhixu-bento-label violet"><IconLayers />复杂任务与在线演示</span>
                  <h3>从长篇调研直达可分享演示</h3>
                  <p>拆解步骤持续推进，研究成果一键组织成结构清晰的在线演示文稿，安全分享给团队或客户。</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="zhixu-lifecycle">
          <div className="container">
            <div className="section-heading reveal">
              <span className="section-kicker">ONE CONTINUOUS WORKSPACE</span>
              <h2>从资料进入，到成果再次被使用</h2>
              <p>四个阶段在同一工作空间内连续流转，点击切换查看每一步的知识与产物形态。</p>
            </div>
            <LifecycleWorkspace />
          </div>
        </section>

        <section className="zhixu-pillars container reveal" aria-label="空间保障">
          <article>
            <span className="pillar-icon"><IconLock aria-hidden="true" /></span>
            <h3>个人与团队权限分明</h3>
            <p>个人探索草稿与团队正式知识库天然隔离，按空间与角色授予访问、引用或协作权限。</p>
          </article>
          <article>
            <span className="pillar-icon"><IconArchive aria-hidden="true" /></span>
            <h3>来源、版本与过程完整留痕</h3>
            <p>不仅保存最终文件，更保留参考资料、生成任务上下文与修订版本，随时复盘校验。</p>
          </article>
          <article>
            <span className="pillar-icon"><IconShareStroked aria-hidden="true" /></span>
            <h3>一次创作，多形态安全交付</h3>
            <p>同一份知识既能输出结构化长文档，也能转化为在线演示或团队共享上下文，减少重复劳动。</p>
          </article>
        </section>

        <section className="zhixu-final-cta" id="developers">
          <div className="container zhixu-final-inner reveal">
            <div><span>让每次探索都有下文</span><h2>从下一份资料开始，用知序工作</h2></div>
            <a className="btn btn-primary btn-lg" href={ZHIXU_WEB_URL} target="_blank" rel="noopener noreferrer">
              进入知序 <IconArrowRight aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer id="about" className="site-footer zhixu-footer">
        <div className="container footer-bottom">
          <span>© 2026 拾光 Shiguang. 知序，让知识有序生长。</span>
          <span id="resources">Web · 文档 · 知识 · 研究 · 发布</span>
        </div>
      </footer>
    </div>
  );
}
