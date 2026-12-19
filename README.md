# Rozhodca Robo

Časovač striedania a počítadlo skóre. Statická stránka, ktorú si možno nainštalovať ako aplikáciu (PWA).

## Nahratie na GitHub Pages
1. Vytvor nový repozitár a nahraj doň všetky súbory z tohto priečinka (aj `.nojekyll`).
2. V repozitári otvor **Settings → Pages**, v časti *Build and deployment* zvoľ **Deploy from a branch**, vetvu `main` a priečinok `/ (root)`.
3. Po minúte-dvoch je stránka na `https://TVOJE-MENO.github.io/NAZOV-REPOZITARA/`.

## Inštalácia do telefónu
V Chrome otvor stránku a použi tlačidlo **Inštalovať** v aplikácii, alebo menu ⋮ → *Inštalovať aplikáciu*.

## Poznámky
- Po nahratí novej verzie sa zmeny prejavia po druhom otvorení (service worker najprv ukáže uloženú verziu a na pozadí stiahne novú). Pri väčších zmenách zvýš `VERSION` v `sw.js`.
- Farby úvodnej obrazovky sa riadia témou zvolenou v aplikácii. Android ich však obnovuje pri aktualizácii nainštalovanej aplikácie, takže zmena sa nemusí prejaviť hneď.
