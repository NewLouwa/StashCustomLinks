# Stash Custom Links

[English](../README.md) · Version 1.2.0

Ajoutez jusqu’à trois raccourcis au menu de navigation de Stash. Chaque lien ouvre un nouvel onglet. Le plugin fonctionne dans le navigateur sans service supplémentaire, Python ou Node.js.

## Organiser le menu

Ouvrez le menu **☰** puis cliquez sur **Organiser** à droite de la première catégorie. Cette fonction est disponible à partir de la version 1.1.0. Si le bouton manque, vérifiez que **Liens uniquement** est désactivé puis actualisez la page.

![Menu ouvert avec le bouton Organiser à droite de Lecteurs et la catégorie Outils en dessous](images/menu.png)

1. **Créez une catégorie** en saisissant son nom dans le champ à droite du raccourci. Tapez `Lecteurs` pour Stash-VR, puis sélectionnez ce même nom pour Audio. Tapez `Outils` pour Stats.
2. **Déplacez un raccourci** avec **↑** et **↓**. Remontez Stash-VR au-dessus d’Audio pour le placer en premier. Pour afficher Outils avant Lecteurs, remontez Stats au-dessus des deux lecteurs. La première ligne de chaque catégorie détermine sa position.
3. Cochez **Principale** pour placer un raccourci après les catégories natives. Décochez-la pour retrouver sa catégorie précédente. **Barre** permet de le garder visible quand le menu est fermé. Les deux cases sont indépendantes. Cliquez sur **Enregistrer** pour conserver vos choix dans ce navigateur.

Le paramètre **Classement par défaut** accepte un préréglage JSON facultatif, par exemple `{"primary":["Audio","GIFs"],"groups":{"Lecture":["Audio","GIFs","TV"]}}`. Les noms doivent correspondre aux libellés détectés. Les choix déjà enregistrés dans le navigateur restent prioritaires. Aucun CSS ni JavaScript personnalisé requis.

![Fenêtre de classement avec Stash-VR et Audio cochés, Stats décoché et les flèches de déplacement à droite](images/organize.png)

Refermez le menu. Stash-VR et Audio restent dans la barre dans cet ordre. Stats reste accessible dans le menu déplié.

![Barre de navigation repliée avec Stash-VR suivi d’Audio](images/bar.png)

Les préférences (dont les adresses des liens classés) restent dans le stockage local du navigateur pour cette origine, partagé entre comptes du même profil. Évitez les URL avec des secrets. Les boutons absents restent mémorisés. Le mode **Liens uniquement** restaure la présentation d’origine après actualisation. Stash natif suffit. Ember est facultatif.

La détection cible les liens et boutons simples avec libellé dans les groupes de navigation Stash 0.32.1. Les menus complexes, formulaires et commandes sans nom restent à leur place. Les doublons sont identifiés par URL ou, pour une action, par identifiant ou libellé. Une extension qui exige un clic physique sur son bouton original ou un ancrage visible peut être incompatible.

## Installation et mise à jour

Utilisez **une seule source**. Si Custom Links est déjà installé depuis une source, conservez-la et recherchez les mises à jour. La [source directe du plugin](https://raw.githubusercontent.com/NewLouwa/StashCustomLinks/main/dist/index.yml) convient aussi si vous souhaitez uniquement ce plugin.

1. Dans **Paramètres → Plugins → Plugins disponibles**, ajoutez une seule fois la [source commune NewLouwa](https://raw.githubusercontent.com/NewLouwa/Stash-Plugins/main/index.yml). Utilisez le nom `NewLouwa` et le chemin local `newlouwa`. Les sources GitHub Pages existantes restent utilisables.
2. Sélectionnez **Stash Custom Links**, installez-le puis actualisez la page. Aucun service supplémentaire ni thème requis.
3. Pour les mises à jour, utilisez **Plugins installés**. Si vous utilisez déjà une autre source, attendez que la mise à jour y soit proposée pour éviter une double installation.

### Installation manuelle de secours

**Depuis le ZIP** — Décompressez [stash_custom_links.zip](../dist/stash_custom_links.zip) dans un nouveau dossier `stash_custom_links` du répertoire des plugins de Stash. Le manifeste, la feuille CSS et les deux fichiers JavaScript doivent se trouver directement dans ce dossier. Rechargez les plugins puis la page. Utilisez une seule méthode d’installation.

## Ajouter un raccourci

Ouvrez Paramètres → Plugins → Stash Custom Links. Enregistrez vos réglages et actualisez la page.

| Réglage | Exemple | Comportement |
| --- | --- | --- |
| 1 · URL | `http://example.org:9666/` | Remplacez cet exemple par une adresse accessible depuis votre navigateur. Laissez vide pour masquer le lien. |
| 1 · Nom | Stash-VR | Par défaut, le nom d’hôte. |
| 1 · Icône | `vr` | Choisissez `link`, `vr` ou `play`. |
| Langue | `fr` | Infobulles et libellés accessibles en français. L’anglais est utilisé par défaut. Les réglages affichent les deux langues. |

Répétez pour les emplacements 2 et 3 si nécessaire. Sur grand écran, le menu peut apparaître dans la barre supérieure. Stash-VR reste un service distinct à installer et à démarrer séparément.

## Confidentialité et dépannage

Tous les utilisateurs de cette instance peuvent voir les liens. N’y mettez aucun jeton ni mot de passe. Le plugin lit les réglages des plugins au chargement de la page. Il contacte les destinations uniquement à l’ouverture d’un lien. Il accepte HTTP et HTTPS et ignore les doublons, les adresses invalides et les identifiants intégrés à l’URL.

Si un lien manque, vérifiez son URL, rechargez la page et vérifiez la disponibilité du point d’extension MainNavBar.MenuItems. Testez l’adresse dans le même navigateur si le service est inaccessible. Retirez séparément tout ancien raccourci manuel vers la même destination.

Pour désinstaller, supprimez le plugin dans Stash ou retirez le dossier extrait manuellement, puis rechargez les plugins et la page.

## Développement

Exécutez `node --test links.test.cjs` avec Node.js 20+ et `python build.py` avec Python 3.10+. Versionnez le ZIP et son index ensemble. Actualisez la date dans le script de construction et la version dans le manifeste à chaque publication. Les tests simulent le menu. Vérifiez l’installation sur une instance isolée avant publication.

[Historique](CHANGELOG.md) · [Signalement](SECURITY.md)

[Licence MIT](../LICENSE)
