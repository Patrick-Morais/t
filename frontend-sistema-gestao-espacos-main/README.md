# OptimumSpace Frontend

## Sobre o Projeto

O OptimumSpace é uma aplicação web moderna para gerenciamento de espaços, desenvolvida com as tecnologias do ecossistema React/Next.js. O frontend oferece uma interface intuitiva e responsiva para usuários interagirem com o sistema de forma eficiente.

## Tecnologias Utilizadas

- **[Next.js](https://nextjs.org/)** - Framework React para aplicações web
- **[TypeScript](https://www.typescriptlang.org/)** - Superset tipado do JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Framework CSS utilitário
- **[Shadcn/ui](https://ui.shadcn.com/)** - Biblioteca de componentes UI
- **[Axios](https://axios-http.com/ptbr/docs/intro)** - Cliente HTTP para requisições à API
- **[React Icons](https://react-icons.github.io/react-icons/)** - Biblioteca de ícones
- **[Zod](https://zod.dev/)** - Validação de schema TypeScript-first
- **[Lucide React](https://lucide.dev/)** - Ícones SVG modernos

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (versão 18.0 ou superior)
- **npm** ou **yarn** ou **pnpm**
- **Git**

## Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/thiagocalvi/frontend-sistema-gestao-espacos.git
cd frontend-sistema-gestao-espacos
```

### 2. Instale as dependências

```bash
# Usando npm
npm install

# Usando yarn
yarn install

# Usando pnpm
pnpm install
```

### 3. Configuração do ambiente

Crie um arquivo `.env` na raiz do projeto:

```bash
cp .env.example .env
```

Configure as variáveis de ambiente no arquivo `.env`:

```env
# URL da API Backend (Django)
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 4. Configuração do Shadcn/ui

Se necessário, configure os componentes do Shadcn:

```bash
# Inicializar Shadcn (se não estiver configurado)
npx shadcn-ui@latest init

# Instalar componentes necessários
npx shadcn-ui@latest add button input label checkbox alert card form select toast dialog skeleton
```

## Como Executar

### Desenvolvimento

```bash
# Inicia o servidor de desenvolvimento
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

A aplicação estará disponível em: `http://localhost:3000`

### Build para Produção

```bash
# Gera build otimizado
npm run build
npm run start

# ou
yarn build
yarn start

# ou
pnpm build
pnpm start
```

## Troubleshooting

### Problemas Comuns

1. **Erro de CORS**
   ```bash
   # Verifique se o backend está rodando
   # Configure CORS no Django backend
   ```

2. **Variáveis de ambiente não carregam**
   ```bash
   # Reinicie o servidor de desenvolvimento
   npm run dev
   ```

3. **Componentes Shadcn não encontrados**
   ```bash
   # Instale os componentes necessários
   npx shadcn-ui@latest add button input label
   ```