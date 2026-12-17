# Stash Custom Links

[English](../README.md) · Version 1.0.0

Ajoutez jusqu’à trois raccourcis au menu de navigation de Stash. Chaque lien ouvre un nouvel onglet. Le plugin fonctionne dans le navigateur sans service supplémentaire, Python ou Node.js.

## Installation

**Depuis une source publiée** — Ouvrez Paramètres → Plugins → Plugins disponibles → Ajouter une source. Collez l’URL brute de [dist/index.yml](../dist/index.yml) depuis le dépôt de publication. Installez **Stash Custom Links** et actualisez la page.

https://raw.githubusercontent.com/NewLouwa/StashCustomLinks/main/dist/index.yml

**Depuis le ZIP** — Décompressez [stash_custom_links.zip](../dist/stash_custom_links.zip) dans un nouveau dossier `stash_custom_links` du répertoire des plugins de Stash. Le manifeste et le JavaScript doivent se trouver directement dans ce dossier. Rechargez les plugins puis la page. Utilisez une seule méthode d’installation.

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
