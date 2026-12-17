/* game.js - City Gear Pro (100% Offline, Root Assets car1..22 & way1..6 & photo.jpg) */

const STORAGE_KEY = 'city_gear_pro_save_v4';

const CARS = [
  { id: 'kos', name: 'KOS', carClass: 'A CLASS', gearType: 'MANUAL', gears: ['R','1','2','3','4','5','6'], price: 1000, engine: 10, brake: 10, img: 'car1.jpg' },
  { id: 'sh', name: 'SH', carClass: 'C CLASS', gearType: 'MANUAL', gears: ['R','1','2','3','4','5','6'], price: 2000, engine: 20, brake: 30, img: 'car2.jpg' },
  { id: 'ishs', name: 'ISHS', carClass: 'A CLASS', gearType: 'MANUAL', gears: ['R','1','2','3','4','5','6'], price: 3000, engine: 25, brake: 25, img: 'car3.jpg' },
  { id: 'sj', name: 'SJ', carClass: 'C CLASS', gearType: 'MANUAL', gears: ['R','1','2','3','4','5','6'], price: 4000, engine: 25, brake: 35, img: 'car4.jpg' },
  { id: 'ayh', name: 'AYH', carClass: 'B CLASS', gearType: 'MANUAL', gears: ['R','1','2','3','4','5','6'], price: 5000, engine: 30, brake: 20, img: 'car5.jpg' },
  { id: 'rhs', name: 'RHS', carClass: 'B CLASS', gearType: 'MANUAL', gears: ['R','1','2','3','4','5','6'], price: 6500, engine: 40, brake: 30, img: 'car6.jpg' },
  { id: 'esdas', name: 'ESDAS', carClass: 'S CLASS', gearType: 'AUTO', gears: ['P','R','N','D'], price: 8000, engine: 40, brake: 40, img: 'car7.jpg' },
  { id: 'minha', name: 'MINHA', carClass: 'C CLASS', gearType: 'AUTO', gears: ['P','R','N','D'], price: 10000, engine: 40, brake: 50, img: 'car8.jpg' },
  { id: 'kaist', name: 'KAIST', carClass: 'B CLASS', gearType: 'AUTO', gears: ['P','R','N','D'], price: 12000, engine: 45, brake: 35, img: 'car9.jpg' },
  { id: 'jbu', name: 'JBU', carClass: 'C CLASS', gearType: 'AUTO', gears: ['P','R','N','D'], price: 14000, engine: 35, brake: 45, img: 'car10.jpg' },
  { id: 'wonh', name: 'WON.H', carClass: 'C CLASS', gearType: 'AUTO', gears: ['P','R','N','D'], price: 16500, engine: 50, brake: 60, img: 'car11.jpg' },
  { id: 'subin', name: 'SUBIN', carClass: 'B CLASS', gearType: 'AUTO', gears: ['P','R','N','D'], price: 19000, engine: 50, brake: 40, img: 'car12.jpg' },
  { id: 'kej', name: 'KEJ', carClass: 'S CLASS', gearType: 'AUTO', gears: ['P','R','N','D'], price: 22000, engine: 50, brake: 50, img: 'car13.jpg' },
  { id: 'mane', name: 'MANE', carClass: 'S CLASS', gearType: 'AUTO', gears: ['P','R','N','D'], price: 26000, engine: 55, brake: 55, img: 'car14.jpg' },
  { id: 'aero', name: 'AERO', carClass: 'B CLASS', gearType: 'AUTO', gears: ['P','R','N','D'], price: 30000, engine: 55, brake: 45, img: 'car15.jpg' },
  { id: 'boram', name: 'BORAM', carClass: 'S CLASS', gearType: 'AUTO', gears: ['P','R','N','D'], price: 35000, engine: 60, brake: 60, img: 'car16.jpg' },
  { id: 'choco', name: 'CHOCO', carClass: 'B CLASS', gearType: 'AUTO', gears: ['P','R','N','D'], price: 40000, engine: 60, brake: 50, img: 'car17.jpg' },
  { id: 'korea', name: 'KOREA', carClass: 'S CLASS', gearType: 'AUTO', gears: ['P','R','N','D'], price: 46000, engine: 65, brake: 65, img: 'car18.jpg' },
  { id: 'chess', name: 'CHESS', carClass: 'S CLASS', gearType: 'AUTO', gears: ['P','R','N','D'], price: 55000, engine: 70, brake: 70, img: 'car19.jpg' },
  { id: 'camaro', name: 'Camaro Stealth', carClass: 'SPORT', gearType: 'AUTO', gears: ['P','R','N','D'], price: 75000, engine: 82, brake: 78, img: 'car20.jpg' },
  { id: 'amg', name: 'AMG Hatch', carClass: 'SPORT', gearType: 'AUTO', gears: ['P','R','N','D'], price: 95000, engine: 88, brake: 86, img: 'car21.jpg' },
  { id: 'chiron', name: 'Bugatti Chiron', carClass: 'HYPER', gearType: 'AUTO', gears: ['P','R','N','D'], price: 150000, engine: 100, brake: 98, img: 'car22.jpg' }
];

