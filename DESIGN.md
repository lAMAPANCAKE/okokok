---
name: Gestionale Eventi
description: Il gestionale di un catering per eventi, sul telefono di chi lavora in sala e di chi la organizza.
colors:
  bordeaux: "#8A2339"
  bordeaux-deep: "#6E1A2C"
  bordeaux-soft: "#F6E9EC"
  canvas: "#F5F5F7"
  card: "#FFFFFF"
  ink: "#1D1D1F"
  ink-muted: "#86868B"
  separator: "#E5E5EA"
  field-border: "#D2D2D7"
  green: "#34C759"
  orange: "#FF9500"
  red: "#FF3B30"
  blue: "#007AFF"
  purple: "#AF52DE"
  teal: "#30B0C7"
  pink: "#FF2D55"
  yellow: "#FFCC00"
  gray: "#8E8E93"
typography:
  large-title:
    fontFamily: "-apple-system, SF Pro Display, Inter, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.022em"
  section-title:
    fontFamily: "-apple-system, SF Pro Display, Inter, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
  headline:
    fontFamily: "-apple-system, SF Pro Text, Inter, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
  body:
    fontFamily: "-apple-system, SF Pro Text, Inter, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.47
    letterSpacing: "-0.01em"
  footnote:
    fontFamily: "-apple-system, SF Pro Text, Inter, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
  figure:
    fontFamily: "-apple-system, SF Pro Display, Inter, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    fontFeature: "\"tnum\" 1"
rounded:
  field: "14px"
  card: "18px"
  tile: "22px"
  sheet: "28px"
  icon: "11px"
  pill: "9999px"
components:
  button-primary:
    backgroundColor: "{colors.bordeaux}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    height: "44px"
  button-secondary:
    backgroundColor: "rgb(229 229 234 / 0.7)"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
  input:
    backgroundColor: "{colors.card}"
    border: "1px {colors.field-border}"
    rounded: "{rounded.field}"
    height: "48px"
  card:
    backgroundColor: "{colors.card}"
    shadow: "0 1px 2px rgb(0 0 0 / 0.04)"
    rounded: "{rounded.card}"
  area-icon:
    backgroundColor: "colore dell'area, pieno"
    textColor: "#FFFFFF"
    rounded: "{rounded.icon}"
  status-chip:
    backgroundColor: "tinta chiara dello stato"
    textColor: "tinta scura dello stato"
    rounded: "{rounded.pill}"
---

<!-- Stile scelto il 12/12/2026 sul modello di Apple (scelta di Ion). Sostituisce "la sala apparecchiata". Colori, angoli e ombre sono definiti in src/index.css come scale slate e brand di Tailwind, così tutta l'app cambia da un punto solo. -->

# Design System: Gestionale Eventi

## Overview

**Creative North Star: "Come un'app di Apple"**

L’app deve sembrare nata su iPhone e Mac: fondo grigio chiarissimo, schede bianche molto arrotondate senza bordi, titoli grandi e decisi, pulsanti a pillola, barre traslucide, icone delle aree in quadratini colorati come nelle Impostazioni. Il bordeaux del marchio prende il posto del blu di Apple.

**Key Characteristics:**
- Carattere di sistema Apple (SF Pro su iPhone e Mac, Inter sugli altri dispositivi).
- Titoli grandi in grassetto (34–40 px) con la data in piccolo sopra, come nelle app di Apple.
- Schede bianche su grigio #F5F5F7, angoli 18–22 px, ombra quasi invisibile.
- Pulsanti a pillola; link e azioni secondarie in bordeaux.
- Barra laterale, barra in alto e barra in basso traslucide (`.barra-apple`).
- Icone delle aree: quadratino pieno del colore dell’area con il simbolo bianco.
- Al tocco schede e pulsanti si rimpiccioliscono appena (`.premibile`).

## Colors

### Primary
- **Bordeaux** (#8A2339): pulsanti principali, link, voce attiva della barra in basso, il marchio.

### Neutral
- **Grigio di fondo** (#F5F5F7): fondo delle pagine.
- **Bianco**: schede, campi, liste.
- **Inchiostro** (#1D1D1F): testo principale.
- **Grigio secondario** (#86868B): etichette, date, descrizioni.
- **Separatore** (#E5E5EA): righe tra le voci di una lista.

### Colori di sistema
Verde, arancione, rosso, blu, viola, azzurro, rosa, giallo e grigio di iOS, usati pieni per le icone delle aree e chiari per gli stati. L’arancione segna ciò che chiede attenzione (posti scoperti, follow-up), il rosso i contatori da guardare subito.

## Typography

- **Titolo grande:** 34 px (40 px da computer), grassetto.
- **Titolo di sezione:** 20 px, grassetto.
- **Titolo di riga:** 17 px, semibold.
- **Testo:** 15 px.
- **Nota:** 13 px, medium, grigio.
- **Numero:** 28–30 px, grassetto, cifre tabellari.

## Layout

Barra laterale traslucida di 256 px da computer, contenuto al centro largo al massimo 768 px. Sul telefono: barra in alto traslucida e barra delle app in basso con cinque voci e il “+” rotondo al centro.

## Components

- **Pulsanti:** pillola bordeaux (principale), pillola grigia (secondario), solo testo bordeaux (fantasma).
- **Campi:** bianchi, bordo grigio, angoli 14 px, alti 48 px.
- **Schede:** bianche, angoli 18 px, ombra leggera che cresce al passaggio del mouse.
- **Riquadri delle aree:** angoli 22 px, icona colorata, contatore rosso quando chiede un’azione.
- **Numeri del giorno:** riquadri bianchi come i widget di iPhone.
- **Liste:** raggruppate in un’unica scheda bianca, separatore sottile, freccia “›” a destra.
- **Stati:** pillola tinta (verde confermato, arancione da confermare, rosso rifiutato).
- **Controllo segmentato:** fondo grigio, voce scelta bianca con ombra, come su iOS.
- **Foglio “Nuovo”:** sale dal basso, angoli 28 px, fondo grigio con schede bianche.

## Pagine di accesso

Fondo bianco, l’icona dell’app grande al centro, titolo “Accedi.” in grassetto, campi grandi e pulsante a pillola, link in bordeaux.

## Do's and Don'ts

### Do:
- **Do** separare con il bianco sul grigio, non con bordi.
- **Do** tenere i titoli grandi e brevi.
- **Do** usare i colori pieni solo per le icone delle aree; per il resto bordeaux, grigi e i colori di stato.

### Don't:
- **Don't** usare bordi visibili attorno alle schede o angoli piccoli.
- **Don't** usare sfumature di colore o ombre pesanti sulle schede ferme.
- **Don't** usare etichette in maiuscoletto spaziato, tranne la data sopra il titolo della Home.
