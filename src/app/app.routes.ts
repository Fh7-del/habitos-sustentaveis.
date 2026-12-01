import { Routes } from '@angular/router';
import { Lista } from './lista/lista';
import { Impacto } from './impacto/impacto';

export const routes: Routes = [
  { path: '', component: Lista },
  { path: 'impacto', component: Impacto },
];