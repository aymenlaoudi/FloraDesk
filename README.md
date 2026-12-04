# FloraDesk

Application web pour gérer l'inventaire d'une pépinière et consulter la météo selon la ville. Projet réalisé en JavaScript Vanilla, sans framework, dans le cadre de la formation YouCode.

## Fonctionnalités

- Tableau de bord : nombre de références, quantité totale et valeur du stock
- Ajout, modification et suppression d'une plante
- Validation des formulaires avec des Regex
- Badge "Stock critique" quand la quantité est inférieure ou égale à 5
- Recherche par nom, filtre par catégorie et tri (nom, prix, quantité)
- Pagination des cartes
- Météo par ville (température, vent, précipitations) avec un conseil d'entretien
- Sauvegarde des données dans le localStorage
- Affichage adapté au mobile, à la tablette et au desktop

## Technologies

- HTML5
- Tailwind CSS
- JavaScript (ES6+)
- API Open-Meteo
- Git et GitHub


## Structure

```
index.html
data/plants.json
src/output.css
js/
  api.js
  meteo.js
  render.js
  plants.js
  validators.js
```

## Auteur

Aymen Laoudi