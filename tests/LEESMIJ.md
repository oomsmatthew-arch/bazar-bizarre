# Tests

Kleine controles die de **gegevenslaag** (`js/inventaris.js`) echt uitvoeren, zonder browser.
Handig om na een wijziging te controleren dat er niets stuk ging — zeker bij alles wat met
opslag en synchronisatie te maken heeft, want dáár kost een fout je gegevens.

## Draaien

Vanuit de hoofdmap van het project, op een Mac:

```
JSC=/System/Library/Frameworks/JavaScriptCore.framework/Versions/A/Helpers/jsc
$JSC tests/test-datalaag.js
$JSC tests/test-fase2.js
$JSC tests/test-soorten.js
$JSC tests/test-sync.js
$JSC tests/test-opslag.js
$JSC tests/test-bestellingen.js
$JSC tests/test-finalevraag.js
$JSC tests/test-vragenbank.js
$JSC tests/test-toegangen.js
$JSC tests/test-formulier-aanpassen.js
$JSC tests/test-zaaien.js
$JSC tests/test-wachtrij.js
$JSC tests/test-verwijderen.js
$JSC tests/test-uitteller.js
$JSC tests/test-werkuren.js
$JSC tests/test-werkuren-scherm.js
$JSC tests/test-ververs.js
$JSC tests/test-wachtrij-zichtbaar.js
$JSC tests/test-producten-foto.js
$JSC tests/test-vast-verbruik.js
$JSC tests/test-stockminimum.js
$JSC tests/test-techniek.js
$JSC tests/test-boekjes-telling.js
$JSC tests/test-toegangscode.js
$JSC tests/test-doorgestuurd.js
$JSC tests/test-rooster.js
$JSC tests/test-serviceworker.js
$JSC tests/test-uur24.js
```

Elke test eindigt met `RESULTAAT: alles in orde` of een aantal fouten.

Op Windows (geen `jsc` beschikbaar) kan je ze ook met `node` draaien, zonder de tests
zelf aan te passen, via het meegeleverde schijfje:

```
node tests/_node-runner.js tests/test-datalaag.js
```

(dat vervangt `load()`/`readFile()`/`print()` — de JSC-eigen functies die de tests
gebruiken — stilletjes door hun Node-tegenhangers.)

## Wat ze controleren

