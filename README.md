# Castellers de Lo Prado · Camí cap a Tarragona

Landing page bilingüe (català · español) per a la campanya de recaptació dels Castellers de Lo Prado (Santiago de Chile) per al **Concurs de Castells de Tarragona 2026**.

## Stack

- **Vite** + **React 18** + **TypeScript** — build estàtic ultra-lleuger
- **Tailwind CSS** — sistema de disseny
- **d3-geo** + **topojson-client** + **world-atlas** — mapa mundial real amb la ruta Santiago → Tarragona

Bundle de producció: ~66 kB JS / 5.5 kB CSS (gzip).

## Característiques

- Mapa món real amb gran cercle Santiago → Tarragona i avió que avança segons el % recaptat
- Donut interactiu de campanyes amb les diferents parts del total
- Targetes per campanya + registre de moviments públics
- Línia de temps històrica de la colla (2007–2026)
- Switch d'idioma CA / ES amb conversió de moneda automàtica (CLP ↔ EUR)
- Formulari de contacte, dades bancàries amb copia ràpida i enllaços socials

## Desenvolupament

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de producció a dist/
npm run preview  # serveix el build per testing
```

## Desplegament

GitHub Action a `.github/workflows/deploy.yml` construeix i publica a **GitHub Pages** a cada push a `main`.

## Estructura

```
src/
├── App.tsx                       # composició de seccions
├── main.tsx                      # entry React
├── index.css                     # Tailwind + estils globals
├── components/
│   ├── FlightMap.tsx             # mapa món + ruta de vol
│   ├── CampanyesDonut.tsx        # donut de campanyes
│   └── LangSwitch.tsx            # switch d'idioma
└── lib/
    ├── data.ts                   # campanyes, FX, metes
    ├── i18n.ts                   # diccionari CA / ES
    └── format.ts                 # formatadors de moneda
```

## Crèdits

Disseny: prototip de [Claude Design](https://claude.ai/design). Implementació: Vite + React + Tailwind.
