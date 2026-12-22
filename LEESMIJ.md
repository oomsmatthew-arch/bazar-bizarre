# Bazar Bizarre — Spelleider-app

Een tablet-tool voor de entertainer om tijdens het Bazar Bizarre prijzenspel bij te
houden wat al gespeeld/gekozen is. Vier rondes + finale, werkt offline, en is op de
tablet als app op het startscherm te zetten.

## Wat zit erin
- **Ronde 1 – Super Deals** (30 deals aanvinken)
- **Ronde 2 – Trolley Tunes** (40 nummers aanvinken)
- **Ronde 3 – How Much?** (30 gewichten 0,400–1,850 kg, met 1 kg referentiepot)
- **Ronde 4 – Crazy Coins** (24 nummers aanvinken)
- **Finalespel** (vraag & antwoord; antwoord blijft verborgen tot je op Toon klikt)

Aanvinkingen en namen worden **automatisch bewaard** op het toestel (ook na sluiten).

## Spellen archiveren (beheer)

- Onderaan het menu staat **"✓ Spel afsluiten & opslaan in archief"**. Eén druk bewaart
  het volledige spel (datum + tijd, naam/locatie, de 8 prijzen, samenvatting per ronde en
  de finale) in het archief en zet daarna alles schoon voor het volgende spel.
- Rechtsboven staat het **tandwiel ⚙ (beheer)**. Dat opent — na een **pincode** — het
  overzicht van alle opgeslagen spellen.
  - **Pincode: `3920`** (te wijzigen via "Pincode wijzigen" in het beheerscherm).
- In het beheerscherm kan je elk spel bekijken, verwijderen, of exporteren:
  - **📋 Kopieer voor Sheets** — plak rechtstreeks in Google Sheets (Ctrl+V).
  - **⬇ Download CSV** — een bestand met alle spellen, klaar om te importeren.
- Dit vormt de basis voor de latere koppeling met Google Sheets/Forms voor de inventaris.

## Inventaris & formulier (insourced)

De inventaris zit volledig in de app zelf — geen Google of server nodig. `inventaris.html`
(Inventaris) en `bazar-bizarre-spel.html` (het spel) draaien op hetzelfde domein en **delen
daardoor dezelfde opslag** op het toestel.

- **Vragenlijst finalespel** (in Bazar Bizarre → Finalespel): rechts staat de gedeelde lijst
  met alle finalevragen. De volgorde weegt **twee dingen even zwaar**: hoe vaak een vraag al
  gespeeld is én hoe lang geleden dat was. Een vraag die vaker aan bod kwam maar al heel lang
  niet meer, komt dus vóór eentje die pas één keer gespeeld is maar vorige week nog. (Zou de
  app enkel op aantal sorteren met de tijd als scheidsrechter, dan telde die tijd alleen mee
  bij een exact gelijk aantal.) Nooit gespeelde vragen staan altijd bovenaan.
  **Enkel vraag 1 telt mee** voor die volgorde — vak 2 is de backup en wordt normaal niet
  gesteld. Verwijder je een formulier in de inventaris, dan gaat die speelbeurt er ook weer
  af. Klopt er toch iets niet, dan pas je het aantal en de datum aan bij *Bewerken*. Vraag 1
  en 2 (backup) worden daar automatisch uit gevuld. Tik een andere vraag aan om ze in vak 1 te
  zetten; lang indrukken (of rechtsklikken) zet ze in vak 2. **↻ Opnieuw voorstellen** kiest
  twee verse vragen. Sluit je het spel af, dan telt de app de speelbeurt bij **uit het
  doorgestuurde formulier zelf** (de vraag op de regel `V1:`) en zakt die vraag in de lijst —
  zo krijg je nooit twee keer kort na elkaar dezelfde. Elk formulier telt precies één keer:
  raakt een teller toch verouderd (bv. doordat een tablet met een oude kopie het gedeelde
  document overschreef), dan zet de volgende start van de app ze weer recht — een vraag kan
  nooit minder vaak of minder recent gespeeld staan dan de formulieren aantonen. Sinds v7.4;
  daarvoor telde het spel op het id van de gekozen vraag, en klopte dat niet meer, dan ging
  de speelbeurt verloren.
  - **🔒 Vragen beheren** (onderaan de lijst, met het beheer-wachtwoord): vragen toevoegen,
    aanpassen, de teller op nul zetten of verwijderen. Enkel het Nederlands invullen volstaat —
    de app vertaalt zelf naar Engels, Frans en Duits.
  - De lijst is **gedeeld met alle toestellen** en zit in het instellingen-document; er is dus
    géén extra tabel of SQL voor nodig. De startlijst staat in `js/inventaris-data.js`.
  - **Een hele nieuwe lijst invoeren** (zoals de "Benaderingsvragen" van november 2026, v9.47):
    pas `FINALEVRAGEN_DEFAULT` in `js/inventaris-data.js` aan en verhoog `FINALEVRAGEN_VERSIE`.
    Het eerste toestel dat de nieuwe versie opent (met internet), vervangt de gedeelde lijst —
    één keer. Een vraag die al bestond (zelfde tekst, of herkend aan `oud`) **behoudt haar
    telling**; meerdere versies van dezelfde vraag (bv. drie keer ALDI, anders getypt) worden
    samengeteld. Al de rest valt weg, ook rommel die uit formulieren meekwam ("Reeks B",
    "Geen vraag"). De oude teksten worden onthouden: een formulier met een oude tekst telt zo
    nog bij de juiste nieuwe vraag in plaats van ze terug in de lijst te zetten. Eigen
    vertalingen (Engels, Frans, Duits) staan er meteen bij (`vert`).
- **Formulier** (in Bazar Bizarre): de knop **"Spel afsluiten"** opent een formulier waar
  je de weggegeven kleine/grote prijzen aanklikt (met zoek + aantal), boekjes invult,
  finale en opmerkingen. **Doorsturen** boekt alles af van de voorraad én sluit het spel af.
  - **Finalevraag** — het vak *Finalevraag & antwoord* vult zichzelf met wat je bij het
    **Finalespel** hebt ingetypt (`V1: vraag → antwoord`, één per regel). Je kan het gerust
    aanpassen of aanvullen; met **↻ Opnieuw overnemen uit finale** haal je de vragen weer op
    als je ze pas ná het openen van het formulier hebt ingevuld. Achteraf terug te vinden bij
    **Inventaris → Formulieren** — daar staan de finalereeks en de vraag van het **laatst
    ingezonden formulier** ook altijd in het kader *Laatste finale* rechts — en in de CSV-export.
  - **Finalereeks** — welke reeks er gespeeld is: één van de knoppen **A tot J**. Net als de
    finalevraag **verplicht**: zonder reeks kan je niet doorsturen. Staat in het veld `finale`
    (het bestaande veld, dus geen SQL nodig) en is aan te passen bij Inventaris → Formulieren
    → bewerken.
    <br>Eenmalig instellen: voer `docs/finalevraag-kolom.sql` uit in Supabase. Doe je dat
    niet, dan werkt alles gewoon, maar komt de vraag achter de finalereeks te staan in
    plaats van in een eigen veld. Het Systeem-scherm zegt of de kolom er al is.
- **Inventaris-beheer** (in home, kaart "Inventaris lijst BB"), met tabbladen:
  - **Stock** — voorraad per prijs en boekjes aanpassen, prijzen toevoegen/verwijderen.
  - **Leveringen** — geleverde boekjes/prijzen registreren → voorraad omhoog.
  - **Formulieren** — alle doorgestuurde inzendingen bekijken.
  - **Import / Export** — CSV exporteren, kopiëren voor Sheets/Excel, of CSV importeren.
