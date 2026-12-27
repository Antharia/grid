# Grid — décisions de conception

## Objectif
Transformer le laptop en instrument de composition et de performance jouable
au clavier. Distinguer une surface de contrôle programmable de ses applications.
Le premier cas d'usage est une groovebox minimaliste, mono-piste, à samples WAV.

## Surface
16 pas consécutifs sur 2 lignes, AZERTY :
```
A Z E R  U I O P
Q S D F  J K L M
```
T, Y, G, H restent réservées hors édition. La rangée numérique pourra sélectionner
les vues dans une itération future. Pas de souris nécessaire pour programmer.

## Interaction
Paint : dépôt d'un événement complet ; remplacement systématique, même si le pas
est occupé. Select : sélection avant action ; V étend la sélection jusqu'à un
autre pad inclus. Edit : h/l change de champ, j/k ajuste la valeur, Entrée valide,
Échap annule. Tab bascule Paint/Select. Suppr efface ; undo/redo par geste,
y compris une édition collective, sans entrée pour un dépôt identique.
Le pinceau n'est pour l'instant pas inclus dans l'historique.

## Périmètre du prototype 01
Une mesure et un seul flux de 16 pas ; un événement par pas (sample et vélocité).
120 BPM, lecture en boucle, WAV générés et importables, sans effet ni persistance.
Le moteur sonore intégré est minimal : il joue des WAV, sans synthèse temps réel.
MIDI/OSC et SuperDirt sont différés, pas imposés au modèle musical.

## Pistes futures (non validées)
Vues de hauteur, sample, effets et arrangement ; microtiming ; probabilités ;
mutations et métaséquençage ; corpus de motifs ; sorties MIDI/OSC. Ne pas élargir
le prototype avant validation de l'ergonomie.

## Références (concepts, pas de reproduction des interfaces)
- Monome Grid : surface programmable — https://monome.org/docs/grid/
- Dirtywave M8 : édition compacte — https://dirtywave.com/pages/resources-downloads
- Kakoune : sélection avant action — https://kakoune.org/
- Polyend Play+ : échantillon par pas, motifs et transformations — https://polyend.com/downloads/play-plus-downloads/
- Cirklon : programmation des séquences — https://www.sequentix.com/pages/cirklon-p3-downloads
- Elektron Digitakt II : paramètres par pas — https://www.elektron.se/support-downloads/digitakt-ii
- Elektron Octatrack MKII : scènes et transitions — https://www.elektron.se/support-downloads/octatrack-mkii
