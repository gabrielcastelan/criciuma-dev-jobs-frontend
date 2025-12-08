### Criciúma Devs Jobs — Frontend

Interface web open source construída em Angular para conectar profissionais de tecnologia e entidades da região de Criciúma. Aqui, empresas ou instituições podem publicar oportunidades e devs podem criar perfis, demonstrar habilidades e informar disponibilidade.

---

### Objetivo

- **Missão do projeto**: gerar a oportunidade de contribuição em um projeto real para novos desenvolvedores, e assim ter colaborado em um projeto real e open source no seu portifólio.
- **Para organizações, empresas**: evidenciar oportunidades de trabalho ou negócio.
- **Para desenvolvedores**: manter um perfil, demonstrar disponibilidade em projetos.
- **Para a comunidade**: facilitar conexões locais de qualidade com uma experiência simples e direta.

---

### Tecnologias Utilizadas

- **Angular**
- **Golang**

---

### Estrutura do Projeto

Nomenclatura de arquivos: `arquivo.<tipo>.ts`. Por exemplo: `user.model.ts`, `axios.service.ts`.

```
src
├── app
│   ├── core
│   │   ├── auth                 # Módulo de autenticação global
│   │   │                        # (session handling, token, interceptors, etc.)
│   │   ├── guards               # Guards globais de rota (AuthGuard)
│   │   ├── services             # Serviços singleton da aplicação inteira
│   │   │   └── http.service.ts  # Wrapper de HTTP (axios), centraliza chamadas de API
│   │   ├── models               # Modelos globais (UserAuth, ApiError, Pagination)
│   │   └── utils                # Funções utilitárias globais
│   │       └── date.utils.ts    # Helpers de data (format, parse, etc.)
│   │
│   ├── shared
│   │   ├── components           # Componentes reaproveitáveis (Button, Modal, Card)
│   │   ├── directives           # Diretivas compartilhadas (autofocus, mask, etc.)
│   │   └── pipes                # Pipes compartilhados (dateFormat, money, filter)
│   │
│   ├── features                 # Cada módulo/área funcional da aplicação
│   │   ├── admin                # Feature administrativa (ex: gestão de usuários/roles)
│   │   ├── company              # Feature "empresa" (ex: CRUD de empresas)
│   │   └── user                 # Feature usuário (CRUD, detalhes, etc.)
│   │       ├── dtos             # Interfaces usadas para payloads de API
│   │       ├── enums            # Enums da feature (ex: UserStatus)
│   │       ├── models           # Modelos internos da feature (User, UserProfile)
│   │       ├── services         # Serviços específicos da feature (UserService)
│   │       ├── pages            # Páginas da feature (carregadas via rota)
│   │       │   ├── create       # Página de criação de usuário
│   │       │   └── edit         # Página de edição de usuário
│   │       ├── components       # Componentes reaproveitáveis dentro da feature
│   │       │   ├── user-form    # Ex.: formulário de usuário (UI + validação)
│   │       │   │   ├── user-form.component.css
│   │       │   │   ├── user-form.component.html
│   │       │   │   └── user-form.component.ts
│   │       │   └── ...          # Outros componentes da feature user
│   │       └── users.routes.ts  # Rotas da feature (lazy-loaded)
│   │
│   ├── app.component.ts         # Componente raiz da aplicação
│   ├── app.routes.ts            # Rotas principais da aplicação
│   └── app.module.ts            # Módulo raiz (se estiver usando módulos)
│
├── assets                       # Imagens, ícones, fontes e arquivos estáticos
│
├── environments                 # Configurações de ambiente
│   ├── environment.prod.ts      # Variáveis para produção
│   └── environment.dev.ts       # Variáveis para desenvolvimento
│
├── main.ts                      # Entry point da aplicação Angular
├── favicon.ico                  # Ícone da aba/browser
├── index.html                   # HTML principal do Angular
└── styles.css                   # Estilos globais da aplicação

```

- `core`: recursos globais (guards, services como `auth.service.ts` e `axios.service.ts`, models e utils).
- `shared`: componentes, diretivas e pipes reutilizáveis.
- `features`: funcionalidades por domínio (`admin`, `auth`, `users`), com módulos, rotas e páginas próprias.

---

### Funcionalidades (MVP)

- **Lista de oportunidades**: listagem com busca/filtros simples (ex.: tipo de vaga).
- **Página de devs**: listagem de perfis com principais skills e disponibilidade.
- **Formulários de criação**:
  - empresas/instituições: publicar necessidade/oportunidade
  - devs: criar/editar perfil e sinalizar disponibilidade (aceitando trabalhos)
- **Autenticação básica**: login/logout, proteção de rotas específicas (guards).

---

### Rodando o Projeto

Pré-requisitos:

- Node.js 18+ (LTS recomendado)

Passos:

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Suba o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
3. Acesse em `http://localhost:8080`.

---

### Como Contribuir

Fluxo sugerido:

1. Faça um fork do repositório.
2. Crie uma branch descritiva:
   ```bash
   git checkout -b feat/minha-contribuicao
   ```
3. Implemente sua mudança seguindo o estilo recomendado.
4. Execute/valide localmente.
5. Envie um PR (pull request) com descrição clara do que foi alterado e por quê.

Estilo de código recomendado:

- Siga o **Angular Style Guide** (nomenclatura, separação por responsabilidade).
- Utilize **tipagem explícita** em APIs públicas e services.
- Componentes pequenos e focados; prefira composição a herança.
- CSS: prefira componentes/estilos reutilizáveis em `shared`.
- Commits: **Conventional Commits** (ex.: `feat:`, `fix:`, `docs:`).

Abrindo issues:

- Descreva claramente o problema/ideia.
- Inclua passos para reproduzir (se bug) e prints quando relevante.
- Marque com labels apropriadas (ex.: `bug`, `feat`, `good first issue`).

---

### Roadmap

MVP:

- Listar oportunidades e devs
- Criar/editar oportunidade
- Criar/editar perfil de dev
- Autenticação básica e proteção de rotas

Futuro (redesign e incrementos):

- Melhorias de UX/UI e identidade visual
- Filtros avançados (stack, senioridade, modalidade)
- Paginação/infinit scroll
- Upload de avatar/portfólio
- Integrações sociais e SEO básico
- Acessibilidade (WCAG) e i18n

---

### Contato / Comunidade

- Entre no [discord da comunidade](https://discord.gg/XaQhWEucMA)
- Dúvidas e sugestões: abra uma issue ou participe das discussões.

Junte-se a Criciuma Devs para construir junto soluções para a comunidade tech de Criciúma! 🚀
