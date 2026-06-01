# Decision Record: Use GitHub Codespaces for Cloud Development

**Status:** ✅ Decided

**Date:** 2026-06-01

**Decision ID:** 0001

---

## 🧠 B - BRAINSTORM: Explorar Opções

Ambientes de desenvolvimento para D&D:

- [ ] GitHub Codespaces (Cloud)
- [ ] Docker Desktop (Local)
- [ ] Atualizar Node.js (Local simples)
- [ ] WSL2 (Local avançado)

---

## 🗺️ M - MAP: Estruturar Informações

| Aspecto | Codespaces | Docker | Node Update | WSL2 |
|---------|-----------|--------|------------|------|
| Setup | 2 min | 5 min | 15 min | 10 min |
| Portabilidade | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐ |
| Realismo Produção | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐ |
| Aprendizado | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐ |
| Custos | Free (60h/mês) | Free (local) | Free | Free |

---

## 🔍 A - ANALYZE: Avaliar Trade-offs

### Codespaces
- ✅ Sem setup local
- ✅ Ambiente idêntico em qualquer máquina
- ✅ Como será na produção (cloud-native)
- ✅ Integrado com GitHub
- ✅ Ensina arquitetura real
- ❌ Requer conexão internet
- ❌ 60h/mês limite (suficiente)
- ⚠️ Latência network

### Docker Desktop
- ✅ Local rápido
- ✅ Sem internet necessária
- ✅ Preparação para produção
- ❌ Setup inicial mais longo
- ❌ Consome recursos locais
- ⚠️ Compatibilidade WSL2

### Node.js Update
- ✅ Simples
- ❌ Modifica sistema local
- ❌ Não ensina Docker
- ❌ Não realista para produção
- ⚠️ Conflitos de versão

### WSL2
- ✅ Ambiente Linux
- ✅ Local
- ❌ Complexo setup
- ❌ Aprendizado steep

---

## ✅ D - DECIDE: Conclusão

### 🏆 Decisão Final

**Escolhemos: GitHub Codespaces**

**Por quê:**
1. Zero setup - máxima produtividade
2. Cloud-native - prepara para AWS Educate
3. Portável - funciona de qualquer lugar
4. Educacional - aprende arquitetura real
5. Integrado com GitHub - workflow perfeito

### 📌 Impacto

- [x] Backend - Roda em Codespace
- [x] Frontend - Roda em Codespace
- [x] DevOps - Utiliza `.devcontainer.json`
- [x] Documentação - Instruções Codespace
- [x] CI/CD - GitHub Actions já funciona

### 📝 Próximos Passos

1. ✅ Criar `.devcontainer/devcontainer.json`
2. ✅ Testar em Codespaces
3. [ ] Documentar no QUICKSTART.md
4. [ ] Configurar auto-deploy

---

## 👥 Participantes

- Decisor: @LucasSalu (Founder)
- Revisores: GitHub Copilot
- Data de Decisão: 2026-06-01

---

## 📚 Referências

- [GitHub Codespaces Docs](https://docs.github.com/en/codespaces)
- [Dev Container Specification](https://containers.dev/)
- [AWS Educate Student Benefits](https://aws.amazon.com/education/awseducate/)
