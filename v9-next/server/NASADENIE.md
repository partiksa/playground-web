# Nasadenie PLAYGROUND na Hetzner (vetva `hetzner`)

Od 2026-11-28 na `prod-s-moje-projekty` (`ssh prod-s-projekty`, 178.104.76.100), spravované cez Ploi. Prehľad servera: `~/Desktop/AI/zdielane/servery.md`.

| Čo | Kde |
|---|---|
| Test | `https://playground.codx.sk` (A v zóne codx.sk, noindex cez hlavičku `X-Robots-Tag`), ten istý web ako ostrý |
| Ostrá adresa | `https://play-ground.sk` od 2026-12-01 (DNS vo Webglobe: A `@` → 178.104.76.100, A `webmail` → 212.57.32.72). `www` presmeruje 301 na hlavnú doménu. |
| Ploi | site 440349, používateľ `playground` (system user 96689), PHP 8.4 pool `playground`, cert 686671 (playground.codx.sk, play-ground.sk, www; od 2026-12-01, starý 685017 neaktívny), cron 364252 |
| Priečinok | `/home/playground/playground.codx.sk` = git clone `partiksa/playground-web` (HTTPS, verejné repo), vetva `hetzner` |
| Web root | `www/` (mimo gitu): výstup `out/`, `www/admin` (PHP admin), `www/api/kontakt.php`, `www/data` (dáta adminu, NEMAZAŤ) |
| Nastavenie | `/home/playground/pg-config.php` (640): `site`, `admin_hash`, `deepl_key`, `resend_key`, `mail_from`, `mail_to` |
| Admin | `/admin/`, len heslo (bez mena), heslo na Macu v `~/.config/playground-admin/heslo-hetzner.txt` |
| Formulár | `/api/kontakt.php` → Resend z `web@play-ground.sk` (doména overená 2026-12-02, kľúč `playground-odosielanie` len na odosielanie, na Macu `~/.resend-playground-token`), `reply_to` = zákazník. `mail_to` = `info@play-ground.sk` (od 2026-12-01) |
| Log zverejnenia | `/home/playground/zverejnit.log` |

## Ako to funguje

- `server/zverejnit.sh`: realizácie z `www/data/realizacie.json` → `content/realizacie.json`, nové fotky z adminu → WebP (`server/prevod.php`, GD) do `www/data/rz-web/<slug>/` a kópia do `public/rz/`, `next build`, `rsync out/ → www/`, admin a API do `www/`.
- Admin po uložení, zmazaní alebo zmene poradia vytvorí `www/data/.zverejnit`. Cron každú minútu spustí `zverejnit.sh --cron`, ten zbuildí len pri príznaku. Na webe je zmena do 1 až 2 minút (overené 2026-11-28).
- Depth mapy pre nové titulné fotky sa na serveri nerobia (chýba torch), karta je potom bez efektu pri pohybe myšou.
- Nginx: `server/nginx.conf` (vložené v Ploi site konfigurácii), presmerovania 266 starých WordPress adries v `server/presmerovania.conf` (include priamo z repa, po zmene `nginx -t` a reload).

## Podstránky, fotky a meranie (od 2026-12)

- Detail realizácie `/<lang>/realizacie/<slug>/` vzniká pri builde z `content/realizacie.json`; nová realizácia z adminu má stránku a záznam v sitemap automaticky. Zoznam realizácií otvára detail v okne, karta je odkaz na detail.
- Stránky pre segmenty `/<lang>/ihriska/<seg>/` (kaviarne, obchodne-centra, hotely, skolky, aquaparky): texty v `lib/segmenty.ts`, len overené fakty.
- Menšie verzie fotiek (`-600`, `-900`, `-1300.webp`) robí `server/varianty.php` (GD) v `npm run prebuild`, nie sú v gite. `fig()` z nich skladá `srcset`.
- Meranie: Consent Mode v2 (predvolene zamietnuté) a udalosti `generate_lead`, `phone_click`, `email_click` do `dataLayer`. Google Tag Manager sa načíta len pri `'gtm' => 'GTM-XXXX'` v `pg-config.php` (zverejnit.sh ho dá do `PG_GTM`); vtedy sa aj v ochrane údajov zapne sekcia o Google (`GDPR_GOOGLE`).
- Od 2026-12-03 ostré: GTM `GTM-NFP2RXR7` (účet Playground s.r.o.), GA4 `G-2F327H2QXW` (stream play-ground.sk web). Značky sa nastavujú v GTM, import z `google-ads/gtm-import.json` (mimo repa). GTM-5QBDZQPJ je Google tag, ktorý vytvorilo GA4; na web nejde.