const ROADS = [
  { id: 'way1', name: 'WAY 1', desc: 'طريق سريع أخضر', img: 'way1.jpg', skyTop: '#0284c7', skyBot: '#bae6fd', roadColor: '#2b2f3a' },
  { id: 'way2', name: 'WAY 2', desc: 'طريق صحراوي', img: 'way2.jpg', skyTop: '#0369a1', skyBot: '#fde68a', roadColor: '#37302a' },
  { id: 'way3', name: 'WAY 3', desc: 'طريق ساحلي ومنعطف', img: 'way3.jpg', skyTop: '#1d4ed8', skyBot: '#93c5fd', roadColor: '#272c36' },
  { id: 'way4', name: 'WAY 4', desc: 'طريق جبلي مفتوح', img: 'way4.jpg', skyTop: '#0284c7', skyBot: '#e0f2fe', roadColor: '#2d313c' },
  { id: 'way5', name: 'WAY 5', desc: 'طريق الأشجار الذهبية', img: 'way5.jpg', skyTop: '#b45309', skyBot: '#fef3c7', roadColor: '#2e2a27' },
  { id: 'way6', name: 'WAY 6', desc: 'منعطفات الغابة', img: 'way6.jpg', skyTop: '#14532d', skyBot: '#bbf7d0', roadColor: '#252932' }
];

const MISSIONS = [
  { id: 'HIGHWAY', badge: 'H', name: 'HIGHWAY', baseSec: 120, bonusMin: 2, targetDist: 1400 },
  { id: 'DRIFT', badge: 'D', name: 'DRIFT', baseSec: 120, bonusMin: 2, targetDist: 1100 },
  { id: 'FUEL', badge: 'F', name: 'FUEL', baseSec: 120, bonusMin: 2, targetDist: 1300 },
  { id: 'VIP', badge: 'V', name: 'VIP ESCORT', baseSec: 120, bonusMin: 2, targetDist: 1500 },
  { id: 'PARKING', badge: 'P', name: 'PARKING', baseSec: 120, bonusMin: 1, targetDist: 900 },
  { id: 'BRAKE', badge: 'B', name: 'BROKEN BRAKE', baseSec: 120, bonusMin: 1, targetDist: 1200 },
  { id: 'LANE', badge: 'L', name: 'LANE', baseSec: 120, bonusMin: 2, targetDist: 1350 }
];

const MODES = [
  { id: 'ONLINE', label: 'Online Match' },
  { id: 'VS_FRIEND', label: 'vs Friend' },
  { id: 'CHANNEL', label: 'Channel' }
];

const defaultState = {
  gold: 8,
  coins: 2440,
  score: 10771,
  level: 7,
  clears: 76,
  wins: 21,
  losses: 20,
  ownedCars: ['kos'],
  selectedCarIndex: 0,
  carConditions: {},
  selectedMissionIndex: 0,
  selectedRoadIndex: 0,
  selectedModeIndex: 1,
  records: { HIGHWAY: 8223 },
  settings: { music: true, sound: true, roadDir: 'two-way', mirrors: true }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    return { ...structuredClone(defaultState), ...JSON.parse(raw) };
  } catch {
    return structuredClone(defaultState);
  }
}

let state = loadState();
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
}

