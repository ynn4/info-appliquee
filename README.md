# info-appliquee

Petit site pour centraliser les supports de cours de la filière **Informatique Appliquée** (FSAC — UH2C), classés par semestre avec des liens vers des dossiers Drive.

J'en avais marre de chercher les cours dans des dizaines de dossiers Drive différents, donc j'ai fait un truc simple pour tout regrouper au même endroit. Comme je passe ma vie dans un terminal, j'ai voulu que le site ressemble à ça — avec une vraie séquence de boot, un `neofetch`, et une barre de recherche qui marche comme une vraie ligne de commande (pas juste un champ de recherche classique).

## Démo

Site en ligne : *https://ynn4.github.io/info-appliquee/*

## Fonctionnalités

- Arborescence `S1/` → `S4/` avec les modules de chaque semestre
- Clique sur un module pour ouvrir son dossier Drive
- Barre de commande interactive — tape `find . -name "*python*"`, `grep sécurité`, `ls` ou `clear` et appuie sur Entrée
- Séquence de boot + `neofetch` animés au chargement
- Responsive, accessible au clavier, respecte `prefers-reduced-motion`

## Structure du projet

```
├── index.html       → structure de la page
├── css/
│   └── style.css    → tout le style
└── js/
    ├── data.js       → les modules + logo ASCII
    └── app.js        → logique (arbre, barre de commande, animation de boot)
```

## Stack

HTML / CSS / JS vanilla, sans framework, sans dépendance. Polices : [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) et [IBM Plex Sans](https://fonts.google.com/specimen/IBM+Plex+Sans).


---

Rien ne marche tant que ça marche. Ne touchez à rien.