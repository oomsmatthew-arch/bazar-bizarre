// Test: het uurveld is altijd 24 uur (js/uur24.js). Een gewoon tijdveld volgt de taal van
// het toestel en toont dan AM/PM; dit veld maakt zelf "uu:mm" van wat je typt.
//
// Draaien:  jsc tests/test-uur24.js
let fouten=0;
function ok(c,m){ if(c) print('  ok  '+m); else { fouten++; print('  FOUT '+m); } }
load('./js/uur24.js');
const U=globalThis.Uur24;
// Typ een reeks toetsen na elkaar, zoals in het veld.
function typ(toetsen){ let v=''; toetsen.split('').forEach(t=>{ v=U.vorm(v+t,false); }); return v; }

print('— Terwijl je typt');
ok(typ('1930')==='19:30','1930 wordt 19:30');
ok(typ('0730')==='07:30','0730 wordt 07:30');
ok(typ('730')==='07:30','730 wordt 07:30 (geen uur 73)');
ok(typ('9')==='09:','9 wordt meteen 09:');
ok(typ('2359')==='23:59','23:59 kan');
ok(typ('0000')==='00:00','00:00 kan (middernacht)');
ok(typ('25')==='02:5','25 is geen uur: het wordt 02:5…');
ok(typ('197')==='19:07','een minuut die met 7 begint wordt 07');
ok(typ('19:30')==='19:30','de dubbele punt zelf typen mag ook');
ok(typ('7pm')==='07:','letters (am/pm) worden genegeerd');
ok(typ('19305')==='19:30','meer dan vier cijfers gaat niet');
ok(U.vorm('19',true)==='19','bij wissen komt de dubbele punt niet meteen terug');

print('— Bij het verlaten van het veld');
ok(U.volledig('9')==='09:00','9 wordt 09:00');
ok(U.volledig('19')==='19:00','19 wordt 19:00');
ok(U.volledig('19:3')==='19:30','19:3 wordt 19:30');
ok(U.volledig('07:30')==='07:30','een volledig uur blijft staan');
ok(U.volledig('')==='','leeg blijft leeg');
ok(U.volledig('24:00')==='' && U.volledig('12:75')==='','wat geen uur is, wordt leeg');
ok(/^\d\d:\d\d$/.test(U.volledig(typ('1345'))),'het resultaat is altijd uu:mm, wat de pagina verwacht');

print('— De pagina\'s laden het');
['./paginas/werkuren.html','./paginas/projecten.html'].forEach(p=>{
  const h=readFile(p);
  ok(/js\/uur24\.js/.test(h),p+' laadt js/uur24.js');
});
ok(/'\.\/js\/uur24\.js'/.test(readFile('./sw.js')),'en het staat in de offline-lijst van sw.js');

print(fouten?('RESULTAAT: '+fouten+' fout(en)'):'RESULTAAT: alles in orde');
