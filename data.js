// OBSAH APLIKACE — tady se přidávají nová témata a fráze.
// Každá fráze: cz = česky, en = anglicky, s = (nepovinné) scénka, ve které se fráze hodí.
const ANGLICTINA = [
 {id:"hry", nazev:"Hraní her", ikona:"🎮", fraze:[
  {cz:"Pojď si zahrát!", en:"Let's play!", s:"Chceš, aby si s tebou kamarád zahrál."},
  {cz:"Jsi na řadě.", en:"It's your turn.", s:"Hrajete deskovku a ty jsi právě dohrál(a)."},
  {cz:"Já jsem na řadě!", en:"It's my turn!"},
  {cz:"Počkej na mě!", en:"Wait for me!", s:"Kamarád ve hře běží napřed a ty nestíháš."},
  {cz:"To bylo těsný!", en:"That was close!"},
  {cz:"Vyhráli jsme!", en:"We won!"},
  {cz:"Prohráli jsme.", en:"We lost."},
  {cz:"Ještě jednou?", en:"One more time?", s:"Hra skončila a chceš hrát znovu."},
  {cz:"Pomoz mi!", en:"Help me!"},
  {cz:"Už jdu!", en:"I'm coming!"},
  {cz:"Dobrá hra!", en:"Good game!", s:"Hra skončila a chceš být fér k soupeři."},
  {cz:"Kde jsi?", en:"Where are you?"}
 ]},
 {id:"hriste", nazev:"Hřiště a sport", ikona:"⚽", fraze:[
  {cz:"Přihraj mi!", en:"Pass it to me!", s:"Hrajete fotbal a ty jsi úplně volný(á)."},
  {cz:"Můžu hrát s vámi?", en:"Can I play with you?", s:"Na hřišti hrají děti, které neznáš."},
  {cz:"Kdo chce hrát na honičku?", en:"Who wants to play tag?"},
  {cz:"To se nepočítá!", en:"That doesn't count!"},
  {cz:"Jsi rychlý!", en:"You're fast!"},
  {cz:"Pozor!", en:"Watch out!", s:"Na kamaráda letí míč a on ho nevidí."},
  {cz:"Jsem unavený.", en:"I'm tired."},
  {cz:"Dáme si pauzu.", en:"Let's take a break."},
  {cz:"Jsi v mém týmu.", en:"You're on my team."},
  {cz:"Promiň, moje chyba.", en:"Sorry, my bad.", s:"Omylem jsi kopl(a) míč do auta."},
  {cz:"Super!", en:"Awesome!"},
  {cz:"Gól!", en:"Goal!"}
 ]},
 {id:"skola", nazev:"Ve škole", ikona:"🏫", fraze:[
  {cz:"Můžu si půjčit tužku?", en:"Can I borrow a pencil?", s:"Zapomněl(a) jsi penál."},
  {cz:"Nerozumím.", en:"I don't understand."},
  {cz:"Můžete to zopakovat, prosím?", en:"Can you say that again, please?", s:"Učitelka mluvila moc rychle."},
  {cz:"Můžu jít na záchod?", en:"Can I go to the toilet, please?"},
  {cz:"Zapomněl(a) jsem úkol.", en:"I forgot my homework."},
  {cz:"Co máme za úkol?", en:"What's the homework?"},
  {cz:"Jak se to řekne anglicky?", en:"How do you say it in English?"},
  {cz:"Hotovo!", en:"I'm done!"},
  {cz:"Můžu si sednout vedle tebe?", en:"Can I sit next to you?"},
  {cz:"Mám hlad.", en:"I'm hungry."},
  {cz:"Kolik je hodin?", en:"What time is it?"},
  {cz:"Uvidíme se zítra!", en:"See you tomorrow!"}
 ]},
 {id:"obchod", nazev:"Obchod a dovolená", ikona:"🍦", fraze:[
  {cz:"Jednu zmrzlinu, prosím.", en:"One ice cream, please.", s:"Na dovolené stojíš u stánku se zmrzlinou."},
  {cz:"Kolik to stojí?", en:"How much is it?"},
  {cz:"Kde je záchod?", en:"Where is the toilet?", s:"Jste v restauraci v cizině a ty nutně musíš."},
  {cz:"Můžu dostat vodu, prosím?", en:"Can I have some water, please?"},
  {cz:"Čokoládovou, prosím.", en:"Chocolate, please."},
  {cz:"Děkuju, na shledanou!", en:"Thank you, goodbye!"},
  {cz:"Ztratil(a) jsem se.", en:"I'm lost.", s:"Nevidíš rodiče a nevíš, kde jsi."},
  {cz:"Nemůžu najít rodiče.", en:"I can't find my parents."},
  {cz:"To je moc drahé.", en:"It's too expensive."},
  {cz:"Můžu to zkusit?", en:"Can I try it?"},
  {cz:"Mluvíte česky?", en:"Do you speak Czech?"},
  {cz:"Je to výborné!", en:"It's delicious!"}
 ]},
 {id:"kamaradi", nazev:"Kamarádi a online", ikona:"💬", fraze:[
  {cz:"Chceš být můj kamarád?", en:"Do you want to be friends?", s:"Na táboře potkáš kluka nebo holku z Anglie."},
  {cz:"Přidáš si mě?", en:"Can you add me?", s:"Ve hře jsi potkal(a) dobrého spoluhráče."},
  {cz:"Jakou máš přezdívku?", en:"What's your username?"},
  {cz:"To je cool!", en:"That's cool!"},
  {cz:"To snad ne!", en:"No way!"},
  {cz:"Dělám si srandu.", en:"Just kidding."},
  {cz:"Musím jít.", en:"I have to go.", s:"Mamka volá na večeři."},
  {cz:"Zatím ahoj!", en:"See you later!"},
  {cz:"Co děláš?", en:"What are you doing?"},
  {cz:"Já taky!", en:"Me too!"},
  {cz:"Souhlasím.", en:"I agree."},
  {cz:"Neboj, to zvládneš!", en:"Don't worry, you can do it!"}
 ]},
 {id:"pocity", nazev:"Jak se cítím", ikona:"😊", fraze:[
  {cz:"Mám radost.", en:"I'm happy."},
  {cz:"Jsem smutný.", en:"I'm sad."},
  {cz:"Bojím se.", en:"I'm scared."},
  {cz:"Nudím se.", en:"I'm bored."},
  {cz:"Zlobím se.", en:"I'm angry."},
  {cz:"Je mi zima.", en:"I'm cold."},
  {cz:"Je mi horko.", en:"I'm hot."},
  {cz:"Bolí mě bříško.", en:"My tummy hurts."},
  {cz:"Jsem v pohodě.", en:"I'm OK."},
  {cz:"Moc se těším!", en:"I'm so excited!"},
  {cz:"Promiň.", en:"I'm sorry."},
  {cz:"Mám tě rád(a).", en:"I love you."}
 ]}
];