- **Boekjes = geteld + geleverd − uitgedeeld** (tabblad Boekjes, sinds v9.3). Je telt de
  boekjes één keer en vult het aantal in onder de uitleg (*Telling bewaren*, met het
  beheer-wachtwoord). Vanaf dan rekent elk toestel zelf: die telling, plus elke levering
  daarna, min de boekjes van elk formulier daarna. Het tabblad toont die som stap voor stap;
  wat vóór de telling gebeurde, staat er grijs bij ("vóór de telling") en telt niet nog eens.
  - **Waarom:** vroeger stond de voorraad als één los getal in de database, en elk toestel
    schreef daar een vast getal naartoe ("wat ik weet − 68"). Een tablet met een verouderde
    kopie — opgestart zonder internet, of een Beheer-scherm dat al uren openstond —
    overschreef zo de afboekingen van andere toestellen. In oktober 2026 stond de teller op
    4334 terwijl er in totaal maar 20 pakjes van 192 = 3840 boekjes geleverd waren. De
    formulieren en leveringen zelf zijn losse rijen; die kan geen toestel overschrijven.
  - Zolang er niet geteld is, blijft de oude teller gelden, met een oranje uitleg erbij, wat
    de app zelf geregistreerd heeft (alle leveringen − alle formulieren) en wanneer iemand de
    teller met de hand aanpaste (uit het activiteitenlogboek).
  - Een getal intikken bij *Boekjes* onder 🔒 Beheer is ook een nieuwe telling; − en + gaan
    uit van de stand van nú, niet van het getal dat toevallig nog in het vakje stond.
  - Verwijder je een formulier of levering van ná de laatste telling, dan gaan die boekjes
    er weer bij of af (het venster zegt het). Van vóór de telling verandert er niets.
  - De prijzen werken nog met de oude manier (een vast getal per prijs) en hebben dus
    hetzelfde risico bij een tablet met een verouderde kopie.
- **Quiz, O&F en Algemeen** (de hoofdstukken bovenaan Inventaris) hebben elk een eigen,
  eenvoudige productenlijst, los van de Prizenight-prijzen.
  - **🔁 Vast verbruik** (onder 🔒 Beheer) — een automatische aftelling. Duid de weekdagen
    aan (bv. woensdag en donderdag) en hoeveel er telkens af gaat (bv. 1). Op die dagen gaat
    er dan vanzelf zoveel af van elk product dat meetelt; vink uit wat niet verbruikt wordt.
    Wat al op 0 staat, blijft op 0. Een regel die je bewaart, telt pas **vanaf morgen** —
    nooit met terugwerkende kracht. Op het Stock-scherm staat wanneer de volgende keer is.
  - Er draait geen server die dit 's ochtends doet: het **eerste toestel dat de app opent**
    op of na zo'n dag, telt af — ook voor dagen die gemist werden (tot twee maanden terug).
    Dat toestel "claimt" de dag eerst met een vaste id in de tabel `productleveringen`; de
    database aanvaardt die id maar één keer, dus drie tablets die tegelijk opstarten tellen
    samen maar één keer af. Zonder verbinding gebeurt er niets (liever een dag later dan
    dubbel). Op de spelpagina loopt het niet.
  - **Op alle toestellen hetzelfde.** De regel, de afgetelde dagen en de voorraad staan in de
    gedeelde database. Een toestel dat al lang openstaat, haalt vóór het aftellen eerst de
    verse regel op: zette iemand het intussen op een ander toestel uit (of een product uit, of
    het aantal lager), dan volgt het die nieuwe regel. Wie Quiz/O&F/Algemeen open heeft, krijgt
    de voorraad, de leveringen en de regel opnieuw binnen zodra hij naar het scherm terugkeert
    en om de twee minuten — ook als de live-verbinding wegviel. Bij Bewaren zegt de app of het
    al op alle toestellen staat, of nog wacht op internet.
  - Elke aftelling staat bij **Leveringen** als *🔁 Vast verbruik*, zonder verwijderknop: die
    rij is het bewijs dat de dag gedaan is. Viel de activiteit een keer weg, zet de aantallen
    dan terug onder *Producten & hoeveelheden*.
  - Geen extra SQL nodig: de regel staat in het gedeelde instellingen-document, de claims in
    de bestaande tabel `productleveringen` (`docs/hoofdstukken-producten-supabase.sql`).
  - **Minimum per product** — zoals op de papieren stocklijsten. Onder 🔒 Beheer zet je per
    product het minimum dat er altijd moet liggen, de eenheid (bv. *6 flessen*) en de soort:
    *Gewoon*, *Niet meer bijbestellen* (opmaken wat er ligt, bv. de T-shirts) of *Enkel in de
    zomer* (mei t/m september, bv. zonnebrand). Op het Stock-scherm kleurt elke rij: **rood**
    onder het minimum, **oranje** precies erop, **groen** erboven; wat bijbesteld moet worden,
    staat bovenaan, met een samenvatting zoals bij Bazar Bizarre.
  - **📋 Stocklijst toevoegen** (onder 🔒 Beheer, bij O&F en Algemeen) zet de producten van de
    papieren stocklijsten (controle 27/10/2026) erin, met hun minimum. Wat er al staat, blijft
    staan; de knop verdwijnt zodra alles erin staat. De lijsten staan in `STOCKLIJSTEN_DEFAULT`
    in `inventaris-data.js`.
  - **✅ Stockcontrole** (op het Stock-scherm) is de papieren lijst in de app: loop de producten
    af, tik ✓ als het aantal klopt (nog eens ✓ = toch niet nagekeken) of zet het juiste aantal.
    Na Bewaren is het scherm meteen bijgewerkt. Datum en wie de controle deed, staan erbij
    ("Laatste stockcontrole: 10/11/2026 door …"). Vraagt dezelfde toegang als 🔒 Beheer.
  - **🧹 Dubbele producten samenvoegen.** Staat een naam twee keer in hetzelfde hoofdstuk (zo
    gebeurde het toen de stocklijst op twee toestellen tegelijk werd toegevoegd), dan zegt het
    Stock-scherm dat, en vraagt de stockcontrole eerst om samen te voegen. Per naam blijft er één
    over: die met het minimum, met de hoogste getelde voorraad en een foto. Producten van de
    stocklijst krijgen sindsdien een vaste id (`sl-algemeen-shampoo`), zodat twee toestellen
    tegelijk hetzelfde product maken in plaats van twee.
  - **🖨️ Bestellijst** drukt af wat onder (en op) het minimum staat, met het tekort. Op de
    startpagina verschijnt een rode melding voor wat onder het minimum staat en een oranje voor
    wat erop staat — pas **na de eerste stockcontrole** van dat hoofdstuk, anders zou alles wat
    net is toegevoegd (op 0) meteen "op" lijken.
  - Ook dit vraagt geen SQL: minimum, eenheid en de laatste controle staan in het gedeelde
    instellingen-document (`productInfo_of`, `stockControle_of`, …), de aantallen in `producten`.
- De startlijst komt uit `inventaris-data.js` (gegenereerd uit `_bron/CGT - Inventaris.xlsx`,
  119 kleine + 61 grote prijzen + boekjes). De gedeelde logica staat in `inventaris.js`.
- Let op: de gegevens leven **op dat toestel**. Gebruik Export/Import om te back-uppen of
  over te zetten naar een ander toestel.

## Projecten (borden met taken)

De kaart **Projecten** op de homepagina opent `projecten.html`: een eigen pagina, net zoals
het spel er één heeft, met dezelfde login en dezelfde gedeelde gegevens.

- **Projectenlijst** — een kaart per project met status, voortgangsbalk, deadline en het
  aantal open taken. Filteren op *Lopend · Afgerond · Archief · Alles* en zoeken op naam.
- **Overzicht** — voortgang, deadline, jouw taken, wat er deze week vervalt, de laatste
  berichten en het doel van het project.
