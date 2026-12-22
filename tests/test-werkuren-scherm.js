// Het SCHERM van Mijn werkuren: de kalender, de lijst en het invulvenster.
//
// tests/test-werkuren.js controleert de rekenregels en de opslag. Deze test kijkt naar
// wat je uiteindelijk ziet — want daar zit sinds de kalender ook echt rekenwerk in:
// waar een maand begint en eindigt, welke dagen van de buurmaand meekomen, en dat een
// weektotaal over de maandgrens heen blijft kloppen.
//
// Hoe: we knippen het paginascript uit paginas/werkuren.html en draaien het tegen een
// piepkleine nep-DOM. Die doet niets meer dan onthouden wat de pagina in elk vakje
// schrijft; we lezen die innerHTML daarna gewoon na. Geen browser nodig.
var store={};
globalThis.localStorage={getItem:function(k){return Object.prototype.hasOwnProperty.call(store,k)?store[k]:null;},setItem:function(k,v){store[k]=String(v);},removeItem:function(k){delete store[k];}};
globalThis.console={log:function(){},warn:function(){},error:function(){}};
globalThis.window=globalThis; globalThis.addEventListener=function(){};
globalThis.setTimeout=function(fn){return 0;}; globalThis.clearTimeout=function(){};
globalThis.setInterval=function(){return 0;}; globalThis.clearInterval=function(){};
globalThis.navigator={onLine:true};

var elementen={};
function nepEl(id){
  return {id:id,style:{},value:'',checked:false,textContent:'',innerHTML:'',className:'',onclick:null,
    classList:{add:function(){},remove:function(){},toggle:function(){}},
    addEventListener:function(){}, querySelectorAll:function(){return [];},
    getAttribute:function(){return null;},setAttribute:function(){},focus:function(){}};
}
function el(id){ return elementen[id]||(elementen[id]=nepEl(id)); }
globalThis.document={getElementById:el,querySelectorAll:function(){return [];},querySelector:function(){return null;},
  addEventListener:function(){},body:{getAttribute:function(){return null;},insertAdjacentHTML:function(){}}};
globalThis.esc=function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');};
globalThis.currentUser=function(){ return {id:'u1',naam:'Matthew'}; };
globalThis.eisToegang=function(){ return Promise.resolve(true); };
globalThis.bbToon=function(){}; globalThis.bbBevestig=function(){return Promise.resolve(true);};
globalThis.bbVraagTekst=function(){return Promise.resolve(null);};
globalThis.copyText=function(){}; globalThis.dl=function(){};
globalThis.rowsToTSV=function(r){return r.map(function(x){return x.join('\t');}).join('\n');};
globalThis.rowsToCSV=globalThis.rowsToTSV;

load('./js/inventaris.js');
BBInv.init();

var fouten=0;
function ok(v,wat){ if(!v){ fouten++; print('  ✗ '+wat); } else print('  ✓ '+wat); }

var html=readFile('./paginas/werkuren.html');
var script=html.slice(html.indexOf('// ---------------- MIJN WERKUREN ----------------'), html.lastIndexOf('</script>'));
eval(script+'\n'+
 'globalThis.renderAlles=renderAlles;globalThis.maandRijen=maandRijen;globalThis.openForm=openForm;'+
 'globalThis.zetSoort=zetSoort;globalThis.werkResultaatBij=werkResultaatBij;globalThis.vulStandaardDuur=vulStandaardDuur;globalThis.bewaarForm=bewaarForm;'+
 'globalThis.zetMaand=function(j,m){toonMaand=new Date(j,m,1);};'+
 'globalThis.zetWeergave=function(w){weergave=w;};');

print('— Een lege maand —');
zetMaand(2026,8); zetWeergave('lijst'); renderAlles();
ok(el('wuLijst').innerHTML.indexOf('Nog niets ingevuld')>=0,'de lijst nodigt uit om te beginnen');
ok(el('wuStats').innerHTML.indexOf('0u00')>=0,'de tegels staan op nul');
zetWeergave('kalender'); renderAlles();
ok(el('wuKalender').innerHTML.indexOf('kalgrid')>=0,'de kalender staat er ook als er niets ingevuld is');

