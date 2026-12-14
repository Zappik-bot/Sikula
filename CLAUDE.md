# Šikula – dětská výuková aplikace

Offline webová aplikace (PWA) pro děti na GitHub Pages: https://zappik-bot.github.io/Sikula/
Instalace na Androidu: Chrome → ⋮ → Přidat na plochu. Komunikace s majitelem česky.

## Soubory
- `index.html` – celá aplikace (obrazovky, lekce, odměny, časovač, rekordy). Konstanta `VERZE` – zvýšit při každé změně, zobrazuje se dole na hlavní obrazovce.
- `data.js` – obsah: `ANGLICTINA` (témata s frázemi `{cz, en, s?}`), `SLOVICKA` (slovíčka ze školy), `CESTINA` (kvízové okruhy `{q, a, spatne[], vysv?}`), `DRUHY` (slovní druhy), `PREDMETY` (předměty → okruhy), `SKUPINY_IKONY`.
- `cteni.js` – `CTENI`: příběhy pro předmět Čtení s porozuměním `{id, skupina, nazev, ikona, den?, text[], otazky[{q, a, spatne[]}]}`. `skupina` = okruh (Vánoce, Superhrdinové, Mezinárodní dny), `den` = štítek mezinárodního dne.
- `pocitani.js` – generátory příkladů: `prikladTrenink(max, ops)` (rozsah 10–10 000, + − × :) a `prikladPocitani(uroven)` (slovní úlohy ze života).
- `sw.js` – offline cache (network-first).
- `podklady/` – rozpracované texty, které ještě nejsou v aplikaci.

## Jak aplikace funguje
- Profily dětí (localStorage `sikula-v1`), hvězdy, denní cíl, série dnů, sbírka 30 zvířátek, 9 odznaků, opakování chyb.
- Předmět → okruhy se zaškrtávají; okruhy se stejnou `skupina` tvoří rozbalovací skupinu (vybrat vše / jednotlivě).
- U předmětu: počet otázek (10/20/30, výchozí 20), časovač na otázku, Závod s časem.
- Matematika: rozsah, operace, volba „Počítat pod sebou“.
- Skrytý čas lekce + 5 s za chybu → osobní rekordy a graf v „Moje pokroky“, zvlášť pro každé nastavení.
- Slovní druhy (v `data.js`): kvízy mají 6 možností, špatné se vybírají přednostně z matoucích druhů (`MATOUCI`). Okruhy: určování slov, Najdi slovní druh, Urči podtržené slovo ve větě (`VETY_DRUHY`, slovo v `*hvězdičkách*` se podtrhne), Najdi příslovce ve větě, Sporná slova (`VETY_SPORNE`), Do koše (`KOS_PREDL`, `KOS_PRID`; okruh s `kose:[2 druhy]` – dvě velká tlačítka, klepnutí hned vyhodnotí, správně → automaticky dál).
- Angličtina se čte hlasem zařízení (preferuje Natural/Google en-GB).

## Zásady
- Obsah pro děti česky, přiměřený věku; kvízy s jednoznačnou odpovědí, správné odpovědi rozložit rovnoměrně.
- Před nahráním otestovat (lokální server + Playwright), pak commit a push na `main`.
- Do repozitáře nepatří osobní údaje (je veřejný).

## Čtení s porozuměním
- Předmět `cteni` (v `PREDMETY` s `pribehy:true`). Lekce = jeden příběh z vybraných (nejméně čtený): nejdřív obrazovka s textem a tlačítkem „Přečti mi to“ (český hlas, čte po větách), pak otázky; u každé otázky jde příběh znovu rozbalit. Rekord se měří pro každý příběh zvlášť.
- Příběhy o různých dětech (Cyril, Anička, Ema, Tomáš…), ne „pro Cyrila“. V příbězích jen Ježíšek, ne Santa.
- Nápad do budoucna: příběhy k mezinárodním dnům (okruh Mezinárodní dny, pole `den`), aby se děti i rodiče něco dozvěděli.
