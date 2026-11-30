/* =========================================================
   component_global_message.js
   全局提示（Global Message）—— Leader 样式
   ========================================================= */
function renderGlobalMessageGuideline(language) {
  const zh = language === 'zh';
  const t = (cn, en) => zh ? cn : en;

  const sectionHead = (title, description) => `<h2 class="text-2xl font-bold mb-2 flex items-center gap-2.5"><span class="inline-block w-2 h-2 rounded-full bg-[#EC6443]"></span>${title}</h2>${description ? `<p class="text-sm text-gray-500 leading-7 mb-6">${description}</p>` : ''}`;
  const section = (id, title, intro, body = '') => `<section id="${id}" class="glass-panel p-6 md:p-10 mb-8">${sectionHead(title, intro)}${body}</section>`;

  const rows = items => `<ul class="mt-7 divide-y divide-gray-200/70">${items.map(([title, body]) => `<li class="grid md:grid-cols-[140px_1fr] gap-2 md:gap-6 py-4 first:pt-0 last:pb-0"><h3 class="text-sm font-normal text-gray-900">${title}</h3><p class="text-sm text-gray-600 leading-6">${body}</p></li>`).join('')}</ul>`;

  const table = (heads, data) => `<div class="overflow-x-auto rounded-[28px] border border-gray-200 bg-white/65"><table class="w-full min-w-[680px] border-collapse text-[13px] leading-7"><thead><tr>${heads.map(h => `<th class="px-[18px] py-[14px] font-semibold text-left bg-[#FBF6F5] border-b border-[#E1E7EE] text-[#596774]">${h}</th>`).join('')}</tr></thead><tbody>${data.map(row => `<tr class="border-b border-gray-200 last:border-0">${row.map((c, i) => i === 0 ? `<th scope="row" class="px-[18px] py-[14px] font-normal text-left">${c}</th>` : `<td class="px-[18px] py-[14px] align-top">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  /* ---------- 状态图标：内联 SVG 圆 + 白色线标 ---------- */
  const ICON_GLYPH = {
    success: '<circle cx="16" cy="16" r="16" fill="#47B2A7"/><path d="M9.6 16.6l4.3 4.3 8.5-8.8" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>',
    error: '<circle cx="16" cy="16" r="16" fill="#ED0E0E"/><path d="M11.2 11.2l9.6 9.6M20.8 11.2l-9.6 9.6" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>',
    info: '<circle cx="16" cy="16" r="16" fill="#EC6443"/><path d="M16 9.2v9.4" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/><circle cx="16" cy="23.2" r="1.7" fill="#fff"/>'
  };
  const icon = type => type === 'loading'
    ? '<span class="message-spinner" aria-hidden="true"></span>'
    : `<span class="message-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none">${ICON_GLYPH[type]}</svg></span>`;
  const message = (type, text) => `<div class="message-sample">${icon(type)}<span>${text}</span></div>`;

  const types = [
    ['success', t('成功', 'Success'), t('设置已保存', 'Settings saved'), t('操作已完成且结果已确认。', 'The action is complete and its result is confirmed.')],
    ['error', t('失败', 'Error'), t('设置未保存，请重试', 'Settings not saved. Try again.'), t('说明未完成的结果，并给出可执行的修正方式。', 'State what failed and how to recover.')],
    ['info', t('一般信息', 'Information'), t('设备已离线，暂时无法同步', 'Device offline. Sync unavailable.'), t('说明当前变化或操作限制，不打断用户。', 'Explain a change or limitation without interrupting the task.')],
    ['loading', t('处理中', 'In progress'), t('正在同步设置…', 'Syncing settings…'), t('表示任务仍在处理，不提前承诺成功。', 'Show ongoing work without implying success.')]
  ];

  const list = (items, good) => items.map(item => `<li class="flex gap-3 text-sm text-gray-600 leading-6"><span class="font-bold ${good ? 'text-emerald-500' : 'text-red-400'}">${good ? '✓' : '×'}</span><span>${item}</span></li>`).join('');

  return `<style>
  .message-sample{display:flex;align-items:flex-start;gap:16px;box-sizing:border-box;padding:12px 16px;min-height:56px;width:fit-content;max-width:min(480px,100%);border-radius:999px;background:rgba(255,255,255,.72);backdrop-filter:blur(12px) saturate(108%);-webkit-backdrop-filter:blur(12px) saturate(108%);color:#1D1D1F;font-size:24px;line-height:40px;box-shadow:0 10px 24px rgba(16,24,40,.12),0 4px 8px rgba(16,24,40,.05);border:1px solid rgba(255,255,255,.36);overflow-wrap:anywhere}
  .message-icon{display:flex;align-items:center;justify-content:center;flex:0 0 32px;width:32px;height:32px;border-radius:50%;overflow:hidden;margin-top:4px}
  .message-icon svg{display:block;width:32px;height:32px}
  .message-spinner{box-sizing:border-box;flex:0 0 32px;width:32px;height:32px;margin-top:4px;border:3px solid #FFE5E0;border-top-color:#EC6443;border-radius:50%;animation:message-spin 1s linear infinite}
  .message-guideline p{overflow-wrap:anywhere}
  @keyframes message-spin{to{transform:rotate(360deg)}}
  @media(prefers-reduced-motion:reduce){.message-spinner{animation:none}}
  @media(max-width:600px){.message-sample{padding:12px 16px;font-size:18px;line-height:30px}}
  </style><div class="message-guideline">
  <section class="mb-8"><h1 class="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900">${t('全局提示', 'Message')}</h1><p class="text-lg text-gray-900 leading-relaxed max-w-3xl">${t('对操作结果或系统状态提供简短反馈，在保持当前任务连续的同时，让用户明确发生了什么。', 'Give brief feedback about an action or system state so people understand what happened while staying in their task.')}</p></section>
  <hr class="border-t border-black/5 mb-8">
  ${section('usage', t('何时使用', 'When to use'), t('用于保存设置、同步设备、提交操作等轻量反馈。提示不遮罩页面、不阻断操作。字段错误在输入项旁说明；需要确认、授权或处理安全风险时，使用可持续呈现的页面提示或确认流程。', 'Use for lightweight feedback after saving, syncing, or submitting. Messages do not mask the page or block interaction. Place field errors beside the field; use persistent guidance or a confirmation flow for decisions, permissions, and safety risks.'))}
  ${section('styles', t('状态与样式', 'States and styles'), t('根据实际背景选择明暗模式。文案简短清晰，图标置于文字左侧，多行文本时与首行对齐。', 'Choose light or dark mode based on the background. Keep text brief and clear. Place icons to the left of the text and align them with the first line when text wraps.'), `<div class="grid lg:grid-cols-2 gap-5">${types.map(([type, title, text, desc]) => `<article class="rounded-[28px] border border-[#FFE5E0] bg-white/70 p-6"><h3 class="text-sm font-normal text-gray-900">${title}</h3><div class="my-5">${message(type, text)}</div><p class="text-sm text-gray-500 leading-6">${desc}</p></article>`).join('')}</div>`)}
  ${section('dimensions', t('组成与尺寸', 'Anatomy and dimensions'), t('全局提示由状态图标与反馈文本组成，不添加独立标题或复杂操作。以下为本规范尺寸，硬件按实际像素密度换算。', 'A message consists of a status icon and feedback text, without a separate heading or complex actions. Convert these system dimensions to the hardware pixel density.'), table(
    [t('要素', 'Element'), t('尺寸规格', 'Dimensions'), t('应用规则', 'Rule')],
    [
      [t('容器', 'Container'), t('最小高度：56 dp', 'Minimum height: 56 dp'), t('宽度随内容变化，最大 480 dp；窄屏距两侧至少 16 dp。', 'Fit the content up to 480 dp; keep at least 16 dp from each edge on narrow screens.')],
      [t('图标', 'Icon'), '32 × 32 dp', t('使用提供的对勾、叉号、信息图标；保持原始比例，不拉伸。', 'Use the supplied check, cross, and information artwork with its original proportions.')],
      [t('反馈文本', 'Feedback text'), t('字号：24 sp；行高：40 dp', 'Font size: 24 sp; line height: 40 dp'), t('以一句话表达结果，优先单行；必要时最多两行，更多内容移到页面内。', 'Prefer one short sentence on one line; allow two lines when needed and move longer content into the page.')],
      [t('内部间距', 'Internal spacing'), t('左右：16 dp；图文间距：16 dp', 'Horizontal: 16 dp; icon gap: 16 dp'), t('文字左对齐，图标不随文本压缩；避免大面积彩色背景。', 'Left-align text, preserve icon size, and avoid large saturated backgrounds.')]
    ]
  ))}
  ${section('placement', t('组件布局', 'Component layout'), t('默认位于当前应用内容区顶部居中，距顶部安全区域 24 dp，当在竖屏和横屏的三级导航情况下避开导航和主要操作区。多屏或弹层任务中，提示跟随操作所在区域。', 'Center messages near the top of the active application area, 24 dp below its safe inset, and keep clear of navigation and primary action areas when third-level navigation is shown in portrait or landscape. Keep feedback in the area where the action took place.'), `<div class="relative min-h-[220px] rounded-[28px] border border-[#FFE5E0] bg-[#FBF6F5] p-6 flex items-start justify-center">${message('success', t('设置已保存', 'Settings saved'))}</div><p class="text-xs text-gray-400 mt-4">${t('位置示例：不遮罩、不改变页面布局，不抢占当前焦点。', 'Placement example: no mask, layout shift, or focus capture.')}</p>`)}
  ${section('behavior', t('显示与交互', 'Display and interaction'), '', rows([
    [t('停留时间', 'Duration'), t('成功与一般信息默认显示 3 秒，失败显示 5 秒；重要失败原因同时留在页面内，便于查看与重试。', 'Show success and information for 3 seconds, and errors for 5 seconds. Keep important failure details in the page for review and retry.')],
    [t('处理中更新', 'Progress updates'), t('处理超过 300 ms 时显示处理中；收到设备确认后，在原提示位置更新成功或失败。设置超时与失败出口，避免永久等待。', 'Show progress after 300 ms; update the same message when the device confirms success or failure. Define a timeout and recovery path instead of waiting indefinitely.')],
    [t('合并与数量', 'Deduplication'), t('同一任务复用一条提示，相同消息不重复堆叠；最多同时展示 3 条，提示之间间隔 8 dp，优先保留失败信息。', 'Reuse one message for each task and merge duplicates. Show at most 3 messages with 8 dp gaps, prioritizing failures.')],
    [t('关闭与阅读', 'Dismissal and reading'), t('简短结果到时自动关闭；需要持续阅读或用户处理的信息移入页面。支持悬停或键盘访问时暂停计时，避免阅读中消失。', 'Dismiss brief results automatically; move persistent or actionable information into the page. Pause timers during hover or keyboard interaction where supported.')],
    [t('辅助反馈', 'Accessible feedback'), t('一般结果以温和方式播报，紧急失败才即时播报；不抢焦点，不仅靠颜色表达结果，动效遵循减少动态效果偏好。', 'Announce ordinary results politely and reserve urgent announcements for urgent failures. Preserve focus, pair color with meaning, and respect reduced-motion preferences.')]
  ]))}
  ${section('copy', t('文案规范', 'Writing guidelines'), '', rows([
    [t('结果清晰', 'Clear outcomes'), t('优先使用“设置已保存”“同步失败，请重试”，说明对象、结果和必要的下一步。避免“成功”“错误”等孤立词语。', 'Prefer “Settings saved” or “Sync failed. Try again.” Name the object, outcome, and next step; avoid isolated “Success” or “Error” labels.')],
    [t('状态真实', 'Truthful status'), t('设备尚未确认时使用“正在同步”，不能将发送成功写成执行完成；部分设备失败时明确说明，不用整体成功掩盖。', 'Say “Syncing” before device confirmation. Sending a command is not completing it; make partial failures explicit.')],
    [t('信息克制', 'Concise information'), t('只呈现与当前任务相关的信息，不堆叠技术错误码、长篇解释或多项按钮。恢复操作保留在原页面。', 'Keep feedback relevant to the current task. Avoid technical codes, long explanations, and multiple buttons; keep recovery controls in the original page.')]
  ]))}
  <section class="grid md:grid-cols-2 gap-8 mb-8">
    <article class="bg-white/60 p-8 md:p-10 rounded-[28px]" style="border:2px solid #3BD08D;">
      <h2 class="text-xl font-bold text-gray-900 mb-5">${t('推荐', 'Do')}</h2>
      <ul class="space-y-3">${list([t('使用一句简短文案说明结果', 'State the outcome in one short sentence'), t('等待设备确认后再反馈成功', 'Wait for device confirmation before showing success'), t('在同一位置更新同一任务的状态', 'Update a task in the same message position')], true)}</ul>
    </article>
    <article class="bg-white/60 p-8 md:p-10 rounded-[28px]" style="border:2px solid #F52828;">
      <h2 class="text-xl font-bold text-gray-900 mb-5">${t('避免', "Don't")}</h2>
      <ul class="space-y-3">${list([t('用短暂提示承载安全告警或必要操作', 'Put safety alerts or essential actions in transient messages'), t('重复堆叠消息或遮挡主要操作', 'Stack duplicate messages or cover primary controls'), t('把指令已发送描述为设备执行成功', 'Describe a sent command as completed execution')], false)}</ul>
    </article>
  </section>
  </div>`;
}

/* 外挂注册：键 = 页面文件名 */
window.__leaderSingleExtensions = window.__leaderSingleExtensions || {};
window.__leaderSingleExtensions['component_global_message.html'] = function (root, language) {
  root.innerHTML = renderGlobalMessageGuideline(language);
};

window.renderGlobalMessageGuideline = renderGlobalMessageGuideline;
window.renderMessageGuideline = renderGlobalMessageGuideline; // 兼容旧调用
