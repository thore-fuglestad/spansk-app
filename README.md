# Spansk

En liten app for å lære spansk ordforråd fra norsk, for Android (APK) og iPhone (nettapp).

**Nettapp:** https://thore-fuglestad.github.io/spansk-app/

- Du ser et norsk ord og skriver det på spansk. Appen retter svaret og sier fra om aksenter og artikler.
- Ordene kommer tilbake med økende mellomrom (spaced repetition, SM-2-variant): *Igjen*, *Vanskelig*, *Bra* eller *Lett*.
- Over 200 vanlige ord i 11 kategorier, med eksempelsetning og uttale (telefonens egen talesyntese).
- Egen spørreord-øvelse: velg riktig spørreord i en setning, med huskeregler og treffprosent.
- Øving på dagens ord og på ordene du sliter mest med.
- Egne ord, ordliste med søk, og en fremgangsside med streak og statistikk.
- Fremgangen lagres lokalt på telefonen.

## Slik er den bygd

Hele appen er én nettside, [`app/src/main/assets/index.html`](app/src/main/assets/index.html).
Android-delen ([`MainActivity.java`](app/src/main/java/no/spansk/app/MainActivity.java)) viser den i en WebView
og gir siden tilgang til spansk tekst-til-tale gjennom `window.AndroidTTS.speak(tekst)`.

Den samme siden legges ut på GitHub Pages ([`.github/workflows/pages.yml`](.github/workflows/pages.yml))
som en nettapp med manifest, ikon og offline-støtte ([`sw.js`](app/src/main/assets/sw.js)).
Siden kan også åpnes rett i en nettleser for å teste endringer.

## Bygge APK

GitHub Actions bygger en signert APK ved hver push til `main`
([`.github/workflows/build-apk.yml`](.github/workflows/build-apk.yml)) og legger den ut under **Releases**.

Signeringsnøkkelen ligger som repo-secrets (`KEYSTORE_B64`, `KEYSTORE_PASSWORD`). Den må være den samme
hver gang, ellers kan ikke en ny versjon installeres oppå den gamle.

Lokalt (krever JDK 17 og Android SDK):

```bash
gradle assembleDebug
```

## Installere på iPhone

1. Åpne https://thore-fuglestad.github.io/spansk-app/ i **Safari**.
2. Trykk på Del-knappen og velg **Legg til på Hjem-skjerm**.
3. Appen «Spansk» får eget ikon, åpnes i fullskjerm og virker uten nett.

Fremgangen lagres på telefonen. Nye versjoner hentes automatisk neste gang appen åpnes med nett.

## Installere på Android

1. Åpne siste release på telefonen og last ned `spansk-app.apk`.
2. Åpne filen. Android ber deg tillate installasjon fra nettleseren eller filbehandleren første gang.
3. For spansk uttale: sjekk at spansk er installert under *Innstillinger → Tekst-til-tale*.
