---
name: Gestionale Eventi
description: Il gestionale di un catering per eventi, sul telefono di chi lavora in sala e di chi la organizza.
colors:
  bordeaux: "#7A1F33"
  bordeaux-deep: "#5E1626"
  bordeaux-soft: "#F6E9EC"
  canvas: "#FFFFFF"
  sidebar: "#F7F7F8"
  ink: "#18181B"
  ink-muted: "#6C6C75"
  line: "#E3E3E6"
  line-strong: "#CFCFD4"
  ok: "#10B981"
  wait: "#F59E0B"
  wait-text: "#B45309"
  alert: "#EF4444"
  night: "#0B0B0D"
typography:
  headline:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.3
  figure:
    fontFamily: "Inter Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.015em"
    fontFeature: "\"tnum\" 1"
rounded:
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "12px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.bordeaux}"
    textColor: "{colors.canvas}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "44px (36px da computer)"
  button-primary-hover:
    backgroundColor: "{colors.bordeaux-deep}"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    border: "1px {colors.line}"
    rounded: "{rounded.md}"
  input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    border: "1px {colors.line}"
    rounded: "{rounded.md}"
    height: "44px (36px da computer)"
  card:
    backgroundColor: "{colors.canvas}"
    border: "1px {colors.line}"
    rounded: "{rounded.lg}"
    padding: "16px"
  status-chip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    border: "1px {colors.line}"
    dot: "6px, colore dello stato"
    rounded: "{rounded.pill}"
  nav-active:
    backgroundColor: "{colors.line}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
---

<!-- Stile scelto il 12/12/2026 sul modello di Linear (scelta di Ion): "strumento di lavoro". Sostituisce "la sala apparecchiata". Colori, angoli e ombre sono definiti in src/index.css come scale slate e brand di Tailwind, così tutta l'app cambia da un punto solo. -->

# Design System: Gestionale Eventi

## Overview

**Creative North Star: "Lo strumento di lavoro"**

L’app deve sembrare uno strumento di oggi, come le migliori app di lavoro: veloce, nitida, senza niente di troppo. Fondo bianco, grigi neutri, superfici piatte separate da una linea sottile, testo piccolo e preciso. Il colore compare solo dove dice qualcosa: il bordeaux sulle azioni, un puntino verde, ambra o rosso sugli stati.

**Key Characteristics:**
- Inter come unico carattere, titoli compatti con spaziatura leggermente stretta.
- Grigi neutri (non caldi), fondo bianco, barra laterale grigio chiarissimo.
- Linea di 1 px al posto di ombre; ombre solo su menu e finestre che galleggiano.
- Angoli piccoli (6–12 px).
- Icone grigie, senza riquadri colorati.
- Stati come puntino colorato più testo neutro.
- Movimenti brevi (0,2–0,35 s), mai decorativi.

## Colors

### Primary
- **Bordeaux** (#7A1F33): pulsanti principali, il “+” della barra, il marchio. Mai su fondi grandi.
- **Bordeaux scuro** (#5E1626): pulsanti al passaggio del mouse, link.

### Neutral
- **Bianco** (#FFFFFF): fondo delle pagine e delle schede.
- **Grigio barra** (#F7F7F8): barra laterale, stati vuoti.
- **Inchiostro** (#18181B): testo principale.
- **Inchiostro tenue** (#6C6C75): etichette, date, descrizioni.
- **Linea** (#E3E3E6): bordi di schede, campi, separatori.

### Stati
- **Verde** (#10B981): confermato, coperto, tutto in ordine.
- **Ambra** (#F59E0B, testo #B45309): da confermare, posti scoperti, cose da fare.
- **Rosso** (#EF4444): rifiutato, errore.

### Named Rules
**Colore sui dati, non sulla cornice.** Barra laterale, intestazioni e schede restano grigie. Il colore va sul numero che chiede attenzione, sul puntino di stato e sull’azione principale.

## Typography

**Font:** Inter Variable (con ui-sans-serif, system-ui). Un solo carattere.

### Hierarchy
- **Titolo di pagina:** 22 px, semibold, −0,015em.
- **Titolo di sezione:** 14 px, semibold.
- **Testo:** 15 px (14 px nei campi da computer, 16 px sul telefono per evitare lo zoom di iOS).
- **Etichetta:** 13 px, medium, inchiostro tenue, in minuscolo normale (niente maiuscoletto spaziato).
- **Numero:** 26 px, semibold, cifre tabellari.

## Layout

Barra laterale fissa di 240 px da computer, contenuto al centro largo al massimo 768 px. Sul telefono: barra in alto con il marchio e barra in basso piatta con cinque voci e il “+” al centro.

## Elevation & Depth

Piatta. Le superfici si separano con una linea di 1 px o con un gradino di grigio. Le ombre (`shadow-lg`, `shadow-xl`, `shadow-2xl`) restano solo per menu, fogli e finestre che stanno sopra la pagina. Niente vetro smerigliato, niente sfumature.

## Shapes

Pulsanti e campi 8 px, schede 10–12 px, chip di stato a pillola.

## Components

### Buttons
- **Principale:** bordeaux pieno, testo bianco, 44 px sul telefono e 36 px da computer, angoli 8 px.
- **Secondario:** bianco con linea grigia.
- **Fantasma:** solo testo grigio, fondo grigio al passaggio.

### Status chip
Pillola bianca con linea grigia, puntino colorato di 6 px e testo neutro (`BadgeTurno`, `BadgeEvento`).

### Cards
Bianco, linea di 1 px, angoli 10 px. Al passaggio del mouse il fondo diventa grigio chiarissimo.

### Numeri del giorno
Una sola fascia divisa in celle (`RigaNumeri` nella Home): etichetta piccola sopra, numero grande sotto. Il numero che chiede attenzione è ambra con un puntino.

### Navigation
Voci della barra laterale alte 32 px, testo 13 px; quella attiva ha un fondo grigio, senza colore. Titoli dei gruppi in minuscolo normale.

### Area tile
Riquadro bianco con icona grigia in un piccolo quadrato con linea, nome dell’area e, se serve, un contatore (ambra con puntino quando chiede un’azione).

## Pagine di accesso

Tema scuro (`.tema-scuro`, fondo #0B0B0D): una colonna stretta al centro con il marchio, il titolo, il modulo e il pulsante bordeaux. La classe ridefinisce gli stessi nomi di colore, quindi i componenti normali si adeguano da soli.

## Do's and Don'ts

### Do:
- **Do** usare la linea grigia per separare, il gradino di grigio per raggruppare.
- **Do** mettere il colore su ciò che chiede un’azione (un numero, uno stato), non sulle intestazioni.
- **Do** tenere titoli brevi e testo piccolo: la densità è parte dello stile.

### Don't:
- **Don't** usare vetro smerigliato, sfumature, ombre su schede ferme o bagliori.
- **Don't** usare riquadri colorati dietro le icone o una tinta diversa per ogni area.
- **Don't** usare etichette in maiuscoletto spaziato o parole del titolo in corsivo o in un altro carattere.
- **Don't** usare angoli grandi (oltre 12 px) su schede e pulsanti.
