# 🎶 Strudel – Live Coding Electro Track

Ce projet est une composition **electro** réalisée avec **Strudel**, un environnement de *live coding musical* inspiré de TidalCycles.  
La musique est générée **en temps réel à partir de lignes de code**, mêlant logique algorithmique et composition musicale.

---

## 🧠 Concept

L’objectif de ce projet est d’explorer la musique comme un **système algorithmique** :
- patterns rythmiques codés
- mélodies générées par transformations mathématiques
- instruments pilotés par des fonctions (pan, cutoff, gain, delay, etc.)
- possibilité de jouer le morceau **en live** en activant/désactivant certaines pistes (break, drop, sax…)

---

## 🛠️ Technologies utilisées

- **Strudel** (live coding musical en JavaScript)
- **Web Audio API** (via Strudel)
- Samples **GM (General MIDI)** et synthèses (saw, supersaw, triangle, pad, sax)

---

## 🎹 Structure du morceau

Le morceau est composé de plusieurs couches indépendantes :

- **Mélodie principale** (sawtooth)
- **Basse** (triangle)
- **Rythme** (kick, hi-hat, clap)
- **Pad atmosphérique**
- **Voix instrumentale (Alto Sax)** – activable/désactivable en live
- **Break** (version allégée + tension avant le drop)

Chaque élément peut être manipulé dynamiquement (gain, pan, cutoff, delay…).

---

## ▶️ Comment l’exécuter

1. Ouvre Strudel dans ton navigateur :
   👉 https://strudel.cc

2. Copie le contenu du fichier principal
3. Colle-le dans l’éditeur Strudel
4. Lance l’exécution ▶️

💡 Astuce :  
Certaines pistes sont volontairement préfixées par `_` pour être activées uniquement quand nécessaire (break, sax, etc.).

---

## 🎛️ Exemple de fonctionnalités Strudel utilisées

- `n()` : patterns de notes
- `s()` : sélection d’instruments / samples
- `scale()` : gamme musicale
- `trans()` : transposition
- `pan(sine.range())` : spatialisation dynamique
- `cutoff(sine.range())` : filtrage animé
- `delay()` : profondeur et espace
- `nudge()` : humanisation rythmique
- `_pianoroll()` : visualisation des notes

---

## 🎧 Intention artistique

Ce projet se situe à la frontière entre :
- **musique électronique**
- **programmation créative**
- **composition algorithmique**

L’idée n’est pas seulement de produire un morceau, mais de **composer un système musical vivant**, modifiable et performant en temps réel.

---

## 📌 Statut

🟢 Projet en évolution  
Des variations, breaks et expérimentations supplémentaires peuvent être ajoutés.