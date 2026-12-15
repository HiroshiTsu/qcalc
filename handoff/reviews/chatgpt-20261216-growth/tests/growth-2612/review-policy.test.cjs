const test=require('node:test'), assert=require('node:assert/strict');
const {why,tryAsk,DAY}=require('../../handoff/growth-2612/review-policy.cjs');
const now=400*DAY, base=()=>({installed:now-3*DAY,activeDays:['1','2'],good:3,asked:[]});
const ui={play:true,foreground:true,busy:false,modal:false,successCurrent:true,errorCurrent:false};
for(const [name,patch,reason] of [['new user',{installed:now-DAY},'age'],['one day',{activeDays:['1','1']},'usage'],['few results',{good:2},'usage'],['29 days',{asked:[now-29*DAY]},'cooldown'],['future timestamp',{asked:[now+DAY]},'cooldown'],['annual limit',{asked:[now-40*DAY,now-90*DAY,now-150*DAY]},'year'],['30-day boundary',{asked:[now-30*DAY]},''],['expired annual attempts',{asked:[now-365*DAY,now-366*DAY,now-367*DAY]},'']])test(name,()=>assert.equal(why({...base(),...patch},now,ui),reason));
for(const [key,val] of [['play',false],['foreground',false],['busy',true],['modal',true],['successCurrent',false],['errorCurrent',true]])test(key,()=>assert.equal(why(base(),now,{...ui,[key]:val}),'context'));
test('no positive rating/pro purchase filter',()=>assert.equal(why({...base(),rated:now,report:now,pro:false},now,ui),''));
test('attempt once even if API throws',()=>{let s=base(),calls=0;assert.equal(tryAsk(s,now,ui,()=>true,()=>{calls++;throw Error()}),true);assert.equal(tryAsk(s,now,ui,()=>true,()=>calls++),false);assert.equal(calls,1)});
test('storage failure blocks prompt',()=>{let s=base();assert.equal(tryAsk(s,now,ui,()=>false,()=>assert.fail()),false);assert.equal(s.asked.length,0)});
