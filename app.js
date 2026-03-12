// ── Schedules by age (Gina Ford-inspired) ──
const schedules = {
  1: {
    label: "1〜2週",
    items: [
      { time: "7:00",  icon: "☀️", desc: "起床。授乳（母乳またはミルク）。" },
      { time: "8:00",  icon: "😴", desc: "お昼寝。午前中はほとんど寝ます。" },
      { time: "10:00", icon: "🍼", desc: "授乳。授乳後は少しだけ起こしておく。" },
      { time: "11:30", icon: "😴", desc: "お昼寝。" },
      { time: "14:00", icon: "🍼", desc: "授乳。短い覚醒時間を設ける。" },
      { time: "16:00", icon: "😴", desc: "短いお昼寝（2時間以内）。" },
      { time: "17:00", icon: "🍼", desc: "授乳。" },
      { time: "18:00", icon: "🛁", desc: "お風呂。穏やかに静かに。" },
      { time: "19:00", icon: "🍼", desc: "授乳後、就寝。" },
      { time: "22:00", icon: "🍼", desc: "夢の授乳 — 完全に起こさずに授乳。" },
      { time: "夜間",    icon: "🌙", desc: "必要に応じて1〜2回授乳。" },
    ]
  },
  3: {
    label: "3〜4週",
    items: [
      { time: "7:00",  icon: "☀️", desc: "起床・授乳。" },
      { time: "9:00",  icon: "😴", desc: "お昼寝（〜10:00まで）。" },
      { time: "10:30", icon: "🍼", desc: "授乳。短い覚醒時間。" },
      { time: "11:30", icon: "😴", desc: "お昼寝（14:00〜14:30まで）。" },
      { time: "14:00", icon: "🍼", desc: "授乳。" },
      { time: "16:15", icon: "😴", desc: "短いお昼寝（〜17:00まで）。" },
      { time: "17:00", icon: "🍼", desc: "授乳。" },
      { time: "18:00", icon: "🛁", desc: "お風呂。" },
      { time: "18:15", icon: "🍼", desc: "授乳。" },
      { time: "19:00", icon: "😴", desc: "就寝。" },
      { time: "22:30", icon: "🍼", desc: "夢の授乳。" },
      { time: "夜間",    icon: "🌙", desc: "夜間1回の授乳がまだ必要な場合が多い。" },
    ]
  },
  5: {
    label: "5〜8週",
    items: [
      { time: "7:00",  icon: "☀️", desc: "起床・授乳。" },
      { time: "9:00",  icon: "😴", desc: "お昼寝（〜10:00まで）。" },
      { time: "10:30", icon: "🍼", desc: "授乳。遊びと覚醒時間。" },
      { time: "11:30", icon: "😴", desc: "お昼寝（14:00〜14:30まで）。" },
      { time: "14:00", icon: "🍼", desc: "授乳。" },
      { time: "16:15", icon: "😴", desc: "短いお昼寝（〜17:00まで）。" },
      { time: "17:00", icon: "🍼", desc: "授乳。" },
      { time: "18:00", icon: "🛁", desc: "お風呂・リラックスタイム。" },
      { time: "18:15", icon: "🍼", desc: "授乳。" },
      { time: "19:00", icon: "😴", desc: "就寝。" },
      { time: "22:30", icon: "🍼", desc: "夢の授乳。" },
    ]
  },
  9: {
    label: "9〜12週",
    items: [
      { time: "7:00",  icon: "☀️", desc: "起床・授乳。" },
      { time: "9:00",  icon: "😴", desc: "お昼寝（〜10:00まで、40分を目安に）。" },
      { time: "10:00", icon: "🍼", desc: "授乳。活発な覚醒・遊び時間。" },
      { time: "12:00", icon: "😴", desc: "昼のお昼寝（〜14:00〜14:15まで）。" },
      { time: "14:15", icon: "🍼", desc: "授乳。" },
      { time: "16:45", icon: "😴", desc: "短いお昼寝（〜17:00まで）。" },
      { time: "17:00", icon: "🍼", desc: "授乳。" },
      { time: "18:00", icon: "🛁", desc: "お風呂。" },
      { time: "18:15", icon: "🍼", desc: "授乳。" },
      { time: "19:00", icon: "😴", desc: "就寝。" },
      { time: "22:30", icon: "🍼", desc: "夢の授乳 — 朝7時まで眠れるようになることも。" },
    ]
  },
  16: {
    label: "4〜5ヶ月",
    items: [
      { time: "7:00",  icon: "☀️", desc: "起床・授乳。" },
      { time: "8:30",  icon: "😴", desc: "朝のお昼寝（〜10:00まで）。" },
      { time: "10:30", icon: "🍼", desc: "授乳。活発な遊び時間。" },
      { time: "12:00", icon: "😴", desc: "昼のお昼寝（〜14:00まで）。" },
      { time: "14:30", icon: "🍼", desc: "授乳。" },
      { time: "16:30", icon: "😴", desc: "短いお昼寝（〜17:00まで）。" },
      { time: "17:30", icon: "🍼", desc: "授乳。" },
      { time: "18:00", icon: "🛁", desc: "お風呂・就寝ルーティン。" },
      { time: "18:30", icon: "🍼", desc: "授乳。" },
      { time: "19:00", icon: "😴", desc: "就寝。朝7時まで眠れるはず。" },
    ]
  },
  24: {
    label: "6〜8ヶ月",
    items: [
      { time: "7:00",  icon: "☀️", desc: "起床・ミルク授乳。" },
      { time: "7:30",  icon: "🥣", desc: "朝食 — 果物のピューレやベビーシリアル。" },
      { time: "9:00",  icon: "😴", desc: "朝のお昼寝（〜9:45まで）。" },
      { time: "11:30", icon: "🥣", desc: "昼食 — 野菜やたんぱく質のピューレ。" },
      { time: "12:00", icon: "🍼", desc: "ミルク授乳。" },
      { time: "12:30", icon: "😴", desc: "昼のお昼寝（〜14:30まで）。" },
      { time: "14:30", icon: "🍼", desc: "ミルク授乳。" },
      { time: "17:00", icon: "🥣", desc: "夕食 — 離乳食。" },
      { time: "18:00", icon: "🛁", desc: "お風呂。" },
      { time: "18:30", icon: "🍼", desc: "ミルク授乳。" },
      { time: "19:00", icon: "😴", desc: "就寝。" },
    ]
  },
  36: {
    label: "9〜12ヶ月",
    items: [
      { time: "7:00",  icon: "☀️", desc: "起床・少量のミルク授乳。" },
      { time: "7:30",  icon: "🥣", desc: "朝食 — 手づかみ食べや軟らかい食べ物。" },
      { time: "9:00",  icon: "😴", desc: "朝のお昼寝（〜9:45まで）。" },
      { time: "11:45", icon: "🥣", desc: "昼食 — 細かく切った軟らかい食べ物。" },
      { time: "12:30", icon: "😴", desc: "昼のお昼寝（〜14:30まで）。" },
      { time: "14:30", icon: "🍼", desc: "ミルク授乳・おやつ。" },
      { time: "17:00", icon: "🥣", desc: "夕食。" },
      { time: "18:00", icon: "🛁", desc: "お風呂・リラックスタイム。" },
      { time: "18:30", icon: "🍼", desc: "ミルク授乳。" },
      { time: "19:00", icon: "😴", desc: "就寝。" },
    ]
  }
};

// ── Milestones Data ──
const milestones = [
  { id: 1,  group: '0〜2ヶ月',   name: '初めての笑顔（社会的微笑）' },
  { id: 2,  group: '0〜2ヶ月',   name: '目で物を追う' },
  { id: 3,  group: '0〜2ヶ月',   name: '声に反応する' },
  { id: 4,  group: '3〜4ヶ月',   name: '声を出して笑う' },
  { id: 5,  group: '3〜4ヶ月',   name: 'うつ伏せで頭を持ち上げる' },
  { id: 6,  group: '3〜4ヶ月',   name: '物を手でつかむ' },
  { id: 7,  group: '5〜6ヶ月',   name: '寝返りをする' },
  { id: 8,  group: '5〜6ヶ月',   name: '離乳食スタート' },
  { id: 9,  group: '5〜6ヶ月',   name: 'お座り（支えあり）' },
  { id: 10, group: '7〜9ヶ月',   name: 'ハイハイ' },
  { id: 11, group: '7〜9ヶ月',   name: 'つかまり立ち' },
  { id: 12, group: '7〜9ヶ月',   name: 'パパ・ママと認識する' },
  { id: 13, group: '10〜12ヶ月', name: '初めての言葉' },
  { id: 14, group: '10〜12ヶ月', name: '伝い歩き' },
  { id: 15, group: '10〜12ヶ月', name: '一人で立つ' },
];

// ── Vaccine Data ──
const vaccineData = [
  { id: 'hepb', name: 'B型肝炎', type: '定期', doses: [
    { num: 1, label: '第1回', recMonth: 2,  startMonth: 2,  endMonth: 9  },
    { num: 2, label: '第2回', recMonth: 3,  startMonth: 3,  endMonth: 9  },
    { num: 3, label: '第3回', recMonth: 7,  startMonth: 7,  endMonth: 9  },
  ]},
  { id: 'hib', name: 'ヒブ (Hib)', type: '定期', doses: [
    { num: 1, label: '第1回', recMonth: 2,  startMonth: 2,  endMonth: 7  },
    { num: 2, label: '第2回', recMonth: 3,  startMonth: 3,  endMonth: 8  },
    { num: 3, label: '第3回', recMonth: 4,  startMonth: 4,  endMonth: 9  },
    { num: 4, label: '追加',  recMonth: 15, startMonth: 12, endMonth: 24 },
  ]},
  { id: 'pcv', name: '小児用肺炎球菌', type: '定期', doses: [
    { num: 1, label: '第1回', recMonth: 2,  startMonth: 2,  endMonth: 7  },
    { num: 2, label: '第2回', recMonth: 3,  startMonth: 3,  endMonth: 8  },
    { num: 3, label: '第3回', recMonth: 4,  startMonth: 4,  endMonth: 9  },
    { num: 4, label: '追加',  recMonth: 15, startMonth: 12, endMonth: 24 },
  ]},
  { id: 'rota', name: 'ロタウイルス', type: '定期', doses: [
    { num: 1, label: '第1回',      recMonth: 2, startMonth: 2, endMonth: 4 },
    { num: 2, label: '第2回',      recMonth: 3, startMonth: 3, endMonth: 5 },
    { num: 3, label: '第3回(5価)', recMonth: 4, startMonth: 4, endMonth: 6 },
  ]},
  { id: 'bcg', name: 'BCG（結核）', type: '定期', doses: [
    { num: 1, label: '1回のみ', recMonth: 5, startMonth: 5, endMonth: 8 },
  ]},
  { id: 'dpt', name: '四種混合 (DPT-IPV)', type: '定期', doses: [
    { num: 1, label: '第1回', recMonth: 3,  startMonth: 3,  endMonth: 12 },
    { num: 2, label: '第2回', recMonth: 4,  startMonth: 4,  endMonth: 12 },
    { num: 3, label: '第3回', recMonth: 5,  startMonth: 5,  endMonth: 12 },
    { num: 4, label: '追加',  recMonth: 18, startMonth: 18, endMonth: 30 },
  ]},
  { id: 'mr', name: '麻疹・風疹 (MR)', type: '定期', doses: [
    { num: 1, label: '第1期',           recMonth: 12, startMonth: 12, endMonth: 24 },
    { num: 2, label: '第2期（就学前）', recMonth: 61, startMonth: 61, endMonth: 72 },
  ]},
  { id: 'varicella', name: '水痘（みずぼうそう）', type: '定期', doses: [
    { num: 1, label: '第1回', recMonth: 12, startMonth: 12, endMonth: 15 },
    { num: 2, label: '第2回', recMonth: 18, startMonth: 15, endMonth: 24 },
  ]},
  { id: 'jenceph', name: '日本脳炎', type: '定期', doses: [
    { num: 1, label: '第1期 1回目', recMonth: 36, startMonth: 36, endMonth: 60 },
    { num: 2, label: '第1期 2回目', recMonth: 37, startMonth: 37, endMonth: 60 },
    { num: 3, label: '第1期 3回目', recMonth: 48, startMonth: 48, endMonth: 72 },
  ]},
];

