# Grid / 01

Ouvrir index.html dans Firefox ou Chromium. Pas d'installation.
Quatre WAV originaux incorporés dans le fichier HTML et inclus séparément dans
l'archive, avec le générateur Python. + WAV ajoute des samples locaux à la session.

## Modes
- Paint (par défaut) : chaque pad dépose une copie complète du pinceau. Un pas
  occupé est remplacé, jamais effacé par un nouveau dépôt identique.
- Select : les pads sélectionnent. A V R sélectionne les pas 1–4.
- Tab alterne Paint et Select.
- Entrée ouvre Edit (pinceau en Paint, sélection en Select).
- En Edit, h/l choisit le champ, j/k diminue/augmente la valeur, J/K modifie la
  vélocité par dizaines ; Entrée confirme, Échap annule.

## Historique et lecture
- Suppr efface le dernier pas visé en Paint ou la sélection en Select.
- Ctrl+Z annule, Ctrl+Y ou Ctrl+Maj+Z rétablit.
- Un dépôt, une édition collective confirmée ou un effacement compte pour une
  opération. Les dépôts identiques ne créent pas d'entrée. L'historique concerne
  le pattern (pas le pinceau), jusqu'à 128 opérations. Une nouvelle modification
  du pattern après undo supprime la branche redo.
- Espace : lecture/arrêt. La lecture reprend au pas 1.
- Une piste, une mesure de 4/4, 120 BPM fixes, aucune sauvegarde.

## Développement

Le prototype est une page autonome HTML/CSS/JavaScript utilisant Web Audio.
Pour régénérer les WAV d'origine : `python3 make_samples.py`.
Pour exécuter les tests du modèle : `node tests/model.test.js`.
Ces tests simulent le DOM et Web Audio ; ils ne constituent pas une validation
du rendu sonore ni de la latence sur un ordinateur réel.

Le prototype 00 est accessible dans l'historique Git : sélection d'un pas puis
édition de son sample et de sa vélocité. Le prototype 01 introduit le pinceau,
les modes d'interaction et l'historique de modifications.
