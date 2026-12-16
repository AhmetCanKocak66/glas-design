# Glas-Design für die Claude-App

Ein eigenes Aussehen für Claude-Code-Sitzungen in der Claude-Desktop- und Handy-App:
Milchglas-Karten über weichen, langsam wandernden Farbflächen.
Standard ist **Nacht** (Bordeaux-Glas mit glühender Koralle).

## Designs umschalten

| Befehl | Design |
|---|---|
| `/aussehen nacht` | Bordeaux-Glas mit glühender Koralle (dunkel) – Standard |
| `/aussehen graphit` | Rauchgraues Glas mit kühlem Blau-Schimmer (dunkel) |
| `/aussehen koralle` | Pfirsich-Glas mit Korall-Akzent (hell) |
| `/aussehen meer` | Türkis-Glas wie die Lagune von Ölüdeniz (hell) |
| `/aussehen aus` | Normales Claude-Design |
| `/aussehen` | Liste aller Designs |

Die Wahl bleibt gespeichert.

## Installieren

In einer Claude-Code-Sitzung (Eingabezeile):

```
/plugin install glas-design --marketplace AhmetCanKocak66/glas-design
```

Aus einem Terminal:

```
claude plugin marketplace add AhmetCanKocak66/glas-design
claude plugin install glas-design@glas-design
```

Das Repository ist privat: Auf dem eigenen Computer muss GitHub dafür angemeldet sein (z. B. `gh auth login`).

## Hinweise

- Das Design gilt für Claude-Code-Sitzungen in der Desktop- und Handy-App. Terminal und Editoren zeichnen kein Design.
- Berechtigungsabfragen, Codeblöcke und das Eingabefeld behalten das Aussehen der App.
- Bei „Bewegung reduzieren“ steht der Hintergrund still.

## Normaler Claude-Chat im Browser (Stylus)

Für claude.ai im Browser am Computer gibt es das Nacht-Design als Vorlage für die Erweiterung
[Stylus](https://add0n.com/stylus.html) (Chrome, Edge, Firefox):

1. Stylus installieren.
2. Diese Adresse öffnen, Stylus bietet dann „Installieren“ an:
   https://raw.githubusercontent.com/AhmetCanKocak66/glas-design/main/stylus/claude-nacht.user.css
3. claude.ai neu laden. Am besten in Claude unter Einstellungen → Darstellung „Dunkel“ wählen.

Gilt nur in diesem Browser. Ändert claude.ai seine Farbnamen, kann ein Teil wieder normal aussehen.
