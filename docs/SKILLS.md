# La skill del proyecto en cada IA

`creator-desarrollo` está en `.claude/skills/` y en `.agents/skills/`. Se edita en la primera y se copia a la segunda.

| IA | Qué hacer |
|---|---|
| Claude Code | Nada: lee `.claude/skills/` al abrir el repositorio |
| Codex, Antigravity, Gemini CLI, Cursor | Abrir el repositorio; usan `.agents/skills/` y `AGENTS.md` o `GEMINI.md`. Si no aparece, pídele «lee `.agents/skills/creator-desarrollo/SKILL.md`» |
| ChatGPT, Gemini o Claude en la web | Sube `SKILL.md` y `docs/RELEVO.md` al proyecto, o el HTML de `npm run todo` |

**Llevarla a otro repositorio** (hermano de este):
`mkdir -p ../OTRO/.claude/skills ../OTRO/.agents/skills && cp -r .claude/skills/creator-desarrollo ../OTRO/.claude/skills/ && cp -r .claude/skills/creator-desarrollo ../OTRO/.agents/skills/`

Para los agentes que usen las skills de `motorcity`, sirven aquí también `motor-city-diseno-ui` y `motor-city-qa-playwright`.
