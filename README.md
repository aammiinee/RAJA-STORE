# Raja Store

Catalogue de démonstration pour les articles du Raja Athletic Club. Le site propose un catalogue filtrable et un panier conservé dans le navigateur.

## Ouvrir le site

Ouvrir `index.html` dans un navigateur. Une connexion Internet est nécessaire pour charger Bootstrap, les icônes et les images distantes.

Pour utiliser un serveur local avec Python :

```bash
python -m http.server 8000
```

Puis ouvrir http://localhost:8000.

## Fichiers

- `index.html` — contenu du catalogue et structure de la page
- `store.css` — styles et affichage adaptatif
- `store.js` — filtres et panier

## Publier avec Git

```bash
git add .
git commit -m "Mettre à jour la boutique Raja"
git push origin main
```

Le panier est local au navigateur. Le site ne traite pas de paiement et ne transmet pas de commande.
