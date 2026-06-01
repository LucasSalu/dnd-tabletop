# BMAD Framework Integration - D&D Tabletop RPG

Todos os artefatos do projeto seguem a metodologia **BMAD** (Brainstorm, Map, Analyze, Decide).

## 📂 Estrutura

```
.bmad/
├── decisions/       # Decision Records (BMAD decisions)
├── sprints/         # Sprint planning e retrospectives
├── features/        # Feature specifications
└── README.md        # Este arquivo
```

## 🎯 Como Usar

### Decisões
Toda decisão importante segue: **B**rainstorm → **M**ap → **A**nalyze → **D**ecide

```bash
# Novo decision record
cp .bmad/decisions/TEMPLATE.md .bmad/decisions/0001-your-decision.md
```

### Features
Toda feature segue o template BMAD:

```bash
# Nova feature
cp .bmad/features/TEMPLATE.md .bmad/features/feature-name.md
```

### Sprints
Cada sprint é planejado em BMAD:

```bash
# Novo sprint
cp .bmad/sprints/TEMPLATE.md .bmad/sprints/sprint-01.md
```

## 📋 Principios

- ✅ **Divergência antes de convergência** (Brainstorm primeiro)
- ✅ **Transparência** (todas as decisões documentadas)
- ✅ **Rastreabilidade** (quem decidiu, quando, por quê)
- ✅ **Iterativo** (sempre melhorando)

## 🚀 Referência

- [BMAD-METHOD Framework](../../../BMAD-METHOD)
- [Decision Records](./decisions/)
- [Sprints](./sprints/)
- [Features](./features/)
