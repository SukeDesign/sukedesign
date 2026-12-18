# sukedesign

Webdesign & Frontend-Entwicklung für Unternehmen in NRW – Website von Susana Pinho (https://sukedesign.de)
SEO- & GEO-optimiert, statisch, gehostet über GitHub Pages.

## Wichtige Dateien

| Datei | Zweck |
| --- | --- |
| `index.html`, `work.html`, `legals.html`, `404.html` | Startseite, Projekte, Rechtliches, Fehlerseite (404.html liefert GitHub Pages bei unbekannten Adressen) |
| `webdesign-nrw.html`, `webdesign-essen.html`, `frontend-entwicklung.html`, `seo-geo.html` | Landingpages zu einzelnen Leistungen (je eigenes JSON-LD und FAQ) |
| `css/raster.css`, `js/raster.js` | Eigenes Design und Skript |
| `css/bootstrap.slim.min.css` | Bootstrap, auf die genutzten Regeln reduziert (die Seiten laden diese Datei) |
| `css/bootstrap.min.css` | Vollständiges Bootstrap, nur Quelle für die Reduzierung |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Anweisungen für Suchmaschinen und KI-Systeme |
| `tools/monitoring.md` | Vorlage für die monatliche Kontrolle von Indexierung, Rankings und KI-Sichtbarkeit |

## Bootstrap neu reduzieren

Nur nötig, wenn im HTML neue Bootstrap-Klassen dazukommen (Node.js erforderlich):

```
npx purgecss --config tools/purgecss.config.cjs
npx clean-css-cli -O2 -o css/bootstrap.slim.min.css css/bootstrap.slim.min.css
```

## Bei Änderungen an der Seite

- Neue Seite: in `sitemap.xml` und `llms.txt` eintragen, `lastmod` aktualisieren, in `tools/purgecss.config.cjs` aufnehmen und die Fußzeilen-Links auf allen Seiten ergänzen.
- FAQ ändern: Fragen/Antworten auch im JSON-LD (`FAQPage`) am Ende der `<head>` anpassen.
- Leistungen ändern: JSON-LD (`hasOfferCatalog`) und `llms.txt` mitpflegen. Jede Leistung hat auf der Startseite eine eigene `id` (z. B. `#optimierung`).
