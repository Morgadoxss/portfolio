# Guilherme Broggio Sousa — Portfólio

Olá! Eu sou o **Guilherme Broggio Sousa** ([@Morgadoxss](https://github.com/Morgadoxss)),
de Suzano/SP. Estudo Análise e Desenvolvimento de Sistemas (ADS) na Universidade
de Mogi das Cruzes (UMC) e tenho experiência em suporte técnico, operações e
dados — dashboards em Power BI, ERP Bling e marketplaces. Estou em busca de uma
oportunidade de estágio em TI ou Dados.

Este repositório é o código do meu portfólio, onde reúno quem sou, minhas
habilidades, minha experiência profissional e os projetos que construí e
coloquei no ar, com link direto para cada site e para o código no GitHub.

**Site:** https://morgadoxss.github.io/portfolio/

## Projetos em destaque

| Projeto | O que é | Site |
| --- | --- | --- |
| **FluentIA** | Plataforma de inglês e espanhol com IA, áudios neurais e PWA | https://morgadoxss.github.io/fluentia/ |
| **VagaCerta** | Adaptação de currículo com IA e busca de vagas | https://morgadoxss.github.io/vagacerta-preview/ |
| **Tá Barato?** | Comparação e monitoramento de preços com alertas | https://morgadoxss.github.io/monitor-de-precos/ |
| **HelpDesk Pro** | Chamados de suporte com SLA e dashboard estilo Power BI | https://morgadoxss.github.io/helpdesk-pro/ |
| **Gestão de Estoque** | Compras, estoque, expedição e notas fiscais de entrada | https://morgadoxss.github.io/gestao-de-estoque/ |
| **Controle Financeiro** | Finanças pessoais em Python (FastAPI + SQLite) com dashboard | https://morgadoxss.github.io/controle-financeiro/ |
| **AutoPrime Veículos** | Concessionária full-stack: React/TypeScript + Python + SQL | https://morgadoxss.github.io/concessionaria/ |

Cada projeto nasceu da minha rotina real de trabalho ou dos estudos: suporte
técnico, estoque e notas fiscais, vendas em marketplaces e o projeto de
concessionária da faculdade.

## Tecnologias que uso

- **Dados & BI:** Power BI, Dashboards, Power Query, Excel, SQL
- **Desenvolvimento:** Python, Java, C++, React, TypeScript, Node
- **Sistemas & ERPs:** Office 365, SAP, JDE Edwards, Bling

## Stack deste site

- React 18 + Vite + TypeScript
- Tailwind CSS (tema claro/escuro, mobile-first)
- Site 100% estático — sem backend e sem banco de dados

## Como rodar

```bash
npm install
npm run dev     # desenvolvimento em http://localhost:5173
npm run build   # gera a pasta dist/
```

## Publicação

O site é publicado no **GitHub Pages** em https://morgadoxss.github.io/portfolio/ (branch `gh-pages`). O arquivo `render.yaml` também é mantido como opção alternativa de deploy como *Static Site* no Render.

## Estrutura

```
portfolio/
├── index.html          # título, fontes e tema inicial
├── public/             # foto, prints dos projetos, currículo PDF e imagem OG
├── render.yaml         # opção alternativa de publicação no Render
├── src/
│   ├── App.tsx         # hero, projetos, dashboard, sobre, habilidades, experiência, formação
│   ├── assets.ts       # referência da foto e download do currículo
│   ├── prints.ts       # referências dos prints dos projetos
│   ├── index.css       # tokens de cor (claro/escuro) e animações
│   └── main.tsx
├── package.json
└── vite.config.ts
```

## Contato

- **E-mail:** guibroggio@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/guilherme-broggio-de-sousa-65332a324
- **GitHub:** https://github.com/Morgadoxss
- **Portfólio:** https://morgadoxss.github.io/portfolio/

Disponível para estágio presencial em Suzano/SP e região, com início imediato.