print('\n— Vier dagen invullen —');
BBInv.addWerkuur({gebruiker:'u1',naam:'Matthew',datum:'2026-09-01',soort:'gewerkt',start:'09:00',einde:'17:30',pauze:true,minuten:480});
BBInv.addWerkuur({gebruiker:'u1',naam:'Matthew',datum:'2026-09-02',soort:'gewerkt',start:'17:00',einde:'01:00',pauze:true,minuten:450});
BBInv.addWerkuur({gebruiker:'u1',naam:'Matthew',datum:'2026-09-08',soort:'jv',minuten:480});
BBInv.addWerkuur({gebruiker:'u1',naam:'Matthew',datum:'2026-09-09',soort:'overuren',minuten:90,opmerking:'opbouw'});
BBInv.addWerkuur({gebruiker:'u2',naam:'Laura',datum:'2026-09-01',soort:'gewerkt',start:'10:00',einde:'18:00',pauze:true,minuten:450});
renderAlles();
var kal=el('wuKalender').innerHTML;
function tel(re){ return (kal.match(re)||[]).length; }
ok(tel(/class="kal-dag/g)===35,'vijf weken van zeven dagen: '+tel(/class="kal-dag/g)+' vakjes');
ok(tel(/class="kal-kop"/g)===8,'zeven dagkoppen plus de weekkolom');
ok(tel(/kal-dag buiten/g)===5,'35 vakjes − 30 septemberdagen = 5 gedimde dagen (31 aug + 1-4 okt)');
ok(kal.indexOf('data-nieuw="2026-09-15"')>=0,'elk vakje kan een nieuwe dag beginnen');
ok(tel(/class="kal-item/g)===4,'vier balkjes — die van Laura staat er niet bij');
ok(kal.indexOf('>JV 8u<')>=0,'een JV toont "JV 8u"');
ok(kal.indexOf('>+1u30<')>=0,'overuren tonen "+1u30"');
ok(kal.indexOf('>7u30<')>=0,'de avondshift (17:00-01:00) toont 7u30');
ok(tel(/class="kal-wk"/g)===5,'vijf weektotalen');
ok(kal.indexOf('<b>15u30</b>')>=0,'week 36 telt 8u00 + 7u30 = 15u30');
ok(kal.indexOf('<b>—</b>')>=0,'een lege week toont een streepje i.p.v. 0u00');
ok(el('wuLijst').style.display==='none','de lijst staat verborgen zolang de kalender aan is');
ok(el('wuStats').innerHTML.indexOf('25u00')>=0,'maandtotaal 25u00');

print('\n— Een week afvinken als nagekeken —');
ok(tel(/class="wu-ok open"/g)===5,'naast elk weektotaal staat een leeg vakje');
ok(kal.indexOf('data-controle="2026-08-31"')>=0,'het vakje hoort bij de maandag van die week');
BBInv.setControle('u1','2026-08-31',930);
renderAlles(); kal=el('wuKalender').innerHTML;
ok(kal.indexOf('class="kal-wk ok"')>=0 && tel(/class="wu-ok ok"/g)===1,'week 36 staat groen afgevinkt');
ok(tel(/class="wu-ok open"/g)===4,'de andere vier weken staan nog open');
BBInv.addWerkuur({gebruiker:'u1',naam:'Matthew',datum:'2026-09-03',soort:'gewerkt',start:'09:00',einde:'12:00',pauze:true,minuten:180});
renderAlles(); kal=el('wuKalender').innerHTML;
ok(kal.indexOf('class="kal-wk gewijzigd"')>=0 && kal.indexOf('toen 15u30, nu 18u30')>=0,'een dag erbij na het afvinken: het vinkje wordt oranje en zegt wat er veranderde');
BBInv.removeWerkuur(BBInv.getWerkuren('u1').find(function(w){return w.datum==='2026-09-03';}).id);
renderAlles(); kal=el('wuKalender').innerHTML;
ok(tel(/class="wu-ok ok"/g)===1,'weer terug op het afgevinkte totaal: weer groen');
zetWeergave('lijst'); renderAlles();
ok(el('wuLijst').innerHTML.indexOf('class="wu-ok ok"')>=0,'ook de lijst toont het vinkje');
BBInv.removeControle('u1','2026-08-31');
zetWeergave('kalender'); renderAlles(); kal=el('wuKalender').innerHTML;
ok(tel(/class="wu-ok open"/g)===5,'vinkje weggehaald: alle weken weer open');

print('\n— Terug naar de lijst —');
zetWeergave('lijst'); renderAlles();
ok(el('wuKalender').style.display==='none','de kalender verdwijnt');
ok(el('wuLijst').innerHTML.indexOf('Week 36')>=0 && el('wuLijst').innerHTML.indexOf('Week 37')>=0,'twee weekblokken');
ok((el('wuLijst').innerHTML.match(/class="wurij"/g)||[]).length===4,'vier dagen in de lijst');
ok(el('wuLijst').innerHTML.indexOf('opbouw')>=0,'de opmerking komt in beeld');

print('\n— Uitvoer voor je loonfiche —');
var rijen=maandRijen();
ok(rijen[0][7]==='Uren (decimaal)','er is een kolom in honderdsten');
ok(rijen[rijen.length-1][7]==='25,00','het maandtotaal is 25,00');

print('\n— Het formulier —');
// "Vandaag" is wat de klok zegt op de dag dat deze test draait — niet een vaste datum,
// anders valt de test om zodra het een dag later is. De getoonde maand moet dan wel de
// huidige zijn: bekijk je een andere maand, dan begint een nieuwe dag op de 1ste daarvan.
var nu=new Date(), vandaag=nu.getFullYear()+'-'+String(nu.getMonth()+1).padStart(2,'0')+'-'+String(nu.getDate()).padStart(2,'0');
zetMaand(nu.getFullYear(),nu.getMonth()); openForm(null);
ok(el('wuDatum').value===vandaag,'een nieuwe dag begint vandaag: '+el('wuDatum').value);
zetMaand(2026,8); openForm(null);
ok(el('wuDatum').value==='2026-09-01'||vandaag.slice(0,7)==='2026-09','bekijk je een andere maand, dan op de 1ste daarvan: '+el('wuDatum').value);
openForm(null,'2026-09-15');
ok(el('wuDatum').value==='2026-09-15','tik je in de kalender op 15 sep, dan staat die datum er meteen');
el('wuStart').value='09:00'; el('wuEinde').value='16:00'; el('wuGeenPauze').checked=false; werkResultaatBij();
ok(el('wuResultaat').innerHTML.indexOf('6u30')>=0,'7u aanwezig → de pauze gaat eraf, 6u30');
el('wuGeenPauze').checked=true; werkResultaatBij();
ok(el('wuResultaat').innerHTML.indexOf('7u00')>=0,'geen pauze genomen → 7u00');
var eersteId=(kal.match(/data-id="([^"]+)"/)||[])[1];
openForm(eersteId);
ok(el('wuVerwijder').style.display==='','de verwijderknop verschijnt bij het aanpassen');

print('\n— Ziekte —');
// Een ziektedag telt altijd 8 uur: geen urenvakjes, niets aan te passen. Apart in oktober,
// zodat de tellingen van september hierboven niet veranderen.
openForm(null,'2026-10-05'); vulStandaardDuur('ziekte'); zetSoort('ziekte');
ok(el('wuDuurvak').style.display==='none' && el('wuTijdvak').style.display==='none','kies je Ziekte, dan valt er niets in te vullen');
ok(el('wuResultaat').innerHTML.indexOf('<b>8u00</b> telt mee als Ziekte')>=0 && el('wuResultaat').innerHTML.indexOf('altijd 8 uur')>=0,'het venster zegt dat een ziektedag altijd 8u00 telt');
zetSoort('jv');
ok(el('wuDuurvak').style.display==='','terug naar JV: de urenvakjes zijn er weer');

// Ziektedagen uit v9.53 stonden op contracturen ÷ 5 (7u30), of op een zelf aangepast
// aantal. Die moeten allemaal op 8u00 komen zodra je Mijn werkuren opent — maar enkel de
// jouwe: die van een collega laat dit toestel met rust.
var getoast=[]; var oudToon=bbToon; bbToon=function(t){ getoast.push(t); };
BBInv.addWerkuur({gebruiker:'u1',naam:'Matthew',datum:'2026-10-05',soort:'ziekte',minuten:450});
BBInv.addWerkuur({gebruiker:'u1',naam:'Matthew',datum:'2026-10-06',soort:'ziekte',minuten:210,opmerking:'ziek naar huis'});
BBInv.addWerkuur({gebruiker:'u1',naam:'Matthew',datum:'2026-10-07',soort:'ziekte',minuten:480});
BBInv.addWerkuur({gebruiker:'u1',naam:'Matthew',datum:'2026-10-08',soort:'bf',minuten:450});
BBInv.addWerkuur({gebruiker:'u2',naam:'Laura',datum:'2026-10-05',soort:'ziekte',minuten:450});
zetMaand(2026,9); zetWeergave('kalender'); renderAlles(); kal=el('wuKalender').innerHTML;
var ziek=BBInv.getWerkuren('u1').filter(function(w){return w.soort==='ziekte';});
ok(ziek.length===3 && ziek.every(function(w){return w.minuten===480;}),'alle drie de ziektedagen staan nu op 8u00 (ook die van 3u30)');
ok(getoast.indexOf('2 ziektedagen op 8u00 gezet.')>=0,'en de app meldt dat er twee rechtgezet zijn');
ok(BBInv.getWerkuren('u2')[0].minuten===450,'de ziektedag van Laura blijft onaangeroerd');
ok(BBInv.getWerkuren('u1').find(function(w){return w.soort==='bf';}).minuten===450,'een BF blijft gewoon 7u30');
getoast=[]; renderAlles();
ok(getoast.length===0,'een tweede keer openen meldt niets meer: alles staat al goed');
bbToon=oudToon;
ok(kal.indexOf('class="kal-item ziekte"')>=0 && kal.indexOf('>Ziek 8u<')>=0,'in de kalender: een eigen kleur en "Ziek 8u"');
ok(el('wuStats').innerHTML.indexOf('24u00</div><div class="l">Ziekte')>=0,'een eigen tegel: 3 × 8u = 24u00 ziekte deze maand');
ok(el('wuStats').innerHTML.indexOf('31u30</div><div class="l">Totaal deze maand')>=0,'ziekte telt mee in het maandtotaal (24u00 + BF 7u30 = 31u30)');
zetWeergave('lijst'); renderAlles();
ok(el('wuLijst').innerHTML.indexOf('class="wu-tag ziekte">Ziekte<')>=0,'in de lijst staat het etiket Ziekte');
rijen=maandRijen();
ok(rijen.some(function(r){return r[0]==='Totaal Ziekte'&&r[6]==='24u00'&&r[7]==='24,00';}),'het overzicht voor je loonfiche heeft een regel Totaal Ziekte: 24u00 / 24,00');

// Een nieuwe ziektedag bewaren: altijd 8u, ook als er in de (verborgen) urenvakjes nog
// iets anders staat van een vorige keuze.
openForm(null,'2026-10-12'); zetSoort('ziekte'); el('wuUren').value=3; el('wuMin').value=0;
bewaarForm().then(function(){
  var nieuw=BBInv.getWerkuren('u1').find(function(w){return w.datum==='2026-10-12';});
  ok(nieuw && nieuw.soort==='ziekte' && nieuw.minuten===480,'een nieuwe ziektedag wordt bewaard als 8u00');
  print('\nRESULTAAT: '+(fouten?fouten+' fout(en)':'alles in orde'));
});
