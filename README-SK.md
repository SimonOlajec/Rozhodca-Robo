# Rozhodca Robo – verzia pre GitHub Pages a mobil

Tento balík obsahuje pôvodnú aplikáciu Rozhodca Robo a súbory potrebné na jej fungovanie ako **PWA** (inštalovateľná webová aplikácia).

## Čo je v balíku

- `index.html` – samotná aplikácia; jej ovládanie a vzhľad zostali zachované.
- `manifest.webmanifest` – názov aplikácie, ikony a nastavenie samostatného okna.
- `sw.js` – servisný pracovník; umožní načítanie aplikácie aj bez internetu po prvej návšteve.
- `favicon.svg` a `icons/` – ikony stránky a aplikácie.

## 1. Nahratie na GitHub

1. Rozbaľ ZIP súbor v počítači.
2. V GitHube vytvor nový repozitár, napríklad `rozhodca-robo`.
3. Nahraj **obsah rozbaleného priečinka** do hlavného (root) priečinka repozitára. Súbor `index.html` musí byť priamo v koreňovom priečinku repozitára, nie v ďalšom vnorenom priečinku.
4. Nahraj aj celý priečinok `icons`.
5. Ulož zmeny (Commit changes).

Odporúčané je použiť GitHub Desktop, ktorý bez problémov nahrá aj priečinok `icons`.

## 2. Zapnutie stránky cez GitHub Pages

1. Otvor repozitár na GitHube a prejdi do **Settings → Pages**.
2. V časti **Build and deployment** nastav **Deploy from a branch**.
3. Vyber vetvu `main` a priečinok `/(root)`, potom klikni na **Save**.
4. Po zverejnení bude stránka dostupná na adrese v tvare:

   `https://TVOJ-UCET.github.io/rozhodca-robo/`

   Nahraď `TVOJ-UCET` svojím menom na GitHube a `rozhodca-robo` názvom repozitára. GitHub Pages môže potrebovať chvíľu na prvé zverejnenie.

**Dôležité:** Používaj HTTPS adresu GitHub Pages. Inštalácia PWA a servisný pracovník nefungujú pri obyčajnom `file://` otvorení HTML súboru.

## 3. Inštalácia do Android mobilu cez Chrome

1. Otvor zverejnenú HTTPS adresu v prehliadači **Google Chrome** v mobile.
2. Počkaj, kým sa stránka úplne načíta.
3. V Chrome otvor menu `⋮` a vyber **Nainštalovať aplikáciu** alebo **Pridať na plochu** → **Inštalovať** (presný názov sa môže podľa verzie Chrome líšiť).
4. Aplikácia sa pridá do telefónu a bude sa otvárať v samostatnom okne.

Keď Chrome ponúkne inštaláciu, v aplikácii sa môže zobraziť aj tlačidlo **Inštalovať**. Ak ho nevidíš, použi menu Chrome.

## Offline režim a ukladanie údajov

Po prvej úspešnej návšteve sa súbory aplikácie uložia do vyrovnávacej pamäte a aplikácia sa bude vedieť otvoriť aj bez internetu. Niektoré externé fonty sa bez internetu nemusia načítať; aplikácia má systémové náhradné písma.

Skóre a nastavenia sa ukladajú v úložisku prehliadača v danom zariadení. Automaticky sa nesynchronizujú medzi rôznymi telefónmi alebo prehliadačmi.

## Aktualizácia aplikácie

Keď nahráš novšiu verziu súborov do toho istého repozitára, servisný pracovník pri aktualizácii načíta nové súbory. Ak sa na mobile ešte zobrazuje stará verzia, zatvor aplikáciu a znovu ju otvor s pripojením na internet.
