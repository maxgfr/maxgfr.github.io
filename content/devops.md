+++
title = "DevOps : du commit à la production"
description = "DevOps freelance : intégration et livraison continues, Docker, Kubernetes, AWS et GitHub Actions. Ma chaîne expliquée étape par étape, avec une vraie exécution."
template = "devops.html"

[extra]
seo_title = "DevOps freelance : CI/CD, Docker, Kubernetes | Maxime Golfier"
lede = "Écrire le code ne suffit pas : il faut le tester, le livrer, et pouvoir revenir en arrière. Je monte la chaîne qui va du commit à la production, et je m’en sers tous les jours sur mes propres projets."
cta = "Parlons de votre projet"
cta_more = "Ce que je fais en freelance"
chain_title = "La chaîne, étape par étape"
run_title = "Une vraie exécution"

[[extra.chain]]
name = "Commit"
text = "Un changement, un message clair. C’est lui qui décidera du numéro de version."
proof = "Commits signés, au format Conventional Commits."

[[extra.chain]]
name = "Vérifier"
text = "Types, lint, tests unitaires et tests dans de vrais navigateurs, lancés en parallèle."
proof = "Tous mes dépôts publics, plus de 120, ont leurs vérifications automatiques."

[[extra.chain]]
name = "Sécuriser"
branch = true
text = "Pendant ce temps : dépendances à jour, paquets compromis repérés, secrets qui ne sortent pas."
proof = "Dependabot, et mes outils : [package-checker.sh](https://github.com/maxgfr/package-checker.sh), [secretgate](https://github.com/maxgfr/secretgate), [ultrasec](https://github.com/maxgfr/ultrasec)."

[[extra.chain]]
name = "Construire"
text = "Le même résultat sur chaque machine : image Docker, binaire, paquet ou site statique."
proof = "Pour Linux, macOS et Windows selon les projets."

[[extra.chain]]
name = "Publier"
text = "La version, ses notes et les paquets partent ensemble, sans étape à la main."
proof = "npm, [Homebrew](https://github.com/maxgfr/homebrew-tap), GitHub Releases, images de conteneurs, GitHub Pages. 90 de mes projets ont des versions publiées."

[extra.run]
longest = 427
caption = "[Cursus](https://maxgfr.github.io/cursus/), 23 décembre 2026 : la suite complète avant de livrer la [version 1.27.2](https://github.com/maxgfr/cursus/releases/tag/v1.27.2). 1 h 15 de vérifications découpées en 13 tâches, dont la plus longue dure 7 minutes."
jobs = [
  { name = "types, lint, unités, build", seconds = 427, time = "7 min 07" },
  { name = "Chrome, ordinateur 1/3", seconds = 274, time = "4 min 34" },
  { name = "Chrome, ordinateur 2/3", seconds = 245, time = "4 min 05" },
  { name = "Chrome, ordinateur 3/3", seconds = 273, time = "4 min 33" },
  { name = "Safari, ordinateur 1/3", seconds = 353, time = "5 min 53" },
  { name = "Safari, ordinateur 2/3", seconds = 404, time = "6 min 44" },
  { name = "Safari, ordinateur 3/3", seconds = 384, time = "6 min 24" },
  { name = "Safari, iPad 1/3", seconds = 369, time = "6 min 09" },
  { name = "Safari, iPad 2/3", seconds = 340, time = "5 min 40" },
  { name = "Safari, iPad 3/3", seconds = 342, time = "5 min 42" },
  { name = "Safari, iPhone 1/3", seconds = 352, time = "5 min 52" },
  { name = "Safari, iPhone 2/3", seconds = 375, time = "6 min 15" },
  { name = "Safari, iPhone 3/3", seconds = 395, time = "6 min 35" },
]
+++

---

## Ce que je peux monter chez vous

- **Une intégration continue qui dit la vérité** : rapide, reproductible, et rouge seulement quand quelque chose est cassé
- **Des livraisons sans cérémonie** : fusionner suffit, et revenir en arrière aussi
- **Des conteneurs et un cloud à votre taille** : Docker d'abord, Kubernetes quand il se justifie
- **Une chaîne d'approvisionnement propre** : dépendances suivies, droits limités, secrets hors du code

---

## Où je l'ai fait

- **IBM France** : prototypes clients conteneurisés et déployés sur le Kubernetes d'IBM Cloud
- **Sinaps** : architecture, infrastructure et sécurité de la plateforme sur AWS, avec CI/CD
- **beta.gouv.fr** : tests unitaires, d'intégration et de bout en bout du Code du travail numérique, en CI/CD
- **Mes projets** : une soixantaine d'applications en ligne, une quarantaine d'outils sur Homebrew, remis à jour par des tâches automatiques

---

## Mes outils

Docker, Kubernetes, GitHub Actions, AWS, IBM Cloud, OVH, semantic-release, Trivy, Semgrep, gitleaks, PostgreSQL, MongoDB, Bash.
