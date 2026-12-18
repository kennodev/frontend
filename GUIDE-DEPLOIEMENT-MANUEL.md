# Déploiement manuel (simple) — frontend

## Règle d'environnement

- Branche `develop` = **DEV** (site port `3044`, API `3045`)
- Branche `main` = **PROD** (site port `3046`, API `3047`)

## Comment les secrets/environnements fonctionnent

- `.env.example` est dans Git (modèle).
- `.env` est **local à chaque machine** (non commité) : c’est là que tu mets les valeurs/secrets.
- Donc DEV et PROD ont des `.env` différents, chacun sur sa machine/environnement.
- Changer de branche Git **ne change pas** `.env` (normal, il n’est pas versionné). À toi de vérifier que `.env` correspond bien à la branche.

## Déploiement (DEV ou PROD)

1. Choisir la branche
```bash
git checkout develop   # DEV
# ou
git checkout main      # PROD
```

2. Mettre à jour le code
```bash
git pull
```

3. Créer/adapter `.env` (manuel)
```bash
cp .env.example .env   # première fois seulement
```

Puis éditer `.env` :

### DEV
- `PORT=3044`
- `API_URL=http://localhost:3045`
- `NEXT_PUBLIC_APP_URL=http://localhost:3044`
- `AUTH_MOCK=true` (si besoin)

### PROD
- `PORT=3046`
- `API_URL=http://localhost:3047` (ou URL publique de l'API)
- `NEXT_PUBLIC_APP_URL=http://localhost:3046` (ou domaine réel)
- `AUTH_MOCK=false`

4. Lancer
```bash
docker compose up -d --build
```

5. Vérifier
```bash
curl http://localhost:3044/   # DEV
curl http://localhost:3046/   # PROD
```

## Mise à jour

```bash
git pull
docker compose up -d --build
```

## Logs / arrêt

```bash
docker compose logs -f frontend
docker compose down
```

## CI/CD (GitHub Actions)

Le workflow `.github/workflows/deploy.yml` déploie automatiquement sur le serveur à chaque push :
- push sur `develop` -> déploie DEV
- push sur `main` -> déploie PROD

### Prérequis serveur (une fois)
- Repo cloné dans `~/groupe-8/frontend`
- `.env` créé manuellement sur le serveur (bonnes valeurs DEV/PROD)
- Docker + Docker Compose installés
- Le serveur peut faire `git fetch` sur le repo GitHub

### Secrets GitHub à configurer (Settings > Secrets and variables > Actions)
- `SSH_HOST` : IP/host du serveur
- `SSH_USER` : utilisateur SSH (ex. `ubuntu`)
- `SSH_PRIVATE_KEY` : clé privée SSH autorisée sur le serveur
- `SSH_PORT` (optionnel, défaut `22`)

### Ce que fait le pipeline
1. Connexion SSH au serveur
2. `git fetch/reset` sur la branche poussée
3. Vérifie que `.env` existe
4. `docker compose up -d --build`
5. Healthcheck local

## Notes

- Ne jamais committer `.env`.
- Le backend doit être lancé et accessible via `API_URL`.
- Si le frontend tourne en conteneur Docker et le backend sur la même machine (hors conteneur), utiliser `API_URL=http://host.docker.internal:3045` (dev) / `3047` (prod).
- Ports groupe 8 : site dev `3044`, API dev `3045`, site prod `3046`, API prod `3047`.