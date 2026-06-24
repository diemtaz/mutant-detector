import { Component } from '@angular/core';
import { DnaFormComponent } from './components/dna-form/dna-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DnaFormComponent],
  template: `<app-dna-form></app-dna-form>`,
})
export class AppComponent {}
