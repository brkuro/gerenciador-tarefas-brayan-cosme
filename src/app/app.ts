import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './views/components/header/header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent],
  template: `
    <div class="min-h-screen flex flex-col">
      <app-header />
      <main class="w-full max-w-4xl mx-auto px-4 sm:px-6 py-8 flex-1">
        <router-outlet />
      </main>
      <footer class="border-t border-slate-800 py-5 text-center text-xs font-mono text-slate-500">
        TaskFlow v2 • Capacitação Desktop Asimov Jr. (Semana 06 — Angular)
      </footer>
    </div>
  `
})
export class App {}