| Bestand | Onderwerp |
|---|---|
| `test-datalaag.js` | Projecten en taken: aanmaken, verslepen, afvinken, subtaken, kolom hernoemen, verwijderen, activiteitenlog |
| `test-fase2.js` | Agenda, documenten en verslagen, en het omzetten van een actiepunt naar een taak |
| `test-soorten.js` | Ideeën, materiaal, draaiboek, verslag en evaluatie delen één tabel — deze test bewaakt dat ze elkaar niet in de weg zitten |
| `test-sync.js` | Het lastigste stuk: wat gebeurt er als je offline werkt, als de tabellen nog niet bestaan, of als een collega ondertussen iets aanmaakt of verwijdert |
| `test-bestellingen.js` | De startlijst uit het Excel-overzicht: de bedragen per kwartaal kloppen met het tabblad Financieel, en bij een bijgewerkt Excel worden de oude rijen vervángen zonder dat eigen bestellingen of andere toestellen dubbels krijgen |
| `test-toegangen.js` | Wie mag wat, per onderdeel: dat de standaardwaarden de app precies laten zoals ze was, dat een eigen instelling voorrang krijgt, en dat de oude projectrechten mee overgenomen worden |
| `test-halloween.js` | De Halloween-inhoud klopt met zichzelf: elke rol hoort bij een zone, elk script bestaat, elke fotolink wijst naar een bestand, en er staan geen wachtwoorden of telefoonnummers in de openbare pagina |
| `test-vragenbank.js` | De gedeelde vragenlijst voor het finalespel: de volgorde (minst gespeeld eerst, dan het langst geleden), toevoegen/aanpassen/verwijderen, en dat een ander scherm dat instellingen bewaart de vragen niet wegvaagt. Een nieuwe lijst (de echte van november 2026, uit js/inventaris-data.js) vervangt de oude één keer: 13 → 5 vragen, rommel weg, de tellingen blijven (drie ALDI-versies samen 10×, Spa 4×), ids en eigen vertalingen mee; een formulier met een oude tekst telt bij de nieuwe vraag en komt niet terug in de lijst |
| `test-finalevraag.js` | De finalevraag bij een ingezonden formulier — en vooral: dat een inzending óók aankomt zolang de kolom `finalevraag` nog niet in Supabase staat (een onbekende kolom laat anders het hele formulier mislukken) |
| `test-formulier-aanpassen.js` | Een ingezonden formulier achteraf bewerken: het formulier heeft de voorraad al afgeboekt, dus elke wijziging aan de prijzen of boekjes moet als verschil terug op de stock. Sluit af met de kroontest — aanpassen moet exact hetzelfde opleveren als meteen het juiste formulier insturen |
| `test-zaaien.js` | Het zaaien van een lege database: een pagina die de standaardlijst niet inlaadt mag de migratievlag niet zetten, want dan komt die lijst op dat toestel nooit meer aan |
| `test-wachtrij.js` | Het seintje over de wachtrij (`setOnWachtrij`), waar de ⏳-melding in de balk aan hangt: het getal moet elke verandering volgen, precies één keer per verandering, en op 0 komen zodra alles verstuurd is |
| `test-verwijderen.js` | Verwijderen dat écht doorgaat: een verwijdering die de database stil weigert (dat doet ze sinds de beveiliging: "gelukt, 0 rijen" zonder foutmelding) mag niet uit de wachtrij verdwijnen, en een toestel dat niet aangemeld is stuurt niets — het wacht. Anders is de prijs van je scherm maar staat ze nog in de database, en komt ze bij de volgende synchronisatie terug |
| `test-uitteller.js` | De uitteller van het finalespel: wie zit het dichtst bij. Vooral het lézen van de getallen — bij ons is "25.000" vijfentwintigduizend en "12,5" twaalf en een half, precies andersom dan JavaScript het leest. Eén verkeerd gelezen getal en de verkeerde ploeg wint |
| `test-werkuren.js` | Mijn werkuren: de pauzeregel (vanaf 6u30 gaat er een half uur af), een shift over middernacht, de BF-berekening en het intypen van contracturen — plus dat je enkel je eigen uren ziet en er niets over in het activiteitenlogboek belandt. De rekenregels worden rechtstreeks uit `paginas/werkuren.html` geknipt, dus de test kan niet uit de pas lopen met de app |
| `test-werkuren-scherm.js` | Het scherm van Mijn werkuren: de maandkalender (35 vakjes, de dagen van de buurmaand gedimd, weektotalen die over de maandgrens doortellen), de lijstweergave, het wisselen tussen beide, het invulvenster en de categorie Ziekte (altijd 8u00, oude ziektedagen worden rechtgezet maar enkel de jouwe, eigen tegel en regel in het overzicht). Draait het echte paginascript tegen een nep-DOM |
| `test-wachtrij-zichtbaar.js` | Wat nog verstuurd moet worden, moet ondertussen op je scherm blijven staan. Vul je iets in terwijl het versturen niet lukt en herstart de app (elke paginawissel doet dat), dan haalde het opstarten de lijst uit de database op en veegde die je eigen rij weg. Bij Mijn werkuren vielen je contracturen zo terug op 38u en rekende de app een verkeerde BF uit |
| `test-ververs.js` | Wat je op je ander toestel invulde, komt op dit scherm zonder herladen: `BBInv.ververs(tabel)` haalt een tabel opnieuw op zodra de pagina weer in beeld komt. Nieuwe rijen komen binnen, de pagina krijgt een seintje, je eigen nog-niet-verstuurde werk blijft staan, en het loopt niet vaker dan één keer per paar seconden |
| `test-opslag.js` | De opslag én het opstarten: één momentopname i.p.v. een kopie per tabel, de verhuizing naar IndexedDB (met een nagemaakte IndexedDB), het geval waarin de opslag al vol zit, "invullen en meteen wegklikken", dat je rol al bekend is vóór de database antwoordt, en dat het laden de offline kopie niet per tabel herschrijft |
| `test-producten-foto.js` | Foto bij een product (Quiz/O&F/Algemeen): zolang de kolom `foto` nog niet in Supabase bestaat blijft toevoegen gewoon werken (lokaal zichtbaar, niet meegestuurd — net als `finalevraag`), en een gewone voorraad-update (+/-) verstuurt de foto niet telkens opnieuw |
| `test-vast-verbruik.js` | Vast verbruik (automatische aftelling) bij Quiz/O&F/Algemeen: op de gekozen weekdagen gaat er vanzelf iets af. Twee tablets die tegelijk opstarten tellen samen maar één keer af (de dag wordt geclaimd met een vaste id); een regel telt pas vanaf morgen, nooit terug; gemiste dagen worden ingehaald; wat op 0 staat blijft op 0; zonder verbinding of zonder de tabel `productleveringen` gebeurt er niets |
| `test-stockminimum.js` | Minimum per product en stockcontrole (Quiz/O&F/Algemeen): de papieren stocklijst toevoegen overschrijft niets en voegt niets dubbel toe; rood onder het minimum, oranje erop, groen erboven; niet meer bijbestellen en zonnebrand buiten de zomer komen nooit op de bestellijst; de stockcontrole zet enkel de nagekeken aantallen in de gedeelde voorraad, met datum en wie, zichtbaar op een tweede toestel; een verwijderd product neemt zijn minimum mee; twee toestellen die de stocklijst tegelijk toevoegen maken geen dubbels (vaste id); dubbels van vroeger samenvoegen houdt de kopie met het minimum, met de getelde voorraad |
| `test-techniek.js` | Techniek: materiaal toevoegen (telbaar, of als reeks losse items); een melding zet het item op kapot en blijft open; naar herstel, terug, hersteld en afschrijven verschuiven de aantallen zonder ooit onder nul of boven het totaal te raken; de geschiedenis staat in de juiste volgorde; bestellen vanuit Techniek maakt een bestelling (categorie Techniek) en bij "In loods" komt het aantal er precies één keer bij, ook op een tweede toestel; een bestelling uit het Besteloverzicht koppelen; uitlenen (nooit meer dan bruikbaar, te laat, teruggebracht); zalen met hun materiaal en de opstartcheck in het logboek; een melding komt ook in het Logboek en wordt afgevinkt bij het afhandelen; verbruiksmateriaal als hoofdstuk Techniek |
| `test-boekjes-telling.js` | De boekjesvoorraad is geteld + geleverd − uitgedeeld, niet langer een losse teller. Toont eerst de oude fout (een speltablet zonder internet wist de afboeking van een andere tablet: de teller liep op) en dan dat het met een telling klopt; plus aanpassen, ongedaan maken, verwijderen vóór/na de telling, opnieuw tellen, en dat elk toestel hetzelfde uitrekent |
| `test-toegangscode.js` | Het toegangscode-scherm: op een wifi zonder internet (het TP-Link-netwerk aan de techniektafel) mag het nooit verschijnen, ook niet als de aanmelding van een uur verlopen is. De app werkt dan lokaal verder, meldt zich stil opnieuw aan zodra het internet terug is en stuurt dan de wachtrij door. Enkel een toestel dat nooit aangemeld was (of echt afgemeld werd) krijgt het scherm, en alleen als de code ook gecontroleerd kán worden. Zonder internet zegt het scherm "geen verbinding" in plaats van "klopt niet". De code wordt onthouden: valt de aanmelding weg (bv. na een update), dan meldt het toestel zich stil opnieuw aan — ook zonder internet geen scherm, en zodra het internet terug is vanzelf; werd de code in Supabase gewijzigd, dan wordt de oude vergeten en één keer de nieuwe gevraagd (nooit op de achtergrond) |
| `test-doorgestuurd.js` | Het "Doorgestuurd"-scherm van het spel: één kader dat rood (nog niet verstuurd), oranje (bezig) of groen (verstuurd) wordt. Op een wifi zonder internet en bij een foutmelding van de server moet het rood worden in plaats van eindeloos "bezig" te blijven, met een knop om meteen opnieuw te proberen; zonder internet of zonder aanmelding ook rood; groen enkel als de wachtrij echt leeg is |
| `test-rooster.js` | De persoonlijke ratings: een nagebouwde rooster-PDF (verzonnen namen) wordt gelezen — elke shift bij de juiste naam en dag, ook over twee pagina's met dezelfde dagen en aan het einde van de maand, zonder kop of voettekst als shift; verlof, restaurant en overleg worden niet bewaard. Daarna het koppelen: een show gaat naar Orry én de technieker, een taxirit tijdens een pool-shift naar het personage maar nooit naar de DJ, de pool party ook naar de DJ, Prize Night naar ENT 2, een rating buiten elke shift blijft niet gekoppeld; samenvoegen/weghalen van maanden; de Halloween Show enkel naar wie ze speelde (vaste bezetting); de namen van activiteiten (duur achteraan, Engelse/Franse gameshow, Halloween Show); en je eigen naam op de rooster terugvinden (andere volgorde, hoofdletters, zonder accent), maar nooit op enkel een voornaam; en een overgenomen shift: de rating verhuist naar wie de shift echt deed, de collega op dezelfde shift houdt ze, een nieuwe upload wist de ruil niet, en weghalen zet alles terug; "Dit was ik niet": een medewerker zet een eigen rating door, bij de collega staat wie dat deed, en die kan ze verder doorzetten; en de privacy: enkel een parkcoach ziet iedereen, de accounts in `EIGEN_INZAGE` enkel zichzelf, alle anderen (ook een admin) niets |
| `test-serviceworker.js` | De service worker (`sw.js`) geeft gegevens uit de database nooit uit zijn bewaarde kopie. Tot v9.47 deed hij dat wel: elke lijst kwam één keer te laat binnen, dus een wijziging van een ander toestel verscheen pas na herladen en iets wat je verwijderde kwam terug. Manuals en app-bestanden blijven wel bewaard (offline) |
| `test-uur24.js` | Het uurveld is altijd 24 uur (`js/uur24.js`): 1930 wordt 19:30, 9 wordt 09:00, am/pm en ongeldige uren worden geweigerd, het resultaat is altijd `uu:mm`; en Mijn werkuren en Projecten laden het |

`nep-supabase.js` is een nagemaakte database, zodat `test-sync.js` het echte online-gedrag
kan naspelen zonder internet.
