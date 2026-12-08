// FRUVELLA TASTE QUIZ - THREE FLAVOURS ONLY
(() => {
 const quiz=document.getElementById('taste-quiz'); if(!quiz)return;
 const products={
  avocado:{name:'Avocado Smoothies',icon:'🥑',description:'Smoothies alpukat dengan tekstur lembut dan creamy.',taste:'Rasanya cenderung lembut, creamy, dan memiliki sentuhan gurih-manis. Cocok untuk kamu yang menyukai tekstur halus dan rasa yang terasa rich.',scores:{sweet:1,fresh:0,creamy:5,fruity:0,tropical:0,refreshing:0}},
  mango:{name:'Mango Smoothies',icon:'🥭',description:'Smoothies mangga dengan rasa manis khas buah tropis.',taste:'Memiliki rasa manis khas mangga dengan kesan tropis. Cocok untuk kamu yang menyukai rasa buah yang manis dan menyenangkan.',scores:{sweet:5,fresh:2,creamy:0,fruity:3,tropical:5,refreshing:0}},
  dragon:{name:'Dragon Fruit Smoothies',icon:'🐉',description:'Smoothies buah naga dengan karakter manis dan segar.',taste:'Buah naga Fruvella cenderung memiliki rasa manis dan segar, bukan asam. Cocok untuk kamu yang menyukai minuman buah dengan sensasi ringan dan menyegarkan.',scores:{sweet:2,fresh:5,creamy:0,fruity:4,tropical:0,refreshing:5}}
 };
 const names=['taste','texture','mood']; let recommended=null;
 const answers=()=>names.map(n=>quiz.querySelector(`input[name="${n}"]:checked`)?.value);
 const progress=()=>{const a=answers();quiz.querySelectorAll('.taste-progress-step').forEach((el,i)=>{el.classList.toggle('completed',!!a[i]);el.classList.toggle('active',!a[i]&&a.slice(0,i).every(Boolean));});};
 quiz.querySelectorAll('input[type="radio"]').forEach(el=>el.addEventListener('change',progress));
 const result=document.getElementById('tasteQuizResult'),error=document.getElementById('tasteQuizError');
 document.getElementById('getTasteRecommendation').addEventListener('click',()=>{
  const a=answers();
  if(a.some(v=>!v)){error.hidden=false;const missing=names.find(n=>!quiz.querySelector(`input[name="${n}"]:checked`));quiz.querySelector(`input[name="${missing}"]`)?.focus();return;}
  error.hidden=true;
  const ranked=Object.entries(products).map(([key,p])=>({key,...p,score:a.reduce((sum,v)=>sum+p.scores[v],0)})).sort((x,y)=>y.score-x.score);
  recommended=ranked[0];
  document.getElementById('tasteResultIcon').textContent=recommended.icon;
  document.getElementById('tasteResultName').textContent=recommended.name;
  document.getElementById('tasteResultDescription').textContent=recommended.description;
  document.getElementById('tasteResultTaste').textContent=recommended.taste;
  document.getElementById('tasteAlternative').textContent='Alternatif yang juga bisa kamu coba: '+ranked[1].name+'.';
  result.hidden=false;result.scrollIntoView({behavior:'smooth',block:'nearest'});
 });
 document.getElementById('addRecommendedTaste').addEventListener('click',()=>{
  if(!recommended)return;
  const button=[...document.querySelectorAll('.add-to-order')].find(b=>b.dataset.product===recommended.name);
  if(button)button.click();
 });
 document.getElementById('resetTasteQuiz').addEventListener('click',()=>{
  quiz.querySelectorAll('input[type="radio"]').forEach(i=>i.checked=false);recommended=null;result.hidden=true;error.hidden=true;progress();
  quiz.querySelector('.taste-question')?.scrollIntoView({behavior:'smooth',block:'center'});
 });
 progress();
})();
