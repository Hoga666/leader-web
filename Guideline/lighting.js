(() => {
  /* ================= 场景数据 ================= */
  const LIGHTING_SCENES = [
    { id:'leader_common_power_on', name:'开机 / 人感', nameEn:'Power On / PIR',
      category:'common', display:'line', scene:'power', color:'BRAND',
      rhythm:'POWER_ON', rhythmType:'center_split',
      params:'animationDuration:1500,loopPause:500,loopCount:3,brightnessMin:.2,brightnessMax:1',
      description:'设备开机或检测到人。自中心向两侧对称展开，亮度由暗渐亮。',
      descriptionEn:'Device powers on or detects presence. Expands symmetrically from the center.', notes:'', notesEn:'' },

    { id:'leader_common_power_off', name:'关机', nameEn:'Power Off',
      category:'common', display:'line', scene:'power', color:'BRAND',
      rhythm:'POWER_OFF', rhythmType:'center_merge',
      params:'animationDuration:1500,loopPause:500,brightnessMin:.2,brightnessMax:1',
      description:'设备关机。由两侧向中心依次渐灭，直到全部熄灭。',
      descriptionEn:'Device powers off. Fades from both edges toward the center.', notes:'', notesEn:'' },

    { id:'leader_common_running', name:'运行中', nameEn:'Running',
      category:'common', display:'line', scene:'status', color:'COOL',
      rhythm:'PULSE_M', rhythmType:'sine',
      params:'min:.05,max:1,period:1300,phaseStep:-38',
      description:'常规运行。逐点相位延迟形成流动。',
      descriptionEn:'Normal operation. Per-pixel phase delay creates a flowing wave.', notes:'', notesEn:'' },

    { id:'leader_common_running_slow', name:'运行-弱', nameEn:'Running-Low',
      category:'common', display:'line', scene:'status', color:'COOL',
      rhythm:'RUNNING_SLOW', rhythmType:'sine',
      params:'min:.05,max:1,period:2600,phaseStep:-38',
      description:'低功耗或静音模式，流速减半。',
      descriptionEn:'Low power or silent mode. Flow speed halved.', notes:'', notesEn:'' },

    { id:'leader_common_running_fast', name:'运行-强', nameEn:'Running-High',
      category:'common', display:'line', scene:'status', color:'COOL',
      rhythm:'RUNNING_FAST', rhythmType:'sine',
      params:'min:.05,max:1,period:650,phaseStep:-38',
      description:'强力模式，流速加倍。',
      descriptionEn:'High power mode. Flow speed doubled.', notes:'', notesEn:'' },

    { id:'leader_common_feature', name:'功能运行', nameEn:'Feature Running',
      category:'common', display:'line', scene:'status', color:'COOL',
      rhythm:'LINE_SELF_CLEAN', rhythmType:'line_bidirectional',
      params:'min:.05,max:1,lineBiPeriod:2000,lineBiPhaseStep:45',
      description:'正弦波流光从中心向两侧对称循环流动；波长为灯带的 1/2，速度由呼吸周期与相位步参数决定，建议周期 2 秒。',
      descriptionEn:'Sine wave flowing symmetrically from the center outward. Wavelength is half the strip; speed is set by the cycle and phase-step parameters, 2 s cycle recommended.', notes:'', notesEn:'' },

    { id:'leader_common_completed', name:'完成', nameEn:'Completed',
      category:'common', display:'line', scene:'status', color:'COOL',
      rhythm:'FLASH_DOUBLE', rhythmType:'dflash',
      params:'on:100,gap:150,inter:1200',
      description:'任务完成。连闪两次后熄灭，停顿后循环。',
      descriptionEn:'Task completed. Two quick flashes, then off before repeating.', notes:'', notesEn:'' },

    { id:'leader_common_standby', name:'待机', nameEn:'Standby',
      category:'common', display:'line', scene:'status', color:'WHITE',
      rhythm:'BREATHE_S', rhythmType:'sine',
      params:'min:.05,max:1,period:4000,phaseStep:0',
      description:'通电待机。缓慢呼吸，不主动吸引注意。',
      descriptionEn:'Powered standby. Slow breathing that does not attract attention.', notes:'', notesEn:'' },

    { id:'leader_common_connecting', name:'联网中', nameEn:'Connecting',
      category:'common', display:'line', scene:'status', color:'WHITE',
      rhythm:'SCAN', rhythmType:'comet',
      params:'step:120,peak:1,base:.05,decay:1,tailLen:4',
      description:'正在连接网络。单点高亮沿灯带运行，带短尾。',
      descriptionEn:'Connecting to the network. A bright dot runs along the strip with a short tail.', notes:'', notesEn:'' },

    { id:'leader_common_charging', name:'充电', nameEn:'Charging',
      category:'common', display:'line', scene:'status', color:'FRESH',
      rhythm:'CHARGE', rhythmType:'charge_left',
      params:'chargeTotalDuration:1500,chargeStepDelay:187,min:.05,max:1',
      description:'充电中。灯光自左向右逐点填充，表示电量累积。',
      descriptionEn:'Charging. The strip fills from left to right as the battery charges.', notes:'', notesEn:'' },

    { id:'leader_common_air_good', name:'优良', nameEn:'Good',
      category:'common', display:'line', scene:'status', color:'FRESH',
      rhythm:'MONITOR_BREATH', rhythmType:'monitor_breath',
      params:'min:.05,max:1,period:4000',
      description:'空气质量优良。灯光以绿色缓慢呼吸，表示环境状态良好。',
      descriptionEn:'Air quality good. Slow green breathing indicates a healthy environment.', notes:'', notesEn:'' },

    { id:'leader_common_air_moderate', name:'中等', nameEn:'Moderate',
      category:'common', display:'line', scene:'status', color:'WARM',
      rhythm:'MONITOR_BREATH', rhythmType:'monitor_breath',
      params:'min:.05,max:1,period:4000',
      description:'空气质量中等。灯光以橙色缓慢呼吸，提示需要关注。',
      descriptionEn:'Air quality moderate. Slow amber breathing signals attention is needed.', notes:'', notesEn:'' },

    { id:'leader_common_air_poor', name:'差', nameEn:'Poor',
      category:'common', display:'line', scene:'status', color:'FAULT',
      rhythm:'MONITOR_BREATH', rhythmType:'monitor_breath',
      params:'min:.05,max:1,period:4000',
      description:'空气质量差。灯光以红色缓慢呼吸，提示需要处理。',
      descriptionEn:'Air quality poor. Slow red breathing signals action is required.', notes:'', notesEn:'' },

    { id:'leader_common_notice', name:'一般提醒', nameEn:'Notice',
      category:'common', display:'line', scene:'alert', color:'WARM',
      rhythm:'PULSE_S', rhythmType:'sine',
      params:'min:.05,max:1,period:2400,phaseStep:20',
      description:'非故障的普通提醒（如滤网更换、洗涤完成后长时间放置、预约时间临近）。PULSE_S 执行一次后返回 Idle。',
      descriptionEn:'Non-error notification. One PULSE_S cycle then returns to Idle.',
      notes:'一次性脉冲。确认或超时后自动切换至 Idle。',
      notesEn:'One-shot pulse. Auto-returns to Idle on confirmation or timeout.' },

    { id:'leader_common_alarm', name:'警报', nameEn:'Warning',
      category:'common', display:'line', scene:'alert', color:'WARM',
      rhythm:'BLINK_MED', rhythmType:'square',
      params:'on:500,off:400,min:.05,max:1',
      description:'故障前兆。即将可能出现问题的状态。比 Error 更慢、更柔和的闪烁。',
      descriptionEn:'Pre-error stage. Something may go wrong soon. Slower, softer blink than Error.',
      notes:'', notesEn:'' },

    { id:'leader_common_fault', name:'故障', nameEn:'Error',
      category:'common', display:'line', scene:'alert', color:'FAULT',
      rhythm:'BLINK_FAST', rhythmType:'square',
      params:'on:180,off:180,min:.05,max:1',
      description:'设备异常。需要用户立即介入。在问题解决之前持续显示。',
      descriptionEn:'Device malfunction. Immediate user intervention required. Persists until resolved.',
      notes:'进入时 0ms 即时生效。在故障解除之前不会切换到其他状态。',
      notesEn:'0ms instant entry. No state transition until error is cleared.' },

    { id:'leader_common_ai_input', name:'AI-input', nameEn:'AI Input',
      category:'common', display:'line', scene:'ai', color:'GRADIENT',
      rhythm:'LINE_BIDIRECTIONAL', rhythmType:'line_bidirectional',
      params:'min:.05,max:1,lineBiPeriod:2000,lineBiPhaseStep:-45,gradientPeriod:2000',
      description:'正弦波流光从两侧向中心对称循环流动；波长为灯带的 1/2，速度由呼吸周期与相位步参数决定，建议周期 2 秒。',
      descriptionEn:'Sine wave flowing symmetrically from both ends toward the center. Wavelength is half the strip; speed is set by the cycle and phase-step parameters, 2 s cycle recommended.', notes:'', notesEn:'' },

    { id:'leader_common_ai_thinking', name:'AI-思考', nameEn:'AI Thinking',
      category:'common', display:'line', scene:'ai', color:'GRADIENT',
      rhythm:'PENDULUM', rhythmType:'pendulum',
      params:'pendulumPeriod:1600,pendulumWidth:2.5,gradientPeriod:3000',
      description:'思考阶段。单个高亮在灯带上来回摆动，颜色持续渐变。',
      descriptionEn:'Thinking. A single highlight swings back and forth while the gradient shifts.', notes:'', notesEn:'' },

    { id:'leader_common_ai_output', name:'AI-output', nameEn:'AI Output',
      category:'common', display:'line', scene:'ai', color:'GRADIENT',
      rhythm:'LINE_BIDIRECTIONAL', rhythmType:'line_bidirectional',
      params:'min:.05,max:1,lineBiPeriod:2000,lineBiPhaseStep:45,gradientPeriod:2000',
      description:'正弦波流光从中心向两侧对称循环流动；波长为灯带的 1/2，速度由呼吸周期与相位步参数决定，建议周期 2 秒。',
      descriptionEn:'Sine wave flowing symmetrically from the center outward. Wavelength is half the strip; speed is set by the cycle and phase-step parameters, 2 s cycle recommended.', notes:'', notesEn:'' },

    { id:'leader_common_voice_response', name:'语音回答', nameEn:'Voice Response',
      category:'common', display:'line', scene:'ai', color:'GRADIENT',
      rhythm:'SPEAK', rhythmType:'speak',
      params:'speakPeriod:450,speakMin:.15,speakMax:.9,gradientPeriod:2000',
      description:'语音回答。与输出同构，节奏更急促。',
      descriptionEn:'Voice response. Same structure as AI output with a faster rhythm.', notes:'', notesEn:'' },
  ];

  /* ================= 颜色 ================= */
  const colors = {
    BRAND:'#FF904B', WHITE:'#FFFFFF', NEUTRAL:'#FFFFFF',
    COOL:'#2D6EFF', ACTIVE:'#2D6EFF', BLUE:'#2D6EFF',
    FRESH:'#0AFF50', DONE:'#0AFF50', CHARGE_GREEN:'#0AFF50', CHARGING:'#0AFF50',
    WARM:'#FF6405', ALERT:'#FF6405',
    ERROR:'#FF0000', FAULT:'#FF0000',
    GRADIENT:'#FF0000', PURPLE:'#5A14FF', CYAN:'#2D6EFF',
    GRADIENT_GREEN:'#0AFF50', GRADIENT_BLUE:'#2D6EFF', GRADIENT_PURPLE:'#5A14FF'
  };

  const STOPS = [[255,0,0],[255,100,5],[10,255,80],[45,110,255],[90,20,255]];

  const selected = { form:'line', industry:'common' };
  const getLang = () => localStorage.getItem('leader-guideline-language') || 'zh';
  const t = (pair, lang) => (lang === 'en' ? pair[1] : pair[0]);
  const formNames = { dot:['单点 LED','Single LED'], line:['8 点 LED 灯带','8-pixel LED strip'], matrix:['50 × 50 LED 点阵屏','50 × 50 LED matrix'] };
  const industryNames = {
    common:['通用','Common'], fridge:['冰箱','Refrigerator'], washer:['洗衣机','Washing Machine'],
    ac:['空调','Air Conditioner'], heater:['热水器','Water Heater'], hood:['烟机','Range Hood'],
    oven:['烤箱','Oven'], dishwasher:['洗碗机','Dishwasher']
  };
  const groupMeta = [
    ['power', ['开机 / 人感','Power-on / Presence'], ['设备启动、人员接近与关机反馈。','Device start-up, presence, and power-off feedback.']],
    ['status', ['状态','Status'], ['表达常规运行强弱、功能运行、完成、待机与联网场景。颜色仅为示例，具体根据实际语义选择对应的灯光颜色。','Communicates normal running intensity, feature operation, completion, standby, and connection. Colors are illustrative only; choose the light color according to the actual meaning.']],
    ['alert', ['提醒','Alerts'], ['表达一般提醒、警报与故障，必须同步文字或声音。','Notices, alarms, and faults, always paired with text or sound.']],
    ['ai', ['AI 与语音','AI & Voice'], ['表达 AI 信息获取、思考、输出与语音回答。','AI information capture, thinking, output, and voice response.']]
  ];

  const VOICE_IDS = [
    'leader_common_ai_input', 'leader_common_ai_thinking',
    'leader_common_ai_output', 'leader_common_voice_response'
  ];

  /* ================= 参数解析 ================= */
  function params(raw) {
    const out = {};
    (raw || '').split(',').forEach(part => {
      const i = part.indexOf(':');
      if (i < 0) return;
      const key = part.slice(0, i).trim();
      const value = part.slice(i + 1).trim();
      const n = Number(value);
      out[key] = Number.isNaN(n) ? value : n;
    });
    return out;
  }

  /* ================= 引擎 ================= */
  let specialFrames = [];

  const PREVIEW_FLOOR = 0.15;   /* 仅用于网页预览的可感知下限，参数值保持 5% 不变 */

  function setLed(led, opacity, color) {
    if (!led) return;
    let v = Math.max(0, Math.min(1, opacity));
    if (v > 0 && v < PREVIEW_FLOOR) v = PREVIEW_FLOOR;
    led.style.animation = 'none';
    led.style.opacity = String(v);
    led.style.backgroundColor = color;
    led.style.boxShadow = 'none';
  }

  function animateScene(card, scene) {
    const p = params(scene.params);
    const leds = [...card.querySelectorAll('.pixel.on')];
    if (selected.form === 'line' && VOICE_IDS.includes(scene.id)) {
      animateVoiceReference(leds, scene, p);
      return;
    }
    animateExactScene(card, scene);
  }

  function animateExactScene(card, scene) {
    const p = params(scene.params), slot = specialFrames.length, start = performance.now();

    if (selected.form === 'matrix') {
      const canvas = card.querySelector('.matrix-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d'), base = colors[scene.color] || '#D4D3CC';
      const tick = now => { drawMatrixExact(ctx, scene, p, now - start, base); specialFrames[slot] = requestAnimationFrame(tick); };
      specialFrames[slot] = requestAnimationFrame(tick);
      return;
    }

    const leds = [...card.querySelectorAll('.pixel.on')];
    const base = colors[scene.color] || '#D4D3CC';
    const count = leds.length, center = 3.5;

    const tick = now => {
      const t = now - start;
      if (selected.form === 'dot') {
        let v = .5;
        switch (scene.rhythmType) {
          case 'dot_power_on': { const a = p.fadeInDuration || 1500, h = p.holdDuration || 1000, q = t % (a + h); v = q < a ? .5 - .5 * Math.cos(q / a * Math.PI / 2) : 1; break; }
          case 'dot_power_off': { const a = p.fadeOutDuration || 1500, h = p.offDuration || 1000, q = t % (a + h); v = q < a ? .5 + .5 * Math.cos(q / a * Math.PI / 2) : 0; break; }
          case 'sine': v = (p.min ?? .1) + ((p.max ?? .8) - (p.min ?? .1)) * (.5 + .5 * Math.sin(2 * Math.PI * t / (p.period ?? 2000))); break;
          case 'dflash': { const on = p.on || 100, gap = p.gap || 150, inter = p.inter || 1200, q = t % (on + gap + on + inter); v = q < on || (q >= on + gap && q < on + gap + on) ? (p.max ?? 1) : (p.min ?? 0); break; }
          case 'square': v = t % ((p.on || 500) + (p.off || 400)) < (p.on || 500) ? (p.max ?? 1) : (p.min ?? 0); break;
          case 'dot_ventilation': {
            const rise = p.ventRiseTime || 600, hold = p.ventHoldTime || 600, cyc = rise + hold, q = t % cyc;
            v = q < rise ? (p.min ?? .05) + ((p.max ?? 1) - (p.min ?? .05)) * (q / rise) : (p.max ?? 1);
            break;
          }
          default: v = .1 + .9 * (.5 + .5 * Math.sin(Math.PI * 2 * t / 2000));
        }
        let c = base;
        if (scene.color === 'GRADIENT') {
          c = gradientRGB(t / (p.gradientPeriod || 2000) * Math.PI * 2, 0, 1);
        }
        setLed(leds[0], v, c);
      } else {
        for (let i = 0; i < count; i++) {
          let v, c = base;
          const min = p.min ?? .1, max = p.max ?? .8;
          switch (scene.rhythmType) {
            case 'center_split': { const q = t % 1200; if (q >= 1000) v = 1; else { const f = q / 1000, d = (Math.abs(i - center) - .5) / 3; v = f < d ? 0 : Math.min(1, (f - d) / (1 - d)); } break; }
            case 'center_merge': { const q = t % 1400; if (q >= 1200) v = 0; else { const f = q / 1200, d = 1 - (Math.abs(i - center) - .5) / 3, h = (f - d) / .4; v = Math.max(0, Math.min(1, 1 - h)); } break; }
            case 'sine': v = min + (max - min) * (.5 + .5 * Math.sin(2 * Math.PI * t / (p.period ?? 2000) + (p.phaseStep ?? 38) * Math.PI / 180 * i)); break;
            case 'dflash': { const on = p.on || 100, gap = p.gap || 150, inter = p.inter || 1200, q = t % (on + gap + on + inter); v = q < on || (q >= on + gap && q < on + gap + on) ? max : min; break; }
            case 'think': { const a = p.period1 || 2900, b = p.period2 || 1950, x = Math.sin(2 * Math.PI * t / a + i * (p.phase1 || 28) * Math.PI / 180), y = Math.sin(2 * Math.PI * t / b + i * (p.phase2 || -18) * Math.PI / 180 + Math.PI * .6); v = min + (max - min) * (.5 + .5 * (x * .65 + y * .35)); break; }
            case 'square': v = t % ((p.on || 500) + (p.off || 400)) < (p.on || 500) ? max : min; break;
            case 'comet': { const pos = t / (p.step || 120) % count, d = (pos - i + count) % count; v = d > (p.tailLen || 4) ? (p.base || .06) : (p.base || .06) + ((p.peak || .88) - (p.base || .06)) * Math.exp(-d * (p.decay || 1)); break; }
            case 'line_bidirectional': { const phase = (p.lineBiPhaseStep || 45) * Math.PI / 180 * Math.abs(i - center) * 2; v = min + (max - min) * (.5 + .5 * Math.sin(2 * Math.PI * t / (p.lineBiPeriod || 2000) - phase)); break; }
            case 'charge_left': { const step = p.chargeStepDelay || 187, q = t % ((p.chargeTotalDuration || 1500) + 200), at = i * step; if (q < at) v = 0; else { const f = Math.min(1, (q - at) / step); v = min + (max - min) * f * f; } break; }
            case 'monitor_breath': v = (p.min || .2) + ((p.max || 1) - (p.min || .2)) * (.5 + .5 * Math.sin(2 * Math.PI * t / (p.period || 4000) - Math.PI / 2)); break;
            case 'slow_flash': { const on = p.flashOnDuration || 2000, off = p.flashOffDuration || 2000; v = t % (on + off) < on ? (p.flashBrightMax || 1) : (p.flashBrightMin || .05); break; }
            case 'gradient_flow': { const phase = (p.lineBiPhaseStep || 45) * Math.PI / 180 * Math.abs(i - center) * 2; v = min + (max - min) * (.5 + .5 * Math.sin(2 * Math.PI * t / (p.lineBiPeriod || 2000) - phase)); const z = gradientTriplet(t / (p.gradientPeriod || 2500) * 2 * Math.PI, i, count); c = `rgb(${z.r},${z.g},${z.b})`; break; }
            case 'gradient_think': { const a = p.gradientThinkPeriod1 || p.period1 || 2900, b = p.gradientThinkPeriod2 || p.period2 || 1950, x = Math.sin(2 * Math.PI * t / a + i * (p.gradientThinkPhase1 || p.phase1 || 28) * Math.PI / 180), y = Math.sin(2 * Math.PI * t / b + i * (p.gradientThinkPhase2 || p.phase2 || -18) * Math.PI / 180 + Math.PI * .6); v = min + (max - min) * (.5 + .5 * (x * .65 + y * .35)); const z = gradientTriplet(t / (p.gradientPeriod || 2500) * 2 * Math.PI, i, count); c = `rgb(${z.r},${z.g},${z.b})`; break; }
            case 'gradient_speak': { const lo = p.speakMin || .15, hi = p.speakMax || .85, extent = lo + (hi - lo) * (.5 + .5 * Math.sin(t % (p.speakPeriod || 500) / (p.speakPeriod || 500) * 2 * Math.PI)), d = Math.abs(i - center) / (count / 2); v = d <= extent ? .9 * (1 - d / extent * .3) : .05; const z = gradientTriplet(t / (p.gradientPeriod || 2000) * 2 * Math.PI, i, count); c = `rgb(${z.r},${z.g},${z.b})`; break; }
            default: v = min + (max - min) * (.5 + .5 * Math.sin(2 * Math.PI * t / (p.period ?? 2000) + (p.phaseStep ?? 38) * Math.PI / 180 * i));
          }
          setLed(leds[i], v, c);
        }
      }
      specialFrames[slot] = requestAnimationFrame(tick);
    };
    specialFrames[slot] = requestAnimationFrame(tick);
  }

  function animateVoiceReference(leds, scene, p) {
    const start = performance.now(), count = leds.length, center = 3.5, slot = specialFrames.length;
    const tick = now => {
      const t = now - start;
      leds.forEach((led, i) => {
        let opacity = 1, color = '#18D6E6';

        /* AI-input 与 AI-output：正弦波流光自中心向两侧对称循环 */
        if (scene.id === 'leader_common_ai_input' || scene.id === 'leader_common_ai_output') {
          const period = p.lineBiPeriod || 2000;
          const phase = (p.lineBiPhaseStep || 45) * Math.PI / 180 * Math.abs(i - center) * 2;
          opacity = (p.min || .05) + ((p.max || 1) - (p.min || .05)) * (.5 + .5 * Math.sin(2 * Math.PI * t / period - phase));
          color = gradientRGB(t / (p.gradientPeriod || 2000) * Math.PI * 2, i, count);
        }

        /* AI-思考：单个高亮往返摆动 */
        if (scene.id === 'leader_common_ai_thinking') {
          const period = p.pendulumPeriod || 1600, pos = (t % period) / period * 2;
          const moving = pos <= 1 ? pos : 2 - pos, target = moving * (count - 1), distance = Math.abs(i - target), width = p.pendulumWidth || 2.5;
          opacity = (p.pendulumBrightMin || .2) + ((p.pendulumBrightMax || 1) - (p.pendulumBrightMin || .2)) * Math.max(0, 1 - distance / width);
          color = gradientRGB(t / (p.gradientPeriod || 3000) * Math.PI * 2, i, count);
        }

        if (scene.id === 'leader_common_voice_response') {
          const period = p.speakPeriod || 500, ratio = .5 + .5 * Math.sin((t % period) / period * Math.PI * 2);
          const extent = (p.speakMin || .15) + ((p.speakMax || .85) - (p.speakMin || .15)) * ratio;
          const distance = Math.abs(i - center) / (count / 2);
          opacity = distance <= extent ? .9 * (1 - distance / extent * .3) : .05;
          color = gradientRGB(t / (p.gradientPeriod || 2000) * Math.PI * 2, i, count);
        }

        led.style.animation = 'none';
        led.style.opacity = String(opacity);
        led.style.backgroundColor = color;
        led.style.boxShadow = 'none';
        led.style.filter = 'none';
      });
      specialFrames[slot] = requestAnimationFrame(tick);
    };
    specialFrames[slot] = requestAnimationFrame(tick);
  }

  /* ================= 渐变 ================= */
  function gradientTriplet(angle, index, count) {
    const m = STOPS.length;
    const span = m - 1;
    let v = (index / Math.max(count - 1, 1)) * span + (angle / (Math.PI * 2)) * m;
    v = ((v % m) + m) % m;
    const i0 = Math.floor(v) % m, i1 = (i0 + 1) % m, f = v - Math.floor(v);
    const a = STOPS[i0], b = STOPS[i1];
    return { r: Math.round(a[0] + (b[0] - a[0]) * f), g: Math.round(a[1] + (b[1] - a[1]) * f), b: Math.round(a[2] + (b[2] - a[2]) * f) };
  }
  function gradientRGB(angle, index, count) {
    const z = gradientTriplet(angle, index, count);
    return `rgb(${z.r},${z.g},${z.b})`;
  }
  function matrixGradient(col, t, period) {
    return gradientTriplet(t / period * 2 * Math.PI, col, 50);
  }

  /* ================= 矩阵 ================= */
  function drawMatrixExact(ctx, scene, p, t, base) {
    const W = 50, H = 50, size = 8, gap = 7, unit = size + gap, scale = 220 / (W * unit), cx = 25;
    ctx.fillStyle = '#05080E'; ctx.fillRect(0, 0, 220, 220);
    ctx.save(); ctx.scale(scale, scale);
    for (let row = 0; row < H; row++) for (let col = 0; col < W; col++) {
      let v = .3, c = base; const type = scene.rhythmType;
      if (type === 'center_pulse') {
        const duration = p.animationDuration || 1500, pause = p.loopPause || 500, q = t % (duration + pause);
        if (q >= duration) v = 1; else { const f = q / duration, d = Math.abs(col - 25) / 25; v = f <= d ? 0 : Math.min(1, (f - d) / (1 - d)); v = 1 - Math.cos(v * Math.PI / 2); }
      } else if (type === 'shutdown_fade') {
        const total = p.totalDuration || 4000, pause = p.blackoutPause || 2000, q = t % (total + pause), f = Math.min(1, q / (total - pause)), d = Math.abs(col - 25) / 25;
        if (q >= total - pause) v = 0; else if (d === 0) v = f >= 1 ? 0 : 1; else if (f >= 1 - d) { const z = Math.min(1, (f - (1 - d)) / d); v = 1 - (1 - Math.cos(z * Math.PI / 2)); } else v = 1;
      } else if (type === 'wave_sweep' || type === 'matrix_center_split') {
        const cyc = p.colCycle || 2000, delay = p.colDelay || 20, phase = t / cyc * 2 * Math.PI - col * delay / cyc * 2 * Math.PI + Math.PI / 2; v = .3 + .7 * ((Math.sin(phase) + 1) / 2);
      } else if (type === 'pendulum_wave') {
        const cyc = p.pendulumCycle || 2500, pos = ((t % cyc) / cyc < .5 ? (t % cyc) / cyc * 2 : (1 - (t % cyc) / cyc) * 2) * 50, d = Math.abs(col - pos), sigma = (p.pendulumWidth || 22) / 2;
        v = (p.pendulumBrightMin || .2) + ((p.pendulumBrightMax || 1) - (p.pendulumBrightMin || .2)) * Math.exp(-(d * d) / (2 * sigma * sigma));
        if (p.gradientPeriod) { const z = matrixGradient(col, t, p.gradientPeriod); c = `rgb(${z.r},${z.g},${z.b})`; }
      } else if (type === 'completed_flash') { const q = t % 1700; v = (q < 100 || (q >= 250 && q < 350)) ? 1 : .2; }
      else if (type === 'slow_breath' || type === 'matrix_monitor_breath') {
        const slow = (type === 'matrix_monitor_breath' && scene.id === 'leader_common_connecting') ? 2 : 1;
        const cyc = (p.breathPeriod || 4000) * slow, f = (t % cyc) / cyc;
        v = f <= .5 ? (p.breathBrightMin || .2) + ((p.breathBrightMax || .6) - (p.breathBrightMin || .2)) * f * 2 : (p.breathBrightMax || .6) - ((p.breathBrightMax || .6) - (p.breathBrightMin || .2)) * (f - .5) * 2;
      } else if (type === 'slow_flash') v = t % ((p.flashOnDuration || 2000) + (p.flashOffDuration || 2000)) < (p.flashOnDuration || 2000) ? (p.flashBrightMax || 1) : (p.flashBrightMin || .05);
      else if (type === 'column_scan') { const pos = (t / (p.scanStepDuration || 200)) % 55, d = Math.abs(col - pos), sigma = (p.scanWaveWidth || 5) / 3; v = (p.scanBrightMin || .05) + ((p.scanBrightMax || 1) - (p.scanBrightMin || .05)) * Math.exp(-(d * d) / (2 * sigma * sigma)); }
      else if (type === 'wave_bidirectional') { const phase = Math.abs(col - 25) * (p.biWaveWidth || 20) / (p.biWaveCycle || 2000) * 2 * Math.PI; v = ((p.biBrightnessMin || 77) + ((p.biBrightnessMax || 255) - (p.biBrightnessMin || 77)) * (Math.sin(t / (p.biWaveCycle || 2000) * 2 * Math.PI - phase + Math.PI / 2) + 1) / 2) / 255; }
      else if (type === 'matrix_comet') { const step = (p.matrixCometStep || 120) / 2, pos = t / step % 60, d = Math.abs(col - pos); v = (p.matrixCometBase || .06) + ((p.matrixCometPeak || .88) - (p.matrixCometBase || .06)) * Math.exp(-(d * d) / 72); }
      else if (type === 'matrix_sine') v = (p.sineMin || .28) + ((p.sineMax || .75) - (p.sineMin || .28)) * (.5 + .5 * Math.sin(2 * Math.PI * t / (p.sinePeriod || 1300) + (p.sinePhaseStep || 38) * Math.PI / 180 * col));
      else if (type === 'matrix_charge_fill') { const step = (p.chargeTotalDuration || 1500) / 50, q = t % ((p.chargeTotalDuration || 1500) + 200), at = col * step; v = q < at ? 0 : q >= at + step ? 1 : Math.pow((q - at) / step, 2); }
      else if (type === 'matrix_connect_scan') { let q = (t - col * 40) % 2000; if (q < 0) q += 2000; v = ((p.connectScanHeadBright || 255) - ((p.connectScanHeadBright || 255) - (p.connectScanBaseBright || 15)) * q / 2000) / 255; }
      else if (type === 'matrix_connecting_pulse') { const cyc = p.connectingPulsePeriod || 1500; v = (p.connectingPulseMin || .3) + ((p.connectingPulseMax || .8) - (p.connectingPulseMin || .3)) * (1 + Math.cos(t % cyc / cyc * 2 * Math.PI)) / 2; }
      else if (type === 'center_circle_expand') { const max = p.circleBrightnessMax || 1, r = Math.sqrt((col - 24) ** 2 + (row - 24) ** 2), edge = (t % (p.expandDuration || 2000)) / (p.expandDuration || 2000) * Math.sqrt(24 ** 2 + 24 ** 2); v = r <= edge * .7 ? max : r <= edge ? max * (1 - (r - edge * .7) / (edge * .3) * .5) : max * .05; }
      else if (type === 'gradient_flow' || type === 'matrix_ai_input') { const cyc = p.lineBiPeriod || p.colCycle || 2000, phase = Math.abs(col - cx) * (p.lineBiPhaseStep || p.colDelay || 45) / cyc * 2 * Math.PI, v0 = (Math.sin(t / cyc * 2 * Math.PI - phase + Math.PI / 2) + 1) / 2; v = (p.min || .3) + ((p.max || .9) - (p.min || .3)) * v0; const z = matrixGradient(col, t, p.gradientPeriod || 3000); c = `rgb(${z.r},${z.g},${z.b})`; }
      else if (type === 'gradient_think') { const a = p.gradientThinkPeriod1 || p.period1 || 2900, b = p.gradientThinkPeriod2 || p.period2 || 1950, x = Math.sin(2 * Math.PI * t / a + col * (p.gradientThinkPhase1 || p.phase1 || 28) * Math.PI / 180), y = Math.sin(2 * Math.PI * t / b + col * (p.gradientThinkPhase2 || p.phase2 || -18) * Math.PI / 180 + Math.PI * .6); v = (p.min || .05) + ((p.max || .44) - (p.min || .05)) * (.5 + .5 * (x * .65 + y * .35)); const z = matrixGradient(col, t, p.gradientPeriod || 3000); c = `rgb(${z.r},${z.g},${z.b})`; }
      else if (type === 'gradient_speak' || type === 'speak') { const lo = p.speakMin || .15, hi = p.speakMax || .85, extent = lo + (hi - lo) * (.5 + .5 * Math.sin(t % (p.speakPeriod || 800) / (p.speakPeriod || 800) * 2 * Math.PI)), d = Math.abs(col - cx) / (W / 2); v = d <= extent ? .9 * (1 - d / extent * .3) : .05; if (type === 'gradient_speak') { const z = matrixGradient(col, t, p.gradientPeriod || 2000); c = `rgb(${z.r},${z.g},${z.b})`; } }
      else if (type === 'steady') v = p.val ?? .75;
      else v = .3 + .7 * ((Math.sin((t / 2000 + col * .1) * Math.PI * 2) + 1) / 2);
      ctx.globalAlpha = Math.max(0, Math.min(1, v));
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.arc(col * unit + size / 2, row * unit + size / 2, size / 2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore(); ctx.globalAlpha = 1;
  }

  /* ================= DOM ================= */
  function pixelMarkup(scene) {
    const color = colors[scene.color] || '#2D6EFF';
    if (selected.form === 'dot') return `<div><i class="pixel on" style="--fx-color:${color}"></i></div>`;
    if (selected.form === 'line') {
      const pixels = Array.from({ length: 8 }, () => `<i class="pixel on" style="--fx-color:${color}"></i>`).join('');
      return `<div class="pixel-line">${pixels}</div>`;
    }
    return `<canvas class="matrix-canvas" width="220" height="220" style="width:150px;height:150px;background:#05080E"></canvas>`;
  }

  function splitDesc(text, lang) {
    if (!text) return ['', ''];
    const mark = lang === 'en' ? '. ' : '。';
    const i = text.indexOf(mark);
    if (i < 0) return [text, ''];
    const cut = lang === 'en' ? i + 1 : i + 1;
    return [text.slice(0, cut).trim(), text.slice(cut).trim()];
  }

  function cardHTML(scene, lang) {
    const name = t([scene.name, scene.nameEn], lang);
    const description = t([scene.description, scene.descriptionEn], lang) || '';
    const notes = t([scene.notes || '', scene.notesEn || ''], lang);
    const colorHex = colors[scene.color] || '#2D6EFF';
    return `<article class="effect-card" data-id="${scene.id}">
      <div class="effect-preview">${pixelMarkup(scene)}</div>
      <div class="effect-body">
        <div class="flex justify-between items-start gap-3">
          <div>
            <h3 class="text-base font-semibold leading-6 mb-2 text-gray-900">${name}</h3>
            <p class="text-sm text-gray-600 leading-6">${splitDesc(description, lang)[0]}</p>
            ${splitDesc(description, lang)[1] ? `<p class="text-sm text-gray-600 leading-6 mt-1">${splitDesc(description, lang)[1]}</p>` : ''}
          </div>
          <button class="expand" aria-label="${lang === 'en' ? 'Expand details' : '展开详情'}" aria-expanded="false">
            <svg class="expand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
          </button>
        </div>
      </div>
      <div class="effect-detail">
        <div class="meta-grid">
          <div class="meta"><b>${lang === 'en' ? 'Industry' : '产业'}</b><span>${t(industryNames[selected.industry], lang)}</span></div>
          <div class="meta"><b>${lang === 'en' ? 'LED Form' : 'LED 形态'}</b><span>${t(formNames[selected.form], lang)}</span></div>
          <div class="meta"><b>${lang === 'en' ? 'Color' : '颜色'}</b><span class="inline-flex items-center gap-2"><i style="display:inline-block;width:8px;height:8px;min-width:8px;border-radius:50%;background:${scene.color === 'GRADIENT' ? '#FF0000' : colorHex}"></i>${scene.color === 'GRADIENT' ? (lang === 'en' ? 'Gradient' : '彩色渐变') : `${scene.color} · ${colorHex}`}</span></div>
          <div class="meta"><b>${lang === 'en' ? 'Rhythm' : '节奏'}</b><span>${scene.rhythm}</span></div>
          <div class="meta"><b>${lang === 'en' ? 'Effect Type' : '效果类型'}</b><span>${scene.rhythmType}</span></div>
          <div class="meta"><b>${lang === 'en' ? 'Parameters' : '参数'}</b><span>${scene.params || '—'}</span></div>
        </div>
        ${notes ? `<p class="text-sm text-gray-600 leading-6 mt-3">${notes}</p>` : ''}
        <div class="action-row">
          <button class="action primary copy">${lang === 'en' ? 'Copy Parameters' : '复制参数'}</button>
          <button class="action download">${lang === 'en' ? 'Download Code' : '下载代码'}</button>
        </div>
      </div>
    </article>`;
  }

  /* ===== 导出配置 ===== */
  function sceneConfig(scene) {
    return {
      id: scene.id,
      name: scene.name,
      nameEn: scene.nameEn,
      category: scene.category,
      display: scene.display,
      scene: scene.scene,
      color: scene.color,
      rhythm: scene.rhythm,
      rhythmType: scene.rhythmType,
      params: scene.params,
      description: scene.description,
      descriptionEn: scene.descriptionEn,
      notes: scene.notes,
      notesEn: scene.notesEn
    };
  }

  /* ===== 会被序列化进导出 HTML 的运行时（禁止引用外部变量） ===== */
    function standaloneRuntime() {
    var SCENE = window.__LIGHT_SCENE__;
    var COLORS = window.__LIGHT_COLORS__;
    var STOPS = window.__LIGHT_STOPS__;
    var form = SCENE.display;
    var frames = [];
    var stage = document.getElementById('stage');

    function P(raw) {
      var out = {};
      String(raw || '').split(',').forEach(function (part) {
        var i = part.indexOf(':');
        if (i < 0) return;
        var k = part.slice(0, i).trim();
        var v = part.slice(i + 1).trim();
        var n = Number(v);
        out[k] = isNaN(n) ? v : n;
      });
      return out;
    }

    function setL(led, v, c) {
      if (!led) return;
      var vv = Math.max(0, Math.min(1, v));
      if (vv > 0 && vv < 0.15) vv = 0.15;
      led.style.animation = 'none';
      led.style.opacity = String(vv);
      led.style.backgroundColor = c;
      led.style.boxShadow = 'none';
    }

    function grad(a, i, n) {
      var m = STOPS.length;
      var span = m - 1;
      var v = (i / Math.max(n - 1, 1)) * span + (a / (Math.PI * 2)) * m;
      v = ((v % m) + m) % m;
      var i0 = Math.floor(v) % m, i1 = (i0 + 1) % m, f = v - Math.floor(v);
      var A = STOPS[i0], B = STOPS[i1];
      return {
        r: Math.round(A[0] + (B[0] - A[0]) * f),
        g: Math.round(A[1] + (B[1] - A[1]) * f),
        b: Math.round(A[2] + (B[2] - A[2]) * f)
      };
    }

    function gradRGB(a, i, n) {
      var z = grad(a, i, n);
      return 'rgb(' + z.r + ',' + z.g + ',' + z.b + ')';
    }

    function build() {
      var color = COLORS[SCENE.color] || '#2D6EFF';
      if (form === 'dot') {
        stage.innerHTML = '<div><i class="pixel on" style="--fx-color:' + color + '"></i></div>';
      } else if (form === 'line') {
        var html = '';
        for (var i = 0; i < 8; i++) html += '<i class="pixel on" style="--fx-color:' + color + '"></i>';
        stage.innerHTML = '<div class="pixel-line">' + html + '</div>';
      } else {
        stage.innerHTML = '<canvas width="220" height="220" style="width:150px;height:150px;background:#05080E"></canvas>';
      }
    }

    function start() {
      frames.forEach(cancelAnimationFrame);
      frames = [];
      var p = P(SCENE.params);
      var base = COLORS[SCENE.color] || '#D4D3CC';
      var t0 = performance.now();
      var ty = SCENE.rhythmType;

      if (form === 'matrix') {
        var cv = stage.querySelector('canvas');
        if (!cv) return;
        var ctx = cv.getContext('2d');
        var W = 50, H = 50, size = 8, gap = 7, unit = size + gap, scale = 220 / (W * unit), cx = 25;
        var drawM = function (now) {
          var t = now - t0;
          ctx.fillStyle = '#05080E';
          ctx.fillRect(0, 0, 220, 220);
          ctx.save();
          ctx.scale(scale, scale);
          for (var row = 0; row < H; row++) {
            for (var col = 0; col < W; col++) {
              var v = 0.3, c = base;

              if (ty === 'center_pulse') {
                var dur = p.animationDuration || 1500, pause = p.loopPause || 500, qc = t % (dur + pause);
                if (qc >= dur) v = 1;
                else {
                  var fq = qc / dur, dc = Math.abs(col - 25) / 25;
                  v = fq <= dc ? 0 : Math.min(1, (fq - dc) / (1 - dc));
                  v = 1 - Math.cos(v * Math.PI / 2);
                }
              } else if (ty === 'shutdown_fade') {
                var total = p.totalDuration || 4000, pz = p.blackoutPause || 2000, qs = t % (total + pz);
                var fs = Math.min(1, qs / (total - pz)), ds = Math.abs(col - 25) / 25;
                if (qs >= total - pz) v = 0;
                else if (ds === 0) v = fs >= 1 ? 0 : 1;
                else if (fs >= 1 - ds) { var zs = Math.min(1, (fs - (1 - ds)) / ds); v = 1 - (1 - Math.cos(zs * Math.PI / 2)); }
                else v = 1;
              } else if (ty === 'wave_sweep') {
                var cyc = p.colCycle || 2000, dly = p.colDelay || 20;
                var phw = t / cyc * 2 * Math.PI - col * dly / cyc * 2 * Math.PI + Math.PI / 2;
                v = 0.3 + 0.7 * ((Math.sin(phw) + 1) / 2);
              } else if (ty === 'completed_flash') {
                var qf = t % 1700;
                v = (qf < 100 || (qf >= 250 && qf < 350)) ? 1 : 0.2;
              } else if (ty === 'slow_breath' || ty === 'matrix_monitor_breath') {
                var slowB = (ty === 'matrix_monitor_breath' && SCENE.id === 'leader_common_connecting') ? 2 : 1;
                var cyb = (p.breathPeriod || 4000) * slowB, fb = (t % cyb) / cyb;
                var bmn = p.breathBrightMin || 0.05, bmx = p.breathBrightMax || 0.6;
                v = fb <= 0.5 ? bmn + (bmx - bmn) * fb * 2 : bmx - (bmx - bmn) * (fb - 0.5) * 2;
              } else if (ty === 'slow_flash') {
                var onf = p.flashOnDuration || 2000, offf = p.flashOffDuration || 2000;
                v = t % (onf + offf) < onf ? (p.flashBrightMax || 1) : (p.flashBrightMin || 0.05);
              } else if (ty === 'wave_bidirectional') {
                var phb = Math.abs(col - 25) * (p.biWaveWidth || 20) / (p.biWaveCycle || 2000) * 2 * Math.PI;
                v = ((p.biBrightnessMin || 77) + ((p.biBrightnessMax || 255) - (p.biBrightnessMin || 77)) * (Math.sin(t / (p.biWaveCycle || 2000) * 2 * Math.PI - phb + Math.PI / 2) + 1) / 2) / 255;
              } else if (ty === 'matrix_connect_scan') {
                var qn = (t - col * 40) % 2000;
                if (qn < 0) qn += 2000;
                v = ((p.connectScanHeadBright || 255) - ((p.connectScanHeadBright || 255) - (p.connectScanBaseBright || 13)) * qn / 2000) / 255;
              } else if (ty === 'matrix_charge_fill') {
                var stp = (p.chargeTotalDuration || 1500) / 50;
                var qg = t % ((p.chargeTotalDuration || 1500) + 200), atc = col * stp;
                v = qg < atc ? 0.05 : qg >= atc + stp ? 1 : Math.pow((qg - atc) / stp, 2);
              } else if (ty === 'matrix_ai_input') {
                var cya = p.lineBiPeriod || 2000;
                var pha = Math.abs(col - cx) * (p.lineBiPhaseStep || 45) / cya * 2 * Math.PI;
                var va = (Math.sin(t / cya * 2 * Math.PI - pha + Math.PI / 2) + 1) / 2;
                v = (p.min || 0.05) + ((p.max || 1) - (p.min || 0.05)) * va;
                var za = grad(t / (p.gradientPeriod || 2500) * Math.PI * 2, col, 50);
                c = 'rgb(' + za.r + ',' + za.g + ',' + za.b + ')';
              } else if (ty === 'pendulum_wave') {
                var cyp = p.pendulumCycle || 2500;
                var rp = (t % cyp) / cyp;
                var posp = (rp < 0.5 ? rp * 2 : (1 - rp) * 2) * 50;
                var dp = Math.abs(col - posp), sgp = (p.pendulumWidth || 22) / 2;
                var lomin = p.pendulumBrightMin || 0.2, himax = p.pendulumBrightMax || 1;
                v = lomin + (himax - lomin) * Math.exp(-(dp * dp) / (2 * sgp * sgp));
                var zp = grad(t / (p.gradientPeriod || 3000) * Math.PI * 2, col, 50);
                c = 'rgb(' + zp.r + ',' + zp.g + ',' + zp.b + ')';
              } else if (ty === 'gradient_speak' || ty === 'speak') {
                var lo3 = p.speakMin || 0.15, hi3 = p.speakMax || 0.85;
                var sp3 = p.speakPeriod || 800;
                var ext3 = lo3 + (hi3 - lo3) * (0.5 + 0.5 * Math.sin((t % sp3) / sp3 * 2 * Math.PI));
                var dd3 = Math.abs(col - cx) / (W / 2);
                v = dd3 <= ext3 ? 0.9 * (1 - dd3 / ext3 * 0.3) : 0.05;
              } else {
                v = 0.3 + 0.7 * ((Math.sin((t / 2000 + col * 0.1) * Math.PI * 2) + 1) / 2);
              }

              ctx.globalAlpha = Math.max(0, Math.min(1, v));
              ctx.fillStyle = c;
              ctx.beginPath();
              ctx.arc(col * unit + size / 2, row * unit + size / 2, size / 2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          ctx.restore();
          ctx.globalAlpha = 1;
          frames.push(requestAnimationFrame(drawM));
        };
        frames.push(requestAnimationFrame(drawM));
        return;
      }

      var leds = [].slice.call(stage.querySelectorAll('.pixel.on'));
      var count = leds.length;
      var center = (count - 1) / 2;

      var tick = function (now) {
        var t = now - t0;
        for (var i = 0; i < count; i++) {
          var min = p.min == null ? 0.1 : p.min;
          var max = p.max == null ? 0.8 : p.max;
          var v = max, c = base;

          if (ty === 'center_split') {
            var q = t % 1200;
            if (q >= 1000) v = 1;
            else { var f = q / 1000, d = (Math.abs(i - center) - 0.5) / 3; v = f < d ? 0 : Math.min(1, (f - d) / (1 - d)); }
          } else if (ty === 'center_merge') {
            var q2 = t % 1400;
            if (q2 >= 1200) v = 0;
            else { var f2 = q2 / 1200, d2 = 1 - (Math.abs(i - center) - 0.5) / 3, h = (f2 - d2) / 0.4; v = Math.max(0, Math.min(1, 1 - h)); }
          } else if (ty === 'dot_power_on') {
            var a = p.fadeInDuration || 1500, h1 = p.holdDuration || 1000, q7 = t % (a + h1);
            v = q7 < a ? 0.5 - 0.5 * Math.cos(q7 / a * Math.PI / 2) : 1;
          } else if (ty === 'dot_power_off') {
            var a2 = p.fadeOutDuration || 1500, h2 = p.offDuration || 1000, q8 = t % (a2 + h2);
            v = q8 < a2 ? 0.5 + 0.5 * Math.cos(q8 / a2 * Math.PI / 2) : 0;
          } else if (ty === 'dot_ventilation') {
            var rise = p.ventRiseTime || 600, hold = p.ventHoldTime || 600, cyc2 = rise + hold, q9 = t % cyc2;
            v = q9 < rise ? min + (max - min) * (q9 / rise) : max;
          } else if (ty === 'sine') {
            v = min + (max - min) * (0.5 + 0.5 * Math.sin(2 * Math.PI * t / (p.period || 2000) + (p.phaseStep || 38) * Math.PI / 180 * i));
          } else if (ty === 'square') {
            v = t % ((p.on || 500) + (p.off || 400)) < (p.on || 500) ? max : min;
          } else if (ty === 'dflash') {
            var on = p.on || 100, gap = p.gap || 150, inter = p.inter || 1200, q3 = t % (on + gap + on + inter);
            v = (q3 < on || (q3 >= on + gap && q3 < on + gap + on)) ? max : min;
          } else if (ty === 'comet') {
            var pos = t / (p.step || 120) % count;
            var dd = (pos - i + count) % count;
            var b = p.base || 0.06, pk = p.peak || 0.88;
            v = dd > (p.tailLen || 4) ? b : b + (pk - b) * Math.exp(-dd * (p.decay || 1));
          } else if (ty === 'slow_flash') {
            var on2 = p.flashOnDuration || 2000, off2 = p.flashOffDuration || 2000;
            v = t % (on2 + off2) < on2 ? (p.flashBrightMax || 1) : (p.flashBrightMin || 0.05);
          } else if (ty === 'line_bidirectional') {
            var ph = (p.lineBiPhaseStep || 45) * Math.PI / 180 * Math.abs(i - center) * 2;
            v = min + (max - min) * (0.5 + 0.5 * Math.sin(2 * Math.PI * t / (p.lineBiPeriod || 2000) - ph));
          } else if (ty === 'charge_left') {
            var st = p.chargeStepDelay || 187, q4 = t % ((p.chargeTotalDuration || 1500) + 200), at = i * st;
            if (q4 < at) v = 0.05; else { var ff = Math.min(1, (q4 - at) / st); v = min + (max - min) * ff * ff; }
          } else if (ty === 'monitor_breath') {
            v = (p.min || 0.05) + ((p.max || 1) - (p.min || 0.05)) * (0.5 + 0.5 * Math.sin(2 * Math.PI * t / (p.period || 4000) - Math.PI / 2));
          } else if (ty === 'pendulum') {
            var pd = p.pendulumPeriod || 1600;
            var pp = (t % pd) / pd * 2;
            var mv = pp <= 1 ? pp : 2 - pp;
            var dd2 = Math.abs(i - mv * (count - 1));
            var w = p.pendulumWidth || 2.5;
            var lo2 = p.pendulumBrightMin || 0.2, hi2 = p.pendulumBrightMax || 1;
            v = lo2 + (hi2 - lo2) * Math.max(0, 1 - dd2 / w);
          } else if (ty === 'speak' || ty === 'gradient_speak') {
            var lo = p.speakMin || 0.15, hi = p.speakMax || 0.85;
            var ext = lo + (hi - lo) * (0.5 + 0.5 * Math.sin(t % (p.speakPeriod || 500) / (p.speakPeriod || 500) * 2 * Math.PI));
            var dist = Math.abs(i - center) / (count / 2);
            v = dist <= ext ? 0.9 * (1 - dist / ext * 0.3) : 0.05;
          } else if (ty === 'gradient_flow') {
            var ph3 = (p.lineBiPhaseStep || 45) * Math.PI / 180 * Math.abs(i - center) * 2;
            v = min + (max - min) * (0.5 + 0.5 * Math.sin(2 * Math.PI * t / (p.lineBiPeriod || 2000) - ph3));
          } else {
            v = min + (max - min) * (0.5 + 0.5 * Math.sin(2 * Math.PI * t / (p.period || 2000) + (p.phaseStep || 38) * Math.PI / 180 * i));
          }

          if (SCENE.color === 'GRADIENT') {
            c = gradRGB(t / (p.gradientPeriod || 2000) * Math.PI * 2, i, count);
          }

          setL(leds[i], v, c);
        }
        frames.push(requestAnimationFrame(tick));
      };
      frames.push(requestAnimationFrame(tick));
    }

    build();
    start();
  }

  /* ===== 生成可双击运行的独立 HTML ===== */
  function buildStandalone(scene, lang) {
    const cfg = sceneConfig(scene, lang);
    return '<!DOCTYPE html>\n' +
'<html lang="zh-CN">\n<head>\n<meta charset="UTF-8">\n<title>' + cfg.name + '</title>\n<style>\n' +
'body{margin:0;background:#0b0d10;color:#e8e8ea;font-family:system-ui,"Microsoft YaHei",sans-serif;display:flex;flex-direction:column;align-items:center;gap:18px;padding:36px}\n' +
'h1{font-size:18px;font-weight:600;margin:0}\n' +
'.meta{font-size:12px;color:#8a8f98;font-family:Consolas,monospace}\n' +
'#stage{background:#05080E;border:1px solid rgba(255,255,255,.08);border-radius:20px;min-height:190px;min-width:420px;display:flex;align-items:center;justify-content:center;padding:24px}\n' +
'.pixel{display:block;width:12px;height:12px;border-radius:50%;background:#12202D}\n' +
'.pixel-line{display:grid;grid-template-columns:repeat(8,12px);gap:8px}\n' +
'.tools{display:flex;gap:8px}\n' +
'.tools button{padding:7px 14px;border-radius:10px;border:1px solid #2a2e35;background:#14171c;color:#c9ced6;font-size:12px;cursor:pointer}\n' +
'.tools button.on{background:#FF904B;border-color:#FF904B;color:#111}\n' +
'</style>\n</head>\n<body>\n' +
'<h1>' + cfg.name + '</h1>\n' +
'<div class="meta">' + cfg.id + ' · ' + cfg.rhythmType + ' · ' + cfg.params + '</div>\n' +
'<div id="stage"></div>\n' +
'<script>\n' +
'window.__LIGHT_SCENE__ = ' + JSON.stringify(cfg) + ';\n' +
'window.__LIGHT_COLORS__ = ' + JSON.stringify(colors) + ';\n' +
'window.__LIGHT_STOPS__ = ' + JSON.stringify(STOPS) + ';\n' +
'(' + standaloneRuntime.toString() + ')();\n' +
'<\/script>\n</body>\n</html>';
  }

    /* ===== 三种形态的文案：名称 + 场景 + 动效 ===== */
  const DESC = {
    /* ---------- 线 ---------- */
    'line:leader_common_power_on': ['设备开机或检测到人。活力橙从中心向两侧展开，0% 到 100% 亮度按正弦曲线渐变，1500ms 周期。', 'Device powers on or detects presence. Brand orange expands from the center outward; brightness ramps 0%–100% on a sine curve over a 1500 ms cycle.'],
    'line:leader_common_power_off': ['设备关机。活力橙从两侧向中心收缩，100% 到 0% 亮度按正弦曲线渐变，1500ms 周期。', 'Device powers off. Brand orange contracts from both edges toward the center; brightness falls 100%–0% on a sine curve over a 1500 ms cycle.'],
    'line:leader_common_running': ['常规运行。正弦波从左到右流动，波长是灯条长度的 1/2，流光速度和呼吸周期与相位步参数相关。', 'Normal operation. A sine wave sweeps left to right; wavelength is half the strip, and flow speed follows the breathing period and phase step.'],
    'line:leader_common_running_slow': ['低功耗或静音模式。正弦波从左到右流动，波长是灯条长度的 1/2，流光速度和呼吸周期与相位步参数相关。根据实际光感微量调整。', 'Low power or silent mode. A sine wave sweeps left to right; wavelength is half the strip. Fine-tune slightly based on actual perceived brightness.'],
    'line:leader_common_running_fast': ['强力模式。正弦波从左到右流动，波长是灯条长度的 1/2，流光速度和呼吸周期与相位步参数相关。根据实际光感微量调整。', 'High power mode. A sine wave sweeps left to right; wavelength is half the strip. Fine-tune slightly based on actual perceived brightness.'],
    'line:leader_common_feature': ['功能卖点展示。正弦波从中间向两侧流动，波长是灯条的 1/2，流光速度和呼吸周期与相位步参数相关。', 'Feature highlight. A sine wave flows from the middle toward both ends; wavelength is half the strip, and flow speed follows the breathing period and phase step.'],
    'line:leader_common_completed': ['任务完成。蓝色，双闪，5% 暗 100ms、100% 亮，间隔 1200ms。', 'Task completed. Blue double flash: 100 ms at 5%, then full brightness, with a 1200 ms interval.'],
    'line:leader_common_standby': ['通电待机。白色，5% 到 100% 正弦波弱呼吸，周期 4 秒。', 'Powered standby. White, gentle sine breathing from 5% to 100% over a 4 s cycle.'],
    'line:leader_common_connecting': ['正在连接网络。20% 亮度基础上，全亮灯点流动扫描，步频 120ms。', 'Connecting to the network. On a 20% base level, a full-brightness point scans along the strip at 120 ms per step.'],
    'line:leader_common_charging': ['充电中。从左到右依次渐亮，直到全亮后循环，周期在 1500–2000ms。', 'Charging. The strip brightens left to right until fully lit, then repeats, with a 1500–2000 ms cycle.'],
    'line:leader_common_air_good': ['空气质量优良。绿色，5% 到 100% 正弦波弱呼吸，周期 4 秒。', 'Air quality good. Green, gentle sine breathing from 5% to 100% over a 4 s cycle.'],
    'line:leader_common_air_moderate': ['空气质量中等。橙色，5% 到 100% 正弦波弱呼吸，周期 4 秒。', 'Air quality moderate. Orange, gentle sine breathing from 5% to 100% over a 4 s cycle.'],
    'line:leader_common_air_poor': ['空气质量差。红色，5% 到 100% 正弦波弱呼吸，周期 4 秒。', 'Air quality poor. Red, gentle sine breathing from 5% to 100% over a 4 s cycle.'],
    'line:leader_common_notice': ['普通提醒。橙色，正弦波从左到右流动，波长是灯条的 1/2，流光速度和呼吸周期与相位步参数相关。', 'General notice. Orange sine wave sweeping left to right; wavelength is half the strip, and flow speed follows the breathing period and phase step.'],
    'line:leader_common_alarm': ['故障前兆。橙色，5% 暗 400ms、100% 亮 400ms 闪烁。', 'Pre-fault state. Orange alternating 400 ms at 5% and 400 ms at full brightness.'],
    'line:leader_common_fault': ['设备异常。5% 暗 200ms、100% 亮 200ms 闪烁。', 'Device fault. Alternating 200 ms at 5% and 200 ms at full brightness.'],
    'line:leader_common_ai_input': ['信息获取阶段。彩色渐变，正弦波流光从两侧向中心对称循环流动，波长是灯条的 1/2，流光速度由呼吸周期与相位步参数决定，建议周期 2 秒。', 'Information capture. Gradient sine wave flowing symmetrically from both ends toward the center; wavelength is half the strip, speed set by the breathing period and phase step, 2 s cycle recommended.'],
    'line:leader_common_ai_thinking': ['思考阶段。彩色渐变，钟摆流光，根据思考强弱周期 1–2.5 秒可选。', 'Thinking. Gradient pendulum flow; the cycle can be 1–2.5 s depending on thinking intensity.'],
    'line:leader_common_ai_output': ['输出阶段。彩色渐变，正弦波流光从中心向两侧对称循环流动，波长是灯条的 1/2，流光速度由呼吸周期与相位步参数决定，建议周期 2 秒。', 'Output. Gradient sine wave flowing symmetrically from the center outward; wavelength is half the strip, speed set by the breathing period and phase step, 2 s cycle recommended.'],
    'line:leader_common_voice_response': ['语音回答。向心收缩再离心扩张，幅度呼应声音音量和语气。', 'Voice response. Contracts toward the center then expands outward, with amplitude following volume and tone.'],

    /* ---------- 点 ---------- */
    'dot:leader_common_power_on': ['设备开机或检测到人。活力橙渐亮起至常亮 1500ms。', 'Device powers on or detects presence. Brand orange fades in to steady on over 1500 ms.'],
    'dot:leader_common_power_off': ['设备关机。活力橙渐灭至熄灭 1500ms。', 'Device powers off. Brand orange fades out to off over 1500 ms.'],
    'dot:leader_common_running': ['常规运行。蓝色，正弦波节奏呼吸，5% 到 100% 亮度变化，一周期 1200ms，多模式可选择橙、绿等色。', 'Normal operation. Blue sine breathing from 5% to 100%, 1200 ms per cycle; other modes may use orange or green.'],
    'dot:leader_common_running_slow': ['低功耗或静音模式。蓝色，正弦波节奏呼吸，5% 到 100% 亮度变化，一周期 1200ms。根据实际光感微量调整。', 'Low power or silent mode. Blue sine breathing from 5% to 100%, 1200 ms per cycle. Fine-tune slightly based on actual perceived brightness.'],
    'dot:leader_common_running_fast': ['强力模式。蓝色，正弦波节奏呼吸，5% 到 100% 亮度变化，一周期 1200ms。根据实际光感微量调整。', 'High power mode. Blue sine breathing from 5% to 100%, 1200 ms per cycle. Fine-tune slightly based on actual perceived brightness.'],
    'dot:leader_common_feature': ['功能卖点展示。渐亮突灭脉冲，渐亮 600ms、亮度保持 600ms，周期 1200ms。', 'Feature highlight. Rise-and-cut pulse: 600 ms rise, 600 ms hold, 1200 ms cycle.'],
    'dot:leader_common_completed': ['任务完成。蓝色，双闪，5% 暗 100ms、100% 亮，间隔 1200ms。', 'Task completed. Blue double flash: 100 ms at 5%, full brightness, 1200 ms interval.'],
    'dot:leader_common_standby': ['通电待机。白色，5% 到 100% 正弦波弱呼吸，周期 4 秒。', 'Powered standby. White, gentle sine breathing from 5% to 100% over a 4 s cycle.'],
    'dot:leader_common_connecting': ['正在连接网络。正弦波节奏呼吸，5% 到 100% 亮度变化，一周期 650ms。', 'Connecting to the network. Sine breathing from 5% to 100%, 650 ms per cycle.'],
    'dot:leader_common_charging': ['充电中。5% 暗 400ms、100% 亮 400ms 闪烁。', 'Charging. Alternating 400 ms at 5% and 400 ms at full brightness.'],
    'dot:leader_common_air_good': ['空气质量优良。绿色，5% 到 100% 正弦波弱呼吸，周期 4 秒。', 'Air quality good. Green gentle sine breathing, 5% to 100%, 4 s cycle.'],
    'dot:leader_common_air_moderate': ['空气质量中等。橙色，5% 到 100% 正弦波弱呼吸，周期 4 秒。', 'Air quality moderate. Orange gentle sine breathing, 5% to 100%, 4 s cycle.'],
    'dot:leader_common_air_poor': ['空气质量差。红色，5% 到 100% 正弦波弱呼吸，周期 4 秒。', 'Air quality poor. Red gentle sine breathing, 5% to 100%, 4 s cycle.'],
    'dot:leader_common_notice': ['普通提醒。橙色，正弦波节奏呼吸，5% 到 100% 亮度变化，一周期 1200ms。', 'General notice. Orange sine breathing from 5% to 100%, 1200 ms per cycle.'],
    'dot:leader_common_alarm': ['故障前兆。橙色，5% 暗 400ms、100% 亮 400ms 闪烁。', 'Pre-fault state. Orange alternating 400 ms at 5% and 400 ms at full brightness.'],
    'dot:leader_common_fault': ['设备异常。红色，5% 暗 200ms、100% 亮 200ms 闪烁。', 'Device fault. Red alternating 200 ms at 5% and 200 ms at full brightness.'],
    'dot:leader_common_ai_input': ['信息获取阶段。彩色渐变，渐亮突灭脉冲，渐亮 600ms、亮度保持 600ms，周期 1200ms。', 'Information capture. Gradient rise-and-cut pulse: 600 ms rise, 600 ms hold, 1200 ms cycle.'],
    'dot:leader_common_ai_thinking': ['思考阶段。彩色渐变，正弦快呼吸，思考强弱周期 600–1200ms 可选。', 'Thinking. Gradient fast sine breathing; cycle selectable from 600–1200 ms with thinking intensity.'],
    'dot:leader_common_ai_output': ['输出阶段。彩色渐变，渐亮突灭脉冲，渐亮 600ms、亮度保持 600ms，周期 1200ms。', 'Output. Gradient rise-and-cut pulse: 600 ms rise, 600 ms hold, 1200 ms cycle.'],
    'dot:leader_common_voice_response': ['语音回答。彩色渐变，渐亮突灭脉冲，渐亮 600ms、亮度保持 600ms，周期 1200ms。', 'Voice response. Gradient rise-and-cut pulse: 600 ms rise, 600 ms hold, 1200 ms cycle.'],

    /* ---------- 面 ---------- */
    'matrix:leader_common_power_on': ['设备开机或检测到人。活力橙从中心向两侧展开，0% 到 100% 亮度按正弦曲线渐变，1500ms 周期。', 'Device powers on or detects presence. Brand orange expands from the center outward; brightness ramps 0%–100% on a sine curve, 1500 ms cycle.'],
    'matrix:leader_common_power_off': ['设备关机。活力橙从两侧向中心收缩，100% 到 0% 亮度按正弦曲线渐变，1500ms 周期。', 'Device powers off. Brand orange contracts from both edges toward the center; brightness falls 100%–0% on a sine curve, 1500 ms cycle.'],
    'matrix:leader_common_running': ['常规运行。正弦波从左到右流动，波长是灯条长度的 1/2，流光速度和呼吸周期与相位步参数相关。', 'Normal operation. A sine wave sweeps left to right; wavelength is half the strip, speed follows the breathing period and phase step.'],
    'matrix:leader_common_running_slow': ['低功耗或静音模式。正弦波从左到右流动，波长是灯条长度的 1/2，流光速度和呼吸周期与相位步参数相关。根据实际光感微量调整。', 'Low power or silent mode. Sine wave sweeping left to right, half-strip wavelength. Fine-tune slightly based on actual perceived brightness.'],
    'matrix:leader_common_running_fast': ['强力模式。正弦波从左到右流动，波长是灯条长度的 1/2，流光速度和呼吸周期与相位步参数相关。根据实际光感微量调整。', 'High power mode. Sine wave sweeping left to right, half-strip wavelength. Fine-tune slightly based on actual perceived brightness.'],
    'matrix:leader_common_feature': ['功能卖点展示。正弦波从中间向两侧流动，波长是灯条的 1/2，流光速度和呼吸周期与相位步参数相关，建议周期 2000ms。', 'Feature highlight. A sine wave flows from the middle toward both ends; wavelength is half the strip, 2000 ms cycle recommended.'],
    'matrix:leader_common_completed': ['任务完成。蓝色，双闪，5% 暗 100ms、100% 亮，间隔 1200ms。', 'Task completed. Blue double flash: 100 ms at 5%, full brightness, 1200 ms interval.'],
    'matrix:leader_common_standby': ['通电待机。白色，5% 到 100% 正弦波弱呼吸，周期 4 秒。', 'Powered standby. White gentle sine breathing, 5% to 100%, 4 s cycle.'],
    'matrix:leader_common_connecting': ['正在连接网络。正弦波节奏呼吸，5% 到 100% 亮度变化，一周期 650ms。', 'Connecting to the network. Sine breathing from 5% to 100%, 650 ms per cycle.'],
    'matrix:leader_common_charging': ['充电中。从左到右依次渐亮，直到全亮后循环，周期在 1500–2000ms。', 'Charging. Brightens left to right until fully lit, then repeats, 1500–2000 ms cycle.'],
    'matrix:leader_common_air_good': ['空气质量优良。绿色，5% 到 100% 正弦波弱呼吸，周期 4 秒。', 'Air quality good. Green gentle sine breathing, 5% to 100%, 4 s cycle.'],
    'matrix:leader_common_air_moderate': ['空气质量中等。橙色，5% 到 100% 正弦波弱呼吸，周期 4 秒。', 'Air quality moderate. Orange gentle sine breathing, 5% to 100%, 4 s cycle.'],
    'matrix:leader_common_air_poor': ['空气质量差。红色，5% 到 100% 正弦波弱呼吸，周期 4 秒。', 'Air quality poor. Red gentle sine breathing, 5% to 100%, 4 s cycle.'],
    'matrix:leader_common_notice': ['普通提醒。橙色，正弦波从左到右流动，波长是灯条的 1/2，流光速度和呼吸周期与相位步参数相关。', 'General notice. Orange sine wave sweeping left to right; half-strip wavelength, speed follows the breathing period and phase step.'],
    'matrix:leader_common_alarm': ['故障前兆。橙色，5% 暗 400ms、100% 亮 400ms 闪烁。', 'Pre-fault state. Orange alternating 400 ms at 5% and 400 ms at full brightness.'],
    'matrix:leader_common_fault': ['设备异常。5% 暗 200ms、100% 亮 200ms 闪烁。', 'Device fault. Alternating 200 ms at 5% and 200 ms at full brightness.'],
    'matrix:leader_common_ai_input': ['信息获取阶段。彩色渐变，正弦波流光从两侧向中心对称循环流动，波长是灯条的 1/2，流光速度由呼吸周期与相位步参数决定，建议周期 2 秒。', 'Information capture. Gradient sine wave flowing from both ends toward the center; half-strip wavelength, 2 s cycle recommended.'],
    'matrix:leader_common_ai_thinking': ['思考阶段。彩色渐变，钟摆流光，根据思考强弱周期 1–2.5 秒可选。', 'Thinking. Gradient pendulum flow; cycle selectable 1–2.5 s with thinking intensity.'],
    'matrix:leader_common_ai_output': ['输出阶段。彩色渐变，正弦波流光从中心向两侧对称循环流动，波长是灯条的 1/2，流光速度由呼吸周期与相位步参数决定，建议周期 2 秒。', 'Output. Gradient sine wave flowing from the center outward; half-strip wavelength, 2 s cycle recommended.'],
    'matrix:leader_common_voice_response': ['语音回答。向心收缩再离心扩张，幅度呼应声音音量和语气。', 'Voice response. Contracts toward the center then expands, amplitude following volume and tone.']
  };


  /* ===== 点 / 面 形态：从线型场景派生，只替换 rhythmType 与 params ===== */
  const DOT_MAP = {
    'leader_common_power_on':       ['dot_power_on', 'fadeInDuration:1500,holdDuration:1e3'],
    'leader_common_power_off':      ['dot_power_off', 'fadeOutDuration:1500,offDuration:1e3'],
    'leader_common_running':        ['sine', 'min:.2,max:1,period:1300'],
    'leader_common_running_slow':   ['sine', 'min:.2,max:1,period:2600'],
    'leader_common_running_fast':   ['sine', 'min:.2,max:1,period:650'],
    'leader_common_feature':        ['dot_ventilation', 'ventRiseTime:800,ventHoldTime:400,min:.2,max:1'],
    'leader_common_completed':      ['dflash', 'on:100,gap:150,inter:1200'],
    'leader_common_standby':        ['sine', 'min:.2,max:1,period:4000'],
    'leader_common_connecting':     ['sine', 'min:.05,max:1,period:650', '正弦波节奏呼吸，亮度 5%–100%，一周期 650ms。', 'Sine breathing from 5% to 100% brightness, 650 ms per cycle.'],
    'leader_common_charging':       ['square', 'on:400,off:400,min:.05,max:1'],
    'leader_common_air_good':       ['sine', 'min:.05,max:1,period:4000'],
    'leader_common_air_moderate':   ['sine', 'min:.05,max:1,period:4000'],
    'leader_common_air_poor':       ['sine', 'min:.05,max:1,period:4000'],
    'leader_common_notice':         ['sine', 'min:.05,max:1,period:1200'],
    'leader_common_alarm':          ['square', 'on:500,off:400,min:.2,max:1'],
    'leader_common_fault':          ['square', 'on:180,off:180,min:.2,max:1'],
    'leader_common_ai_input':       ['dot_ventilation', 'ventRiseTime:600,ventHoldTime:600,min:.05,max:1'],
    'leader_common_ai_thinking':    ['sine', 'min:.05,max:1,period:1200'],
    'leader_common_ai_output':      ['dot_ventilation', 'ventRiseTime:600,ventHoldTime:600,min:.05,max:1'],
    'leader_common_voice_response': ['dot_ventilation', 'ventRiseTime:600,ventHoldTime:600,min:.05,max:1']
  };

  const MATRIX_MAP = {
    'leader_common_power_on':       ['center_pulse', 'animationDuration:1500,loopPause:500,loopCount:3,brightnessMin:.2,brightnessMax:1'],
    'leader_common_power_off':      ['shutdown_fade', 'totalDuration:4e3,blackoutPause:2e3,fadeColDelay:100,brightnessMin:.2,brightnessMax:1'],
    'leader_common_running':        ['wave_sweep', 'colCycle:2e3,colDelay:20'],
    'leader_common_running_slow':   ['wave_sweep', 'colCycle:4e3,colDelay:40'],
    'leader_common_running_fast':   ['wave_sweep', 'colCycle:1e3,colDelay:10'],
    'leader_common_feature':        ['wave_bidirectional', 'biWaveCycle:2e3,biWaveWidth:80,biBrightnessMin:13,biBrightnessMax:255'],
    'leader_common_completed':      ['completed_flash', ''],
    'leader_common_standby':        ['slow_breath', 'breathPeriod:4e3,breathBrightMin:.05,breathBrightMax:.6'],
    'leader_common_connecting':     ['matrix_monitor_breath', 'breathPeriod:650,breathBrightMin:.05,breathBrightMax:1', '正弦波节奏呼吸，亮度 5%–100%，一周期 650ms。', 'Sine breathing from 5% to 100% brightness, 650 ms per cycle.'],
    'leader_common_charging':       ['matrix_charge_fill', 'chargeTotalDuration:1500'],
    'leader_common_air_good':       ['matrix_monitor_breath', 'breathPeriod:4e3,breathBrightMin:.05,breathBrightMax:.8'],
    'leader_common_air_moderate':   ['matrix_monitor_breath', 'breathPeriod:4e3,breathBrightMin:.05,breathBrightMax:.8'],
    'leader_common_air_poor':       ['matrix_monitor_breath', 'breathPeriod:4e3,breathBrightMin:.05,breathBrightMax:.8'],
    'leader_common_notice':         ['wave_sweep', 'colCycle:2e3,colDelay:20'],
    'leader_common_alarm':          ['slow_flash', 'flashOnDuration:800,flashOffDuration:800,flashBrightMin:.05,flashBrightMax:1'],
    'leader_common_fault':          ['slow_flash', 'flashOnDuration:180,flashOffDuration:180,flashBrightMin:.05,flashBrightMax:1'],
    'leader_common_ai_input':       ['matrix_ai_input', 'lineBiPeriod:2e3,lineBiPhaseStep:-45,gradientPeriod:2500'],
    'leader_common_ai_thinking':    ['pendulum_wave', 'pendulumCycle:1600,pendulumWidth:22,gradientPeriod:3000'],
    'leader_common_ai_output':      ['matrix_ai_input', 'lineBiPeriod:2e3,lineBiPhaseStep:45,gradientPeriod:2000'],
    'leader_common_voice_response': ['gradient_speak', 'speakPeriod:450,speakMin:.15,speakMax:.9,gradientPeriod:2000']
  };

  function sceneList(form) {
    const lineScenes = LIGHTING_SCENES.filter(s => s.display === 'line' && s.category === selected.industry);
    let list;
    if (form === 'line') {
      list = lineScenes.map(s => Object.assign({}, s));
    } else {
      const map = form === 'dot' ? DOT_MAP : MATRIX_MAP;
      list = [];
      lineScenes.forEach(s => {
        const m = map[s.id];
        if (!m) return;
        const patch = { display: form, rhythm: m[0].toUpperCase(), rhythmType: m[0], params: m[1] };
        if (m[2]) { patch.description = m[2]; patch.descriptionEn = m[3]; }
        list.push(Object.assign({}, s, patch));
      });
    }
    list.forEach(s => {
      const d = DESC[form + ':' + s.id];
      if (d) { s.description = d[0]; s.descriptionEn = d[1]; }
    });
    return list;
  }

  let visibleScenes = [];

  function render() {
    specialFrames.forEach(cancelAnimationFrame);
    specialFrames = [];
    const lang = getLang();
    const root = document.getElementById('effects-root');
    visibleScenes = sceneList(selected.form);
    root.innerHTML = groupMeta.map(([key, titlePair, introPair]) => {
      const scenes = visibleScenes.filter(s => s.scene === key);
      const count = lang === 'en' ? `${scenes.length} scenes` : `${scenes.length} 个场景`;
      const body = scenes.length
        ? `<div class="effect-grid">${scenes.map(s => cardHTML(s, lang)).join('')}</div>`
        : `<div class="mt-5 rounded-2xl border border-dashed border-gray-300 p-8 text-center text-sm text-gray-500">${lang === 'en' ? 'No scenes available for this industry and LED form.' : '该产业与 LED 形态暂无此类场景'}</div>`;
      return `<section class="glass-panel p-6 md:p-10 mb-8">
        <div class="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 class="text-2xl font-bold mb-3 text-gray-900">${t(titlePair, lang)}</h2>
            <p class="text-sm text-gray-600 leading-6">${t(introPair, lang)}</p>
          </div>
          <span class="text-xs text-gray-500">${count}</span>
        </div>
        ${body}
      </section>`;
    }).join('');
    requestAnimationFrame(() => {
      document.querySelectorAll('.effect-card').forEach(card => {
        const scene = visibleScenes.find(s => s.id === card.dataset.id);
        if (scene) animateScene(card, scene);
      });
    });
  }

  document.querySelectorAll('[data-selector]').forEach(group => {
    group.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn) return;
      group.querySelectorAll('button').forEach(x => x.classList.toggle('active', x === btn));
      selected[group.dataset.selector] = btn.dataset.value;
      render();
    });
  });

  document.getElementById('effects-root').addEventListener('click', async e => {
    const card = e.target.closest('.effect-card');
    if (!card) return;
    const scene = visibleScenes.find(s => s.id === card.dataset.id);
    const lang = getLang();

    const expand = e.target.closest('.expand');
    if (expand) {
      card.classList.toggle('open');
      expand.setAttribute('aria-expanded', String(card.classList.contains('open')));
      return;
    }

    const copyBtn = e.target.closest('.copy');
    if (copyBtn) {
      try {
        await navigator.clipboard.writeText(JSON.stringify(sceneConfig(scene), null, 2));
        copyBtn.textContent = lang === 'en' ? 'Copied' : '已复制';
        setTimeout(() => { copyBtn.textContent = lang === 'en' ? 'Copy Parameters' : '复制参数'; }, 1200);
      } catch (err) { console.error('[lighting] 复制失败', err); }
      return;
    }

    if (e.target.closest('.download')) {
      try {
        const html = buildStandalone(scene, getLang());
        const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `leader-light-${scene.id}.html`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 500);
      } catch (err) {
        console.error('[lighting] 导出失败', err);
        alert('导出失败：' + err.message);
      }
    }
  });

  render();
  document.addEventListener('leader-language-change', render);
})();
