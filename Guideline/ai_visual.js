(() => {
  const root = document.getElementById('ai-visual-page');
  if (!root) return;

  const getLang = () => localStorage.getItem('leader-guideline-language') || 'zh';
  const t = (pair, lang) => (lang === 'en' ? pair[1] : pair[0]);

  const PLACEMENT = [
    [['独立显示', 'Standalone mark'], ['核心状态栏、顶部 / 底部 Bar、主屏首页', 'Primary status area, top or bottom bar, or home screen'], ['完整呈现 AI 专属标识及对应文字', 'Show the complete AI mark with its accompanying label.']],
    [['角标显示', 'Badge'], ['具体 AI 场景的功能入口', 'Entry point for a specific AI scenario'], ['置于功能图标右下角，保持标识结构完整', 'Place the mark at the bottom right of the feature icon and keep its shape intact.']],
    [['结合图标显示', 'Feature icon with a label'], ['未形成 AI 场景的智慧功能', 'Smart features that do not qualify as AI scenarios'], ['沿用原功能图标，以“AI + 功能名称”命名', 'Keep the original feature icon and use “AI + feature name” as the label.']]
  ];

  const RULES = [
    ['任何场景下均不得改变 AI 专属标识的结构、轮廓、比例或组合关系。', 'Preserve the structure, outline, proportions and arrangement of the dedicated AI mark in every application.'],
    ['AI 专属标识须保持足够留白，不与功能图标、文字、状态标记发生遮挡或拼接。', 'Leave clear space around the mark. Keep it separate from feature icons, labels and status indicators.'],
    ['在 Casarte、Haier、Leader 不同品牌中使用对应的正式标识资产，不自行改色或重绘。', 'Use the official asset for each brand (Casarte, Haier or Leader). Preserve its original colors and artwork.'],
    ['彩色智慧功能图标内禁止使用“AI”文字、字母变形或仿造的 AI 图形。', 'Keep the letters “AI”, stylized versions of those letters and imitation AI marks out of full-color smart feature icons.'],
    ['标识仅表达已审核通过的 AI 能力；功能下线或能力降级时同步移除标识。', 'Use the mark only for approved AI capabilities. Remove it when the feature is withdrawn or its capability is reduced.']
  ];

  const REVIEW = [
    [['AI 专属标识', 'Dedicated AI mark'], ['智慧场景负责人、UX Lab · YOON BYUNGUN', 'Smart Scenario Lead and YOON BYUNGUN (UX Lab)'], ['场景定义、能力证明、应用位置与效果稿', 'Scenario definition, evidence of capability, intended placement and a mockup showing the mark in context']],
    [['智慧功能图标', 'Smart feature icon'], ['UX Lab · YOON BYUNGUN', 'UX Lab · YOON BYUNGUN'], ['功能定义、命名与图标应用效果稿', 'Feature definition, proposed name and a mockup showing the icon in context']]
  ];

  const DO_LIST = [
    ['先判定能力等级，再选择标识类型', 'Assess the capability level before selecting a mark.'],
    ['按信息层级选择独立、角标或文字形式', 'Choose a standalone mark, badge or label according to the information hierarchy.'],
    ['使用审核通过的正式品牌资产', 'Use approved brand assets.']
  ];

  const AVOID_LIST = [
    ['把 AI 专属标识用于一般程序功能', 'Using the dedicated AI mark for a conventional program.'],
    ['变形、重组或仿造 AI 专属标识', 'Distorting, rearranging or imitating the dedicated AI mark.'],
    ['在彩色功能图标内部加入 AI 字样', 'Adding the letters “AI” inside a full-color feature icon.']
  ];

  function bullets(items, lang) {
    return items.map(item =>
      `<li class="flex gap-3 text-sm text-gray-600 leading-6"><span class="mt-[9px] w-1.5 h-1.5 shrink-0 rounded-full bg-[#EC6443]"></span><span>${t(item, lang)}</span></li>`
    ).join('');
  }

  function checks(items, good, lang) {
    return items.map(item =>
      `<li class="flex gap-3 text-sm text-gray-700 leading-6"><span class="font-bold ${good ? 'text-[#3BD08D]' : 'text-[#F52828]'}">${good ? '✓' : '×'}</span><span>${t(item, lang)}</span></li>`
    ).join('');
  }

  function render() {
    const lang = getLang();

    root.innerHTML = `
    <section class="mb-12">
      <h1 class="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900">${t(['AI 视觉标准', 'AI Visual Standards'], lang)}</h1>
      <p class="text-lg text-gray-500 leading-relaxed">${t(['依据产品是否形成完整 AI 场景，选择 AI 专属标识或智慧功能图标。视觉表达必须与真实能力等级一致，不将 AI 专属标识作为通用装饰。', 'Choose the dedicated AI mark or the smart feature icon based on whether the product delivers a complete AI scenario. Match the visual treatment to the demonstrated capability. Reserve the AI mark for approved uses.'], lang)}</p>
    </section>

    <section class="glass-panel p-6 md:p-10 mb-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">${t(['何时使用', 'When to use the AI mark'], lang)}</h2>
      <p class="text-sm text-gray-600 leading-6">${t(['先按《AI 使用标准》完成产品能力与场景判定。具备主动视觉感知或完整 AI 场景的高阶 AI，可使用 AI 专属标识；仅具备智能辅助、自适应判断或固定程序调节能力时，使用智慧功能图标和“AI + 功能名称”。', 'Use the AI Usage Guidelines to assess the product and its scenario first. Advanced AI with active visual sensing or a complete AI scenario may use the dedicated AI mark. For assistance, adaptive decisions or adjustments to a preset program, use the smart feature icon and the label “AI + feature name”.'], lang)}</p>
    </section>

    <section class="glass-panel p-6 md:p-10 mb-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-7">${t(['视觉类型与适用场景', 'Visual treatments and where to use them'], lang)}</h2>
      <div class="grid lg:grid-cols-2 gap-4">
        <article class="rounded-[28px] border border-[#EFEFF2] bg-white/60 p-6">
          <span class="inline-flex items-center justify-center h-6 px-2.5 rounded-full bg-[#EC6443] text-white text-xs font-bold leading-none">01</span>
          <h3 class="text-base font-semibold leading-6 text-gray-900 mt-3 mb-2">${t(['AI 专属标识', 'Dedicated AI mark'], lang)}</h3>
          <p class="text-sm text-gray-600 leading-6 mb-5">${t(['用于高阶 AI 与明确的 AI 场景。产品需具备主动感知、自主思考、自主决策及持续进化能力。', 'Use for advanced AI and clearly defined AI scenarios. The product must be able to sense, reason and make decisions independently, and improve over time.'], lang)}</p>
          <div class="border border-[#E1E7EE] bg-white h-[200px] flex items-center justify-center p-6 rounded-[20px]">
            <div class="text-center">
              <img src="leader-assets/ai/AI标准.png" alt="${t(['AI 专属标识', 'Dedicated AI mark'], lang)}" width="240" height="145" class="mx-auto mb-3 block w-full max-w-[180px] max-h-[120px] object-contain">
              <p class="text-xs text-gray-500">${t(['AI 专属标识示意', 'Example of the dedicated AI mark'], lang)}</p>
            </div>
          </div>
        </article>

        <article class="rounded-[28px] border border-[#EFEFF2] bg-white/60 p-6">
          <span class="inline-flex items-center justify-center h-6 px-2.5 rounded-full bg-[#EC6443] text-white text-xs font-bold leading-none">02</span>
          <h3 class="text-base font-semibold leading-6 text-gray-900 mt-3 mb-2">${t(['智慧功能图标', 'Smart feature icon'], lang)}</h3>
          <p class="text-sm text-gray-600 leading-6 mb-5">${t(['用于辅助 AI 或尚未形成 AI 场景的智慧功能。保留原功能图标，通过文字说明 AI 能力。', 'Use for assistive AI or smart features that do not yet deliver a complete AI scenario. Keep the original icon and describe the AI capability in the label.'], lang)}</p>
          <div class="border border-[#E1E7EE] bg-white h-[200px] flex items-center justify-center p-6 rounded-[20px]">
            <div class="text-center">
              <div class="mx-auto mb-3 w-20 h-20 rounded-[20px] border border-[#E1E7EE] bg-[#FBF6F5] grid place-items-center text-gray-500 font-semibold">${t(['功能', 'Feature'], lang)}</div>
              <p class="text-sm font-semibold">${t(['AI + 功能名称', 'AI + feature name'], lang)}</p>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section class="glass-panel p-6 md:p-10 mb-12">
      <h2 class="text-2xl font-bold text-gray-900 mb-3">${t(['展示形式', 'Placement'], lang)}</h2>
      <p class="text-sm text-gray-600 leading-6 mb-8 max-w-3xl">${t(['根据触点层级选择展示形式。核心 AI 状态优先独立展示，具体功能入口使用角标，一般智慧功能只在名称中说明 AI。', 'Choose the treatment according to where users encounter it. Give the primary AI status a standalone mark. Use a badge at the entry point for a specific AI feature. For general smart features, mention AI only in the name.'], lang)}</p>
      <div class="overflow-x-auto rounded-[28px] border border-[#E1E7EE] bg-white/70">
        <table class="w-full min-w-[720px] text-left text-sm leading-6">
          <thead class="bg-[#FBF6F5] text-[#596774]">
            <tr class="border-b border-[#E1E7EE]">
              <th class="px-4 py-3 font-semibold">${t(['形式', 'Treatment'], lang)}</th>
              <th class="px-4 py-3 font-semibold">${t(['适用位置', 'Placement'], lang)}</th>
              <th class="px-4 py-3 font-semibold">${t(['规则', 'Application rule'], lang)}</th>
            </tr>
          </thead>
          <tbody>
            ${PLACEMENT.map((r, i) => `
              <tr class="${i < PLACEMENT.length - 1 ? 'border-b border-[#E1E7EE]' : ''}">
                <td class="px-4 py-4 font-semibold text-gray-900">${t(r[0], lang)}</td>
                <td class="px-4 py-4 text-gray-600">${t(r[1], lang)}</td>
                <td class="px-4 py-4 text-gray-600">${t(r[2], lang)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section class="glass-panel p-6 md:p-10 mb-12">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">${t(['结构与使用规则', 'Mark construction and usage'], lang)}</h2>
      <ul class="space-y-4 max-w-3xl">${bullets(RULES, lang)}</ul>
    </section>

    <section class="glass-panel p-6 md:p-10 mb-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">${t(['审核节点', 'Design review'], lang)}</h2>
      <p class="text-sm text-gray-600 leading-6 mb-6">${t(['标识资产进入设计稿和开发实现前，按能力类型完成审核。', 'Obtain the appropriate approval for each capability type before incorporating the asset into design files or implementing it in the product.'], lang)}</p>
      <div class="overflow-x-auto rounded-[28px] border border-[#E1E7EE] bg-white/70">
        <table class="w-full min-w-[660px] text-left text-sm leading-6">
          <thead class="bg-[#FBF6F5] text-[#596774]">
            <tr class="border-b border-[#E1E7EE]">
              <th class="px-4 py-3 font-semibold">${t(['视觉类型', 'Visual treatment'], lang)}</th>
              <th class="px-4 py-3 font-semibold">${t(['审核方', 'Reviewer'], lang)}</th>
              <th class="px-4 py-3 font-semibold">${t(['提交内容', 'Materials to submit'], lang)}</th>
            </tr>
          </thead>
          <tbody>
            ${REVIEW.map((r, i) => `
              <tr class="${i < REVIEW.length - 1 ? 'border-b border-[#E1E7EE]' : ''}">
                <td class="px-4 py-4 font-semibold text-gray-900">${t(r[0], lang)}</td>
                <td class="px-4 py-4 text-gray-600">${t(r[1], lang)}</td>
                <td class="px-4 py-4 text-gray-600">${t(r[2], lang)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </section>

    <section class="grid md:grid-cols-2 gap-8 mb-8">
      <article class="bg-white/60 border-2 border-[#3BD08D] rounded-[28px] p-6 md:p-8">
        <h2 class="text-xl font-bold text-gray-900 mb-5">${t(['推荐', 'Do'], lang)}</h2>
        <ul class="space-y-3">${checks(DO_LIST, true, lang)}</ul>
      </article>
      <article class="bg-white/60 border-2 border-[#F52828] rounded-[28px] p-6 md:p-8">
        <h2 class="text-xl font-bold text-gray-900 mb-5">${t(['避免', 'Avoid'], lang)}</h2>
        <ul class="space-y-3">${checks(AVOID_LIST, false, lang)}</ul>
      </article>
    </section>`;
  }

  render();
  document.addEventListener('leader-language-change', render);
})();
