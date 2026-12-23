# oli-skills

Skills Mixer is a free catalog of Agent Skills (SKILL.md) for Cursor, Claude Code, Codex, and other agents. Install a chosen set with npx oli-skills.

The catalog is https://skillsmixer.com.

## Quick Start

```bash
# Write the Cursor discovery rule
npx oli-skills init

# Find skills for a job, then install by slug
npx oli-skills can "improve a landing page"
npx oli-skills install marketing/cro
```

## Commands

| Command | Description |
|---------|-------------|
| `npx oli-skills init` | Write the Cursor discovery rule |
| `npx oli-skills install <slug>` | Install one or more skills by slug |
| `npx oli-skills install --all` | Install the full package catalog to `.skills/` |
| `npx oli-skills search <query>` | Search skills by slug, name, or description |
| `npx oli-skills can <job>` | Find skills and stack capabilities for a job |
| `npx oli-skills list` | List all available skills |
| `npx oli-skills list <source>` | List skills from a source |
| `npx oli-skills show <slug>` | Show a skill's content |
| `npx oli-skills stacks` | List template stacks |
| `npx oli-skills stacks install <id>` | Install a stack, capability, or recipe |
| `npx oli-skills packs` | Show source packs |

Add `--json` for machine-readable output. A bare name works only when it is unique.

## Usage

The same `SKILL.md` files work in Cursor, Claude Code, Codex, and other agents that read this format. After installing, ask the agent to read one skill:

```
Read .skills/agents/animate/SKILL.md
```

Or ask Cursor to use a skill:

```
Using the animate skill, add a smooth fade-in animation to this component
```

## Skill sources

`npx oli-skills list` prints every source and its count. The package contains the same catalog as https://skillsmixer.com.

## Curated Packs

**Frontend Development**
```bash
npx oli-skills install animate react-best-practices mobile-native break-ui
```

**Marketing & Growth**
```bash
npx oli-skills install cro copywriting seo-audit analytics ab-testing
```

**SEO**
```bash
npx oli-skills install seo-audit seo-technical seo-schema seo-geo
```

**Development Workflow**
```bash
npx oli-skills install brainstorming writing-plans test-driven-development
```

**Design Engineering**
```bash
npx oli-skills install emil-design-eng apple-design animation-vocabulary
```

## Token-Efficient Usage

Don't load all skills at once! Follow this workflow:

1. **Start with no skills loaded**
2. **Identify task domain** (animation? SEO? marketing?)
3. **Load 1-3 relevant skills** with `Read .skills/...`
4. **Complete task**, don't carry skills to unrelated work

## Project Structure

After `npx oli-skills init`:

```
your-project/
├── .skills/
│   ├── agents/
│   │   ├── animate/
│   │   ├── apple-design/
│   │   └── ...
│   ├── marketing/
│   │   ├── cro/
│   │   ├── copywriting/
│   │   └── ...
│   └── ...
├── .cursor/
│   └── rules/
│       └── skills.mdc    # Cursor rule for skill discovery
└── ...
```

## License

MIT
