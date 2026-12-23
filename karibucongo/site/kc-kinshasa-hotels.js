/* Adds the named-hotel list to the Kinshasa hotel guide, after hydration (avoids hydration mismatch).
   Hotels are the ones in the Karibu Congo video wrdUcxPV5fg. No prices or ratings. */
(function(){
var GROUPS=[
['In Gombe (la ville)',['Hilton Kinshasa','Pullman Kinshasa Grand Hotel','Fleuve Congo Hotel by Blazon','Kin Plaza Arjaan by Rotana','Four Points by Sheraton','Protea Hotel by Marriott','Hotel Memling','Kertel Suites','Beatrice Hotel','Ibis Styles Kinshasa','Novotel Kinshasa La Gombe','Sultani Hotel','Eden Hotel']],
['Outside Gombe',['Golden Tulip Kin Oasis (Avenue Kasa-Vubu)','Sultani River (Ngaliema)']]];
function el(tag,cls,text){var e=document.createElement(tag);e.className=cls;if(text)e.textContent=text;return e;}
function go(){
  if(document.querySelector('[data-kc-kinshasa-hotels]'))return;
  var h2s=document.querySelectorAll('article h2'),before=null;
  for(var i=0;i<h2s.length;i++){if(h2s[i].textContent.indexOf('Day Trips')===0){before=h2s[i];break;}}
  if(!before)return;
  var box=el('section','mb-10');box.setAttribute('data-kc-kinshasa-hotels','1');
  box.appendChild(el('h2','mt-12 text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50','Hotels in Kinshasa by Area'));
  var intro=el('p','mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400','These are the hotels from our video, ');
  var a=el('a','underline','Top 15 Most Luxurious Hotels in Kinshasa');a.href='https://www.youtube.com/watch?v=wrdUcxPV5fg';a.target='_blank';a.rel='noopener';
  intro.appendChild(a);intro.appendChild(document.createTextNode('.'));box.appendChild(intro);
  GROUPS.forEach(function(g){
    box.appendChild(el('h3','mt-6 text-lg font-semibold text-zinc-900 dark:text-zinc-50',g[0]));
    var ul=el('ul','mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400');ul.style.cssText='list-style:disc;padding-left:20px';
    g[1].forEach(function(n){ul.appendChild(el('li','',n));});box.appendChild(ul);
  });
  before.parentNode.insertBefore(box,before);
}
function start(){setTimeout(go,1500);}
if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();
