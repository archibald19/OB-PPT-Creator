#!/usr/bin/env node
'use strict';
const glyphs={"target": "\n<g stroke=\"#234A73\" stroke-width=\"3.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\">\n<circle cx=\"44\" cy=\"56\" r=\"34\" fill=\"#EAF4FD\"/>\n<circle cx=\"44\" cy=\"56\" r=\"23\" fill=\"#FFFFFF\" stroke=\"#32699B\"/>\n<circle cx=\"44\" cy=\"56\" r=\"12\" fill=\"#BAD1E7\"/>\n<circle cx=\"44\" cy=\"56\" r=\"3\" stroke=\"#A1342C\" fill=\"#A1342C\"/>\n<path d=\"M44 56L81 19\" stroke=\"#A1342C\"/>\n<path d=\"M66 34V22l13-13v12h12L78 34Z\" fill=\"#A1342C\" stroke=\"#A1342C\"/>\n</g>\n", "evidence": "\n<g stroke=\"#234A73\" stroke-width=\"3.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\">\n<path d=\"M24 18h-8a4 4 0 0 0-4 4v61a4 4 0 0 0 4 4h44a4 4 0 0 0 4-4v-5\" fill=\"#BAD1E7\"/>\n<path d=\"M26 10h34l15 15v49q0 4-4 4H26q-4 0-4-4V14q0-4 4-4Z\" fill=\"#FFFFFF\"/>\n<path d=\"M60 10v15h15\" fill=\"#BAD1E7\"/>\n<path d=\"M32 25h15M32 36h32M32 47h13M32 58h7\" stroke=\"#32699B\"/>\n<path d=\"M75 75 89 89\" stroke-width=\"3.4\"/>\n<circle cx=\"64\" cy=\"64\" r=\"18\" fill=\"#EAF4FD\"/>\n<path d=\"m56 64 6 6 11-13\" stroke=\"#A1342C\" stroke-width=\"3.4\"/>\n</g>\n", "chart": "\n<g stroke=\"#234A73\" stroke-width=\"3.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\">\n<path d=\"M21 70 40 49 57 56 82 24v52H21Z\" fill=\"#EAF4FD\" stroke=\"none\"/>\n<path d=\"M12 13v73h76\"/>\n<path d=\"M12 29h5m-5 19h5m-5 19h5m15 19v-5m18 5v-5m18 5v-5\" stroke=\"#32699B\"/>\n<path d=\"M21 70 40 49 57 56\" stroke=\"#32699B\"/>\n<path d=\"M57 56 85 20m-14 2 14-2 1 14\" stroke=\"#A1342C\" stroke-width=\"3.4\"/>\n<g fill=\"#FFFFFF\">\n<circle cx=\"21\" cy=\"70\" r=\"4\"/>\n<circle cx=\"40\" cy=\"49\" r=\"4\"/>\n<circle cx=\"57\" cy=\"56\" r=\"4\"/>\n</g>\n</g>\n", "compare": "\n<g stroke=\"#234A73\" stroke-width=\"3.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\">\n<path d=\"M12 12v76h76\"/>\n<path d=\"M20 16h64v10H20z\" fill=\"#A1342C\" stroke=\"#A1342C\"/>\n<path d=\"M20 31h40v10H20z\" fill=\"#BAD1E7\"/>\n<path d=\"M20 49h53v10H20z\" fill=\"#32699B\" stroke=\"#32699B\"/>\n<path d=\"M20 64h30v10H20z\" fill=\"#BAD1E7\"/>\n</g>\n", "team": "\n<g stroke=\"#234A73\" stroke-width=\"3.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\">\n<g fill=\"#EAF4FD\">\n<circle cx=\"23\" cy=\"42\" r=\"9\"/>\n<circle cx=\"77\" cy=\"42\" r=\"9\"/>\n<path d=\"M9 74v-4a14 14 0 0 1 28-1v5ZM63 74v-5a14 14 0 0 1 28 1v4Z\"/>\n</g>\n<path d=\"M31 29Q50 11 69 29\" stroke=\"#32699B\"/>\n<circle cx=\"50\" cy=\"20\" r=\"6\" fill=\"#FFFFFF\" stroke=\"#A1342C\"/>\n<circle cx=\"50\" cy=\"43\" r=\"12\" fill=\"#BAD1E7\"/>\n<path d=\"M28 83v-5a22 18 0 0 1 44 0v5Z\" fill=\"#BAD1E7\"/>\n<path d=\"m43 61 7 10 7-10\" fill=\"#FFFFFF\"/>\n<path d=\"M38 83v-7m24 7v-7\"/>\n</g>\n", "calendar": "\n<g stroke=\"#234A73\" stroke-width=\"3.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\">\n<rect x=\"12\" y=\"19\" width=\"73\" height=\"64\" rx=\"6\" fill=\"#FFFFFF\"/>\n<path d=\"M12 38V25q0-6 6-6h61q6 0 6 6v13Z\" fill=\"#BAD1E7\"/>\n<path d=\"M28 11v16m40-16v16\" stroke-width=\"3.4\"/>\n<g stroke=\"#32699B\">\n<path d=\"M24 49h5m8 0h5m8 0h5m8 0h5M24 60h5m8 0h5M24 71h5m8 0h5\"/>\n</g>\n<circle cx=\"71\" cy=\"71\" r=\"18\" fill=\"#EAF4FD\"/>\n<path d=\"M71 60v11l8 5\" stroke=\"#A1342C\" stroke-width=\"3.4\"/>\n</g>\n", "process": "\n<g stroke=\"#234A73\" stroke-width=\"3.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\">\n<rect x=\"11\" y=\"14\" width=\"32\" height=\"22\" rx=\"4\" fill=\"#EAF4FD\"/>\n<rect x=\"57\" y=\"39\" width=\"32\" height=\"22\" rx=\"4\" fill=\"#BAD1E7\"/>\n<rect x=\"11\" y=\"64\" width=\"32\" height=\"22\" rx=\"4\" fill=\"#EAF4FD\"/>\n<path d=\"M43 25h25q5 0 5 5v9m-6-6 6 6 6-6M73 61v9q0 5-5 5H43m6-6-6 6 6 6\" stroke=\"#32699B\"/>\n<path d=\"M20 25h14M66 50h14\"/>\n<path d=\"M20 75l5 5 9-10\" stroke=\"#A1342C\"/>\n</g>\n", "check": "\n<g stroke=\"#234A73\" stroke-width=\"3.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\">\n<rect x=\"18\" y=\"15\" width=\"64\" height=\"74\" rx=\"6\" fill=\"#EAF4FD\"/>\n<rect x=\"35\" y=\"10\" width=\"30\" height=\"13\" rx=\"4\" fill=\"#BAD1E7\"/>\n<path d=\"m29 37 5 5 9-10m-14 22 5 5 9-10m-14 22 5 5 9-10\" stroke=\"#A1342C\" stroke-width=\"3.4\"/>\n<path d=\"M51 37h19M51 54h19M51 71h15\" stroke=\"#32699B\"/>\n</g>\n", "idea": "\n<g stroke=\"#234A73\" stroke-width=\"3.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\">\n<path d=\"M39 71c0-10-13-14-13-30a24 24 0 1 1 48 0c0 16-13 20-13 30Z\" fill=\"#EAF4FD\"/>\n<path d=\"M39 71h22v6q0 6-6 6H45q-6 0-6-6Z\" fill=\"#BAD1E7\"/>\n<path d=\"M46 89h8M39 77h22\"/>\n<path d=\"M50 70V50m-10-9 10 9 10-9\" stroke=\"#A1342C\"/>\n<path d=\"M35 38q2-9 10-12\" stroke=\"#32699B\"/>\n<path d=\"M16 42H9m82 0h-7M20 25l-6-4m66 4 6-4M32 14l-4-5m40 5 4-5\" stroke=\"#32699B\"/>\n</g>\n", "result": "\n<g stroke=\"#234A73\" stroke-width=\"3.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\">\n<path d=\"M25 23H10q1 27 25 29M75 23h15Q89 50 65 52\" fill=\"#EAF4FD\"/>\n<path d=\"M45 57v8q0 7-8 10h26q-8-3-8-10v-8Z\" fill=\"#BAD1E7\"/>\n<path d=\"M25 14h50c-1 29-9 45-25 45S26 43 25 14Z\" fill=\"#EAF4FD\"/>\n<path d=\"M21 14h58\" stroke-width=\"3.4\"/>\n<rect x=\"29\" y=\"75\" width=\"42\" height=\"12\" rx=\"3\" fill=\"#BAD1E7\"/>\n<path d=\"m50 25 3.3 6.8 7.7 1.1-5.5 5.4 1.3 7.5-6.8-3.6-6.8 3.6 1.3-7.5-5.5-5.4 7.7-1.1Z\" stroke=\"#A1342C\" fill=\"#A1342C\" stroke-width=\"2.8\"/>\n</g>\n", "talk": "\n<g stroke=\"#234A73\" stroke-width=\"3.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\">\n<rect x=\"28\" y=\"12\" width=\"60\" height=\"45\" rx=\"3\" fill=\"#EAF4FD\"/>\n<path d=\"M24 12h67M52 46l11-10 8 3 9-11m-9 0h9v9\" stroke=\"#32699B\"/>\n<circle cx=\"28\" cy=\"37\" r=\"10\" fill=\"#FFFFFF\"/>\n<path d=\"M12 72v-6q0-13 16-13 8 0 13 6l11-8q4-3 7 1 2 3-1 6L43 72Z\" fill=\"#BAD1E7\"/>\n<path d=\"m21 54 7 9 6-9\" fill=\"#FFFFFF\"/>\n<path d=\"M56 53 69 39\" stroke=\"#A1342C\"/>\n<path d=\"M15 73h45l-3 15H18Z\" fill=\"#EAF4FD\"/>\n<rect x=\"10\" y=\"68\" width=\"55\" height=\"7\" rx=\"2\" fill=\"#BAD1E7\"/>\n</g>\n", "decision": "\n<g stroke=\"#234A73\" stroke-width=\"3.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\">\n<path d=\"m50 10 21 16-21 16-21-16Z\" fill=\"#EAF4FD\"/>\n<path d=\"M29 26H19q-2 0-2 3v31m-6-7 6 7 6-7M71 26h10q2 0 2 3v31m-6-7 6 7 6-7\" stroke=\"#32699B\"/>\n<rect x=\"8\" y=\"66\" width=\"32\" height=\"22\" rx=\"5\" fill=\"#EAF4FD\"/>\n<rect x=\"60\" y=\"66\" width=\"32\" height=\"22\" rx=\"5\" fill=\"#BAD1E7\"/>\n<path d=\"m17 77 5 5 9-10\" stroke=\"#32699B\"/>\n<path d=\"m71 72 10 10m0-10L71 82\" stroke=\"#A1342C\"/>\n<circle cx=\"50\" cy=\"26\" r=\"4\" fill=\"#234A73\"/>\n</g>\n"};
const models=[
 ['研究流程','学术报告、技术路线、项目答辩','四步展示研究如何从问题走到结论。每个步骤只保留一项关键动作和一项检查。'],
 ['方案对照','管理决策、技术选型、合作讨论','把两种方案放在同样的维度下比较，最后指出选择条件。'],
 ['阶段计划','开题报告、年度计划、项目管理','沿时间线标出各阶段的任务和可验收成果。阶段名称可替换为具体日期。'],
 ['成果总结','年度述职、项目结题、团队介绍','左侧交代最重要的成果，右侧给出三种可复核的证据。'],
 ['教学拆解','专题授课、培训、科普','从一个具体问题出发，先讲判断依据，再让听众尝试独立判断。'],
 ['决策分支','工作规范、质量改进、方法选择','先说明判断条件，再分别给出满足和不满足条件时的行动。']
];
const B='#234A73',M='#32699B',R='#A1342C',L='#BAD1E7',F='#EAF4FD',K='#000000',P='#FFF3F0',W='#FFFFFF';
const xml=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'})[c]);
function baseArt(which,high,values=[]){
 const H=high?1400:1120, a=high?1:0, title=models[which][0], fields=[];
 const at=(short,tall)=>a?tall:short;
 const group=(key,s)=>'<g id="'+key+'">'+s+'</g>';
 const line=(x,y,x2,y2,c=L,sw=4)=>'<path d="M'+x+' '+y+'L'+x2+' '+y2+'" fill="none" stroke="'+c+'" stroke-width="'+sw+'"/>';
 const rect=(x,y,w,h,c=F,rx=18,edge='none',sw=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+rx+'" stroke="'+edge+'" stroke-width="'+sw+'"/>';
 const circle=(x,y,r,fill=F,edge='none',sw=4)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+edge+'" stroke-width="'+sw+'"/>';
 function arrow(x,y,to,c=M){return line(x,y,to-25,y,c,8)+'<path d="M'+to+' '+y+'l-33 -19v38Z" fill="'+c+'"/>'}
 const icon=(name,x,y,size)=>'<g transform="translate('+(x-size/2)+' '+(y-size/2)+') scale('+size/100+')">'+glyphs[name]+'</g>';
 function label(str,x,y,sz,w,col=B,strong=true,anc='middle',forceNum=false){
   const k=fields.length,t=String(values[k]??str);
   const cost=Array.from(t).reduce((s,c)=>s+(/[\x00-\x7F]/.test(c)?0.64:1),0);
   const fs=Math.min(sz,Math.floor(w/Math.max(1,cost*1.04)));
   fields.push({str,t,fs,w,sz,small:fs<Math.min(39,sz*0.73)});
   const font=forceNum?'Times New Roman':"Times New Roman, Microsoft YaHei, 微软雅黑";
   return '<text data-k="'+k+'" x="'+x+'" y="'+y+'" text-anchor="'+anc+'" fill="'+col+'" font-size="'+fs+'" font-weight="'+(strong?700:400)+'" font-family="'+font+'">'+xml(t)+'</text>';
 }
 function heading(x,w,str,warm=false){return label(str,x+w/2,at(86,100),at(67,74),w-22,warm?R:B)+line(x,at(126,152),x+w,at(126,152),warm?'#E9BDB6':L,5)}
 function foot(left,right){const w=at(504,532),y=H-at(172,196),ht=at(156,180),ty=y+ht/2+21;return group('takeaway',rect(18,y,3044,ht)+label(left,30+w/2,ty,at(54,61),w-75,R)+line(w+18,y+32,w+18,y+ht-32,'#A2C6E4',4)+label(right,w+83,ty,at(53,60),2912-w,B,true,'start'))}
 let out='';
 if(which===0){
  const stages=[['提出问题','target','确定研究对象','明确比较条件与主要结局','写出可检验的假设'],['准备数据','evidence','统一采集口径','记录来源、时间与单位','核对缺失与重复记录'],['分析验证','chart','检验核心假设','报告效应量与不确定性','检查结果是否稳健'],['解释发现','idea','回答研究问题','说明结果的适用范围','列出尚未解决的问题']];
  stages.forEach(([title,key,lead,l1,l2],i)=>{
    const x=i*770,mid=x+385,cy=at(341,426);
    let g=heading(x+20,730,title,i===3)+circle(mid,cy,at(154,191),i===3?P:F)+icon(key,mid,cy,at(223,281));
    if(i<3)g+=arrow(mid+at(202,240),cy,mid+770-at(202,240),i===2?R:M);
    g+=label(lead,mid,at(617,765),at(60,68),709,i===3?R:B);
    g+=label(l1,mid,at(734,902),at(49,55),703,K,false)+label(l2,mid,at(827,1021),at(49,55),703,K,false);
    out+=group('stage'+i,g);
  });
  out+=foot('汇报重点','把最有说服力的证据放在结论旁，便于听众判断。');
 }else if(which===1){
  const rows=[['适用对象','集中学习、有现场操作需求的团队','分布在不同地区、需要反复练习的成员'],['组织方式','现场示范，分组练习，集中答疑','短视频自学，提交任务，线上反馈'],['评价方法','观察能否独立完成关键操作','比较任务质量与延迟测验表现']];
  const t=at(111,137);
  out+=group('options',rect(15,16,520,t+49,F)+label('比较维度',275,t,at(60,66),470)+icon('talk',833,t-28,at(126,146))+label('现场工作坊',1251,t,at(66,72),762)+icon('process',2085,t-28,at(126,146))+label('线上自主学习',2531,t,at(66,72),827,R)+line(565,t+63,1782,t+63,L,5)+line(1826,t+63,3065,t+63,'#E9BDB6',5));
  rows.forEach(([head,v1,v2],i)=>{
   const y=at(290,357)+at(235,290)*i;
   out+=group('row'+i,rect(15,y-at(91,108),520,at(183,218),'#F1F7FB',12)+label(head,275,y+18,at(56,62),440)+label(v1,1170,y+18,at(51,57),1160,K,false)+label(v2,2440,y+18,at(51,57),1180,K,false)+line(1804,y-56,1804,y+56,L,4)+(i<2?line(567,y+at(117,145),3061,y+at(117,145)):''))}
  );
  out+=foot('选择依据','需要即时纠错时优先现场练习，时间分散时采用线上学习。');
 }else if(which===2){
  const phases=[['准备阶段','target','明确交付目标','约定范围和验收口径','任务清单'],['试行阶段','team','小范围试用','记录反馈并修订流程','试行报告'],['执行阶段','calendar','按计划实施','跟踪进度与关键风险','进度记录'],['验收阶段','result','核对交付结果','复核指标并完成交接','验收记录']];
  const top=at(173,211);
  out+=group('axis',arrow(84,top,3000));
  phases.forEach(([p,key,t,l,output],i)=>{
    const x=385+i*770,c=i===3?R:B;
    out+=group('phase'+i,label(p,x,at(87,108),at(63,70),724,c)+circle(x,top,28,W,c,7)+circle(x,top,12,c)+icon(key,x,at(350,430),at(201,266))+label(t,x,at(541,679),at(61,67),700,c)+label(l,x,at(665,824),at(50,56),701,K,false)+rect(x-289,at(737,919),578,at(119,141),i===3?P:F,16)+label(output,x,at(814,1012),at(49,55),534,c))
  });
  out+=foot('进度复核','每个节点都明确负责人、截止时间和可核验的交付物。');
 }else if(which===3){
  const hd=at(145,171),sep=1160;
  out+=group('highlight',heading(15,1105,'年度重点成果',true)+circle(570,at(459,563),at(252,307),F)+icon('result',570,at(459,563),at(370,450))+label('建立统一的项目资料库',570,at(854,1046),at(71,78),1070,R)+label('让协作者找到最新版本',570,at(984,1193),at(54,61),1054,K,false)+line(sep,hd+34,sep,H-68));
  out+=group('details',heading(1212,1848,'成果如何验证'));
  const rows=[['evidence','交付内容','目录、数据字典和更新记录均可追溯'],['team','实际使用','由首次接手的成员独立完成一次检索'],['chart','效果评价','比较整理前后的检索时间和版本误用次数']];
  rows.forEach(([ic,t,l],i)=>{
    const pitch=at(312,395),y=at(301,375)+i*pitch;
    out+=group('item'+i,circle(1375,y,at(112,134),F)+icon(ic,1375,y,at(160,198))+label(t,1570,y-20,at(60,67),1450,i===2?R:B,true,'start')+label(l,1570,y+at(74,89),at(50,56),1435,K,false,'start')+(i<2?line(1210,y+pitch/2,3059,y+pitch/2):''))
  });
 }else if(which===4){
  const cols=[['先看问题','compare','两组人数不同','能直接比较事件数吗？','先找出各组的总人数'],['再看方法','evidence','统一比较口径','用事件人数除以组内人数','确认观察时间是否一致'],['最后练习','talk','解释比较结果','先说明两组比例的差异','再找出结论的适用条件']];
  cols.forEach(([t,ic,lead,d1,d2],i)=>{
    const x=[516,1540,2564][i],y=at(351,421),c=i===2?R:B;
    out+=group('lesson'+i,heading(x-477,954,t,i===2)+circle(x,y,at(157,190),i===2?P:F)+icon(ic,x,y,at(229,284))+label(lead,x,at(629,769),at(66,75),919,c)+label(d1,x,at(742,906),at(53,60),932,K,false)+label(d2,x,at(831,1025),at(53,60),936,K,false)+(i<2?line(x+512,at(195,237),x+512,at(850,1048)):''))}
  );
  out+=foot('课堂提问','如果两组观察时间不同，还需要补充什么信息？');
 }else{
  const y=at(517,638),y1=at(326,390),y2=at(714,875);
  out+=group('labels',heading(18,969,'核查条件')+heading(1054,973,'分情形处理')+heading(2101,956,'交付结果',true));
  out+=group('question',icon('decision',451,y-at(134,165),at(288,349))+label('各组指标的定义',451,y+at(105,119),at(64,71),836)+label('是否一致？',451,y+at(204,243),at(64,71),836));
  out+=group('fork',line(821,y,978,y,M,8)+line(978,y1,978,y2,M,8)+circle(978,y,15,M));
  const rows=[['一致','按相同口径比较','检查单位和时间范围','chart','报告组间差异'],['不一致','先回查原始定义','能统一后再比较','evidence','无法统一时分别报告']];
  rows.forEach(([tag,t,l,key,result],i)=>{
    const cy=i?y2:y1,c=i?R:B;
    out+=group('branch'+i,arrow(978,cy,1111,c)+rect(1139,cy-68,231,136,i?P:F,15)+label(tag,1254,cy+18,at(50,56),211,c)+label(t,1719,cy-21,at(56,62),628,c)+label(l,1719,cy+73,at(45,51),633,K,false)+arrow(2054,cy,2241,c)+icon(key,2372,cy,at(166,194))+label(result,2763,cy+18,at(50,56),564,c));
  });
  out+=foot('核查要点','同时记录数据来源、分母和统计时间，保留可追溯的依据。');
 }
 return {svg:'<svg xmlns="http://www.w3.org/2000/svg" width="30.8cm" height="'+(H/100)+'cm" viewBox="0 0 3080 '+H+'" stroke-linejoin="round" stroke-linecap="round"><title>'+title+'</title>'+out+'</svg>',fields,H};
}


// 标题、图标主线、辅助图形、突出文字、细线、浅底、局部填充、对比底色、对比分隔线。
const palettes={
 A:['深蓝＋砖红','#234A73','#234A73','#32699B','#A1342C','#BAD1E7','#EAF4FD','#B4D7F4','#FFF3F0','#E9BDB6'],
 B:['北大红＋学术蓝','#8B0012','#234A73','#32699B','#8B0012','#BAD1E7','#EAF4FD','#B4D7F4','#FBEFF1','#E5B4BB'],
 C:['北大红＋高级灰','#8B0012','#414B57','#B58B50','#8B0012','#D6C6AE','#F8F3EC','#DDC5A1','#FBEFF1','#DFBABA'],
 D:['医学蓝＋青绿','#16466B','#16466B','#168581','#C46138','#A6D5D0','#E6F5F3','#9EDAD3','#FEF0E9','#E3BDAA'],
 E:['靛蓝＋科技蓝','#243B65','#243B65','#347CC1','#008F91','#BED1F1','#EBF2FD','#B5D6F7','#E1F5F5','#A5D9DA']
};
function resolveKey(v='A'){
 const k=String(v).toUpperCase();
 if(!Object.hasOwn(palettes,k)) throw Error('请选择 A、B、C、D 或 E');
 return k;
}
function tint(svg,key){
 const k=resolveKey(key),[,title,base,mid,accent,line,fill,detail,warm,wline]=palettes[k];
 const map={'#234A73':base,'#32699B':mid,'#A1342C':accent,'#BAD1E7':line,'#EAF4FD':fill,'#FFF3F0':warm,'#E9BDB6':wline,'#A2C6E4':line,'#F1F7FB':fill,
  '#0070C0':mid,'#365E84':base,'#253F61':base,'#1F4061':base,'#284D75':base,
  '#B4D7F4':detail,'#B8DCF8':detail,'#B4D8F4':detail,'#C5E3F8':detail,'#C9E6FC':fill,
  '#D8EAF9':fill,'#DDEFFD':fill,'#79B4E1':line,'#7DB7E6':line,'#95C8EF':line,
  '#9FD1F0':line,'#83AFD4':line,'#64AFDC':mid,'#CE5048':accent};
 // 只调整颜色属性，保留用户输入的十六进制数字、引号及其他文字。
 return svg.replace(/<(?:text|g|path|rect|circle|ellipse|polygon|line|polyline)\b[^>]*>/gi,tag=>
  tag.replace(/(fill|stroke)="(#[A-F0-9]{6})"/gi,(_,role,c)=>{
   const hex=c.toUpperCase(), isText=tag.startsWith('<text');
   const color=isText&&k==='C'&&hex==='#234A73'?'#000000':map[hex]||hex;
   return role+'="'+color+'"';
  }));
}
function artwork(which,high,values=[],key='A'){
 const base=baseArt(which,high,values);
 return {...base,svg:tint(base.svg,key)};
}
const fs=require('node:fs'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const [cmd,...args]=process.argv.slice(2);
function check(ok,reason){if(!ok) throw new Error(reason)}
function files(){
 const page=fs.readFileSync(path.join(__dirname,'..','assets','gallery.html'),'utf8');
 const start='<script type="application/json" id="arch-ppt-creator-icons">',i=page.indexOf(start),end=page.indexOf('</script>',i);
 check(i>=0&&end>i,'缺少 assets/gallery.html 的图标数据');
 const result=new Map(Object.entries(JSON.parse(page.slice(i+start.length,end))));
 check(result.size===32,'请检查配套通用图标库');
 return result;
}
function layout(name){
 const n=models.findIndex(m=>m[0]===name);
 check(n>=0,'版式可选 '+models.map(m=>m[0]).join('、'));return n;
}
function variant(name){
 if(['宽版','高版','宽','高','wide'].includes(name))return true;
 if(['窄版','矮版','窄','矮','short'].includes(name))return false;
 throw new Error('请选择宽版或窄版');
}
function output(filename,ext){
 check(filename&&filename.toLowerCase().endsWith(ext),'输出路径需以 '+ext+' 结尾');
 const dest=path.resolve(filename),root=path.resolve(__dirname,'..');
 check(!dest.startsWith(root+path.sep),'请将作品写入当前任务目录');
 fs.mkdirSync(path.dirname(dest),{recursive:true});return dest;
}
function run(){
 if(cmd==='list'){
  console.log('版式',models.map(m=>m[0]).join('、'));
  console.log('配色',Object.entries(palettes).map(([k,a])=>k+' '+a[0]).join('、'));
  for(const name of files().keys())console.log('图标  '+name);
 }else if(cmd==='extract'){
  const [key,out,tone]=args;const asset=files().get((key||'').replace(/\.svg$/i,''));
  check(asset,'请用 list 查看素材名称');
  fs.writeFileSync(output(out,'.svg'),tint(asset,tone));
 }else if(cmd==='fields'){
  const p=artwork(layout(args[0]),true);
  console.log(JSON.stringify(p.fields.map(f=>f.str),null,2));
 }else if(cmd==='make'){
  const [name,size,input,out,tone]=args;const i=layout(name),high=variant(size);
  const fields=artwork(i,high).fields;
  const texts=JSON.parse(fs.readFileSync(input,'utf8').replace(/^\uFEFF/,''));
  check(Array.isArray(texts)&&texts.length===fields.length,'需要按序提供 '+fields.length+' 个文本字段');
  check(texts.every(t=>typeof t==='string'&&!/[\x00-\x1f]/.test(t)),'字段应为单行文本');
  const art=artwork(i,high,texts,tone);
  const tooLong=art.fields.map((f,k)=>f.small?k+1:0).filter(Boolean);
  check(!tooLong.length,'精简这些字段或自定义布局 '+tooLong.join('、'));
  fs.writeFileSync(output(out,'.svg'),art.svg);
  console.log('SVG 30.8 × '+art.H/100+' cm');
 }else if(cmd==='png'){
  const [src,out]=args;
  const source=fs.readFileSync(src,'utf8');
  const head=source.match(/<svg\b[^>]*>/)?.[0]||'';
  function cm(axis){const v=Number(head.match(new RegExp('\\b'+axis+'=["\']([0-9.]+)cm["\']'))?.[1]);check(v>0,'请在根 SVG 写明宽、高及 cm 单位');return v}
  const width=Math.round(cm('width')*200),height=Math.round(cm('height')*200);
  const png=output(out,'.png');
  execFileSync('inkscape',[path.resolve(src),'--export-area-page','--export-dpi=508','--export-type=png','--export-filename='+png],{stdio:'inherit'});
  const buf=fs.readFileSync(png);
  check(buf.readUInt32BE(16)===width&&buf.readUInt32BE(20)===height,'PNG 尺寸与预期不一致，请检查源图');
  console.log('PNG '+width+' × '+height+' px');
 }else{
  throw new Error('list | fields 版式 | extract 名称 输出.svg [A-E] | make 版式 宽版或窄版 文案.json 输出.svg [A-E] | png 输入.svg 输出.png');
 }
}
try{run()}catch(e){console.error(e.message);process.exitCode=1}
