# MiniBlog Explorer

Mini-projet React JS : parcourir des articles de blog, lire leurs commentaires, consulter le profil des auteurs, gérer des favoris et publier un article.
Les données viennent de l'API de test [JSONPlaceholder](https://jsonplaceholder.typicode.com).

## Fonctionnalités

- Liste des 100 articles avec recherche par titre en temps réel (sans nouvel appel API)
- Détail d'un article : contenu, lien vers l'auteur, commentaires, bouton favori, bouton retour
- Liste des 10 auteurs et profil de chaque auteur avec ses articles
- Favoris partagés entre les pages (Context) et conservés après rechargement (localStorage)
- Création d'un article (requête POST simulée par l'API), puis redirection vers la liste
- Messages « Chargement... » et messages d'erreur ; page 404

## Captures d'écran

| Accueil | Articles (recherche « dolor ») |
|---|---|
| ![Accueil](docs/captures/01-accueil.png) | ![Articles](docs/captures/02-articles.png) |
| **Détail d'un article** | **Favoris** |
| ![Détail](docs/captures/03-detail.png) | ![Favoris](docs/captures/04-favoris.png) |
| **Nouvel article** | |
| ![Nouvel article](docs/captures/05-nouveau.png) | |

## Installation et lancement

```bash
npm install
npm run dev
```

## Routes

| Route | Page | Contenu |
|---|---|---|
| `/` | Home | Présentation et liens |
| `/articles` | PostsList | Liste et recherche |
| `/articles/:id` | PostDetail | Article, auteur, commentaires, favori |
| `/auteurs` | UsersList | Cartes des auteurs |
| `/auteurs/:id` | UserProfile | Profil et articles de l'auteur |
| `/nouveau` | NewPost | Formulaire de création (POST) |
| `/favoris` | Favorites | Articles favoris |
| `*` | NotFound | Page 404 |

## Notions utilisées

useState, useEffect, useContext, hook personnalisé useFetch, useMemo, useParams, useNavigate, Link, NavLink.

## Remarque

JSONPlaceholder simule la création : la réponse du POST contient `id: 101`, mais l'article n'apparaît pas dans `GET /posts`.