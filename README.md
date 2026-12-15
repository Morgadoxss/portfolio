# Guilherme Broggio de Sousa — Portfólio

Portfólio pessoal de **Guilherme Broggio de Sousa**, estudante de Análise e
Desenvolvimento de Sistemas (ADS) na UMC, com experiência em suporte técnico,
operações e dados (Power BI, ERP Bling e marketplaces) — em busca de estágio
em TI.

A página reúne quem ele é, suas habilidades, sua experiência profissional e
os projetos que construiu e colocou no ar, com link direto para cada site e
para o código no GitHub.

## Projetos em destaque

| Projeto | O que é | Site |
| --- | --- | --- |
| **VagaCerta** | Adaptação de currículo com IA e busca de vagas | https://vagacerta-preview.onrender.com |
| **Tá Barato?** | Comparação e monitoramento de preços com alertas | https://monitor-de-precos-k6j7.onrender.com |
| **HelpDesk Pro** | Chamados de suporte com SLA e dashboard estilo Power BI | https://helpdesk-pro-t2xi.onrender.com |
| **Gestão de Estoque** | Compras, estoque, expedição e notas fiscais de entrada | https://gestao-de-estoque-2pc6.onrender.com |

GitHub: https://github.com/Morgadoxss

## Stack

- React 18 + Vite + TypeScript
- Tailwind CSS (tema claro/escuro, mobile-first)
- Site 100% estático — sem backend e sem banco de dados

## Como rodar

```bash
npm install
npm run dev     # desenvolvimento em http://localhost:5173
npm run build   # gera a pasta dist/
```

## Publicação (Render)

O `render.yaml` já está pronto como **Static Site** (a opção mais simples
para um site sem backend): o Render roda `npm install && npm run build` e
publica a pasta `dist/`, sem precisar de servidor nem de plano pago.

## Estrutura

```
portfolio/
├── index.html          # título, fontes e tema inicial
├── render.yaml         # publicação como Static Site no Render
├── src/
│   ├── App.tsx         # hero, sobre, habilidades, experiência, projetos, formação
│   ├── index.css       # tokens de cor (claro/escuro) e animações
│   └── main.tsx
├── package.json
└── vite.config.ts
```
