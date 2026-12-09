# Skills Mixer

Skills browser for AI agents. Browse the catalog, pick a set, and install that set with one command.

The same `SKILL.md` files work in Cursor, Claude Code, Codex, and other agents that read this format.

**Web**: https://skillsmixer.com  
**npm**: https://www.npmjs.com/package/oli-skills

## Install

```bash
# Install the whole catalog
npx oli-skills init

# Install the skills you picked in the browser
npx oli-skills install animate cro
```

`init` writes the files to `.skills/` and adds a Cursor rule. Claude Code, Codex, and other agents do not need that rule. They need the `SKILL.md`. If an agent only watches its own folder, copy the skill folder there:

| Agent | Folder it already reads |
| --- | --- |
| Cursor | `.cursor/skills/` and the rule from `init` |
| Claude Code | `.claude/skills/` |
| Codex | `.codex/skills/` and `.agents/skills/` |

Then ask the agent to read one skill, for example `Read .skills/marketing/cro/SKILL.md`. Load one to three skills for the task, then stop.

## Browse

The site opens on the Skills Mixer. Template stacks list the skills in a pack, and **+ Add** collects skills into one install command. **+ Add from clipboard** accepts a list of names or an `npx oli-skills install ...` command.

The header and the footer show the same skill count. The date beside it is the day the catalog last changed.

## Weekly refresh

Every Monday at 07:00 CET time, GitHub Actions searches public GitHub repos and opens a pull request. You can also run **Weekly skill refresh** from the Actions tab. The workflow needs **Allow GitHub Actions to create and approve pull requests** enabled under Settings → Actions → General.

If a skill pack directory is missing from the checkout (today `.affitor/skills` is an empty gitlink with no `.gitmodules`), the refresh job upserts `.discovered` skills into `src/lib/skills-data.json` instead of rebuilding the whole catalog. That keeps Affitor entries that only still live in the JSON. Do not run `node scripts/generate-skills-index.js --allow-missing-packs` unless you mean to drop those packs.

The job copies markdown only. It keeps a skill when all of these are true:

- The file is inside a `skills` folder and the `SKILL.md` names the job.
- The repo was updated in the last 90 days and has at least 50 stars.
- The license is MIT, Apache-2.0, or BSD.
- The markdown has no obvious secret, such as a private key or an API token.
- The skill is usable in the public catalog: not a template stub, not marked deprecated / redirect-only, and not a near-empty body (see `assessSkillUsability` in `scripts/lib/skill-gates.js`). The same gate runs on catalog generate and discovered upserts so those skills cannot re-enter through a rebuild.

It does not run the skill, and it does not copy shell, Python, or JavaScript files.

Read that pull request before merging. A skill is a set of instructions an agent will follow, and merging publishes it to the site and to npm. At most 20 new skills are proposed each week, with no more than 5 from one repo.

Trusted repos and the search queries live in `scripts/skill-sources.json`. A local preview, which writes nothing, is:

```bash
node scripts/refresh-skills.js --dry-run
```

## Add a skill by hand

```bash
./scripts/add-skill.sh marketing my-new-skill
```

Edit the generated `SKILL.md`, then commit and push. A push to a skill directory publishes a new npm version. The version-bump commit is marked `[skip ci]` so that publish does not run twice.

`NPM_TOKEN` must be set in the repository secrets.

## Development

```bash
npm install
npm test
npm run dev
```

Open http://localhost:3000

## Sources

The catalog started from these collections:

- [emilkowalski/skills](https://github.com/emilkowalski/skills)
- [affaan-m/ECC](https://github.com/affaan-m/ECC)
- [obra/superpowers](https://github.com/obra/superpowers)
- [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills)
- [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills)
- [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo)
- [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents)

New skills from the weekly job are stored under `.discovered/skills`, with the upstream repo and commit in `.source.json`. In the Skills Mixer they use the **Weekly** source label so you can filter them.

## License

MIT
