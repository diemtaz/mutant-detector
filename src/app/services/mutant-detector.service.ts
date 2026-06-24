import { Injectable } from '@angular/core';

/**
 * Direcciones de búsqueda de secuencias, evitando duplicar el trabajo:
 * solo se exploran las 4 direcciones "hacia adelante" desde cada celda
 * (→, ↓, ↘, ↙), así cada secuencia se cuenta una sola vez sin
 * necesidad de revisar las direcciones opuestas (←, ↑, ↖, ↗).
 */
const DIRECTIONS: ReadonlyArray<[number, number]> = [
  [0, 1],   // horizontal →
  [1, 0],   // vertical ↓
  [1, 1],   // diagonal principal ↘
  [1, -1],  // diagonal secundaria ↙
];

const SEQUENCE_LENGTH = 4;
const MUTANT_THRESHOLD = 1; // "más de una secuencia" = al menos 2
const VALID_BASES = new Set(['A', 'T', 'C', 'G']);

@Injectable({ providedIn: 'root' })
export class MutantDetectorService {

  /**
   * Determina si una secuencia de ADN corresponde a un mutante.
   * Un humano es mutante si existe MÁS DE UNA secuencia de 4 letras
   * iguales consecutivas, en sentido horizontal, vertical u oblicuo.
   *
   * Complejidad: O(N²) — cada celda se visita una vez por cada una
   * de las 4 direcciones, con corte temprano (early exit) en cuanto
   * se detecta la segunda secuencia.
   */
  isMutant(dna: string[]): boolean {
    const grid = this.validateAndParse(dna);
    const n = grid.length;
    let sequencesFound = 0;

    for (let row = 0; row < n; row++) {
      for (let col = 0; col < n; col++) {
        for (const [dRow, dCol] of DIRECTIONS) {
          if (this.hasSequenceFrom(grid, row, col, dRow, dCol, n)) {
            sequencesFound++;
            if (sequencesFound > MUTANT_THRESHOLD) {
              return true; 
            }
          }
        }
      }
    }

    return false;
  }

  /**
   * Verifica si a partir de (row, col), avanzando en la dirección
   * (dRow, dCol), hay 4 letras iguales consecutivas dentro de la grilla.
   */
  private hasSequenceFrom(
    grid: string[][],
    row: number,
    col: number,
    dRow: number,
    dCol: number,
    n: number
  ): boolean {
    const endRow = row + dRow * (SEQUENCE_LENGTH - 1);
    const endCol = col + dCol * (SEQUENCE_LENGTH - 1);

    // La secuencia completa debe caber dentro de la grilla
    if (endRow < 0 || endRow >= n || endCol < 0 || endCol >= n) {
      return false;
    }

    const base = grid[row][col];
    for (let step = 1; step < SEQUENCE_LENGTH; step++) {
      if (grid[row + dRow * step][col + dCol * step] !== base) {
        return false;
      }
    }
    return true;
  }

  /**
   * Valida que el ADN sea una matriz NxN compuesta únicamente
   * por las bases nitrogenadas A, T, C, G.
   */
  private validateAndParse(dna: string[]): string[][] {
    if (!dna || dna.length === 0) {
      throw new Error('El ADN no puede estar vacío.');
    }

    const n = dna.length;
    const grid: string[][] = [];

    for (const row of dna) {
      const upperRow = row.toUpperCase();

      if (upperRow.length !== n) {
        throw new Error(
          `La secuencia debe ser una matriz NxN. Se esperaban filas de ${n} caracteres.`
        );
      }

      for (const base of upperRow) {
        if (!VALID_BASES.has(base)) {
          throw new Error(
            `Carácter inválido "${base}". Solo se permiten las bases A, T, C, G.`
          );
        }
      }

      grid.push(upperRow.split(''));
    }

    return grid;
  }
}
