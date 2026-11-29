/* Adds a tracked Agoda hotel search link under each area on the hotel guides, after hydration (avoids hydration mismatch).
   Data mirrors agodaQuery in src/lib/hotel-guides.ts. The live karibucongo pages are not built from that source, so this script does the job there. */
(function(){
var AREAS={"/hotels/where-to-stay-in-kinshasa/": [["Gombe", "Gombe, Kinshasa"], ["La Cité (Downtown)", "Kinshasa, Democratic Republic of the Congo"]], "/hotels/where-to-stay-in-abu-dhabi/": [["Corniche & Downtown", "Corniche, Abu Dhabi"], ["Saadiyat Island", "Saadiyat Island, Abu Dhabi"], ["Yas Island", "Yas Island, Abu Dhabi"]], "/hotels/where-to-stay-in-singapore/": [["Marina Bay", "Marina Bay, Singapore"], ["Orchard Road", "Orchard Road, Singapore"], ["Chinatown & Tanjong Pagar", "Chinatown, Singapore"]], "/hotels/where-to-stay-in-kuala-lumpur/": [["KLCC (Petronas Towers Area)", "KLCC, Kuala Lumpur"], ["Bukit Bintang", "Bukit Bintang, Kuala Lumpur"], ["Chinatown (Petaling Street)", "Petaling Street, Kuala Lumpur"]], "/hotels/where-to-stay-in-seychelles/": [["Mahé", "Mahe Island, Seychelles"], ["Praslin", "Praslin, Seychelles"], ["La Digue", "La Digue, Seychelles"]], "/hotels/where-to-stay-in-mauritius/": [["Grand Baie & the North Coast", "Grand Baie, Mauritius"], ["Flic en Flac & the West Coast", "Flic en Flac, Mauritius"], ["Le Morne & the South Coast", "Le Morne, Mauritius"]], "/hotels/where-to-stay-in-paris/": [["Le Marais (3rd/4th)", "Le Marais, Paris"], ["Saint-Germain-des-Prés (6th)", "Saint-Germain-des-Pres, Paris"], ["Montmartre (18th)", "Montmartre, Paris"]], "/hotels/where-to-stay-in-new-york/": [["Midtown Manhattan", "Midtown Manhattan, New York"], ["Lower Manhattan / Financial District", "Financial District, New York"], ["Brooklyn (Williamsburg/DUMBO)", "Williamsburg, Brooklyn, New York"]]};
var AGODA='https://www.anrdoezrs.net/click-101874517-13989171?sid=hotel-area-karibucongo-';
function url(key,q){return AGODA+key+'&url='+encodeURIComponent('https://www.agoda.com/en-gb/search?textToSearch='+encodeURIComponent(q));}
function go(){
  var p=location.pathname; if(p.charAt(p.length-1)!=='/')p+='/';
  var list=AREAS[p]; if(!list||document.querySelector('[data-kc-area-agoda]'))return;
  var key=p.replace('/hotels/where-to-stay-in-','').replace(/\/$/,'');
  var h2s=document.querySelectorAll('article h2'), added=0, quick=null;
  for(var i=0;i<h2s.length;i++){
    var h=h2s[i], name=h.textContent.trim().split(' \u2014 ')[0];
    if(name==='Quick Comparison')quick=h;
    for(var j=0;j<list.length;j++){
      if(list[j][0]!==name)continue;
      var n=h.nextElementSibling; while(n&&n.tagName!=='HR'&&n.tagName!=='H2')n=n.nextElementSibling;
      if(!n)continue;
      var para=document.createElement('p'); para.setAttribute('data-kc-area-agoda','1');
      para.className='mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400';
      para.appendChild(document.createTextNode('\uD83C\uDFE8 '));
      var a=document.createElement('a'); a.href=url(key,list[j][1]); a.target='_blank'; a.rel='sponsored nofollow noopener';
      a.className='mt-2 inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-teal-700 transition-colors hover:border-teal-600 hover:bg-teal-50 dark:border-white/15 dark:text-teal-400 dark:hover:bg-teal-950/30';
      a.textContent='Search '+list[j][1].split(',')[0]+' hotels on Agoda';
      para.appendChild(a); n.parentNode.insertBefore(para,n); added++;
    }
  }
  if(added&&quick){
    var d=document.createElement('p'); d.setAttribute('data-kc-area-agoda','1');
    d.style.cssText='margin-top:32px;font-size:12px;line-height:1.6;color:#71717a';
    d.textContent='Agoda links are affiliate links: we may earn a commission if you book, at no extra cost to you.';
    quick.parentNode.insertBefore(d,quick);
  }
}
function start(){setTimeout(go,1500);}
if(document.readyState==='complete')start();else window.addEventListener('load',start);
})();
