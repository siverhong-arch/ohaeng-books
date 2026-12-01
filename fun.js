/* ===== 재미 요소: 사주 캐릭터 + 1분 궁합 ===== */
// 일간 10종 캐릭터 [이름, 한 줄, 키워드3, 그림 기호]
const CHAR = [
 ["직진 대장 소나무","한번 정하면 끝까지 가는 우리 팀의 기둥",["추진력","책임감","리더십"],"🌲"],
 ["어디서든 피는 들꽃","부드럽게 휘어져도 절대 꺾이지 않는 생존왕",["적응력","친화력","센스"],"🌼"],
 ["인싸 태양","있기만 해도 분위기가 밝아지는 핵인싸",["열정","솔직함","존재감"],"☀️"],
 ["다정한 촛불","한 사람을 오래 따뜻하게 비추는 감성 장인",["배려","섬세함","집중력"],"🕯️"],
 ["든든한 큰산","흔들리지 않는 믿음직한 버팀목",["신뢰","포용력","뚝심"],"⛰️"],
 ["알뜰한 텃밭","작은 씨앗도 크게 키워 내는 실속파",["꼼꼼함","살림력","현실감"],"🌱"],
 ["의리의 무쇠","맺고 끊음이 확실한 의리파",["결단력","정의감","추진력"],"🛡️"],
 ["반짝 보석","남다른 감각으로 빛나는 완벽주의자",["안목","예리함","자존감"],"💎"],
 ["자유로운 바다","생각이 넓고 흐름을 읽는 큰 그릇",["통찰력","자유로움","지혜"],"🌊"],
 ["조용한 이슬비","말없이 스며들어 결국 마음을 얻는 사람",["직관","공감","인내"],"💧"]
];
const HAP = [5,6,7,8,9,0,1,2,3,4];        // 천간합 짝: 甲己 乙庚 丙辛 丁壬 戊癸
const EL_COLOR = ["#2f8a5a","#e2553a","#c08a2a","#7b8494","#2e5da8"];
const charOf = dS => CHAR[dS];
function charHTML(r, name){
  const c=CHAR[r.dS], mate=CHAR[HAP[r.dS]], col=EL_COLOR[GAN_EL[r.dS]];
  return `<div class="ch" style="--c:${col}">
    <div class="ch-top"><span class="ch-emo" aria-hidden="true">${c[3]}</span><div><p class="ch-who">${esc(name||"나")}의 사주 캐릭터</p><h3>${c[0]}</h3></div></div>
    <p class="ch-line">${c[1]}</p>
    <div class="ch-kw">${c[2].map(k=>`<span>#${k}</span>`).join("")}</div>
    <p class="ch-mate">찰떡 궁합 캐릭터 <b>${mate[3]} ${mate[0]}</b></p>
    <button class="btn ghost mt" type="button" id="ch-save">캐릭터 카드 이미지로 저장</button>
  </div>`;
}
// 공유용 이미지 (1080x1350) — 캔버스로 직접 그림
function saveCharCard(r, name){
  const c=CHAR[r.dS], col=EL_COLOR[GAN_EL[r.dS]], cv=document.createElement("canvas"); cv.width=1080; cv.height=1350;
  const x=cv.getContext("2d"), F='"Noto Sans KR",sans-serif', S='"Noto Serif KR",serif';
  x.fillStyle="#f3f1ee"; x.fillRect(0,0,1080,1350);
  x.fillStyle="#fff"; x.beginPath(); x.roundRect(60,60,960,1230,48); x.fill();
  x.fillStyle=col; x.beginPath(); x.roundRect(60,60,960,420,[48,48,0,0]); x.fill();
  x.globalAlpha=.18; x.fillStyle="#fff"; x.font=`700 420px ${S}`; x.textAlign="right"; x.fillText(GAN[r.dS],990,450); x.globalAlpha=1;
  x.textAlign="left"; x.fillStyle="#fff"; x.font=`500 40px ${F}`; x.fillText(`${name||"나"}의 사주 캐릭터`,120,170);
  x.font=`120px ${F}`; x.fillText(c[3],120,330);
  x.font=`800 76px ${F}`; x.fillText(c[0],120,430);
  x.fillStyle="#1d1d22"; x.font=`500 44px ${F}`;
  const wrap=(t,y,max=840,lh=64)=>{let line="";for(const ch of t){if(x.measureText(line+ch).width>max){x.fillText(line,120,y);y+=lh;line=ch;}else line+=ch;}x.fillText(line,120,y);return y+lh;};
  let y=wrap(c[1],580);
  x.font=`700 40px ${F}`; let kx=120; y+=20;
  c[2].forEach(k=>{const t="#"+k, w=x.measureText(t).width+56; x.fillStyle="#f3f1ee"; x.beginPath(); x.roundRect(kx,y-48,w,72,36); x.fill(); x.fillStyle=col; x.fillText(t,kx+28,y); kx+=w+20;});
  y+=110;
  const names=["목","화","토","금","수"], tot=r.cnt.reduce((a,b)=>a+b,0)||1;
  x.font=`700 36px ${F}`;
  r.cnt.forEach((n,i)=>{x.fillStyle=EL_COLOR[i]; x.fillText(names[i],120,y); x.fillStyle="#ecebe8"; x.beginPath(); x.roundRect(200,y-26,700,28,14); x.fill(); x.fillStyle=EL_COLOR[i]; x.beginPath(); x.roundRect(200,y-26,Math.max(28,700*n/tot),28,14); x.fill(); x.fillStyle="#80808a"; x.fillText(String(n),930,y); y+=62;});
  const mate=CHAR[HAP[r.dS]]; x.fillStyle="#1d1d22"; x.font=`500 38px ${F}`; x.fillText(`찰떡 궁합 · ${mate[0]}`,120,y+30);
  x.fillStyle="#e2553a"; x.beginPath(); x.roundRect(120,1150,64,64,16); x.fill(); x.fillStyle="#fff"; x.font=`700 38px ${S}`; x.fillText("五",132,1196);
  x.fillStyle="#1d1d22"; x.font=`800 40px ${F}`; x.fillText("오행책방",204,1196);
  x.fillStyle="#80808a"; x.font=`500 30px ${F}`; x.textAlign="right"; x.fillText("무료로 내 캐릭터 보기 ▶",960,1196);
  cv.toBlob(b=>{const a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download=`오행책방_사주캐릭터.png`; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000);},"image/png");
}

// 1분 궁합: 일간 합·상생, 오행 보완, 일지 충을 점수로 (재미용)
const SAENG=[[0,1],[1,2],[2,3],[3,4],[4,0]];   // 목→화→토→금→수→목
const CHUNG=[6,7,8,9,10,11,0,1,2,3,4,5];
function matchScore(a,b){
  let s=62, why=[];
  if(HAP[a.dS]===b.dS){ s+=18; why.push(["두 사람의 일간이 합을 이뤄요","서로에게 자연스럽게 끌리는 사이예요."]); }
  const ea=GAN_EL[a.dS], eb=GAN_EL[b.dS];
  if(SAENG.some(([p,q])=>(p===ea&&q===eb)||(p===eb&&q===ea))){ s+=9; why.push(["한쪽이 다른 쪽을 키워 주는 상생 관계","함께 있으면 한 사람이 다른 사람의 힘이 돼요."]); }
  else if(ea===eb){ s+=5; why.push(["같은 기운을 가진 두 사람","말하지 않아도 통하는 친구 같은 사이예요."]); }
  else { why.push(["서로 다른 기운이 부딪히는 관계","다르기 때문에 배울 점도 많지만, 대화가 꼭 필요해요."]); }
  let fill=0; for(let i=0;i<5;i++){ if(a.cnt[i]===0&&b.cnt[i]>0) fill++; if(b.cnt[i]===0&&a.cnt[i]>0) fill++; }
  if(fill){ s+=Math.min(12,fill*5); why.push(["서로 비어 있는 기운을 채워 줘요",`한 사람에게 없는 기운을 다른 사람이 ${fill}가지나 갖고 있어요.`]); }
  const da=a.P[1][1], db=b.P[1][1];
  if(CHUNG[da]===db){ s-=8; why.push(["생활 리듬이 부딪힐 수 있어요","가까운 사이일수록 서로의 방식을 존중하는 게 중요해요."]); }
  s=Math.max(58,Math.min(97,s));
  const tag = s>=90?"천생연분": s>=80?"찰떡 궁합": s>=70?"서로 키우는 사이":"알아 갈수록 좋은 사이";
  return {s,tag,why};
}
function drawMatch(){
  const d1=$("m-d1").value, d2=$("m-d2").value; if(!d1||!d2){ $("m-res").innerHTML='<p class="msg">두 사람의 생년월일을 모두 넣어 주세요.</p>'; return; }
  const a=saju(d1,""), b=saju(d2,""), m=matchScore(a,b);
  const n1=$("m-n1").value.trim()||"나", n2=$("m-n2").value.trim()||"상대";
  $("m-res").innerHTML=`<div class="mres">
    <div class="mpair"><div><span class="ch-emo sm">${CHAR[a.dS][3]}</span><b>${esc(n1)}</b><small>${CHAR[a.dS][0]}</small></div><span class="mx">×</span><div><span class="ch-emo sm">${CHAR[b.dS][3]}</span><b>${esc(n2)}</b><small>${CHAR[b.dS][0]}</small></div></div>
    <div class="mscore"><b id="m-num">0</b><span>점</span></div><p class="mtag">${m.tag}</p>
    <div class="mwhy">${m.why.slice(0,3).map(([t,d])=>`<div><b>${t}</b><p>${d}</p></div>`).join("")}</div>
    <p class="desc" style="font-size:13px;margin-top:10px">재미로 보는 간단 점수예요. 태어난 시간까지 넣은 자세한 궁합은 리포트에서 확인하세요.</p>
    <button class="btn mt" type="button" data-open="match">두 사람 궁합 자세히 보기 · ${won(P("match").price)}</button></div>`;
  let k=0; const t=setInterval(()=>{k+=3; if(k>=m.s){k=m.s;clearInterval(t);} const el=$("m-num"); if(el) el.textContent=k;},18);
}
