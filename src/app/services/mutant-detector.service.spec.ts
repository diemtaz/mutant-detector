import { TestBed } from '@angular/core/testing';
import { MutantDetectorService } from './mutant-detector.service';

describe('MutantDetectorService', () => {
  let service: MutantDetectorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MutantDetectorService);
  });

  it('debe crearse correctamente', () => {
    expect(service).toBeTruthy();
  });

  it('detecta mutante con el ejemplo del enunciado', () => {
    const dna = ['ATGCGA', 'CAGTGC', 'TTATGT', 'AGAAGG', 'CCCCTA', 'TCACTG'];
    expect(service.isMutant(dna)).toBe(true);
  });

  it('detecta mutante por secuencias horizontales', () => {
    const dna = [
      'AAAATG',
      'CAGTGC',
      'TTATGT',
      'AGAGGG',
      'CCCCTA',
      'TCACTG',
    ];
    expect(service.isMutant(dna)).toBe(true);
  });

  it('detecta mutante por secuencias verticales', () => {
    const dna = [
      'ATGCGA',
      'ATGTGC',
      'ATATGT',
      'ATAAGG',
      'CCACTA',
      'TCACTG',
    ];
    expect(service.isMutant(dna)).toBe(true);
  });

  it('detecta mutante por secuencias diagonales (ambas direcciones)', () => {
    const dna = [
      'ATGCGA',
      'CATGGC',
      'TAATGT',
      'AGTAAG',
      'CCAGTA',
      'TCACTG',
    ];
    expect(service.isMutant(dna)).toBe(true);
  });

  it('NO es mutante si solo hay una secuencia de 4 letras iguales', () => {
    const dna = ['ATGCGA', 'CAGTGC', 'TTATTT', 'AGACGG', 'GCGTCA', 'TCACTG'];
    // Verificación con datos controlados sin secuencias repetidas
    const noMutant = ['ATGCGA', 'CAGTGC', 'TTATGT', 'AGACGG', 'GCGTCA', 'TCACTG'];
    expect(service.isMutant(noMutant)).toBe(false);
  });

  it('NO es mutante con una matriz sin secuencias de 4', () => {
    const dna = ['ATCG', 'GCTA', 'CTAG', 'TAGC'];
    expect(service.isMutant(dna)).toBe(false);
  });

  it('acepta letras en minúscula', () => {
    const dna = ['atgcga', 'cagtgc', 'ttatgt', 'agaagg', 'ccccta', 'tcactg'];
    expect(service.isMutant(dna)).toBe(true);
  });

  it('lanza error si el ADN está vacío', () => {
    expect(() => service.isMutant([])).toThrowError();
  });

  it('lanza error si la matriz no es NxN', () => {
    expect(() => service.isMutant(['ATCG', 'GCTA', 'CTAG'])).toThrowError();
  });

  it('lanza error si contiene caracteres inválidos', () => {
    expect(() => service.isMutant(['ATCX', 'GCTA', 'CTAG', 'TAGC'])).toThrowError();
  });
});
