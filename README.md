# Guilherme Broggio Sousa — Portfólio

Olá! Eu sou o **Guilherme Broggio Sousa** ([@Morgadoxss](https://github.com/Morgadoxss)),
de Suzano/SP. Estudo Análise e Desenvolvimento de Sistemas (ADS) na Universidade
de Mogi das Cruzes (UMC) e tenho experiência em suporte técnico, operações e
dados — dashboards em Power BI, ERP Bling e marketplaces. Estou em busca de uma
oportunidade de estágio em TI ou Dados.

Este repositório é o código do meu portfólio, onde reúno quem sou, minhas
habilidades, minha experiência profissional e os projetos que construí e
coloquei no ar, com link direto para cada site e para o código no GitHub.

**No ar, testável agora (GitHub Pages):** https://morgadoxss.github.io/portfolio/

## Projetos em destaque

| Projeto | Problema resolvido | Site (no ar) |
| --- | --- | --- |
| **VagaCerta** | Adaptação de currículo com IA automática, vagas reais e alertas por e-mail (Supabase) | https://morgadoxss.github.io/vagacerta-preview/ |
| **FluentIA** | Inglês e espanhol para brasileiros: 285 lições, duas vozes e tutor de IA (Supabase) | https://morgadoxss.github.io/fluentia/ |
| **Gestão de Estoque** | Rotina real da Nadir: compras, estoque, expedição e NFs com dashboard estilo Power BI | https://morgadoxss.github.io/gestao-de-estoque/ |
| **HelpDesk Pro** | Rotina real da Sniper: chamados sem prioridade viram fila com SLA e métricas | https://morgadoxss.github.io/helpdesk-pro/ |
| **Conciliador NF-e** | Java 21: auditoria de XMLs de NF-e × pedidos, CNPJ/chave (mód. 11), SQL e CSV | https://morgadoxss.github.io/conciliador-nfe-java/ |
| **Motor Curva ABC** | C++20: 100 mil movimentações em 28 ms, Pareto ABC e ponto de pedido | https://morgadoxss.github.io/curva-abc-cpp/ |
| **Margem Marketplaces** | C# / .NET 8: lucro líquido, taxas ML/Shopee/Magalu e preço sugerido | https://morgadoxss.github.io/margem-marketplaces-dotnet/ |
| **Tá Barato?** | Comparação de preços entre lojas, histórico em gráfico e alertas de queda | https://morgadoxss.github.io/monitor-de-precos/ |
| **Controle Financeiro** | Receitas, despesas, meta mensal e exportação CSV em Python (FastAPI + SQLite) | https://morgadoxss.github.io/controle-financeiro/ |
| **AutoPrime Veículos** | Projeto da UMC refeito full-stack: React/TS + Python/FastAPI + SQL | https://morgadoxss.github.io/concessionaria/ |

Cada projeto traz estudo de caso completo (*Problema → O que eu fiz → Resultado*), print real e link direto para testar no GitHub Pages e inspecionar o código.

## Tecnologias que uso

- **Dados & BI:** Power BI, Dashboards, Power Query, Excel, SQL, PostgreSQL
- **Desenvolvimento:** Python, Java, C++, C# (.NET), React, TypeScript, Node, APIs REST
- **Cloud & Sistemas:** Supabase, Git/GitHub, Office 365, SAP, JDE Edwards, Bling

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

## Publicação (GitHub Pages)

Publicado no **GitHub Pages** em https://morgadoxss.github.io/portfolio/ a partir do build estático (`dist/`) na branch `gh-pages`.

## Estrutura

```
portfolio/
├── index.html          # título, fontes e tema inicial
├── public/prints/      # prints reais dos 7 projetos (carregados sob demanda)
├── src/
│   ├── App.tsx         # hero, estudos de caso, dashboard, sobre, habilidades, experiência, formação
│   ├── assets.ts       # foto e helper de download do currículo
│   ├── curriculo.ts    # currículo PDF embutido (carregamento sob demanda)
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

Disponível para estágio presencial (Suzano/SP e região), híbrido ou remoto, com início imediato.
