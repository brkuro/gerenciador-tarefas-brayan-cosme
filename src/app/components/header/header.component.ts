import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="sticky top-0 z-50 backdrop-blur-md bg-surface-dark/85 border-b border-slate-800">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a routerLink="/" class="font-mono font-bold text-lg text-white tracking-tight">
          <span class="text-brand-400">&lt;</span>TaskFlow<span class="text-brand-400">/&gt;</span>
        </a>

        <nav aria-label="Navegação Principal" class="flex items-center gap-2 text-sm font-medium">
          <a
            routerLink="/"
            routerLinkActive="bg-brand-500/10 text-brand-400"
            [routerLinkActiveOptions]="{ exact: true }"
            class="px-3 py-1.5 rounded-lg text-slate-300 hover:text-brand-400 transition-colors"
          >
            Minhas Tarefas
          </a>
        </nav>
      </div>
    </header>
  `
})
export class HeaderComponent {}