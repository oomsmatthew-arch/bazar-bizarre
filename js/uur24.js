/* Uur intypen, altijd in 24 uur.
   Een gewoon <input type="time"> volgt de taal van het toestel: op een tablet of laptop die
   op Engels (VS) staat, toont het "07:30 PM" met AM/PM, en dat is niet te veranderen vanuit
   de pagina. Daarom vervangen we elk tijdveld door een tekstveld dat zelf "uu:mm" maakt:
   je typt 1930 en er staat 19:30. De waarde blijft "uu:mm" (of leeg), precies wat de
   pagina's al verwachtten — aan de rest van de code verandert niets.

   Werkt vanzelf voor elk <input type="time"> op een pagina die dit bestand laadt. */
(function(){
'use strict';
// Cijfers → "uu:mm" terwijl je typt. "9" wordt "09" (er bestaat geen uur 90), "1930" wordt
// "19:30", en een minuut die met 6-9 begint krijgt een 0 ervoor ("197" → "19:07").
function vorm(tekst, wissen){
  let d=String(tekst||'').replace(/\D/g,'').slice(0,4);
  if(!d) return '';
  if(+d[0]>2) d=('0'+d).slice(0,4);                     // 9 → 09
  if(d.length>=2 && +d.slice(0,2)>23) d=('0'+d).slice(0,4); // 25 → 02:5
  if(d.length>2 && +d[2]>5) d=(d.slice(0,2)+'0'+d[2]).slice(0,4); // 19:7 → 19:07
  if(d.length<2) return d;
  if(d.length===2) return wissen ? d : d+':';
  return d.slice(0,2)+':'+d.slice(2);
}
// Bij het verlaten van het veld: aanvullen tot een volledig uur ("9" → "09:00", "19:3" →
// "19:30"). Wat geen uur kan zijn, wordt leeg.
function volledig(tekst){
  const d=String(tekst||'').replace(/\D/g,'').slice(0,4);
  if(!d) return '';
  let u, m;
  if(d.length<=2){ u=+d; m=0; }
  else { u=+d.slice(0,2); m=+(d.slice(2)+'0').slice(0,2); }
  if(u>23||m>59) return '';
  return String(u).padStart(2,'0')+':'+String(m).padStart(2,'0');
}
function maak24(inp){
  if(!inp || inp.dataset.uur24) return;
  inp.dataset.uur24='1';
  const waarde=inp.value;
  inp.type='text';
  inp.setAttribute('inputmode','numeric');       // cijferklavier op tablet en gsm
  inp.setAttribute('autocomplete','off');
  inp.setAttribute('maxlength','5');
  if(!inp.getAttribute('placeholder')) inp.setAttribute('placeholder','uu:mm');
  inp.value=volledig(waarde);
  // In de opvangfase, zodat de waarde al goed staat vóór de pagina zelf meeluistert.
  inp.addEventListener('input',e=>{
    const wissen=!!(e && e.inputType && e.inputType.indexOf('delete')===0);
    const nieuw=vorm(inp.value,wissen);
    if(nieuw!==inp.value) inp.value=nieuw;
  },true);
  // Tik je in een veld dat al ingevuld is, dan staat alles geselecteerd: gewoon het nieuwe
  // uur typen vervangt het oude.
  inp.addEventListener('focus',()=>{ setTimeout(()=>{ try{ if(document.activeElement===inp) inp.select(); }catch(e){} },0); });
  inp.addEventListener('blur',()=>{
    const nieuw=volledig(inp.value);
    if(nieuw!==inp.value){ inp.value=nieuw; inp.dispatchEvent(new Event('input',{bubbles:true})); }
  });
}
function alle(){ document.querySelectorAll('input[type="time"]').forEach(maak24); }
const API={vorm:vorm, volledig:volledig, maak24:maak24, alle:alle};
if(typeof window!=='undefined'){
  window.Uur24=API;
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',alle); else alle();
} else if(typeof globalThis!=='undefined') globalThis.Uur24=API;
})();