// ── State ──
let selectedAge = null;
let reminderInterval = null;
let notificationsEnabled = false;

// ── Profile ──
function getProfile() {
  const p = localStorage.getItem('babyProfile');
  return p ? JSON.parse(p) : null;
}

function ageKeyFromWeeks(weeks) {
  if (weeks <= 2)  return 1;
  if (weeks <= 4)  return 3;
  if (weeks <= 8)  return 5;
  if (weeks <= 12) return 9;
  if (weeks <= 22) return 16;
  if (weeks <= 36) return 24;
  return 36;
}

function weeksOld(birthdate) {
  const diff = new Date() - new Date(birthdate);
  return Math.floor(diff / (7 * 24 * 60 * 60 * 1000));
}

function ageLabel(birthdate) {
  const weeks = weeksOld(birthdate);
  const months = Math.floor(weeks / 4.33);
  if (weeks < 4)  return `${weeks}週`;
  if (months < 12) return `${months}ヶ月`;
  const y = Math.floor(months / 12), m = months % 12;
  return m > 0 ? `${y}歳${m}ヶ月` : `${y}歳`;
}

function babyDisplayName(name) {
  return name === '赤ちゃん' ? '赤ちゃん' : `${name}ちゃん`;
}

function genderEmoji(gender) {
  return gender === 'girl' ? '👧' : gender === 'boy' ? '👦' : '👶';
}

// ── Onboarding ──
function saveOnboarding() {
  const birthdate = document.getElementById('ob-birthdate').value;
  if (!birthdate) { alert('生年月日を入力してください。'); return; }
  const profile = {
    name:        document.getElementById('ob-name').value.trim() || '赤ちゃん',
    birthdate,
    gender:      document.getElementById('ob-gender').value,
    blood:       document.getElementById('ob-blood').value,
    birthWeight: document.getElementById('ob-birth-weight').value,
    birthHeight: document.getElementById('ob-birth-height').value,
  };
  localStorage.setItem('babyProfile', JSON.stringify(profile));
  initFromProfile(profile);
}

function initFromProfile(profile) {
  const weeks = weeksOld(profile.birthdate);
  selectedAge = ageKeyFromWeeks(weeks);

  // Baby profile card
  document.getElementById('baby-profile-card').classList.remove('hidden');
  document.getElementById('bpc-avatar').textContent = genderEmoji(profile.gender);
  document.getElementById('bpc-name').textContent   = babyDisplayName(profile.name);
  document.getElementById('bpc-age').textContent    = `生後${ageLabel(profile.birthdate)}`;

  // Tracker header
  document.getElementById('tracker-baby-name').textContent =
    `${babyDisplayName(profile.name)}の記録`;
  document.getElementById('tracker-age-label').textContent =
    `生後${ageLabel(profile.birthdate)}`;

  goToTracker();
}

// ── Go To Tracker ──
function goToTracker() {
  document.getElementById('onboarding-section').classList.add('hidden');
  document.getElementById('schedule-section').classList.add('hidden');
  document.getElementById('tracker-section').classList.remove('hidden');
  renderLog();
  renderDaySummary();
  renderMilestones();
  renderGrowthChart('weight');
  updateNowNext();
  setInterval(updateNowNext, 60000);
}

// ── Boot: check for existing profile ──
const savedProfile = getProfile();
if (savedProfile) {
  initFromProfile(savedProfile);
} else {
  document.getElementById('onboarding-section').classList.remove('hidden');
}

document.getElementById('start-tracker-btn').addEventListener('click', () => {
  goToTracker();
});

// ── Tabs ──
function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.add('hidden'));
  document.getElementById('tab-btn-' + tab).classList.add('active');
  document.getElementById('tab-' + tab).classList.remove('hidden');
  if (tab === 'log')        renderDaySummary();
  if (tab === 'growth')     renderGrowthChart(currentGrowthMetric);
  if (tab === 'milestones') renderMilestones();
  if (tab === 'vaccine')    renderVaccines();
}

// ── Now/Next Schedule Card ──
function parseScheduleTime(timeStr) {
  if (!timeStr || timeStr === '夜間') return null;
  const [h, m] = timeStr.split(':').map(Number);
  if (isNaN(h) || isNaN(m)) return null;
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
}

function updateNowNext() {
  if (!selectedAge) return;
  const data = getSchedule(selectedAge);
  if (!data) return;

  const now = new Date();
  const items = data.items.filter(i => parseScheduleTime(i.time));
  let next = null;

  for (let i = 0; i < items.length; i++) {
    const t = parseScheduleTime(items[i].time);
    if (t > now) { next = items[i]; break; }
  }

  // Next row — if nothing left today, show first item of tomorrow
  if (!next && items.length > 0) next = items[0];
  if (next) {
    const nextTime = parseScheduleTime(next.time);
    const diffMin = nextTime
      ? (() => {
          const t = nextTime < now ? nextTime.getTime() + 86400000 : nextTime.getTime();
          return Math.round((t - now) / 60000);
        })()
      : null;
    document.getElementById('next-icon').textContent = next.icon;
    document.getElementById('next-text').textContent = next.desc;
    const fmtDiff = diffMin !== null
      ? diffMin >= 60
        ? `あと${Math.floor(diffMin/60)}時間${diffMin%60>0 ? (diffMin%60)+'分' : ''}`
        : `あと${diffMin}分`
      : null;
    document.getElementById('next-time').textContent = fmtDiff
      ? `${next.time}（${fmtDiff}）`
      : next.time;
    document.getElementById('next-row').style.display = 'flex';
  } else {
    document.getElementById('next-row').style.display = 'none';
  }

  // Full schedule panel
  document.getElementById('full-schedule-list').innerHTML = data.items.map(item => {
    const t = parseScheduleTime(item.time);
    const isPast = t && t < now;
    return `
      <div class="schedule-item ${isPast ? 'schedule-past' : ''}">
        <span class="schedule-time">${item.time}</span>
        <span class="schedule-icon">${item.icon}</span>
        <span class="schedule-desc">${item.desc}</span>
      </div>`;
  }).join('');

  updateAlerts();
}

function updateAlerts() {
  // Alerts removed — kept as no-op to avoid call-site errors
}

function toggleFullSchedule() {
  const panel = document.getElementById('full-schedule-panel');
  const btn   = document.getElementById('full-schedule-toggle');
  const open  = panel.classList.toggle('hidden');
  btn.textContent = open ? 'スケジュール全体を見る ▼' : '閉じる ▲';
}

// ── Profile Panel ──
function openProfile() {
  const profile = getProfile();
  if (!profile) return;

  // Avatar
  document.getElementById('profile-avatar').textContent = genderEmoji(profile.gender);
  document.getElementById('profile-name-display').textContent = profile.name;
  document.getElementById('profile-age-display').textContent =
    `生後${ageLabel(profile.birthdate)}`;

  // Info grid
  const born = new Date(profile.birthdate);
  const dateStr = `${born.getFullYear()}年${born.getMonth()+1}月${born.getDate()}日`;
  const rows = [
    ['📅 生年月日', dateStr],
    profile.gender ? ['性別', profile.gender === 'girl' ? '女の子 👧' : '男の子 👦'] : null,
    profile.blood  ? ['🩸 血液型', `${profile.blood}型`] : null,
    profile.birthWeight ? ['⚖️ 出生体重', `${profile.birthWeight} kg`] : null,
    profile.birthHeight ? ['📏 出生身長', `${profile.birthHeight} cm`] : null,
    profile.birthHead   ? ['頭囲（出生時）', `${profile.birthHead} cm`] : null,
    profile.notes ? ['📝 メモ', profile.notes] : null,
  ].filter(Boolean);

  document.getElementById('profile-info-grid').innerHTML = rows.map(([label, value]) => `
    <div class="profile-info-row">
      <span class="profile-info-label">${label}</span>
      <span class="profile-info-value">${value}</span>
    </div>
  `).join('');

  document.getElementById('profile-view').classList.remove('hidden');
  document.getElementById('profile-edit').classList.add('hidden');
  document.getElementById('profile-overlay').classList.remove('hidden');
}

function closeProfile() {
  document.getElementById('profile-overlay').classList.add('hidden');
}

function enterProfileEdit() {
  const profile = getProfile();
  document.getElementById('pf-name').value        = profile.name || '';
  document.getElementById('pf-birthdate').value   = profile.birthdate || '';
  document.getElementById('pf-gender').value      = profile.gender || '';
  document.getElementById('pf-blood').value       = profile.blood || '';
  document.getElementById('pf-birth-weight').value = profile.birthWeight || '';
  document.getElementById('pf-birth-height').value = profile.birthHeight || '';
  document.getElementById('pf-birth-head').value  = profile.birthHead || '';
  document.getElementById('pf-notes').value       = profile.notes || '';
  document.getElementById('profile-view').classList.add('hidden');
  document.getElementById('profile-edit').classList.remove('hidden');
}

function cancelProfileEdit() {
  document.getElementById('profile-view').classList.remove('hidden');
  document.getElementById('profile-edit').classList.add('hidden');
}

