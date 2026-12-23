---
title: Live Track for Home Assistant
intro: Suomen laivat ja junat kartalla omassa Home Assistant -kodinohjausjärjestelmässäsi.
logo: live-track/live-track-logo.png
developer:
  - StrausbergAutomationWorks
  - https://github.com/StrausbergAutomationWorks
traffictypes:
  - Meriliikenne
  - Rautatieliikenne
environments:
  - Home Assistant
language: Englanti (EN), suomi (FIN) ja muita kieliä
price: Ilmainen
download-urls:
  - https://github.com/StrausbergAutomationWorks/LiveTrackShips
  - https://github.com/StrausbergAutomationWorks/LiveTrackIntercityRail
  - https://github.com/StrausbergAutomationWorks/LiveTrackCommuterRail
feedback-url: https://github.com/StrausbergAutomationWorks/LiveTrackShips/issues
---

Live Track on joukko maksuttomia, avoimen lähdekoodin integraatioita Home
Assistant -kodinohjausjärjestelmään. Ne näyttävät laivat ja junat samalla
kartalla.

## Digitraffic-aineistojen käyttö

- **Meriliikenne (Live Track Ships):** AIS-alusten sijainnit ja tiedot
  valitsemaltasi alueelta. Sijainnit päivittyvät minuutin välein.
- **Rautatieliikenne (Live Track Intercity Rail):** VR:n kaukojunien
  sijainnit, aikataulut ja myöhästymiset.
- **Rautatieliikenne (Live Track Commuter Rail):** VR:n ja HSL:n lähijunat
  Helsingin seudulla.

Digitrafficin aineistot eivät vaadi tunnusta eivätkä avainta. Jokainen Home
Assistant hakee tiedot suoraan Digitrafficista. Lähdemerkintä
"Fintraffic / digitraffic.fi, CC BY 4.0" näkyy alusten ja junien tiedoissa.

## Käyttö

Integraatiot vaativat Home Assistantin version 2026.11 tai uudemman, ja ne voi
asentaa HACS:n kautta. Niitä ei ole tarkoitettu navigointiin.

Live Track on itsenäinen projekti. Fintraffic ei ole tehnyt eikä hyväksynyt
sitä.

## In English

Live Track is a set of free, open-source integrations for Home Assistant that
draw ships and trains on one map.

From Digitraffic it uses AIS vessel positions and details (Live Track Ships),
VR's long-distance trains (Live Track Intercity Rail), and VR and HSL commuter
trains around Helsinki (Live Track Commuter Rail). Digitraffic's data needs no
account or key. Each Home Assistant reads it directly from Digitraffic, and the
vessels and trains carry the credit "Fintraffic / digitraffic.fi, CC BY 4.0".

It needs Home Assistant 2026.11 or later and installs through HACS. It is not
for navigation. Live Track is an independent project, not made or endorsed by
Fintraffic.
