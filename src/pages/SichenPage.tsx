import IconActivity from '@douyinfe/semi-icons/lib/es/icons/IconActivity';
import IconArrowRight from '@douyinfe/semi-icons/lib/es/icons/IconArrowRight';
import IconBranch from '@douyinfe/semi-icons/lib/es/icons/IconBranch';
import IconCheckCircleStroked from '@douyinfe/semi-icons/lib/es/icons/IconCheckCircleStroked';
import IconDownload from '@douyinfe/semi-icons/lib/es/icons/IconDownload';
import IconGlobe from '@douyinfe/semi-icons/lib/es/icons/IconGlobe';
import IconLock from '@douyinfe/semi-icons/lib/es/icons/IconLock';
import IconPhone from '@douyinfe/semi-icons/lib/es/icons/IconPhone';
import IconPulse from '@douyinfe/semi-icons/lib/es/icons/IconPulse';
import IconSend from '@douyinfe/semi-icons/lib/es/icons/IconSend';
import IconServer from '@douyinfe/semi-icons/lib/es/icons/IconServer';
import IconSetting from '@douyinfe/semi-icons/lib/es/icons/IconSetting';
import IconShield from '@douyinfe/semi-icons/lib/es/icons/IconShield';
import IconTerminal from '@douyinfe/semi-icons/lib/es/icons/IconTerminal';
import IconUserGroup from '@douyinfe/semi-icons/lib/es/icons/IconUserGroup';
import { useMount } from 'ahooks';
import { useId, useState } from 'react';
import { PageMeta } from '../components/PageMeta';
import { PlatformGlyph, type PlatformName } from '../components/PlatformGlyph';
import { SichenMark } from '../components/SichenMark';
import { SiteHeader } from '../components/SiteHeader';
import { SICHEN_WEB_URL } from '../config/productUrls';
import { useHomeEffects } from '../hooks/useHomeEffects';

const windowsDownloadUrl = import.meta.env.VITE_SICHEN_WINDOWS_DOWNLOAD_URL || '/downloads/sichen-windows-x64.exe';
const macDownloadUrl = import.meta.env.VITE_SICHEN_MAC_DOWNLOAD_URL || '/downloads/sichen-macos-universal.dmg';
const linuxDownloadUrl = import.meta.env.VITE_SICHEN_LINUX_DOWNLOAD_URL || '/downloads/sichen-linux-x86_64.AppImage';

/** 构建时注入的安装包真实大小(MB);产物缺失时对应项为 null。 */
const downloadSizes = typeof __SICHEN_DOWNLOAD_SIZES__ === 'undefined' ? {} : __SICHEN_DOWNLOAD_SIZES__;

type DesktopPlatform = Extract<PlatformName, 'windows' | 'mac' | 'linux'>;

interface DesktopBuild {
  id: DesktopPlatform;
  name: string;
  requirement: string;
  packaging: string;
  url: string;
  sizeMb?: number | null;
}

const desktopBuilds: DesktopBuild[] = [
  {
    id: 'windows',
    name: 'Windows',
    requirement: 'Windows 10 及以上',
    packaging: 'x64 安装包',
    url: windowsDownloadUrl,
    sizeMb: downloadSizes.windows,
  },
  {
    id: 'mac',
    name: 'macOS',
    requirement: 'macOS 12 及以上',
    packaging: 'Universal · Apple Silicon 与 Intel',
    url: macDownloadUrl,
    sizeMb: downloadSizes.mac,
  },
  {
    id: 'linux',
    name: 'Linux',
    requirement: '主流 x86_64 发行版',
    packaging: 'AppImage · 免安装依赖',
    url: linuxDownloadUrl,
    sizeMb: downloadSizes.linux,
  },
];

