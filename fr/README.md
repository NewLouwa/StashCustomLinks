# Stash Custom Links

[English](../README.md) · [Installation et mise à jour](#installation) · [Exemple guidé](#exemple) · [Dépannage](#aide)

**Placez vos raccourcis préférés à côté de Scènes et Images ou gardez-les à portée de clic quand le menu est fermé.** Regroupez les boutons de vos plugins et ajoutez jusqu’à trois liens web. Chaque navigateur peut avoir son propre classement.

![Menu de Stash ouvert avec Cinéma dans la grille principale, Guide dans Outils et Casque VR dans Lecture](images/menu.png)

*Cinéma rejoint les catégories principales. Les autres raccourcis restent classés en dessous, avec le bouton Organiser à droite.*

<a name="installation"></a>

## Installation et mise à jour

Testé avec **Stash 0.32.1** et **Custom Links 1.2.0**. Le plugin fonctionne dans le navigateur avec l’interface native de Stash. Aucun thème, CSS personnalisé, conteneur ou logiciel supplémentaire requis.

1. Ouvrez **Paramètres → Plugins → Plugins disponibles → Ajouter une source**. Si vous utilisez déjà NewLouwa, passez à l’étape suivante. Indiquez `NewLouwa` comme nom et `newlouwa` comme chemin local. Collez cette URL.

   ```text
   https://newlouwa.github.io/Stash-Plugins/index.yml
   ```

2. Dépliez **NewLouwa**, cochez **Stash Custom Links** et cliquez sur **Installer**. Actualisez la page.
3. Ouvrez **☰ → Organiser**. Si aucun raccourci n’est encore détecté, ajoutez d’abord un lien comme dans l’exemple ci-dessous.

**Mises à jour** · Dans **Plugins installés**, recherchez les mises à jour, sélectionnez Custom Links, cliquez sur **Mettre à jour** et actualisez la page. Conservez la source d’origine si le plugin est déjà installé. Utilisez une seule méthode d’installation par instance.

<details>
<summary>Installation manuelle par ZIP et désinstallation</summary>

Décompressez [stash_custom_links.zip](../dist/stash_custom_links.zip) dans un dossier `stash_custom_links` du répertoire des plugins de Stash. Le fichier YAML, les deux scripts et la feuille de style doivent se trouver directement dans ce dossier. Cliquez sur **Recharger les plugins** et actualisez la page. Pour une mise à jour manuelle, remplacez les fichiers dans ce même dossier.

Pour retirer le plugin, utilisez **Désinstaller** si Stash le gère. Sinon, supprimez uniquement le dossier installé manuellement. Rechargez les plugins et actualisez la page. Les préférences du navigateur peuvent subsister.

</details>

<a name="exemple"></a>

## Exemple guidé

Dans **Paramètres → Plugins → Stash Custom Links**, réglez **Langue** sur `fr` et remplissez les trois emplacements. Remplacez les adresses fictives par des pages accessibles depuis votre navigateur. Chaque lien ouvre un nouvel onglet.

| N° | Nom | URL d’exemple | Icône |
| --- | --- | --- | --- |
| 1 | Guide | `https://example.org/guide` | `link` |
| 2 | Cinéma | `https://example.org/cinema` | `play` |
| 3 | Casque VR | `https://example.org/vr` | `vr` |

Enregistrez, actualisez la page et ouvrez **☰ → Organiser**.

1. Remontez **Cinéma** au-dessus de **Guide** avec ↑. Saisissez **Lecture** pour Cinéma et Casque VR, puis **Outils** pour Guide.
2. Cochez **Principale** pour Cinéma. Sa catégorie devient grisée. Décochez cette case pour remettre Cinéma dans Lecture.
3. Cochez **Barre** pour Cinéma et Casque VR. Laissez les deux cases vides pour Guide. Cliquez sur **Enregistrer**.

![Fenêtre Organiser avec les deux cases cochées pour Cinéma, aucune pour Guide et seulement Barre pour Casque VR](images/organize.png)

*Principale agit sur la grille du menu ouvert. Barre agit sur le menu fermé. Les flèches déplacent les raccourcis. La première entrée visible de chaque catégorie détermine sa position.*

![Barre repliée avec Cinéma et Casque VR à côté des commandes natives](images/bar.png)

*Fermez le menu. Cinéma et Casque VR restent accessibles. Vous retrouverez Guide dans Outils.*

## Réglages et confidentialité

- **Liens** · Effacez une URL pour masquer son emplacement. Sans nom, le plugin affiche le nom d’hôte. Les icônes disponibles sont `link`, `play` et `vr`. Choisir une icône ne lance ni n’installe de lecteur.
- **Langue** · Utilisez `en` (anglais par défaut) ou `fr`. **Liens uniquement** conserve les liens et rétablit la navigation d’origine. Actualisez la page après toute modification des paramètres du plugin.
- **Visibilité** · Tous les utilisateurs de l’instance ont accès aux liens configurés. Le navigateur conserve localement le classement et les adresses pour chaque site. Les comptes qui utilisent le même profil de navigateur sur ce site partagent ces préférences. N’insérez jamais de mot de passe ni de jeton dans les URL.
- **Classement par défaut** · Les administrateurs peuvent coller ce préréglage JSON facultatif dans le champ correspondant. Reprenez les libellés exacts des raccourcis détectés. Les choix déjà enregistrés restent prioritaires.

```json
{"primary":["Cinéma"],"groups":{"Outils":["Guide"],"Lecture":["Cinéma","Casque VR"]}}
```

<a name="aide"></a>

## Dépannage

| Symptôme | Vérification |
| --- | --- |
| Organiser est absent | Désactivez **Liens uniquement**, ajoutez un lien valide, actualisez et ouvrez ☰. L’éditeur apparaît dès qu’un raccourci est détecté. |
| Un lien manque | Utilisez une adresse HTTP ou HTTPS distincte sans identifiants intégrés. Les destinations mal formées ou en double sont ignorées. |
| Un bouton reste à sa place | Le plugin détecte les liens et boutons simples avec libellé, même ajoutés tardivement. Les formulaires, menus complexes et commandes sans nom restent en place. Certaines extensions exigent un clic direct sur leur bouton d’origine. |
| Le classement diffère ailleurs | Le stockage dépend du profil de navigateur et de l’adresse du site. Autorisez le stockage local et enregistrez à nouveau. |

**Périmètre des tests** · Les captures proviennent d’une instance Stash Docker isolée, avec des liens fictifs et une bibliothèque vide. L’installation depuis le catalogue commun, le tri, les épingles, la persistance après actualisation et l’ouverture dans un nouvel onglet ont été vérifiés dans Edge. L’installation manuelle par ZIP a aussi été testée sur une instance vierge de Stash 0.32.1 sous Windows avec **Recharger les plugins**. Les adresses d’exemple sont fictives.

[Historique](CHANGELOG.md) · [Signalement privé](SECURITY.md) · [Licence MIT](../LICENSE)
