# Procédure de Montée de version VitamUI V10.0

> Attention: Veuillez appliquer les procédures spécifiques à chacune des versions précédentes en fonction de la version de départ selon la suite suivante: V7.1 -> V8.0 -> V8.1 -> V9.0 -> V9.1 -> V10.0.

## Adaptation des sources de déploiement ansible

### Nouvelle base de données MongoDB `discussions`

La V10.0 introduit une nouvelle base de données MongoDB, `discussions`, qui stocke les discussions.

Avant de procéder à la montée de version, ajoutez la configuration de cette nouvelle base sous la clé `mongodb` du fichier `environments/group_vars/all/vault-mongodb.yml` :

```sh
ansible-vault edit --vault-password-file vault_pass.txt environments/group_vars/all/vault-mongodb.yml
```

```yaml
    discussions:
        db: discussions
        user: api-discussions
        password: changeit_discussions
        roles: '[{ role: "readWrite", db: "discussions" }]'
```

Remplacez la valeur `changeit_discussions` par un mot de passe sécurisé propre à votre installation : le master playbook refuse les mots de passe par défaut et s'arrête si cette entrée est absente.

La base, ses collections et l'utilisateur associé sont ensuite créés automatiquement lors du lancement du master playbook VitamUI.

Pour que les playbooks `ansible-vitamui-exploitation/mongo_backup.yml` et `mongo_restore.yml` sauvegardent et restaurent aussi les discussions, ajoutez cette base à la variable `mongo_backup_reinstall` du fichier `environments/group_vars/all/mongodb_vars.yml` :

```yaml
mongo_backup_reinstall:
  # ...
  - db: "discussions"
    collections:
      [
        "discussions",
        "discussions_read"
      ]
```

### Secret des URL de téléchargement signées (story #16283)

La V10.0 introduit un secret dédié à la signature des URL de téléchargement. Il est notamment utilisé, sans valeur par défaut, par les services `archive-search` et `collect`.

Avant de procéder à la montée de version, ajoutez la clé `vitamui_defaults.services.download.signed_url.secret` dans le fichier `environments/group_vars/all/vault-vitamui.yml`, comme illustré dans `vault-vitamui.yml.example` :

```sh
ansible-vault edit --vault-password-file vault_pass.txt environments/group_vars/all/vault-vitamui.yml
```

```yaml
vitamui_defaults:
  services:
    download:
      signed_url:
        secret: changeit_download_signed_url_secret
```

Remplacez la valeur `changeit_download_signed_url_secret` par un secret sécurisé propre à votre installation.

## Procédures à exécuter AVANT la montée de version

### Mise à jour des dépôts (YUM/APT)

> Cette opération doit être effectuée AVANT la montée de version

Afin de pouvoir déployer la nouvelle version, vous devez mettre à jour la variable ``vitam_repositories`` sous ``environments/group_vars/all/repositories.yml`` afin de renseigner les dépôts à la version cible.

Puis exécutez le playbook suivant :

```sh
ansible-playbook -i environments/<inventaire> ansible-vitamui-extra/bootstrap.yml --ask-vault-pass
```


## Application de la montée de version

### Lancement du master playbook VitamUI

> Cette opération doit être effectuée avec les sources de déploiement de la V10.0.

```sh
ansible-playbook -i environments/<inventaire> ansible-vitamui/vitamui.yml --ask-vault-pass
```

---

## Procédures à exécuter APRÈS la montée de version

N/A