- **Bord** — kolommen met kaarten, te verslepen met het handvat ⠿ rechtsboven op een kaart.
  De kolommen vullen de breedte en breken af naar een volgende rij, dus je hoeft nooit
  zijwaarts te scrollen; op gsm staan ze onder elkaar.
  Op de kaart zie je in één oogopslag alles wat eraan hangt: gekleurde **labels** bovenaan,
  en onderaan een rij tekens — 🕐 deadline (kleurt oranje/rood), ≡ er is een omschrijving,
  ☑ subtaken, 📎 bijlagen, 💬 reacties, en de avatars van wie eraan werkt.
  Open je een kaart, dan kan je daar ook **bijlagen** (bestand of link) en **reacties**
  toevoegen. Kolommen maak, hernoem, verschuif of verwijder je via het knopje ⋯ in de kolomkop.
  Sleep je een kaart naar een kolom die "Klaar" heet, dan vinkt ze zichzelf af (en omgekeerd).
- **Agenda** — maandkalender met afspraken, mijlpalen, leveringen, opbouw en afbraak.
  De deadlines van je taken en de start/deadline van het project verschijnen er automatisch bij.
  Tik een dag aan om te zien wat er die dag staat; anders toont de lijst wat er als eerste aankomt.
- **Documenten** — bestanden uploaden (PDF, foto, video…) of een link toevoegen naar Drive of
  Sheets. Elk document krijgt een soort (Offerte, Draaiboek, Plan, Foto, Contract, Overig) die
  je achteraf kan wijzigen door erop te tikken. Uploaden lukt enkel met internet.
- **Verslagen** — verslag van een overleg: datum, aanwezigen, besproken, beslissingen en
  actiepunten. Bij elk actiepunt staat **→ maak taak**: die zet het meteen op het bord, met de
  juiste persoon en deadline. Daarna zie je "✓ staat op het bord" met een knop om de taak te openen.
- **Bespreking** — korte berichten per project; je eigen bericht kan je zelf verwijderen.
- **Ideeën** — losse invallen die nog geen taak zijn. Met **→ maak taak** promoveer je er één
  tot kaart op het bord.
- **Materiaal** — wat je nodig hebt, met aantal en status (*Nodig · Besteld · In huis ·
  Geregeld*). Typ je een naam die in de **inventaris** bestaat, dan koppelt de app die
  automatisch en zie je de actuele voorraad — met een waarschuwing als er te weinig is.
- **Draaiboek** — de planning van de dag zelf, per uur en gegroepeerd per dag, met wie en
  waar. Met **🖨 Afdrukken** krijg je een net overzicht om mee te nemen.
- **Evaluatie** — na afloop: een score en drie vragen (wat liep goed, wat kon beter, wat
  onthouden we). Daar staat ook **📋 Project kopiëren**: dat maakt een schone kopie voor de
  volgende editie — dezelfde kolommen, taken (niet afgevinkt, zonder deadline), materiaallijst
  (terug op "Nodig") en draaiboek (met de uren, zonder datum). Heet je project "Halloween 2026",
  dan stelt de app "Halloween 2027" voor.

Onderaan de pagina staat het versienummer (start op **v1.0**), zodat je op de tablet meteen
ziet of de nieuwste versie geladen is.

**Wie mag wat** (in te stellen via ⚙ Instellingen → *Projecten — wie mag wat?*):
- *Projecten aanmaken/bewerken/verwijderen*: standaard enkel **vaste medewerkers**.
- *In een project werken* (taken maken, verslepen, afvinken, meepraten): standaard **iedereen**.
- Een project verwijderen vraagt altijd het beheer-wachtwoord.

**Eenmalig instellen:** voer `docs/projecten-supabase.sql` één keer uit in Supabase
(SQL Editor → New query → plakken → Run). Doe je dat niet, dan werkt Projecten gewoon, maar
staat alles enkel op dát toestel. Onderaan de pagina zie je welke van de twee het is.

## Mijn werkuren (persoonlijk)

Kaart **Mijn werkuren** op de startpagina. Bedoeld om per dag in te vullen hoe je gewerkt
hebt, zodat je op het eind van de week of de maand ziet hoeveel je presteerde — en dat
naast je loonfiche kan leggen.

**Je ziet enkel je eigen uren.** Elke rij draagt het id van wie ze invulde en het scherm
toont alleen de jouwe. Ze staan wél op al je eigen toestellen (gsm én tablet) en werken
ook zonder wifi. Wat je op je gsm invult, staat op de tablet zodra je dat scherm daar weer
naar voren haalt (en om de anderhalve minuut zolang het openstaat) — herladen hoeft niet.
Standaard is de kaart enkel zichtbaar voor **vaste medewerkers en
admins**; dat verander je via ⚙ Instellingen → 🔑 Toegangen.
Het gedeelde account *ENT algemeen* kan hier niets invullen — uren horen bij een persoon.

**Werktijden toevoegen** opent één formulier met een datum, een categorie en de uren:

| Categorie | Wat de app rekent |
|---|---|
| **Gewerkt** | einduur − startuur. Vanaf **6u30** aanwezig gaat er **30 min pauze** af, tenzij je aanvinkt dat je géén pauze nam. Een shift die over middernacht loopt (17:00 → 01:00) telt gewoon door. |
| **Overuren** | je vult zelf in hoeveel het er zijn, zodat je telling zeker klopt |
| **JV** | 8u00 (in het venster aan te passen) |
| **BF** | je **contracturen ÷ 5**, afgerond op het dichtstbijzijnde half uur: 38u → 7u36 → **7u30**, 32u → 6u24 → **6u30**, 24u → 4u48 → **5u00** |
| **Ziekte** | altijd **8u00** — vast, niet aan te passen. Ziektedagen die nog met een ander aantal ingevuld stonden (de eerste versie gaf 7u30), zet de app vanzelf op 8u00 zodra je Mijn werkuren opent |

Vóór je bewaart, staat er in gewone taal wat de app rekent — bv. *"09:00 tot 17:30 = 8u30
aanwezig — vanaf 6u30 gaat er 30 min pauze af → **8u00**"*. Tik op een dag in de lijst om
hem aan te passen of te verwijderen.

Je **contracturen per week** zet je met de knop ⚙ Contracturen. Die instelling hoort bij
jou, niet bij het toestel, en dient enkel om een BF uit te rekenen. Typen mag als `38`,
`38,5`, `38:30` of `38u30`. Zolang je ze niet zelf ingesteld hebt, rekent de app met 38u00
en zegt het venster er ook bij dat dat de standaard is.

Bovenaan blader je per maand. Je ziet het maandtotaal, het totaal per categorie en het
jaartotaal. Daaronder kies je tussen twee weergaves:

- **📅 Kalender** (standaard) — een gewone maandkalender, maandag links. In elk dagvakje
  staat wat je die dag invulde, met de kleur van de categorie; rechts van elke week het
  weektotaal. Tik op een dag om ze in te vullen (de datum staat dan meteen goed), of op
  een balkje om die dag aan te passen. Dagen van de vorige of volgende maand blijven
  zichtbaar maar gedimd — je week loopt nu eenmaal door — en tellen wél mee in het
  weektotaal, anders klopt dat getal niet in de randweken.
- **☰ Lijst** — dezelfde dagen onder elkaar per week, met start- en einduur, wat er van de
  pauze af ging en je opmerking erbij. Handiger om na te lezen.

Je keuze blijft op dat toestel staan. Met **📋 Kopieer maand** en **⬇ CSV** krijg je de
maand mee, inclusief een kolom in honderdsten (7,60 i.p.v. 7u36) — zoals je loonfiche
rekent.

**Eenmalig in te stellen:** voer `docs/werkuren-supabase.sql` uit in Supabase. Zonder die
tabel werkt de pagina gewoon, maar blijven je uren op één toestel staan — ze vertrekken
alsnog zodra de tabel er is.

**Let op wat dit niet is:** persoonlijk in de app is niet hetzelfde als een kluis. De
tabel staat in dezelfde open database als de rest; wie rechtstreeks in Supabase kijkt,
ziet alles. Om die reden komt er ook **niets over je werkuren in het activiteitenlogboek**.

## Rollen: Vaste mdw en Admin

Bij elke naam (⚙ Instellingen → *Namenlijst beheren*) staan twee knopjes (een derde,
**Extern**, staat hieronder apart). Iemand kan er meerdere tegelijk hebben, of geen van alle.

