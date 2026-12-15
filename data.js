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
 ]},
 {id:"halloween", nazev:"Halloween", ikona:"🎃", fraze:[
  {cz:"Halloween", en:"Halloween"},
  {cz:"duch", en:"ghost"},
  {cz:"upír", en:"vampire"},
  {cz:"rakev", en:"coffin"},
  {cz:"krev", en:"blood"},
  {cz:"čarodějnice", en:"witch"},
  {cz:"dýně", en:"pumpkin"},
  {cz:"netopýr", en:"bat"},
  {cz:"kostlivec", en:"skeleton"},
  {cz:"mumie", en:"mummy"},
  {cz:"pavučina", en:"spider web"},
  {cz:"strašidelný pavouk", en:"scary spider"},
  {cz:"strašidelný dům", en:"haunted house"},
  {cz:"kostým", en:"costume"},
  {cz:"bonbony", en:"sweets"},
  {cz:"Koledu, nebo vám něco provedeme!", en:"Trick or treat!", s:"Na Halloween zazvoníš u sousedů a chceš bonbony."},
  {cz:"Šťastný Halloween!", en:"Happy Halloween!"},
  {cz:"Bú!", en:"Boo!", s:"Chceš kamaráda vylekat."},
  {cz:"To je strašidelné!", en:"That's scary!"},
  {cz:"Za co jsi převlečený?", en:"What are you dressed as?", s:"Kamarád přišel v kostýmu a nepoznáš, kdo to je."},
  {cz:"Jsem upír.", en:"I'm a vampire."},
  {cz:"Na Halloween nosím kostým.", en:"I wear a costume on Halloween."},
  {cz:"Vidím ducha!", en:"I can see a ghost!"},
  {cz:"Nebojím se duchů.", en:"I'm not scared of ghosts.", s:"Kamarád tě straší, ale ty jsi statečný(á)."},
  {cz:"V tom domě straší.", en:"That house is haunted."},
  {cz:"Upír spí v rakvi.", en:"The vampire sleeps in a coffin."},
  {cz:"Upír pije krev.", en:"The vampire drinks blood."},
  {cz:"Čarodějnice létá na koštěti.", en:"The witch flies on a broom."},
  {cz:"Vyřezáváme dýni.", en:"We are carving a pumpkin."},
  {cz:"Netopýři létají v noci.", en:"Bats fly at night."},
  {cz:"Kostlivec tancuje.", en:"The skeleton is dancing."},
  {cz:"Mumie se probudila!", en:"The mummy woke up!"},
  {cz:"Na zdi je velký pavouk.", en:"There is a big spider on the wall."},
  {cz:"Pavouk dělá pavučinu.", en:"The spider is making a web."},
  {cz:"Pojďme koledovat!", en:"Let's go trick-or-treating!", s:"Je Halloween a máte kostýmy."},
  {cz:"Můžu dostat bonbon, prosím?", en:"Can I have a sweet, please?"},
  {cz:"Mám plný pytel bonbonů.", en:"I have a bag full of sweets."},
  {cz:"To je můj nejlepší kostým!", en:"This is my best costume!"}
 ]},
 {id:"vanoce", nazev:"Vánoce", ikona:"🎄", fraze:[
  {cz:"Vánoce", en:"Christmas"},
  {cz:"Štědrý den", en:"Christmas Eve"},
  {cz:"vánoční stromeček", en:"Christmas tree"},
  {cz:"dárek", en:"present"},
  {cz:"sníh", en:"snow"},
  {cz:"sněhulák", en:"snowman"},
  {cz:"cukroví", en:"Christmas cookies"},
  {cz:"svíčka", en:"candle"},
  {cz:"zvonek", en:"bell"},
  {cz:"hvězda", en:"star"},
  {cz:"anděl", en:"angel"},
  {cz:"sob", en:"reindeer"},
  {cz:"kapr", en:"carp"},
  {cz:"koulovačka", en:"snowball fight"},
  {cz:"Veselé Vánoce!", en:"Merry Christmas!"},
  {cz:"Šťastný nový rok!", en:"Happy New Year!"},
  {cz:"Děkuju za dárek!", en:"Thank you for the present!", s:"Od babičky jsi dostal(a) dárek."},
  {cz:"Co jsi dostal(a) k Vánocům?", en:"What did you get for Christmas?", s:"Po Vánocích potkáš kamaráda."},
  {cz:"Rozbal ho!", en:"Open it!"},
  {cz:"Pojďme postavit sněhuláka!", en:"Let's build a snowman!", s:"Venku napadl sníh."},
  {cz:"U nás jíme na Štědrý den kapra.", en:"We eat carp on Christmas Eve.", s:"Kamarád z Anglie se ptá, co jíte o Vánocích."},
  {cz:"Ježíšek", en:"Baby Jesus"},
  {cz:"Ježíšek nosí dárky.", en:"Baby Jesus brings presents.", s:"Kamarád z Anglie se diví, že u nás nechodí Santa."},
  {cz:"Zdobíme vánoční stromeček.", en:"We are decorating the Christmas tree."},
  {cz:"Pod stromečkem je dárek.", en:"There is a present under the tree."},
  {cz:"Na stromečku je hvězda.", en:"There is a star on the tree."},
  {cz:"Slyším zvonek!", en:"I can hear the bell!", s:"Na Štědrý den zazvoní zvoneček."},
  {cz:"Zapal svíčku.", en:"Light the candle."},
  {cz:"Venku sněží.", en:"It's snowing outside."},
  {cz:"Postavili jsme velkého sněhuláka.", en:"We built a big snowman."},
  {cz:"Pojďme se koulovat!", en:"Let's have a snowball fight!"},
  {cz:"Pečeme cukroví.", en:"We are baking Christmas cookies."},
  {cz:"Kapr plave ve vaně.", en:"The carp is swimming in the bath."},
  {cz:"Sobi táhnou saně.", en:"Reindeer pull the sleigh."},
  {cz:"Co chceš k Vánocům?", en:"What do you want for Christmas?"},
  {cz:"Chci k Vánocům kolo.", en:"I want a bike for Christmas."},
  {cz:"Tohle je nejlepší dárek!", en:"This is the best present!"},
  {cz:"Mám rád(a) Vánoce.", en:"I love Christmas."},
  {cz:"Na Štědrý den je celá rodina spolu.", en:"On Christmas Eve, the whole family is together."}
 ]}
];

