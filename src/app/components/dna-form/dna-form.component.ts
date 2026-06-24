import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MutantDetectorService } from '../../services/mutant-detector.service';
import { DnaAnalysisResult } from '../../models/dna-analysis-result.model';

type AnalysisState = 'idle' | 'mutant' | 'human' | 'error';

const SAMPLE_MUTANT = ['ATGCGA', 'CAGTGC', 'TTATGT', 'AGAAGG', 'CCCCTA', 'TCACTG'];
const SAMPLE_HUMAN = ['ATGCGA', 'CAGTGC', 'TTATGT', 'AGACGG', 'GCGTCA', 'TCACTG'];
const VALID_BASES = new Set(['A', 'T', 'C', 'G']);

@Component({
  selector: 'app-dna-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dna-form.component.html',
  styleUrl: './dna-form.component.css',
})
export class DnaFormComponent {
  rawInput = signal<string>('');
  state = signal<AnalysisState>('idle');
  errorMessage = signal<string>('');
  lastResult = signal<DnaAnalysisResult | null>(null);
  isAnalyzing = signal<boolean>(false);

  constructor(private readonly mutantDetector: MutantDetectorService) {}

  get gridPreview(): string[] {
    return this.parseInput(this.rawInput());
  }

  get gridSize(): number {
    return this.gridPreview.length;
  }

  onAnalyze(): void {
    const dna = this.parseInput(this.rawInput());

    if (dna.length === 0) {
      this.setError('Ingresa al menos una secuencia de ADN.');
      return;
    }

    this.isAnalyzing.set(true);
    this.state.set('idle');

    // Pequeño delay artificial para que la animación de "secuenciando" se note
    setTimeout(() => {
      try {
        const result = this.mutantDetector.isMutant(dna);
        this.lastResult.set({ isMutant: result, dna, analyzedAt: new Date() });
        this.state.set(result ? 'mutant' : 'human');
        this.errorMessage.set('');
      } catch (err) {
        this.setError(err instanceof Error ? err.message : 'Error desconocido al analizar el ADN.');
      } finally {
        this.isAnalyzing.set(false);
      }
    }, 600);
  }

  loadSample(kind: 'mutant' | 'human'): void {
    const sample = kind === 'mutant' ? SAMPLE_MUTANT : SAMPLE_HUMAN;
    this.rawInput.set(sample.join('\n'));
    this.state.set('idle');
    this.errorMessage.set('');
  }

  clear(): void {
    this.rawInput.set('');
    this.state.set('idle');
    this.errorMessage.set('');
    this.lastResult.set(null);
  }

  private setError(message: string): void {
    this.errorMessage.set(message);
    this.state.set('error');
    this.isAnalyzing.set(false);
  }

  private parseInput(raw: string): string[] {
    return raw
      .split('\n')
      .map((line) => line.trim().toUpperCase())
      .filter((line) => line.length > 0);
  }

  isValidBase(char: string): boolean {
    return VALID_BASES.has(char.toUpperCase());
  }
}
