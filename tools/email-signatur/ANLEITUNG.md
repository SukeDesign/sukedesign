# E-Mail-Signatur SUKE DESIGN einrichten

Dateien in diesem Ordner:

| Datei | Wofür |
|---|---|
| `signatur-outlook.html` | Für Outlook. Das Logo wird aus `images/email-logo.png` geladen, funktioniert also sofort, auch offline. |
| `signatur-gmail.html` | Für Gmail. Das Logo kommt von `https://sukedesign.de/images/email-logo.png` und erscheint erst nach dem Push. |
| `signatur.txt` | Reine Textfassung für Programme ohne HTML. |

Das Logo selbst liegt in `images/email-logo.png` (472 x 59 px, auf Weiß, mehr als doppelte Auflösung für scharfe Darstellung, angezeigt mit 190 px Breite).

## Outlook (klassisch, Windows)

1. `signatur-outlook.html` im Browser öffnen (Doppelklick).
2. `Strg + A`, dann `Strg + C`.
3. In Outlook: **Datei > Optionen > E-Mail > Signaturen > Neu**, Namen vergeben (z. B. "SUKE DESIGN").
4. Ins große Textfeld klicken, `Strg + V`.
5. Rechts oben unter "Standardsignatur" für **Neue Nachrichten** und bei Bedarf **Antworten/Weiterleitungen** die Signatur auswählen, mit OK speichern.

Neues Outlook / Outlook im Web: **Einstellungen > Konten > Signaturen > Neue Signatur**, einfügen mit `Strg + V`. Falls das Logo dort fehlt, den Weg über `signatur-gmail.html` nehmen (Logo per Web-Adresse).

## Gmail

Wichtig: Gmail kann Bilder in Signaturen nur über eine Web-Adresse anzeigen. Deshalb **zuerst** `images/email-logo.png` mit pushen und prüfen, ob `https://sukedesign.de/images/email-logo.png` im Browser das Logo zeigt.

1. `signatur-gmail.html` im Browser öffnen, `Strg + A`, `Strg + C`.
2. Gmail: Zahnrad > **Alle Einstellungen anzeigen** > Reiter **Allgemein** > Abschnitt **Signatur** > **Neu erstellen**.
3. Ins Textfeld klicken, `Strg + V`.
4. Unten **Standardsignatur** für neue E-Mails und Antworten wählen, ganz unten **Änderungen speichern**.

Wenn Gmail das Logo beim Einfügen nicht übernimmt: Logo im Signaturfeld löschen, auf das Bild-Symbol klicken, **Web-Adresse (URL)** wählen und `https://sukedesign.de/images/email-logo.png` eintragen. Größe "Original" lassen.

## Hinweise

- **Schriften:** Archivo und JetBrains Mono (die Schriften deiner Webseite) sind bei Empfängern meist nicht installiert. Die Signatur fällt dann automatisch auf Arial und Consolas bzw. Courier New zurück. Das Logo selbst ist ein Bild und sieht überall gleich aus.
- **Dunkelmodus:** Das Logo hat bewusst einen weißen Hintergrund und erscheint bei Empfängern mit Dunkelmodus als weiße Fläche.
- **Daten ändern:** Telefon, E-Mail und Anschrift stehen aus deinem Impressum in den HTML-Dateien. Bei Änderungen dort anpassen.