## Nasadenie zmeny kódu

1. Lokálne: `npx tsc --noEmit && npm run build`.
2. Commit a push do `hetzner`.
3. Ploi deploy (site 440349) alebo ručne: `sudo -u playground -H bash -lc "cd ~/playground.codx.sk && git checkout -- v9-next/content/realizacie.json && git pull --ff-only origin hetzner && ./v9-next/server/zverejnit.sh"`. Pri zmene PHP reload PHP-FPM.

## Prepnutie na play-ground.sk (HOTOVÉ 2026-12-01, postup pre prípad návratu)

Export zóny z 2026-12-01: `~/Desktop/AI/zalohy/play-ground-wp-2026-11-28/dns-zona-2026-12-01.txt`. TTL `@` je už 300. NS `ns1-4.nic.sk` (Webglobe), MX `mailin.mx-hub.*`, DKIM aj DMARC (`p=none`) už existujú.

1. V Ploi pridať doménu `play-ground.sk` a `www.play-ground.sk` k site (alias) a vydať certifikát až po zmene DNS.
2. Webglobe DNS: zmeniť len A `@` → 178.104.76.100. `www` a wildcard `*` sú CNAME na `@`, idú s ním. **Pridať A `webmail` → 212.57.32.72**, inak ho wildcard pošle na Hetzner. `ftp` je samostatné A (ostáva na Webglobe). MX, `mail`, `imap`, `pop3`, `smtp`, `autoconfig`, `autodiscover`, SPF, DKIM, DMARC a `google-site-verification` NEMENIŤ.
3. Hosting Webglobe (Webhosting Plus, zaplatený do 2027-03-05, ~131 €/rok) NERUŠIŤ: sú v ňom e-maily `info@`, `office@`, `play-ground@`. Doména platí do 2027-03-06.
4. `pg-config.php`: `site` → `https://play-ground.sk`, `mail_to` → `info@play-ground.sk`, potom `zverejnit.sh` (canonical, sitemap a hreflang sa prepíšu).
5. Overiť presmerovania, formulár, admin, Search Console (nová sitemap).
6. WordPress na Webglobe nechať 1 až 3 mesiace ako zálohu.

## Otvorené

- DeepL API kľúč do `pg-config.php` (`deepl_key`), bez neho nové realizácie majú v CZ/EN/DE slovenský text.
- Ochrana osobných údajov (`lib/gdpr.ts`) je NÁVRH: klient potvrdí dobu uchovania (3 roky) a zoznam príjemcov.
- Úplná záloha WordPressu (DB + súbory) z Webglobe pred prepnutím. Verejná kópia (267 stránok, 1166 fotiek) je v `~/Desktop/AI/zalohy/play-ground-wp-2026-11-28/`.
- Údaje od klienta (záruka, EN 1176, rok založenia, krajiny) pred prepnutím.
- Hlásenie výpadkov webu zatiaľ nie je (rozhodnutie Samuela 2026-12-02: neriešime). Možnosti: UptimeRobot zadarmo, alebo cron na `prod-s-ai-terminals-tests`.
- Starý WordPress (Contact Form 7) posielal dopyty tiež na `info@play-ground.sk`, kópiu zákazníkovi nemal zapnutú. DNS pre Resend vo Webglobe: `resend._domainkey` TXT, `send` CNAME na `send.forge.rmta.net`.
- Hero na úvode (`public/kav`, 185 snímok 1600 × 900, ~44 kB) je na veľkých obrazovkách rozmazaný. Lepšia verzia v gite ani na Patrikovej stránke nie je, pôvodný render (555 snímok) má Patrik.
