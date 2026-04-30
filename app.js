const branches = [
  '창포','두호','양덕','오천','대잠','이동','효자','흥해','경주황성','경주용강','경주충효','경주동천'
].map((name, i) => ({
  id: i + 1,
  name: `${name}점`,
  tier: i % 3 === 0 ? '프리미엄' : '스탠다드',
  occupancy: 20 + Math.floor(Math.random() * 55),
  profile: i % 3 === 0 ? '최상급~초보' : '상급~초보',
}));

const globalNotices = [
  '5월 6일(수) 장비 정기점검으로 새벽 2~4시 시스템 점검',
  '신규 회원 OT 예약은 앱/웹 모두 가능',
  '전 지점 주차 2시간 무료 적용'
];

const branchNotices = [
  '창포점: 파나타 하체 라인 2대 추가 입고 (5/10)',
  '두호점: 샤워실 보수 완료, 정상 운영',
  '경주황성점: GX룸 바닥 교체 공사 (야간 진행)'
];

function renderBranches() {
  const root = document.getElementById('branchGrid');
  root.innerHTML = branches.map(b => `
    <article class="branch-card">
      <h3>${b.name} <small>${b.tier}</small></h3>
      <div class="count">${b.occupancy}명</div>
      <p>현재 운동 중 인원 (홈 화면 노출)</p>
      <p>맞춤 추천: ${b.profile}</p>
    </article>
  `).join('');
}

function renderEquipment() {
  const root = document.getElementById('equipmentList');
  root.innerHTML = branches.slice(0, 2).map((b, idx) => `
    <article class="equipment">
      <h3>${b.name} ${idx === 0 ? '프리미엄 매장' : '스탠다드 매장'}</h3>
      <p class="stars">전신: ${idx===0?'★★★★★':'★★★★☆'} / 상체: ${idx===0?'★★★★★':'★★★☆☆'} / 하체: ${idx===0?'★★★★★':'★★★★☆'} / 유산소: ${idx===0?'★★★★★':'★★★☆☆'}</p>
      <ul>
        <li>${b.profile}에 적합</li>
        <li>전신기구: 싸이벡스 렉 8기, 뉴텍 스미스 7기</li>
        <li>등 기구: 파나타 Back Extension 2기, Pullover 2기, Cable 3기, Seated Row 2기</li>
        <li>하체기구: 파나타 Leg Press 3기, Hack Squat 2기 외 다수</li>
      </ul>
    </article>
  `).join('');
}

function renderLocations() {
  const root = document.getElementById('locationList');
  root.innerHTML = branches.map(b => `<article class="location"><strong>${b.name}</strong> · 포항/경주 생활권 15~25분 이내 접근</article>`).join('');
}

function renderNotices() {
  document.getElementById('globalNotices').innerHTML = globalNotices.map(n => `<li>${n}</li>`).join('');
  document.getElementById('branchNotices').innerHTML = branchNotices.map(n => `<li>${n}</li>`).join('');
}

function renderContacts() {
  const root = document.getElementById('contactTable');
  root.innerHTML = `
    <table class="table">
      <thead><tr><th>지점</th><th>시간대</th><th>담당자</th><th>연락처</th></tr></thead>
      <tbody>
      ${branches.slice(0, 6).map((b, i) => `
        <tr><td>${b.name}</td><td>06:00~14:00</td><td>매니저 ${i+1}</td><td>010-12${i}4-56${i}8</td></tr>
        <tr><td>${b.name}</td><td>14:00~22:00</td><td>코치 ${i+1}</td><td>010-98${i}6-43${i}2</td></tr>
      `).join('')}
      </tbody>
    </table>
  `;
}

function applyRecommendation(mode) {
  const sorted = [...branches].sort((a, b) => mode === 'quiet' ? a.occupancy - b.occupancy : b.occupancy - a.occupancy);
  const picks = sorted.slice(0, 3).map(b => `${b.name}(${b.occupancy}명)`).join(', ');
  document.getElementById('recommendation').textContent =
    mode === 'quiet' ? `추천(저혼잡): ${picks}` : `추천(활기): ${picks}`;
}

function checkKioskApiStatus() {
  const endpoint = window.KIOSK_API_ENDPOINT;
  const statusEl = document.getElementById('apiStatus');
  if (endpoint) {
    statusEl.textContent = `API 연동 가능: ${endpoint} (실시간 반영 모드)`;
  } else {
    statusEl.textContent = 'API 미연동 상태: 출입게이트 로그 + 수동 카운팅 백업 방식 사용';
  }
}

renderBranches();
renderEquipment();
renderLocations();
renderNotices();
renderContacts();
checkKioskApiStatus();
applyRecommendation('quiet');

document.querySelectorAll('input[name="crowd"]').forEach(el => {
  el.addEventListener('change', e => applyRecommendation(e.target.value));
});
