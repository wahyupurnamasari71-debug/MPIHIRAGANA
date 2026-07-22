// ── Splash ──
  function startApp() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    playClick();
    document.querySelector('.btn-start').style.display = 'none';
    document.getElementById('spinner').style.display = 'flex';
    setTimeout(() => {
      document.getElementById('splash-screen').style.display = 'none';
      document.getElementById('main-content').classList.add('show');
    }, 1200);
  }

  // ── Audio Engine ──
  const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  function playTone(freq, dur, type='sine') {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + dur);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + dur);
  }
  function playCorrect() { playTone(880,.15); setTimeout(()=>playTone(1100,.2),100); }
  function playWrong()   { playTone(200,.3,'sawtooth'); }
  function playClick()   { playTone(600,.05); }

  // ── Tabs ──
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (audioCtx.state === 'suspended') audioCtx.resume();
      playClick();
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('panel-' + btn.dataset.tab).classList.add('active');
    });
  });

  // ── Simulasi ──
  const hiragana = [
    {h:'あ',r:'a'},{h:'い',r:'i'},{h:'う',r:'u'},{h:'え',r:'e'},{h:'お',r:'o'},
    {h:'か',r:'ka'},{h:'き',r:'ki'},{h:'く',r:'ku'},{h:'け',r:'ke'},{h:'こ',r:'ko'},
    {h:'さ',r:'sa'},{h:'し',r:'shi'},{h:'す',r:'su'},{h:'せ',r:'se'},{h:'そ',r:'so'},
    {h:'た',r:'ta'},{h:'ち',r:'chi'},{h:'つ',r:'tsu'},{h:'て',r:'te'},{h:'と',r:'to'},
    {h:'な',r:'na'},{h:'に',r:'ni'},{h:'ぬ',r:'nu'},{h:'ね',r:'ne'},{h:'の',r:'no'}
  ];
  let simScore=0, simTotal=0, currentAnswer=null;

  function shuffle(arr) {
    const a=[...arr];
    for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    return a;
  }

  function newSimRound() {
    const grid = document.getElementById('sim-grid');
    grid.innerHTML = '';
    const choices = shuffle(hiragana).slice(0,10);
    currentAnswer = choices[Math.floor(Math.random()*choices.length)];
    document.getElementById('sim-question').textContent = currentAnswer.r;
    document.getElementById('sim-feedback').textContent = '';

    choices.forEach(c => {
      const btn = document.createElement('button');
      btn.className = 'hira-card';
      btn.textContent = c.h;
      btn.addEventListener('click', () => {
        if(audioCtx.state==='suspended') audioCtx.resume();
        simTotal++;
        if(c.r === currentAnswer.r) {
          simScore++;
          btn.classList.add('correct');
          playCorrect();
          document.getElementById('sim-feedback').textContent = '✅ Benar! ' + c.h + ' = ' + c.r;
          setTimeout(newSimRound, 800);
        } else {
          btn.classList.add('wrong');
          playWrong();
          document.getElementById('sim-feedback').textContent = '❌ Salah! Jawaban: ' + currentAnswer.h + ' (' + currentAnswer.r + ')';
          setTimeout(newSimRound, 1300);
        }
        document.getElementById('sim-score').textContent = 'Skor: ' + simScore + '/' + simTotal;
      });
      grid.appendChild(btn);
    });
  }

  function resetSimulation() {
    playClick();
    simScore=0; simTotal=0;
    document.getElementById('sim-score').textContent='Skor: 0/0';
    document.getElementById('sim-feedback').textContent='';
    newSimRound();
  }

  // ── LKPD ──
  const lkpdPairs = [
    {h:'あ',r:'a'},{h:'か',r:'ka'},{h:'さ',r:'sa'},
    {h:'た',r:'ta'},{h:'な',r:'na'},{h:'は',r:'ha'},
    {h:'ま',r:'ma'},{h:'や',r:'ya'}
  ];

  function buildLKPD() {
    const area = document.getElementById('lkpd-area');
    area.innerHTML='';
    document.getElementById('lkpd-result').textContent='';
    const shuffledR = shuffle(lkpdPairs.map(p=>p.r));
    lkpdPairs.forEach((p,i) => {
      const row = document.createElement('div');
      row.className='lkpd-row';
      const opts = shuffledR.map(r=>`<option value="${r}">${r}</option>`).join('');
      row.innerHTML=`<span>${p.h}</span>
        <select class="lkpd-select" data-idx="${i}">
          <option value="">-- pilih --</option>${opts}
        </select>`;
      area.appendChild(row);
    });
  }

  function checkLKPD() {
    if(audioCtx.state==='suspended') audioCtx.resume();
    let correct=0;
    document.querySelectorAll('.lkpd-select').forEach((sel,i)=>{
      if(sel.value===lkpdPairs[i].r){
        correct++; sel.style.borderColor='#22c55e';
      } else {
        sel.style.borderColor='#ef4444';
      }
    });
    const total=lkpdPairs.length;
    const res=document.getElementById('lkpd-result');
    if(correct===total){
      playCorrect(); res.textContent='🎉 Sempurna! Semua '+total+' jawaban benar!'; res.style.color='#16a34a';
    } else {
      playWrong(); res.textContent='Benar: '+correct+'/'+total+'. Coba lagi! 💪'; res.style.color='#dc2626';
    }
  }

  function resetLKPD() { playClick(); buildLKPD(); }

  // ── Init ──
  newSimRound();
  buildLKPD();