# tiny_iconinline

TinyMCE-Plugin für Moodle, das die CSS-Klasse `icon-inline` auf dem aktuell ausgewählten Bild toggelt.

## Funktionsweise

Ein Klick auf den Button in der TinyMCE-Symbolleiste fügt die Klasse `icon-inline` zum selektierten `<img>`-Element hinzu oder entfernt sie wieder. Der Button erscheint gedrückt, solange die Klasse vorhanden ist, und ist deaktiviert, wenn kein Bild ausgewählt ist.

**Vorher:**
```html
<img class="img-fluid" src="logo.png" alt="" width="72" height="72">
```

**Nachher:**
```html
<img class="img-fluid icon-inline" src="logo.png" alt="" width="72" height="72">
```

## Voraussetzungen

- Moodle 4.1 oder neuer (getestet bis 5.1, voraussichtlich kompatibel mit 5.2/5.3 LTS)
- TinyMCE als aktiver Texteditor

## Installation

1. Den Ordner `iconinline` nach `<moodleroot>/lib/editor/tiny/plugins/` kopieren.
2. Als Administrator *Website-Administration → Benachrichtigungen* aufrufen — Moodle installiert das Plugin automatisch.
3. Unter *Website-Administration → Plugins → Texteditoren → TinyMCE → Einstellungen* den Button **tiny_iconinline_toggle** (de-)aktivieren.

## CSS-Code ins Theme einpflegen (erforderlich)

Die Klasse `icon-inline` muss im verwendeten Theme definiert werden. Ohne diesen CSS-Code hat das Hinzufügen der Klasse keinen sichtbaren Effekt.

### Variante 1 – Zusätzliches HTML

Unter *Website-Administration → Darstellung → Zusätzliches HTML → Vor dem Schliessen von <body>*:

```html
<style>
img.icon-inline {
    padding: 0 !important;
    border-radius: 0 !important;
}
</style>
```

### Variante 2 – Raw SCSS des Themes

Im Feld *Raw SCSS* des verwendeten Themes (*Website-Administration → Darstellung → Designs → Aktuelles Design → Einstellungen → Erweiterte Einstellungen*) folgenden Code hinzufügen:

```scss
img.icon-inline {
    padding: 0 !important;
    border-radius: 0 !important;
}
```

## Lizenz

GNU GPL v3 or later — https://www.gnu.org/copyleft/gpl.html