// SLOVÍČKA ZE ŠKOLY — sem se vkládají slovíčka, která se děti zrovna učí (nadiktovaná rodičem).
// Stejný tvar jako výše, jen bez scének. Příklad:
// {id:"lekce1", nazev:"Škola – lekce 1", ikona:"📚", fraze:[ {cz:"pes", en:"dog"}, {cz:"kočka", en:"cat"} ]},
const SLOVICKA = [
];

// ČEŠTINA — vyjmenovaná slova. Zápis: ["slovo s _ na místě písmene", "správné písmeno", "nepovinné vysvětlení"].
// Špatná možnost i otázka „Doplň i/y“ nebo „Doplň í/ý“ se doplní automaticky.
function vyjmenovana(id, pismeno, slova) {
 const druhe = {"y": "i", "i": "y", "ý": "í", "í": "ý"};
 return {id, nazev: "Vyjmenovaná slova po " + pismeno, kratce: "po " + pismeno, skupina: "Vyjmenovaná slova", ikona: pismeno, otazky: slova.map(([w, a, v]) => ({
  q: "Doplň " + (a === "y" || a === "i" ? "i/y" : "í/ý") + ": " + w, a, spatne: [druhe[a]],
  vysv: w.replace("_", a) + " – " + (v || (a === "y" || a === "ý" ? "vyjmenované nebo příbuzné slovo, píšeme y/ý" : "není vyjmenované, píšeme i/í"))
 }))};
}
// ČEŠTINA — i/y po měkkých a tvrdých souhláskách. Zápis: ["slovo s _", "správné písmeno", "nepovinné vysvětlení"].
function iYpoSouhlasce() {
 const druhe = {"y": "i", "i": "y", "ý": "í", "í": "ý"};
 const tvrde = [
  ["h_bat se","ý"],["drah_ kámen","ý"],["ch_ba","y"],["ch_tat míč","y"],["ch_trý","y"],["ch_bět","y"],
  ["k_tka","y"],["k_selý","y"],["k_bl","ý"],["k_vat hlavou","ý"],["r_ba","y"],["r_chle","y"],["r_že","ý"],["r_bník","y"],["r_tíř","y"],["hr_zat","y"],
  ["d_ně (čteme tvrdě)","ý"],["t_gr (čteme tvrdě)","y"],["t_č (čteme tvrdě)","y"],["t_den (čteme tvrdě)","ý"],["n_ní (čteme tvrdě)","y"],
  ["Na stole stojí hrnek s k_selým mlékem.","y"],["Udělal jsem ch_bu.","y"]
 ].map(([w, a, v]) => [w, a, v || "tvrdá souhláska – píšeme tvrdé " + a]);
 const mekke = [
  ["ž_rafa","i"],["ž_dle","i"],["ž_vot","i"],["ž_zeň","í"],["š_pka","i"],["š_ška","i"],["š_lený","í"],["č_slo","í"],["č_stý","i"],["č_tat","í"],
  ["ř_jen","í"],["ř_zek","í"],["ř_dič","i"],["c_bule","i"],["c_tron","i"],["c_rkus","i"],["c_l","í"],["j_dlo","í"],["j_skra","i"],["j_ný","i"],
  ["d_vadlo (čteme ďivadlo)","i","di čteme měkce jako ďi – píšeme měkké i"],["t_cho (čteme ťicho)","i","ti čteme měkce jako ťi – píšeme měkké i"],["n_c (čteme ňic)","i","ni čteme měkce jako ňi – píšeme měkké i"],
  ["Ž_rafa má dlouhý krk.","i"],["Maminka krájí c_buli.","i"]
 ].map(([w, a, v]) => [w, a, v || "měkká souhláska – píšeme měkké " + a]);
 return {id:"i-y-souhlasky", nazev:"I nebo Y po měkkých a tvrdých", skupina:"Pravopis", ikona:"🔡", otazky: [...tvrde, ...mekke].map(([w, a, v]) => ({
  q: "Doplň " + (a === "y" || a === "i" ? "i/y" : "í/ý") + ": " + w, a, spatne: [druhe[a]], vysv: w.replace(/ \(čteme.*\)/, "").replace("_", a) + " – " + v
 }))};
}
const CESTINA = [
 vyjmenovana("vyj-b", "B", [
  ["b_dlet","y"],["ob_vatel","y"],["b_t (bydlíme v něm)","y"],["příb_tek","y"],["náb_tek","y"],["dob_tek","y"],
  ["ob_čej","y"],["b_strý","y"],["b_lina","y"],["kob_la","y"],["b_k","ý"],["Přib_slav","y"],
  ["b_lý","í"],["b_č","i"],["b_tva","i"],["ob_lí","i"],["bab_čka","i"],["kab_na","i"],
  ["Chci b_t doktorem.","ý","být = existovat, je to vyjmenované slovo"],
  ["Psa nikdo nesmí b_t.","í","bít = tlouct, není vyjmenované"],
  ["Doma máme nový b_t.","y","byt = kde bydlíme, vyjmenované slovo"]
 ]),
 vyjmenovana("vyj-l", "L", [
  ["sl_šet","y"],["ml_n","ý"],["bl_skat se","ý"],["pol_kat","y"],["pl_nout","y"],["pl_tvat","ý"],
  ["vzl_kat","y"],["l_sý","y"],["l_tko","ý"],["l_ko","ý"],["l_že","y"],["pel_něk","y"],["pl_š","y"],
  ["l_dé","i"],["l_st","i"],["l_pa","í"],["kl_ka","i"],["l_mec","í"],["pl_vat","i"],["l_zat","í"],
  ["V zimě jezdíme na l_žích.","y"],["Na stromě rostou zelené l_sty.","i"]
 ]),
 vyjmenovana("vyj-m", "M", [
  ["m_ (já a ty)","y"],["m_t ruce","ý"],["m_slet","y"],["m_lit se","ý"],["hm_z","y"],["m_š","y"],
  ["hlem_žď","ý"],["zam_kat","y"],["sm_kat","ý"],["chm_ří","ý"],["Litom_šl","y"],
  ["m_lý","i"],["m_sto","í"],["m_nce","i"],["sm_ch","í"],["m_r","í"],
  ["M_ jsme doma.","y","my = osobní zájmeno, vyjmenované slovo"],
  ["Dej m_ to.","i","mi = mně, není vyjmenované"],
  ["Po obědě si m_ju ruce.","y","myju je od mýt, vyjmenované slovo"],
  ["Promiň, m_lil jsem se.","ý","mýlit se je vyjmenované slovo"]
 ]),
 vyjmenovana("vyj-p", "P", [
  ["p_cha","ý"],["p_tel","y"],["p_sk","y"],["netop_r","ý"],["slep_š","ý"],["p_l","y"],["kop_to","y"],
  ["klop_tat","ý"],["třp_tit se","y"],["zp_tovat","y"],["p_kat","y"],["p_r (plevel)","ý"],["p_řit se","ý"],
  ["p_vo","i"],["p_sek","í"],["p_la","i"],["p_t vodu","í"],["p_rko","í"],["p_stole","i"],
  ["Kůň má kop_ta.","y"],["Na louce létají včely a sbírají p_l.","y"]
 ]),
 vyjmenovana("vyj-s", "S", [
  ["s_n","y"],["s_tý","y"],["s_r","ý"],["s_rový","y"],["s_chravý","y"],["us_chat","y"],["s_kora","ý"],
  ["s_ček","ý"],["s_pat","y"],["s_sel","y"],["s_čet","y"],["s_kat","y"],
  ["s_to","í"],["s_lný","i"],["s_la","í"],["s_rup","i"],["mas_vní","i"],
  ["Na chleba si dám s_r.","ý"],["Po obědě jsem s_tý.","y"],["Had s_čí.","y"]
 ]),
 vyjmenovana("vyj-v", "V", [
  ["v_ (ty a on)","y"],["v_soký","y"],["v_t (jako vlk na měsíc)","ý"],["v_skat","ý"],["zv_kat si","y"],["žv_kat","ý"],
  ["v_dra","y"],["v_r (sova)","ý"],["v_žle","y"],["pov_k","y"],["v_let","ý"],["v_lézt","y"],
  ["v_dět","i"],["v_tr","í"],["v_la","í"],["zv_ře","í"],["v_dlička","i"],["v_no","í"],
  ["V_ jste skvělí!","y","vy = osobní zájmeno, vyjmenované slovo"],
  ["Vlk v_je na měsíc.","y","vyje je od výt, vyjmenované slovo"],
  ["V_dím tě!","i","vidět není vyjmenované"]
 ]),
 vyjmenovana("vyj-z", "Z", [
  ["brz_","y"],["jaz_k","y"],["naz_vat","ý"],["Ruz_ně","y"],
  ["z_ma","i"],["z_tra","í"],["z_vat","í"],["z_sk","i"],
  ["Vyplázl na mě jaz_k.","y"],["Přijď brz_!","y"]
 ]),
 {id:"u-carka-krouzek", nazev:"Ú nebo Ů", skupina:"Pravopis", ikona:"Ů", otazky:[
  ...[["_kol","ú"],["_terý","ú"],["_směv","ú"],["_čes","ú"],["_sta","ú"],["_hel","ú"],["_roda","ú"],["_spěch","ú"],["_lek","ú"],["_dolí","ú"]]
   .map(([w, a]) => ({q:"Doplň ú/ů: " + w, a, spatne:["ů"], vysv: w.replace("_", a) + " – na začátku slova píšeme ú"})),
  ...[["d_m","ů"],["st_l","ů"],["k_ň","ů"],["v_z","ů"],["s_l","ů"],["r_že","ů"],["m_j","ů"],["dv_r","ů"],["k_že","ů"],["h_l","ů"],["v_ně","ů"],["p_l","ů"],["dom_","ů"],["bez stol_","ů"]]
   .map(([w, a]) => ({q:"Doplň ú/ů: " + w, a, spatne:["ú"], vysv: w.replace("_", a) + " – uprostřed a na konci slova píšeme ů"})),
  {q:"Doplň ú/ů: ne_spěch", a:"ú", spatne:["ů"], vysv:"neúspěch – po předponě ne- zůstává ú (úspěch)"},
  {q:"Doplň ú/ů: troj_helník", a:"ú", spatne:["ů"], vysv:"trojúhelník – slovo úhel, proto ú"},
  {q:"Doplň ú/ů: t_ra", a:"ú", spatne:["ů"], vysv:"túra – slovo z cizího jazyka, výjimka s ú"},
  {q:"Doplň ú/ů: sk_tr", a:"ú", spatne:["ů"], vysv:"skútr – slovo z cizího jazyka, výjimka s ú"},
  {q:"Doplň ú/ů: Jdeme d_.", a:"ů", spatne:["ú"], vysv:"domů – na konci slova píšeme ů"},
  {q:"Doplň ú/ů: V _terý máme tělocvik.", a:"ú", spatne:["ů"], vysv:"úterý – na začátku slova píšeme ú"}
 ]},
 {id:"souhlasky-mt", nazev:"Měkké a tvrdé souhlásky", skupina:"Pravopis", ikona:"🪶", otazky:[
  ...["h","ch","k","r","d","t","n"].map(x => ({q:`Souhláska „${x}“ je…`, a:"tvrdá", spatne:["měkká","obojetná"], vysv:"Tvrdé souhlásky: h, ch, k, r, d, t, n – píšeme po nich tvrdé y."})),
  ...["ž","š","č","ř","c","j","ď","ť","ň"].map(x => ({q:`Souhláska „${x}“ je…`, a:"měkká", spatne:["tvrdá","obojetná"], vysv:"Měkké souhlásky: ž, š, č, ř, c, j, ď, ť, ň – píšeme po nich měkké i."})),
  ...["b","l","m","p","s","v","z"].map(x => ({q:`Souhláska „${x}“ je…`, a:"obojetná", spatne:["tvrdá","měkká"], vysv:"Obojetné souhlásky: b, f, l, m, p, s, v, z – po nich může být i, nebo y (vyjmenovaná slova)."})),
  {q:"Po tvrdé souhlásce píšeme…", a:"tvrdé y", spatne:["měkké i"], vysv:"h, ch, k, r, d, t, n + y: hyena, chyba, kyselý, ryba"},
  {q:"Po měkké souhlásce píšeme…", a:"měkké i", spatne:["tvrdé y"], vysv:"ž, š, č, ř, c, j + i: žirafa, šipka, čistý, řidič, cibule, jiskra"},
  {q:"Která souhláska je tvrdá?", a:"k", spatne:["ž","č","j"], vysv:"k je tvrdá (h, ch, k, r, d, t, n)"},
  {q:"Která souhláska je tvrdá?", a:"r", spatne:["ř","š","c"], vysv:"r je tvrdá, ale ř je měkká!"},
  {q:"Která souhláska je tvrdá?", a:"ch", spatne:["c","č","ž"], vysv:"ch je tvrdá (h, ch, k, r, d, t, n)"},
  {q:"Která souhláska je měkká?", a:"ř", spatne:["r","k","h"], vysv:"ř je měkká, r je tvrdá"},
  {q:"Která souhláska je měkká?", a:"c", spatne:["ch","k","d"], vysv:"c je měkká, ch je tvrdá"},
  {q:"Která souhláska je měkká?", a:"š", spatne:["s","t","n"], vysv:"š je měkká, s je obojetná"},
  {q:"Která souhláska je obojetná?", a:"m", spatne:["č","h","ř"], vysv:"m je obojetná (b, f, l, m, p, s, v, z)"},
  {q:"Která souhláska je obojetná?", a:"v", spatne:["j","k","ž"], vysv:"v je obojetná (b, f, l, m, p, s, v, z)"}
 ]},
 iYpoSouhlasce(),
 {id:"samohlasky", nazev:"Samohlásky a souhlásky", skupina:"Hlásky", ikona:"🔤", otazky:[
  ...["a","e","i","o","u","y","á","ů"].map(x => ({q:`Písmeno „${x}“ je…`, a:"samohláska", spatne:["souhláska"], vysv:"Samohlásky jsou a, e, i, o, u, y (i s čárkou nebo kroužkem)."})),
  ...["b","k","m","s","t","v","ř","č","l","j"].map(x => ({q:`Písmeno „${x}“ je…`, a:"souhláska", spatne:["samohláska"], vysv:"Souhlásky jsou všechna písmena kromě a, e, i, o, u, y."})),
  {q:"Které slovo začíná samohláskou?", a:"auto", spatne:["kolo","míč","pes"], vysv:"auto začíná na a – samohlásku"},
  {q:"Které slovo začíná samohláskou?", a:"okno", spatne:["dům","strom","lampa"], vysv:"okno začíná na o – samohlásku"},
  {q:"Které slovo začíná samohláskou?", a:"ucho", spatne:["nos","hlava","ruka"], vysv:"ucho začíná na u – samohlásku"},
  {q:"Které slovo začíná samohláskou?", a:"eskalátor", spatne:["výtah","schody","dveře"], vysv:"eskalátor začíná na e – samohlásku"},
  {q:"Které slovo začíná souhláskou?", a:"medvěd", spatne:["opice","ovce","indián"], vysv:"medvěd začíná na m – souhlásku"},
  {q:"Které slovo začíná souhláskou?", a:"tužka", spatne:["auto","ořech","Ema"], vysv:"tužka začíná na t – souhlásku"},
  {q:"Které slovo končí samohláskou?", a:"máma", spatne:["pes","dům","strom"], vysv:"máma končí na a – samohlásku"},
  {q:"Které slovo končí samohláskou?", a:"kolo", spatne:["míč","vlak","sníh"], vysv:"kolo končí na o – samohlásku"},
  {q:"Které slovo končí souhláskou?", a:"stůl", spatne:["židle","okno","kočka"], vysv:"stůl končí na l – souhlásku"},
  {q:"Které slovo má jen jednu samohlásku?", a:"pes", spatne:["kočka","auto","máma"], vysv:"pes – jediná samohláska je e"},
  {q:"Kolik samohlásek je ve slově „kolo“?", a:"2", spatne:["1","3","4"], vysv:"k-O-l-O → 2 samohlásky (o, o)"},
  {q:"Kolik samohlásek je ve slově „banán“?", a:"2", spatne:["1","3","5"], vysv:"b-A-n-Á-n → 2 samohlásky (a, á)"},
  {q:"Kolik souhlásek je ve slově „strom“?", a:"4", spatne:["2","3","5"], vysv:"S-T-R-o-M → 4 souhlásky (s, t, r, m)"}
 ]},
 {id:"dvojhlasky", nazev:"Dvojhlásky ou, au, eu", skupina:"Hlásky", ikona:"🗣️", otazky:[
  {q:"Ve kterém slově je dvojhláska ou?", a:"moucha", spatne:["muška","komár","ovád"], vysv:"m-OU-cha"},
  {q:"Ve kterém slově je dvojhláska ou?", a:"louka", spatne:["lavička","pole","les"], vysv:"l-OU-ka"},
  {q:"Ve kterém slově je dvojhláska ou?", a:"houba", spatne:["hora","bota","hruška"], vysv:"h-OU-ba"},
  {q:"Ve kterém slově je dvojhláska ou?", a:"mouka", spatne:["mák","cukr","sůl"], vysv:"m-OU-ka"},
  {q:"Ve kterém slově je dvojhláska ou?", a:"brouk", spatne:["brok","buk","kobra"], vysv:"br-OU-k"},
  {q:"Ve kterém slově je dvojhláska ou?", a:"soused", spatne:["sova","sud","sedlo"], vysv:"s-OU-sed"},
  {q:"Ve kterém slově je dvojhláska au?", a:"auto", spatne:["ucho","kolo","atlas"], vysv:"AU-to"},
  {q:"Ve kterém slově je dvojhláska au?", a:"autobus", spatne:["trolejbus","tramvaj","vlak"], vysv:"AU-to-bus"},
  {q:"Ve kterém slově je dvojhláska au?", a:"sauna", spatne:["vana","sprcha","bazén"], vysv:"s-AU-na"},
  {q:"Ve kterém slově je dvojhláska au?", a:"astronaut", spatne:["raketa","planeta","měsíc"], vysv:"a-stro-n-AU-t"},
  {q:"Ve kterém slově je dvojhláska eu?", a:"euro", spatne:["koruna","peníze","mince"], vysv:"EU-ro"},
  {q:"Ve kterém slově je dvojhláska eu?", a:"eukalyptus", spatne:["kaktus","palma","dub"], vysv:"EU-ka-lyp-tus"},
  {q:"Ve kterém slově je dvojhláska eu?", a:"pneumatika", spatne:["volant","motor","kolo"], vysv:"pn-EU-ma-ti-ka"},
  {q:"Jaká dvojhláska je ve slově „moucha“?", a:"ou", spatne:["au","eu"], vysv:"m-OU-cha"},
  {q:"Jaká dvojhláska je ve slově „auto“?", a:"au", spatne:["ou","eu"], vysv:"AU-to"},
  {q:"Jaká dvojhláska je ve slově „euro“?", a:"eu", spatne:["ou","au"], vysv:"EU-ro"},
  {q:"Jaká dvojhláska je ve slově „kloub“?", a:"ou", spatne:["au","eu"], vysv:"kl-OU-b"},
  {q:"Jaká dvojhláska je ve slově „sauna“?", a:"au", spatne:["ou","eu"], vysv:"s-AU-na"},
  {q:"Jaká dvojhláska je ve slově „pouť“?", a:"ou", spatne:["au","eu"], vysv:"p-OU-ť"},
  {q:"Kolik dvojhlásek je ve slově „houpačka“?", a:"1", spatne:["0","2"], vysv:"h-OU-pač-ka → jedna dvojhláska ou"}
 ]}
];

