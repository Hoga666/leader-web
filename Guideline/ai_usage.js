(() => {
  const root = document.getElementById('ai-usage-page');
  if (!root) return;

  const getLang = () => localStorage.getItem('leader-guideline-language') || 'zh';
  const t = (pair, lang) => (lang === 'en' ? pair[1] : pair[0]);

  const CAPS = [
    [['数据感知', 'Sensing'], ['采集环境参数、设备状态、用户行为和对象信息等多维数据。', 'Collect data on the environment, appliance state, user behavior and relevant objects.']],
    [['自然交互', 'Natural interaction'], ['支持多模态交互，能够识别模糊语义与场景化指令。', 'Support multiple modes of interaction and interpret ambiguous requests and commands in context.']],
    [['自主决策', 'Autonomous decisions'], ['基于模型学习用户习惯，自动适配更优运行模式。', 'Use a model to learn user habits and automatically select a more suitable operating mode.']],
    [['智能运维', 'Intelligent maintenance'], ['支持故障诊断、异常预警、自适应调节与持续迭代。', 'Support fault diagnosis, early warnings, adaptive adjustments and ongoing improvement.']]
  ];

  const SCENES = [
    [['AI 之眼', 'AI Vision'], ['看懂环境并主动执行', 'Recognize surroundings and act on them'],
      ['结合摄像头图像识别、感知技术与 AI 算法，实时理解场景与对象，自主决策并执行适配方案。', 'Use camera-based image recognition, sensors and AI algorithms to identify objects and interpret conditions in real time, then select and carry out an appropriate action.'],
      ['AI 食材管家、看着洗、懒人送风、AI 防溢锅', 'AI ingredient management, vision-guided washing, automatic airflow adjustment, AI boil-over prevention']],
    [['AI 语音', 'AI Voice'], ['理解上下文并连续对话', 'Carry context across a conversation'],
      ['结合 NLP、语音识别与语义理解，实现连续对话、上下文理解、自然语言控制、查询与个性化服务。', 'Combine natural language processing, speech recognition and semantic understanding so users can ask follow-up questions, control the appliance in their own words and receive personalized service.'],
      ['语音食材管理、语音洗衣、语音智控', 'Voice-based ingredient management, voice-controlled laundry, spoken appliance commands']],
    [['AI 健康', 'AI Health'], ['分析多维数据并主动管理', 'Use multiple data sources to manage health proactively'],
      ['采集环境、食材、人体、水质等数据，实现自主分析、智能调节、主动预警与个性化健康建议。', 'Analyze data about the environment, food, people and water quality to adjust operation, flag risks early and provide personalized health guidance.'],
      ['AI 净化、AI 健康家、AI 舒适家', 'AI purification, AI home health management, AI home comfort control']],
    [['AI 节能', 'AI Energy Saving'], ['持续优化能效', 'Improve energy efficiency over time'],
      ['结合 AI 算法、多传感器与边缘 / 云端计算，学习用户习惯并联动场景，实现自适应低能耗运行。', 'Use AI algorithms, multiple sensors and edge or cloud computing to learn usage habits and coordinate operation across scenarios, adapting energy use to demand.'],
      ['智慧节能、AI 零冷水、AI 节能管家', 'Smart energy saving, AI instant hot water, AI energy management']],
    [['AI 降噪', 'AI Noise Reduction'], ['感知识别并主动降噪', 'Detect noise and adjust operation to reduce it'],
      ['实时感知并识别设备及环境噪声，动态调控运行状态，实现主动、智能、场景化降噪。', 'Identify appliance and ambient noise in real time and adjust operation to reduce noise under the current conditions.'],
      ['AI 直驱降噪', 'AI direct-drive noise reduction']],
    [['AI 快净', 'AI Quick Wash'], ['学习负载并优化洗涤', 'Adapt the wash cycle to the load'],
      ['感知衣物重量、面料、负载与运行状态，动态优化运动轨迹、转速与摔打力度。', 'Sense garment weight, fabric type, load and operating conditions to adjust drum motion, spin speed and tumbling force during the wash.'],
      ['AI 快净、自适应工况、程序持续优化', 'AI quick wash, load-adaptive operation, ongoing cycle optimization']]
  ];

  const STEPS = [
    [['是否产生可验证的体验提升？', 'Can the team verify an improvement?'], ['验证核心性能或交互、个性化、场景适配是否真实提升。', 'Validate the gain in core performance, ease of interaction, personalization or adaptation to the situation.']],
    [['是否满足 AI 能力门槛？', 'Does the feature meet the AI capability requirements?'], ['证明感知、交互、决策、进化或运维能力链路，而非只展示算法。', 'Show how sensing, interaction, decisions, ongoing learning or maintenance work together in the product. Identifying an algorithm alone is insufficient.']],
    [['是否属于明确的 AI 场景？', 'Does the feature fit a defined AI scenario?'], ['归入六类场景，并说明数据、模型、决策与用户价值。', 'Identify which of the six categories applies and explain the data, model, resulting decision and user benefit.']],
    [['否则按智慧功能表达', 'Otherwise, present it as a smart feature'], ['使用原功能图标与“AI + 功能名称”，不得使用或仿造 AI 专属标识。', 'Keep the original feature icon and use “AI + feature name”. Do not use or imitate the dedicated AI mark.']]
  ];

  const ACCEPT = [
    ['场景名称与实际能力一致，不夸大自主性、智能程度或持续进化能力。', 'The scenario name accurately reflects the feature’s autonomy, intelligence and ability to improve over time.'],
    ['能够明确说明数据来源、模型或算法、决策动作和用户价值。', 'The team can identify the data source, model or algorithm, action taken and benefit to the user.'],
    ['AI 状态可被用户理解，并提供必要的反馈、控制与退出路径。', 'Users can tell what the AI is doing, receive feedback, control the feature and exit when needed.'],
    ['视觉标识与产品能力等级、屏幕位置和功能层级相匹配。', 'The visual mark matches the product’s capability level, its placement on screen and the feature’s position in the interface hierarchy.'],
    ['已完成智慧场景负责人及 UX Lab 对应审核。', 'The Smart Scenario Lead and UX Lab have completed the applicable reviews.']
  ];

  const DO_LIST = [
    ['用可验证的体验提升定义 AI 价值', 'Define the value of AI through a measurable improvement in the experience.'],
    ['同时说明感知、模型、决策和结果', 'Describe the sensing inputs, model, decision and outcome together.'],
    ['能力变化时同步更新命名与标识', 'Update the name and mark whenever the capability changes.']
  ];

  const AVOID_LIST = [
    ['仅因使用算法就命名为 AI 场景', 'Calling a feature an AI scenario solely because it uses an algorithm.'],
    ['用 AI 包装固定程序或普通自动化', 'Presenting a preset program or routine automation as AI.'],
    ['省略用户控制、反馈与退出机制', 'Omitting user controls, feedback or a way to exit.']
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
      <h1 class="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900">${t(['AI 使用标准', 'AI Usage Guidelines'], lang)}</h1>
      <p class="text-lg text-gray-500 leading-relaxed">${t(['用于产品立项、能力评估、场景命名与上线验收。AI 命名必须以可验证的感知、决策和体验提升为依据，不以单一算法或营销措辞替代能力证明。', 'Use these guidelines at project approval, capability assessment, scenario naming and release sign-off. An AI name requires evidence of what the product senses, what it decides and how that improves the experience. An algorithm or a marketing claim alone provides insufficient evidence.'], lang)}</p>
    </section>

    <section class="glass-panel p-6 md:p-10 mb-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">${t(['AI 产品定义', 'What qualifies as an AI product?'], lang)}</h2>
      <p class="text-sm text-gray-600 leading-6">${t(['AI 产品是具备自主感知、自主思考、自主决策与持续进化能力的新一代智能家电，能够直接提升产品核心性能（效率、精度、稳定性等）或用户体验（交互便捷性、个性化、场景适配性等）。', 'An AI appliance can sense, reason and make decisions independently, and improve over time. These capabilities must directly improve core performance, such as efficiency, accuracy or stability, or improve the user experience through easier interaction, personalization or adaptation to the situation.'], lang)}</p>
    </section>

    <section class="glass-panel p-6 md:p-10 mb-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-2">${t(['能力门槛', 'Minimum capabilities'], lang)}</h2>
      <p class="text-sm text-gray-600 leading-6 max-w-3xl mb-7">${t(['技术基础应调用大模型或垂域模型，实现多模态智能交互，或端云实时 AI 推理、数据反馈与模型迭代。', 'Use a large-scale or domain-specific model to support either multimodal interaction or real-time AI inference across device and cloud, with data feedback and iterative model updates.'], lang)}</p>
      <div class="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
        ${CAPS.map((c, i) => `
          <article class="rounded-[28px] border border-[#EFEFF2] bg-white/60 p-5">
            <span class="inline-flex items-center justify-center h-6 px-2.5 rounded-full bg-[#EC6443] text-white text-xs font-bold leading-none">0${i + 1}</span>
            <h3 class="text-base font-semibold leading-6 text-gray-900 mt-3 mb-2">${t(c[0], lang)}</h3>
            <p class="text-sm text-gray-600 leading-6">${t(c[1], lang)}</p>
          </article>`).join('')}
      </div>
    </section>

    <section class="glass-panel p-6 md:p-10 mb-12">
      <h2 class="text-2xl font-bold text-gray-900 mb-3">${t(['AI 场景分类', 'AI scenario categories'], lang)}</h2>
      <p class="text-sm text-gray-600 leading-6 mb-8 max-w-3xl">${t(['具体功能应说明感知来源、模型或算法、决策动作及用户价值，并归入以下六类场景之一。', 'For each feature, identify the sensing inputs, model or algorithm, resulting action and benefit to the user. Classify it under one of the six scenarios below.'], lang)}</p>
      <div>
        ${SCENES.map((s, i) => `
          <article class="${i === 0 ? 'pb-6' : 'py-6'} ${i < SCENES.length - 1 ? 'border-b border-gray-200' : ''}">
            <div class="grid grid-cols-[32px_minmax(0,1fr)] gap-4">
              <span class="text-sm font-semibold text-[#EC6443] leading-6">0${i + 1}</span>
              <div class="max-w-3xl">
                <h3 class="text-base font-semibold text-gray-900 leading-6 mb-4">${t(s[0], lang)}<span class="text-gray-500"> · </span><span class="text-gray-700">${t(s[1], lang)}</span></h3>
                <p class="text-sm text-gray-600 leading-6">${t(s[2], lang)}</p>
                <p class="text-sm text-gray-600 leading-6 mt-2"><span>${t(['典型场景：', 'Examples:'], lang)}</span> <span>${t(s[3], lang)}</span></p>
              </div>
            </div>
          </article>`).join('')}
      </div>
    </section>

    <section class="glass-panel p-6 md:p-10 mb-12">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">${t(['命名与标识决策', 'Choosing a name and mark'], lang)}</h2>
      <ol class="space-y-5 max-w-3xl">
        ${STEPS.map((st, i) => `
          <li class="flex gap-4">
            <span class="w-8 h-8 shrink-0 rounded-full bg-[#FFE5E0] text-[#C4512F] grid place-items-center text-xs font-bold">${i + 1}</span>
            <div>
              <h3 class="text-base font-semibold leading-6 text-gray-900 mb-1">${t(st[0], lang)}</h3>
              <p class="text-sm text-gray-600 leading-6">${t(st[1], lang)}</p>
            </div>
          </li>`).join('')}
      </ol>
    </section>

    <section class="glass-panel p-6 md:p-10 mb-8">
      <h2 class="text-2xl font-bold text-gray-900 mb-6">${t(['上线验收', 'Release criteria'], lang)}</h2>
      <ul class="space-y-4 max-w-3xl">${bullets(ACCEPT, lang)}</ul>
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
