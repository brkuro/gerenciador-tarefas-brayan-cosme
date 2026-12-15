# ⚡ Semana 05 — Angular Pt. 1 (Gerenciador de Tarefas v1)

Desenvolvimento da primeira versão do **TaskFlow** (Gerenciador de Tarefas) utilizando **Angular Standalone** e **Tailwind CSS v4**, referente à quinta semana da Capacitação Desktop da Asimov Jr.

---

## 📌 O que foi feito

- **Arquitetura Standalone Modular:** Criação de 4 componentes reutilizáveis com responsabilidade única (`HeaderComponent`, `TaskFormComponent`, `TaskFilterComponent` e `TaskItemComponent`) e 2 páginas roteadas (`TaskListComponent` e `TaskDetailComponent`).
- **Roteamento Dinâmico:** Configuração de rotas em `app.routes.ts` para navegação entre a listagem principal (`/`) e a visualização individual de cada tarefa (`/tarefa/:id`) via `ActivatedRoute` e `RouterLink`.
- **Comunicação entre Componentes:** Uso de `@Input()` para passagem de dados aos cards e barra de filtros, e `@Output()` (`EventEmitter`) para emissão de eventos de criação, conclusão, remoção e alteração de filtro.
- **Data Binding e Control Flow Moderno:** Aplicação de interpolação (`{{ }}`), property binding (`[class]`, `[disabled]`), event binding (`(click)`, `(ngSubmit)`), two-way data binding (`[(ngModel)]`) e blocos nativos `@if` e `@for`.
- **Pipes Nativos e Customizados:** Formatação de data de criação com `DatePipe` (`date: 'dd/MM/yyyy HH:mm'`) e criação do pipe customizado `PriorityLabelPipe` para exibição visual dos níveis de prioridade.
- **Reaproveitamento do Design System (`Brkuro UI`):** Integração do Tailwind CSS v4 com tokens próprios (`brand`, `surface-dark`, `card-dark`) e componentes estilizados (`.ds-btn`, `.ds-card`, `.ds-input`, `.ds-badge`) criados na Semana 4.
- **Desafios Bônus Concluídos:**
  - ⚡ **Estado Reativo com Signals:** Gerenciamento do estado em memória utilizando `signal()` e derivação automática da lista filtrada e contador de progresso via `computed()`.
  - 🔍 **Filtro por Status:** Filtragem dinâmica entre tarefas *Todas*, *Pendentes* e *Concluídas*.
  - 🏷️ **Pipe Customizado (`priorityLabel`):** Transformação tipada das prioridades (`baixa`, `media`, `alta`) em badges formatados.

---

## 💡 Visão Única (Diferencial)

Como diferencial arquitetural e visual, integrei diretamente o **Brkuro UI** (Design System desenvolvido na Semana 4) à arquitetura reativa do Angular. Em vez de duplicar lógica de filtragem e contagem nos componentes, centralizei o estado da aplicação com **Angular Signals (`signal` e `computed`)** em `src/app/state/task.store.ts`, permitindo que tanto a lista principal quanto a rota de detalhes (`/tarefa/:id`) reajam instantaneamente às alterações sem mutação direta de arrays e preparando o terreno para a migração para Services na Semana 6.

---

## 🛠️ Como Rodar Localmente

1. Clone o repositório e acesse a branch da semana:
   ```bash
   git clone [https://github.com/brkuro/gerenciador-tarefas-brayan-cosme.git](https://github.com/brkuro/gerenciador-tarefas-brayan-cosme.git)
   cd gerenciador-tarefas-brayan-cosme
   git checkout semana-05-angular