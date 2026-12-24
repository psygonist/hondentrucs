# hondentrucs.nl

Een Nederlandstalige, mobiele hondentrainingssite. De app is volledig statisch en gebruikt alleen `localStorage` in de browser. Er zijn geen accounts, tracking, database of serverfuncties.

`index.html` is de statische startpagina; de interactieve trainingsapp staat op `training.html`. De Macaly-startpagina is lokaal opgebouwd uit de gepubliceerde pagina-inhoud en meegeleverde afbeeldingen. De externe Macaly-runtime en analytics worden niet geladen.

## Lokaal bekijken

Genereer eenmalig de statische rassenlijst. Hiervoor wordt tijdens het bouwen de FCI-nomenclatuur en een aanvullende namenlijst opgehaald; tijdens gebruik laadt de site uitsluitend de lokale bestanden.

```bash
python3 scripts/generate_rassen.py
```

Daarna open je de site via een eenvoudige statische HTTP-server (de server voert geen app-logica uit):

```bash
python3 -m http.server 8000
```

Open daarna `http://localhost:8000`.

De inhoud van `trucs.json` is overgenomen uit de aangeleverde trainingsbron. `rassen.json` bevat 440 zoekopties; de lijst is een praktische selectie, geen volledige ras- of stamboomregistratie. Voor kruisingen en gemengde honden kiest de app het dichtstbijzijnde illustratietype.

Om alle lokaal opgeslagen profielen en voortgang te wissen, gebruik je **Gegevens wissen** in het profielscherm.

## Browser-QA (optioneel)

De browser-QA gebruikt een tijdelijke Chromium-context en wist die bij afsluiten; er blijven geen testprofielen achter.

```bash
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/browser_qa.py
```