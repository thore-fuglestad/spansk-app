# Spansk

En liten Android-app for å lære spansk ordforråd fra norsk.

- Du ser et norsk ord og skriver det på spansk. Appen retter svaret og sier fra om aksenter og artikler.
- Ordene kommer tilbake med økende mellomrom (spaced repetition, SM-2-variant): *Igjen*, *Vanskelig*, *Bra* eller *Lett*.
- 200 vanlige ord i 10 kategorier, med eksempelsetning og uttale (telefonens egen talesyntese).
- Egne ord, ordliste med søk, og en fremgangsside med streak og statistikk.
- Fremgangen lagres lokalt på telefonen.

## Slik er den bygd

Hele appen er én nettside, [`app/src/main/assets/index.html`](app/src/main/assets/index.html).
Android-delen ([`MainActivity.java`](app/src/main/java/no/spansk/app/MainActivity.java)) viser den i en WebView
og gir siden tilgang til spansk tekst-til-tale gjennom `window.AndroidTTS.speak(tekst)`.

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

## Installere på telefonen

1. Åpne siste release på telefonen og last ned `spansk-app.apk`.
2. Åpne filen. Android ber deg tillate installasjon fra nettleseren eller filbehandleren første gang.
3. For spansk uttale: sjekk at spansk er installert under *Innstillinger → Tekst-til-tale*.
