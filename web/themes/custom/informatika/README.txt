INFORMATIKA — DRUPAL CUSTOM THEME (starter)

Namena:
Custom Drupal tema zasnovana na dostavljenom statičkom HTML dizajnu.

Instalacija:
1. Raspakujte folder 'informatika' u:
   web/themes/custom/informatika
   (ako je web-root projekta drugačije postavljen, koristite njegov themes/custom direktorijum).
2. U Drupal administraciji otvorite Appearance i instalirajte/aktivirajte temu Informatika.
3. Postavite Drupal Main navigation blok u region 'Glavni meni'.
4. Postavite sadržajne blokove u regione 'Naslovni baner', 'Kontakt centar',
   'Brzi linkovi', 'Footer - gornji deo' i 'Footer - donji deo'.
5. Očistite Drupal cache: drush cr.

Napomena:
Ovo je početna konverzija teme, ne kompletna konfiguracija sadržaja.
Vesti, dokumenta, kontakt podaci i kartice još nisu povezani sa View-ovima/poljima.
Hero ima privremeni statički tekst i fotografiju ako region 'Naslovni baner' nije popunjen.
Kontakt broj 0800 XXX XXX iz izvornog dizajna je demonstracioni i mora biti zamenjen.
Tema je namenjena Drupal 10/11.

Posle instalacije:
- Podesiti početnu stranicu (Configuration > System > Basic site settings / Default front page).
- Napraviti View za najnovije vesti i View za dokumenta.
- Napraviti ili urediti custom blocks za kontakt centar i četiri brze kartice.
- Podesiti menu linkove u Structure > Menus.
