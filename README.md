# AutoFlow Engine | Workflow Orchestrator

Sistema de orquestração de fluxos de trabalho orientado a eventos (Event-Driven), focado em resiliência e escalabilidade horizontal.

## Stack Técnica
- **Runtime:** Node.js + TypeScript
- **Engine:** BullMQ (Fila de processamento distribuído)
- **Mensageria:** Redis (In-memory data structure store)
- **Banco de Dados:** MongoDB (Persistência de esquemas dinâmicos)
- **Interface:** React + React Flow + Tailwind CSS

## Diferenciais do Projeto
- **Arquitetura Desacoplada:** Separação total entre a API (Producer) e os Workers (Consumers).
- **Resiliência:** Implementação de Retentativas Automáticas com *Exponential Backoff*.
- **Concorrência:** Capacidade de escalar horizontalmente múltiplos Workers sem duplicidade de execução.
- **Segurança:** Middleware de autenticação via API Key para proteção de endpoints críticos.

## Como Executar
1. `docker-compose up -d` (Sobe Redis e Mongo)
2. `npm install`
3. `npm run start:backend` (Terminal 1)
4. `npm run worker` (Terminal 2)