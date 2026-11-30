/* =========================================================
   component_progress_indicator.js
   进度条（Progress）—— Leader 样式
   ========================================================= */
function renderProgressGuideline(language) {
  const zh = language === 'zh';
  const t = (cn, en) => (zh ? cn : en);

  const section = (id, title, intro, body) => {
    const head = `<h2 class="text-2xl font-bold flex items-center gap-2.5 mb-2"><span class="inline-block w-2 h-2 rounded-full bg-[#EC6443]"></span>${title}</h2>`;
    return `<section id="progress-${id}" class="glass-panel p-6 md:p-10 mb-8">${head}${intro ? `<p class="pg-intro">${intro}</p>` : ''}${body}</section>`;
  };

  const table = (heads, rows) => `<div class="pg-table-wrap"><table class="pg-table"><thead><tr>${heads.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${row.map((x, i) => i ? `<td>${x}</td>` : `<th scope="row">${x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const rules = rows => `<div class="pg-rules">${rows.map(([title, text]) => `<div><h3>${title}</h3><p>${text}</p></div>`).join('')}</div>`;

  const line = (value, label, opts) => {
    const o = opts || {};
    const text = o.text === undefined ? `${value}%` : o.text;
    const thickness = o.thickness === undefined ? 6 : o.thickness;
    const mini = !!o.mini;
    const cls = 'pg-line' + (mini ? ' pg-mini' : '');
    return `<div class="${cls}" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}" style="--pg-value:${value}%;--pg-thickness:${thickness}px"><div class="pg-track"><span class="pg-fill"></span></div>${text ? `<span class="pg-value" aria-hidden="true">${text}</span>` : ''}</div>`;
  };

  const ring = (value, label, opts) => {
    const o = opts || {};
    const state = o.state || '';
    const mini = !!o.mini;
    const half = !!o.half;
    const indeterminate = !!o.indeterminate;
    const text = o.text === undefined ? `${value}%` : o.text;

    if (indeterminate) {
      return `<div class="pg-spinner" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuetext="${t('正在处理中，进度未知', 'Processing; progress unknown')}"><svg viewBox="0 0 96 96" aria-hidden="true"><circle class="pg-spinner-track" cx="48" cy="48" r="45"/><circle class="pg-spinner-arc" cx="48" cy="48" r="45" pathLength="100"/></svg></div>`;
    }

    const cls = 'pg-ring' + (state ? ` pg-${state}` : '') + (mini ? ' pg-mini-ring' : '') + (half ? ' pg-ring-half' : '');
    const attrs = `role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}" style="--pg-offset:${100 - value}"`;

    if (half) {
      return `<div class="${cls}" ${attrs}><svg viewBox="0 0 52 96" aria-hidden="true"><path class="pg-ring-track" d="M3 93 A45 45 0 0 0 3 3" pathLength="100"/><path class="pg-ring-fill" d="M3 93 A45 45 0 0 0 3 3" pathLength="100"/></svg></div>`;
    }
    return `<div class="${cls}" ${attrs}><svg viewBox="0 0 96 96" aria-hidden="true"><circle class="pg-ring-track" cx="48" cy="48" r="${mini ? 44 : 45}"/><circle class="pg-ring-fill" cx="48" cy="48" r="${mini ? 44 : 45}" pathLength="100"/></svg>${(!mini && text) ? `<span class="pg-ring-value" aria-hidden="true">${text}</span>` : ''}</div>`;
  };

  const states = [
    [t('进行中', 'In progress'), ring(40, t('进行中', 'In progress'), { half: true, text: '' })],
    [t('已完成', 'Complete'), ring(100, t('已完成', 'Complete'), { half: true, text: '' })],
    [t('加载中', 'Loading'), ring(0, t('加载中', 'Loading'), { indeterminate: true, text: '' })],
    [t('已暂停', 'Paused'), ring(40, t('已暂停', 'Paused'), { state: 'paused', text: '' })],
    [t('异常提醒', 'Warning'), ring(70, t('异常提醒', 'Warning'), { state: 'warning', text: '' })],
    [t('任务失败', 'Failed'), ring(40, t('任务失败', 'Failed'), { state: 'error', text: '' })]
  ];
  const statesHtml = states.map(([title, example]) => `<article class="pg-example pg-anatomy-visual"><h3>${title}</h3>${example}</article>`).join('');

  const anatomyParts = [t('总进度轨道', 'Track'), t('当前进度', 'Fill')]
    .map((title, i) => `<div class="pg-part"><span class="pg-part-number" aria-hidden="true">${i + 1}</span><h3>${title}</h3></div>`).join('');

  const typeCard = inner => `<div class="pg-example pg-anatomy-visual">${inner}</div>`;
  const typesHtml =
    `<article class="pg-type"><h3>${t('环形进度条', 'Circle')}</h3>${typeCard(ring(65, t('环形进度', 'Circle progress'), { text: '' }))}</article>` +
    `<article class="pg-type"><h3>${t('半环形进度条', 'Half circle')}</h3>${typeCard(ring(65, t('半环形进度', 'Half circle progress'), { half: true, text: '' }))}</article>` +
    `<article class="pg-type"><h3>${t('线性进度条', 'Line')}</h3>${typeCard(line(65, t('线性进度', 'Line progress'), { text: '' }))}</article>` +
    `<article class="pg-type"><h3>${t('微型进度条', 'Mini')}</h3>${typeCard('<div class="pg-mini-row">' + ring(40, t('微型环形进度', 'Mini circle progress'), { mini: true, text: '' }) + '</div><div class="pg-mini-row">' + line(70, t('微型线形进度', 'Mini line progress'), { mini: true, thickness: 2, text: '' }) + '</div>')}</article>`;

  const specsTable = table([t('类型', 'Type'), t('线粗', 'Stroke'), t('宽度', 'Width'), t('使用场景', 'Use')], [
    [t('环形', 'Circle'), '10 dp', t('根据屏幕密度和分辨率进行调整', 'Adjust to screen density and resolution'), t('在中屏与大屏载体上居中排布的进度表示优先选择该形式', 'Preferred for centered progress on medium and large screens')],
    [t('半环形', 'Half circle'), '10 dp', t('根据屏幕密度和分辨率进行调整', 'Adjust to screen density and resolution'), t('在中屏与大屏载体上边缘排布的进度表示优先选择该形式', 'Preferred for edge-aligned progress on medium and large screens')],
    [t('线形', 'Line'), '20 dp', t('根据屏幕密度和分辨率进行调整', 'Adjust to screen density and resolution'), t('在特殊比例屏幕上使用且环形无法适配时选择该形式', 'Use for screens with unusual aspect ratios where a circle cannot fit')]
  ]);

  const behaviorRows = rules([
    [t('真实反馈', 'Measured feedback'), t('确定进度按实际完成量更新，不用定时器伪造百分比。任务重新开始或总量变化时，明确说明进度重置的原因。', 'Update determinate progress from measured work, never from a fabricated timer. Explain resets caused by a restarted task or changed total.')],
    [t('动效节奏', 'Motion'), t('进度平滑过渡，加载循环舒缓连贯；暂停、失败或完成时停止动效。', 'Keep progress smooth and loading loops calm and continuous. Stop motion when paused, failed, or complete.')],
    [t('等待与异常', 'Waiting & errors'), t('长时间未更新时补充当前阶段及原因；超时后说明处理方式，避免无限加载。不要把耗时较长直接当作失败。', 'Explain the current stage and reason when updates stall. Provide a recovery path after a timeout, avoiding indefinite loading. A long wait alone does not mean failure.')],
    [t('操作能力', 'Task actions'), t('仅当任务支持时提供暂停、继续、取消或重试；失败重试沿用业务实际支持的续传或重启方式。设备安装等不可中断阶段不提供取消入口，并明确提示。', 'Offer Pause, Resume, Cancel, or Retry only when supported. Retry must follow actual resume or restart behavior. Explain stages that cannot be interrupted, such as device installation.')],
    [t('扩展形式', 'Extended patterns'), t('等量子任务可按需使用分段进度；具有名称、顺序和操作的流程使用步骤条。缓冲区仅用于确有缓冲数据的场景，并与已完成量区分，不作为默认装饰。', 'Segmented progress may represent equal units. Use Steps for named stages with ordering and actions. Show a buffer only when actual buffered data exists, clearly distinct from completed work.')]
  ]);

  const doList = [t('将进度放在对应任务附近，提供明确的任务名称。', 'Keep progress close to its named task.'), t('比较多个任务时统一总量口径、尺寸与对齐方式。', 'Use consistent totals, sizes, and alignment when comparing tasks.'), t('失败保留上下文，给出原因和可用的下一步。', 'Keep context after failure and provide a reason and next step.')];
  const dontList = [t('在无法量化时显示虚构百分比，或一直停留在 99%。', 'Fabricating percentages or remaining at 99% indefinitely.'), t('用闪烁、复杂渐变或多个循环动画争抢注意。', 'Competing for attention with flashing, complex gradients, or multiple loops.'), t('把进度条当作可拖动控件，或只靠颜色表示失败。', 'Making progress draggable or using color alone for failures.')];
  const pairHtml = `<div class="pg-pair mb-8"><article><h2 class="text-xl font-bold">${t('推荐', 'Do')}</h2><ul>${doList.map(x => `<li>${x}</li>`).join('')}</ul></article><article><h2 class="text-xl font-bold">${t('避免', "Don't")}</h2><ul>${dontList.map(x => `<li>${x}</li>`).join('')}</ul></article></div>`;

  const css = `
  .progress-doc{color:#1D1D1F}
  .pg-intro{font-size:14px;color:#86868B;line-height:1.9;margin:0 0 28px}
  .pg-rules{display:flex;flex-direction:column;gap:18px}
  .pg-rules h3{margin:0 0 4px;font-size:14px;font-weight:600;color:#1D1D1F}
  .pg-rules p{margin:0;font-size:14px;color:#86868B;line-height:1.85}
  .pg-table-wrap{overflow-x:auto;border:1px solid #EFEFF2;border-radius:28px;background:rgba(255,255,255,.5)}
  .pg-table{border-collapse:collapse;width:100%;min-width:680px;font-size:14px;line-height:1.8;text-align:left}
  .pg-table th,.pg-table td{padding:16px 20px;border-bottom:1px solid #EFEFF2;vertical-align:top}
  .pg-table thead{background:#FBF6F5;color:#596774}
  .pg-table thead th{font-weight:600}
  .pg-table tbody th{font-weight:600;color:#1D1D1F}
  .pg-table tr:last-child>*{border-bottom:0}

  .pg-line{display:flex;align-items:center;gap:12px;width:100%}
  .pg-track{position:relative;flex:1;height:var(--pg-thickness,6px);border-radius:9999px;background:#EFEFF2;overflow:hidden}
  .pg-fill{position:absolute;top:0;bottom:0;left:0;width:100%;border-radius:9999px;background:#EC6443;transform:translateX(calc(var(--pg-value,0%) - 100%));transition:none}
  .pg-value{flex:0 0 auto;min-width:44px;font-size:14px;font-weight:600;color:#1D1D1F;text-align:right;font-variant-numeric:tabular-nums}
  .pg-line.pg-mini{gap:8px;width:84px;flex:0 0 84px}
  .pg-line.pg-mini .pg-value{display:none}

  .pg-success .pg-fill{background:#47B2A7}
  .pg-paused .pg-fill{background:#999999}
  .pg-warning .pg-fill{background:#F8B96F}
  .pg-error .pg-fill{background:#ED0E0E}

  .pg-ring{position:relative;display:grid;place-items:center;width:96px;height:96px;flex:0 0 auto}
  .pg-ring svg{width:96px;height:96px;transform:rotate(90deg) scaleX(-1)}
  .pg-ring circle{fill:none;stroke-width:6;stroke-linecap:round}
  .pg-ring-track{stroke:#EFEFF2}
  .pg-ring-fill{stroke:#EC6443;stroke-dasharray:100;stroke-dashoffset:var(--pg-offset,0);transition:stroke-dashoffset .12s linear}
  .pg-ring-value{position:absolute;font-size:20px;font-weight:600;color:#1D1D1F;font-variant-numeric:tabular-nums}
  .pg-success .pg-ring-fill{stroke:#47B2A7}
  .pg-paused .pg-ring-fill{stroke:#999999}
  .pg-warning .pg-ring-fill{stroke:#F8B96F}
  .pg-error .pg-ring-fill{stroke:#ED0E0E}
  .pg-ring.pg-mini-ring{width:36px;height:36px}
  .pg-mini-ring svg{width:36px;height:36px}
  .pg-mini-ring circle{stroke-width:6}

  .pg-anatomy{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:24px;align-items:center}
  .pg-parts{display:flex;flex-direction:row;flex-wrap:wrap;gap:24px;align-items:flex-start}
  .pg-part{display:flex;align-items:center;gap:10px}
  .pg-part-number{display:grid;place-items:center;flex:0 0 22px;width:22px;height:22px;border-radius:50%;background:#FFE5E0;color:#C4512F;font-size:11px;font-weight:700}
  .pg-part h3{margin:0;font-size:14px;font-weight:600;color:#1D1D1F}

  .pg-example{display:flex;flex-direction:column;gap:12px;padding:20px;border:1px solid #EFEFF2;border-radius:28px;background:rgba(255,255,255,.6)}
  .pg-example h3{margin:0;font-size:14px;font-weight:600;color:#1D1D1F}
  .pg-anatomy-visual{background:rgba(236,100,67,.1);border-color:rgba(236,100,67,.2);align-items:center;justify-content:center;min-height:140px}
  .pg-anatomy-visual .pg-track{background:rgba(0,0,0,.12)}
  .pg-anatomy-visual .pg-fill{background:#fff}
  .pg-anatomy-visual .pg-ring-track{stroke:rgba(0,0,0,.12)}
  .pg-anatomy-visual .pg-ring-fill{stroke:#fff}

  .pg-ring-half{width:52px;height:96px;overflow:visible}
  .pg-ring-half svg{width:52px;height:96px;transform:none}
  .pg-ring-half .pg-ring-track,.pg-ring-half .pg-ring-fill{fill:none;stroke-width:6;stroke-linecap:round}
  .pg-ring-half .pg-ring-track{stroke:rgba(0,0,0,.12)}
  .pg-ring-half .pg-ring-fill{stroke:#fff;stroke-dasharray:100;stroke-dashoffset:var(--pg-offset,0);transition:stroke-dashoffset .12s linear}

  .pg-ring.pg-paused .pg-ring-fill{stroke:#999999}
  .pg-ring.pg-warning .pg-ring-fill{stroke:#F8B96F}
  .pg-ring.pg-error .pg-ring-fill{stroke:#ED0E0E}

  /* 加载中：圆环跑马，stroke-dashoffset 驱动 */
  .pg-spinner{width:96px;height:96px;flex:0 0 auto}
  .pg-spinner svg{display:block;width:96px;height:96px;transform:rotate(-90deg)}
  .pg-spinner-track{fill:none;stroke:rgba(0,0,0,.12);stroke-width:6}
  .pg-spinner-arc{fill:none;stroke:#fff;stroke-width:6;stroke-linecap:round;stroke-dasharray:25 75;stroke-dashoffset:0;animation:pg-run 4s linear infinite}
  @keyframes pg-run{from{stroke-dashoffset:0}to{stroke-dashoffset:100}}

  .pg-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
  .pg-grid-three{grid-template-columns:repeat(3,minmax(0,1fr))}
  .pg-grid-four{grid-template-columns:repeat(4,minmax(0,1fr))}
  .pg-type h3{margin:0 0 12px;font-size:14px;font-weight:600;color:#1D1D1F}
  .pg-type p{margin:12px 0 0;font-size:12px;line-height:1.7;color:#86868B}
  .pg-mini-row{display:flex;align-items:center;justify-content:center;gap:12px;width:100%}
  .pg-mini-group{display:inline-flex;align-items:center;gap:8px;font-size:12px;color:#86868B}

  .pg-demo{display:flex;flex-direction:column}
  .pg-demo-visual{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:32px;align-items:center;padding:24px;border:1px solid rgba(236,100,67,.2);border-radius:28px;background:rgba(236,100,67,.1)}
  .pg-demo-visual .pg-track{background:rgba(0,0,0,.12)}
  .pg-demo-visual .pg-fill{background:#fff;transition:none}
  .pg-demo-visual .pg-ring-track{stroke:rgba(0,0,0,.12)}
  .pg-demo-visual .pg-ring-fill{stroke:#fff;transition:none}
  .pg-demo-visual .pg-paused .pg-fill{background:#999999}
  .pg-demo-visual .pg-error .pg-fill{background:#ED0E0E}
  .pg-demo-visual .pg-value{display:none}

  .pg-meta{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;font-size:13px;font-weight:600;color:#1D1D1F}
  .pg-caption{margin:12px 0 0;font-size:12px;line-height:1.6;color:#86868B}
  .pg-demo-controls{display:flex;flex-wrap:wrap;gap:12px;margin-top:20px}
  .pg-btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:0 18px;border:1px solid #D0D0D5;border-radius:9999px;background:#F5F5F7;color:#1D1D1F;font-size:14px;font-weight:600;cursor:pointer;transition:background .2s ease,border-color .2s ease}
  .pg-btn:hover{background:#ECECEF;border-color:#C0C0C6}
  .pg-btn:focus-visible{outline:2px solid #EC6443;outline-offset:2px}
  .pg-btn:disabled{opacity:.55;cursor:not-allowed}

  .pg-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
  .pg-pair article{padding:32px;border-radius:28px;background:rgba(255,255,255,.6)}
  .pg-pair article:first-child{border:2px solid #3BD08D}
  .pg-pair article:last-child{border:2px solid #F52828}
  .pg-pair h2{margin:0 0 20px;font-size:20px;font-weight:700;color:#1D1D1F}
  .pg-pair ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:12px}
  .pg-pair li{position:relative;padding-left:22px;font-size:14px;line-height:1.6;color:#5A5A5F}
  .pg-pair li::before{position:absolute;left:0;font-weight:700;color:#059669;content:'✓'}
  .pg-pair article:last-child li::before{color:#EF4444;content:'×'}

  @media(prefers-reduced-motion:reduce){
    .pg-spinner-arc{animation:none}
    .pg-ring-fill,.pg-ring-half .pg-ring-fill{transition:none}
  }
  @media(max-width:900px){
    .pg-anatomy,.pg-grid,.pg-grid-three,.pg-grid-four,.pg-pair,.pg-demo-visual{grid-template-columns:1fr}
  }
  `;

  return '<style>' + css + '</style><div class="progress-doc" lang="' + (zh ? 'zh-CN' : 'en') + '">' +
    '<header class="mb-8"><h1 class="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900">' + t('进度条', 'Progress') + '</h1><p class="text-lg text-gray-900 leading-relaxed">' + t('给予用户当前系统执行中任务运行状态的反馈，多用于运行一段时间的场景，有效减轻用户在等待中产生的焦虑感。', 'Provide feedback on the status of a task currently running in the system. Typically used for tasks that take some time, progress indicators help reduce anxiety while users wait.') + '</p></header>' +
    '<hr class="border-t border-black/5 mb-8">' +
    section('usage', t('何时使用', 'When to use'), t('用于需要持续反馈的任务。先判断任务是否可量化，再选择反馈形式。', 'Use for tasks that need ongoing feedback. Choose a feedback pattern based on whether progress can be measured.'), '') +
    section('anatomy', t('组件构成', 'Anatomy'), t('以总进度轨道、当前进度构成基本表达，进度描述、任务名称和操作按需补充。', 'The track and fill form the core. Add a progress description, task name, and actions when needed.'), '<div class="pg-anatomy"><div class="pg-example pg-anatomy-visual">' + line(40, t('固件下载进度', 'Firmware download progress'), { text: '' }) + '</div><div class="pg-parts">' + anatomyParts + '</div></div>') +
    section('types', t('组件类型', 'Types'), t('默认选择圆形或半圆形；根据不同比例和密度屏幕圆形无法适配时，选择微型或者线形进度条样式。相同页面保持类型一致。', 'Use a circle or half circle by default. When a circle cannot fit screens of different ratios and densities, use a mini or line progress indicator. Keep the type consistent on the same page.'), '<div class="pg-grid pg-grid-four">' + typesHtml + '</div>') +
    section('states', t('组件状态', 'States'), t('通过颜色与文案区分任务状态。', 'Distinguish task states with color and text.'), '<div class="pg-grid">' + statesHtml + '</div>') +
    section('sizes', t('组件规格', 'Component specifications'), t('以下为本规范建议规格，硬件需按实际观看距离校准。', 'These are recommended specifications. Calibrate hardware for the actual viewing distance.'), specsTable) +
    section('demo', t('交互示例', 'Interactive example'), t('可预览进行、暂停、失败、重试和完成状态。示例不执行真实上传。', 'Preview running, paused, failed, retry, and complete states. No real upload is performed.'), '<div class="pg-demo" data-progress-demo><div class="pg-demo-visual"><div><div class="pg-meta"><span>' + t('上传文件', 'Upload file') + '</span></div><div data-progress-line>' + line(40, t('文件上传进度', 'File upload progress')) + '</div><p class="pg-caption" role="status" aria-live="polite" data-progress-detail>' + t('准备就绪，可以开始模拟上传。', 'Ready to simulate an upload.') + '</p></div><div data-progress-ring>' + ring(40, t('文件上传进度（环形）', 'File upload progress (circle)')) + '</div></div><div class="pg-demo-controls"><button type="button" class="pg-btn" data-progress-action="start">' + t('开始', 'Start') + '</button><button type="button" class="pg-btn" data-progress-action="fail">' + t('失败', 'Fail') + '</button><button type="button" class="pg-btn" data-progress-action="reset">' + t('重置', 'Reset') + '</button></div></div>') +
    section('behavior', t('交互与文案', 'Behavior & content'), t('让反馈随任务真实变化。进度提供信息，旁侧操作负责控制任务。', 'Keep feedback tied to the task. Progress communicates status; adjacent actions control the task.'), behaviorRows) +
    pairHtml +
    '</div>';
}

/* ---------------- 交互示例 ---------------- */
function initProgressExamples(root, language) {
  const demo = root.querySelector('[data-progress-demo]');
  if (!demo) return;
  const t = (cn, en) => (language === 'zh' ? cn : en);
  const lineEl = demo.querySelector('[data-progress-line] .pg-line');
  const ringEl = demo.querySelector('[data-progress-ring] .pg-ring');
  const detail = demo.querySelector('[data-progress-detail]');
  const start = demo.querySelector('[data-progress-action="start"]');
  const fail = demo.querySelector('[data-progress-action="fail"]');
  let value = 40;
  let state = 'ready';
  let rafId = null;

  const stop = () => { if (rafId) cancelAnimationFrame(rafId); rafId = null; };

  const update = () => {
    const visualState = { paused: 'paused', error: 'error' }[state];
    [lineEl, ringEl].forEach(el => {
      el.classList.remove('pg-paused', 'pg-error', 'pg-success');
      if (visualState) el.classList.add('pg-' + visualState);
      el.setAttribute('aria-valuenow', Number(value.toFixed(2)));
    });
    lineEl.style.setProperty('--pg-value', value + '%');
    ringEl.style.setProperty('--pg-offset', 100 - value);
    lineEl.querySelector('.pg-value').textContent = '';
    ringEl.querySelector('.pg-ring-value').textContent = '';
    const label = { ready: t('准备就绪', 'Ready'), running: t('正在上传', 'Uploading'), paused: t('已暂停', 'Paused'), error: t('上传失败', 'Upload failed'), success: t('上传完成', 'Upload complete') }[state];
    [lineEl, ringEl].forEach(el => el.setAttribute('aria-valuetext', `${label} · ${Math.floor(value)}%`));
    const detailText = { ready: t('准备就绪，可以开始模拟上传。', 'Ready to simulate an upload.'), running: t('正在上传，请保持网络连接。', 'Uploading. Keep the network connected.'), paused: t('上传已暂停，可以从当前进度继续。', 'Upload paused. Resume from the current progress.'), error: t('网络连接中断，请检查网络后重试。', 'Connection interrupted. Check the network and retry.'), success: t('文件已上传完成。', 'File upload complete.') }[state];
    if (detail.textContent !== detailText) detail.textContent = detailText;
    start.textContent = state === 'running' ? t('暂停', 'Pause') : state === 'error' ? t('重试', 'Retry') : state === 'paused' ? t('继续', 'Resume') : t('开始', 'Start');
    start.disabled = state === 'success';
    fail.disabled = state === 'error' || state === 'success';
  };

  start.addEventListener('click', () => {
    stop();
    if (state === 'running') { state = 'paused'; update(); return; }
    state = 'running';
    update();
    let prev = null;
    const advance = ts => {
      const dt = prev === null ? 0 : Math.min(ts - prev, 64);
      prev = ts;
      value = Math.min(100, value + dt / 100);
      if (value >= 100) { stop(); state = 'success'; }
      update();
      if (state === 'running') rafId = requestAnimationFrame(advance);
    };
    rafId = requestAnimationFrame(advance);
  });

  fail.addEventListener('click', () => { stop(); state = 'error'; update(); });
  demo.querySelector('[data-progress-action="reset"]').addEventListener('click', () => { stop(); value = 40; state = 'ready'; update(); });
  window.addEventListener('pagehide', stop, { once: true });
  update();
}

/* 外挂注册：键 = 页面文件名 */
window.__leaderSingleExtensions = window.__leaderSingleExtensions || {};
window.__leaderSingleExtensions['component_progress_indicator.html'] = function (root, language) {
  root.innerHTML = renderProgressGuideline(language);
  initProgressExamples(root, language);
};

window.renderProgressGuideline = renderProgressGuideline;
window.initProgressExamples = initProgressExamples;
