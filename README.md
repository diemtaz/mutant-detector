# SEQ-X · Mutant Detector

Aplicación Angular que determina si una secuencia de ADN corresponde a un **mutante**, a partir de una matriz N×N de bases nitrogenadas (`A`, `T`, `C`, `G`).

Un humano es **mutante** si existe **más de una secuencia de 4 letras iguales** consecutivas, en sentido horizontal, vertical u oblicuo (diagonal en ambas direcciones).

---

## Demo

Interfaz tipo "secuenciador de laboratorio": se ingresa el ADN fila por fila, se previsualiza como matriz coloreada por base, y se muestra el veredicto (`isMutant() → true/false`).

---

## Algoritmo

```ts
isMutant(dna: string[]): boolean
```

**Estrategia:** recorrido único de la matriz (`O(N²)`), explorando desde cada celda únicamente las 4 direcciones "hacia adelante" (→, ↓, ↘, ↙). Esto evita revisar cada secuencia dos veces (no es necesario mirar también ←, ↑, ↖, ↗).

- Por cada celda y dirección, se verifica si las siguientes 3 posiciones contienen la misma base.
- Se cuenta cada secuencia válida encontrada.
- **Corte temprano:** en cuanto se detecta la **segunda** secuencia, se retorna `true` inmediatamente sin seguir recorriendo la matriz.

**Complejidad:** `O(N²)` en el peor caso (matriz sin mutaciones), con corte temprano en el caso mutante.

Implementación: [`mutant-detector.service.ts`](./src/app/services/mutant-detector.service.ts)
Tests: [`mutant-detector.service.spec.ts`](./src/app/services/mutant-detector.service.spec.ts)

---

## Stack

- Angular 17 (standalone components, sin NgModules)
- Signals para el estado del componente
- Control flow nativo (`@if` / `@for`)
- CSS con variables de diseño (sin frameworks de UI)
- Docker + Nginx para producción

---

## Ejecutar en local

**Requisitos:** Node 20+, Angular CLI

```bash
npm install
npm start
```

App disponible en `http://localhost:4200`.

---

## Ejecutar tests

```bash
npm test
```

Cubre: ejemplo del enunciado, detección horizontal/vertical/diagonal, casos negativos, minúsculas y validaciones de entrada (matriz no NxN, caracteres inválidos, ADN vacío).

---

## Ejecutar con Docker

```bash
docker-compose up --build
```

App disponible en `http://localhost:4200` (servida con Nginx).

```bash
docker-compose down
```

---

## Estructura del proyecto

```
mutant-detector/
├── src/
│   ├── app/
│   │   ├── components/dna-form/      ← pantalla principal
│   │   ├── services/
│   │   │   ├── mutant-detector.service.ts       ← algoritmo
│   │   │   └── mutant-detector.service.spec.ts  ← tests
│   │   ├── models/
│   │   ├── app.component.ts
│   │   └── app.config.ts
│   ├── styles.css                    ← design tokens globales
│   └── index.html
├── Dockerfile
├── nginx.conf
└── docker-compose.yml
```

---

## Ejemplo de uso

**Input (mutante):**
```
ATGCGA
CAGTGC
TTATGT
AGAAGG
CCCCTA
TCACTG
```
→ `isMutant() = true` (secuencia horizontal `CCCC` + diagonal `GGGG`)

---

## Repositorio

- **Autor:** Diego Fernando Marín Marín
- **GitHub:** https://github.com/diemtaz/mutant-detector
