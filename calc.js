const GAN="甲乙丙丁戊己庚辛壬癸", GANK="갑을병정무기경신임계";
const JI="子丑寅卯辰巳午未申酉戌亥", JIK="자축인묘진사오미신유술해";
const GAN_EL=[0,0,1,1,2,2,3,3,4,4], JI_EL=[4,2,0,0,2,1,1,2,3,3,2,4];
const EL=["목(木)","화(火)","토(土)","금(金)","수(水)"];
const ILGAN=[
 ["곧게 뻗는 큰 나무","시작하고 이끄는 힘이 강합니다. 한번 정한 방향은 쉽게 꺾지 않아요."],
 ["바람에 휘어도 꺾이지 않는 풀꽃","유연하고 적응이 빠릅니다. 사람과 사람을 잇는 데 재주가 있어요."],
 ["하늘 높이 뜬 태양","밝고 솔직합니다. 앞에 나설 때 더 빛나는 사람이에요."],
 ["밤을 밝히는 등불","섬세하고 따뜻합니다. 가까운 사람을 오래 비추는 힘이 있어요."],
 ["넓고 묵직한 산","믿음직하고 흔들림이 적습니다. 모임의 중심을 잡는 역할이 잘 맞아요."],
 ["씨앗을 품은 밭","실속 있고 꼼꼼합니다. 사람과 일을 길러 내는 데 강해요."],
 ["다듬기 전의 단단한 바위","결단이 빠르고 의리를 중시합니다. 맺고 끊음이 분명해요."],
 ["빛나는 보석","감각이 예리하고 완성도를 따집니다. 작은 차이를 알아보는 눈이 있어요."],
 ["멀리 흐르는 큰 강","생각의 폭이 넓고 흐름을 읽습니다. 머무르기보다 움직일 때 살아나요."],
 ["조용히 스며드는 이슬비","겉은 차분하지만 직관과 지혜가 깊습니다. 남이 놓친 것을 먼저 알아채요."]
];
const sunLon = jd => { // 태양 시황경 (Meeus 저정밀식)
  const T=(jd-2451545)/36525, r=Math.PI/180;
  const L0=280.46646+36000.76983*T+0.0003032*T*T, M=(357.52911+35999.05029*T-0.0001537*T*T)*r;
  const C=(1.914602-0.004817*T-0.000014*T*T)*Math.sin(M)+(0.019993-0.000101*T)*Math.sin(2*M)+0.000289*Math.sin(3*M);
  const lon=L0+C-0.00569-0.00478*Math.sin((125.04-1934.136*T)*r);
  return ((lon%360)+360)%360;
};
function saju(dateStr, timeStr){
  const [y,m,d]=dateStr.split("-").map(Number);
  const hasTime=!!timeStr; const [hh,mm]=hasTime?timeStr.split(":").map(Number):[12,0];
  const utc=Date.UTC(y,m-1,d,hh-9,mm); const jd=utc/864e5+2440587.5;
  const lon=sunLon(jd);
  let yy=y; if(m<=2 && lon>=270 && lon<315) yy=y-1;           // 입춘 전이면 전년도
  const yIdx=((yy-4)%60+60)%60, yS=yIdx%10;
  const mNo=Math.floor(((lon-315+360)%360)/30);                // 0=寅월
  const mS=(yS*2+2+mNo)%10, mB=(mNo+2)%12;
  let dayShift=0, hB=null, hS=null;
  if(hasTime){ const t=hh*60+mm-30; const tt=(t+1440)%1440; if(t>=23*60) dayShift=1; hB=Math.floor((Math.floor(tt/60)+1)/2)%12; }
  const jdn=Date.UTC(y,m-1,d)/864e5+2440588+dayShift;
  const dIdx=((jdn+49)%60+60)%60, dS=dIdx%10, dB=dIdx%12;
  if(hasTime) hS=(dS*2+hB)%10;
  const P=[hasTime?[hS,hB]:null,[dS,dB],[mS,mB],[yS,yIdx%12]];
  const cnt=[0,0,0,0,0]; P.forEach(p=>{if(p){cnt[GAN_EL[p[0]]]++;cnt[JI_EL[p[1]]]++;}});
  return {P,cnt,dS};
}