- **Vaste mdw** — komt zonder wachtwoord in alle beheerschermen (inventaris, bestellingen,
  het financieel overzicht, projecten aanmaken…).
- **Admin** — ziet de kaarten **Systeem** en **Activiteit**, en beheert de **Toegangen**.

De rol **Admin** kan alleen door een admin toegekend of afgenomen worden. Een vaste
medewerker kon zichzelf anders in twee tikken tot admin maken en daarna via Toegangen
alles openzetten. Om dezelfde reden kan enkel een admin de pincode van een andere admin
resetten of een admin verwijderen. Uitzondering: zolang er nog **geen enkele** admin is,
mag wie in de namenlijst kan de eerste aanduiden — anders is die rol na een verse
installatie nooit meer toe te kennen.

## Rol: Extern

Een derde knopje naast Vaste mdw en Admin, voor buitenstaanders (bv. een gids) die wel
een eigen account krijgen, maar maar één ding mogen zien. Een extern account ziet
**enkel** de kaarten uit een vaste lijst in de code (`EXTERN_TOEGANG` in `js/kern.js`) —
op dit moment enkel **Halloween** — wat er bij Toegangen ook ingesteld staat, en ook al
staat dat onderdeel daar op *Iedereen*. Zelfs **Instellingen** blijft dan weg.

Er staat al een kant-en-klaar gedeeld account klaar: **Extern**, bovenaan bij het inloggen
naast *ENT algemeen* — net als dat account zonder pincode (tik en je bent binnen) en
vergrendeld in de namenlijst (geen rol- of verwijderknop). Nieuwe collega's hoeven dus niet
apart aangemaakt te worden om het Extern-vinkje te gebruiken; dat kan ook, voor wie wél een
eigen naam en code moet hebben.

### De deellink: entertainmentvm.be/extern

Voor een gids of andere buitenstaander: stuur hem **https://entertainmentvm.be/extern**
(zonder schuine streep op het eind — de pagina is `extern.html`). Wie
die opent, is meteen binnen als het account **Extern** en komt op Halloween terecht —
**zonder toegangscode en zonder naam te kiezen**. Opent hij de app later opnieuw (ook
zonder de link), dan blijft hij Extern. De link kopieer je ook in de namenlijst: bij het
account Extern staat een knop **🔗 Deellink kopiëren**.

Waarom dat veilig kan: een Extern-toestel krijgt de toegangscode nooit en is dus niet
aangemeld bij de database — het kan er niets uit lezen of in schrijven, ook geen namen van
collega's. Halloween heeft de database ook niet nodig: alles staat in de code van de pagina,
die toch al openbaar op de website staat. De startpagina toont zo'n toestel enkel de kaart
Halloween — geen mededelingen, geen voorraadmeldingen, geen tandwiel naar Instellingen.

De link wisselt altijd naar Extern, ook als er op dat toestel al een collega ingelogd was
(bv. jij, om de link te testen) — anders zag je bij het testen gewoon je eigen scherm en
leek de link niet te werken. Wil je nadien weer als jezelf verder, tik dan gewoon opnieuw op
je naam en typ je code, zoals van gebruiker wisselen overal in de app werkt. Komt er later
iets bij in `EXTERN_TOEGANG` dat wél gegevens uit de database nodig heeft, dan toont dat op
een Extern-toestel leeg — dat vraagt dan een aparte, beperkte aanmelding in Supabase.

Is iemand óók Vaste mdw of Admin, dan telt dat zwaarder: die ziet gewoon alles, zelfs met
het vinkje Extern aan. Zo kan dat vinkje nooit per ongeluk een eigen collega buitensluiten.
De algemene zoekfunctie (het vergrootglas) geeft voor een extern account geen resultaten —
die doorzoekt toch enkel onderdelen die ze niet mogen zien.

Sinds 7/11/2026 staat Halloween uit (zie *Onderdelen buiten het seizoen* hieronder): een
extern account ziet dan voorlopig niets, en in de namenlijst staat "ziet momenteel niets".

Wil je dat externen later ook iets anders mogen zien, voeg de categorie toe aan
`EXTERN_TOEGANG` in `js/kern.js` (een regel code, geen instelling in de app).

## Rol: Technieker en de pagina Techniek

Een **Technieker** ziet de kaart **Techniek** (licht en geluid); verder is het een gewone
medewerker. Enkel een admin geeft de rol, in de namenlijst. Admins zien Techniek ook. Bij
Instellingen → Toegangen staat Techniek standaard op **Techniekers + admin**; daar kan een
admin het ook voor anderen openzetten.

**⚠ Kapot melden kan iedereen** (behalve Extern), via de knop op de pagina **Logboek** (of
door een QR-sticker te scannen): kies wat er kapot is (of typ iets dat niet in de lijst staat),
zeg wat er mis is, eventueel met een foto. Het item staat meteen op kapot, de melding komt ook
als bericht in het Logboek (voor de volgende shift), en de techniekers krijgen een rode melding
op de startpagina. Handelt een technieker de melding af, dan wordt dat Logboekbericht vanzelf
afgevinkt.

`paginas/techniek.html` (+ `js/techniek.js`, het meldvenster in `js/techniek-melden.js`):
- **Materiaal** — twee soorten. *Telbaar* (XLR-kabels: 24, waarvan 2 kapot en 1 in herstel)
  en *losse items* met elk een eigen status (Headset 1 … 6: in orde / kapot / in herstel /
  weg). Per item de soort (Geluid, Licht, Kabels, Video, Overig) en **waar het staat**; filteren
  op soort, status en plaats. Wat kapot of in herstel is, staat bovenaan.
- Tik op een item voor de details, de **geschiedenis** en de acties: kapot melden, naar herstel
  (bij wie, bv. AMPS), terug uit herstel, hersteld (ter plaatse), afschrijven, bestellen,
  bewerken, verwijderen (de geschiedenis blijft dan in het logboek).
- **Meldingen & logboek** — de open meldingen (naar herstel / opgelost / geen probleem) en het
  volledige logboek: wie meldde wat, wanneer ging het weg, wanneer kwam het terug.
- **Uitgeleend** — "📦 Uitlenen" bij een item: aan wie of waar (bv. Bay — Halloween), hoeveel
  (bij telbaar materiaal, nooit meer dan wat bruikbaar is) en tegen wanneer terug. Wat te laat
  is, staat in het rood bovenaan en als melding op de startpagina van de techniekers;
  "↩️ Teruggebracht" sluit de uitlening.
- **Herstel & bestellingen** — wat er weg is voor herstel en sinds hoelang, en de bestellingen
  met categorie Techniek. **Bestellen vanuit Techniek** maakt de bestelling in het
  Besteloverzicht; zet iemand ze daar op een "ontvangen" status (standaard *In loods* of
  *Uitgepakt*), dan komt het aantal er vanzelf bij (telbaar) of staat het item terug in orde
  (los) — precies één keer. Een bestelling die in het Besteloverzicht werd gemaakt, koppel je
  hier met **🔗 Koppel aan materiaal**.
- **Zalen** — per zaal (Theater, Bay…): de vaste opstelling, het materiaal dat er staat (alles
  met die plaats, ook "Theater, regie"), het aansluitschema (tekst en/of een foto), presets,
  handleidingen (links) en een **opstart- en afsluitcheck**: afvinken en bewaren; wat niet in
  orde was, staat in het logboek.
- **Verbruik** — batterijen, gaffa, reservelampen… staan bij **Inventaris → Techniek** (enkel
  zichtbaar voor wie Techniek ziet), met hetzelfde minimum, dezelfde stockcontrole en
  bestellijst als O&F en Algemeen; dit tabblad toont wat er bij te bestellen valt.
- **Beheer** — materiaal toevoegen. Losse items in één keer als reeks: "Headset" × 6 wordt
  Headset 1 … Headset 6. **🏷 QR-stickers afdrukken** (alles, per soort of per plaats; ook
  per item vanuit de details): een A4 met stickers om uit te knippen. De code wijst naar
  `entertainment.html#techniek=<id>`: wie Techniek ziet, komt op dat item; iedereen anders
  krijgt meteen "Kapot melden" voor dat item. De QR-codes maakt `js/qrcode.js`
  (qrcode-generator, MIT), ook offline.
