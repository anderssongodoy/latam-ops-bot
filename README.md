# LATAM Analytics Bot

Bot modular de Discord para metricas de comunidad, reglamento, sanciones, staff y reportes.

## Estado

Esta es una base nueva. El bot viejo fue preservado en `legacy/` como referencia, pero el codigo activo vive en `src/`.

## Arquitectura

```text
src/
  config/      variables de entorno
  db/          conexion SQLite y migraciones
  discord/     cliente, eventos, comandos y permisos
  modules/     dominios del bot: community, rules, sanctions, staff, reports, game, identities
  sources/     fuentes externas opcionales: BD de links, RCON, logs, demo
  jobs/        tareas periodicas
  utils/       formato, fechas y logging
```

## Setup

1. Copia `.env.example` a `.env`.
2. Completa `DISCORD_TOKEN`, `CLIENT_ID` y `GUILD_ID`.
3. Instala dependencias:

```bash
cmd /c npm install
```

4. Crea/actualiza la base:

```bash
cmd /c npm run migrate
```

5. Registra comandos slash:

```bash
cmd /c npm run deploy:commands
```

6. Arranca el bot:

```bash
cmd /c npm start
```

## Comandos iniciales

- `/ping`
- `/bot-status`
- `/setup-canal`
- `/stats-general`

## Legado

Los archivos importantes del bot anterior estan en `legacy/`:

- `old-index.js`
- `old-db.js`
- `old-register-commands.js`
- `old-seed-reglamento.js`
- `patch-scripts/`

El reglamento viejo debe migrarse desde `legacy/old-seed-reglamento.js` al modulo `rules`.

## Datos locales y Git

La carpeta `data/` no necesita existir en el repo. El bot la crea automaticamente cuando abre SQLite usando `DATABASE_PATH=data/metricas.sqlite`.

No subas datos locales ni secretos:

- `.env`
- `node_modules/`
- `data/`
- `legacy/`
- bases SQLite como `*.sqlite`, `*.sqlite-wal`, `*.sqlite-shm`

Si se suben las migraciones SQL de `src/db/migrations/`, porque son parte del esquema del bot y permiten recrear la base en cualquier entorno.