function saveProfile() {
  const birthdate = document.getElementById('pf-birthdate').value;
  if (!birthdate) { alert('生年月日を入力してください。'); return; }
  const profile = {
    name:        document.getElementById('pf-name').value.trim() || '赤ちゃん',
    birthdate,
    gender:      document.getElementById('pf-gender').value,
    blood:       document.getElementById('pf-blood').value,
    birthWeight: document.getElementById('pf-birth-weight').value,
    birthHeight: document.getElementById('pf-birth-height').value,
    birthHead:   document.getElementById('pf-birth-head').value,
    notes:       document.getElementById('pf-notes').value.trim(),
  };
  localStorage.setItem('babyProfile', JSON.stringify(profile));
  closeProfile();
  initFromProfile(profile);
}

function openCustomizeFromTracker() {
  document.getElementById('tracker-section').classList.add('hidden');
  document.getElementById('schedule-section').classList.remove('hidden');
  showSchedule(selectedAge);
  enterEditMode();
}

function backToTracker() {
  document.getElementById('schedule-section').classList.add('hidden');
  document.getElementById('tracker-section').classList.remove('hidden');
  updateNowNext();
}

// ── Schedule: custom vs default ──
const iconOptions = ['☀️','🍼','😴','🛁','🥣','🌙','💊','🚶','🎵','⭐','🤱','💧'];

function getSchedule(age) {
  const custom = localStorage.getItem(`customSchedule_${age}`);
  return custom ? { label: schedules[age].label, items: JSON.parse(custom), isCustom: true }
                : { ...schedules[age], isCustom: false };
}

// ── Show Schedule ──
function showSchedule(age) {
  const data = getSchedule(age);
  if (!data) return;

  document.getElementById('age-section').classList.add('hidden');
  document.getElementById('schedule-section').classList.remove('hidden');
  document.getElementById('schedule-edit').classList.add('hidden');
  document.getElementById('schedule-list').classList.remove('hidden');
  document.getElementById('schedule-title').textContent = `スケジュール: ${data.label}`;

  // Badge
  const badge = document.getElementById('gina-badge');
  if (data.isCustom) {
    badge.textContent = '✏️ カスタム';
    badge.className = 'gina-badge custom-badge';
  } else {
    badge.textContent = '⭐ ジーナ式（推奨）';
    badge.className = 'gina-badge';
  }

  renderScheduleList(data.items);
  if (notificationsEnabled) updateNextReminder();
}

function renderScheduleList(items) {
  document.getElementById('schedule-list').innerHTML = items.map(item => `
    <div class="schedule-item">
      <span class="schedule-time">${item.time}</span>
      <span class="schedule-icon">${item.icon}</span>
      <span class="schedule-desc">${item.desc}</span>
    </div>
  `).join('');
}

// ── Edit Mode ──
function enterEditMode() {
  const data = getSchedule(selectedAge);
  document.getElementById('schedule-list').classList.add('hidden');
  document.getElementById('schedule-edit').classList.remove('hidden');
  document.getElementById('edit-schedule-btn').style.display = 'none';
  renderEditItems(data.items);
}

function renderEditItems(items) {
  document.getElementById('edit-items-list').innerHTML = items.map((item, i) => `
    <div class="edit-item-row" id="edit-row-${i}">
      <input type="text" value="${item.time}" placeholder="7:00" class="edit-time" />
      <select class="edit-icon-select">
        ${iconOptions.map(ic => `<option value="${ic}" ${ic === item.icon ? 'selected' : ''}>${ic}</option>`).join('')}
      </select>
      <input type="text" value="${item.desc}" placeholder="内容を入力" class="edit-desc" />
      <button class="delete-item-btn" onclick="removeEditItem(${i})">✕</button>
    </div>
  `).join('');
}

function addEditItem() {
  const rows = document.getElementById('edit-items-list');
  const i = rows.children.length;
  const div = document.createElement('div');
  div.className = 'edit-item-row';
  div.id = `edit-row-${i}`;
  div.innerHTML = `
    <input type="text" value="" placeholder="7:00" class="edit-time" />
    <select class="edit-icon-select">
      ${iconOptions.map(ic => `<option value="${ic}">${ic}</option>`).join('')}
    </select>
    <input type="text" value="" placeholder="内容を入力" class="edit-desc" />
    <button class="delete-item-btn" onclick="this.closest('.edit-item-row').remove()">✕</button>
  `;
  rows.appendChild(div);
}

function removeEditItem(i) {
  document.getElementById(`edit-row-${i}`)?.remove();
}

function readEditItems() {
  return Array.from(document.querySelectorAll('.edit-item-row')).map(row => ({
    time: row.querySelector('.edit-time').value.trim(),
    icon: row.querySelector('.edit-icon-select').value,
    desc: row.querySelector('.edit-desc').value.trim(),
  })).filter(item => item.time && item.desc);
}

function saveCustomSchedule() {
  const items = readEditItems();
  localStorage.setItem(`customSchedule_${selectedAge}`, JSON.stringify(items));
  document.getElementById('edit-schedule-btn').style.display = '';
  const fromTracker = !document.getElementById('back-to-tracker-btn').classList.contains('hidden');
  if (fromTracker) { backToTracker(); } else { showSchedule(selectedAge); }
}

function resetToGina() {
  if (!confirm('ジーナ式のデフォルトスケジュールに戻しますか？カスタム設定は削除されます。')) return;
  localStorage.removeItem(`customSchedule_${selectedAge}`);
  document.getElementById('edit-schedule-btn').style.display = '';
  const fromTracker = !document.getElementById('back-to-tracker-btn').classList.contains('hidden');
  if (fromTracker) { backToTracker(); } else { showSchedule(selectedAge); }
}

