# Site-ul Vistieriei (GitHub Pages)

Site static: **index.html** (prezentare), **manual.html** (manualul), **descarcare.html** (descărcări).
Nu are nevoie de server: GitHub Pages îl găzduiește gratuit.

```
index.html          prezentarea programului
manual.html         manualul de utilizare (cu cuprins și căutare)
descarcare.html     butoanele de descărcare și „Ce s-a schimbat”
assets/config.js    ← SINGURUL fișier de modificat la o versiune nouă
assets/style.css    aspectul (culori, fonturi)
assets/site.js      antetul, subsolul, linkurile de descărcare
img/                capturile de ecran (vezi mai jos)
```

## 1. Prima publicare (o singură dată)

1. Faceți-vă cont pe **github.com** (gratuit).
2. Creați un depozit nou (**New repository**), de exemplu `vistieria`, **Public**.
3. În depozit: **Add file → Upload files** și trageți TOT conținutul acestui folder
   (fișierele și folderele `assets`, `img`). Apăsați **Commit changes**.
4. **Settings → Pages**: la *Source* alegeți **Deploy from a branch**, branch **main**, folder **/ (root)**, **Save**.
5. După 1–2 minute site-ul e la adresa `https://NUMELE-CONTULUI.github.io/vistieria/`.
6. În `assets/config.js` scrieți la `utilizator` numele contului GitHub (și la `depozit` numele depozitului, dacă nu e `vistieria`),
   completați datele de contact și urcați din nou fișierul.

## 2. Urcarea programelor (la fiecare versiune)

Programele NU se pun în depozit, ci la **Releases** (fișiere mari, cu istoric de versiuni):

1. În depozit: **Releases → Draft a new release** (sau *Create a new release*).
2. La *Choose a tag* scrieți versiunea, ex. `v3.4.1`, și **Create new tag**. Titlu: `Vistieria 3.4.1`.
3. Trageți fișierele, **redenumite exact așa** (ca butoanele să descarce mereu ultima versiune):

   | fișierul compilat | se urcă cu numele |
   |---|---|
   | `tool\Output\Vistieria_Setup_3.4.1.exe` | `Vistieria_Setup.exe` |
   | `build\app\outputs\flutter-apk\app-arm64-v8a-release.apk` | `Vistieria.apk` |
   | `build\app\outputs\flutter-apk\app-armeabi-v7a-release.apk` | `Vistieria_telefoane_vechi.apk` |
   | `parohia_casier\APK\Vistieria_Casier.apk` | `Vistieria_Casier.apk` |
   | `parohia_casier\APK\Vistieria_Casier_telefoane_vechi.apk` | `Vistieria_Casier_telefoane_vechi.apk` |

4. **Publish release**.
5. În `assets/config.js` schimbați `versiune`, `dataVersiune` și adăugați la `noutati` ce s-a schimbat; urcați fișierul.

Butoanele de pe site duc la `…/releases/latest/download/NUME`, adică mereu la ultima versiune publicată.

> **Nu urcați niciodată** codul programului, `tool\cheie_privata_vendor.txt` sau alte chei — doar programele compilate.

## 3. Capturile de ecran

Pe site, unde lipsește o captură, apare un chenar cu numele fișierului așteptat. Puneți imaginile în `img/` cu aceste nume:

| fișier | ce arată |
|---|---|
| `img/acasa.png` | pagina Acasă pe calculator (imaginea mare de sus) |
| `img/casier.png` | Vistieria Casier pe telefon (în picioare) |
| `img/sincronizare.png` | pagina Sincronizare |
| `img/windows-protejat.png` | fereastra „Windows a protejat computerul” |
| `img/acasa-detaliu.png` | cardurile de pe pagina Acasă |
| `img/formular-termic.png` | editorul chitanței termice |

Folosiți date de probă, nu datele reale ale parohiei (nume de credincioși, sume).

## 4. Domeniu propriu (mai târziu)

După ce cumpărați un domeniu (ex. `vistieria.ro`): **Settings → Pages → Custom domain**, scrieți domeniul, iar la firma de la care
l-ați cumpărat adăugați înregistrările DNS indicate de GitHub. Site-ul rămâne același.
