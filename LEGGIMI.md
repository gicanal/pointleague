# Regolamento online Point League

Cartella `regolamento/` da caricare nella RADICE del repository GitHub Pages (accanto a player, admin, ...):
- `regolamento.html`  il regolamento, leggibile da telefono
- `regolamento.pdf`   il PDF scaricabile
- `regolamento.json`  indica la versione corrente e le novita' (e' il file che il Player controlla)
- `img/`              i due loghi usati nell'intestazione

Indirizzo da mettere nel foglio (Elenco!J36, oppure in Gestione > Config):
  https://gicanal.github.io/pointleague/regolamento/regolamento.json

## Come si aggiorna il regolamento
1. Sostituisci `regolamento.html` (e `regolamento.pdf`).
2. In `regolamento.json`: alza `versione` (1 -> 2 ...), aggiorna `data` (aaaa-mm-gg) e riscrivi `novita` con 2-4 righe che dicono cosa e' cambiato.
3. Commit. Dopo la pubblicazione (1-2 minuti) i giocatori vedono il pallino rosso sul menu Regolamento e, aprendolo, il popup con le novita'.
Chi apre il Regolamento per la prima volta non vede il popup: lo vede solo chi aveva gia' letto una versione precedente.