// SLOVÍČKA ZE ŠKOLY — sem se vkládají slovíčka, která se děti zrovna učí (nadiktovaná rodičem).
// Stejný tvar jako výše, jen bez scének. Příklad:
// {id:"lekce1", nazev:"Škola – lekce 1", ikona:"📚", fraze:[ {cz:"pes", en:"dog"}, {cz:"kočka", en:"cat"} ]},
const SLOVICKA = [
];

// ČEŠTINA a další předměty — kvízové otázky: q = otázka, a = správně, spatne = špatné možnosti.
const CESTINA = [
 {id:"vyj-b", nazev:"Vyjmenovaná slova po B", ikona:"🅱️", otazky:[
  {q:"Doplň i/y: b_dlet", a:"y", spatne:["i"]},
  {q:"Doplň i/y: ob_vatel", a:"y", spatne:["i"]},
  {q:"Doplň i/y: b_strý", a:"y", spatne:["i"]},
  {q:"Doplň i/y: b_lina", a:"y", spatne:["i"]},
  {q:"Doplň i/y: kob_la", a:"y", spatne:["i"]},
  {q:"Doplň í/ý: b_k", a:"ý", spatne:["í"]},
  {q:"Doplň i/y: náb_tek", a:"y", spatne:["i"]},
  {q:"Doplň i/y: dob_tek", a:"y", spatne:["i"]},
  {q:"Doplň i/y: ob_čej", a:"y", spatne:["i"]},
  {q:"Doplň í/ý: b_lý", a:"í", spatne:["ý"]},
  {q:"Doplň i/y: b_tva", a:"i", spatne:["y"]},
  {q:"Doplň i/y: ob_lí", a:"i", spatne:["y"]},
  {q:"Doplň i/y: b_č", a:"i", spatne:["y"]},
  {q:"Doplň i/y: Doma máme nový b_t.", a:"y", spatne:["i"]},
  {q:"Doplň í/ý: Psa nikdo nesmí b_t.", a:"í", spatne:["ý"]}
 ]}
];

