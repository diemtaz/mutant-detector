export interface DnaAnalysisResult {
  isMutant: boolean;
  dna: string[];
  analyzedAt: Date;
}

export interface DnaValidationError {
  message: string;
}
