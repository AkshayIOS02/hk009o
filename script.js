(function(){
var PHONE='919009675900';
var S=[
{id:'acne',g:'skin',n:'Acne & Pimple Treatment',s:'Breakouts, oily skin and recurring pimples.',signs:['Whiteheads, blackheads or painful pimples','Oily skin and clogged pores','Breakouts linked to periods, stress or diet']},
{id:'acne-scar',g:'skin',n:'Acne Scar Treatment',s:'Marks and pits left behind after acne.',signs:['Dark or red marks after pimples','Shallow pits or uneven texture','Scars that make skin look patchy']},
{id:'pigmentation',g:'skin',n:'Pigmentation Treatment',s:'Dark spots and uneven skin tone.',signs:['Dark patches on face, neck or body','Tanning that does not fade','Uneven or dull skin tone']},
{id:'melasma',g:'skin',n:'Melasma Treatment',s:'Brown patches on cheeks, forehead and lip.',signs:['Symmetrical brown or grey patches on the face','Patches that darken in the sun','Changes linked to hormones or pregnancy']},
{id:'allergy',g:'skin',n:'Skin Allergy Treatment',s:'Itching, rashes, hives and sensitive skin.',signs:['Itchy red rashes or hives','Reactions to cosmetics, food or weather','Swelling, burning or dry irritated skin']},
{id:'eczema',g:'skin',n:'Eczema & Psoriasis Care',s:'Long-term itchy, dry or scaly skin conditions.',signs:['Dry, itchy, cracked patches','Thick silvery scales or red plaques','Flare-ups triggered by stress or seasons']},
{id:'anti-aging',g:'skin',n:'Anti-Aging Treatment',s:'Fine lines, dullness and loss of glow.',signs:['Fine lines and early wrinkles','Dull, tired-looking skin','Loss of firmness and moisture']},
{id:'mole-wart',g:'skin',n:'Mole & Wart Treatment',s:'Assessment and care for moles, warts and skin growths.',signs:['Rough raised warts on hands or feet','Skin tags and small growths','Moles you want examined']},
{id:'hair-fall',g:'hair',n:'Hair Fall Treatment',s:'Excess shedding while brushing or washing.',signs:['More hair on pillow, comb or drain','Sudden shedding after illness or stress','Hair fall with weakness or poor diet']},
{id:'thinning',g:'hair',n:'Hair Thinning Treatment',s:'Reduced volume, widening parting, receding lines.',signs:['Widening parting or thinner ponytail','Receding hairline or crown thinning','Hair that feels finer than before']},
{id:'dandruff',g:'hair',n:'Dandruff Treatment',s:'Flakes, itching and an irritated scalp.',signs:['White or yellow flakes on shoulders','Itchy, oily or dry scalp','Flaking that keeps returning']},
{id:'scalp',g:'hair',n:'Hair & Scalp Care',s:'Overall scalp health and hair quality support.',signs:['Scalp itching, boils or tenderness','Dry, brittle or lifeless hair','Hair concerns without a clear cause']}];
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var ico={skin:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 3c3.5 4.2 6 7 6 10a6 6 0 0 1-12 0c0-3 2.5-5.800 6-10z"/></svg>',
hair:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 3c0 6 4 6 4 12s-3 6-3 6M12 3c0 6 4 6 4 12s-3 6-3 6M18 5c0 5 2 6 2 10"/></svg>'};
var tab='skin',cards=$('#cards');
function renderCards(){cards.innerHTML=S.filter(function(x){return x.g===tab}).map(function(x){return '<a class="card" href="#service-'+x.id+'"><div class="ic">'+ico[x.g]+'</div><h3>'+x.n.replace(/&/g,'&amp;')+'</h3><p>'+x.s+'</p><span class="go">Learn more →</span></a>'}).join('')}
$$('.tabs button').forEach(function(b){b.onclick=function(){tab=b.dataset.g;$$('.tabs button').forEach(function(o){o.setAttribute('aria-selected',o===b)});renderCards()}});
renderCards();
$('#concern').innerHTML='<option>General skin or hair consultation</option>'+S.map(function(x){return '<option value="'+x.id+'">'+x.n.replace(/&/g,'&amp;')+'</option>'}).join('');

var home=$('#home-view'),sv=$('#service-view');
function showService(x){
 var rel=S.filter(function(o){return o.g===x.g&&o.id!==x.id}).slice(0,3);
 sv.innerHTML='<section class="dhead"><div class="wrap"><a class="crumb" href="#services">← All treatments</a><span class="pill">'+(x.g==='skin'?'Dermatology':'Hair Care')+'</span><h1 style="font-size:clamp(2rem,4.5vw,3.3rem)">'+x.n.replace(/&/g,'&amp;')+'</h1><p class="lead" style="margin-top:1rem">'+x.s+' Get a careful assessment and a personalised homeopathic plan from Dr. Nilesh Ramiya.</p></div></section>'+
 '<section class="sec"><div class="wrap dgrid"><div>'+
 '<h2 style="font-size:1.7rem;margin-bottom:1rem">Common signs</h2><ul class="ticks">'+x.signs.map(function(t){return '<li>'+t+'</li>'}).join('')+'</ul>'+
 '<h2 style="font-size:1.7rem;margin:2rem 0 1rem">How we approach it</h2><div class="steps" style="grid-template-columns:1fr;margin:0">'+
 '<div class="step"><i>1</i><h3>Detailed case history</h3><p>We note when it began, what makes it better or worse, and your diet, sleep, stress and medical background.</p></div>'+
 '<div class="step"><i>2</i><h3>Personalised treatment</h3><p>Homeopathic medicines are selected for you as an individual, alongside simple skin, hair and lifestyle guidance.</p></div>'+
 '<div class="step"><i>3</i><h3>Regular follow-up</h3><p>We review progress at follow-up visits and adjust the plan. Timelines vary from person to person.</p></div></div>'+
 '<p class="note" style="margin-top:1.5rem">Results differ between individuals and no outcome can be guaranteed. This page is for general information and is not a diagnosis.</p></div>'+
 '<aside class="side"><div class="panel"><h3>Book a consultation</h3><p>Discuss your concern with Dr. Nilesh Ramiya at MAA Homeopathy, Durga Nagar, Vidisha.</p><a class="btn btn-p" style="width:100%" href="#book" data-pick="'+x.id+'">Book Appointment</a><p style="margin:1rem 0 0" class="note">Call <a href="tel:+919009675900">+91 9009675900</a></p></div>'+
 '<div class="panel" style="margin-top:1rem"><h3 style="font-size:1.1rem;margin-bottom:.6rem">Related treatments</h3>'+rel.map(function(o){return '<a style="display:block;padding:.3rem 0;color:var(--teal);font-weight:600;text-decoration:none" href="#service-'+o.id+'">'+o.n.replace(/&/g,'&amp;')+'</a>'}).join('')+'</div></aside></div></section>';
 document.title=x.n+' | MAA Homeopathy';
}
function route(){
 var h=location.hash.slice(1),m=/^service-(.+)$/.exec(h),x=m&&S.filter(function(o){return o.id===m[1]})[0];
 if(x){home.classList.add('hide');sv.classList.remove('hide');showService(x);window.scrollTo(0,0);$$('[data-pick]').forEach(function(a){a.onclick=function(){setTimeout(function(){$('#concern').value=a.dataset.pick},50)}});return}
 document.title='MAA Homeopathy | Healthy Skin, Confident You';
 sv.classList.add('hide');home.classList.remove('hide');
 if(h)setTimeout(function(){var e=document.getElementById(h);if(e)e.scrollIntoView()},0);
}
window.addEventListener('hashchange',function(){route();$('#links').classList.remove('open');$('#burger').setAttribute('aria-expanded','false')});
route();

var G=[['waiting','Reception and waiting area'],['consultation','Consultation room'],['treatment','Treatment room'],['therapy','Skin and hair therapy room']];
$('#gal').innerHTML=G.map(function(g){return '<button data-i="images/'+g[0]+'.jpg" aria-label="View '+g[1]+'"><img src="images/'+g[0]+'.jpg" alt="'+g[1]+'" loading="lazy"><span>'+g[1]+'</span></button>'}).join('');
$$('#gal button').forEach(function(b){b.onclick=function(){var d=$('#lb');$('#lbi').src=b.dataset.i;if(d.showModal)d.showModal()}});
$('#burger').onclick=function(){var l=$('#links'),o=l.classList.toggle('open');this.setAttribute('aria-expanded',o)};
$('#yr').textContent=new Date().getFullYear();

$('#form').onsubmit=function(e){e.preventDefault();var f=e.target,sel=f.c.options[f.c.selectedIndex].text;
 var t='Hello MAA Homeopathy, I would like to book an appointment.\nName: '+f.n.value.trim()+'\nPhone: '+f.p.value.trim()+'\nConcern: '+sel+(f.d.value?'\nPreferred date: '+f.d.value:'')+(f.m.value.trim()?'\nMessage: '+f.m.value.trim():'');
 window.open('https://wa.me/'+PHONE+'?text='+encodeURIComponent(t),'_blank','noopener')};
})();