// SLOVNÍ DRUHY — seznamy slov podle druhu (číslo = pořadí slovního druhu ve škole).
const DRUHY = [
 {n:1, nazev:"podstatné jméno", tip:"kdo? co? – osoby, zvířata, věci", slova:["pes","škola","kolo","maminka","strom","Praha","auto","kočka","jablko","radost","plavání","zpěv"]},
 {n:2, nazev:"přídavné jméno", tip:"jaký? čí? – vlastnosti", slova:["malý","zelený","rychlý","krásný","veselý","dřevěný","velký","sladký","studený","chytrý","babiččin","jarní"]},
 {n:3, nazev:"zájmeno", tip:"zastupuje jméno: já, ty, můj, ten…", slova:["já","ty","on","my","vy","můj","tvůj","náš","ten","kdo","co","nikdo","jeho"]},
 {n:4, nazev:"číslovka", tip:"kolik? kolikátý? kolikrát?", slova:["jeden","dva","pět","deset","sto","první","třetí","dvakrát","osm","dvacet","druhý"]},
 {n:5, nazev:"sloveso", tip:"co dělá? – činnost", slova:["běžet","skákat","spí","čte","kreslit","jíst","zpívá","plave","psát","hraje"]},
 {n:6, nazev:"příslovce", tip:"jak? kde? kdy? kam? – blíže určuje děj", slova:["rychle","dnes","včera","venku","nahoře","dobře","často","tady","zítra","pomalu","domů","doma","pěšky","potichu","daleko","brzy","pozdě","nikdy","vždycky","všude","dole","hlasitě","pěkně","spolu","kde","kdy","jak","sem","tam","letos"]},
 {n:7, nazev:"předložka", tip:"stojí před jménem: na, v, do, pod…", slova:["na","v","do","pod","nad","za","bez","k","u","od","přes","mezi","podle"]},
 {n:8, nazev:"spojka", tip:"spojuje slova a věty: a, ale, nebo…", slova:["a","ale","nebo","protože","že","když","aby"]},
 {n:9, nazev:"částice", tip:"ať, kéž, ano, ne, prý…", slova:["ať","kéž","ano","ne","prý"]},
 {n:10, nazev:"citoslovce", tip:"zvuky a pocity: haf, bum, hurá…", slova:["haf","bum","hurá","mňau","bác","au","pst","hop","fuj"]}
];
// Se kterými druhy se který druh nejčastěji plete — dávají se do nabídky přednostně.
const MATOUCI = {1:[2,5,6,3], 2:[6,4,3,1], 3:[2,4,1,9], 4:[2,6,1,3], 5:[1,6,2,10], 6:[2,7,4,8,1,3], 7:[6,8,9,3], 8:[9,7,6,3], 9:[8,10,6,3], 10:[9,5,6,1]};
function nahodneJine(kde, krome, kolik) { return kde.filter(x => x !== krome).sort(() => Math.random() - .5).slice(0, kolik); }
// 5 špatných názvů druhů (celkem 6 možností), napřed ty matoucí.
function spatneDruhy(n, max = 10) {
 const mat = (MATOUCI[n] || []).filter(m => m <= max).sort(() => Math.random() - .5).slice(0, 3);
 const zbytek = DRUHY.filter(d => d.n <= max && d.n !== n && !mat.includes(d.n)).map(d => d.n).sort(() => Math.random() - .5);
 return [...mat, ...zbytek].slice(0, 5).map(m => DRUHY[m - 1].nazev);
}
const vysvDruh = (w, d, rada) => `${w} – ${d.n}. ${d.nazev}. ${rada || `(${d.tip})`}`;
function urcovani(id, nazev, ikona, max) {
 return {id, nazev, ikona, skupina:"Slovní druhy", otazky: DRUHY.filter(d => d.n <= max).flatMap(d => d.slova.map(w => ({
  q: `Jaký slovní druh je slovo „${w}“?`, a: d.nazev, spatne: spatneDruhy(d.n, max), vysv: vysvDruh(w, d)
 })))};
}
function najdiDruh() {
 const ot = [];
 DRUHY.forEach(d => {
  const kolik = d.n === 6 ? 8 : d.n <= 5 ? 3 : 2;
  for (let k = 0; k < kolik; k++) {
   const spravne = d.slova[(k * 3) % d.slova.length];
   const jine = nahodneJine(DRUHY, d, 5).map(x => x.slova[Math.floor(Math.random() * x.slova.length)]);
   ot.push({q: `Které slovo je ${d.nazev}?`, a: spravne, spatne: jine, vysv: vysvDruh(spravne, d)});
  }
 });
 return {id:"sd-najdi", nazev:"Najdi slovní druh", ikona:"🔍", skupina:"Slovní druhy", otazky: ot};
}
// Věty: [věta s *podtrženým* slovem, číslo slovního druhu, nápověda?]
const VETY_DRUHY = [
 ["Malý pes běží *rychle*.",6,"Běží jak? Rychle."],["*Malý* pes běží rychle.",2],["Malý *pes* běží rychle.",1],["Malý pes *běží* rychle.",5],
 ["Babička bydlí *daleko*.",6,"Bydlí kde? Daleko."],["*Zítra* pojedeme na hory.",6,"Pojedeme kdy? Zítra."],["Zítra pojedeme *na* hory.",7],
 ["Děti si hrají *venku*.",6,"Hrají si kde? Venku."],["Tomáš zpívá *falešně*.",6,"Zpívá jak? Falešně."],
 ["Ema *často* chodí do knihovny.",6,"Chodí jak často? Často."],["Ema často chodí *do* knihovny.",7],
 ["Kočka spí *nahoře* na skříni.",6,"Spí kde? Nahoře."],["Pojď *sem*!",6,"Pojď kam? Sem."],
 ["*Ráno* jsme vstali brzy.",6,"Vstali jsme kdy? Ráno. Tady je to příslovce, ne podstatné jméno."],["Ráno jsme vstali *brzy*.",6,"Vstali jsme kdy? Brzy."],["Ráno jsme *vstali* brzy.",5],
 ["Anička píše *pěkně*.",6,"Píše jak? Pěkně. (Pěkný by bylo přídavné jméno.)"],["Jdeme *domů*.",6,"Jdeme kam? Domů. Není to podstatné jméno – to by byl dům."],
 ["Večer čteme *spolu* pohádku.",6,"Čteme jak? Spolu."],["*Kde* máš boty?",6,"Kde, kdy, kam, jak jsou příslovce."],["*Jak* se máš?",6,"Kde, kdy, kam, jak jsou příslovce."],
 ["Cyril *nikdy* nelže.",6,"Nelže kdy? Nikdy."],["Na výlet jsme šli *pěšky*.",6,"Šli jsme jak? Pěšky."],["Mluv prosím *potichu*.",6,"Mluv jak? Potichu."],
 ["Letadlo letí *vysoko*.",6,"Letí kde? Vysoko."],["Bratr se *hlasitě* zasmál.",6,"Zasmál se jak? Hlasitě."],["Vlak přijel *pozdě*.",6,"Přijel kdy? Pozdě."],
 ["Pes leží *dole* pod stolem.",6,"Leží kde? Dole."],["Pes leží dole *pod* stolem.",7],
 ["*Plavání* mě moc baví.",1,"Co mě baví? Plavání. Je to název činnosti, ale je to podstatné jméno."],["Ema má z dárku velkou *radost*.",1],["*Ráno* bylo mrazivé.",1,"Co bylo mrazivé? Ráno. Tady je to podstatné jméno."],
 ["Tomáš má *rychlé* kolo.",2,"Jaké kolo? Rychlé."],["*Babiččin* koláč voní.",2,"Čí koláč? Babiččin."],["Anička nosí *zelenou* čepici.",2],
 ["*Já* a Tom jdeme do školy.",3],["Já *a* Tom jdeme do školy.",8],["*Náš* zelený traktor stojí venku.",3],["Náš zelený traktor stojí *venku*.",6,"Stojí kde? Venku."],
 ["Vidím *je* na hřišti.",3,"Vidím koho? Je (= ony). Zastupuje jméno, je to zájmeno."],["Dnes *je* pondělí.",5,"Tady je to sloveso být (co je? pondělí)."],
 ["*Nikdo* nepřišel.",3],["*Co* máš v tašce?",3,"Co se ptá na věc – je to zájmeno. (Kde, kdy, jak jsou příslovce.)"],["To je *jeho* míč.",3],
 ["Na stole leží *tři* jablka.",4],["*Druhý* den jsme jeli k babičce.",4,"Kolikátý den? Druhý. Vypadá jako přídavné jméno, ale je to číslovka."],
 ["Skočil jsem *dvakrát*.",4,"Kolikrát? Dvakrát – číslovka."],["Ema doběhla *první*.",4,"Kolikátá? První – číslovka."],
 ["Maminka *peče* buchty.",5],["*Bez* čepice nechoď ven.",7],["Kočka skočila *na* stůl.",7],["Šli jsme *kolem* rybníka.",7,"Kolem čeho? Za ním je jméno (rybníka), proto předložka."],
 ["Maminka peče, *ale* táta spí.",8],["Vezmi si deštník, *protože* prší.",8],["*Když* prší, zůstaneme doma.",8,"Když spojuje dvě věty – spojka. (Kdy by bylo příslovce.)"],
 ["Chceš čaj, *nebo* kakao?",8],["Řekl, *že* přijde.",8],
 ["*Ať* přijdeš včas!",9],["*Kéž* by už byly Vánoce!",9],["Byl *prý* nemocný.",9],["*Ano*, půjdu s tebou.",9],
 ["*Hurá*, dnes nepršelo!",10],["Hurá, *dnes* nepršelo!",6,"Nepršelo kdy? Dnes."],["Pes dělá *haf*.",10],["*Au*, to bolí!",10],["*Fuj*, to je kyselé!",10]
];
// Sporná slova — stejné nebo podobné slovo jednou jako jeden druh, podruhé jako jiný.
const VETY_SPORNE = [
 ["Šli jsme *kolem* rybníka.",7,"Kolem čeho? Za ním je jméno (rybníka) → předložka."],["Auto projelo *kolem*.",6,"Projelo kde? Kolem. Za ním žádné jméno není → příslovce."],
 ["Sedím *vedle* Emy.",7,"Vedle koho? Stojí před jménem → předložka."],["Bydlíme hned *vedle*.",6,"Bydlíme kde? Vedle. Žádné jméno za ním → příslovce."],
 ["*Naproti* škole je park.",7,"Stojí před jménem (škole) → předložka."],["Bydlí hned *naproti*.",6,"Bydlí kde? Naproti. Žádné jméno za ním → příslovce."],
 ["*Blízko* lesa stojí chata.",7,"Blízko čeho? Lesa – stojí před jménem → předložka."],["Chata je *blízko*.",6,"Chata je kde? Blízko → příslovce."],
 ["*Ráno* bylo mrazivé.",1,"Co bylo mrazivé? Ráno → podstatné jméno."],["*Ráno* jdu do školy.",6,"Jdu kdy? Ráno → příslovce."],
 ["*Večer* byl klidný.",1,"Co byl klidný? Večer → podstatné jméno."],["*Večer* si čteme.",6,"Čteme si kdy? Večer → příslovce."],
 ["Vidím *je* na hřišti.",3,"Vidím koho? Je (= ony) → zájmeno."],["Venku *je* zima.",5,"Co dělá zima? Je → sloveso být."],
 ["Tomáš má *rychlé* kolo.",2,"Jaké kolo? Rychlé → přídavné jméno."],["Tomáš jede *rychle*.",6,"Jede jak? Rychle → příslovce."],
 ["Anička je *dobrá* kamarádka.",2,"Jaká kamarádka? Dobrá → přídavné jméno."],["Anička vaří *dobře*.",6,"Vaří jak? Dobře → příslovce."],
 ["Venku je *ošklivé* počasí.",2,"Jaké počasí? Ošklivé → přídavné jméno."],["Dnes je venku *ošklivo*.",6,"Je jak? Ošklivo → příslovce."],
 ["*Plavání* mě baví.",1,"Co mě baví? Plavání → podstatné jméno (název činnosti)."],["Rád *plavu*.",5,"Co dělám? Plavu → sloveso."],
 ["*Kdy* přijdeš?",6,"Kdy se ptá na čas → příslovce."],["*Když* přijdeš, zahrajeme si.",8,"Když spojuje dvě věty → spojka."],
 ["*Co* děláš?",3,"Co se ptá na věc → zájmeno."],["*Kde* jsi?",6,"Kde se ptá na místo → příslovce."],
 ["Jdu *domů*.",6,"Jdu kam? Domů → příslovce."],["Jsme *doma*.",6,"Jsme kde? Doma → příslovce."],["Bydlíme v novém *domě*.",1,"V čem? V domě → podstatné jméno."],
 ["*Druhý* den pršelo.",4,"Kolikátý den? Druhý → číslovka, i když vypadá jako přídavné jméno."],["*Dvakrát* jsem spadl.",4,"Kolikrát? Dvakrát → číslovka."],
 ["*Ne*, nechci.",9,"Ano a ne jsou částice."],["*Babiččin* koláč voní.",2,"Čí koláč? Babiččin → přídavné jméno."],["*Jeho* pes je hodný.",3,"Čí pes? Jeho – zastupuje jméno → zájmeno."]
];
function vetyOkruh(id, nazev, ikona, vety) {
 return {id, nazev, ikona, skupina:"Slovní druhy", otazky: vety.map(([v, n, rada]) => {
  const d = DRUHY[n - 1], w = v.match(/\*([^*]+)\*/)[1];
  return {q: `„${v}“`, a: d.nazev, spatne: spatneDruhy(n), vysv: vysvDruh(w, d, rada)};
 })};
}
// Najdi příslovce: ve větě je právě jedno příslovce (*označené*), na výběr jsou všechna slova věty.
const VETY_PRISLOVCE = [
 ["Malý hnědý pes běží *rychle* k lesu.","Běží jak?"],["*Zítra* pojedeme s tátou na hory.","Pojedeme kdy?"],["Děti si na zahradě hrají *venku*.","Hrají si kde?"],
 ["Naše stará kočka spí *nahoře* na skříni.","Spí kde?"],["Anička píše do sešitu *pěkně*.","Píše jak?"],["Ranní vlak do Brna přijel *pozdě*.","Přijel kdy?"],
 ["Velké bílé letadlo letí *vysoko*.","Letí kde?"],["Tomáš zpívá ve sboru *falešně*.","Zpívá jak?"],["Moje milá babička bydlí *daleko*.","Bydlí kde?"],
 ["*Ráno* vstáváme do školy v sedm.","Vstáváme kdy?"],["Mluv na malé miminko *potichu*.","Mluv jak?"],["Jdeme s kamarádkou Emou *domů*.","Jdeme kam?"],
 ["Můj kamarád Cyril *nikdy* nelže.","Nelže kdy?"],["*Kde* máš svou novou aktovku?","Kde se ptá na místo."],["Náš dědeček chodí o holi *pomalu*.","Chodí jak?"],
 ["Na výlet k hradu jsme šli *pěšky*.","Šli jsme jak?"],["Naše hodná babička bydlí *vedle*.","Bydlí kde?"],["*Večer* si s maminkou čteme pohádku.","Čteme kdy?"],
 ["Sousedův velký pes štěká *hlasitě*.","Štěká jak?"],["Červené auto s hasiči projelo *kolem*.","Projelo kde?"],["Ema *často* kreslí koně a jednorožce.","Kreslí jak často?"],
 ["Klíče od auta leží *dole* v šuplíku.","Leží kde?"],["Ten čokoládový dort voní *sladce*.","Voní jak?"],["Přijď za mnou s míčem *zítra*.","Přijď kdy?"]
];
function najdiPrislovce() {
 return {id:"sd-prislovce", nazev:"Najdi příslovce ve větě", ikona:"🎯", skupina:"Slovní druhy", otazky: VETY_PRISLOVCE.map(([v, rada]) => {
  // první slovo malým písmenem (kromě jmen), aby velké písmeno nenapovídalo
  const male = t => ["Tomáš", "Ema", "Cyril", "Anička"].includes(t) ? t : t.toLowerCase();
  const slova = v.replace(/\*/g, "").replace(/[.,!?]/g, "").split(" ").map((t, i) => i ? t : male(t)), w = male(v.match(/\*([^*]+)\*/)[1]);
  return {q: `Které slovo je příslovce?\n„${v.replace(/\*/g, "")}“`, a: w, spatne: slova.filter(s => s !== w), vysv: `${w} – příslovce. ${rada} ${w[0].toUpperCase() + w.slice(1)}.`};
 })};
}
// Třídění do dvou košů: [věta s *podtrženým* slovem, číslo druhu]. Klepnutí na koš hned vyhodnotí.
const KOS_PREDL = [
 ["Šli jsme *kolem* rybníka.",7],["Auto projelo *kolem*.",6],["Sedím *vedle* Emy.",7],["Bydlíme hned *vedle*.",6],
 ["*Naproti* škole je park.",7],["Kamarád bydlí *naproti*.",6],["*Blízko* lesa stojí chata.",7],["Chata je *blízko*.",6],
 ["Pes běhá *okolo* stromu.",7],["Pes běhá *okolo*.",6],["Kočka spí *pod* stolem.",7],["Míč spadl *dolů*.",6],
 ["Skočil *přes* kaluž.",7],["Pes čeká *venku*.",6],["Lampa visí *nad* stolem.",7],["Ptáci létají *nahoře*.",6],
 ["*Za* domem je zahrada.",7],["Kočka sedí *vzadu*.",6],["Jdu *k* babičce.",7],["Babička bydlí *daleko*.",6],
 ["Sedím *mezi* Emou a Tomášem.",7],["Zůstaň *tady*.",6],["*Podle* mapy půjdeme k hradu.",7],["Pojď *dovnitř*!",6],
 ["Jdeme *do* školy.",7],["Běž *dopředu*.",6],["Stojím *před* domem.",7],["Klíče jsou *dole*.",6],["Bydlím *u* lesa.",7],["Vlak jede *zpátky*.",6]
];
const KOS_PRID = [
 ["Tomáš má *rychlé* kolo.",2],["Tomáš jede *rychle*.",6],["Anička je *dobrá* kamarádka.",2],["Anička vaří *dobře*.",6],
 ["Ema má *pěkné* šaty.",2],["Ema kreslí *pěkně*.",6],["Želva je *pomalé* zvíře.",2],["Želva leze *pomalu*.",6],
 ["Pes má *hlasitý* štěkot.",2],["Pes štěká *hlasitě*.",6],["Myška je *tichá*.",2],["Myška běží *potichu*.",6],
 ["Klaun měl *veselý* klobouk.",2],["Děti se *vesele* smály.",6],["Cyril byl *smutný*.",2],["Cyril se *smutně* díval z okna.",6],
 ["Dort je *sladký*.",2],["Dort voní *sladce*.",6],["To je *vysoký* strom.",2],["Pták letí *vysoko*.",6],
 ["Čeká nás *dlouhá* cesta.",2],["Čekali jsme *dlouho*.",6],["*Dnešní* den je krásný.",2],["*Dnes* jdeme do kina.",6],
 ["*Ranní* vlak jede v šest.",2],["*Ráno* jede vlak.",6],["Máme *domácí* buchty.",2],["Zůstaneme *doma*.",6],
 ["Je *krásné* počasí.",2],["Ema zpívá *krásně*.",6],["Tom má *hezký* pokoj.",2],["Tom *hezky* uklidil pokoj.",6]
];
const KOS_RADY = {
 7: "Za ním stojí jméno (kolem čeho? vedle koho?) → předložka.",
 6: "Říká, jak, kde, kam nebo kdy se něco děje → příslovce.",
 2: "Říká, jaká je věc nebo osoba (jaký?) → přídavné jméno."
};
function kosOkruh(id, nazev, ikona, n1, n2, vety) {
 const k = [DRUHY[n1 - 1].nazev, DRUHY[n2 - 1].nazev];
 return {id, nazev, ikona, skupina:"Slovní druhy", kose: k, otazky: vety.map(([v, n]) => {
  const d = DRUHY[n - 1], w = v.match(/\*([^*]+)\*/)[1];
  return {q: `„${v}“`, a: d.nazev, spatne: k.filter(x => x !== d.nazev), vysv: `${w} – ${d.nazev}. ${KOS_RADY[n]}`};
 })};
}
CESTINA.push(
 urcovani("sd-ohebne", "Slovní druhy 1–5", "🧩", 5),
 urcovani("sd-vse", "Všech 10 slovních druhů", "🔟", 10),
 najdiDruh(),
 vetyOkruh("sd-veta", "Urči podtržené slovo ve větě", "📝", VETY_DRUHY),
 najdiPrislovce(),
 vetyOkruh("sd-sporne", "Sporná slova", "🤔", VETY_SPORNE),
 kosOkruh("sd-kos-predl", "Do koše: předložka, nebo příslovce?", "🧺", 7, 6, KOS_PREDL),
 kosOkruh("sd-kos-prid", "Do koše: přídavné jméno, nebo příslovce?", "🧺", 2, 6, KOS_PRID)
);
const SKUPINY_IKONY = {"Vyjmenovaná slova": "🔠", "Slovní druhy": "🧩", "Pravopis": "✍️", "Hlásky": "🔤", "Vánoce": "🎄", "Superhrdinové": "🦸", "Mezinárodní dny": "🌍"};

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
 {id:"cj", nazev:"Čeština", ikona:"✏️", okruhy:CESTINA.map(t => ({...t, typ:"kviz"}))},
 {id:"cteni", nazev:"Čtení s porozuměním", ikona:"📖", pribehy:true, okruhy:(typeof CTENI !== "undefined" ? CTENI : []).map(t => ({...t, typ:"pribeh"}))}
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