- De gegevens staan in één gedeelde tabel `techniek` (één rij per item of logregel, de velden
  in een jsonb-kolom, een foto apart). Maak ze eenmalig aan met `docs/techniek-supabase.sql`;
  ze staat op slot zoals de andere tabellen. Zonder die tabel werkt de pagina ook, maar dan
  enkel op dat toestel (de pagina zegt het).

## Rol: Parkcoach en de Persoonlijke ratings

Beoordelingen per medewerker zijn persoonsgegevens. Sinds v9.51 zijn de **Persoonlijke
ratings** daarom enkel zichtbaar voor wie ze voor zijn functie nodig heeft:

- een **Parkcoach** ziet elke medewerker op de rooster, en welke ratings niemand konden vinden;
- de accounts in `EIGEN_INZAGE` (bovenaan `js/rooster.js`, en dezelfde lijst `PERS_EIGEN` in
  `entertainment.html`) zien **enkel hun eigen** ratings. Nu staat daar één naam in;
- **alle anderen zien niets**, ook een Admin niet. Tikken zij op de kaart **Ratings**, dan gaan
  ze meteen naar **Team ratings** (de cijfers per activiteit). Wie het adres van de pagina
  toch intypt, krijgt de melding dat ze niet beschikbaar is.

De naam van het account wordt op de rooster opgezocht (volgorde, hoofdletters en accenten
tellen niet mee, maar voor- én achternaam moeten kloppen — enkel een voornaam is niet genoeg).
De rooster uploaden, een maand weghalen of een overgenomen shift aanduiden gebeurt via
**⚙ Beheer**: vaste mdw en admins mogen meteen, anders vraagt het het beheer-wachtwoord.
Verder is een Parkcoach een gewone medewerker. De rol geef je in de namenlijst, en enkel een
admin kan dat — anders zou iedereen zichzelf Parkcoach kunnen maken en de scores van
collega's bekijken. De rol geeft
geen enkele extra toegang elders in de app (`tests/test-toegangen.js` controleert dat).

**Persoonlijke ratings** (`paginas/ratings-persoonlijk.html`) koppelt de ratings aan de
rooster. Upload de **Master Schedule**-PDF uit het planningsprogramma; de app leest er per
medewerker en per dag de shifts uit (`js/rooster.js`, met pdf.js dat pas bij het uploaden
van cdnjs geladen wordt). Een rating gaat naar **iedereen** die die dag rond dat uur op een
passende shift stond: een O&F-show van 15u00 naar Orry, Woops, Rep én de technieker (O&F
Tech), een Prize Night naar ENT 1 en ENT 2, een quiz naar wie op FQN staat. Elke shift van
een personage telt voor elke O&F-activiteit, ook de pool-shifts ("O&F Rep Pool"): op vrijdag
gebeurt de taxirit binnen die shift. De DJ ("DJ - Pool Party") telt enkel voor de Pool Party. Je ziet per medewerker
het gemiddelde, en de ratings per maand, per activiteit en per taal.

- Welke shift bij welke activiteit hoort, staat in de lijst `KOPPEL` bovenaan
  `js/rooster.js`. Een nieuwe soort shift (bv. voor Kerst)? Voeg daar een regel toe.
- Valt een activiteit onder een algemene shift, zodat de rooster niet zegt wie ze speelde
  (zoals de Halloween Show van Orry en de heks in 2026, onder "halloween"), zet dan in
  `VASTE_BEZETTING` in `js/rooster.js` wie het was. Die ratings gaan dan enkel naar hen.
- Enkel shifts die bij een activiteit horen, worden bewaard — geen verlof, restaurant of
  vergaderingen. Komt er een regel bij, upload de rooster van die maand dan opnieuw.
- **Niet gekoppeld** onderaan de pagina toont de ratings waarvoor niemand op een passende
  shift stond. Staat daar veel van één activiteit, dan heeft die shift in de rooster
  waarschijnlijk een naam die `KOPPEL` nog niet kent.
- De rooster wordt gedeeld bewaard, net als de ratings (tabel `spelarchief`, rij 5): één
  keer uploaden, en hij staat op elk toestel. Dezelfde maand
  opnieuw uploaden vervangt de vorige; met het kruisje haal je een maand weer weg.
- **Shift overgenomen** (sinds v9.49): ruilde iemand van shift nadat de rooster werd
  opgeladen, dan gaat de rating naar de verkeerde. Zet **⚙ Beheer** aan, kies onderaan bij
  *Shift overgenomen* de dag, de shift en wie ze echt deed, en bewaar. De ratings van die
  shift verhuizen mee. De ruil staat los van de rooster zelf (`ruilen` in dezelfde rij), dus
  een nieuwe upload van die maand wist hem niet; met het kruisje haal je hem weer weg.
