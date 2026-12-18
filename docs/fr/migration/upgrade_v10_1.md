# Procédure de Montée de version VitamUI V10.1

> Attention: Veuillez appliquer les procédures spécifiques à chacune des versions précédentes en fonction de la version de départ selon la suite suivante: V7.1 -> V8.0 -> V8.1 -> V9.0 -> V9.1 -> V10.1.

## Une seule application frontend

À partir de la V10.1, les applications frontend (identity, referential, ingest, archive-search, collect, pastis) sont des fonctionnalités du portail, qui devient l'unique application frontend :

* un seul paquet, `vitamui-ui-portal-rsc`, remplace les paquets `vitamui-ui-<application>-rsc` (il les déclare obsolètes) ;
* un seul vhost nginx sert toutes les pages et relaie l'API de chaque fonctionnalité (`/<application>-api`) avec le certificat client de son application. Les certificats et les contextes de sécurité sont donc inchangés ;
* les URL ne changent pas (`/identity/user/...`, `/referential/...`) : les favoris restent valides ;
* la zone admin (`[hosts_ui_identity_admin]`) ne fait plus que relayer `/identity-admin-api` avec son certificat.

## Adaptation des sources de déploiement ansible

### Inventaire

Les groupes `[hosts_ui_<application>]` sont remplacés par un seul groupe `[hosts_ui]` :

```ini
[zone_vitamui_ui:children]
hosts_ui
hosts_ui_design_system

[hosts_ui]
# Les machines de l'ancien groupe [hosts_ui_portal]

[hosts_ui_design_system]
```

> Un inventaire qui déclare encore `[hosts_ui_portal]` reste utilisable : ses machines sont prises comme celles de `[hosts_ui]`. Les groupes `[hosts_ui_identity]`, `[hosts_ui_referential]`, `[hosts_ui_ingest]`, `[hosts_ui_archive_search]`, `[hosts_ui_collect]` et `[hosts_ui_pastis]` ne sont plus lus.

Lors de la montée de version, les certificats de la collection `security.certificates` sont réinsérés à partir de cet inventaire, une seule fois : il doit donc déclarer `[hosts_ui]` (ou `[hosts_ui_portal]`).

Conservez une copie de l'inventaire de la version précédente : elle sert à la procédure de nettoyage après la montée de version.

### Variables

Les variables `vitamui.ui_<application>` restent lues pour les paramètres propres à chaque fonctionnalité (`base_url`, `reassignment_enabled`, `offline_services`…), qui sont regroupés dans le `config.json` du portail. Leur `port_service` n'est plus utilisé, sauf pour `ui_portal`, `ui_identity_admin` et `ui_design_system`.

Les champs non triables (`query_non_sortable_fields`) de `ui_archive_search` et de `ui_collect` sont fusionnés dans le `config.json` du portail : un champ non triable pour l'une des deux fonctionnalités l'est pour les deux. Si ces deux listes diffèrent sur votre plateforme, vérifiez que les tris ainsi retirés de l'une ou l'autre recherche sont acceptables.

### Mongonaut remplace mongo-express

L'interface web d'administration de MongoDB, mongo-express, est remplacée par [Mongonaut](https://github.com/withzu/mongonaut). Mongonaut s'exécute dans un conteneur Docker, piloté par le service systemd `vitamui-mongonaut` : Docker est installé sur les machines concernées si besoin, et l'image `thezucompany/mongonaut` est téléchargée depuis Docker Hub (prévoir l'accès, éventuellement via le proxy `http_proxy_environnement`). Lors du déploiement, le paquet `vitamui-mongo-express` est désinstallé.

* Inventaire : le paramètre `mongo_express_enabled` devient `mongonaut_enabled`. L'ancien nom est encore lu lorsque le nouveau est absent.
* Variables : le fichier `mongo_express_vars.yml` est remplacé par `mongonaut_vars.yml` (variable `mongonaut`). L'URL d'accès devient `/mongonaut-<mongo_cluster_name>/`.
* Lecture seule : Mongonaut est par défaut en lecture seule (`mongonaut.readonly: true`), les écritures et suppressions sont interdites.
* Docker déjà installé : le rôle `docker`, qui configure aussi le proxy du démon Docker (`http_proxy_environnement`), n'est appliqué que si Docker est absent. Sur une machine où Docker est déjà installé, vérifier que le démon accède à Docker Hub, si besoin via ce proxy.
* Mongonaut désactivé : sur une machine qui portait mongo-express et où Mongonaut n'est pas activé, mongo-express n'est pas désinstallé par le déploiement. Le retirer avec `ansible-vitamui-exploitation/uninstall.yml --tags mongo-express`, en limitant l'exécution à ces machines (`--limit`) : le service, son paquet et sa déclaration Consul sont supprimés.
* Page d'accueil et *reverse proxy* : le lien « Mongonaut » et le `ProxyPass` sont déployés par `ansible-vitamui-extra/vitamui_extra.yml`, pas par le master playbook. Là où ce playbook est utilisé, hors production uniquement (il ne doit pas être appliqué en production), le relancer après la montée de version.
* Vault : dans `vault-mongodb.yml`, le bloc `mongo_express.basicauth` est remplacé par `mongonaut.auth` : `password`, le mot de passe demandé par Mongonaut, et `secret`, qui signe les cookies de session (au moins 32 caractères). Sans mot de passe, Mongonaut ne demande pas d'authentification. Hors mode `dev`, le déploiement refuse Mongonaut sans mot de passe ou hors lecture seule.

```yaml
mongonaut:
    auth:
        password: <mot de passe>
        secret: <secret aléatoire d'au moins 32 caractères>
```

---

## Application de la montée de version

### Lancement du master playbook VitamUI

> Cette opération doit être effectuée avec les sources de déploiement de la V10.1 et le nouvel inventaire.

```sh
ansible-playbook -i environments/<inventaire> ansible-vitamui/vitamui.yml --ask-vault-pass
```

---

## Procédures à exécuter APRÈS la montée de version

### Suppression des anciennes applications frontend

> Cette opération doit être effectuée avec les sources de déploiement de la V10.1 et l'inventaire de la version précédente.

Le playbook suivant supprime, sur les machines des zones UI et admin, les paquets, les vhosts nginx et les ressources statiques des anciennes applications, puis recharge nginx. Les certificats clients sont conservés, car le portail les utilise.

```sh
ansible-playbook -i environments/<inventaire_precedent> ansible-vitamui-migration/migration_vitamui_101.yml --ask-vault-pass
```

### Service workers des navigateurs

Les anciennes applications enregistraient leur propre service worker (portée `/<application>/`). Le vhost du portail leur substitue le « safety worker » d'Angular, qui se désinscrit. Il vide aussi tous les caches de service worker Angular du domaine, y compris celui du portail, qui sont reconstitués au chargement suivant. Aucune action n'est nécessaire de la part des utilisateurs : au plus tard au deuxième chargement d'une page, elle est servie par le portail.