const audioSys = {
  ctx: null,
  engineOsc: null,
  engineSub: null,
  engineGain: null,
  musicTimer: null,

  ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  startEngine() {
    if (!state.settings.sound) return;
    const ctx = this.ensureCtx();
    if (!ctx || this.engineOsc) return;

    this.engineOsc = ctx.createOscillator();
    this.engineSub = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    this.engineGain = ctx.createGain();

    this.engineOsc.type = 'sawtooth';
    this.engineSub.type = 'square';
    this.engineOsc.frequency.value = 75;
    this.engineSub.frequency.value = 37.5;

    filter.type = 'lowpass';
    filter.frequency.value = 1500;
    filter.Q.value = 2.0;
    this.engineGain.gain.value = 0.09;

    this.engineOsc.connect(filter);
    this.engineSub.connect(filter);
    filter.connect(this.engineGain);
    this.engineGain.connect(ctx.destination);

    this.engineOsc.start();
    this.engineSub.start();
  },

  updateEngine(speed, gear) {
    if (!this.engineOsc || !this.engineSub || !this.engineGain) return;
    if (!state.settings.sound) {
      this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      return;
    }
    const gearFactor = gear === 'R' ? 1.2 : (['1','2','3','4','5','6','D'].indexOf(gear) + 1) * 0.45 + 0.7;
    const freq = 70 + (speed / 200) * 200 * gearFactor;
    this.engineOsc.frequency.setTargetAtTime(freq, this.ctx.currentTime, 0.05);
    this.engineSub.frequency.setTargetAtTime(freq * 0.5, this.ctx.currentTime, 0.05);
    this.engineGain.gain.setTargetAtTime(speed > 2 ? 0.16 : 0.08, this.ctx.currentTime, 0.06);
  },

  stopEngine() {
    try { this.engineOsc?.stop(); this.engineSub?.stop(); } catch {}
    this.engineOsc = null;
    this.engineSub = null;
    this.engineGain = null;
  },

  playTruckHorn() {
    if (!state.settings.sound) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [110, 146.8, 220].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sawtooth' : 'square';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.linearRampToValueAtTime(f * 0.96, now + 0.55);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.03);
      gain.gain.setValueAtTime(0.14, now + 0.42);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.6);
    });
  },

  startMusic() {
    this.stopMusic();
    if (!state.settings.music) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const notes = [293.66, 349.23, 440, 523.25, 440, 392, 349.23, 440];
    let step = 0;
    this.musicTimer = setInterval(() => {
      if (!state.settings.music || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(notes[step % notes.length], now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
      step++;
    }, 260);
  },

  stopMusic() {
    if (this.musicTimer) { clearInterval(this.musicTimer); this.musicTimer = null; }
  }
};

function getCarCondition(carId) {
  if (typeof state.carConditions[carId] !== 'number') state.carConditions[carId] = 100;
  return state.carConditions[carId];
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
  if (id !== 'drive-screen') audioSys.stopEngine();
  refreshUI();
}

let lastBackPressTime = 0;
history.pushState({ page: 1 }, '', '');
window.addEventListener('popstate', () => {
  history.pushState({ page: 1 }, '', '');
  const exitModal = document.getElementById('exit-confirm-modal');
  if (exitModal && !exitModal.classList.contains('hidden')) {
    exitModal.classList.add('hidden');
    return;
  }
  const now = Date.now();
  if (now - lastBackPressTime < 900) {
    exitModal?.classList.remove('hidden');
  } else {
    lastBackPressTime = now;
  }
});

document.getElementById('btn-exit-yes')?.addEventListener('click', () => {
  document.getElementById('exit-confirm-modal')?.classList.add('hidden');
  try { window.close(); } catch {}
});
document.getElementById('btn-exit-no')?.addEventListener('click', () => {
  document.getElementById('exit-confirm-modal')?.classList.add('hidden');
});

const drive = {
  running: false, paused: false, countdownActive: false,
  speed: 0, dist: 0, fuel: 100, timeLeft: 240, totalTime: 240,
  laneX: 0, wheelAngle: 0, cameraMode: 1, gear: '1',
  clutchPressed: false, gasPressed: false, brakePressed: false,
  steerLeft: false, steerRight: false,
  turnDir: 'STRAIGHT', openLane: 0, traffic: [],
  rafId: null, lastTick: 0
};

function getCurrentCar() { return CARS[state.selectedCarIndex] || CARS[0]; }
function getCurrentMission() { return MISSIONS[state.selectedMissionIndex] || MISSIONS[0]; }
function getCurrentRoad() { return ROADS[state.selectedRoadIndex] || ROADS[0]; }

function updateWheelVisual() {
  const wheel = document.getElementById('steering-wheel');
  if (!wheel) return;
  drive.wheelAngle = drive.steerLeft ? -38 : (drive.steerRight ? 38 : 0);
  wheel.style.transform = `rotate(${drive.wheelAngle}deg)`;
}

function buildGearbox() {
  const car = getCurrentCar();
  const panel = document.getElementById('gearbox-panel');
  const clutchBtn = document.getElementById('pedal-clutch');
  panel.innerHTML = '';

  const isManual = car.gearType === 'MANUAL';
  clutchBtn.classList.toggle('hidden', !isManual);
  drive.gear = isManual ? '1' : 'D';

  car.gears.forEach(g => {
    const btn = document.createElement('button');
    btn.className = 'gear-btn' + (g === drive.gear ? ' active-gear' : '');
    btn.textContent = g;
    btn.addEventListener('click', () => {
      drive.gear = g;
      panel.querySelectorAll('.gear-btn').forEach(b => b.classList.toggle('active-gear', b.textContent === g));
    });
    panel.appendChild(btn);
  });
}

function rollTurnSign() {
  const options = [
    { dir: 'LEFT', text: 'حود شمال', icon: '⬅', openLane: -1 },
    { dir: 'RIGHT', text: 'حود يمين', icon: '➡', openLane: 1 },
    { dir: 'STRAIGHT', text: 'كمل طوالي ومتحودش', icon: '⬆', openLane: 0 }
  ];
  const pick = options[Math.floor(Math.random() * options.length)];
  drive.turnDir = pick.dir;
  drive.openLane = pick.openLane;

  const sign = document.getElementById('turn-sign');
  document.getElementById('turn-arrow-icon').textContent = pick.icon;
  document.getElementById('turn-text').textContent = pick.text;
  sign.classList.remove('hidden');
}

function startCountdownThenDrive() {
  audioSys.ensureCtx();
  audioSys.startMusic();

  const mission = getCurrentMission();
  const car = getCurrentCar();
  drive.totalTime = mission.baseSec + mission.bonusMin * 60;
  drive.timeLeft = drive.totalTime;
  drive.speed = 0; drive.dist = 0; drive.fuel = 100; drive.laneX = 0;
  drive.wheelAngle = 0; updateWheelVisual();
  drive.traffic = []; drive.paused = false; drive.running = false; drive.countdownActive = true;

  document.getElementById('hud-mission').textContent = mission.name;
  document.getElementById('hud-hp').textContent = `${Math.round(getCarCondition(car.id))}%`;
  buildGearbox();
  rollTurnSign();

  const overlay = document.getElementById('countdown-overlay');
  const numEl = document.getElementById('countdown-number');
  const subEl = document.getElementById('countdown-mission-title');
  subEl.textContent = `${mission.name} • ${getCurrentRoad().name}`;
  overlay.classList.remove('hidden');

  let count = 3;
  numEl.textContent = count;
  const iv = setInterval(() => {
    count--;
    if (count >= 1) {
      numEl.textContent = count;
    } else {
      clearInterval(iv);
      overlay.classList.add('hidden');
      drive.countdownActive = false;
      drive.running = true;
      audioSys.startEngine();
      drive.lastTick = performance.now();
      drive.rafId = requestAnimationFrame(gameLoop);
    }
  }, 850);
}

function spawnTrafficCar() {
  if (drive.dist < 120) return;
  const lanes = [-1, 0, 1];
  const lane = lanes[Math.floor(Math.random() * lanes.length)];
  drive.traffic.push({
    lane,
    z: 420 + Math.random() * 250,
    speed: 28 + Math.random() * 24,
    color: ['#e53935', '#1e88e5', '#fdd835', '#43a047', '#eceff1'][Math.floor(Math.random() * 5)]
  });
}

function finishMission(won, reasonText) {
  drive.running = false;
  cancelAnimationFrame(drive.rafId);
  audioSys.stopEngine();

  const mission = getCurrentMission();
  const modal = document.getElementById('end-modal');
  const title = document.getElementById('end-title');
  const summary = document.getElementById('end-summary');

  if (won) {
    const rewardCoins = Math.floor(250 + Math.random() * 950);
    const rewardGold = Math.random() < 0.55 ? Math.floor(1 + Math.random() * 4) : 0;
    state.coins += rewardCoins;
    state.gold += rewardGold;
    state.clears += 1;
    state.wins += 1;
    state.score += Math.floor(150 + Math.random() * 300);
    const prevRec = state.records[mission.id] || 0;
    if (Math.floor(drive.dist) > prevRec) state.records[mission.id] = Math.floor(drive.dist);

    title.textContent = 'كسبت المهمة!';
    summary.textContent = `مبروك! أخذت ${rewardCoins} فضة` + (rewardGold ? ` و ${rewardGold} ذهب` : '');
  } else {
    state.losses += 1;
    title.textContent = 'خسرت الدور';
    summary.textContent = reasonText || 'حاول مرة أخرى.';
  }

  saveState();
  refreshUI();
  modal.classList.remove('hidden');
}

function drawRoadScene(ctx, w, h) {
  const road = getCurrentRoad();
  ctx.clearRect(0, 0, w, h);

  const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.48);
  skyGrad.addColorStop(0, road.skyTop);
  skyGrad.addColorStop(1, road.skyBot);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h * 0.48);

  ctx.fillStyle = '#1e2028';
  ctx.fillRect(0, h * 0.48, w, h * 0.52);

  const vanishX = w * 0.5 + (drive.turnDir === 'RIGHT' ? 45 : drive.turnDir === 'LEFT' ? -45 : 0);
  const vanishY = h * 0.48;
  const roadTopW = w * 0.18;
  const roadBotW = w * 0.88;

  ctx.fillStyle = road.roadColor;
  ctx.beginPath();
  ctx.moveTo(vanishX - roadTopW / 2, vanishY);
  ctx.lineTo(vanishX + roadTopW / 2, vanishY);
  ctx.lineTo(w * 0.5 + roadBotW / 2, h);
  ctx.lineTo(w * 0.5 - roadBotW / 2, h);
  ctx.closePath();
  ctx.fill();

  if (drive.turnDir !== 'STRAIGHT') {
    const blockedSide = drive.turnDir === 'RIGHT' ? 'left' : 'right';
    ctx.fillStyle = 'rgba(211, 47, 47, 0.28)';
    if (blockedSide === 'left') {
      ctx.fillRect(w * 0.5 - roadBotW * 0.42, h * 0.62, roadBotW * 0.24, h * 0.28);
    } else {
      ctx.fillRect(w * 0.5 + roadBotW * 0.18, h * 0.62, roadBotW * 0.24, h * 0.28);
    }
  }

  ctx.strokeStyle = state.settings.roadDir === 'two-way' ? '#facc15' : '#e2e8f0';
  ctx.lineWidth = 3;
  const stripeOffset = (drive.dist * 12) % 45;
  for (let i = 0; i < 8; i++) {
    const t = (i * 45 + stripeOffset) / 360;
    const y = vanishY + Math.pow(t, 1.5) * (h - vanishY);
    const halfSpan = (roadTopW / 2 + t * (roadBotW / 2 - roadTopW / 2)) * 0.33;
    ctx.beginPath();
    ctx.moveTo(vanishX - halfSpan, y);
    ctx.lineTo(vanishX - halfSpan, y + 10);
    ctx.moveTo(vanishX + halfSpan, y);
    ctx.lineTo(vanishX + halfSpan, y + 10);
    ctx.stroke();
  }

  drive.traffic.forEach(c => {
    const normZ = Math.max(0.05, Math.min(1, 1 - c.z / 450));
    const y = vanishY + Math.pow(normZ, 1.4) * (h * 0.44);
    const carW = 24 + normZ * 68;
    const carH = 16 + normZ * 42;
    const x = vanishX + c.lane * (45 + normZ * 165) - carW / 2;
    ctx.fillStyle = c.color;
    ctx.fillRect(x, y, carW, carH);
  });

  const carShiftX = drive.laneX * 55;
  if (drive.cameraMode === 1) {
    ctx.fillStyle = '#1b1e26';
    ctx.fillRect(0, h * 0.78, w, h * 0.22);
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.moveTo(w * 0.34 + carShiftX, h * 0.82);
    ctx.lineTo(w * 0.66 + carShiftX, h * 0.82);
    ctx.lineTo(w * 0.74 + carShiftX, h);
    ctx.lineTo(w * 0.26 + carShiftX, h);
    ctx.closePath();
    ctx.fill();
  } else if (drive.cameraMode === 2) {
    ctx.fillStyle = 'rgba(15, 23, 42, 0.55)';
    ctx.fillRect(w * 0.38 + carShiftX, h * 0.68, w * 0.24, h * 0.22);
  }
}

