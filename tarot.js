/* ===== 타로 (메이저 아르카나 22장, 그림은 오행책방 자체 디자인) ===== */
const TAROT = [
 ["바보","새로운 시작","계산보다 마음이 먼저 움직이는 때예요. 완벽하게 준비되지 않았어도 가볍게 첫발을 떼 보세요.","leaf"],
 ["마법사","실행력","필요한 재료는 이미 손에 있어요. 미뤄 두던 일을 오늘 시작하기 좋아요.","inf"],
 ["여사제","직감","말보다 침묵이 답을 알려 줘요. 서두르지 말고 한 번 더 지켜보세요.","moon"],
 ["여황제","풍요","돌본 만큼 자라는 시기예요. 남에게 주는 만큼 나 자신에게도 넉넉해지세요.","crown"],
 ["황제","안정과 질서","원칙을 세우면 흔들리던 일이 자리를 잡아요. 기준을 먼저 정하세요.","square"],
 ["교황","조언과 배움","믿을 만한 사람의 한마디가 길을 줄여 줘요. 혼자 고민하지 말고 물어보세요.","key"],
 ["연인","선택","마음이 끌리는 쪽과 옳다고 믿는 쪽이 같은지 확인해 보세요.","heart"],
 ["전차","전진","방향을 정했다면 망설이지 말고 밀고 나가세요. 속도가 답이 되는 날이에요.","arrow"],
 ["힘","부드러운 힘","세게 밀어붙이기보다 다독일 때 일이 풀려요. 여유가 곧 힘이에요.","flame"],
 ["은둔자","성찰","혼자만의 시간이 답을 줘요. 잠시 속도를 늦춰도 괜찮아요.","lamp"],
 ["운명의 수레바퀴","전환점","흐름이 바뀌는 신호예요. 들어오는 기회를 그냥 흘려보내지 마세요.","wheel"],
 ["정의","균형","주고받는 것이 공정한지 따져 볼 때예요. 기록이 나를 지켜 줘요.","scale"],
 ["매달린 사람","관점 전환","멈춘 것처럼 보여도 준비하는 시간이에요. 다른 각도에서 바라보세요.","tri"],
 ["죽음","끝과 시작","하나를 정리해야 새것이 들어와요. 끝은 곧 다음의 시작이에요.","wave"],
 ["절제","조화","넘치지도 모자라지도 않게. 속도를 맞추면 오래 갑니다.","cup"],
 ["악마","집착","나를 묶는 습관이나 관계를 알아차리는 것만으로도 풀리기 시작해요.","chain"],
 ["탑","급변","예상 밖의 일이 생겨도, 무너진 자리에 더 단단한 것을 지을 수 있어요.","tower"],
 ["별","희망","조용한 희망이 다시 켜지는 때예요. 작은 계획 하나를 세워 보세요.","star"],
 ["달","흐릿함","아직 다 보이지 않아요. 확인되지 않은 말에 흔들리지 마세요.","moon2"],
 ["태양","기쁨과 성공","밝게 드러나는 날이에요. 자신 있게 나를 보여 주세요.","sun"],
 ["심판","다시 부름","지난 노력이 다시 평가받아요. 미뤄 둔 연락을 해 보세요.","bell"],
 ["세계","완성","한 바퀴를 잘 마쳤어요. 마무리를 축하하고 다음 무대를 준비하세요.","ring"]
];
const ROMAN=["0","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];
const CARD_BG=[["#2f8a5a","#1f5e3d"],["#e2553a","#a83a24"],["#c08a2a","#8a6219"],["#7b8494","#4f5663"],["#2e5da8","#1d3d72"]];
const MOTIF={
 leaf:'<path d="M50 92c-18-10-22-34-4-52 6 20 22 30 4 52z"/><path d="M50 92V58"/>',
 inf:'<path d="M30 66c0-10 14-10 20 0s20 10 20 0-14-10-20 0-20 10-20 0z"/>',
 moon:'<path d="M58 44a22 22 0 1 0 0 44 18 18 0 1 1 0-44z"/>',
 crown:'<path d="M30 82V56l10 10 10-16 10 16 10-10v26z"/><circle cx="50" cy="46" r="3"/>',
 square:'<rect x="34" y="48" width="32" height="36" rx="3"/><path d="M34 60h32"/>',
 key:'<circle cx="50" cy="50" r="9"/><path d="M50 59v28M50 78h8M50 86h6"/>',
 heart:'<path d="M50 88s-20-12-20-26a10 10 0 0 1 20-4 10 10 0 0 1 20 4c0 14-20 26-20 26z"/>',
 arrow:'<path d="M30 80 70 48M54 46h16v16"/>',
 flame:'<path d="M50 90c-14 0-18-14-10-24 2 6 6 8 8 6-4-12 4-22 10-26-2 10 12 16 8 32-2 8-8 12-16 12z"/>',
 lamp:'<path d="M42 56h16l-3 22H45z"/><path d="M50 56v-8M46 82h8"/><circle cx="50" cy="66" r="3"/>',
 wheel:'<circle cx="50" cy="66" r="20"/><circle cx="50" cy="66" r="4"/><path d="M50 46v40M30 66h40M36 52l28 28M64 52 36 80"/>',
 scale:'<path d="M50 46v40M36 86h28M32 54h36"/><path d="M32 54l-6 14h12zM68 54l-6 14h12z"/>',
 tri:'<path d="M50 88 32 54h36z"/><circle cx="50" cy="66" r="3"/>',
 wave:'<path d="M28 62c6-6 10-6 16 0s10 6 16 0 10-6 16 0M28 76c6-6 10-6 16 0s10 6 16 0 10-6 16 0"/>',
 cup:'<path d="M36 50h28c0 18-6 24-14 24s-14-6-14-24zM50 74v12M42 86h16"/>',
 chain:'<rect x="32" y="56" width="18" height="12" rx="6"/><rect x="50" y="64" width="18" height="12" rx="6"/>',
 tower:'<path d="M40 88V54h20v34M38 54h24l-4-8H42z"/><path d="M62 40l-6 10h6l-6 10"/>',
 star:'<path d="M50 44l6 14 15 1-11 10 4 15-14-8-14 8 4-15-11-10 15-1z"/>',
 moon2:'<circle cx="50" cy="62" r="18"/><path d="M58 50a14 14 0 1 0 0 24 12 12 0 0 1 0-24z" fill="currentColor"/>',
 sun:'<circle cx="50" cy="66" r="12"/><path d="M50 44v8M50 80v8M28 66h8M64 66h8M35 51l6 6M59 75l6 6M65 51l-6 6M41 75l-6 6"/>',
 bell:'<path d="M38 80c0-16 2-28 12-28s12 12 12 28zM34 80h32M50 52v-6M47 86h6"/>',
 ring:'<ellipse cx="50" cy="66" rx="18" ry="22"/><path d="M44 46c-4-2-6 2-4 4M56 46c4-2 6 2 4 4"/>'
};
function cardFront(i){
  const [n,kw,,m]=TAROT[i]; const [c1,c2]=CARD_BG[i%5];
  return `<svg viewBox="0 0 100 150" aria-hidden="true"><defs><linearGradient id="tg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
  <rect x="1" y="1" width="98" height="148" rx="10" fill="url(#tg${i})"/><rect x="6" y="6" width="88" height="138" rx="7" fill="none" stroke="#fff" stroke-opacity=".45"/>
  <text x="50" y="26" text-anchor="middle" fill="#fff" font-family="Noto Serif KR,serif" font-weight="700" font-size="11">${ROMAN[i]}</text>
  <g fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" color="#fff" transform="translate(0,6)">${MOTIF[m]}</g>
  <text x="50" y="132" text-anchor="middle" fill="#fff" font-family="Noto Sans KR,sans-serif" font-weight="700" font-size="${n.length>5?9:11}">${n}</text></svg>`;
}
const CARD_BACK=`<svg viewBox="0 0 100 150" aria-hidden="true"><rect x="1" y="1" width="98" height="148" rx="10" fill="#1d1d22"/><rect x="6" y="6" width="88" height="138" rx="7" fill="none" stroke="#e8b98a" stroke-opacity=".6"/>
  <g stroke="#e8b98a" stroke-opacity=".35" fill="none"><circle cx="50" cy="75" r="30"/><circle cx="50" cy="75" r="22"/><path d="M50 30v12M50 108v12M14 75h12M74 75h12"/></g>
  <rect x="38" y="63" width="24" height="24" rx="6" fill="#e2553a"/><text x="50" y="81" text-anchor="middle" fill="#fff" font-family="Noto Serif KR,serif" font-weight="700" font-size="15">五</text></svg>`;
const POS=["지금의 나","다가오는 흐름","오늘의 조언"];
let deck=[], picked=[];
function shuffleDeck(){
  const a=[...Array(22).keys()];
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  deck=a.slice(0,12); picked=[];
  $("t-grid").innerHTML=deck.map((c,k)=>`<button class="tc" type="button" data-k="${k}" aria-label="${k+1}번째 카드 고르기"><span class="in"><span class="bk">${CARD_BACK}</span><span class="ft">${cardFront(c)}</span></span></button>`).join("");
  $("t-grid").hidden=false; $("t-res").innerHTML=""; $("t-hint").textContent="마음이 가는 카드 세 장을 차례로 눌러 주세요.";
}
function pickCard(k){
  if(picked.length>=3||picked.includes(k)) return;
  picked.push(k);
  const el=$("t-grid").querySelector(`[data-k="${k}"]`); el.classList.add("flip"); el.disabled=true;
  el.insertAdjacentHTML("beforeend",`<span class="no">${picked.length}</span>`);
  if(picked.length<3){ $("t-hint").textContent=`${3-picked.length}장 더 골라 주세요.`; return; }
  $("t-hint").textContent="세 장을 모두 골랐어요.";
  setTimeout(showReading,700);
}
function showReading(){
  const cs=picked.map(k=>deck[k]);
  $("t-grid").hidden=true;
  $("t-res").innerHTML=`<div class="t3">${cs.map((c,i)=>`<div><span class="pos">${POS[i]}</span><div class="tf">${cardFront(c)}</div></div>`).join("")}</div>
   <div class="tread">${cs.map((c,i)=>`<div class="tr"><span class="pos">${POS[i]}</span><b>${TAROT[c][0]} · ${TAROT[c][1]}</b><p>${TAROT[c][2]}</p></div>`).join("")}</div>
   <button class="btn mt" type="button" data-open="tarot" data-cards="${cs.map(c=>TAROT[c][0]).join(", ")}">이 카드로 내 고민 자세히 받기 · ${won(P("tarot").price)}</button>
   <button class="btn ghost mt" type="button" id="t-again">다시 섞어서 뽑기</button>`;
  $("t-res").scrollIntoView({block:"start"});
}