/** 扫码占位:伪二维码点阵,应用上架后替换为真实下载码。 */
function QrPlaceholder() {
  const modules = [
    [8, 1], [10, 1], [12, 1], [9, 2], [13, 2], [8, 3], [11, 3], [12, 4], [9, 5], [13, 5], [8, 6], [10, 6],
    [1, 8], [3, 8], [6, 8], [9, 8], [12, 8], [14, 9], [2, 9], [5, 10], [8, 10], [11, 10], [13, 11], [1, 11],
    [4, 12], [7, 12], [10, 13], [13, 13], [2, 13], [5, 14], [9, 14], [12, 14],
  ];
  return (
    <span className="qr-placeholder" aria-hidden="true">
      <svg viewBox="0 0 16 16">
        {[[0.5, 0.5], [10.5, 0.5], [0.5, 10.5]].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <rect x={x} y={y} width="5" height="5" fill="none" stroke="currentColor" strokeWidth="1" />
            <rect x={x + 1.5} y={y + 1.5} width="2" height="2" fill="currentColor" />
          </g>
        ))}
        {modules.map(([x, y]) => (
          <rect key={`${x}:${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
        ))}
      </svg>
      <em>上线后开放扫码</em>
    </span>
  );
}

/** 按 UA 识别访问者桌面平台,用于默认高亮对应下载项。 */
function detectPlatform(): DesktopPlatform | null {
  if (typeof navigator === 'undefined') return null;
  const ua = navigator.userAgent;
  if (/Windows/i.test(ua)) return 'windows';
  if (/Macintosh|Mac OS X/i.test(ua)) return 'mac';
  if (/Linux/i.test(ua) && !/Android/i.test(ua)) return 'linux';
  return null;
}

const workbenchCapabilities = [
  {
    id: 'team',
    num: '01',
    icon: IconUserGroup,
    title: '角色化 Agent 团队',
    summary: '内置需求分析、全栈研发、质量检测、运维发布等专业 Agent，也可注册外部 Agent，按角色与技能自动匹配执行者。',
    panelTag: 'AGENT ROSTER · 自动能力路由',
    panelTitle: '5 个专业 Agent 在线协同',
    panelStatus: '可用率 100%',
  },
  {
    id: 'pipeline',
    num: '02',
    icon: IconBranch,
    title: '看得见的分工与交付流水线',
    summary: '把复杂需求自动拆解为并行子任务与交付节点，实时跟踪在途任务、平均停留耗时、失败重试与阶段产出。',
    panelTag: 'DELIVERY PIPELINE · 跨工作空间看板',
    panelTitle: '全局交付流水线实时追踪',
    panelStatus: '并行推进中',
  },
  {
    id: 'skills',
    num: '03',
    icon: IconSetting,
    title: 'Skills、MCP 与企业系统连接',
    summary: '通过统一 Skills 与 MCP 连接器接入代码仓库、知识库、数据库和企业消息渠道，让 Agent 在真实环境里做事。',
    panelTag: 'CONNECTORS · 15 项可用能力',
    panelTitle: '开箱接入业务系统与工具链',
    panelStatus: '数据已连接',
  },
  {
    id: 'trace',
    num: '04',
    icon: IconPulse,
    title: '全过程可观测、关键动作先确认',
    summary: '完整保留工具调用日志、上下文与产物轨迹；涉及高风险发布或变更时自动暂停，等待你的确认后再继续推进。',
    panelTag: 'OBSERVABILITY & HUMAN GATE',
    panelTitle: '执行链路透明 · 人工随时接管',
    panelStatus: '审计留痕',
  },
] as const;

const workflowSteps = [
  { number: '01', title: '说清目标', text: '在总览对话或自动化规则中描述期望结果，不必手写繁琐步骤。' },
  { number: '02', title: '司辰调度', text: '自动识别意图、路由主从 Agent，并装配所需 Skills 与工作空间上下文。' },
  { number: '03', title: '并行协作', text: '分析、研发、评审与验证节点分工推进，异常自动定位或重试。' },
  { number: '04', title: '确认交付', text: '关键决策回到你手中确认，日志、报告与交付产物完整沉淀。' },
];

function CommandWorkbench() {
  const [active, setActive] = useState(0);
  const id = useId();
  const current = workbenchCapabilities[active];

  const handleKeyDown = (index: number, key: string) => {
    const count = workbenchCapabilities.length;
    const next = key === 'ArrowDown' || key === 'ArrowRight'
      ? (index + 1) % count
      : key === 'ArrowUp' || key === 'ArrowLeft'
        ? (index - 1 + count) % count
        : key === 'Home'
          ? 0
          : key === 'End'
            ? count - 1
            : null;
    if (next !== null) {
      setActive(next);
      document.getElementById(`${id}-tab-${next}`)?.focus();
    }
  };

  return (
    <div className="sichen-workbench reveal">
      <div className="sichen-workbench-tabs" role="tablist" aria-label="司辰核心能力">
        {workbenchCapabilities.map((item, index) => {
          const Icon = item.icon;
          const selected = active === index;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-controls={`${id}-panel`}
              aria-selected={selected}
              tabIndex={selected ? 0 : -1}
              className={`sichen-wb-tab${selected ? ' is-active' : ''}`}
              onClick={() => setActive(index)}
              onKeyDown={(e) => handleKeyDown(index, e.key)}
            >
              <span className="sichen-wb-tab-icon"><Icon aria-hidden="true" /></span>
              <span className="sichen-wb-tab-body">
                <span className="sichen-wb-tab-head">
                  <strong>{item.title}</strong>
                  <em>{item.num}</em>
                </span>
                <small>{item.summary}</small>
              </span>
            </button>
          );
        })}
      </div>

      <div
        className="sichen-workbench-stage"
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        tabIndex={0}
      >
        <div className="sichen-wb-stage-top">
          <div>
            <span className="sichen-wb-kicker">{current.panelTag}</span>
            <h3>{current.panelTitle}</h3>
          </div>
          <span className="sichen-wb-status"><i aria-hidden="true" />{current.panelStatus}</span>
        </div>

        {active === 0 && (
          <div className="sichen-sim-roster">
            <div className="sichen-sim-prompt">
              <IconSend aria-hidden="true" />
              <span>“分析本周失败的自动化任务，定位原因并生成修复方案”</span>
              <b>自动路由中</b>
            </div>
            <div className="sichen-sim-agents">
              <div className="sichen-sim-agent is-lead">
                <div className="sichen-sim-agent-head"><strong>司辰主调度</strong><span>主控路由</span></div>
                <p>拆解为日志诊断、补丁生成与回归验证 3 条并行链路</p>
              </div>
              <div className="sichen-sim-agent">
                <div className="sichen-sim-agent-head"><strong>研发交付 Agent</strong><span>执行中</span></div>
                <p>检索报错堆栈 · 已生成修复 Patch #142</p>
              </div>
              <div className="sichen-sim-agent">
                <div className="sichen-sim-agent-head"><strong>质量检测 Agent</strong><span>待验证</span></div>
                <p>准备 18 项回归用例 · 等待补丁合并</p>
              </div>
              <div className="sichen-sim-agent">
                <div className="sichen-sim-agent-head"><strong>运维监控 Agent</strong><span>待确认</span></div>
                <p>生成发布检查单 · 等待人工审批上线</p>
              </div>
            </div>
          </div>
        )}

        {active === 1 && (
          <div className="sichen-sim-pipeline">
            <div className="sichen-sim-stages">
              {[
                { label: '待分析', count: '2', meta: '平均 4m' },
                { label: '分析中', count: '3', meta: '并行执行' },
                { label: '待评审', count: '1', meta: 'AI 自检通过' },
                { label: '待确认', count: '1', meta: '需人工拍板', warn: true },
                { label: '已交付', count: '14', meta: '本周 +100%', ok: true },
              ].map((stage) => (
                <div key={stage.label} className={`sichen-sim-stage${stage.warn ? ' is-warn' : ''}${stage.ok ? ' is-ok' : ''}`}>
                  <span>{stage.label}</span>
                  <strong>{stage.count}</strong>
                  <small>{stage.meta}</small>
                </div>
              ))}
            </div>
            <div className="sichen-sim-tasks">
              <div className="sichen-sim-task-row">
                <span className="dot mint" />
                <div><strong>研发交付 · OAuth 登录回调异常排查</strong><small>需求分析 → 研发 Agent 已提交修复方案</small></div>
                <em>待确认</em>
              </div>
              <div className="sichen-sim-task-row">
                <span className="dot blue" />
                <div><strong>业务自动化 · 每日简报与阻塞项汇总</strong><small>每早 09:00 自动执行 · 已同步 2 个工作空间</small></div>
                <em>运行中</em>
              </div>
            </div>
          </div>
        )}

        {active === 2 && (
          <div className="sichen-sim-connectors">
            <div className="sichen-sim-conn-grid">
              {[
                { name: 'Git 代码仓与 CI', type: 'MCP · 代码读写', detail: 'PR 审查、Diff 诊断、自动化测试触发', state: '已授权' },
                { name: '知序知识库', type: 'MCP · 语义检索', detail: '读取团队文档、历史复盘与规范约束', state: '已连接' },
                { name: '企业消息与审批', type: 'Connector · 飞书 / 企微', detail: '异常实时推送，群内直接确认任务放行', state: '运行中' },
                { name: '观测日志与数据库', type: 'Skills · 只读查询', detail: '追踪慢查询、接口错误率与任务延迟', state: '受控只读' },
              ].map((conn) => (
                <div key={conn.name} className="sichen-sim-conn">
                  <div className="sichen-sim-conn-head">
                    <strong>{conn.name}</strong>
                    <span>{conn.state}</span>
                  </div>
                  <small>{conn.type}</small>
                  <p>{conn.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {active === 3 && (
          <div className="sichen-sim-trace">
            <div className="sichen-sim-log">
              <div><time>15:08:12</time><span>[研发 Agent]</span><p>调用 <code>logs.query</code> 定位本周 3 次超时根因</p></div>
              <div><time>15:08:19</time><span>[质量 Agent]</span><p>本地回归测试 18/18 通过，覆盖率 94%</p></div>
              <div className="is-gate"><time>15:08:24</time><span>[司辰门控]</span><p>检测到生产配置变更，已暂停并请求人工确认</p></div>
            </div>
            <div className="sichen-sim-gate-card">
              <div>
                <strong>等待你的确认：合并修复补丁并重启 Worker</strong>
                <small>影响范围：opc-worker · 附带完整回滚脚本与验证报告</small>
              </div>
              <div className="sichen-sim-gate-actions">
                <span className="gate-btn-ghost">查看 Diff</span>
                <span className="gate-btn-mint">确认执行</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function SichenPage() {
  useHomeEffects();
  const [platform, setPlatform] = useState<DesktopPlatform | null>(null);
  useMount(() => {
    // 挂载后异步识别平台:预渲染 HTML 无高亮,水合一致,识别结果在微任务中落地。
    Promise.resolve().then(() => setPlatform(detectPlatform()));
  });

  return (
    <div className="page-shell sichen-page">
      <PageMeta
        title="司辰 · 多智能体协作平台 | 拾光"
        description="司辰帮助个人与团队组织多个 AI Agent 分工协作，用技能、工作流和工具连接推进复杂任务。"
      />
      <SiteHeader productPage />
      <main id="top">
        <section className="sichen-hero">
          <div className="sichen-hero-grid" aria-hidden="true" />
          <div className="container">
            <div className="sichen-hero-header">
              <div className="sichen-hero-title-col">
                <div className="sichen-product-lockup">
                  <SichenMark />
                  <span>司辰 · 拾光多智能体协作平台</span>
                </div>
                <h1>
                  不只是调用一个 AI，<br />
                  而是<em>组织一支 AI 团队</em>
                </h1>
              </div>

              <div className="sichen-hero-action-col">
                <p>
                  让多个专业 Agent 理解目标、各司其职，用 Skills、MCP 与交付流水线把复杂任务持续推进到可控交付。
                </p>
                <div className="sichen-hero-actions">
                  <a className="btn btn-primary btn-lg" href={SICHEN_WEB_URL} target="_blank" rel="noopener noreferrer">
                    <IconGlobe aria-hidden="true" />进入 Web 版
                  </a>
                  <a className="btn btn-ghost btn-lg" href="#download">
                    <IconDownload aria-hidden="true" />下载客户端
                  </a>
                </div>
                <div className="sichen-availability" aria-label="可用平台">
                  <span><IconGlobe />Web</span>
                  <span><PlatformGlyph name="windows" className="availability-glyph" />Windows</span>
                  <span><PlatformGlyph name="mac" className="availability-glyph" />macOS</span>
                  <span><PlatformGlyph name="linux" className="availability-glyph" />Linux</span>
                  <span className="muted"><IconPhone />移动端规划中</span>
                </div>
              </div>
            </div>

            <div className="sichen-stage-wrap">
              <div className="sichen-stage">
                <div className="sichen-stage-bar" aria-hidden="true">
                  <div className="sichen-stage-dots"><i /><i /><i /></div>
                  <div className="sichen-stage-url">
                    <SichenMark />
                    <span>司辰总览 · Command Center</span>
                  </div>
                  <div className="sichen-stage-live">
                    <i />
                    <span>5/5 Agent 在线 · 运行中</span>
                  </div>
                </div>
                <div className="sichen-stage-screen">
                  <img
                    className="sichen-product-shot"
                    src="/assets/sichen-command-center-v4.webp"
                    width={3600}
                    height={2084}
                    alt="司辰产品总览界面，包含工作空间、执行、资产、Agents、Skills、监测和全局交付看板"
                    fetchPriority="high"
                    decoding="async"
                  />
                </div>
              </div>
              <div className="sichen-stage-dock" aria-label="核心场景">
                <span><IconActivity aria-hidden="true" />全局交付流水线</span>
                <span><IconTerminal aria-hidden="true" />一句话直接派发</span>
                <span><IconPulse aria-hidden="true" />AI 每日简报与异常巡检</span>
                <span><IconShield aria-hidden="true" />关键动作人工确认</span>
              </div>
            </div>
          </div>
        </section>

        <section id="solutions" className="sichen-capabilities section-space">
          <div className="container">
            <div className="section-heading reveal">
              <span className="section-kicker">COMMAND WORKBENCH</span>
              <h2>从“回答问题”到“团队协作交付”</h2>
              <p>司辰把 Agent 团队、技能工具、运行状态与交付看板放进同一个指挥台，让每项任务都可追踪、可接管。</p>
            </div>
            <CommandWorkbench />
          </div>
        </section>

        <section className="sichen-bento-section">
          <div className="container">
            <div className="sichen-bento-grid">
              <article className="sichen-bento-card is-wide reveal">
                <div className="sichen-bento-copy">
                  <span className="section-kicker">DIRECT DISPATCH</span>
                  <h3>一句话交给司辰，自动完成能力路由</h3>
                  <p>无需手动挑选模型或反复切换窗口。在总览直接输入目标，司辰会匹配最合适的主 Agent、工作空间与执行工具链。</p>
                </div>
                <div className="sichen-bento-visual">
                  <div className="sichen-mini-dispatch">
                    <div className="mini-dispatch-input">
                      <span>“整理本周所有代码评审阻塞项，生成原因汇总并通知负责人”</span>
                      <b>交给司辰</b>
                    </div>
                    <div className="mini-dispatch-route">
                      <span><IconBranch aria-hidden="true" />路由至：研发交付空间</span>
                      <span><IconUserGroup aria-hidden="true" />主 Agent：代码评审 + 巡检</span>
                      <span><IconServer aria-hidden="true" />挂载：Git MCP · 飞书通知</span>
                    </div>
                  </div>
                </div>
              </article>

              <article className="sichen-bento-card reveal">
                <div className="sichen-bento-copy">
                  <span className="section-kicker">HUMAN IN THE LOOP</span>
                  <h3>你把握方向，关键节点先确认</h3>
                  <p>推进过程自主并行，高风险操作自动进入待确认队列，附带完整上下文与回滚说明。</p>
                </div>
                <div className="sichen-bento-checks">
                  <span><IconLock />关键动作先确认，不越权执行</span>
                  <span><IconActivity />实时日志、用量与耗时全程可见</span>
                  <span><IconCheckCircleStroked />每次运行与产出自动归档留痕</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="sichen-workflow-section">
          <div className="container">
            <div className="section-heading reveal">
              <span className="section-kicker">EXECUTION LOOP</span>
              <h2>四步完成一次可控的多 Agent 协作</h2>
              <p>从下达目标到最终确认，所有状态与阶段产物都沉淀在同一个时间线上。</p>
            </div>
            <ol className="sichen-workflow-track reveal">
              {workflowSteps.map((item) => (
                <li key={item.number}>
                  <div className="sichen-step-badge">{item.number}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="download" className="sichen-access section-space">
          <div className="container">
            <div className="section-heading reveal">
              <span className="section-kicker">WORK WHERE YOU WORK</span>
              <h2>随时进入你的 Agent 工作空间</h2>
              <p>无需安装即可使用 Web 版；桌面客户端提供更连续的任务体验与本地系统级连接能力。</p>
            </div>
            <div className="sichen-access-layout">
              <article className="access-web reveal">
                <span className="access-icon"><IconGlobe /></span>
                <small>免安装 · 即开即用</small>
                <h3>Web 版</h3>
                <p>在浏览器中管理 Agent、发起任务、查看运行与交付产物，与桌面端保持一致体验。</p>
                <a className="btn btn-primary" href={SICHEN_WEB_URL} target="_blank" rel="noopener noreferrer">
                  进入 Web 版 <IconArrowRight />
                </a>
              </article>

              <div className="access-desktop reveal">
                <div className="access-desktop-head">
                  <div>
                    <small>DESKTOP</small>
                    <h3>桌面客户端</h3>
                  </div>
                  {platform && <span className="access-detected">已识别你的系统</span>}
                </div>
                <ul className="access-build-list">
                  {desktopBuilds.map((build) => {
                    const current = platform === build.id;
                    return (
                      <li className={current ? 'is-current' : ''} key={build.id}>
                        <span className="build-glyph"><PlatformGlyph name={build.id} /></span>
                        <div className="build-meta">
                          <strong>
                            {build.name}
                            {current && <em>当前系统</em>}
                          </strong>
                          <span>{build.requirement} · {build.packaging}</span>
                        </div>
                        {typeof build.sizeMb === 'number' && <span className="build-size">{build.sizeMb} MB</span>}
                        <a
                          className={`btn btn-sm ${current ? 'btn-primary' : 'btn-ghost'}`}
                          href={build.url}
                          download
                          aria-label={`下载 ${build.name} 版`}
                        >
                          <IconDownload />下载
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="access-mobile reveal">
                <div className="access-mobile-head">
                  <div>
                    <small>MOBILE</small>
                    <h3>移动端</h3>
                  </div>
                  <span className="planned-tag">规划中</span>
                </div>
                <div className="access-mobile-grid">
                  <div className="mobile-card">
                    <div className="mobile-card-info">
                      <span className="build-glyph"><PlatformGlyph name="ios" /></span>
                      <div>
                        <strong>iOS</strong>
                        <span>App Store 上架后扫码直达</span>
                      </div>
                    </div>
                    <QrPlaceholder />
                  </div>
                  <div className="mobile-card">
                    <div className="mobile-card-info">
                      <span className="build-glyph"><PlatformGlyph name="android" /></span>
                      <div>
                        <strong>Android</strong>
                        <span>应用市场与安装包扫码下载</span>
                      </div>
                    </div>
                    <QrPlaceholder />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="sichen-final-cta" id="developers">
          <div className="container sichen-final-inner reveal">
            <div><span>让复杂工作有序发生</span><h2>把下一项任务，交给司辰</h2></div>
            <div>
              <a className="btn btn-primary btn-lg" href={SICHEN_WEB_URL} target="_blank" rel="noopener noreferrer">进入 Web 版</a>
              <a className="btn btn-ghost btn-lg" href="#download">下载客户端</a>
            </div>
          </div>
        </section>
      </main>

      <footer id="about" className="site-footer sichen-footer">
        <div className="container footer-bottom">
          <span>© 2026 拾光 Shiguang. 司辰，让智能各司其职。</span>
          <span id="resources">Web · Windows · macOS · Linux</span>
        </div>
      </footer>
    </div>
  );
}