function updateMirrors() {
  if (!state.settings.mirrors) return;
  ['mirror-left', 'mirror-center', 'mirror-right'].forEach(id => {
    const mc = document.getElementById(id);
    if (!mc) return;
    const mctx = mc.getContext('2d');
    mctx.fillStyle = '#1e293b';
    mctx.fillRect(0, 0, mc.width, mc.height);
    mctx.fillStyle = '#475569';
    mctx.fillRect(0, mc.height * 0.55, mc.width, mc.height * 0.45);
  });
}

function gameLoop(now) {
  if (!drive.running) return;
  const dt = Math.min(0.1, (now - drive.lastTick) / 1000);
  drive.lastTick = now;

  if (!drive.paused) {
    const car = getCurrentCar();
    const mission = getCurrentMission();
    const gearMult = drive.gear === 'R' ? -0.4 : (['1','2','3','4','5','6','D'].indexOf(drive.gear) + 1) * 0.22;

    if (drive.gasPressed && drive.gear !== 'P' && drive.gear !== 'N' && !drive.clutchPressed) {
      drive.speed = Math.min(200, drive.speed + (car.engine * 0.9 + Math.max(0.2, gearMult) * 35) * dt);
    } else if (drive.brakePressed) {
      const brakePower = mission.id === 'BRAKE' ? 25 : car.brake * 1.4;
      drive.speed = Math.max(0, drive.speed - brakePower * dt);
    } else {
      drive.speed = Math.max(0, drive.speed - 22 * dt);
    }

    if (drive.steerLeft) drive.laneX = Math.max(-1, drive.laneX - 1.8 * dt);
    if (drive.steerRight) drive.laneX = Math.min(1, drive.laneX + 1.8 * dt);

    audioSys.updateEngine(drive.speed, drive.gear);

    drive.dist += (drive.speed / 3.6) * dt;
    drive.timeLeft = Math.max(0, drive.timeLeft - dt);
    drive.fuel = Math.max(0, drive.fuel - (drive.speed > 5 ? 0.45 * dt : 0.05 * dt));

    if (Math.floor(drive.dist) % 280 === 0 && drive.dist > 100) rollTurnSign();
    if (Math.random() < 0.035) spawnTrafficCar();

    const playerLane = drive.laneX < -0.45 ? -1 : drive.laneX > 0.45 ? 1 : 0;
    for (let i = drive.traffic.length - 1; i >= 0; i--) {
      const c = drive.traffic[i];
      c.z -= (drive.speed / 3.6 - c.speed / 3.6) * dt * 6;
      if (c.z < 18 && c.z > -10 && c.lane === playerLane) {
        const impactDrop = Math.max(8, Math.min(35, Math.round(drive.speed / 6 + Math.random() * 10)));
        state.carConditions[car.id] = Math.max(0, getCarCondition(car.id) - impactDrop);
        saveState();
        finishMission(false, `اصطدمت بعربية أخرى ونقصت حالة السيارة ${impactDrop}%.`);
        return;
      }
      if (c.z < -40) drive.traffic.splice(i, 1);
    }

    if (drive.timeLeft <= 0) { finishMission(false, 'الوقت خلص قبل إنهاء المهمة.'); return; }
    if (drive.fuel <= 0 && mission.id === 'FUEL') { finishMission(false, 'البنزين خلص قبل الوصول.'); return; }
    if (drive.dist >= mission.targetDist) { finishMission(true, ''); return; }

    const canvas = document.getElementById('road-canvas');
    if (canvas.width !== canvas.clientWidth || canvas.height !== canvas.clientHeight) {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    }
    drawRoadScene(canvas.getContext('2d'), canvas.width, canvas.height);
    updateMirrors();

    const mins = Math.floor(drive.timeLeft / 60);
    const secs = Math.floor(drive.timeLeft % 60);
    document.getElementById('hud-timer').textContent = `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
    document.getElementById('hud-time-fill').style.width = `${(drive.timeLeft / drive.totalTime) * 100}%`;
    document.getElementById('speed-needle-num').textContent = Math.round(drive.speed);
    document.getElementById('speed-bar').style.width = `${Math.min(100, (drive.speed / 200) * 100)}%`;
    document.getElementById('fuel-pct-num').textContent = `${Math.round(drive.fuel)}%`;
    document.getElementById('fuel-bar').style.width = `${drive.fuel}%`;
    document.getElementById('sig-left').classList.toggle('active', drive.steerLeft);
    document.getElementById('sig-right').classList.toggle('active', drive.steerRight);
  }

  drive.rafId = requestAnimationFrame(gameLoop);
}

function refreshUI() {
  document.querySelectorAll('[id$="-gold"]').forEach(el => el.textContent = state.gold);
  document.querySelectorAll('[id$="-coins"]').forEach(el => el.textContent = state.coins);

  document.getElementById('stat-score').textContent = state.score;
  document.getElementById('stat-level').textContent = state.level;
  document.getElementById('stat-clears').textContent = state.clears;
  document.getElementById('stat-wl').textContent = `${state.wins} / ${state.losses}`;

  const mode = MODES[state.selectedModeIndex] || MODES[1];
  document.getElementById('selected-mode-name').textContent = mode.label;
  document.querySelectorAll('.mode-card').forEach(card => {
    card.classList.toggle('active-mode', card.dataset.mode === mode.id);
  });

  const car = getCurrentCar();
  const cond = Math.round(getCarCondition(car.id));
  document.getElementById('garage-car-class').textContent = car.carClass;
  document.getElementById('garage-car-name').textContent = car.name;
  document.getElementById('garage-car-gear').textContent = car.gearType === 'MANUAL' ? 'MANUAL (R 1-6)' : 'AUTOMATIC (P R N D)';
  const carImg = document.getElementById('garage-car-img');
  carImg.src = car.img;
  carImg.onerror = () => { carImg.style.opacity = '0.25'; };
  carImg.onload = () => { carImg.style.opacity = '1'; };

  document.getElementById('condition-value').textContent = `${cond}%`;
  document.getElementById('condition-bar-fill').style.width = `${cond}%`;
  document.getElementById('condition-text').textContent = cond >= 100 ? 'No need to repair' : 'Needs repair';

  const mission = getCurrentMission();
  const totalSec = mission.baseSec + mission.bonusMin * 60;
  document.getElementById('mission-badge').textContent = mission.badge;
  document.getElementById('mission-name').textContent = mission.name;
  document.getElementById('mission-record').textContent = `RECORD ${state.records[mission.id] || 0}`;
  document.getElementById('mission-time-label').textContent = `TIME ${String(Math.floor(totalSec / 60)).padStart(2,'0')}:${String(totalSec % 60).padStart(2,'0')}`;

  const road = getCurrentRoad();
  document.getElementById('road-thumb-img').src = road.img;
  document.getElementById('road-name').textContent = road.name;
  document.getElementById('road-desc').textContent = road.desc;

  const shopGrid = document.getElementById('shop-grid');
  if (shopGrid) {
    shopGrid.innerHTML = '';
    CARS.forEach((c, idx) => {
      const owned = state.ownedCars.includes(c.id);
      const item = document.createElement('div');
      item.className = 'shop-item' + (owned ? ' owned' : '');
      item.innerHTML = `
        <img src="${c.img}" alt="${c.name}" style="width:100%;height:54px;object-fit:contain;margin-bottom:4px;" onerror="this.style.display='none'" />
        <strong>${c.name}</strong> (${c.carClass})<br/>
        <small>${c.gearType} • ${c.engine}/${c.brake}</small><br/>
        <span>${owned ? 'مملوكة' : c.price.toLocaleString() + ' Coin'}</span>
      `;
      item.addEventListener('click', () => {
        if (owned) {
          state.selectedCarIndex = idx;
          saveState(); refreshUI();
          document.getElementById('shop-modal').classList.add('hidden');
        } else if (state.coins >= c.price) {
          state.coins -= c.price;
          state.ownedCars.push(c.id);
          state.selectedCarIndex = idx;
          saveState(); refreshUI();
        }
      });
      shopGrid.appendChild(item);
    });
  }

  const prof = document.getElementById('profile-body');
  if (prof) {
    prof.innerHTML = `
      <p><strong>المستوى:</strong> ${state.level}</p>
      <p><strong>المهمات المكتملة:</strong> ${state.clears}</p>
      <p><strong>فوز / خسارة:</strong> ${state.wins} / ${state.losses}</p>
      <p><strong>العربيات المملوكة:</strong> ${state.ownedCars.length} من ${CARS.length}</p>
    `;
  }

  const cfgMusic = document.getElementById('cfg-music');
  if (cfgMusic) cfgMusic.checked = !!state.settings.music;
}

document.getElementById('btn-enter-modes')?.addEventListener('click', () => {
  audioSys.ensureCtx(); audioSys.startMusic();
  showScreen('modes-screen');
});
document.getElementById('btn-modes-back')?.addEventListener('click', () => showScreen('splash-screen'));
document.getElementById('btn-go-garage')?.addEventListener('click', () => showScreen('garage-screen'));
document.getElementById('btn-garage-red-back')?.addEventListener('click', () => showScreen('modes-screen'));
document.getElementById('btn-garage-green-play')?.addEventListener('click', () => {
  showScreen('drive-screen');
  startCountdownThenDrive();
});

document.getElementById('prev-mode-btn')?.addEventListener('click', () => {
  state.selectedModeIndex = (state.selectedModeIndex - 1 + MODES.length) % MODES.length;
  saveState(); refreshUI();
});
document.getElementById('next-mode-btn')?.addEventListener('click', () => {
  state.selectedModeIndex = (state.selectedModeIndex + 1) % MODES.length;
  saveState(); refreshUI();
});
document.querySelectorAll('.mode-card').forEach(card => {
  card.addEventListener('click', () => {
    const idx = MODES.findIndex(m => m.id === card.dataset.mode);
    if (idx >= 0) { state.selectedModeIndex = idx; saveState(); refreshUI(); }
  });
});

document.getElementById('btn-prev-car')?.addEventListener('click', () => {
  state.selectedCarIndex = (state.selectedCarIndex - 1 + CARS.length) % CARS.length;
  saveState(); refreshUI();
});
document.getElementById('btn-next-car')?.addEventListener('click', () => {
  state.selectedCarIndex = (state.selectedCarIndex + 1) % CARS.length;
  saveState(); refreshUI();
});
document.getElementById('btn-repair')?.addEventListener('click', () => {
  const car = getCurrentCar();
  if (getCarCondition(car.id) < 100 && state.coins >= 150) {
    state.coins -= 150;
    state.carConditions[car.id] = 100;
    saveState(); refreshUI();
  }
});

document.getElementById('btn-prev-mission')?.addEventListener('click', () => {
  state.selectedMissionIndex = (state.selectedMissionIndex - 1 + MISSIONS.length) % MISSIONS.length;
  saveState(); refreshUI();
});
document.getElementById('btn-next-mission')?.addEventListener('click', () => {
  state.selectedMissionIndex = (state.selectedMissionIndex + 1) % MISSIONS.length;
  saveState(); refreshUI();
});

document.getElementById('btn-prev-road')?.addEventListener('click', () => {
  state.selectedRoadIndex = (state.selectedRoadIndex - 1 + ROADS.length) % ROADS.length;
  saveState(); refreshUI();
});
document.getElementById('btn-next-road')?.addEventListener('click', () => {
  state.selectedRoadIndex = (state.selectedRoadIndex + 1) % ROADS.length;
  saveState(); refreshUI();
});

document.querySelectorAll('[data-open-modal]').forEach(btn => {
  btn.addEventListener('click', () => document.getElementById(btn.dataset.openModal)?.classList.remove('hidden'));
});
document.querySelectorAll('[data-close-modal]').forEach(btn => {
  btn.addEventListener('click', () => document.getElementById(btn.dataset.closeModal)?.classList.add('hidden'));
});

document.getElementById('cfg-music')?.addEventListener('change', e => {
  state.settings.music = e.target.checked; saveState();
  if (state.settings.music) audioSys.startMusic(); else audioSys.stopMusic();
});
document.getElementById('cfg-sound')?.addEventListener('change', e => { state.settings.sound = e.target.checked; saveState(); });
document.getElementById('cfg-road-dir')?.addEventListener('change', e => { state.settings.roadDir = e.target.value; saveState(); });
document.getElementById('cfg-mirrors')?.addEventListener('change', e => { state.settings.mirrors = e.target.checked; saveState(); });

document.getElementById('btn-camera')?.addEventListener('click', e => {
  drive.cameraMode = (drive.cameraMode % 3) + 1;
  e.target.textContent = `CAM ${drive.cameraMode}`;
});
document.getElementById('mirrors-touch-zone')?.addEventListener('click', () => {
  state.settings.mirrors = !state.settings.mirrors;
  document.getElementById('mirrors-touch-zone').style.opacity = state.settings.mirrors ? '1' : '0.45';
  saveState();
});
document.getElementById('btn-pause')?.addEventListener('click', () => { drive.paused = !drive.paused; });

document.getElementById('btn-horn')?.addEventListener('pointerdown', e => {
  e.stopPropagation();
  audioSys.playTruckHorn();
});

function bindHold(elId, onDown, onUp) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.addEventListener('pointerdown', e => { e.preventDefault(); onDown(); updateWheelVisual(); });
  el.addEventListener('pointerup', () => { onUp(); updateWheelVisual(); });
  el.addEventListener('pointerleave', () => { onUp(); updateWheelVisual(); });
  el.addEventListener('pointercancel', () => { onUp(); updateWheelVisual(); });
}

bindHold('wheel-turn-left', () => drive.steerLeft = true, () => drive.steerLeft = false);
bindHold('wheel-turn-right', () => drive.steerRight = true, () => drive.steerRight = false);
bindHold('pedal-clutch', () => drive.clutchPressed = true, () => drive.clutchPressed = false);
bindHold('pedal-brake', () => drive.brakePressed = true, () => drive.brakePressed = false);
bindHold('pedal-gas', () => drive.gasPressed = true, () => drive.gasPressed = false);

document.getElementById('btn-end-retry')?.addEventListener('click', () => {
  document.getElementById('end-modal')?.classList.add('hidden');
  startCountdownThenDrive();
});
document.getElementById('btn-end-garage')?.addEventListener('click', () => {
  document.getElementById('end-modal')?.classList.add('hidden');
  showScreen('garage-screen');
});

refreshUI();
