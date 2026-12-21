// This presentation layer is enabled by the Korean gallery only. Standalone
// component APIs, arbitrary user text, radio values, code and effects stay unchanged.
const glossary = new Map(Object.entries({
  "Twelve ordinary controls with fighting-game effects drawn live in code: WebGL2 shaders, sakuga lines, inked katakana. Each one is a custom element you can drop into a page.": "평범한 웹 컨트롤 12개에 격투 게임 연출을 얹었습니다. WebGL2 셰이더, 손그림 액션선과 한글 효과음을 코드로 실시간 그립니다. 각 컨트롤은 웹페이지에 삽입할 수 있는 커스텀 요소입니다.",
  "Source": "원작 소스",
  "Justin Finkelman's profiles": "Justin Finkelman의 프로필",
  "Element": "속성",
  "Arcane": "비전",
  "Thunder": "번개",
  "Solar": "태양",
  "Midnight": "어두운 테마",
  "On twos": "12 FPS 연출",
  "Sound": "소리",
  "Play them all": "전체 연출 재생",
  "01 · Button": "01 · 버튼",
  "Hold, then let go": "길게 눌렀다 떼기",
  "02 · Slider": "02 · 슬라이더",
  "Two beams pushing": "두 광선의 힘겨루기",
  "03 · Progress": "03 · 진행 표시",
  "Three power levels": "세 단계의 충전",
  "04 · Checkboxes": "04 · 체크박스",
  "Parry, crush, chain": "받아치기, 방어 파괴, 연쇄",
  "05 · Toggle": "05 · 토글",
  "Flash step": "순간 이동",
  "06 · Tabs": "06 · 탭",
  "Stance switch": "전투 자세 전환",
  "07 · Text input": "07 · 텍스트 입력",
  "Charge while you type": "입력하면서 기 충전",
  "08 · Radio group": "08 · 라디오 그룹",
  "Homing bolts": "유도 번개",
  "09 · Hold to confirm": "09 · 길게 눌러 확인",
  "Implode, then detonate": "응축 뒤 폭발",
  "10 · Notification": "10 · 알림",
  "Cut-in, sliced away": "컷인과 베기",
  "11 · File dropzone": "11 · 파일 드롭존",
  "Forge on drop": "떨어뜨리면 연성",
  "12 · Copy button": "12 · 복사 버튼",
  "Lightning cleave": "번개 베기",
  "Unleash": "발동",
  "Hold to build pressure, release for a 2-frame impact burst.": "누르고 기를 모은 뒤 떼면 두 프레임의 충격 연출이 터집니다.",
  "Building pressure… release to detonate!": "기 모으는 중… 떼면 폭발!",
  "OVERCHARGED FINISHER! Full impact frame + debris scatter.": "과충전 마무리! 충격 화면과 파편이 터집니다.",
  "FINISHING BLOW! 2-frame B&W impact burst + ki flare.": "마무리 일격! 두 프레임의 흑백 충격과 기 폭발.",
  "Unleash finishing blow triggered": "마무리 일격 발동",
  "ALL CLEAR · 3× CHAIN": "전부 완료 · 3연쇄",
  "PARRY!": "받아치기!",
  "GUARD CRUSH!": "방어 파괴!",
  "3× CHAIN": "3연쇄",
  "Deploy to production": "운영 환경에 배포",
  "Ship v2 release": "v2 출시",
  "Shipped live": "출시 완료",
  "Jump to parry checkbox stage": "체크박스 연출 단계로 이동",
  "Demo 3× Chain": "3연쇄 시연",
  "01 Parry": "01 받아치기",
  "02 Guard Crush": "02 방어 파괴",
  "03 All-Clear": "03 전부 완료",
  "Reset": "초기화",
  "Click any row: Perfect Parry → Hex Guard Crush → 3× Chain All-Clear.": "항목을 누르세요: 완벽 받아치기 → 방어막 파괴 → 3연쇄 완료.",
  "ALL CLEAR · 3× CHAIN! Every task parried & guard-crushed.": "전부 완료 · 3연쇄! 모든 항목의 방어막을 돌파했습니다.",
  "02 GUARD CRUSH! Hex crystal barrier shattered — golden check carved!": "02 방어 파괴! 육각 수정 방벽이 깨지고 황금 체크가 새겨집니다.",
  "01 PERFECT PARRY! Metallic Sekiro/SF3 clang locked Deploy to production.": "01 완벽 받아치기! 금속음과 함께 첫 항목을 완료했습니다.",
  "Task unchecked — barrier re-armed.": "선택 해제. 방어막이 다시 생겼습니다.",
  "Task unchecked": "선택 해제",
  "All three tasks completed — 3x chain clear": "세 항목 완료, 3연쇄 성공",
  "Ship v2 release guard crushed and checked": "v2 출시 방어막 파괴, 선택 완료",
  "Deploy to production parried and checked": "운영 배포 받아치기, 선택 완료",
  "COPY": "복사",
  "COPIED": "복사됨",
  "Jump to thunderclap copy bar stage": "번개 복사 연출 단계로 이동",
  "Replay Flash": "번개 다시 재생",
  "01 Stance": "01 자세",
  "02 Flash-Cleave": "02 번개 베기",
  "03 Copied": "03 복사 완료",
  "Hover COPY to enter Thunderclap Stance, then click to cleave and copy it!": "복사 버튼에 마우스를 올려 번개를 모으고, 눌러 베기와 복사를 실행하세요.",
  "01 THUNDERCLAP STANCE — ground-arc electric ring grounding under the bar. Click COPY to flash!": "01 번개 자세. 막대 아래에 전기 고리가 생겼습니다. 복사를 눌러 발동하세요.",
  "02 THUNDERCLAP FLASH-CLEAVE — Horizontal cyan smear + golden Z-bolt cleaving command to clipboard!": "02 번개 베기. 푸른 섬광과 황금 번개가 명령을 클립보드로 보냅니다!",
  "Thunderclap stance charged": "번개 자세 충전 완료",
  "Thunderclap flash cleave executed": "번개 베기 발동",
  "Drag build-v2.zip into the dropbox": "build-v2.zip을 드롭존으로 끌기",
  "DRAG ME": "드래그하세요",
  "Drop file to cast transmutation spell": "파일을 놓아 연성 주문 발동",
  "Drop file to deploy": "파일을 여기에 놓기",
  "Transmuted build-v2.zip verified relic — click to re-arm": "build-v2.zip 연성 확인 완료, 클릭해 초기화",
  "Jump to arcane alchemy dropzone stage": "드롭존 연출 단계로 이동",
  "Replay Spell": "주문 다시 재생",
  "01 Pentagon Glyphs": "01 오각 문양",
  "02 Alchemy Forge": "02 연성",
  "03 Verified Relic": "03 유물 확인",
  "Grab build-v2.zip and drag it over the dropbox to ignite the pentagon glyphs, then release to transmute!": "build-v2.zip을 드롭존 위에 끌어 문양에 불을 붙이고, 놓아서 연성하세요.",
  "Grab build-v2.zip and drag it over the dropbox to ignite the pentagon glyphs, then release to cast!": "build-v2.zip을 드롭존 위에 끌어 문양을 켜고, 놓아서 주문을 발동하세요.",
  "Drag build-v2.zip back over the dropbox to light up the pentagon glyphs!": "build-v2.zip을 다시 드롭존으로 끌어 오각 문양을 켜세요!",
  "01 PENTAGON GLYPHS IGNITED — Release inside the dropbox to connect the purple lasers!": "01 오각 문양 점화. 드롭존 안에 놓으면 보랏빛 레이저가 이어집니다.",
  "02 PENTAGON LASER SEAL — Purple laser lines locking & dissolving file into arcane flame!": "02 오각 레이저 봉인. 레이저가 파일을 포착해 비전의 불꽃으로 녹입니다.",
  "02 ALCHEMY FORGE — Lotus spellfire & concentric rune rings transmuting file into an amethyst relic!": "02 연성. 연꽃 불꽃과 룬 고리가 파일을 자수정 유물로 바꿉니다.",
  "03 VERIFIED RELIC — Sealed with amethyst pentagon crest & rotating hairline rune rings. Click pill to re-arm.": "03 유물 확인. 자수정 표식과 회전하는 룬으로 봉인했습니다. 클릭하면 초기 상태로 돌아갑니다.",
  "Pentagon glyphs awakened around dropbox": "드롭존 오각 문양 점화",
  "Pentagon lasers connecting and dissolving file": "레이저 연결, 파일 연성 중",
  "Alchemy forge transmuting file into amethyst relic": "파일을 자수정 유물로 연성 중",
  "File transmuted and verified": "파일 연성 및 확인 완료",
  "Hold to confirm singularity seal": "길게 눌러 특이점 봉인 확인",
  "HOLD TO CONFIRM": "길게 눌러 확인",
  "Jump to singularity hold stage": "길게 누르기 연출 단계로 이동",
  "Demo Hold": "길게 누르기 시연",
  "01 Awake": "01 각성",
  "02 Implode": "02 응축",
  "03 Detonate": "03 폭발",
  "Press and hold to awaken the seal, implode gravity, and detonate.": "누르고 있으면 봉인이 깨어나고, 중력이 응축됐다가 폭발합니다.",
  "DOMAIN DETONATED! Scorched crater stamped CONFIRMED. Click to re-arm.": "폭발 완료! 불탄 분화구에 확인 도장이 찍혔습니다. 클릭해 초기화합니다.",
  "Singularity seal confirmed and detonated": "특이점 봉인 확인과 폭발 완료",
  "01 AWAKENING — Golden arcane seal & flames ignited… keep holding!": "01 각성. 황금 봉인과 불꽃이 켜졌습니다… 계속 누르세요!",
  "Released early — singularity seal draining back to standby.": "일찍 놓았습니다. 봉인이 대기 상태로 돌아갑니다.",
  "02 GRAVITY IMPLOSION — Local floor fracturing, debris pulling inward!": "02 중력 응축. 바닥이 갈라지고 파편이 안으로 빨려갑니다!",
  "COMBO": "연속기",
  "HITS!": "연타!",
  "Enter command (press Enter)": "명령 입력 후 Enter",
  "Battle command": "전투 명령",
  "Focus to ignite ki aura & levitate debris; type for caret sparks.": "입력창을 선택하면 기운과 파편이 떠오르고 타이핑할 때 불꽃이 튑니다.",
  "KI CHARGING — type to build combo hits, press Enter for Finisher!": "기 충전 중. 입력해 연타를 모으고 Enter로 마무리하세요!",
  "Power lowered. Focus again to ignite ki.": "기운이 약해졌습니다. 입력창을 선택해 다시 충전하세요.",
  "Super meter": "필살기 게이지",
  "Jump to meter level": "게이지 단계로 이동",
  "Replay": "다시 재생",
  "LV.3 Max": "LV.3 최대",
  "LV.3 MAX!": "LV.3 최대!",
  "Charging super gauge. Click bar or pick a stage.": "필살기 게이지 충전. 막대를 누르거나 단계를 선택하세요.",
  "LV.2 — Ground cracking, plasma ribbons & lightning storm!": "LV.2 · 땅이 갈라지고 플라스마와 번개 폭풍이 일어납니다!",
  "LV.3 MAX — Full overdrive aura, plasma storm & shockwaves!": "LV.3 최대 · 오버드라이브, 플라스마 폭풍과 충격파!",
  "Super meter reached Level 3 Maximum Overdrive": "게이지 레벨 3, 최대 오버드라이브",
  "Elemental affinity": "속성 선택",
  "Flame": "화염",
  "Volt": "번개",
  "Gale": "질풍",
  "Void": "공허",
  "Volt locked on. Pick another element to fire homing bolts.": "번개 조준 완료. 다른 속성을 선택해 유도탄을 발사하세요.",
  "Beam clash power balance": "광선의 힘 균형",
  "Jump to beam clash stage": "광선 충돌 연출 단계로 이동",
  "Demo Clash": "광선 충돌 시연",
  "50% Deadlock": "50% 대치",
  "82% Overpower": "82% 압도",
  "100% Break": "100% 파괴",
  "Deadlock. Drag right or left to overpower and break the opposing beam.": "대치 중입니다. 좌우로 끌어 상대 광선을 압도하고 부수세요.",
  "OVERPOWERING — Cyan beam surging with helical ribbons & rail fractures!": "압도 중. 청록색 광선이 나선형으로 솟구치고 레일이 갈라집니다!",
  "OVERPOWERING — Solar Crimson beam crushing the opposing beam!": "압도 중. 붉은 태양 광선이 상대 광선을 짓누릅니다!",
  "100% MAX — BEAM BREAK FINISH! Right endcap obliterated!": "100% 최대. 광선 파괴! 오른쪽 끝이 산산조각 났습니다.",
  "0% BREAK — SOLAR BEAM FINISH! Left endcap obliterated!": "0% 파괴. 태양 광선 마무리! 왼쪽 끝이 산산조각 났습니다.",
  "100% MAX!": "100% 최대!",
  "0% BREAK!": "0% 파괴!",
  "Beam Clash 100 percent Beam Break Finish": "광선 충돌 100%, 광선 파괴로 마무리",
  "Beam Clash 0 percent Solar Finish": "광선 충돌 0%, 태양 광선으로 마무리",
  "Battle stance": "전투 자세",
  "Form 1": "제1형",
  "Form 2": "제2형",
  "Form 3": "제3형",
  "Flame Stance — relentless solar pressure.": "화염 자세 · 멈추지 않는 태양의 압박.",
  "Volt Stance — hyper-velocity counter frames.": "번개 자세 · 초고속 반격.",
  "Void Stance — phantom guard-break mixups.": "공허 자세 · 환영으로 방어를 무너뜨립니다.",
  "Switch forms to launch a tag-in crescent slash.": "자세를 바꾸면 초승달 베기가 날아갑니다.",
  "NEW MESSAGE": "새 메시지",
  "Dismiss notification": "알림 닫기",
  "Send cut-in alert": "컷인 알림 보내기",
  "Trigger a super cut-in alert, then click × to bisect it.": "필살기 컷인 알림을 띄운 뒤 ×를 눌러 베어 보세요.",
  "SUPER CUT-IN INTERRUPT!": "필살기 컷인 발동!",
  "Alert landed with live HDR flame border. Click × to katana-bisect it.": "불꽃 테두리와 함께 알림이 도착했습니다. ×로 베어 닫으세요.",
  "Clean 14° katana bisect! Press \"Send cut-in alert\" to fire again.": "14° 각도로 가른 깔끔한 일격! 컷인 알림 보내기를 눌러 다시 실행하세요.",
  "Notification dismissed": "알림 닫힘",
  "TURBO": "터보",
  "Turbo flash step": "터보 순간 이동",
  "ON": "켜짐",
  "Jump to flash-step toggle stage": "순간 이동 연출 단계로 이동",
  "Demo Flash-Step": "순간 이동 시연",
  "Toggle ON": "켜기",
  "Toggle OFF": "끄기",
  "02 MACH SONIC BOOM! Triple shock-cone + plasma crescents on impact!": "02 초음속 충격파! 삼중 충격파와 플라스마 초승달이 번집니다.",
  "03 OVERDRIVE LOCKED ON — roaring cyan-violet plasma flames & orbiting ribbons.": "03 오버드라이브 고정. 청보라색 플라스마 불꽃과 띠가 회전합니다.",
  "Vanished back to standby stance.": "잔상을 지우고 대기 자세로 돌아갔습니다.",
  "Standby. Flip to flash-step with afterimages and sonic boom.": "대기 중. 토글을 켜 잔상과 충격파를 동반한 순간 이동을 발동하세요.",
  "Turbo flash step enabled": "터보 순간 이동 켜짐",
  "Turbo flash step disabled": "터보 순간 이동 꺼짐",
  "Challenger approaching — lobby match ready in 5s.": "도전자가 다가옵니다. 5초 뒤 대기실 매치가 시작됩니다.",
  "Combo rank S++ achieved! Replay saved to gallery.": "연속기 S++ 등급 달성! 다시 보기를 갤러리에 저장했습니다.",
  "Super gauge full — Overdrive deployment unlocked.": "필살기 게이지 최대. 오버드라이브 사용 가능.",
  "Frame data updated: zero dropped frames on GPU.": "프레임 데이터 갱신: GPU 손실 프레임 0.",
  "AURA CLASH UI": "오라 클래시 UI",
  "Copy HTML": "HTML 복사",
  "Copy JavaScript": "JavaScript 복사",
  "Copy install command": "설치 명령 복사",
  "Copy agent prompt": "AI용 지시문 복사",
  "HTML copied.": "HTML을 복사했습니다.",
  "JavaScript copied.": "JavaScript를 복사했습니다.",
  "Install command copied.": "설치 명령을 복사했습니다.",
  "Agent prompt copied.": "AI용 지시문을 복사했습니다.",
  "Could not load the component file. Try again.": "컴포넌트 파일을 가져오지 못했습니다. 다시 시도하세요.",
  "Select and copy the text below.": "아래 텍스트를 선택해 복사하세요."
}));
const simple = value => glossary.get(value.trim()) ?? value;
export function korean(value) {
  const trimmed = value.trim();
  if (glossary.has(trimmed)) return glossary.get(trimmed);
  const rules = [
    [/^Copy (aura-[\w-]+)$/, (_, id) => id+' 복사'],
    [/^Copy (gh .+)$/, (_, cmd) => cmd+' 복사'],
    [/^Copied (.+) to the clipboard$/, (_, cmd) => cmd+' 복사 완료'],
    [/^03 COPIED.+? (gh .+?) is in your clipboard\./, (_, cmd) => '03 복사 완료. '+cmd+' 명령을 클립보드에 넣었습니다. 복사 버튼으로 초기화하세요.'],
    [/^(\w+) locked on with Tactical Reticle \+ homing ki bolts!$/, (_, el) => simple(el)+' 조준 완료! 유도 번개를 발사합니다.'],
    [/^LV\.1 .+? (\w+) ki ignited\.$/, (_, el) => 'LV.1 · '+simple(el[0].toUpperCase()+el.slice(1).toLowerCase())+'의 기가 켜졌습니다.'],
    [/^(\d+) HIT COMBO! Press Enter to detonate Finisher\.$/, (_, hits) => hits+'연타! Enter를 눌러 마무리하세요.'],
    [/^COMBO FINISHER \((\d+) HITS\) · "(.*)"!$/, (_, hits, cmd) => '마무리 연속기 '+hits+'연타 · "'+cmd+'"!'],
    [/^Combo finisher executed (.*) with (\d+) hits$/, (_, cmd, hits) => cmd+' 마무리 연속기 '+hits+'연타'],
    [/^Tagged into (.+?) \((\w+) stance active\)\.$/, (_, form, el) => simple(form)+' 전환, '+simple(el[0].toUpperCase()+el.slice(1).toLowerCase())+' 자세 발동.'],
    [/^(.+) selected$/, (_, label) => simple(label)+' 선택'],
    [/^New message: (.+)$/, (_, msg) => '새 메시지: '+simple(msg)],
    [/^\d+% (MAX|BREAK)!$/, (_, end) => trimmed.replace(end,end==='MAX'?'최대':'파괴')],
    [/^(.+) on (X|Instagram|GitHub) ↗$/, (_, name, site) => site+'에서 '+name+' ↗'],
  ];
  for (const [rx, replacement] of rules) if (rx.test(trimmed)) return trimmed.replace(rx,replacement);
  return value;
}
const attrs = ['aria-label','placeholder','title'];
const skip='pre,code,script,style,textarea,svg';
function translate(node) {
  if (node.nodeType===Node.TEXT_NODE && node.parentElement && !node.parentElement.closest(skip)) {
    const from=node.data,to=korean(from);
    if(from!==to) node.data=from.match(/^\s*/)[0]+to+from.match(/\s*$/)[0];
  } else if(node.nodeType===Node.ELEMENT_NODE && !node.matches(skip)) {
    for(const name of attrs) {
      const from=node.getAttribute(name);
      if(from!==null && korean(from)!==from) node.setAttribute(name,korean(from));
    }
    for(const child of node.childNodes) translate(child);
  }
}
function watch(node) {
  for(const child of node.childNodes) translate(child);
  new MutationObserver(records=>{
    for(const rec of records) {
      if(rec.type==='attributes') {
        const from=rec.target.getAttribute(rec.attributeName);
        if(from!==null && korean(from)!==from) rec.target.setAttribute(rec.attributeName,korean(from));
      } else if(rec.type==='characterData') translate(rec.target);
      else for(const child of rec.addedNodes) translate(child);
    }
  }).observe(node,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
}
const koFont = '"Lab Hangul UI", "Noto Sans KR", "Malgun Gothic", "Apple SD Gothic Neo", system-ui, sans-serif';
export function localizeGallery(body) {
  const headingStyle = document.createElement('style');
  headingStyle.textContent = `html[lang="ko"] :is(h1,h2,h3,.actions button,.profiles a) { font-family: ${koFont}; }`;
  document.head.append(headingStyle);
  watch(body);
  for(const control of body.querySelectorAll('main [demo]')) {
    if(!control.shadowRoot) continue;
    const style=document.createElement('style');
    style.textContent = `
      :host([demo]) .ac-body { font-family: ${koFont}; --font-anime: ${koFont}; }
      :host([demo]) :is(button,input,label,.msg,.tabpanel,.val,.lv,.en,.df-hint,.dv-meta) { font-family: ${koFont}; }
    `;
    control.shadowRoot.append(style);
    watch(control.shadowRoot);
  }
}
