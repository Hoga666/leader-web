/* =========================================================
   component_badge.js
   徽标（Badge）—— Leader 样式
   ========================================================= */
function renderBadgeGuideline(language) {
  const zh = language === 'zh';
  const t = (cn, en) => zh ? cn : en;

  const sectionHead = (title, description) => `<h2 class="text-2xl font-bold mb-2 flex items-center gap-2.5"><span class="inline-block w-2 h-2 rounded-full bg-[#EC6443]"></span>${title}</h2>${description ? `<p class="text-sm text-gray-500 leading-7 mb-6">${description}</p>` : ''}`;
  const rule = (title, desc) => `<div><h3 class="text-sm font-semibold text-gray-900 mb-1">${title}</h3><p class="text-sm text-gray-500 leading-6">${desc}</p></div>`;
  const table = (heads, rows) => `<div class="overflow-x-auto rounded-[28px] border border-gray-200 bg-white/65"><table class="w-full min-w-[680px] border-collapse text-[13px] leading-7"><thead><tr>${heads.map(h => `<th class="px-[18px] py-[14px] font-semibold text-left bg-[#FBF6F5] border-b border-[#E1E7EE] text-[#596774]">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr class="border-b border-gray-200 last:border-0">${row.map((c, i) => i === 0 ? `<th scope="row" class="px-[18px] py-[14px] font-normal text-left">${c}</th>` : `<td class="px-[18px] py-[14px] align-top">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  /* ---------- 基础件 ---------- */
  // 宿主图例：大圆角方形空块（无人形图标），与 avatar 页方形头像同一半径
  const host = (extra = '', size = 48, id = '') => `<span ${id ? `id="${id}"` : ''} class="relative inline-flex shrink-0 rounded-[20px] bg-[#CCCCCC] ring-1 ring-[#E0E0E0]" style="width:${size}px;height:${size}px;box-sizing:border-box">${extra}</span>`;

  // 数字徽标：红色实心 + 浅红描边
  const count = (n, absolute = true) => `<b class="${absolute ? 'absolute -top-1.5 -right-1.5' : ''} inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#ED0E0E] text-white text-[11px] font-semibold leading-none ring-1 ring-[#FFB3B3]">${n}</b>`;
  const dot = (cls = 'w-2 h-2 bg-[#ED0E0E]') => `<i class="inline-block shrink-0 rounded-full ${cls}" aria-hidden="true"></i>`;

  /* 状态徽标：仅圆点 + 黑色文字，无药丸底色 */
  const statusDots = {
    info: 'w-2 h-2 bg-[#EC6443]',
    success: 'w-2 h-2 bg-[#47B2A7]',
    warning: 'w-2 h-2 bg-[#F8B96F]',
    error: 'w-2 h-2 bg-[#ED0E0E]',
    neutral: 'w-2 h-2 bg-[#999999]'
  };
  const status = (kind, cn, en) => `<span class="inline-flex items-center gap-1.5 text-xs font-semibold leading-none whitespace-nowrap text-gray-900">${dot(statusDots[kind || 'neutral'])}${t(cn, en)}</span>`;

  const stage = (inner, extraCls = '') => `<div class="rounded-[28px] border border-[#FFE5E0] bg-white/70 p-6 flex items-center justify-center min-h-[140px] ${extraCls}">${inner}</div>`;

  /* ---------- 三类徽标 ---------- */
  const types = [
    [
      t('数字徽标', 'Count badge'),
      host(count(3)),
      t('显示未读或待办数量，宽度随位数自适应。', 'Show unread or pending counts; width adapts to the number of digits.')
    ],
    [
      t('点状徽标', 'Dot badge'),
      host('<i class="absolute -top-[1px] -right-[1px] w-2.5 h-2.5 rounded-full bg-[#ED0E0E] ring-1 ring-[#FFB3B3]" aria-hidden="true"></i>'),
      t('提示有新内容，不显示具体数量。', 'Indicate new content without an exact count.')
    ],
    [
      t('状态徽标', 'Status badge'),
      status('info', '运行中', 'Running'),
      t('以圆点搭配文字，说明设备当前状态。', 'Pair a dot with text to describe the current device state.')
    ]
  ].map(([title, visual, desc]) => `<article class="rounded-[28px] border border-[#FFE5E0] bg-white/70 p-5">
      <div class="flex items-center justify-center h-24 mb-4" role="img" aria-label="${title}">${visual}</div>
      <h3 class="text-sm font-semibold mb-1">${title}</h3>
      <p class="text-xs text-gray-500 leading-5">${desc}</p>
    </article>`).join('');

  /* ---------- 尺寸条 ---------- */
  const strip = `<div class="flex flex-wrap gap-4 mb-6">
    <div class="flex items-center gap-3 rounded-[20px] border border-[#FFE5E0] bg-white/70 px-4 py-3 text-xs font-medium text-gray-500">${dot('w-3 h-3 bg-[#ED0E0E]')}<span>12 dp</span></div>
    <div class="flex items-center gap-3 rounded-[20px] border border-[#FFE5E0] bg-white/70 px-4 py-3 text-xs font-medium text-gray-500">${count(8, false)}<span>20 dp</span></div>
    <div class="flex items-center gap-3 rounded-[20px] border border-[#FFE5E0] bg-white/70 px-4 py-3 text-xs font-medium text-gray-500">${count('99+', false)}<span>${t('宽度自适应', 'Auto width')}</span></div>
  </div>`;

  /* ---------- Do / Don't ---------- */
  const checkList = (items, good) => items.map(x => `<li class="flex gap-3 text-sm text-gray-600 leading-6"><span class="${good ? 'text-emerald-500' : 'text-red-400'} font-bold" aria-hidden="true">${good ? '✓' : '×'}</span><span>${x}</span></li>`).join('');

  return `<section class="mb-12">
    <h1 class="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900">${t('徽标', 'Badge')}</h1>
    <p class="text-lg text-gray-900 leading-relaxed">${t('徽标用少量视觉信息提示未读、待办与设备状态。依附于明确的对象，让用户快速发现变化，同时保持家电界面的安静与清晰。', 'Badges highlight unread items, pending tasks, and device states with minimal visual weight. Attach each badge to a clear subject to keep appliance interfaces calm and readable.')}</p>
  </section>
  <hr class="border-t border-black/5 mb-8">

  <section class="glass-panel p-6 md:p-10 mb-8">
    ${sectionHead(t('何时使用', 'When to use'), t('有新信息需要发现时使用徽标；需要理解原因或采取行动时，补充完整的状态说明。', 'Use a badge to draw attention to new information. Add a full explanation when people need to understand a cause or take action.'))}
  </section>

  <section class="glass-panel p-6 md:p-10 mb-8">
    ${sectionHead(t('类型与结构', 'Types and structure'), t('徽标分为数字、点状与状态三类。数字与点状依附于头像或入口，提示待查看的信息；状态由圆点与文字组成，说明设备当前情况。', 'Use count, dot, or status badges. Counts and dots attach to an avatar or entry to highlight information to review; status badges combine a dot with text to describe the device.'))}
    <div class="grid md:grid-cols-3 gap-5">${types}</div>
  </section>

  <section class="glass-panel p-6 md:p-10 mb-8">
    ${sectionHead(t('样式与尺寸', 'Appearance and dimensions'), t('使用纯色、圆角与稳定留白，不加渐变、投影或持续动效。需要强化徽标轮廓时，可添加 2 dp 的底色描边。', 'Use solid fills, rounded shapes, and stable spacing without gradients, shadows, or continuous animation. To emphasize the badge outline, add a 2dp border matching the underlying surface.'))}
    ${strip}
    ${table(
      [t('设计项', 'Property'), t('标准尺寸', 'Standard'), t('大屏尺寸', 'Large'), t('使用规则', 'Rule')],
      [
        [t('点状直径', 'Dot diameter'), '12 dp', '16 dp', t('保持正圆，不随内容拉伸', 'Keep circular; do not stretch')],
        [t('数字高度', 'Count height'), '20 dp', '24 dp', t('单个数字为圆形，多位数字为胶囊形', 'Use a circle for one digit and a pill for multiple digits')]
      ]
    )}
  </section>

  <section class="glass-panel p-6 md:p-10 mb-8">
    ${sectionHead(t('颜色与信息层级', 'Color and hierarchy'), t('沿用色彩规范：品牌橙用于未读、更新与常规过程；成功、警告、危险色分别用于对应设备状态，中性色用于离线。', 'Follow the color standard: brand orange for unread items, updates, and routine activity; success, warning, and danger colors for their respective device states; neutral gray for offline devices.'))}
    ${table(
      [t('语义', 'Meaning'), t('示例', 'Example'), t('使用规则', 'Rule')],
      [
        [t('常规过程 · #EC6443', 'Routine · #EC6443'), status('info', '运行中', 'Running'), t('静态显示，剩余时间与进度单独呈现', 'Keep static; present remaining time and progress separately')],
        [t('完成 · #47B2A7', 'Complete · #47B2A7'), status('success', '已完成', 'Complete'), t('不将“在线”一律高亮为绿色', 'Do not highlight every online device in green')],
        [t('需关注 · #F8B96F', 'Attention · #F8B96F'), status('warning', '滤芯待更换', 'Replace filter'), t('说明维护事项，详情中提供处理步骤', 'Name the maintenance task and provide steps in details')],
        [t('异常 · #ED0E0E', 'Error · #ED0E0E'), status('error', '进水异常', 'Water inlet fault'), t('与原因、恢复建议同时出现', 'Pair with cause and recovery guidance')],
        [t('中性 · #999999', 'Neutral · #999999'), status('neutral', '设备离线', 'Device offline'), t('离线不等于故障；保留上次更新时间', 'Offline does not imply a fault; show the last update time')]
      ]
    )}
  </section>

  <section class="glass-panel p-6 md:p-10 mb-8">
    ${sectionHead(t('位置与布局', 'Position and layout'), t('数字与点状徽标置于目标右上角，状态徽标紧邻设备名称；每个对象只展示一个主要徽标。', 'Place counts and dots at the host’s top-right corner and status badges near the device name. Show one primary badge per subject.'))}
    <div class="grid md:grid-cols-2 gap-5">
      ${stage(host(count('99+')))}
      <div class="space-y-5">
        ${rule(t('右上角叠放', 'Top-right placement'), t('徽标中心从目标右上角向内偏移 2 dp；预留外侧空间，避免裁切。', 'Inset the badge center 2dp from the host’s top-right corner. Reserve outside space to prevent clipping.'))}
        ${rule(t('状态优先级', 'State priority'), t('按故障、维护、运行、常规信息排序，仅显示最高优先级状态；位置保持固定。', 'Show the highest-priority state: fault, maintenance, running, then routine information. Keep its position fixed.'))}
      </div>
    </div>
  </section>

  <section class="glass-panel p-6 md:p-10 mb-8">
    ${sectionHead(t('计数与更新规则', 'Counts and updates'), t('计数必须对应可查看、可处理的信息。让提醒的出现与消失可预测。', 'Each count must map to information people can view or act on. Make appearance and dismissal predictable.'))}
    <div class="grid md:grid-cols-2 gap-5">
      ${stage(`<div class="flex items-center gap-3">
          <button type="button" data-badge-change="-1" aria-label="${t('减少一条未读', 'Decrease unread count')}" class="h-9 w-9 rounded-full border border-gray-200 bg-white text-gray-700 text-base font-semibold leading-none flex items-center justify-center transition-colors hover:bg-[#FFE5E0] hover:text-[#C4512F] hover:border-[#FFD1C7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED0E0E] focus-visible:ring-offset-2">−</button>
          ${host(count(3), 48, 'badge-demo-host')}
          <button type="button" data-badge-change="1" aria-label="${t('增加一条未读', 'Increase unread count')}" class="h-9 w-9 rounded-full border border-gray-200 bg-white text-gray-700 text-base font-semibold leading-none flex items-center justify-center transition-colors hover:bg-[#FFE5E0] hover:text-[#C4512F] hover:border-[#FFD1C7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED0E0E] focus-visible:ring-offset-2">+</button>
        </div><span class="sr-only" id="badge-demo-live" role="status" aria-live="polite"></span>`)}
      <div class="space-y-5">
        ${rule(t('计数显示范围', 'Count display range'), t('0、负数或无有效计数时隐藏；1–99 显示实际值，100 及以上显示 99+，可访问名称保留实际数量。', 'Hide zero, negative, or invalid counts. Show exact values from 1–99 and 99+ for 100 or more; preserve the exact count in the accessible name.'))}
        ${rule(t('按语义消除提醒', 'Dismiss according to meaning'), t('未读在阅读成功后清除，待办在处理完成后清除；仅进入页面不自动清除待办。聚合条目去重，数量不因后台重连重复累加。', 'Clear unread items after successful reading and tasks after completion. Merely opening a page does not finish a task. Deduplicate aggregated items across reconnects.'))}
      </div>
    </div>
  </section>

  <section class="grid md:grid-cols-2 gap-8 mb-8">
    <article class="bg-white/60 p-8 md:p-10 rounded-[28px]" style="border:2px solid #3BD08D;">
      <h2 class="text-xl font-bold text-gray-900 mb-5">${t('推荐', 'Do')}</h2>
      <ul class="space-y-3">${checkList([
        t('让数量对应真实、可处理的信息', 'Map counts to real, actionable items'),
        t('设备状态用圆点与文字共同表达', 'Pair device status dots with text'),
        t('为关键故障提供持续说明与处理路径', 'Provide persistent fault explanations and actions')
      ], true)}</ul>
    </article>
    <article class="bg-white/60 p-8 md:p-10 rounded-[28px]" style="border:2px solid #F52828;">
      <h2 class="text-xl font-bold text-gray-900 mb-5">${t('避免', "Don't")}</h2>
      <ul class="space-y-3">${checkList([
        t('用徽标显示温度、剩余时间或能耗数值', 'Use badges for temperature, time remaining, or energy data'),
        t('将促销、卖点与“新品”标签混入设备状态', 'Mix marketing or “new” labels into device states'),
        t('仅用红点提示漏水等关键异常', 'Use a lone red dot for a critical fault such as a leak')
      ], false)}</ul>
    </article>
  </section>`;
}

/* ---------------- 计数演示：逻辑与原版一致 ---------------- */
function initBadgeExamples(root, language) {
  let value = 3;
  const host = root.querySelector('#badge-demo-host');
  const live = root.querySelector('#badge-demo-live');
  if (!host) return;

  const update = () => {
    host.querySelector('.bd-count')?.remove();
    if (value > 0) {
      const badge = document.createElement('b');
      badge.className = 'bd-count absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#ED0E0E] text-white text-[11px] font-semibold leading-none ring-1 ring-[#FFB3B3]';
      badge.textContent = value > 99 ? '99+' : String(value);
      badge.setAttribute('aria-hidden', 'true');
      host.append(badge);
    }
    const label = language === 'zh' ? `消息，${value} 条未读` : `Messages, ${value} unread`;
    host.setAttribute('role', 'img');
    host.setAttribute('aria-label', label);
    if (live) live.textContent = label;
  };

  root.querySelectorAll('[data-badge-change]').forEach(button => {
    button.addEventListener('click', () => {
      value = Math.max(0, value + Number(button.dataset.badgeChange));
      update();
    });
  });

  update();
}

/* ---------------- 外挂注册（与 component-avatar 同构） ---------------- */
window.__leaderSingleExtensions = window.__leaderSingleExtensions || {};
['component_badge.html', 'leader_badge.html'].forEach(key => {
  window.__leaderSingleExtensions[key] = function (root, language) {
    root.innerHTML = renderBadgeGuideline(language);
    initBadgeExamples(root, language);
  };
});
window.renderBadgeGuideline = renderBadgeGuideline;
window.initBadgeExamples = initBadgeExamples;
