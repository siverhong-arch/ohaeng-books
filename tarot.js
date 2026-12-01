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
const CARD_BG=[["#3f9c6b","#123d29"],["#e86a4c","#5a1a10"],["#d6a243","#4d3510"],["#9aa3b4","#2b303b"],["#4a7cd0","#0f2448"]];
/* 상징: 금색 선(stroke) + 반투명 채움, 100x150 좌표, 중심 (50,84) */
const MOTIF={
 leaf:`<path d="M24 118c10-4 18-4 26 0s18 4 26 0" class="s"/><circle cx="50" cy="66" r="9" class="f"/><path d="M44 62l4 4 8-8" class="s"/>
  <path d="M50 110c-2-14 2-26 14-34" class="s"/><path d="M64 76c4 8 0 16-8 18-2-8 2-15 8-18z" class="f"/><path d="M42 98c-8-2-12-8-10-14 8 0 12 6 10 14z" class="f"/>
  <path d="M30 76l3 6M70 58l4-3M36 54l2 4" class="t"/>`,
 inf:`<path d="M34 60c0-8 10-8 16 0s16 8 16 0-10-8-16 0-16 8-16 0z" class="s"/><path d="M50 72v34" class="s"/><path d="M44 76l6-6 6 6" class="s"/>
  <rect x="30" y="104" width="40" height="8" rx="2" class="f"/><circle cx="36" cy="100" r="3" class="f"/><path d="M48 100h6l-1 4h-4z" class="f"/><path d="M62 96l4 8M66 96l-4 8" class="s"/>`,
 moon:`<path d="M60 52a22 22 0 1 0 0 40 17 17 0 1 1 0-40z" class="f"/><path d="M60 52a22 22 0 1 0 0 40 17 17 0 1 1 0-40z" class="s"/>
  <path d="M30 112V82h6v30M64 112V82h6v30" class="s"/><path d="M29 82h8M63 82h8" class="s"/><path d="M36 112h28" class="t"/><circle cx="66" cy="62" r="1.5" class="d"/><circle cx="72" cy="70" r="1" class="d"/>`,
 crown:`<path d="M30 96l4-26 9 11 7-17 7 17 9-11 4 26z" class="f"/><path d="M30 96l4-26 9 11 7-17 7 17 9-11 4 26z" class="s"/><path d="M30 100h40" class="s"/>
  <circle cx="50" cy="60" r="3" class="d"/><circle cx="34" cy="68" r="2" class="d"/><circle cx="66" cy="68" r="2" class="d"/>
  <path d="M28 114c6-6 10-6 14 0M44 114c6-8 10-8 14 0M60 114c4-5 8-5 12 0" class="t"/>`,
 square:`<path d="M34 112V72l16-10 16 10v40z" class="f"/><path d="M34 112V72l16-10 16 10v40z" class="s"/><path d="M42 112V90h16v22M34 80h32" class="s"/>
  <path d="M30 60l6-6 6 6M58 60l6-6 6 6" class="t"/><circle cx="50" cy="74" r="2.5" class="d"/>`,
 key:`<circle cx="42" cy="66" r="9" class="f"/><circle cx="42" cy="66" r="9" class="s"/><circle cx="42" cy="66" r="3" class="s"/><path d="M48 72l20 20M60 84l5-5M65 89l5-5" class="s"/>
  <circle cx="58" cy="66" r="9" class="s" transform="rotate(90 58 66)" opacity=".5"/><path d="M36 104h28M40 112h20" class="t"/>`,
 heart:`<path d="M50 104S28 90 28 74a11 11 0 0 1 22-5 11 11 0 0 1 22 5c0 16-22 30-22 30z" class="f"/><path d="M50 104S28 90 28 74a11 11 0 0 1 22-5 11 11 0 0 1 22 5c0 16-22 30-22 30z" class="s"/>
  <path d="M50 58V46M44 50l6-6 6 6" class="s"/><path d="M36 74c0-5 4-8 8-7" class="t"/><path d="M24 114h52" class="t"/>`,
 arrow:`<path d="M30 104h40l-4-14H34z" class="f"/><path d="M30 104h40l-4-14H34z" class="s"/><circle cx="36" cy="108" r="5" class="s"/><circle cx="64" cy="108" r="5" class="s"/>
  <path d="M40 90V70h20v20M38 70h24" class="s"/><path d="M50 70V54M44 58l6-6 6 6" class="s"/><path d="M46 78h8" class="t"/>`,
 flame:`<path d="M50 110c-15 0-20-15-11-26 2 6 6 9 8 7-4-13 4-24 11-28-2 11 13 17 9 35-2 8-9 12-17 12z" class="f"/><path d="M50 110c-15 0-20-15-11-26 2 6 6 9 8 7-4-13 4-24 11-28-2 11 13 17 9 35-2 8-9 12-17 12z" class="s"/>
  <path d="M50 104c-6 0-8-6-4-11 1 3 3 3 4 2-1-6 2-9 5-11 0 5 5 8 3 14-1 4-4 6-8 6z" class="s"/><path d="M34 60c0 0 4-2 6 2s6 2 6 2" class="t"/>`,
 lamp:`<path d="M44 66h12l-2 4h-8z" class="s"/><path d="M42 70h16l-3 20H45z" class="f"/><path d="M42 70h16l-3 20H45z" class="s"/><path d="M50 66v-8M46 94h8" class="s"/>
  <path d="M50 76l2 4-2 4-2-4z" class="d"/><path d="M62 52v60M60 52h4" class="s"/><path d="M40 112l-6-6M60 112l6-6" class="t"/>`,
 wheel:`<circle cx="50" cy="82" r="24" class="f"/><circle cx="50" cy="82" r="24" class="s"/><circle cx="50" cy="82" r="16" class="s"/><circle cx="50" cy="82" r="4" class="d"/>
  <path d="M50 58v48M26 82h48M33 65l34 34M67 65 33 99" class="t"/><circle cx="50" cy="58" r="2" class="d"/><circle cx="74" cy="82" r="2" class="d"/><circle cx="50" cy="106" r="2" class="d"/><circle cx="26" cy="82" r="2" class="d"/>`,
 scale:`<path d="M50 54v54M38 110h24M28 66h44" class="s"/><circle cx="50" cy="54" r="3" class="d"/>
  <path d="M28 66l-7 16h14z" class="f"/><path d="M28 66l-7 16h14zM72 66l-7 16h14z" class="s"/><path d="M72 66l-7 16h14z" class="f"/><path d="M21 82h14M65 82h14" class="s"/>`,
 tri:`<path d="M30 54h40" class="s"/><path d="M50 54v18" class="s"/><path d="M50 108 34 76h32z" class="f"/><path d="M50 108 34 76h32z" class="s"/>
  <circle cx="50" cy="114" r="5" class="d"/><path d="M42 114a8 8 0 0 0 16 0" class="t"/><path d="M36 66l-4-4M64 66l4-4" class="t"/>`,
 wave:`<path d="M58 52c-8 4-10 12-6 18 6-2 10-10 6-18z" class="f"/><path d="M52 70v8" class="s"/>
  <path d="M22 88c7-6 11-6 18 0s11 6 18 0 11-6 18 0M22 100c7-6 11-6 18 0s11 6 18 0 11-6 18 0M22 112c7-6 11-6 18 0s11 6 18 0 11-6 18 0" class="s"/>
  <circle cx="38" cy="62" r="7" class="s" opacity=".7"/>`,
 cup:`<path d="M30 62h18c0 14-4 20-9 20s-9-6-9-20z" class="f"/><path d="M52 62h18c0 14-4 20-9 20s-9-6-9-20z" class="f"/>
  <path d="M30 62h18c0 14-4 20-9 20s-9-6-9-20zM52 62h18c0 14-4 20-9 20s-9-6-9-20zM39 82v12M61 82v12M34 94h10M56 94h10" class="s"/>
  <path d="M44 72c4 6 8 6 12 0" class="t"/><path d="M28 110h44" class="t"/>`,
 chain:`<path d="M34 54l6 10 10-6 10 6 6-10-4 18H38z" class="f"/><path d="M34 54l6 10 10-6 10 6 6-10-4 18H38z" class="s"/>
  <rect x="30" y="84" width="16" height="10" rx="5" class="s"/><rect x="42" y="90" width="16" height="10" rx="5" class="s"/><rect x="54" y="84" width="16" height="10" rx="5" class="s"/><path d="M30 112h40" class="t"/>`,
 tower:`<path d="M40 112V66h20v46" class="f"/><path d="M40 112V66h20v46M37 66h26l-3-8H40z" class="s"/><path d="M45 76h4v6h-4zM51 90h4v6h-4zM45 100h4v6h-4z" class="d"/>
  <path d="M66 46l-8 12h7l-8 12" class="s"/><path d="M34 70l-6 6M66 82l7 4M30 96l-6 2" class="t"/>`,
 star:`<path d="M50 54l7 16 17 1-13 11 5 17-16-9-16 9 5-17-13-11 17-1z" class="f"/><path d="M50 54l7 16 17 1-13 11 5 17-16-9-16 9 5-17-13-11 17-1z" class="s"/>
  <path d="M28 56l1.5 3 3 .5-2.2 2 .6 3-2.9-1.6-2.9 1.6.6-3-2.2-2 3-.5zM72 60l1.2 2.5 2.6.4-1.9 1.7.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.7 2.6-.4z" class="d"/>
  <path d="M26 110c8-4 16-4 24 0s16 4 24 0" class="t"/>`,
 moon2:`<circle cx="50" cy="72" r="18" class="f"/><circle cx="50" cy="72" r="18" class="s"/><path d="M58 58a14 14 0 1 0 0 28 11 11 0 0 1 0-28z" class="d"/>
  <path d="M28 114V96h6v18M66 114V96h6v18" class="s"/><path d="M50 114c-4-6 4-10 0-16" class="t"/><circle cx="34" cy="62" r="1" class="d"/><circle cx="70" cy="56" r="1" class="d"/>`,
 sun:`<circle cx="50" cy="78" r="14" class="f"/><circle cx="50" cy="78" r="14" class="s"/><circle cx="50" cy="78" r="8" class="s"/>
  <path d="M50 52v8M50 96v8M24 78h8M68 78h8M32 60l6 6M62 90l6 6M68 60l-6 6M38 90l-6 6" class="s"/><path d="M41 56l2 5M59 56l-2 5M28 70l5 2M72 70l-5 2" class="t"/>
  <path d="M26 114c8-3 16-3 24 0s16 3 24 0" class="t"/>`,
 bell:`<path d="M36 98c0-18 3-32 14-32s14 14 14 32z" class="f"/><path d="M36 98c0-18 3-32 14-32s14 14 14 32zM32 98h36M50 66v-8M46 104h8" class="s"/>
  <path d="M28 60l6 4M72 60l-6 4M26 74h6M68 74h6" class="t"/><circle cx="50" cy="56" r="2.5" class="d"/>`,
 ring:`<ellipse cx="50" cy="82" rx="20" ry="26" class="f"/><ellipse cx="50" cy="82" rx="20" ry="26" class="s"/><ellipse cx="50" cy="82" rx="14" ry="20" class="t"/>
  <path d="M42 58c-4-3-8 0-6 4M58 58c4-3 8 0 6 4M42 106c-4 3-8 0-6-4M58 106c4 3 8 0 6-4" class="s"/><path d="M50 72l2 6-2 6-2-6z" class="d"/>`
};
function rnd(seed){let x=seed*9301+49297;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
function cardFront(i){
  const [n,,,m]=TAROT[i]; const [c1,c2]=CARD_BG[i%5]; const r=rnd(i+3);
  const stars=Array.from({length:14},()=>`<circle cx="${(20+r()*60).toFixed(1)}" cy="${(40+r()*40).toFixed(1)}" r="${(.4+r()*.9).toFixed(2)}" fill="#fff" opacity="${(.35+r()*.5).toFixed(2)}"/>`).join("");
  return `<svg viewBox="0 0 100 150" aria-hidden="true"><defs>
   <radialGradient id="tg${i}" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>
   <linearGradient id="tb${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#232338"/><stop offset="1" stop-color="#14141f"/></linearGradient>
   <clipPath id="tc${i}"><path d="M16 128V56a34 34 0 0 1 68 0v72z"/></clipPath></defs>
   <style>.s{fill:none;stroke:#f2d79b;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.t{fill:none;stroke:#f2d79b;stroke-width:1;stroke-linecap:round;opacity:.7}.f{fill:#f2d79b;opacity:.22}.d{fill:#f2d79b}</style>
   <rect x="0.5" y="0.5" width="99" height="149" rx="8" fill="url(#tb${i})"/>
   <rect x="4" y="4" width="92" height="142" rx="6" fill="none" stroke="#f2d79b" stroke-opacity=".75" stroke-width=".8"/>
   <rect x="7" y="7" width="86" height="136" rx="4" fill="none" stroke="#f2d79b" stroke-opacity=".35" stroke-width=".5"/>
   ${[[10,10],[90,10],[10,140],[90,140]].map(([x,y])=>`<path d="M${x} ${y-3}l1.2 1.8 1.8 1.2-1.8 1.2-1.2 1.8-1.2-1.8-1.8-1.2 1.8-1.2z" fill="#f2d79b" opacity=".8"/>`).join("")}
   <path d="M16 128V56a34 34 0 0 1 68 0v72z" fill="url(#tg${i})"/>
   <g clip-path="url(#tc${i})">${stars}<circle cx="50" cy="80" r="30" fill="#fff" opacity=".07"/><circle cx="50" cy="80" r="20" fill="#fff" opacity=".06"/>
    <path d="M10 120c14-8 26-8 40-2s28 6 40-2v20H10z" fill="#000" opacity=".28"/><path d="M10 126c16-5 30-5 44 0s26 4 36 0v10H10z" fill="#000" opacity=".25"/></g>
   <path d="M16 128V56a34 34 0 0 1 68 0v72z" fill="none" stroke="#f2d79b" stroke-width="1.2"/>
   <path d="M20 128V57a30 30 0 0 1 60 0v71" fill="none" stroke="#f2d79b" stroke-opacity=".35" stroke-width=".6"/>
   <rect x="38" y="11" width="24" height="11" rx="5.5" fill="#14141f" stroke="#f2d79b" stroke-width=".8"/>
   <text x="50" y="19.5" text-anchor="middle" fill="#f2d79b" font-family="Noto Serif KR,serif" font-weight="700" font-size="7">${ROMAN[i]}</text>
   <g>${MOTIF[m]}</g>
   <path d="M14 131h72" stroke="#f2d79b" stroke-opacity=".6" stroke-width=".6"/>
   <text x="50" y="141" text-anchor="middle" fill="#f6e6c2" font-family="Noto Serif KR,serif" font-weight="700" font-size="${n.length>5?7.5:9}" letter-spacing=".5">${n}</text></svg>`;
}
const CARD_BACK=`<svg viewBox="0 0 100 150" aria-hidden="true"><defs><linearGradient id="bkg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#26263c"/><stop offset="1" stop-color="#121220"/></linearGradient>
  <pattern id="bkp" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M5 0l5 5-5 5-5-5z" fill="none" stroke="#f2d79b" stroke-opacity=".12" stroke-width=".6"/></pattern></defs>
  <rect x=".5" y=".5" width="99" height="149" rx="8" fill="url(#bkg)"/><rect x="6" y="6" width="88" height="138" rx="5" fill="url(#bkp)"/>
  <rect x="4" y="4" width="92" height="142" rx="6" fill="none" stroke="#f2d79b" stroke-opacity=".7" stroke-width=".8"/>
  <g fill="none" stroke="#f2d79b" stroke-opacity=".55" stroke-width=".7"><circle cx="50" cy="75" r="28"/><circle cx="50" cy="75" r="22"/><path d="M50 40v10M50 100v10M15 75h10M75 75h10M29 54l6 6M65 90l6 6M71 54l-6 6M35 90l-6 6"/></g>
  <circle cx="50" cy="75" r="14" fill="#e2553a"/><circle cx="50" cy="75" r="14" fill="none" stroke="#f2d79b" stroke-width=".8"/>
  <text x="50" y="81" text-anchor="middle" fill="#fff" font-family="Noto Serif KR,serif" font-weight="700" font-size="15">五</text>
  <text x="50" y="134" text-anchor="middle" fill="#f2d79b" fill-opacity=".7" font-family="Noto Serif KR,serif" font-size="6" letter-spacing="2">오행책방</text></svg>`;
/* 그림: 파멜라 콜먼 스미스의 1909년 원판 타로(퍼블릭 도메인), Wikimedia Commons 원본 스캔. 불러오지 못하면 오행책방 그림으로 대체 */
const RWS=["00 Fool","01 Magician","02 High Priestess","03 Empress","04 Emperor","05 Hierophant","06 Lovers","07 Chariot","08 Strength","09 Hermit","10 Wheel of Fortune","11 Justice","12 Hanged Man","13 Death","14 Temperance","15 Devil","16 Tower","17 Star","18 Moon","19 Sun","20 Judgement","21 World"];
const cardImg=i=>`<span class="art">${cardFront(i)}<img src="https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent("RWS Tarot "+RWS[i]+".jpg")}?width=330" alt="${TAROT[i][0]} 카드" loading="lazy" decoding="async" onerror="this.remove()"></span>`;
const POS=["지금의 나","다가오는 흐름","오늘의 조언"];
let deck=[], picked=[];
function shuffleDeck(){
  const a=[...Array(22).keys()];
  for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  deck=a.slice(0,12); picked=[];
  $("t-grid").innerHTML=deck.map((c,k)=>`<button class="tc" type="button" data-k="${k}" aria-label="${k+1}번째 카드 고르기"><span class="in"><span class="bk">${CARD_BACK}</span><span class="ft">${cardImg(c)}</span></span></button>`).join("");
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
  $("t-res").innerHTML=`<div class="t3">${cs.map((c,i)=>`<div><span class="pos">${POS[i]}</span><div class="tf">${cardImg(c)}</div></div>`).join("")}</div>
   <div class="tread">${cs.map((c,i)=>`<div class="tr"><span class="pos">${POS[i]}</span><b>${TAROT[c][0]} · ${TAROT[c][1]}</b><p>${TAROT[c][2]}</p></div>`).join("")}</div>
   <button class="btn mt" type="button" data-open="tarot" data-cards="${cs.map(c=>TAROT[c][0]).join(", ")}">이 카드로 내 고민 자세히 받기 · ${won(P("tarot").price)}</button>
   <button class="btn ghost mt" type="button" id="t-again">다시 섞어서 뽑기</button>`;
  $("t-res").scrollIntoView({block:"start"});
}