// PŘEDMĚTY A OKRUHY — co předmět, to karta; okruhy se v předmětu zaškrtávají.
const PREDMETY = [
 {id:"aj", nazev:"Angličtina", ikona:"🇬🇧", okruhy:[
  ...ANGLICTINA.map(t => ({...t, typ:"fraze"})),
  ...SLOVICKA.map(t => ({...t, typ:"fraze", skola:true}))
 ]},
 {id:"mat", nazev:"Matematika", ikona:"🧮", rozsah:true, okruhy:[
  {id:"scitani", nazev:"Sčítání", ikona:"➕", typ:"op", op:"+"},
  {id:"odcitani", nazev:"Odčítání", ikona:"➖", typ:"op", op:"−"},
  {id:"nasobeni", nazev:"Násobení", ikona:"✖️", typ:"op", op:"×"},
  {id:"deleni", nazev:"Dělení", ikona:"➗", typ:"op", op:":"},
  {id:"slovni", nazev:"Slovní úlohy ze života", ikona:"📖", typ:"slovni"}
 ]},
 {id:"cj", nazev:"Čeština", ikona:"✏️", okruhy:CESTINA.map(t => ({...t, typ:"kviz"}))}
];

// Zvířátka do sbírky — jedno se odemkne za každých 20 hvězd.
const SBIRKA = ["🐶","🐱","🐰","🦊","🐻","🐼","🐨","🐯","🦁","🐮","🐷","🐸","🐵","🐧","🐦","🦉","🦄","🐝","🦋","🐢","🐙","🦀","🐬","🐳","🦈","🦒","🐘","🦔","🦥","🐉"];

const ODZNAKY = [
 {id:"prvni", ikona:"🎉", nazev:"První lekce", popis:"Dokonči první lekci"},
 {id:"perfekt", ikona:"💯", nazev:"Bez chyby", popis:"Lekce úplně bez chyby"},
 {id:"serie3", ikona:"🔥", nazev:"3 dny v řadě", popis:"Uč se 3 dny za sebou"},
 {id:"serie7", ikona:"🌟", nazev:"Celý týden", popis:"Uč se 7 dní za sebou"},
 {id:"lekce10", ikona:"🏅", nazev:"Pilná včelka", popis:"Dokonči 10 lekcí"},
 {id:"hvezdy100", ikona:"⭐", nazev:"Sto hvězd", popis:"Nasbírej 100 hvězd"},
 {id:"anglictinar", ikona:"🇬🇧", nazev:"Angličtinář", popis:"Zahraj si všechna anglická témata"},
 {id:"pocitar", ikona:"🧮", nazev:"Počtář", popis:"5 lekcí matematiky"},
 {id:"opravar", ikona:"🔁", nazev:"Opravář chyb", popis:"Oprav svoje chyby v opakování"}
];