// ── Calendar Export ──
function exportToCalendar() {
  if (!selectedAge) return;
  const data = getSchedule(selectedAge);
  if (!data) return;

  const now = new Date();
  const today = now.toISOString().slice(0, 10).replace(/-/g, '');

  function pad(n) { return String(n).padStart(2, '0'); }

  function makeEventUID() {
    return Math.random().toString(36).slice(2) + '@tinyroutine';
  }

  function timeToHHMM(timeStr) {
    // handles "7:00", "10:30", "夜間"
    if (!timeStr || timeStr === '夜間') return null;
    const [h, m] = timeStr.split(':').map(Number);
    return { h, m };
  }

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Tiny Routine//Baby Schedule//JA',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:タイニールーティン',
  ];

  data.items.forEach(item => {
    const t = timeToHHMM(item.time);
    if (!t) return;

    const startStr = `${today}T${pad(t.h)}${pad(t.m)}00`;
    // End time = 30 minutes later
    const endDate = new Date(now.getFullYear(), now.getMonth(), now.getDate(), t.h, t.m + 30);
    const endStr = `${today}T${pad(endDate.getHours())}${pad(endDate.getMinutes())}00`;

    lines.push(
      'BEGIN:VEVENT',
      `UID:${makeEventUID()}`,
      `DTSTART;TZID=Asia/Tokyo:${startStr}`,
      `DTEND;TZID=Asia/Tokyo:${endStr}`,
      `SUMMARY:${item.icon} ${item.desc}`,
      `DESCRIPTION:ジーナ式スケジュール (${data.label})`,
      'RRULE:FREQ=DAILY',
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');

  const icsContent = lines.join('\r\n');
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `tiny-routine-${data.label}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  // Show feedback
  const btn = document.getElementById('export-cal-btn');
  const original = btn.textContent;
  btn.textContent = '✓ ダウンロード完了！';
  btn.style.background = '#e6f9ee';
  btn.style.color = '#1e7e34';
  setTimeout(() => {
    btn.textContent = original;
    btn.style.background = '';
    btn.style.color = '';
  }, 2500);
}

// ── Tracker ──
function getLog() {
  const today = new Date().toDateString();
  const stored = localStorage.getItem('babyLog_' + today);
  return stored ? JSON.parse(stored) : [];
}

function saveLog(log) {
  const today = new Date().toDateString();
  localStorage.setItem('babyLog_' + today, JSON.stringify(log));
}

// ── Feed Choice (母乳 / ミルク) ──
let bfInterval = null;
let bfStart    = null;
let bfSide     = null; // 'left' | 'right'

function showFeedChoice() {
  document.getElementById('feed-choice-panel').classList.remove('hidden');
  document.getElementById('ml-panel').classList.add('hidden');
  document.getElementById('bf-timer-panel').classList.add('hidden');
  document.getElementById('memo-panel').classList.add('hidden');
}

function cancelFeedChoice() {
  document.getElementById('feed-choice-panel').classList.add('hidden');
}

function startBottle() {
  document.getElementById('feed-choice-panel').classList.add('hidden');
  showMlInput();
}

function startBreastfeed() {
  document.getElementById('feed-choice-panel').classList.add('hidden');
  document.getElementById('bf-timer-panel').classList.remove('hidden');
  document.getElementById('bf-side-select').classList.remove('hidden');
  document.getElementById('bf-timer-active').classList.add('hidden');
  bfSide = null;
}

function startBfTimer(side) {
  bfSide = side;
  document.getElementById('bf-side-select').classList.add('hidden');
  document.getElementById('bf-timer-active').classList.remove('hidden');
  document.getElementById('bf-side-label').textContent = side === 'left' ? '🤱 母乳（左）' : '🤱 母乳（右）';
  document.getElementById('bf-clock').textContent = '00:00';
  bfStart = new Date();
  bfInterval = setInterval(() => {
    const elapsed = Math.floor((new Date() - bfStart) / 1000);
    const m = String(Math.floor(elapsed / 60)).padStart(2, '0');
    const s = String(elapsed % 60).padStart(2, '0');
    document.getElementById('bf-clock').textContent = `${m}:${s}`;
  }, 1000);
}

function cancelBreastfeed() {
  if (bfInterval) { clearInterval(bfInterval); bfInterval = null; }
  bfStart = null;
  bfSide = null;
  document.getElementById('bf-timer-panel').classList.add('hidden');
  document.getElementById('bf-clock').textContent = '00:00';
}

function stopBreastfeedTimer() {
  if (!bfInterval) return;
  clearInterval(bfInterval); bfInterval = null;
  const elapsed = Math.floor((new Date() - bfStart) / 1000);
  bfStart = null;
  document.getElementById('bf-timer-panel').classList.add('hidden');
  document.getElementById('bf-clock').textContent = '00:00';

  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const sideLabel = bfSide === 'left' ? '左' : bfSide === 'right' ? '右' : '';
  const sideStr   = sideLabel ? `（${sideLabel}）` : '';
  const label = secs > 0 ? `🤱 母乳${sideStr} ${mins}分${secs}秒` : `🤱 母乳${sideStr} ${mins}分`;

  // Save immediately to main log
  const entry = { type: 'feed', subtype: 'breastfeed', side: bfSide, time: timeStr, label, duration: elapsed };
  bfSide = null;
  saveAndRender(entry);

  // Memo panel optionally annotates the just-saved entry
  pendingEntry = null; // entry already saved; memo will patch index 0
  pendingEntryIsSaved = true;
  document.getElementById('memo-panel').classList.remove('hidden');
  document.getElementById('memo-input').value = '';
}

function showMlInput() {
  document.getElementById('ml-panel').classList.remove('hidden');
  document.getElementById('ml-input').value = '';
  document.getElementById('ml-input').focus();
}

function cancelMlInput() {
  document.getElementById('ml-panel').classList.add('hidden');
}

// pending entry waiting for memo
let pendingEntry = null;
let pendingEntryIsSaved = false; // true when entry already saved; memo just patches index 0

function confirmFeed() {
  const ml = parseInt(document.getElementById('ml-input').value);
  document.getElementById('ml-panel').classList.add('hidden');
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const label = ml && !isNaN(ml) ? `🍼 授乳 ${ml}ml` : '🍼 授乳';
  const entry = { type: 'feed', time: timeStr, label, ml: (!isNaN(ml) && ml) ? ml : null };
  saveAndRender(entry);
  pendingEntry = null;
  pendingEntryIsSaved = true;
  document.getElementById('memo-panel').classList.remove('hidden');
  document.getElementById('memo-input').value = '';
}

function cancelMemo() {
  if (pendingEntry) { saveAndRender(pendingEntry); pendingEntry = null; }
  pendingEntryIsSaved = false;
  document.getElementById('memo-panel').classList.add('hidden');
}

function confirmMemo() {
  const memo = document.getElementById('memo-input').value.trim();
  if (pendingEntry) {
    if (memo) pendingEntry.memo = memo;
    saveAndRender(pendingEntry);
    pendingEntry = null;
  } else if (pendingEntryIsSaved && memo) {
    // Patch memo onto the most-recently saved entry (index 0)
    const log = getLog();
    if (log.length > 0) { log[0].memo = memo; saveLog(log); renderLog(); }
  }
  pendingEntryIsSaved = false;
  document.getElementById('memo-panel').classList.add('hidden');
}

function saveAndRender(entry) {
  const log = getLog();
  log.unshift(entry);
  saveLog(log);
  renderLog();
  renderDaySummary();
}

function logEvent(type, ml = null, memo = null) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const labels = { feed: '🍼 授乳', nap: '😴 睡眠', sleep: '😴 睡眠', wake: '☀️ 起床', night: '🌙 就寝', bath: '🛁 お風呂' };
  const label = type === 'feed' && ml ? `🍼 授乳 ${ml}ml` : labels[type];
  const entry = { type, time: timeStr, label, ml: ml || null };
  if (memo) entry.memo = memo;
  saveAndRender(entry);
}

function showTempInput() {
  document.getElementById('temp-panel').classList.remove('hidden');
  document.getElementById('temp-input').value = '';
  document.getElementById('temp-input').focus();
}
function cancelTempInput() {
  document.getElementById('temp-panel').classList.add('hidden');
}
function confirmTemp() {
  const val = parseFloat(document.getElementById('temp-input').value);
  if (isNaN(val) || val < 34 || val > 42) {
    alert('体温は34〜42°Cの範囲で入力してください。');
    return;
  }
  document.getElementById('temp-panel').classList.add('hidden');
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const fever = val >= 37.5;
  const label = `🌡️ 体温 ${val}°C${fever ? ' 🔴' : ''}`;
  saveAndRender({ type: 'temp', time: timeStr, label, value: val });
}

function logDiaper(type) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const labels = { wet: '💧 おしっこ', poop: '💩 うんち', both: '💧💩 両方' };
  saveAndRender({ type: 'diaper', subtype: type, time: timeStr, label: labels[type] });
}

function renderLog() {
  const log = getLog();
  const container = document.getElementById('tracker-log');
  if (log.length === 0) {
    container.innerHTML = '<p class="empty-log">まだ記録がありません。上のボタンをタップして始めましょう。</p>';
    return;
  }
  const todayKey = new Date().toDateString();
  container.innerHTML = log.map((entry, index) => `
    <div class="log-entry" style="flex-direction:column;align-items:flex-start;gap:4px">
      <div style="display:flex;align-items:center;gap:10px;width:100%">
        <span class="log-time">${entry.time}</span>
        <span style="flex:1">${entry.label}</span>
        <button class="quick-memo-btn" onclick="openQuickMemo('${todayKey}', ${index})" title="メモ">${entry.memo ? '📝' : '💬'}</button>
        <button class="edit-entry-btn" onclick="editEntry('${todayKey}', ${index}, false)" title="編集">✏️</button>
        <button class="delete-entry-btn" onclick="deleteEntry(${index})" title="削除">✕</button>
      </div>
      ${entry.memo ? `<div style="font-size:0.78rem;color:var(--text-light);padding-left:62px;font-weight:600">📝 ${entry.memo}</div>` : ''}
    </div>
  `).join('');
}

function deleteEntry(index) {
  const log = getLog();
  log.splice(index, 1);
  saveLog(log);
  renderLog();
  renderDaySummary();
}

function clearLog() {
  const today = new Date().toDateString();
  localStorage.removeItem('babyLog_' + today);
  renderLog();
  renderDaySummary();
}

// ── Quick Memo ──
let qmDateKey = null;
let qmIndex   = null;

function openQuickMemo(dateKey, index) {
  qmDateKey = dateKey;
  qmIndex   = index;
  const log   = JSON.parse(localStorage.getItem('babyLog_' + dateKey) || '[]');
  const entry = log[index];
  document.getElementById('quick-memo-label').textContent = `📝 ${entry?.label || 'メモ'}`;
  document.getElementById('quick-memo-input').value = entry?.memo || '';
  document.getElementById('quick-memo-overlay').classList.remove('hidden');
  setTimeout(() => document.getElementById('quick-memo-input').focus(), 50);
}

function closeQuickMemo() {
  document.getElementById('quick-memo-overlay').classList.add('hidden');
  qmDateKey = null;
  qmIndex   = null;
}

function saveQuickMemo() {
  const memo = document.getElementById('quick-memo-input').value.trim();
  const log  = JSON.parse(localStorage.getItem('babyLog_' + qmDateKey) || '[]');
  if (log[qmIndex]) {
    if (memo) log[qmIndex].memo = memo;
    else delete log[qmIndex].memo;
    localStorage.setItem('babyLog_' + qmDateKey, JSON.stringify(log));
    renderLog();
    const hs = document.getElementById('history-section');
    if (hs && !hs.classList.contains('hidden')) renderHistory(currentPeriod);
  }
  closeQuickMemo();
}

// ── Edit Entry ──
let editEntryDateKey = null;
let editEntryIndex = null;
let editEntryIsNursing = false;

function editEntry(dateKey, index, isNursing) {
  editEntryDateKey = dateKey;
  editEntryIndex = index;
  editEntryIsNursing = isNursing;

  const storagePrefix = isNursing ? 'nursingLog_' : 'babyLog_';
  const log = JSON.parse(localStorage.getItem(storagePrefix + dateKey) || '[]');
  const entry = log[index];
  if (!entry) return;

  // Convert dateKey ("Wed Mar 11 2026") to YYYY-MM-DD for the date input
  const d = new Date(dateKey);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  document.getElementById('edit-date-input').value = `${yyyy}-${mm}-${dd}`;
  document.getElementById('edit-time-input').value = entry.time || '';

  const mlField   = document.getElementById('edit-ml-field');
  const tempField = document.getElementById('edit-temp-field');
  const isBottleFeed = entry.type === 'feed' && entry.subtype !== 'breastfeed';
  const isTemp       = entry.type === 'temp';

  if (isBottleFeed) {
    mlField.classList.remove('hidden');
    document.getElementById('edit-ml-input').value = entry.ml || '';
  } else {
    mlField.classList.add('hidden');
    document.getElementById('edit-ml-input').value = '';
  }

  if (isTemp) {
    tempField.classList.remove('hidden');
    document.getElementById('edit-temp-input').value = entry.value || '';
  } else {
    tempField.classList.add('hidden');
    document.getElementById('edit-temp-input').value = '';
  }

  document.getElementById('edit-memo-input').value = entry.memo || '';
  document.getElementById('edit-entry-overlay').classList.remove('hidden');
}

function closeEntryEdit() {
  document.getElementById('edit-entry-overlay').classList.add('hidden');
  editEntryDateKey = null;
  editEntryIndex = null;
  editEntryIsNursing = false;
}

function saveEntryEdit() {
  if (editEntryDateKey === null || editEntryIndex === null) return;

  const storagePrefix = editEntryIsNursing ? 'nursingLog_' : 'babyLog_';
  const oldLog = JSON.parse(localStorage.getItem(storagePrefix + editEntryDateKey) || '[]');
  const entry = { ...oldLog[editEntryIndex] };
  if (!entry) { closeEntryEdit(); return; }

  // New date key
  const dateVal = document.getElementById('edit-date-input').value;
  const [y, mo, dy] = dateVal.split('-').map(Number);
  const newDateKey = new Date(y, mo - 1, dy).toDateString();

  // New time
  entry.time = document.getElementById('edit-time-input').value || entry.time;

  // ml (bottle feed)
  const mlField = document.getElementById('edit-ml-field');
  if (!mlField.classList.contains('hidden')) {
    const mlVal = parseInt(document.getElementById('edit-ml-input').value);
    entry.ml = isNaN(mlVal) ? null : mlVal;
    entry.label = entry.ml ? `🍼 授乳 ${entry.ml}ml` : '🍼 授乳';
  }

  // temp
  const tempField = document.getElementById('edit-temp-field');
  if (!tempField.classList.contains('hidden')) {
    const tVal = parseFloat(document.getElementById('edit-temp-input').value);
    if (!isNaN(tVal)) {
      entry.value = tVal;
      const fever = tVal >= 37.5;
      entry.label = `🌡️ 体温 ${tVal}°C${fever ? ' 🔴' : ''}`;
    }
  }

  // memo
  const memo = document.getElementById('edit-memo-input').value.trim();
  if (memo) entry.memo = memo;
  else delete entry.memo;

  if (newDateKey !== editEntryDateKey) {
    // Move entry to a different day
    oldLog.splice(editEntryIndex, 1);
    if (oldLog.length === 0) localStorage.removeItem(storagePrefix + editEntryDateKey);
    else localStorage.setItem(storagePrefix + editEntryDateKey, JSON.stringify(oldLog));

    const newLog = JSON.parse(localStorage.getItem(storagePrefix + newDateKey) || '[]');
    newLog.push(entry);
    newLog.sort((a, b) => (a.time || '').localeCompare(b.time || ''));
    localStorage.setItem(storagePrefix + newDateKey, JSON.stringify(newLog));
  } else {
    oldLog[editEntryIndex] = entry;
    localStorage.setItem(storagePrefix + editEntryDateKey, JSON.stringify(oldLog));
  }

  closeEntryEdit();
  renderLog();
  renderDaySummary();
  const historySection = document.getElementById('history-section');
  if (historySection && !historySection.classList.contains('hidden')) {
    renderHistory(currentPeriod);
  }
}

// ── History & Trends ──
let currentPeriod = 'week';

function getLogsForRange(daysBack) {
  const logs = [];
  for (let i = 0; i < daysBack; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = 'babyLog_' + d.toDateString();
    const stored = localStorage.getItem(key);
    logs.push({ date: new Date(d), dateStr: d.toDateString(), entries: stored ? JSON.parse(stored) : [] });
  }
  return logs;
}

function getAllStoredLogs() {
  const logs = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key.startsWith('babyLog_')) continue;
    const dateStr = key.replace('babyLog_', '');
    const d = new Date(dateStr);
    if (isNaN(d)) continue;
    logs.push({ date: d, dateStr, entries: JSON.parse(localStorage.getItem(key)) });
  }
  return logs.sort((a, b) => b.date - a.date);
}

function showHistory() {
  document.getElementById('history-section').classList.remove('hidden');
  document.getElementById('history-section').scrollIntoView({ behavior: 'smooth' });
  renderHistory(currentPeriod);
}

document.getElementById('close-history-btn').addEventListener('click', () => {
  document.getElementById('history-section').classList.add('hidden');
});

// Period tab clicks
document.querySelectorAll('.period-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.period-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentPeriod = btn.dataset.period;
    renderHistory(currentPeriod);
  });
});

function sleepMinutesFromEntries(entries) {
  function toMin(t) {
    if (!t) return null;
    const m = t.match(/(\d{1,2}):(\d{2})/);
    return m ? parseInt(m[1]) * 60 + parseInt(m[2]) : null;
  }
  const isSleep = e => e.type === 'sleep' || e.type === 'nap' || e.type === 'night';
  const chrono = [...entries].reverse();
  let napMin = 0, nightMin = 0, sleepStart = null, sleepIsNight = false;
  for (const e of chrono) {
    if (isSleep(e) && sleepStart === null) {
      sleepStart = toMin(e.time);
      sleepIsNight = sleepStart !== null && sleepStart >= 19 * 60;
    } else if (e.type === 'wake' && sleepStart !== null) {
      const wakeM = toMin(e.time);
      if (wakeM !== null) {
        let dur = wakeM - sleepStart;
        if (dur < 0) dur += 24 * 60;
        if (sleepIsNight) nightMin += dur; else napMin += dur;
      }
      sleepStart = null;
    }
  }
  return { napMin, nightMin };
}

function calcStats(logs) {
  const recorded = logs.filter(l => l.entries.length > 0);
  const days     = recorded.length;
  const entries  = logs.flatMap(l => l.entries);

  const totalMl    = entries.filter(e => e.type === 'feed' && e.ml).reduce((s,e) => s + e.ml, 0);
  const hasMl      = entries.some(e => e.type === 'feed' && e.ml);
  const totalBfSec = entries.filter(e => e.type === 'feed' && e.subtype === 'breastfeed').reduce((s,e) => s + (e.duration||0), 0);
  const hasBf      = entries.some(e => e.type === 'feed' && e.subtype === 'breastfeed');

  let totalNapMin = 0, totalNightMin = 0;
  recorded.forEach(l => {
    const { napMin, nightMin } = sleepMinutesFromEntries(l.entries);
    totalNapMin += napMin;
    totalNightMin += nightMin;
  });

  const poops = entries.filter(e => e.type === 'diaper' && (e.subtype === 'poop' || e.subtype === 'both')).length;
  const wees  = entries.filter(e => e.type === 'diaper' && (e.subtype === 'wet'  || e.subtype === 'both')).length;
  const feeds = entries.filter(e => e.type === 'feed').length;

  return {
    days,
    avgMlDay:    hasMl && days > 0 ? Math.round(totalMl / days) : null,
    avgBfMin:    hasBf && days > 0 ? Math.round(totalBfSec / 60 / days) : null,
    avgNapMin:   days > 0 ? Math.round(totalNapMin  / days) : null,
    avgNightMin: days > 0 ? Math.round(totalNightMin / days) : null,
    avgPoops:    days > 0 ? (poops / days).toFixed(1) : null,
    avgWees:     days > 0 ? (wees  / days).toFixed(1) : null,
    avgFeeds:    days > 0 ? (feeds / days).toFixed(1) : 0,
  };
}

function renderStats(current, prev) {
  function fmtMin(min) {
    if (!min) return '—';
    return min >= 60 ? `${Math.floor(min/60)}h${min%60>0 ? min%60+'m':''}` : `${min}m`;
  }
  function trend(curr, prev, lowerIsBetter) {
    if (prev == null || prev === 0 || curr == null) return '';
    const diff = parseFloat(curr) - parseFloat(prev);
    if (diff === 0) return `<span class="trend flat">→</span>`;
    const up = diff > 0;
    const good = lowerIsBetter ? !up : up;
    return `<span class="trend ${good ? 'down' : 'up'}">${up ? '▲' : '▼'}${Math.abs(diff).toFixed(diff < 1 ? 1 : 0)}</span>`;
  }

  const cards = [
    { cls: 'feed-stat',   icon: '🍼', value: current.avgMlDay   != null ? current.avgMlDay + 'ml'  : '—', label: 'ミルク/日',  tr: trend(current.avgMlDay,   prev?.avgMlDay) },
    { cls: 'bf-stat',     icon: '🤱', value: current.avgBfMin   != null ? current.avgBfMin + '分'   : '—', label: '母乳/日',    tr: trend(current.avgBfMin,   prev?.avgBfMin) },
    { cls: 'nap-stat',    icon: '🌤', value: fmtMin(current.avgNapMin),   label: '昼寝/日',    tr: trend(current.avgNapMin,   prev?.avgNapMin) },
    { cls: 'night-stat',  icon: '🌙', value: fmtMin(current.avgNightMin), label: '夜間睡眠/日', tr: trend(current.avgNightMin, prev?.avgNightMin) },
    { cls: 'diaper-stat', icon: '💩', value: current.avgPoops   != null ? current.avgPoops           : '—', label: 'うんち/日',  tr: trend(current.avgPoops,   prev?.avgPoops) },
    { cls: 'wee-stat',    icon: '💧', value: current.avgWees    != null ? current.avgWees             : '—', label: 'おしっこ/日', tr: trend(current.avgWees,    prev?.avgWees) },
  ];

  document.getElementById('stats-grid').innerHTML = cards.map(c => `
    <div class="stat-card ${c.cls}">
      <div class="stat-icon-lg">${c.icon}</div>
      <div class="stat-value">${c.value}${c.tr}</div>
      <div class="stat-label">${c.label}</div>
    </div>`).join('') + `
    <div class="stat-card stat-days-card">
      <div class="stat-value">${current.days}</div>
      <div class="stat-label">記録した日数</div>
    </div>`;
}


function renderHistory(period) {
  const dayNames7 = ['日','月','火','水','木','金','土'];
  const badge = document.getElementById('comparison-badge');

  if (period === 'week') {
    const thisWeek = getLogsForRange(7).reverse();
    const lastWeek = getLogsForRange(14).slice(7).reverse();
    const curr = calcStats(thisWeek);
    const prev = calcStats(lastWeek);
    renderStats(curr, prev);
    if (prev.days > 0) {
      const diff = (parseFloat(curr.avgFeeds) - parseFloat(prev.avgFeeds)).toFixed(1);
      badge.textContent = `先週比: 授乳 ${diff > 0 ? '+' : ''}${diff}回/日`;
      badge.className = `comparison-badge ${diff > 0 ? 'up' : diff < 0 ? 'down' : 'flat'}`;
    } else {
      badge.className = 'comparison-badge hidden';
    }

  } else if (period === 'month') {
    const thisMonth = getLogsForRange(30).reverse();
    const lastMonth = getLogsForRange(60).slice(30).reverse();
    const curr = calcStats(thisMonth);
    const prev = calcStats(lastMonth);
    renderStats(curr, prev);
    if (prev.days > 0) {
      const diff = (parseFloat(curr.avgFeeds) - parseFloat(prev.avgFeeds)).toFixed(1);
      badge.textContent = `先月比: 授乳 ${diff > 0 ? '+' : ''}${diff}回/日`;
      badge.className = `comparison-badge ${diff > 0 ? 'up' : diff < 0 ? 'down' : 'flat'}`;
    } else {
      badge.className = 'comparison-badge hidden';
    }

  }
}

// ── Reminders / Notifications ──
function enableReminders() {
  if (!('Notification' in window)) {
    alert('お使いのブラウザは通知に対応していません。ChromeまたはSafariをお試しください。');
    return;
  }
  Notification.requestPermission().then(permission => {
    if (permission === 'granted') {
      notificationsEnabled = true;
      document.getElementById('reminder-status').classList.add('hidden');
      document.getElementById('active-reminders').classList.remove('hidden');
      startReminderCheck();
      updateNextReminder();
    } else {
      alert('この機能を使うには、ブラウザの設定で通知を許可してください。');
    }
  });
}

function disableReminders() {
  notificationsEnabled = false;
  clearInterval(reminderInterval);
  document.getElementById('active-reminders').classList.add('hidden');
  document.getElementById('reminder-status').classList.remove('hidden');
}

function startReminderCheck() {
  reminderInterval = setInterval(() => {
    checkScheduleReminders();
  }, 60000);
}

function checkScheduleReminders() {
  if (!selectedAge || !notificationsEnabled) return;
  const data = schedules[selectedAge];
  if (!data) return;

  const now = new Date();
  const currentHour = now.getHours();
  const currentMin = now.getMinutes();

  data.items.forEach(item => {
    if (item.time === 'Night') return;
    const match = item.time.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!match) return;

    let hour = parseInt(match[1]);
    const min = parseInt(match[2]);
    const period = match[3].toUpperCase();
    if (period === 'PM' && hour !== 12) hour += 12;
    if (period === 'AM' && hour === 12) hour = 0;

    if (hour === currentHour && min - 5 === currentMin) {
      new Notification('Tiny Routine', {
        body: `${item.time}の予定: ${item.icon} ${item.desc}`,
        icon: '🌙'
      });
    }
  });
}

function updateNextReminder() {
  if (!selectedAge) return;
  const data = schedules[selectedAge];
  if (!data) return;

  const now = new Date();
  let nextItem = null;
  let nextDiff = Infinity;

  data.items.forEach(item => {
    if (item.time === 'Night') return;
    const match = item.time.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!match) return;

    let hour = parseInt(match[1]);
    const min = parseInt(match[2]);
    const period = match[3].toUpperCase();
    if (period === 'PM' && hour !== 12) hour += 12;
    if (period === 'AM' && hour === 12) hour = 0;

    const eventTime = new Date();
    eventTime.setHours(hour, min, 0, 0);
    const diff = eventTime - now;
    if (diff > 0 && diff < nextDiff) {
      nextDiff = diff;
      nextItem = item;
    }
  });

  const el = document.getElementById('next-reminder');
  if (nextItem) {
    const mins = Math.round(nextDiff / 60000);
    el.textContent = `次の予定: ${nextItem.icon} ${nextItem.desc}（${nextItem.time}、あと${mins}分）`;
  } else {
    el.textContent = '本日の予定はすべて終わりました。';
  }
}

// ── Nursing Timer ──
let nursingInterval = null;
let nursingStart = null;
let nursingSide = null;

function selectSide(side) {
  if (nursingInterval) return; // already running
  nursingSide = side;
  nursingStart = new Date();
  document.querySelectorAll('.nursing-side-btn').forEach(b => b.classList.remove('active'));
  const map = { left: 'btn-left', right: 'btn-right', bottle: 'btn-bottle' };
  document.getElementById(map[side]).classList.add('active');
  const sideLabels = { left: '左胸', right: '右胸', bottle: 'ミルク' };
  document.getElementById('timer-side-label').textContent = sideLabels[side];
  document.getElementById('nursing-timer-display').classList.remove('hidden');
  nursingInterval = setInterval(updateNursingClock, 1000);
}

function updateNursingClock() {
  const elapsed = Math.floor((new Date() - nursingStart) / 1000);
  const m = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const s = String(elapsed % 60).padStart(2, '0');
  document.getElementById('timer-clock').textContent = `${m}:${s}`;
}

function stopNursingTimer() {
  if (!nursingInterval) return;
  clearInterval(nursingInterval);
  nursingInterval = null;
  const elapsed = Math.floor((new Date() - nursingStart) / 1000);
  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;
  const sideLabels = { left: '左胸', right: '右胸', bottle: 'ミルク' };
  const label = `🍼 授乳（${sideLabels[nursingSide]}）${mins}分${secs}秒`;
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  saveAndRender({ type: 'feed', time: timeStr, label, ml: null });

  // Reset UI
  document.getElementById('nursing-timer-display').classList.add('hidden');
  document.getElementById('timer-clock').textContent = '00:00';
  document.querySelectorAll('.nursing-side-btn').forEach(b => b.classList.remove('active'));
  nursingSide = null;
  renderDaySummary();
}

function getNursingLog() {
  const today = new Date().toDateString();
  const stored = localStorage.getItem('nursingLog_' + today);
  return stored ? JSON.parse(stored) : [];
}

function saveNursingLog(log) {
  const today = new Date().toDateString();
  localStorage.setItem('nursingLog_' + today, JSON.stringify(log));
}

function renderDaySummary() {
  const el = document.getElementById('day-summary');
  if (!el) return;

  const log = getLog();

  // ── Feed totals ──
  const bfEntries     = log.filter(e => e.type === 'feed' && e.subtype === 'breastfeed');
  const bottleEntries = log.filter(e => e.type === 'feed' && e.subtype !== 'breastfeed');
  const totalMl       = bottleEntries.reduce((sum, e) => sum + (e.ml || 0), 0);
  const totalBfSec    = bfEntries.reduce((sum, e) => sum + (e.duration || 0), 0);
  const bfLeftCount   = bfEntries.filter(e => e.side === 'left').length;
  const bfRightCount  = bfEntries.filter(e => e.side === 'right').length;
  const totalFeeds    = bfEntries.length + bottleEntries.length;

  // ── Diaper totals ──
  const diapers   = log.filter(e => e.type === 'diaper');
  const wetCount  = diapers.filter(e => e.subtype === 'wet'  || e.subtype === 'both').length;
  const poopCount = diapers.filter(e => e.subtype === 'poop' || e.subtype === 'both').length;

  // ── Sleep totals + durations ──
  function toMin(timeStr) {
    if (!timeStr) return null;
    const m = timeStr.match(/(\d{1,2}):(\d{2})/);
    return m ? parseInt(m[1]) * 60 + parseInt(m[2]) : null;
  }
  function fmtMin(min) {
    return min >= 60
      ? `${Math.floor(min / 60)}時間${min % 60 > 0 ? (min % 60) + '分' : ''}`
      : `${min}分`;
  }

  const isSleep = e => e.type === 'sleep' || e.type === 'nap' || e.type === 'night';
  const chronoLog = [...log].reverse(); // oldest first
  const nowMin = new Date().getHours() * 60 + new Date().getMinutes();

  let napCount = 0, nightCount = 0, napMin = 0, nightMin = 0;
  let sleepStart = null, sleepIsNight = false;
  let sleeping = false; // currently mid-sleep with no wake yet

  for (const entry of chronoLog) {
    if (isSleep(entry) && sleepStart === null) {
      sleepStart = toMin(entry.time);
      sleepIsNight = (sleepStart !== null && sleepStart >= 19 * 60);
      if (sleepIsNight) nightCount++; else napCount++;
      sleeping = true;
    } else if (entry.type === 'wake' && sleepStart !== null) {
      const wakeM = toMin(entry.time);
      if (wakeM !== null) {
        let dur = wakeM - sleepStart;
        if (dur < 0) dur += 24 * 60;
        if (sleepIsNight) nightMin += dur; else napMin += dur;
      }
      sleepStart = null;
      sleeping = false;
    }
  }

  // Still sleeping — add in-progress duration up to now
  if (sleepStart !== null) {
    let dur = nowMin - sleepStart;
    if (dur < 0) dur += 24 * 60;
    if (sleepIsNight) nightMin += dur; else napMin += dur;
  }

  const sleepTotal = napCount + nightCount;
  const totalSleepMin = napMin + nightMin;

  // ── Temperature ──
  const tempEntries = log.filter(e => e.type === 'temp');
  const maxTemp = tempEntries.length > 0 ? Math.max(...tempEntries.map(e => e.value)) : null;
  const lastTemp = tempEntries.length > 0 ? tempEntries[0] : null; // log is newest-first

  const hasAny = totalFeeds > 0 || diapers.length > 0 || sleepTotal > 0 || tempEntries.length > 0;
  if (!hasAny) {
    el.innerHTML = '<p class="empty-log" style="margin-top:4px">まだ記録がありません。</p>';
    return;
  }

  // Feed detail lines
  const feedLines = [];
  if (bottleEntries.length > 0) feedLines.push(`ミルク ${totalMl > 0 ? totalMl + 'ml' : bottleEntries.length + '回'}`);
  if (bfEntries.length > 0) {
    const bfMin = Math.floor(totalBfSec / 60);
    const bfSec = totalBfSec % 60;
    const bfTimeStr = bfMin > 0 ? `${bfMin}分${bfSec > 0 ? bfSec + '秒' : ''}` : `${bfSec}秒`;
    feedLines.push(`母乳 ${bfTimeStr}`);
    if (bfLeftCount  > 0) feedLines.push(`← 左 ${bfLeftCount}回`);
    if (bfRightCount > 0) feedLines.push(`右 → ${bfRightCount}回`);
  }

  el.innerHTML = `
    <p class="section-sub">📊 今日のまとめ</p>
    <div class="day-summary-grid">
      ${totalFeeds > 0 ? `
      <div class="summary-card">
        <div class="summary-icon">🍼</div>
        <div class="summary-label">授乳</div>
        <div class="summary-value">${totalFeeds}回</div>
        ${feedLines.map(l => `<div class="summary-detail">${l}</div>`).join('')}
      </div>` : ''}
      ${diapers.length > 0 ? `
      <div class="summary-card">
        <div class="summary-icon">👶</div>
        <div class="summary-label">おむつ</div>
        <div class="summary-value">${diapers.length}回</div>
        ${wetCount  > 0 ? `<div class="summary-detail">💧 ${wetCount}回</div>` : ''}
        ${poopCount > 0 ? `<div class="summary-detail">💩 ${poopCount}回</div>` : ''}
      </div>` : ''}
      ${sleepTotal > 0 ? `
      <div class="summary-card">
        <div class="summary-icon">😴${sleeping ? '💤' : ''}</div>
        <div class="summary-label">睡眠</div>
        <div class="summary-value">${sleepTotal}回</div>
        ${totalSleepMin > 0 ? `<div class="summary-detail" style="font-size:0.85rem;font-weight:800;color:var(--text-dark)">計 ${fmtMin(totalSleepMin)}${sleeping ? '〜' : ''}</div>` : ''}
        ${napCount   > 0 ? `<div class="summary-detail">🌤 昼寝 ${napMin   > 0 ? fmtMin(napMin)   : napCount + '回'}</div>` : ''}
        ${nightCount > 0 ? `<div class="summary-detail">🌙 夜間 ${nightMin > 0 ? fmtMin(nightMin) : nightCount + '回'}</div>` : ''}
      </div>` : ''}
      ${tempEntries.length > 0 ? `
      <div class="summary-card${maxTemp >= 37.5 ? ' temp-fever' : ''}">
        <div class="summary-icon">🌡️</div>
        <div class="summary-label">体温</div>
        <div class="summary-value">${lastTemp.value}°C</div>
        ${tempEntries.length > 1 ? `<div class="summary-detail">最高 ${maxTemp}°C</div>` : ''}
        ${maxTemp >= 37.5 ? `<div class="summary-detail" style="color:#e53e3e;font-weight:700">発熱</div>` : ''}
      </div>` : ''}
    </div>
  `;
}

// ── Growth Chart ──
let currentGrowthMetric = 'weight';

function saveGrowth() {
  const weight = parseFloat(document.getElementById('weight-input').value);
  const height = parseFloat(document.getElementById('height-input').value);
  if (isNaN(weight) && isNaN(height)) return;
  // Sanity check: height in cm should be much larger than weight in kg
  if (!isNaN(weight) && !isNaN(height) && height < weight * 3) {
    alert('身長(cm)と体重(kg)が逆になっている可能性があります。確認してください。');
    return;
  }
  const records = JSON.parse(localStorage.getItem('growthRecords') || '[]');
  const today = new Date().toISOString().slice(0, 10);
  const existing = records.findIndex(r => r.date === today);
  const entry = { date: today, weight: isNaN(weight) ? null : weight, height: isNaN(height) ? null : height };
  if (existing >= 0) records[existing] = entry;
  else records.push(entry);
  records.sort((a, b) => a.date.localeCompare(b.date));
  localStorage.setItem('growthRecords', JSON.stringify(records));
  document.getElementById('weight-input').value = '';
  document.getElementById('height-input').value = '';
  renderGrowthChart(currentGrowthMetric);
}

function switchGrowthChart(metric, btn) {
  currentGrowthMetric = metric;
  document.querySelectorAll('.growth-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderGrowthChart(metric);
  renderGrowthLog(metric);
}

function renderGrowthChart(metric) {
  const records = JSON.parse(localStorage.getItem('growthRecords') || '[]')
    .filter(r => r[metric] !== null);
  const canvas = document.getElementById('growth-canvas');
  const empty  = document.getElementById('growth-empty');
  if (!canvas) return;

  if (records.length < 2) {
    canvas.style.display = 'none';
    empty.style.display = 'block';
    if (records.length === 1) empty.textContent = 'グラフを表示するには2件以上の記録が必要です。';
    else empty.textContent = 'まだ記録がありません。';
    renderGrowthLog(metric);
    return;
  }

  canvas.style.display = 'block';
  empty.style.display = 'none';
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const pad = { top: 20, right: 20, bottom: 40, left: 48 };
  ctx.clearRect(0, 0, W, H);

  const values = records.map(r => r[metric]);
  const minV = Math.min(...values) * 0.97;
  const maxV = Math.max(...values) * 1.03;
  const toX = i => pad.left + (i / (records.length - 1)) * (W - pad.left - pad.right);
  const toY = v => pad.top + (1 - (v - minV) / (maxV - minV)) * (H - pad.top - pad.bottom);

  // Grid lines
  ctx.strokeStyle = '#ece8f5';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (i / 4) * (H - pad.top - pad.bottom);
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(W - pad.right, y); ctx.stroke();
    const val = (maxV - (i / 4) * (maxV - minV)).toFixed(metric === 'weight' ? 1 : 0);
    ctx.fillStyle = '#9898b0'; ctx.font = '11px Nunito, sans-serif'; ctx.textAlign = 'right';
    ctx.fillText(val, pad.left - 6, y + 4);
  }

  // Line
  ctx.strokeStyle = '#6c47b8'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
  ctx.beginPath();
  records.forEach((r, i) => {
    const x = toX(i), y = toY(r[metric]);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Fill under line
  ctx.beginPath();
  records.forEach((r, i) => { const x = toX(i), y = toY(r[metric]); i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); });
  ctx.lineTo(toX(records.length - 1), H - pad.bottom);
  ctx.lineTo(toX(0), H - pad.bottom);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, pad.top, 0, H - pad.bottom);
  grad.addColorStop(0, 'rgba(108,71,184,0.15)');
  grad.addColorStop(1, 'rgba(108,71,184,0)');
  ctx.fillStyle = grad; ctx.fill();

  // Dots + date labels
  records.forEach((r, i) => {
    const x = toX(i), y = toY(r[metric]);
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#6c47b8'; ctx.fill();
    ctx.strokeStyle = 'white'; ctx.lineWidth = 2; ctx.stroke();
    if (i % Math.ceil(records.length / 5) === 0 || i === records.length - 1) {
      const label = r.date.slice(5).replace('-', '/');
      ctx.fillStyle = '#9898b0'; ctx.font = '10px Nunito, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(label, x, H - pad.bottom + 14);
    }
  });

  renderGrowthLog(currentGrowthMetric);
}

function renderGrowthLog(metric) {
  const logEl = document.getElementById('growth-log');
  if (!logEl) return;
  const m = metric || currentGrowthMetric || 'weight';
  const isWeight = m === 'weight';
  const all = JSON.parse(localStorage.getItem('growthRecords') || '[]')
    .filter(r => isWeight ? r.weight !== null && r.weight !== undefined
                           : r.height !== null && r.height !== undefined)
    .reverse();
  if (all.length === 0) { logEl.innerHTML = ''; return; }
  logEl.innerHTML = '<div class="growth-log-list">' + all.map(r => {
    const val = isWeight ? r.weight : r.height;
    const disp = isWeight ? '⚖️ ' + val + 'kg' : '📏 ' + val + 'cm';
    return `<div class="growth-log-item" id="gli-${r.date}">
      <span class="growth-log-date">${r.date.slice(5).replace('-','/')}</span>
      <span class="growth-log-vals">${disp}</span>
      <button class="growth-log-edit" onclick="editGrowthRecord('${r.date}')">✏️</button>
      <button class="growth-log-del" onclick="deleteGrowthRecord('${r.date}')">✕</button>
    </div>`;
  }).join('') + '</div>';
}

function editGrowthRecord(date) {
  const records = JSON.parse(localStorage.getItem('growthRecords') || '[]');
  const r = records.find(x => x.date === date);
  if (!r) return;
  const el = document.getElementById('gli-' + date);
  if (!el) return;
  const wVal = (r.weight !== null && r.weight !== undefined) ? r.weight : '';
  const hVal = (r.height !== null && r.height !== undefined) ? r.height : '';
  el.className = 'growth-log-item growth-log-editing';
  el.innerHTML = `
    <div class="growth-edit-form">
      <div class="growth-edit-row">
        <label>日付</label>
        <input class="growth-edit-input" type="date" id="gedit-d-${date}" value="${date}" autocomplete="off" />
      </div>
      <div class="growth-edit-row">
        <label>体重</label>
        <input class="growth-edit-input" type="number" id="gedit-w-${date}" value="${wVal}" placeholder="kg" step="0.1" inputmode="decimal" autocomplete="off" />
        <label>身長</label>
        <input class="growth-edit-input" type="number" id="gedit-h-${date}" value="${hVal}" placeholder="cm" step="0.1" inputmode="decimal" autocomplete="off" />
      </div>
      <div class="growth-edit-row">
        <button class="growth-log-del" onclick="renderGrowthLog()">キャンセル</button>
        <button class="growth-log-save" onclick="saveGrowthEdit('${date}')">保存</button>
      </div>
    </div>`;
}

function saveGrowthEdit(date) {
  const dInput = document.getElementById('gedit-d-' + date);
  const wInput = document.getElementById('gedit-w-' + date);
  const hInput = document.getElementById('gedit-h-' + date);
  const newDate = dInput ? dInput.value : date;
  const weight = parseFloat(wInput.value);
  const height = parseFloat(hInput.value);
  const records = JSON.parse(localStorage.getItem('growthRecords') || '[]');
  const idx = records.findIndex(r => r.date === date);
  if (idx < 0) return;
  const finalDate = (newDate && newDate !== date) ? newDate : date;
  // If date changed and another record already exists for that date, merge into it
  if (finalDate !== date) {
    const dupIdx = records.findIndex((r, i) => r.date === finalDate && i !== idx);
    if (dupIdx >= 0) {
      if (!isNaN(weight)) records[dupIdx].weight = weight;
      if (!isNaN(height)) records[dupIdx].height = height;
      records.splice(idx, 1);
    } else {
      records[idx].date   = finalDate;
      records[idx].weight = isNaN(weight) ? null : weight;
      records[idx].height = isNaN(height) ? null : height;
    }
  } else {
    records[idx].weight = isNaN(weight) ? null : weight;
    records[idx].height = isNaN(height) ? null : height;
  }
  records.sort((a, b) => a.date.localeCompare(b.date));
  localStorage.setItem('growthRecords', JSON.stringify(records));
  renderGrowthChart(currentGrowthMetric);
}

function deleteGrowthRecord(date) {
  const records = JSON.parse(localStorage.getItem('growthRecords') || '[]')
    .filter(r => r.date !== date);
  localStorage.setItem('growthRecords', JSON.stringify(records));
  renderGrowthChart(currentGrowthMetric);
}

// ── Milestones ──

function getMilestoneData() {
  return JSON.parse(localStorage.getItem('milestones') || '{}');
}

function toggleMilestone(id) {
  const data = getMilestoneData();
  if (data[id]) {
    delete data[id];
  } else {
    const today = new Date();
    data[id] = `${today.getMonth()+1}月${today.getDate()}日`;
  }
  localStorage.setItem('milestones', JSON.stringify(data));
  renderMilestones();
}

function renderMilestones() {
  const data = getMilestoneData();
  const el = document.getElementById('milestone-list');
  if (!el) return;
  let html = '';
  let lastGroup = '';
  milestones.forEach(m => {
    if (m.group !== lastGroup) {
      html += `<div class="milestone-age-group">${m.group}</div>`;
      lastGroup = m.group;
    }
    const done = !!data[m.id];
    html += `
      <div class="milestone-item" onclick="toggleMilestone(${m.id})">
        <div class="milestone-check ${done ? 'done' : ''}">
          ${done ? '✓' : ''}
        </div>
        <div class="milestone-text">
          <div class="milestone-name ${done ? 'done' : ''}">${m.name}</div>
          ${done ? `<div class="milestone-date">${data[m.id]} 達成 🎉</div>` : ''}
        </div>
      </div>
    `;
  });
  el.innerHTML = html;
}

// ── Vaccine Tracker ──

function addMonths(date, months) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

function getVaccineLog() {
  return JSON.parse(localStorage.getItem('vaccineLog') || '{}');
}

function saveVaccineLog(log) {
  localStorage.setItem('vaccineLog', JSON.stringify(log));
}

function vaccineKey(id, num) { return `${id}_${num}`; }

function getDoseStatus(dose, vaccineId, birthdate) {
  const log = getVaccineLog();
  const key = vaccineKey(vaccineId, dose.num);
  if (log[key]) {
    const entry = log[key];
    // support both old string format and new object format
    if (typeof entry === 'string') return { status: 'done', date: entry };
    return { status: entry.status, date: entry.date };
  }
  const now = new Date();
  const start = addMonths(new Date(birthdate), dose.startMonth);
  const end   = addMonths(new Date(birthdate), dose.endMonth);
  if (now > end)    return { status: 'overdue' };
  if (now >= start) return { status: 'due' };
  return { status: 'upcoming', start };
}

function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`;
}

function markVaccineDone(vaccineId, doseNum) {
  const log = getVaccineLog();
  const key = vaccineKey(vaccineId, doseNum);
  const entry = log[key];
  if (entry && (typeof entry === 'string' || entry.status === 'done')) {
    if (!confirm('接種済みの記録を取り消しますか？')) return;
    delete log[key];
  } else {
    log[key] = { status: 'done', date: todayStr() };
  }
  saveVaccineLog(log);
  renderVaccines();
  updateAlerts();
}

function markVaccineBooked(vaccineId, doseNum) {
  const log = getVaccineLog();
  const key = vaccineKey(vaccineId, doseNum);
  const entry = log[key];
  if (entry && typeof entry === 'object' && entry.status === 'booked') {
    if (!confirm('予約済みの記録を取り消しますか？')) return;
    delete log[key];
  } else {
    log[key] = { status: 'booked', date: todayStr() };
  }
  saveVaccineLog(log);
  renderVaccines();
  updateAlerts();
}

function exportVaccinesToCalendar() {
  const profile = getProfile();
  if (!profile || !profile.birthdate) {
    alert('プロフィールで生年月日を登録してください。');
    return;
  }

  const log = getVaccineLog();
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Tiny Routine//Vaccine Schedule//JA',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:タイニールーティン 予防接種',
  ];

  function pad(n) { return String(n).padStart(2, '0'); }
  function dateToICS(d) {
    return `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}`;
  }
  function makeUID() { return Math.random().toString(36).slice(2) + '@tinyroutine-vaccine'; }

  let count = 0;
  vaccineData.forEach(vaccine => {
    vaccine.doses.forEach(dose => {
      const key = vaccineKey(vaccine.id, dose.num);
      if (log[key]) return; // skip already done
      const recDate = addMonths(new Date(profile.birthdate), dose.recMonth);
      const dateStr = dateToICS(recDate);
      lines.push(
        'BEGIN:VEVENT',
        `UID:${makeUID()}`,
        `DTSTART;VALUE=DATE:${dateStr}`,
        `DTEND;VALUE=DATE:${dateStr}`,
        `SUMMARY:💉 ${vaccine.name} ${dose.label}`,
        `DESCRIPTION:${babyDisplayName(profile.name)}の予防接種 — ${vaccine.name} ${dose.label}（推奨: 生後${dose.recMonth}ヶ月）`,
        'BEGIN:VALARM',
        'TRIGGER:-P3D',
        'ACTION:DISPLAY',
        `DESCRIPTION:${vaccine.name} ${dose.label}の接種予定は3日後です`,
        'END:VALARM',
        'END:VEVENT'
      );
      count++;
    });
  });

  lines.push('END:VCALENDAR');

  if (count === 0) {
    alert('カレンダーに追加するワクチンがありません（すべて接種済みです）。');
    return;
  }

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${profile.name}-vaccine-schedule.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  const btn = document.getElementById('vaccine-cal-btn');
  const orig = btn.textContent;
  btn.textContent = `✓ ${count}件ダウンロード完了！`;
  btn.style.background = '#e6f9ee';
  btn.style.color = '#1e7e34';
  setTimeout(() => { btn.textContent = orig; btn.style.background = ''; btn.style.color = ''; }, 3000);
}

function renderVaccines() {
  const profile = getProfile();
  const el = document.getElementById('vaccine-list');
  const summaryEl = document.getElementById('vaccine-summary');
  if (!el) return;

  if (!profile || !profile.birthdate) {
    el.innerHTML = '<p class="empty-log">プロフィールで生年月日を登録してください。</p>';
    summaryEl.innerHTML = '';
    return;
  }

  const { birthdate } = profile;
  const now = new Date();

  // Collect all doses with status
  const allDoses = [];
  vaccineData.forEach(vaccine => {
    vaccine.doses.forEach(dose => {
      const info = getDoseStatus(dose, vaccine.id, birthdate);
      allDoses.push({ vaccine, dose, ...info });
    });
  });

  const overdueDoses  = allDoses.filter(d => d.status === 'overdue');
  const dueDoses      = allDoses.filter(d => d.status === 'due');
  const upcomingDoses = allDoses.filter(d => d.status === 'upcoming')
    .sort((a, b) => a.start - b.start);

  // Summary banner
  let summaryHtml = '';
  if (overdueDoses.length > 0) {
    summaryHtml = `<div class="vaccine-alert v-alert-overdue">⚠️ 接種時期を過ぎているワクチンが${overdueDoses.length}件あります。早めにご相談ください。</div>`;
  } else if (dueDoses.length > 0) {
    summaryHtml = `<div class="vaccine-alert v-alert-due">💉 接種時期のワクチンが${dueDoses.length}件あります</div>`;
  } else if (upcomingDoses.length > 0) {
    const next = upcomingDoses[0];
    const daysUntil = Math.ceil((next.start - now) / (1000 * 60 * 60 * 24));
    summaryHtml = `<div class="vaccine-alert v-alert-upcoming">📅 次の接種: ${next.vaccine.name} ${next.dose.label}（あと約${daysUntil}日）</div>`;
  } else {
    const doneCnt = allDoses.filter(d => d.status === 'done').length;
    summaryHtml = `<div class="vaccine-alert v-alert-done">✅ 現時点の接種はすべて完了しています（${doneCnt}件記録済み）</div>`;
  }
  summaryEl.innerHTML = summaryHtml;

  // Render vaccines — skip far-future ones (hide under details)
  let mainHtml = '';
  const farFutureVaccines = [];

  vaccineData.forEach(vaccine => {
    const doses = vaccine.doses.map(dose => ({
      dose,
      ...getDoseStatus(dose, vaccine.id, birthdate),
    }));

    const firstUpcoming = doses.find(d => d.status === 'upcoming');
    const allUpcoming   = doses.every(d => d.status === 'upcoming');
    const isFarFuture   = allUpcoming && firstUpcoming &&
      (firstUpcoming.start - now) / (1000 * 60 * 60 * 24 * 30) > 6;

    if (isFarFuture) { farFutureVaccines.push({ vaccine, doses }); return; }

    const hasOverdue = doses.some(d => d.status === 'overdue');
    const hasDue     = doses.some(d => d.status === 'due');
    const hasBooked  = doses.some(d => d.status === 'booked');
    const allDone    = doses.every(d => d.status === 'done');
    const cardClass  = hasOverdue ? 'vaccine-card-overdue'
                     : hasDue    ? 'vaccine-card-due'
                     : hasBooked ? 'vaccine-card-booked'
                     : allDone   ? 'vaccine-card-done'
                     : '';

    mainHtml += `
      <div class="vaccine-card ${cardClass}">
        <div class="vaccine-card-header">
          <span class="vaccine-name">💉 ${vaccine.name}</span>
          <span class="v-type-badge">${vaccine.type}</span>
        </div>
        <div class="vaccine-doses">
          ${doses.map(({ dose, status, date, start }) => {
            function mStr(d) { return `${d.getFullYear()}年${d.getMonth()+1}月`; }
            const startDate = addMonths(new Date(birthdate), dose.startMonth);
            const endDate   = addMonths(new Date(birthdate), dose.endMonth);
            const recDate   = addMonths(new Date(birthdate), dose.recMonth);
            const windowStr = `${mStr(startDate)}〜${mStr(endDate)}`;
            const recStr    = `${mStr(recDate)}頃`;
            let badge = '', dateInfo = '', actionBtns = '';
            if (status === 'done') {
              badge    = '<span class="v-badge v-done">✓ 完了</span>';
              dateInfo = `<span class="v-date">${date}</span>`;
              actionBtns = `<button class="v-mark-btn v-undo-btn" onclick="markVaccineDone('${vaccine.id}', ${dose.num})">取り消す</button>`;
            } else if (status === 'booked') {
              badge    = '<span class="v-badge v-booked">📅 予約済み</span>';
              dateInfo = `<span class="v-date">${date}に予約</span>`;
              actionBtns = `
                <button class="v-mark-btn" onclick="markVaccineDone('${vaccine.id}', ${dose.num})">✓ 接種済み</button>
                <button class="v-mark-btn v-undo-btn" onclick="markVaccineBooked('${vaccine.id}', ${dose.num})">取り消す</button>`;
            } else if (status === 'overdue') {
              badge    = '<span class="v-badge v-overdue">期限超過</span>';
              dateInfo = `<span class="v-date">推奨期間: ${windowStr}</span>`;
              actionBtns = `
                <button class="v-mark-btn v-book-btn" onclick="markVaccineBooked('${vaccine.id}', ${dose.num})">📅 予約済み</button>
                <button class="v-mark-btn" onclick="markVaccineDone('${vaccine.id}', ${dose.num})">✓ 接種済み</button>`;
            } else if (status === 'due') {
              badge    = '<span class="v-badge v-due">接種時期</span>';
              dateInfo = `<span class="v-date">${recStr}（〜${mStr(endDate)}まで）</span>`;
              actionBtns = `
                <button class="v-mark-btn v-book-btn" onclick="markVaccineBooked('${vaccine.id}', ${dose.num})">📅 予約済み</button>
                <button class="v-mark-btn" onclick="markVaccineDone('${vaccine.id}', ${dose.num})">✓ 接種済み</button>`;
            } else {
              badge    = '<span class="v-badge v-upcoming">予定</span>';
              dateInfo = `<span class="v-date">${recStr}</span>`;
              actionBtns = `
                <button class="v-mark-btn v-book-btn" onclick="markVaccineBooked('${vaccine.id}', ${dose.num})">📅 予約済み</button>
                <button class="v-mark-btn" onclick="markVaccineDone('${vaccine.id}', ${dose.num})">✓ 接種済み</button>`;
            }
            return `
              <div class="vaccine-dose-row ${status}">
                <div class="v-dose-left">
                  ${badge}
                  <span class="v-dose-label">${dose.label}</span>
                  ${dateInfo}
                </div>
                <div class="v-action-btns">${actionBtns}</div>
              </div>`;
          }).join('')}
        </div>
      </div>`;
  });

  // Far-future vaccines (collapsible)
  if (farFutureVaccines.length > 0) {
    mainHtml += `
      <details class="vaccine-future">
        <summary>今後の予定（6ヶ月以降） ▼</summary>
        ${farFutureVaccines.map(({ vaccine, doses }) => {
          const first = doses[0];
          const fd = addMonths(new Date(birthdate), vaccine.doses[0].startMonth);
          const dateStr = `${fd.getFullYear()}年${fd.getMonth()+1}月頃`;
          return `<div class="vaccine-future-item">💉 ${vaccine.name} — ${dateStr}</div>`;
        }).join('')}
      </details>`;
  }

  el.innerHTML = mainHtml || '<p class="empty-log">現在表示するワクチン情報はありません。</p>';
}

// ── PDF Export ──
function exportPDF() {
  const log = getLog();
  const today = new Date();
  const dateStr = `${today.getFullYear()}年${today.getMonth()+1}月${today.getDate()}日`;
  document.getElementById('pdf-date').textContent = dateStr + 'の記録';
  document.getElementById('pdf-content').innerHTML = log.length === 0
    ? '<p>記録なし</p>'
    : log.map(e => `
        <div class="pdf-entry">
          <span class="pdf-time">${e.time}</span>
          <span>${e.label}${e.memo ? ' — ' + e.memo : ''}</span>
        </div>
      `).join('');
  window.print();
}
