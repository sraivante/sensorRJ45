# Codex One-Command Build

Use this folder to bootstrap/build the full repository in one command.

## Command

From repo root:

```bat
.codex\build.cmd
```

## What It Does

1. Verifies `node`, `npm`, and `mvn` are available.
2. Installs frontend dependencies.
3. Builds frontend assets.
4. Builds backend jar with Maven (`-DskipTests clean package`).

## Output

Backend jar:

`target\monitor-0.0.1-SNAPSHOT.jar`

