// ČTENÍ S POROZUMĚNÍM — příběhy s otázkami.
// Každý příběh: id, nazev, ikona, skupina (= okruh, např. "Vánoce"), den (nepovinné, mezinárodní den),
// text = pole odstavců, otazky = {q, a (správně), spatne: [2 špatné]}. Možnosti se v aplikaci zamíchají.
// Příběhy jsou o různých dětech (Cyril, Anička, Ema, Tomáš…). V Vánocích jen Ježíšek, ne Santa.
const CTENI = [
 // ---------- Vánoce ----------
 {id:"pr-vanoce-babicka", skupina:"Vánoce", nazev:"Vánoce u babičky v Čechách", ikona:"🎄", text:[
  "Před Vánoci letí Cyril s mámou a tátou do Čech. Let trvá dlouho, skoro celou noc. Cyril se dívá z okénka na mraky a pak usne. Na letišti na ně čeká babička. Má červenou čepici a obrovskou radost. V Čechách je mnohem větší zima než doma. Na chodníku leží sníh a z pusy jde pára. Babička bydlí v malém domku na kraji vesnice. V kuchyni to voní vanilkou a skořicí, protože babička peče cukroví. Cyril si umyje ruce a jde jí pomáhat. Vykrajuje z těsta hvězdičky, srdíčka a měsíčky. Pár hvězdiček se mu trochu spálí, ale babička se jen směje.",
  "Pak přijde Štědrý den. Ráno babička řekne: „Kdo nebude celý den jíst, uvidí večer zlaté prasátko.“ Cyril to chce zkusit. Vydrží ale jen do oběda, protože má strašný hlad. Odpoledne zdobí s tátou stromeček a na špičku dají zlatou hvězdu. Večer se celá rodina sejde u stolu. Je tam rybí polévka, kapr a bramborový salát. Babička dá každému pod talíř šupinu z kapra. „Šupina nosí štěstí a peníze,“ vysvětluje. Po večeři rozkrojí jablko napříč. Uvnitř je hvězdička z jadérek. „To znamená, že budeme celý rok zdraví,“ usměje se babička. Potom pouštějí v míse s vodou lodičky z ořechových skořápek se svíčkou. Cyrilova lodička pluje nejdéle. Najednou zazvoní zvoneček. „Ježíšek už byl!“ volá máma. Cyril běží ke stromečku. Leží pod ním spousta dárků. Rozbalí ten největší. Jsou to dřevěné sáňky. Zítra s nimi pojede s babičkou z kopce."
 ], otazky:[
  {q:"Jak dlouho trvá let?", a:"skoro celou noc", spatne:["chvilku","celý týden"]},
  {q:"Čím voní babiččina kuchyně?", a:"vanilkou a skořicí", spatne:["rybou","čokoládou"]},
  {q:"Proč Cyril nevydržel celý den nejíst?", a:"měl strašný hlad", spatne:["nechtěl vidět prasátko","snědl cukroví"]},
  {q:"Co dají na špičku stromečku?", a:"zlatou hvězdu", spatne:["anděla","zvoneček"]},
  {q:"Co dá babička pod talíř?", a:"šupinu z kapra", spatne:["minci","bonbon"]},
  {q:"Co znamená hvězdička v jablku?", a:"že budou celý rok zdraví", spatne:["že bude sněžit","že přijdou koledníci"]},
  {q:"Z čeho jsou lodičky?", a:"z ořechových skořápek", spatne:["z papíru","z jablka"]},
  {q:"Co dostal Cyril?", a:"dřevěné sáňky", spatne:["lyže","brusle"]}
 ]},
 {id:"pr-vanoce-jezisek", skupina:"Vánoce", nazev:"Jak se narodil Ježíšek", ikona:"⭐", text:[
  "Před dávnými lety žila v městečku Nazaret mladá žena Marie. Měla si vzít tesaře Josefa. Jednoho dne k Marii přišel anděl Gabriel. „Neboj se, Marie,“ řekl jí. „Narodí se ti syn a dáš mu jméno Ježíš.“ Marie se divila, ale měla velkou radost. Brzy potom poručil císař, že se všichni lidé musí nechat sepsat. Každý musel jít do města, odkud pocházel jeho rod. Josef a Marie se proto vydali na dlouhou cestu do Betléma. Marie jela na oslíkovi, protože už brzy měla mít miminko. Cesta trvala mnoho dní.",
  "Když konečně dorazili do Betléma, byla už noc. Městečko bylo plné lidí. Josef klepal na dveře všech hostinců, ale nikde nebylo volné místo. Nakonec jim jeden hostinský nabídl chlév, kde spala zvířata. Byl tam vůl a oslík a voněla tam sláma. Právě tam se té noci narodil malý Ježíšek. Marie ho zabalila do plenek a položila do jeslí na seno.",
  "Na nedalekých pastvinách hlídali pastýři ovce. Najednou se nad nimi rozzářilo světlo a objevil se anděl. „Nebojte se!“ řekl. „Nesu vám radostnou zprávu. V Betlémě se narodil Spasitel. Najdete ho v jeslích.“ Pastýři hned vstali a spěchali do Betléma. Našli Marii, Josefa i děťátko přesně tak, jak řekl anděl. Daleko na východě uviděli tři mudrci na nebi novou jasnou hvězdu. Vydali se za ní na dlouhou cestu. Hvězda je dovedla až k Ježíškovi. Mudrci se mu poklonili a dali mu dary: zlato, kadidlo a myrhu. Na památku té noci si o Vánocích dáváme dárky a na špičku stromečku dáváme hvězdu."
 ], otazky:[
  {q:"Jak se jmenovala Ježíškova maminka?", a:"Marie", spatne:["Anna","Eva"]},
  {q:"Kdo přišel Marii říct, že bude mít syna?", a:"anděl Gabriel", spatne:["císař","pastýř"]},
  {q:"Kam museli Josef a Marie jít?", a:"do Betléma", spatne:["do Nazaretu","k moři"]},
  {q:"Proč spali v chlévě?", a:"v hostincích nebylo volné místo", spatne:["chtěli být u zvířat","pršelo"]},
  {q:"Kam Marie položila Ježíška?", a:"do jeslí na seno", spatne:["do postýlky","do košíku"]},
  {q:"Co dovedlo mudrce k Ježíškovi?", a:"jasná hvězda", spatne:["pastýři","oslík"]},
  {q:"Jaké dary přinesli mudrci?", a:"zlato, kadidlo a myrhu", spatne:["hračky a sladkosti","jídlo a pití"]}
 ]},
 {id:"pr-vanoce-stromecek", skupina:"Vánoce", nazev:"Jak k nám přišel vánoční stromeček", ikona:"🎁", text:[
  "Je den před Štědrým dnem. Anička s babičkou zdobí stromeček. Anička drží v ruce lesklou skleněnou kouli. „Babi, měli stromeček vždycky všichni?“ zeptá se. Babička se usměje. „Kdepak. Stromeček k nám přišel z Německa. V Praze ho poprvé ozdobil pan Liebich, ředitel divadla. Bylo to v roce 1812, to je víc než dvě stě let.“ „A jak vypadal?“ ptá se Anička. „Úplně jinak než ten náš,“ říká babička. „Lidé tehdy neměli skleněné koule ani světýlka. Ozdoby si dělali sami. Na stromeček věšeli jablíčka, ořechy, perníčky a cukroví. Ořechy natírali zlatou a stříbrnou barvou, aby se leskly.“",
  "„Takže ozdoby se daly sníst?“ diví se Anička. „Ano. Děti je směly otrhat a sníst, když se stromeček odstrojoval na Tři krále. Chudé rodiny ale cukroví někdy schovaly, aby ho mohly pověsit i příští rok.“ Anička se zasměje: „To bych ho snědla hned!“ „Na vesnicích stromeček často nestál na zemi,“ pokračuje babička. „Visel u stropu nad stolem, a to špičkou dolů.“ „Vzhůru nohama?“ směje se Anička. „Přesně tak. Později na něm hořely opravdové svíčky. Skleněné koule přišly až mnohem později.“",
  "Pak babička vypráví ještě jeden příběh. „Před sto lety žil v Brně spisovatel Rudolf Těsnohlídek. Jednou v zimě šel s přáteli lesem a našel tam malé opuštěné děťátko. Byla mu velká zima. Zachránili ho a odnesli do tepla.“ „A co bylo dál?“ ptá se Anička. „Pan Těsnohlídek pak myslel na všechny děti, které jsou chudé nebo nemají rodinu. A tak v roce 1924 postavil v Brně na náměstí velký vánoční strom. Lidé pod ním dávali peníze do kasičky pro chudé a opuštěné děti. Za ty peníze se postavil domov pro děti.“ „To je hezké,“ řekne Anička potichu. „Proto i dnes stojí na náměstích velké stromy a pod nimi se často pomáhá dětem,“ dodá babička. Anička se podívá na svou skleněnou kouli. Pak si vezme z mísy jablíčko a perníček a pověsí je na stromeček taky. „Aby tu bylo trochu z té staré doby,“ usměje se."
 ], otazky:[
  {q:"Odkud k nám stromeček přišel?", a:"z Německa", spatne:["z Ameriky","z Afriky"]},
  {q:"Kdo ozdobil v Praze první stromeček?", a:"pan Liebich, ředitel divadla", spatne:["král","babička"]},
  {q:"Čím se stromeček dřív zdobil?", a:"jablíčky, ořechy, perníčky a cukrovím", spatne:["skleněnými koulemi","světýlky"]},
  {q:"Proč natírali ořechy zlatou a stříbrnou barvou?", a:"aby se leskly", spatne:["aby byly sladší","aby je nikdo nesnědl"]},
  {q:"Kdy směly děti ozdoby sníst?", a:"když se stromeček odstrojoval na Tři krále", spatne:["hned ráno","v létě"]},
  {q:"Jak visel stromeček na vesnici?", a:"u stropu špičkou dolů", spatne:["za oknem","na dveřích"]},
  {q:"Co našel pan Těsnohlídek v lese?", a:"malé opuštěné děťátko", spatne:["zajíce","vánoční strom"]},
  {q:"Na co se vybíraly peníze pod stromem na náměstí?", a:"pro chudé a opuštěné děti", spatne:["na nový stromeček","na ohňostroj"]}
 ]},

 // ---------- Superhrdinové ----------
 {id:"pr-hrdina-spiderman", skupina:"Superhrdinové", nazev:"Spider-Man a kotě na stromě", ikona:"🕷️", text:[
  "Je sobotní ráno a velké město se pomalu probouzí. Po ulicích jezdí auta a lidé spěchají do obchodů. Vysoko na střeše mrakodrapu sedí Spider-Man. Dívá se dolů a hlídá, jestli někdo nepotřebuje pomoc. Najednou uslyší tichý pláč. V parku pod velkým stromem stojí malá holčička se žlutou bundou a dvěma copánky. Spider-Man vystřelí pavučinu a houpe se z domu na dům. Za chvíli přistane vedle ní. „Ahoj, já jsem Spider-Man. Proč pláčeš?“ zeptá se. „Jmenuju se Ema,“ vzlykne holčička. „Moje kotě Micka vylezlo na strom a nemůže dolů!“",
  "Spider-Man se podívá nahoru. Na nejvyšší větvi sedí malé šedé kotě. Třese se a žalostně mňouká. Strom je opravdu vysoký a větve nahoře jsou tenké. Kdyby na ně vylezl velký člověk, mohly by se zlomit. Spider-Man chvíli přemýšlí. Pak vystřelí pavučinu na sousední dům a pomalu se po ní spustí dolů, až je přímo u kotěte. „Neboj se, Micko,“ řekne tiše. Kotě se nejdřív schová za větev. Pak ale opatrně udělá krok a skočí mu do náruče. Spider-Man ho přitiskne k sobě a slaní se až na zem.",
  "Micka hned skočí Emě do náruče a začne nahlas vrnět. „Děkuju ti, Spider-Mane! Jsi nejlepší!“ volá Ema. Kolem se mezitím sešli lidé a tleskají. Spider-Man jen zamává. „Kup jí zvoneček na obojek, ať vždycky víš, kde je,“ poradí Emě. Pak vystřelí pavučinu a zmizí mezi domy. Ema se usměje. Teď ví, že i malá pomoc může být velká pomoc."
 ], otazky:[
  {q:"Kde sedí Spider-Man na začátku?", a:"na střeše mrakodrapu", spatne:["v parku","v autobuse"]},
  {q:"Jak vypadá Ema?", a:"má žlutou bundu a dva copánky", spatne:["má červenou čepici","má brýle"]},
  {q:"Jak se jmenuje kotě?", a:"Micka", spatne:["Mourek","Líza"]},
  {q:"Proč Spider-Man nelezl po stromě?", a:"tenké větve by se mohly zlomit", spatne:["bál se výšky","neměl čas"]},
  {q:"Jak se Spider-Man dostal ke kotěti?", a:"spustil se po pavučině ze sousedního domu", spatne:["půjčil si žebřík","zavolal hasiče"]},
  {q:"Co dělali lidé kolem?", a:"tleskali", spatne:["zpívali","utíkali"]},
  {q:"Co Spider-Man Emě poradil?", a:"ať kotěti koupí zvoneček", spatne:["ať nechodí do parku","ať si pořídí psa"]}
 ]},
 {id:"pr-hrdina-hulk", skupina:"Superhrdinové", nazev:"Hulk a počítání do deseti", ikona:"💚", text:[
  "Bruce Banner je chytrý vědec. Má ale velké tajemství. Když se moc rozzlobí, promění se v obrovského zeleného Hulka. Hulk je nejsilnější na světě. Umí zvednout auto i obrovský balvan. Jednoho dne jde Bruce do parku. Na hřišti si hrají děti. Malý kluk Tomáš brečí, protože mu větší kluci vzali míč. Bruce se začne zlobit. Cítí, jak mu zelenají ruce. „Ne, teď ne,“ řekne si. Zhluboka se nadechne a počítá do deseti. Pomalu se uklidní. Pak klidně dojde ke klukům. „Ten míč patří Tomášovi. Vraťte mu ho, prosím,“ řekne. Kluci se zastydí a míč vrátí.",
  "Najednou se ozve rána. Na silnici u parku se srazila dvě auta. Z jednoho začne stoupat kouř a uvnitř zůstal řidič. Dveře se zasekly a nikdo je nedokáže otevřít. Teď je potřeba velká síla. Bruce se soustředí a nechá Hulka vyjít ven. Roste, zelená a trhá se mu košile. Hulk doběhne k autu a jednou rukou vytrhne zaseknuté dveře. Opatrně vytáhne řidiče a odnese ho do bezpečí. Za chvíli přijedou hasiči a auto uhasí. Řidič je v pořádku.",
  "Děti z hřiště Hulkovi tleskají. Hulk se usměje a pomalu se zase změní v Bruce. Tomáš k němu přiběhne. „Ty jsi byl ten Hulk?“ Bruce na něj mrkne. „Pamatuj si: síla je dobrá, když pomáhá. A když se zlobíš, napočítej do deseti.“"
 ], otazky:[
  {q:"Kdo je Bruce Banner?", a:"chytrý vědec", spatne:["hasič","učitel"]},
  {q:"Kdy se Bruce mění v Hulka?", a:"když se moc rozzlobí", spatne:["když spí","když jí"]},
  {q:"Proč Tomáš brečel?", a:"větší kluci mu vzali míč", spatne:["spadl z kola","ztratil se"]},
  {q:"Co udělal Bruce, aby se uklidnil?", a:"zhluboka se nadechl a počítal do deseti", spatne:["utekl","snědl sušenku"]},
  {q:"Co se stalo na silnici?", a:"srazila se dvě auta", spatne:["spadl strom","začalo sněžit"]},
  {q:"Jak Hulk zachránil řidiče?", a:"vytrhl zaseknuté dveře", spatne:["zavolal policii","odtáhl auto"]},
  {q:"Co Bruce Tomášovi poradil?", a:"ať napočítá do deseti, když se zlobí", spatne:["ať je silný","ať nechodí do parku"]}
 ]},
 {id:"pr-hrdina-batman", skupina:"Superhrdinové", nazev:"Batman a ukradený diamant", ikona:"🦇", text:[
  "V Gothamu je noc a ulice osvětlují jen lampy. Na střeše stojí Batman v černém plášti. Najednou se na nebi rozsvítí velký znak netopýra. To ho volá komisař Gordon. Batman nasedne do Batmobilu a jede na policii. „Někdo dnes ukradl z muzea Zlatý diamant,“ říká Gordon. „Zloděj nenechal žádné stopy.“ Batman jde do muzea a pozorně se rozhlíží. Na zemi najde malé mokré stopy. Vedle leží rybí šupina a černé peříčko. „Mokré stopy, ryba a peří,“ přemýšlí Batman. „To vypadá na Tučňáka!“ Tučňák je zloděj, který má rád ryby a deštníky. Batman ví, že se schovává ve starém rybářském skladu u přístavu.",
  "Potichu tam doplachtí na svém plášti jako netopýr. Uvnitř je tma a páchnou tam ryby. Tučňák sedí u stolu a obdivuje diamant. „Teď je můj!“ chechtá se. Batman seskočí ze stropu. Tučňák otevře deštník a chce utéct. Batman hodí batarang a vyrazí mu deštník z ruky. Tučňák uklouzne po mokré podlaze a spadne. Batman ho rychle sváže. Za chvíli přijede komisař Gordon s policisty. „Výborně, Batmane! Jak jsi věděl, že to byl on?“ Batman ukáže šupinu a peříčko. „Stopy vždycky něco řeknou. Stačí se pozorně dívat.“ Druhý den je Zlatý diamant zpátky v muzeu. Batman ale nikde není. Vrátil se do své jeskyně a odpočívá."
 ], otazky:[
  {q:"Jak volá komisař Gordon Batmana?", a:"znakem netopýra na nebi", spatne:["telefonem","dopisem"]},
  {q:"Co bylo ukradeno z muzea?", a:"Zlatý diamant", spatne:["obraz","koruna"]},
  {q:"Jaké stopy našel Batman?", a:"mokré stopy, rybí šupinu a peříčko", spatne:["otisky prstů","blátivé boty"]},
  {q:"Proč si Batman myslel, že zloděj je Tučňák?", a:"stopy k němu pasovaly – ryby a peří", spatne:["viděl ho","řekl mu to Gordon"]},
  {q:"Kde se Tučňák schovával?", a:"ve starém rybářském skladu u přístavu", spatne:["v jeskyni","v muzeu"]},
  {q:"Proč Tučňák upadl?", a:"uklouzl po mokré podlaze", spatne:["zakopl o krabici","Batman ho strčil"]},
  {q:"Co se z příběhu učíme?", a:"že stopy něco řeknou, když se pozorně díváme", spatne:["že deštník je užitečný","že v noci je tma"]}
 ]},
 {id:"pr-hrdina-minecraft", skupina:"Superhrdinové", nazev:"První noc v Minecraftu", ikona:"⛏️", text:[
  "Cyril dostal od táty svolení, že si může hodinu hrát Minecraft. Založí nový svět a objeví se na zelené louce u lesa. Kolem se pasou ovce a krávy. Cyril nemá vůbec nic, jen holé ruce. Ví ale, co má dělat. Nejdřív jde k nejbližšímu stromu. Bouchá do kmene tak dlouho, až z něj vypadne kus dřeva. Nasbírá dřevo z několika stromů. Vyrobí si z něj prkna a z prken pracovní stůl. Na pracovním stole si udělá dřevěný krumpáč. S krumpáčem jde ke skále a kope kámen. Při kopání najde i černé uhlí. Z kamene si vyrobí lepší krumpáč a meč.",
  "Pak si všimne, že slunce je už nízko nad lesem. „Musím si rychle postavit domek!“ řekne si. V Minecraftu je totiž noc nebezpečná. Ve tmě chodí zombie, kostlivci a creepeři. Cyril si najde místo u kopce. Postaví malý domek s kamennými zdmi a dřevěnou střechou. Udělá si dveře a malé okno. Z uhlí a klacíků vyrobí pochodně a dá je dovnitř, aby nebyla tma. Ještě mu chybí postel. Rychle běží k ovcím a získá od nich vlnu. Ze tří kusů vlny a tří prken vyrobí postel.",
  "Mezitím úplně zapadlo slunce. Venku se ozve sténání zombie. Pak Cyril uslyší tiché syčení: „Ssss…“ To je creeper! Cyril rychle zavře dveře. Creeper chvíli stojí venku, ale dovnitř se nedostane. Cyril si lehne do postele a noc rychle uteče. Ráno vysvitne slunce a zombie na slunci shoří. Cyril vyjde ven, protáhne se a vezme krumpáč. Dnes půjde do jeskyně hledat diamanty."
 ], otazky:[
  {q:"Jak dlouho smí Cyril hrát?", a:"hodinu", spatne:["celý den","deset minut"]},
  {q:"Co Cyril získá, když bouchá do stromu?", a:"dřevo", spatne:["kámen","uhlí"]},
  {q:"Co si vyrobí na pracovním stole jako první?", a:"dřevěný krumpáč", spatne:["meč","postel"]},
  {q:"Proč je v Minecraftu noc nebezpečná?", a:"ve tmě chodí zombie, kostlivci a creepeři", spatne:["protože prší","protože je zima"]},
  {q:"Z čeho vyrobí pochodně?", a:"z uhlí a klacíků", spatne:["z vlny","z kamene"]},
  {q:"Jak Cyril pozná, že je venku creeper?", a:"slyší syčení", spatne:["vidí ho oknem","creeper zaklepe"]},
  {q:"Co se ráno stane se zombie?", a:"shoří na slunci", spatne:["usnou","přijdou na návštěvu"]},
  {q:"Kam Cyril půjde ráno?", a:"do jeskyně hledat diamanty", spatne:["do vesnice","k moři"]}
 ]},

 // ---------- Mezinárodní dny ----------
 {id:"pr-den-postizeni", skupina:"Mezinárodní dny", den:"3. prosince – Mezinárodní den osob se zdravotním postižením", nazev:"Matěj a basketbal", ikona:"🏀", text:[
  "Do Tomášovy třídy přišel nový spolužák. Jmenuje se Matěj a jezdí na vozíku. Když byl malý, měl nehodu a od té doby nemůže chodit. První den se na něj všichni dívají a nikdo neví, co říct. Tomáš vidí, že Matěj nemůže dosáhnout na horní poličku se sešity. Chce mu pomoct, ale vzpomene si, co říkala máma: „Než někomu pomůžeš, nejdřív se zeptej.“ A tak se zeptá: „Můžu ti pomoct?“ Matěj se usměje. „Jo, díky. Podáš mi ten modrý sešit?“",
  "O velké přestávce jdou kluci na hřiště hrát basketbal. Matěj jede s nimi. „Ty chceš hrát taky?“ diví se jeden kluk. „Jasně,“ řekne Matěj. Vezme míč, chvíli míří a hodí. Míč proletí přímo košem! Pak se trefí znovu a znovu. „Jak to děláš?“ ptá se Tomáš. „Trénuju v klubu,“ vysvětlí Matěj. „Hrajeme basketbal na vozících. Já se zase nemusím bát, že mi někdo šlápne na nohu.“ Všichni se rozesmějí. Od té doby chtějí mít Matěje v týmu všichni.",
  "Odpoledne paní učitelka řekne: „Dnes je 3. prosince. Je to Mezinárodní den osob se zdravotním postižením.“ Vysvětlí dětem, že někdo nemůže chodit, někdo špatně vidí nebo neslyší. Nevidomým lidem pomáhá vodicí pes a bílá hůl. Neslyšící lidé si povídají znakovou řečí, tedy rukama. „Každý z nás něco umí a s něčím potřebuje pomoct,“ řekne paní učitelka. Tomáš se podívá na Matěje. Napadne ho, že u hlavního vchodu do školy jsou schody a Matěj musí jezdit zadním vchodem. Rampa by mu pomohla. Hned to paní učitelce řekne. Ta se usměje: „To je skvělý nápad. Napíšeme to panu řediteli.“"
 ], otazky:[
  {q:"Proč Matěj jezdí na vozíku?", a:"měl nehodu a nemůže chodit", spatne:["bolí ho noha","je unavený"]},
  {q:"Co Tomáš udělal, než Matějovi pomohl?", a:"zeptal se ho, jestli může pomoct", spatne:["zavolal paní učitelku","nic, hned mu vzal tašku"]},
  {q:"Co Tomáš Matějovi podal?", a:"modrý sešit", spatne:["míč","penál"]},
  {q:"Jaký sport hraje Matěj v klubu?", a:"basketbal na vozících", spatne:["fotbal","hokej"]},
  {q:"Čím pomáhá nevidomým lidem vodicí pes?", a:"vodí je, aby se nemuseli bát chodit ven", spatne:["čte jim knížky","hlídá jim dům"]},
  {q:"Jak si povídají neslyšící lidé?", a:"znakovou řečí, rukama", spatne:["jen pískáním","nepovídají si vůbec"]},
  {q:"Jaký nápad měl Tomáš?", a:"postavit u hlavního vchodu rampu", spatne:["koupit nový míč","postavit nové hřiště"]}
 ]},
 {id:"pr-den-hory", skupina:"Mezinárodní dny", den:"11. prosince – Mezinárodní den hor", nazev:"Ema na Sněžce", ikona:"🏔️", text:[
  "Ema jede s tátou na víkend do Krkonoš. Ráno se vydají na Sněžku. Je to nejvyšší hora v Česku a měří 1603 metrů. Nahoru jedou lanovkou, protože v zimě je cesta pěšky moc dlouhá a fouká silný vítr. Ema se dívá z kabinky dolů. Stromy pod nimi jsou úplně bílé od sněhu. Čím jsou výš, tím jsou stromy menší. Nahoře už rostou jen nízké keříky borovice kleče. „Tady nahoře je moc zima a vítr, takže velké stromy tu nevyrostou,“ vysvětluje táta.",
  "Na vrcholu se Ema pevně drží tátovy ruky, protože vítr skoro shazuje čepici. Je odtud vidět strašně daleko. „Tati, je Sněžka nejvyšší hora na světě?“ ptá se Ema. Táta se zasměje. „Kdepak. Nejvyšší hora na světě je Mount Everest. Měří skoro devět tisíc metrů, to je víc než pět Sněžek na sobě.“ Ema kulí oči. Pak táta ukáže dolů do údolí. „Tady v Krkonoších pramení řeka Labe. Z hor teče voda do potoků a řek. Proto se horám říká vodárny světa. Pijí z nich lidé, zvířata i rostliny.“",
  "Cestou dolů potkají paní, která sbírá ze sněhu papírky a plechovku. „Proč to dělá?“ ptá se Ema. „Hory jsou krásné, ale citlivé. Rostliny tu rostou pomalu a odpadky by tu ležely moc dlouho,“ řekne táta. „Proto si všechno, co si přineseme, zase odneseme.“ Ema hned zkontroluje kapsy a obal od sušenky si schová do batohu. Večer na chatě táta řekne: „Víš, že 11. prosince je Mezinárodní den hor? Lidé si ten den připomínají, jak jsou hory důležité.“ Ema se usměje. „Tak to jsme ho oslavili tím nejlepším způsobem. Byli jsme na horách!“"
 ], otazky:[
  {q:"Jak vysoká je Sněžka?", a:"1603 metrů", spatne:["100 metrů","9000 metrů"]},
  {q:"Jak se Ema s tátou dostali nahoru?", a:"lanovkou", spatne:["pěšky","autem"]},
  {q:"Proč nahoře nerostou velké stromy?", a:"je tam moc zima a vítr", spatne:["někdo je vykácel","nikdo je nezasadil"]},
  {q:"Která hora je nejvyšší na světě?", a:"Mount Everest", spatne:["Sněžka","Říp"]},
  {q:"Která řeka pramení v Krkonoších?", a:"Labe", spatne:["Vltava","Dunaj"]},
  {q:"Proč se horám říká vodárny světa?", a:"z hor teče voda do potoků a řek", spatne:["stojí na nich vodárna","je na nich hodně bazénů"]},
  {q:"Co udělala Ema s obalem od sušenky?", a:"schovala si ho do batohu", spatne:["zahodila ho do sněhu","dala ho paní"]},
  {q:"Kdy je Mezinárodní den hor?", a:"11. prosince", spatne:["24. prosince","1. ledna"]}
 ]}
];
