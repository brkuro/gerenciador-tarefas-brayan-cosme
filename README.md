# TaskFlow — Gerenciador de Tarefas (Angular Standalone)

Aplicação web desenvolvida como parte da **Capacitação Desktop da Asimov Jr. (UNIFEI)**, evoluindo de um protótipo em memória (Semana 05) para uma arquitetura profissional com **Injeção de Dependência, persistência local, formulários reativos, proteção de rotas e consumo de API externa** (Semana 06).

---

## 🚀 Funcionalidades

### v1 — Semana 05 (Angular Pt. 1)
- **Arquitetura Standalone:** Projeto modularizado sem `NgModule`, utilizando o *Control Flow* moderno (`@if`, `@else`, `@for`).
- **Gerenciamento de Tarefas:** Criação, listagem, marcação de conclusão, exclusão e filtro dinâmico (*Todas*, *Pendentes* e *Concluídas*).
- **Roteamento Dinâmico:** Navegação entre a tela principal (`/`) e a página de detalhes (`/tarefa/:id`).
- **Pipe Customizado:** `priorityLabel` para formatação visual das prioridades (*Baixa*, *Média* e *Alta*).
- **Estilização:** Interface responsiva construída com **Tailwind CSS v4**.

### v2 — Semana 06 (Angular Pt. 2)
- **`TaskService` com Injeção de Dependência (`@Injectable`):** Migração do estado antigo (`task.store.ts`) para um serviço centralizado com **Angular Signals** (`signal` e `computed`).
- **Persistência Automática (`localStorage`):** Sincronização reativa via `effect()` para manter tarefas e prazos salvos após recarregar a página (`F5`), com reconversão segura de strings ISO para objetos `Date`.
- **Formulários Reativos (`ReactiveFormsModule`):** `TaskFormComponent` refatorado com `FormBuilder`, `FormGroup` e `Validators` (título obrigatório com mínimo de 3 caracteres e mensagens de erro).
- **Prazo das Tarefas (`dueDate`):** Campo opcional de data de vencimento no cadastro, listagem e tela de detalhes, com destaque visual automático para tarefas **atrasadas**.
- **Proteção de Rotas (`CanActivateFn`):** Guard funcional `taskExistsGuard` que intercepta acessos a IDs inexistentes em `/tarefa/:id` e redireciona automaticamente para `/`.
- **Consumo de API Externa (`HttpClient`):** Configuração de `provideHttpClient()` no `app.config.ts` e método `importFromApi()` integrado à **JSONPlaceholder API** com `firstValueFrom`, controle de `isLoading`, tratamento de erro (`apiError`) e prevenção de duplicatas via `Set`.

---

## 🛠️ Tecnologias Utilizadas

- **Angular** (Standalone Components, Signals, Reactive Forms, Router Guards, HttpClient)
- **TypeScript**
- **RxJS** (`firstValueFrom`)
- **Tailwind CSS v4**
- **JSONPlaceholder API** (mock público para validação de requisições HTTP)

---

## 📂 Estrutura do Projeto (MVC adaptado para Angular)

```text
src/app/
├── models/                       # M — Model (dados, contratos e estado)
│   ├── task.model.ts             # Interfaces e tipos (Task, TaskPriority, TaskFilterStatus)
│   └── task.service.ts           # TaskService (DI, Signals, localStorage e HttpClient)
│
├── views/                        # V — View (páginas e componentes de interface)
│   ├── components/
│   │   ├── header/               # Cabeçalho da aplicação
│   │   ├── task-filter/          # Filtros (Todas, Pendentes e Concluídas)
│   │   ├── task-form/            # Formulário reativo (ReactiveFormsModule + prazo)
│   │   └── task-item/            # Card individual de tarefa
│   └── pages/
│       ├── task-detail/          # Página de detalhes (/tarefa/:id)
│       └── task-list/            # Página principal (/)
│
├── controllers/                  # C — Controller (orquestração, guards e pipes)
│   ├── guards/
│   │   └── task-exists.guard.ts  # Proteção da rota /tarefa/:id (CanActivateFn)
│   └── pipes/
│       └── priority-label.pipe.ts# Formatação de exibição das prioridades
│
├── app.config.ts                 # Configuração global (Router e provideHttpClient)
├── app.routes.ts                 # Definição de rotas e proteção por Guard
└── app.ts                        # Componente raiz (Standalone)