- **Dit was ik niet** (sinds v9.50): wie zijn eigen ratings ziet, kan dat zelf, zonder Beheer. Onder elke
  eigen rating staat *Dit was ik niet*; de app vraagt dan wie de shift overnam en zet de
  rating door. Bij die collega staat erbij wie dat deed ("Matthew Ooms heeft deze rating naar
  jou gezet"), en die kan ze op zijn of haar beurt doorzetten als het niet klopt. Het is
  dezelfde ruil als hierboven, met erbij wie hem aanduidde (`door`).
- Net als bij de ratings zit de afscherming in de app zelf: wie technisch onderlegd is, kan
  de gegevens ook buiten de app opvragen.

## Toegangen: wie mag wat

⚙ Instellingen → **🔑 Toegangen** (enkel zichtbaar voor admins). Daar staat per onderdeel
wie het mag **bekijken**, **gebruiken** en **beheren**. De instelling geldt op alle toestellen.

| Niveau | Wat het betekent |
|---|---|
| **Bekijken** | De kaart op de homepagina zien en de pagina openen |
| **Gebruiken** | Het gewone werk: toevoegen, invullen, afvinken |
| **Beheren** | Het slotje: verwijderen, lijsten aanpassen, en bij Bestellingen ook de bedragen |

Per niveau kies je uit vijf mogelijkheden: **Iedereen** · **Vaste mdw + admin** ·
**Enkel admin** · **Bepaalde medewerkers…** · **Met wachtwoord** (vaste medewerkers en
admins hoeven het niet te typen).

Kies je **Bepaalde medewerkers…**, dan verschijnt er een lijstje met alle collega's als
aanvinkbare knoppen — je duidt zelf aan wie dat niveau mag, ongeacht hun rol (vast/admin
of niet). Zo kan bijvoorbeeld Mijn werkuren op maat van één of enkele specifieke mensen
staan, zonder dat ze daarvoor Vaste medewerker of Admin moeten zijn.

Staat een onderdeel op *Met wachtwoord*, dan blijft de kaart gewoon staan — je krijgt de
vraag pas als je ze opent. Mag je iets niet bekijken, dan verdwijnt de kaart helemaal.

**Wat hierheen verhuisd is:** de twee losse instellingen van Projecten (*wie mag aanmaken*
en *wie mag werken*) zijn opgegaan in de rij Projecten — jouw bestaande keuze is automatisch
overgenomen. Ook het financieel overzicht en de bedragen bij Bestellingen, en de
zichtbaarheid van Systeem en Activiteit lopen nu via deze tabel in plaats van via de code.

Twee dingen blijven bewust vast: **Instellingen** blijft altijd bereikbaar en de
Toegangen-tabel zelf is enkel voor admins — anders kan iemand zichzelf rechten geven.
Wie niets aanpast, merkt geen verschil: de standaardwaarden zijn precies het gedrag van
vóór deze functie.

### Onderdelen buiten het seizoen

Een onderdeel dat maar een deel van het jaar loopt (zoals **Halloween**), zet je uit met
`UIT_SEIZOEN` in `js/kern.js`. Dan verdwijnt het voor iedereen, ook voor admins: de kaart op
de startpagina, de rij bij Instellingen → Toegangen, en wie de pagina nog via een link opent,
komt op de startpagina terecht. De bestanden en de ingestelde toegangen blijven staan.
Terugzetten = de key uit `UIT_SEIZOEN` weghalen (en het versienummer verhogen).

**Halloween staat uit sinds 7/11/2026.** Een extern account (en de deellink) ziet daardoor
voorlopig niets; zie hierboven bij Rol: Extern.

## Database (alle foto's op één plek)

Bij **Instellingen** staat een tweede tabblad **🗄️ Database**. Daar zie je alles wat er aan
foto's en bestanden in de gedeelde database zit, met de grootste bovenaan — want foto's zijn
veruit het zwaarste dat de app bewaart. Handig als de opslag vol dreigt te lopen (zie
*Systeem → Opslag op dit toestel*): hier zie je meteen wélke foto de plaats inneemt.

Foto's zitten op vijf plaatsen, en die staan er alle vijf in:

| Waar | Wat |
|---|---|
| 🏷️ Voorraad | de foto bij een prijs |
| 🚚 Leveringen | de foto bij een geregistreerde levering |
| 👤 Profielfoto's | de foto bij een collega in de namenlijst |
| ✅ Checklists | foto's bij een checklist-item |
| 📎 Opslagmap | de losse bestanden (PDF's, video's, projectdocumenten) uit Supabase Storage |

Tik een foto om ze groot te bekijken; met de knopjes filter je per soort en met het zoekveld
zoek je op naam. Video's uit een checklist staan er ook bij, met de melding *enkel op dit
toestel*: die worden om plaatsredenen niet in de database bewaard maar in de ruime opslag
van de browser.

**Downloaden.** Op elke foto staat rechtsboven een **⬇**-knopje dat die ene foto bewaart, met
een herkenbare naam (bv. `Voorraad-Beertje-knuffel.jpg`). Bovenaan staat **⬇ Alles downloaden
(.zip)**: dat maakt één zip-bestand van alles wat op dat moment op het scherm staat — dus
filter of zoek eerst als je maar een deel wil. De zip wordt in de app zelf gemaakt (geen
extra bibliotheek, zie `dbZip` in `paginas/instellingen.html`); de foto's gaan er
ongecomprimeerd in, want JPEG's krimpen toch niet meer.

**Blijft het overzicht actueel?** Ja, zolang je ernaar kijkt. Zet een collega een foto
online, dan verschijnt die vanzelf. Twee soorten komen niet met de gewone live-verbinding
mee — een nieuwe foto bij een prijs, levering of profiel (die kolom is te zwaar om bij elke
voorraadtik mee te sturen) en de opslagmap (die staat los van de tabellen). Die haalt dit
scherm daarom apart op: zodra je het tabblad opent, daarna elke 30 seconden zolang het
openstaat, en met de knop **🔄 Nu bijwerken**. Rechts staat wanneer het laatst gebeurde.
Sluit je het tabblad, dan stopt dat bijwerken weer.

**Verwijderen** kan enkel bij de **📎 Opslagmap** — dat is de enige plek waar je die losse
bestanden anders niet weg krijgt. De app kijkt eerst na of het bestand ergens gebruikt wordt
(Online manuals of een projectdocument) en zegt dat in de vraag. Weg is weg. De andere foto's
verwijder je waar ze horen: bij de prijs, bij de levering, bij de checklist of bij je profiel.

## Systeem (diagnose)

De kaart **Systeem** op de homepagina (zichtbaar voor admins; anders via ⚙ Instellingen →
*Systeem bekijken* met het beheer-wachtwoord) toont in één oogopslag of alles werkt. Dat is
nodig omdat de app bij een storing gewoon blijft draaien — je merkt het anders pas als er
gegevens ontbreken. Je ziet er:

- **Verbinding** — internet, is dit toestel aangemeld bij de database, zijn de gegevens
  opgehaald, luistert het live mee. Met **🔌 Verbinding testen** doe je de proef op de som
  (handig op een wifi die wél verbindt maar geen internet heeft).
- **Synchronisatie** — hoeveel wijzigingen nog op internet wachten, wanneer er voor het
  laatst iets is uitgewisseld, en welke wijziging eventueel vastloopt. **📤 Nu versturen**
  duwt de wachtrij door; blijft er één hangen, dan kan je de wachtrij wissen (met het
  beheer-wachtwoord — die wijzigingen zijn dan definitief weg).
- **Gedeelde gegevens** — per onderdeel of het in de database staat (✓ gedeeld) of enkel op
  dit toestel (✗ enkel hier), met het aantal rijen. Staat er ✗, dan ontbreekt die tabel in
  Supabase: voer `docs/projecten-supabase.sql` (opnieuw) uit.
- **Opslag op dit toestel** — hoeveel plaats de app inneemt, met een lijst van de grootste
  onderdelen. *Offline kopie staat in* hoort **IndexedDB** te zeggen (de ruime opslag);
  *Beschermd tegen opruimen* zegt of de browser de gegevens mag wissen bij plaatsgebrek.
  Staan er nog oude kopieën in de snelle opslag, dan verschijnt hier **🧹 Nu opruimen**.
- **Versie & offline** — welke versie er draait en of de app offline klaarstaat. Met
  **🔄 Vernieuwen forceren** haal je de app opnieuw op (je gegevens blijven staan).

## Meldingen per mail (als er iets opvalt)

Wil je niet elke dag het logboek onder **Activiteit** doorbladeren, dan kan de database het
voor je doen: elke ochtend kijkt Supabase zelf naar wat er sinds gisteren is gebeurd en mailt
je **één overzichtje** als er iets opvalt — iets verwijderd, een wachtwoord of rol gewijzigd,
activiteit midden in de nacht, een onbekende naam, opvallend veel wijzigingen van één
persoon, of het logboek zelf dat gewist is. Niets opvallends? Dan geen mail, behalve op
maandag: dan komt er altijd een weekoverzicht, zodat je weet dat het nog draait.

Aan de app verandert er niets; het is één SQL-script plus een gratis account bij een
mailverzenddienst. Het stappenplan staat in `docs/MELDINGEN.md`, het script in
`docs/meldingen-supabase.sql`.

## Hoe de app opslaat (en waarom de opslag vol liep)

Elk toestel houdt een volledige kopie bij, zodat alles offline werkt. Sinds **v3.0** staat
die kopie in **IndexedDB**: de ruime opslag van de browser (op de tablet honderden MB's tot
enkele GB's). Daar geldt de krappe grens van localStorage niet.

Wat waar staat:

| Plek | Grens | Wat er in zit |
|---|---|---|
| **IndexedDB** | quota van het toestel (GB's) | de volledige offline kopie, alle foto's (prijzen, leveringen, profielfoto's) en de checklist-media |
| **localStorage** | ± 5 MB, **niet te verhogen** | alleen nog kleine dingen: de wachtrij (`bb_outbox`), instellingen, thema en vlaggetjes |

Waarom het misliep vóór v3.0:

1. **Alles stond er dubbel in.** Elke tabel werd bewaard als losse sleutel (`bb_projecten`,
   `bb_contacten`, …) én nog eens in de gezamenlijke momentopname.
2. **Foto's zaten in localStorage.** Prijsfoto's stonden al apart, maar de foto's bij
   leveringen en de profielfoto's niet — data-URL's van tientallen kB per stuk.
3. **Mislukt bewaren verdween geruisloos** in een lege `catch`.

De limiet van localStorage is door de browser vastgezet; die kan je niet verhogen. De
oplossing is dus verhuizen, niet vergroten.

**De verhuizing gebeurt vanzelf.** Bij het opstarten leest de app eerst de oude plek uit,
schrijft alles naar IndexedDB, en wist pas daarna de oude kopieën. Zat de opslag al vol,
dan wist ze eerst en schrijft ze daarna opnieuw — anders zou zo'n toestel voorgoed
vastzitten. De app vraagt ook `navigator.storage.persist()` aan, zodat de browser deze
gegevens niet weggooit als het toestel plaats tekortkomt. In het Systeem-scherm zie je bij
*Offline kopie staat in* of de verhuizing gelukt is. `tests/test-opslag.js` bewaakt al deze
gevallen.

De wachtrij blijft bewust in localStorage: die wordt synchroon weggeschreven, zodat een
offline gemaakte wijziging ook overleeft als de tablet meteen daarna dichtgaat.

**Invullen en meteen doorklikken mag.** Elke wijziging wordt onmiddellijk weggeschreven, niet
uitgesteld. Dat is belangrijk omdat voor een tabel die nog niet in de database bestaat deze
kopie de énige is. Alleen het tikken in de voorraadvelden wordt gebundeld (dat vuurt bij elke
toetsaanslag), en die wijzigingen zijn ook via de wachtrij gedekt.

**Wie je bent, weet de app meteen.** Bij het opstarten toont ze eerst de laatst bekende stand
— inclusief de namenlijst met de rollen — en pas daarna de verse gegevens uit de database.
Vroeger was de app de eerste seconden "leeg" en dacht ze dat je geen rechten had. Iemand
uitloggen omdat hij niet in de lijst staat, gebeurt pas nadat de verse lijst binnen is.

## Hoe snel de app opstart

Wat er nu gebeurt:

1. **De namen eerst.** De namenlijst staat apart en piepklein in de snelle opslag en wordt
   synchroon ingelezen, nog vóór de volledige offline kopie uit IndexedDB. Het inlogscherm
   moet dus niet wachten op prijzen, bestellingen, projecten en 500 activiteitsregels.
2. **Meteen tonen wat we al weten.** Daarna komt de rest van de laatst bewaarde stand op het
   scherm. De database ververst het achteraf.
3. **Alle tabellen tegelijk ophalen.** Vroeger wachtte elk van de vijftien verzoeken op het
   vorige: vijftien keer heen en weer naar de server, achter elkaar. Nu vertrekken ze samen.
4. **Foto's komen niet mee uit de database.** Dit was veruit de grootste: een foto van
   1000 px staat als tekst in de tabel (± 150 kB per stuk) en de inventaris telt 180 rijen.
   Die haalden we bij élke start op, en opnieuw bij elke wijziging van een collega. Nu
   vragen we bij het opstarten alle kolommen behálve de foto, en halen we achteraf — met de
   app al bruikbaar — enkel de foto's op die dit toestel nog niet in IndexedDB heeft. Op een
   toestel dat al gesynchroniseerd is, is dat nul.
5. **Foto's gaan ook niet mee omhoog.** Een voorraadtik of een pincode-wijziging stuurt de
   rij zonder foto terug. Dat scheelt niet enkel tijd: omdat de foto's pas achteraf laden,
   zou de app anders een lege foto over de echte heen schrijven.
6. **Niet vijftien keer wegschrijven.** Tijdens het laden wordt de offline kopie één keer
   op het einde bewaard in plaats van na elke tabel.

Daarbovenop: de service worker serveert `js`, afbeeldingen en het manifest nu meteen uit de
bewaarde kopie en ververst op de achtergrond (`supabase.min.js` alleen al is ruim 200 kB en
verandert bijna nooit). **Pagina's** blijven netwerk-eerst, zodat je nooit met oude code
werkt — maar met een limiet van 1,5 seconden: daarna verschijnt de bewaarde versie en haalt
de app zichzelf even later stil bij. Vroeger keek je op een trage wifi naar een leeg scherm
tot het verzoek klaar was.

**De database zelf gaat nooit via die bewaarde kopie** (sinds v9.48). Tot dan viel ook elk
verzoek aan Supabase onder "bewaarde versie eerst". Wie een lijst ophaalde, kreeg de stand
van de vorige keer, en pas bij de keer daarna de echte. Dat gaf drie rare dingen:

- een wijziging van een ander toestel kwam niet op je scherm tot je de pagina herlaadde;
- iets wat je verwijderde, kwam terug, en je moest het nog eens verwijderen;
- vlak vóór het bewaren van de instellingen (vragenlijst, tellers) haalt de app de laatste
  stand op om niets van een ander toestel te overschrijven. Ook dát kwam uit de oude kopie,
  waardoor een teller toch kon terugspringen.

Enkel de bestanden in de opslag (manuals) komen nog uit de bewaarde kopie, zodat ze ook
offline open gaan. Zonder internet gebruikt de app haar eigen offline kopie, en daarvoor is
de cache van de service worker niet nodig. `tests/test-serviceworker.js` bewaakt dit.

> Meer in de database steken maakt het dus **niet** sneller — de database zit aan de andere
> kant van de wifi en dát is het trage stuk. Sneller worden we door minder op te halen en
> meer op het toestel te houden.

De pagina's zetten ook alvast de verbinding met de database op (`preconnect`), zodat de
eerste zoekopdracht niet meer op de DNS- en beveiligingshanddruk hoeft te wachten.

## Mappenstructuur

In één oogopslag:

```
bazar-bizarre/
├─ index.html               → stuurt de kale link door naar entertainment.html
├─ entertainment.html       → DE STARTPAGINA met de kaarten
├─ bazar-bizarre-spel.html  → de spelleider-app
├─ manifest.json  sw.js  manuals.json  CNAME
├─ paginas/                 → alle andere schermen, één bestand per kaart
├─ css/                     → app.css: het volledige uiterlijk
├─ js/                      → de programmacode
├─ assets/  deals/  manuals/ → afbeeldingen, deal-plaatjes, PDF's/video's
├─ docs/                    → naslag voor jou (SQL, plannen, stappenplannen)
├─ tests/                   → controles op de opslag
└─ _bron/                   → werkmateriaal, gaat NIET online
```

**Hoofdmap — enkel wat mensen rechtstreeks openen (deze moeten hier blijven staan):**
- `index.html` — stuurt de kale link automatisch door naar `entertainment.html`
- `entertainment.html` — de startpagina met de kaarten (staat in `manifest.json` en op
  ieders startscherm — dit bestand mag dus nooit verhuizen)
- `bazar-bizarre-spel.html` — de spelleider-app zelf
- `manifest.json` — maakt de app installeerbaar
- `sw.js` — laat de app offline werken
- `manuals.json` — inhoudsopgave voor "Online manuals"

**`paginas/` — elke kaart op de startpagina is één eigen bestand** (sinds v4.0; daarvoor
zat alles in `entertainment.html`, sinds v4.6 staan ze samen in deze map). Wil je iets
aanpassen aan een onderdeel, dan open je gewoon dat ene bestand — de rest blijft ongemoeid:

| Kaart | Bestand |
|---|---|
| Halloween (volwassentocht The Outbreak) — staat uit, zie `UIT_SEIZOEN` | `paginas/halloween.html` — tekent enkel; de inhoud staat in `js/halloween-data.js` (zones, techniek, checklist) en `js/halloween-bron.js` (planning + scripts, gegenereerd uit de Drive-documenten, foto's in `assets/halloween/`) |
| Inventaris lijst BB | `paginas/inventaris.html` |
| Besteloverzicht | `paginas/bestellingen.html` |
| Projecten | `paginas/projecten.html` |
| Techniek | `paginas/techniek.html` (techniekers en admins; kapot melden kan iedereen) |
| Ratings | `paginas/ratings.html` (+ `ratings-vergelijk.html`, en `ratings-persoonlijk.html`: je eigen ratings, of als Admin/Parkcoach die van iedereen) |
| Checklists | `paginas/checklists.html` |
| Contacten | `paginas/contacten.html` |
| Logboek | `paginas/logboek.html` |
| Mijn werkuren | `paginas/werkuren.html` (vaste mdw + admin) |
| Online manuals | `paginas/manuals.html` |
| Instellingen | `paginas/instellingen.html` |
| Activiteit | `paginas/activiteit.html` (admin of vaste mdw) |
| Systeem | `paginas/systeem.html` (enkel admin) |

Omdat die pagina's één map dieper staan, verwijzen ze met `../` naar de gedeelde
bestanden (`../css/app.css`, `../js/kern.js`, `../entertainment.html`). Onderling
verwijzen ze gewoon naar elkaar (`contacten.html`). In de programmacode doet
`bbUrl('paginas/inventaris.html')` dat rekenwerk automatisch, zodat dezelfde code
werkt vanaf de startpagina én vanuit `paginas/`.

**`css/` — de vormgeving:**
- `app.css` — het volledige uiterlijk, gedeeld door álle pagina's hierboven.
  Eén kleur aanpassen past dus meteen overal.

**`js/` — de programmacode:**
- `kern.js` — wat elke pagina nodig heeft: inloggen met pincode, het donkere thema,
  foto's/camera, de gedeelde instellingen en de "wacht op internet"-melding. Ook het
  versienummer van de app (`APP_VERSION`) staat hier.
- `inventaris.js` — de gedeelde motor: opslag, synchronisatie met Supabase, offline-wachtrij.
  Alle pagina's gebruiken deze (via `BBInv`).
- `zoek.js` — het vergrootglas in de balk dat over alle categorieën tegelijk zoekt
- `inventaris-data.js` — de startlijst met prijzen
- `projecten.js` — alles wat de projectenpagina doet
- `ratings.js` / `ratings-vergelijk.js` — de gastbeoordelingen
- `uur24.js` — elk uurveld (Mijn werkuren, Projecten) is een tekstveld dat zelf `uu:mm` maakt, altijd in 24 uur. Een gewoon tijdveld volgt de taal van het toestel en toont dan AM/PM
- `ratings-persoonlijk.js` + `rooster.js` — de persoonlijke ratings: de rooster-PDF inlezen en de ratings koppelen aan wie op de shift stond
- `techniek.js` + `techniek-melden.js` — Techniek (licht en geluid) en het venster "Kapot melden"; de gegevens in `inventaris.js` (blok TECHNIEK); `qrcode.js` maakt de QR-stickers
- `supabase.min.js` — de database-bibliotheek

Elke pagina laadt de scripts in deze volgorde en vult daarna zelf `window.bbStart`
(tekenen bij het openen) en `window.bbOnChange` (opnieuw tekenen als een collega iets
wijzigt) in:

```
supabase.min.js → inventaris-data.js → inventaris.js → kern.js → eigen script
```

**`docs/` — naslag voor jou, niet nodig voor de site:**
- `projecten-supabase.sql` — eenmalig uit te voeren in Supabase
- `finalevraag-kolom.sql` — voegt de kolom `finalevraag` toe aan de tabel `formulieren`
- `werkuren-supabase.sql` — maakt de tabel `werkuren` aan voor "Mijn werkuren"
- `PROJECTEN-PLAN.md` — het plan en de gemaakte keuzes achter Projecten
- `STAPPENPLAN.md` — de checklist: beveiligen, naam kiezen, eigen domeinnaam
- `BEVEILIGING.md` — de database op slot zetten met een gedeelde toegangscode
- `beveiliging-supabase.sql` — hoort bij bovenstaande; `beveiliging-terugdraaien.sql` is de noodknop
- `EIGEN-DOMEIN.md` — van het github.io-adres naar een eigen domeinnaam
- `MELDINGEN.md` — elke ochtend een mailtje als er iets opvalt in het activiteitenlogboek
- `meldingen-supabase.sql` — hoort bij bovenstaande; eenmalig uit te voeren in Supabase

**`tests/` — controles op de opslag** (zie `tests/LEESMIJ.md`); handig na een wijziging.

**Mappen met bestanden:**
- `assets/` — alle afbeeldingen/iconen: `logo-cp.png`, `logo-cp-full.png`,
  `Logo_kleine_tekst.png`, `icon-192.png`, `icon-512.png`
- `deals/` — de 30 deal-plaatjes (Ronde 1)
- `manuals/` — PDF's/video's voor "Online manuals" (zie `manuals/LEESMIJ.md`)

Verplaats of hernoem je een bestand uit `js/` of `css/`, pas dan ook de
`<script src="…">`- en `<link rel="stylesheet">`-regels in álle HTML-pagina's én de lijst
`ASSETS` in `sw.js` aan — anders breekt de site of werkt hij niet meer offline. Maak je
een nieuwe pagina, zet die er dan ook bij in `ASSETS`.

**Een nieuwe pagina toevoegen** gaat zo:
1. Kopieer een bestaande pagina uit `paginas/` (bv. `contacten.html`) als vertrekpunt.
2. Pas de titel in de balk aan en zet je eigen inhoud in het blok `view paginainhoud`.
3. Vul onderaan `window.bbStart` (tekenen bij het openen) en eventueel `window.bbOnChange`
   (opnieuw tekenen als een collega iets wijzigt) in.
4. Voeg een kaart toe in `entertainment.html` met `href="paginas/jouwpagina.html"`.
5. Zet het bestand in de lijst `ASSETS` in `sw.js` en verhoog daar het versienummer.

**`_bron/` (werkmateriaal — blijft lokaal, gaat NIET online):**
- `_process.ps1` — script dat de deal-plaatjes bijsnijdt en roteert
- `_deals_backup/` — originele deal-plaatjes (de bron)
- `deals-check.png` — controle-montage van alle deals
- `deals-vel.pdf` — print-vel
- `Logo_grote_tekst.png` — extra logo-variant (ongebruikt)

---

## Online (GitHub Pages)

De site staat live op **https://oomsmatthew-arch.github.io/bazar-bizarre/** — die link deel je,
iedereen kan hem openen op tablet of telefoon.

Publiceren gebeurt via **GitHub Desktop**: commit je wijzigingen en klik **Push origin**.
Ongeveer een minuut later staat de nieuwe versie online. Verhoog daarbij ook het versienummer
in `sw.js`, anders blijven tablets de oude versie tonen.

Zodra een toestel merkt dat er een nieuwe versie is, verschijnt onderaan een balk
**🔄 Nieuwe versie — tik om bij te werken**. Tik je er niet op, dan werkt de app zichzelf bij
zodra hij een paar minuten niet gebruikt wordt. Meteen nakijken kan ook: tik onderaan op
**Klaar voor offline · v…**. (De spelpagina doet dit niet, zodat een spel nooit onderbroken wordt.)

Een eigen domeinnaam in plaats van het github.io-adres? Zie `docs/EIGEN-DOMEIN.md`.

> **Let op — de gegevens staan open.** Iedereen die de link heeft, kan momenteel bij de
> volledige inventaris en alle projecten. De pincodes in de app houden dat niet tegen.
> `docs/BEVEILIGING.md` legt uit hoe je dat afsluit met één gedeelde toegangscode.

---

## Als app op het startscherm zetten

**Op iPad / iPhone (Safari):**
1. Open de link in **Safari**.
2. Tik op het deel-icoon (vierkantje met pijl omhoog).
3. Kies **"Zet op beginscherm"** → **Voeg toe**.
Het icoontje verschijnt; de app opent schermvullend, zonder browserbalk.

**Op Android (Chrome):**
1. Open de link in **Chrome**.
2. Tik op de drie puntjes rechtsboven.
3. Kies **"App installeren"** of **"Toevoegen aan startscherm"**.

---

## Iets aanpassen?
- **Super Deals-namen, tracks of gewichten** wijzigen: dat staat bovenin `bazar-bizarre-spel.html`
  in de lijsten `SUPERDEALS`, `TRACKS` en de gewichten-berekening. Vraag gerust of ik
  het voor je aanpas — dan hoef je niet in de code te duiken.
- **Deal-plaatjes opnieuw maken**: leg nieuwe originelen in `_bron/_deals_backup/` en
  draai `_bron/_process.ps1`. De bewerkte plaatjes komen vanzelf in `deals/` terecht.
- Na een wijziging verhoog je best het versienummer in `sw.js` (bv. v1 → v2) zodat
  tablets de nieuwe versie ophalen.

Veel speelplezier met Bazar Bizarre!
