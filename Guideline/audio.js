(() => {
  const BASE = 'leader-assets/audio/';

  const FILE = {
    power:     '1 上电.wav',
    on:        '2 开机.wav',
    off:       '3 关机.wav',
    invalid:   '4 无效点触（双音）.wav',
    valid:     '5 有效点触-双音.wav',
    knobUp:    '6 旋钮正旋滑控上行.wav',
    knobDown:  '7 旋钮反旋滑控下行.wav',
    startPause:'8 程序启动、暂停.wav',
    lock:      '9 门锁上锁提示音.wav',
    unlock:    '10 门锁解锁提示音.wav',
    success:   '11 操作成功提醒音.wav',
    fail:      '12 操作失败提醒音.wav',
    screenOn:  '13 解锁、亮屏.wav',
    screenOff: '14 锁定、息屏.wav',
    complete:  '15 程序完成提醒音.wav',
    message:   '16 新消息提醒音.wav',
    alarmClock:'17 闹钟.wav',
    emergency: '18 紧急情况提醒音.wav',
  };

  /* ===== Leader 单音白键（15 个） ===== */
  const whiteKeys = {
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    F5: 698.46,
    G5: 783.99,
    A5: 880,
    B5: 987.77,
    C6: 1046.5,
    D6: 1174.66,
    E6: 1318.51,
    F6: 1396.9,
    G6: 1568,
    A6: 1760,
    B6: 1979.5,
    C7: 2093,
  };

  /* ===== Leader 单音黑键（11 个） ===== */
  const blackKeys = {
    '#C5': 554.37,
    '#D5': 622.25,
    '#F5': 739.99,
    '#G5': 830.61,
    '#A5': 932.33,
    '#C6': 1108.7,
    '#D6': 1244.5,
    '#E6': 1396.9,
    '#F6': 1480,
    '#G6': 1661.2,
    '#A6': 1864.7,
  };

  const frequencies = { ...whiteKeys, ...blackKeys };

  const seq = (codes, duration) => codes.split(' ').map((code, index) => ({
    code,
    hz: frequencies[code],
    ms: Array.isArray(duration) ? duration[index] : duration,
  }));

  /* ===== 标准频谱：按 Leader 图录入 ===== */
  const S = {
    power:     seq('C6 G6', [100, 100]),

    on:        seq('C6 C6 D6 E6 F6 G6 A6 B6 C7',
                   [280, 90, 280, 90, 280, 90, 280, 90, 140]),

    off:       seq('C7 C7 B6 A6 G6 F6 E6 D6 C6',
                   [280, 90, 280, 90, 280, 90, 280, 90, 140]),

    valid:     seq('C6', 170),

    invalid:   seq('C6 C6', [170, 170]),

    knobUp:    seq('C5 #C5 D5 #D5 E5 F5 #F5 G5 #G5 A5 #A5 B5 C6', 240),

    knobDown:  seq('C6 B5 #A5 A5 #G5 G5 #F5 F5 E5 #D5 D5 #C5 C5', 240),

    startPause: seq('C6 #D6', [80, 100]),

    lock:      seq('C6 D6 G6', [80, 80, 120]),

    unlock:    seq('G6 F6 C6', [80, 80, 120]),

    success:   seq('C6 C6', [100, 140]),

    fail:      seq('C6 C7 C6', [100, 100, 140]),

    screenOff: seq('C6 #D6 C6', [80, 80, 100]),

    screenOn:  seq('C6 #D6 C6', [80, 80, 100]),

    complete:  seq('C6 C6 F6 E6 D6 C6 B5 A6 C6 F6 E6 D6 C6 D6 E6 C6 A6 G6 C7',
                   [280, 90, 280, 90, 280, 90, 280, 90, 280, 90, 280, 90,
                    280, 90, 280, 90, 280, 90, 800]),

    message:   seq('C5 E5 C6 A5 #A5 C6', [250, 500, 300, 100, 450, 200]),

    alarmClock: seq('G5 E6 G5 C6 G5 E6 G5 C6', [350, 200, 200, 350, 350, 200, 200, 350]),

    emergency: [
      ...seq('B6 A6 B6 A6', [90, 90, 90, 160]),
      { code: 'REST', hz: null, ms: 450 },          /* 停止 450ms */
      ...seq('B6 A6 B6 A6', [90, 90, 90, 160]),
    ],
  };

  const groups = [
    {
      title: ['基础状态反馈音', 'Basic Status'],
      sounds: [
        { file: FILE.power, spectrum: S.power, title: ['上电音', 'Power Connected'],
          desc: ['产品接通电源时播放，提示设备已上电。', 'Plays when the appliance is connected to power.'] },
        { file: FILE.on, spectrum: S.on, title: ['开机音', 'Power On'],
          desc: ['按下电源键并成功开机时播放，提示设备已开启。', 'Confirms that pressing the power button has turned the appliance on.'] },
        { file: FILE.off, spectrum: S.off, title: ['关机音', 'Power Off'],
          desc: ['按下电源键并关闭设备时播放，确认关机。', 'Confirms that pressing the power button has turned the appliance off.'] },
      ],
    },
    {
      title: ['操作交互反馈音', 'Interaction Feedback'],
      sounds: [
        { file: FILE.valid, spectrum: S.valid, title: ['有效点触', 'Valid Touch'],
          desc: ['触碰可操作区域时播放，确认设备已接收输入。', 'Confirms that the appliance has received a touch in an interactive area.'] },
        { file: FILE.invalid, spectrum: S.invalid, title: ['无效点触', 'Invalid Touch'],
          desc: ['触碰不可操作区域时播放，提示当前输入无效。', 'Signals a touch in an inactive area.'] },
        { file: FILE.knobUp, spectrum: S.knobUp, title: ['旋钮正旋／参数上滑', 'Knob Forward / Swipe Up'],
          desc: ['正向旋转旋钮或向上滑动调参时播放，以升调反馈调节方向。', 'A rising tone accompanies forward knob rotation or an upward swipe to adjust a setting.'] },
        { file: FILE.knobDown, spectrum: S.knobDown, title: ['旋钮反旋／参数下滑', 'Knob Reverse / Swipe Down'],
          desc: ['反向旋转旋钮或向下滑动调参时播放，以降调反馈调节方向。', 'A falling tone accompanies reverse knob rotation or a downward swipe to adjust a setting.'] },
        { file: FILE.startPause, spectrum: S.startPause, title: ['程序启动／暂停', 'Program Start / Pause'],
          desc: ['程序开始运行或进入暂停状态时播放，启动与暂停共用同一音效。', 'Plays when a program starts or pauses; a single tone covers both states.'] },
        { file: FILE.lock, spectrum: S.lock, title: ['门锁上锁', 'Door Locked'],
          desc: ['设备门锁锁定时播放。', 'Confirms that the door has locked.'] },
        { file: FILE.unlock, spectrum: S.unlock, title: ['门锁解锁', 'Door Unlocked'],
          desc: ['设备门锁解除时播放。', 'Confirms that the door has unlocked.'] },
        { file: FILE.success, spectrum: S.success, title: ['操作成功', 'Operation Succeeded'],
          desc: ['配网、收藏或预约等操作完成时播放，配合成功提示。', 'Accompanies a success message after setup, saving a favorite, or scheduling.'] },
        { file: FILE.fail, spectrum: S.fail, title: ['操作失败', 'Operation Failed'],
          desc: ['配网、购买或检测等操作失败时播放，配合失败提示。', 'Accompanies a failure message when setup, a purchase, or a check fails.'] },
        { file: FILE.screenOff, spectrum: S.screenOff, title: ['锁屏／息屏', 'Screen Lock / Sleep'],
          desc: ['设备锁定或屏幕自动熄灭时播放。', 'Plays when the appliance locks or the screen goes to sleep.'] },
        { file: FILE.screenOn, spectrum: S.screenOn, title: ['解锁／亮屏', 'Screen Unlock / Wake'],
          desc: ['设备解锁或屏幕自动点亮时播放。', 'Plays when the appliance unlocks or the screen wakes.'] },
      ],
    },
    {
      title: ['运行状态反馈音', 'Program Status'],
      sounds: [
        { file: FILE.complete, spectrum: S.complete, title: ['程序完成', 'Program Complete'],
          desc: ['整项程序运行结束时播放，提示用户查看运行结果。', 'Plays at the end of a program and prompts the user to check the result.'] },
      ],
    },
    {
      title: ['系统提醒或警告反馈音', 'Notifications and Alerts'],
      sounds: [
        { file: FILE.message, spectrum: S.message, title: ['新消息', 'New Message'],
          desc: ['收到系统推送或新消息时播放，提示用户查看。', 'Draws attention to a new message or system notification.'] },
        { file: FILE.alarmClock, spectrum: S.alarmClock, title: ['闹钟', 'Alarm Clock'],
          desc: ['到达用户设置的提醒时间时播放。', 'Plays when the time set by the user arrives.'] },
        { file: FILE.emergency, spectrum: S.emergency, title: ['报警', 'Warning'],
          desc: ['设备发生异常或出现需要关注的情况时播放。', 'Draws attention to an abnormal condition or a situation that requires attention.'] },
      ],
    },
  ];

  const flatSounds = groups.flatMap(g => g.sounds);

  const getLang = () => localStorage.getItem('leader-guideline-language') || localStorage.getItem('haier-guideline-language') || 'zh';
  const t = (pair, lang) => (lang === 'en' ? pair[1] : pair[0]);
  const url = sound => BASE + encodeURIComponent(sound.file);

  const labels = {
    zh: { play:'试听', stop:'停止', download:'下载 WAV', preparing:'正在准备…',
          downloadError:'下载失败，请重试', playError:'无法播放，请重试',
          copy:'复制频谱', copied:'已复制', copyError:'复制失败，请重试',
          sequence:'频谱', rest:'停止',
          copiedHeader:'序号\t音符代码\t频率 (Hz)\t时长 (ms)' },
    en: { play:'Preview', stop:'Stop', download:'Download WAV', preparing:'Preparing…',
          downloadError:'Download failed. Try again.', playError:'Playback failed. Try again.',
          copy:'Copy sequence', copied:'Copied', copyError:'Copy failed. Try again.',
          sequence:'Tone sequence', rest:'Rest',
          copiedHeader:'No.\tNote code\tFrequency (Hz)\tDuration (ms)' },
  };

  const icons = {
    play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" stroke="none"/>',
    download: '<path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  };
  const action = (icon, label) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[icon]}</svg><span>${label}</span>`;

  const status = document.getElementById('audio-status');
  const player = new Audio();
  player.preload = 'none';
  let currentButton = null;
  let currentSound = null;

  const codeLabel = (code, lang) => (code === 'REST' ? labels[lang].rest : code);

  function speakerCard(sound, index, lang) {
    const L = labels[lang];
    const title = t(sound.title, lang);
    return `<article class="audio-card">
      <div>
        <h3 class="audio-card-title">${title}</h3>
        <p class="audio-card-description mt-2 text-sm leading-6">${t(sound.desc, lang)}</p>
      </div>
      <div class="audio-card-actions">
        <button type="button" class="audio-action audio-action-play" data-index="${index}" aria-label="${L.play} · ${title}">${action('play', L.play)}</button>
        <button type="button" class="audio-action" data-download="${index}" aria-label="${L.download} · ${title}">${action('download', L.download)}</button>
      </div>
    </article>`;
  }

  function buzzerCard(sound, index, lang) {
    const L = labels[lang];
    const title = t(sound.title, lang);
    const tones = sound.spectrum.map(({ code, ms }) =>
      `<li class="audio-tone"><strong>${codeLabel(code, lang)}</strong><span>${ms} ms</span></li>`
    ).join('');
    return `<article class="audio-card">
      <div>
        <h3 class="audio-card-title">${title}</h3>
        <p class="audio-card-description mt-2 text-sm leading-6">${t(sound.desc, lang)}</p>
      </div>
      <ol class="audio-tone-sequence" role="list" aria-label="${L.sequence} · ${title}">${tones}</ol>
      <div class="audio-card-actions">
        <button type="button" class="audio-action" data-copy="${index}" aria-label="${L.copy} · ${title}">${action('copy', L.copy)}</button>
      </div>
    </article>`;
  }

  function renderLibrary(targetId, lang) {
    const isBuzzer = targetId === 'buzzer-library';
    document.getElementById(targetId).innerHTML = groups.map(group => `
      <section class="glass-panel p-5 sm:p-6 md:p-8 mb-6">
        <h2 class="text-xl font-bold mb-4 text-gray-900">${t(group.title, lang)}</h2>
        <div class="audio-card-grid">${group.sounds.map(s => {
          const index = flatSounds.indexOf(s);
          return isBuzzer ? buzzerCard(s, index, lang) : speakerCard(s, index, lang);
        }).join('')}</div>
      </section>
    `).join('');
  }

  /* ===== 频率对照表：白键 15 行、黑键 11 行，右侧不足留空 ===== */
  function renderFrequencyTable() {
    const white = Object.entries(whiteKeys);
    const black = Object.entries(blackKeys);
    const rows = Math.max(white.length, black.length);
    document.getElementById('audio-frequency-reference').innerHTML =
      Array.from({ length: rows }, (_, i) => {
        const [wc = '', wh = ''] = white[i] || [];
        const [bc = '', bh = ''] = black[i] || [];
        return `<tr>
          <td class="font-semibold text-gray-900">${wc}</td><td>${wh}</td>
          <td class="font-semibold text-gray-900">${bc}</td><td>${bh}</td>
        </tr>`;
      }).join('');
  }

  function updateButton(button, icon, label, title) {
    button.innerHTML = action(icon, label);
    button.setAttribute('aria-label', `${label} · ${title}`);
  }

  function resetPreview() {
    if (!currentButton) return;
    const lang = getLang();
    updateButton(currentButton, 'play', labels[lang].play, t(currentSound.title, lang));
    currentButton = null;
    currentSound = null;
  }

  /* ===== Tab 切换 ===== */
  const tabs = [...document.querySelectorAll('.audio-tab')];
  function selectTab(selected) {
    tabs.forEach(tab => {
      const active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      if (panel) panel.hidden = !active;
    });
    if (selected.id === 'buzzer-tab') player.pause();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', event => {
      let nextTab;
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') nextTab = tabs[1 - index];
      else if (event.key === 'Home') nextTab = tabs[0];
      else if (event.key === 'End') nextTab = tabs[tabs.length - 1];
      else return;
      event.preventDefault();
      selectTab(nextTab);
      nextTab.focus();
    });
  });

  /* ===== 播放 ===== */
  player.addEventListener('ended', resetPreview);
  player.addEventListener('pause', () => { if (player.paused) resetPreview(); });
  player.addEventListener('error', () => {
    if (!currentButton) return;
    const lang = getLang();
    console.error('[audio] 播放失败：', currentSound && currentSound.file, player.error && player.error.code);
    status.textContent = labels[lang].playError;
    updateButton(currentButton, 'play', labels[lang].playError, t(currentSound.title, lang));
    currentButton = null;
    currentSound = null;
  });

  document.getElementById('speaker-library').addEventListener('click', async event => {
    const lang = getLang();

    const downloadBtn = event.target.closest('[data-download]');
    if (downloadBtn) {
      await downloadSound(downloadBtn, flatSounds[downloadBtn.dataset.download], lang);
      return;
    }

    const button = event.target.closest('[data-index]');
    if (!button) return;
    const sound = flatSounds[button.dataset.index];
    const title = t(sound.title, lang);

    if (button === currentButton) {
      player.pause();
      resetPreview();
      return;
    }

    resetPreview();
    player.src = url(sound);
    currentButton = button;
    currentSound = sound;
    updateButton(button, 'stop', labels[lang].stop, title);
    try {
      await player.play();
    } catch (error) {
      console.error('[audio] 播放失败：', url(sound), error);
      resetPreview();
      status.textContent = labels[lang].playError;
    }
  });

  /* ===== 复制频谱 ===== */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const field = document.createElement('textarea');
      field.value = text;
      field.readOnly = true;
      field.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
      document.body.append(field);
      field.select();
      try {
        return document.execCommand('copy');
      } catch {
        return false;
      } finally {
        field.remove();
      }
    }
  }

  const copyTimers = new WeakMap();
  document.getElementById('buzzer-library').addEventListener('click', async event => {
    const button = event.target.closest('[data-copy]');
    if (!button) return;
    const lang = getLang();
    const L = labels[lang];
    const sound = flatSounds[button.dataset.copy];
    const title = t(sound.title, lang);
    const rows = sound.spectrum.map(({ code, hz, ms }, index) =>
      [index + 1, codeLabel(code, lang), hz == null ? '' : hz, ms].join('\t')
    );
    const copied = await copyText([L.copiedHeader, ...rows].join('\n'));
    const message = copied ? L.copied : L.copyError;
    status.textContent = `${message} · ${title}`;
    updateButton(button, 'copy', message, title);
    clearTimeout(copyTimers.get(button));
    copyTimers.set(button, setTimeout(() => updateButton(button, 'copy', labels[getLang()].copy, title), 2400));
  });

  /* ===== 取音频字节：http 走 fetch；file:// 走 audio-b64.js ===== */
  async function loadWavBlob(sound) {
    if (location.protocol !== 'file:') {
      const response = await fetch(url(sound));
      if (!response.ok) throw new Error('WAV 请求失败 ' + response.status);
      return response.blob();
    }
    const base64 = window.__LEADER_AUDIO_B64 && window.__LEADER_AUDIO_B64[sound.file];
    if (!base64) throw new Error('缺少音频数据: ' + sound.file);
    return new Blob([Uint8Array.from(atob(base64), c => c.charCodeAt(0))], { type: 'audio/wav' });
  }

  async function downloadSound(button, sound, lang) {
    const L = labels[lang];
    const title = t(sound.title, lang);
    button.disabled = true;
    updateButton(button, 'download', L.preparing, title);
    try {
      const objectUrl = URL.createObjectURL(await loadWavBlob(sound));
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = sound.file;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
      updateButton(button, 'download', L.download, title);
    } catch (error) {
      console.error('[audio] 下载失败：', sound.file, error);
      status.textContent = `${L.downloadError} · ${title}`;
      updateButton(button, 'download', L.downloadError, title);
      setTimeout(() => updateButton(button, 'download', labels[getLang()].download, title), 2400);
    } finally {
      button.disabled = false;
    }
  }

  function renderAll(lang) {
    resetPreview();
    player.pause();
    renderLibrary('speaker-library', lang);
    renderLibrary('buzzer-library', lang);
  }

  renderAll(getLang());
  renderFrequencyTable();
  document.addEventListener('leader-language-change', () => renderAll(getLang()));
  document.addEventListener('languagechange', () => renderAll(getLang()));
})();
