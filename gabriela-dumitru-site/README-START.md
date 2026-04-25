# 🚀 Cum pornești site-ul pe Mac

Acest ghid e scris pentru cineva care **nu a mai folosit Terminal**. Pas cu pas.
Dacă ceva nu merge, sari la secțiunea **"Dacă apar erori"** la final.

---

## ⚠️ Înainte să începi — ce trebuie instalat pe Mac

Site-ul are nevoie de un program numit **Node.js**. Verifici dacă e instalat așa:

1. Apasă `Cmd + Space` → scrie `Terminal` → Enter.
2. În fereastra Terminal, scrie (sau copiază):
   ```
   node --version
   ```
   și apasă Enter.

**Ce vezi după:**
- Dacă apare ceva de forma `v20.x.x` (un număr) → **bine, ai Node instalat, treci la pasul 1 de mai jos.**
- Dacă scrie `command not found` → **nu ai Node instalat**, urmează instrucțiunile de instalare de mai jos.

### 🔧 Cum instalezi Node.js (doar dacă nu e deja)

Cel mai simplu:
1. Intră pe [nodejs.org](https://nodejs.org)
2. Apasă butonul mare verde **"LTS"** (versiunea stabilă).
3. Descarcă, deschide fișierul `.pkg` și urmează pașii (Next, Next, Install).
4. După instalare, închide Terminal-ul și deschide-l din nou.
5. Verifică din nou cu `node --version` — trebuie să vezi un număr.

---

## 📦 Pasul 1 — Configurarea **o singură dată** (doar prima dată)

Trebuie să faci două lucruri o singură dată, la prima pornire.

### A) Deschide Terminal-ul în folderul proiectului

**Varianta cea mai simplă** (din Finder):

1. Deschide Finder și navighează la folderul `gabriela-dumitru-site`.
2. Fă click-dreapta pe folder → **Services** (Servicii) → **New Terminal at Folder** (Terminal nou la folder).
3. Se deschide Terminal exact acolo unde trebuie. ✅

**Dacă nu vezi opțiunea "New Terminal at Folder"**, activezi așa:
- System Settings → Keyboard → Keyboard Shortcuts → Services → Files and Folders → bifează "New Terminal at Folder".

### B) Rulează cele două comenzi de setup

În Terminal, scrie (sau copiază fiecare rând și apasă Enter după fiecare):

```
chmod +x start-site.command
```
Această comandă face launcher-ul executabil (o singură dată, pentru totdeauna).

Apoi:
```
npm install
```
Această comandă descarcă pachetele de care are nevoie site-ul. **Durează 1-3 minute** prima dată. Vezi mult text care se derulează — e normal. Când se termină și vezi din nou prompt-ul (ceva cu numele tău și `$`), e gata.

---

## ▶️ Pasul 2 — Pornește site-ul (de aici încolo, doar dublu-click)

După ce ai făcut **Pasul 1** o dată, de aici înainte e simplu:

1. Deschide folderul `gabriela-dumitru-site` în Finder.
2. **Dublu-click** pe fișierul `start-site.command`.
3. Se deschide o fereastră Terminal cu text despre „Pornesc site-ul..."
4. După 3 secunde, browser-ul se deschide automat la adresa `http://localhost:3000`.
5. **Gata!** Vezi site-ul.

---

## 🛑 Cum oprești site-ul

**Închide fereastra Terminal** (apasă pe punctul roșu din colțul stâng-sus al ferestrei Terminal).

Atât. Site-ul se oprește automat.

---

## 🔧 Dacă apar erori

### „command not found: npm" sau „command not found: node"
Înseamnă că nu ai Node.js instalat. Vezi secțiunea de sus "Cum instalezi Node.js".

### „Permission denied" când dai dublu-click
Nu ai rulat `chmod +x start-site.command` din Pasul 1. Deschide Terminal în folder (vezi Pasul 1A) și rulează:
```
chmod +x start-site.command
```

### Se deschide un editor de text (TextEdit) în loc să pornească site-ul
macOS încearcă să „deschidă" scriptul ca text. Soluție:
1. În Finder, click-dreapta pe `start-site.command` → **Open With** → **Terminal**.
2. La prima pornire, macOS poate întreba confirmare: apasă **Open**.
3. După prima rulare, dublu-click-ul va merge normal.

### Browser-ul nu se deschide sau vezi „Cannot connect"
- Așteaptă încă 5-10 secunde. Prima pornire e mai lentă.
- În Terminal, caută linia care scrie `Local: http://localhost:3000`. Dacă apare, site-ul rulează — apasă manual pe link sau scrie adresa în browser.

### „Port 3000 is already in use"
Un alt program folosește același port. Cea mai simplă soluție: **restart Mac**. Sau închide toate ferestrele Terminal deschise și încearcă din nou.

### „EACCES: permission denied" la npm install
Nu rula `sudo npm install` — creează probleme. În schimb:
```
sudo chown -R $(whoami) ~/.npm
```
apoi rulează `npm install` din nou (fără `sudo`).

### Orice alt mesaj roșu/confuz
Fă screenshot la fereastra Terminal și trimite-l celui care ți-a livrat proiectul. Terminal-ul îți spune exact ce n-a mers — doar e pe englezește tehnic.

---

## 💡 Observații utile

- **Nu închide fereastra Terminal** cât timp vrei să vezi site-ul. E ca un motor — dacă-l închizi, se oprește.
- Când editezi conținut (texte, imagini), site-ul se **reîncarcă automat** în browser. Nu trebuie să repornești.
- Site-ul rulează doar pe calculatorul tău (adresa `localhost` = „calculatorul meu"). Nimeni altcineva nu-l vede. Pentru publicare, ai nevoie de deploy (vezi `HANDOFF.md`).

---

Asta e. Dacă ai rulat o dată `npm install` cu succes, de aici înainte e doar dublu-click pe `start-site.command`. 🎯
