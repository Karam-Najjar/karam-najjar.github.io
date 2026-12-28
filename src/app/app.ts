import { Component } from '@angular/core';
import { ProfitDemo } from './profit-demo/profit-demo';
import { Screenshot } from './screenshot/screenshot';

@Component({
  selector: 'app-root',
  imports: [ProfitDemo, Screenshot],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
