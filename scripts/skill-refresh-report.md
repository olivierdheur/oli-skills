# Weekly skill refresh

Only markdown is copied. Install scripts stay in the upstream repo.
A skill is kept when it lives in a skills folder, the repo was pushed in the last 90 days, has at least 50 stars, uses MIT, Apache-2.0, or BSD, and its SKILL.md names a job.

## Added (20)

- rea-analysis-optimization from morluto/rea (493643 stars, MIT)
- rea-artifact-format from morluto/rea (493643 stars, MIT)
- rea-bug-fix from morluto/rea (493643 stars, MIT)
- rea-changelog-update from morluto/rea (493643 stars, MIT)
- rea-ci-tests-audit from morluto/rea (493643 stars, MIT)
- brand-voice from affaan-m/ECC (319470 stars, MIT)
- ponytail from DietrichGebert/ponytail (207240 stars, MIT)
- ponytail-audit from DietrichGebert/ponytail (207240 stars, MIT)
- ponytail-debt from DietrichGebert/ponytail (207240 stars, MIT)
- ponytail-gain from DietrichGebert/ponytail (207240 stars, MIT)
- ponytail-review from DietrichGebert/ponytail (207240 stars, MIT)
- gstack-openclaw-ceo-review from garrytan/gstack (142930 stars, MIT)
- gstack-openclaw-office-hours from garrytan/gstack (142930 stars, MIT)
- gstack-openclaw-retro from garrytan/gstack (142930 stars, MIT)
- gstack-plan from garrytan/gstack (142930 stars, MIT)
- gstack-review from garrytan/gstack (142930 stars, MIT)
- impeccable from pbakaus/impeccable (124080 stars, Apache-2.0)
- accessibility-engineering from addyosmani/agent-skills (123552 stars, MIT)
- api-and-interface-design from addyosmani/agent-skills (123552 stars, MIT)
- browser-testing-with-devtools from addyosmani/agent-skills (123552 stars, MIT)

## Updated (0)

None this week.

## Rejected (168)

- DietrichGebert/ponytail skills/ponytail-audit/SKILL.md: description is missing or shorter than 40 characters
- DietrichGebert/ponytail skills/ponytail-debt/SKILL.md: description is missing or shorter than 40 characters
- DietrichGebert/ponytail skills/ponytail-gain/SKILL.md: description is missing or shorter than 40 characters
- DietrichGebert/ponytail skills/ponytail-help/SKILL.md: description is missing or shorter than 40 characters
- DietrichGebert/ponytail skills/ponytail-review/SKILL.md: description is missing or shorter than 40 characters
- DietrichGebert/ponytail skills/ponytail/SKILL.md: description is missing or shorter than 40 characters
- anthropics/skills: no detected license
- Leonxlnx/taste-skill skills/taste-skill/SKILL.md: description is missing or shorter than 40 characters
- paperclipai/paperclip .agents/skills/check-pr/SKILL.md: description is missing or shorter than 40 characters
- paperclipai/paperclip .agents/skills/company-creator/SKILL.md: description is missing or shorter than 40 characters
- paperclipai/paperclip .agents/skills/create-agent-adapter/SKILL.md: description is missing or shorter than 40 characters
- paperclipai/paperclip .agents/skills/create-connector/SKILL.md: description is missing or shorter than 40 characters
- paperclipai/paperclip .agents/skills/create-external-bot-integration/SKILL.md: description is missing or shorter than 40 characters
- paperclipai/paperclip .agents/skills/create-issue-interaction-ui/SKILL.md: description is missing or shorter than 40 characters
- paperclipai/paperclip .agents/skills/create-paperclip-bundled-skill/SKILL.md: description is missing or shorter than 40 characters
- paperclipai/paperclip .agents/skills/create-runner-adapter/SKILL.md: description is missing or shorter than 40 characters
- paperclipai/paperclip .agents/skills/deal-with-security-advisory/SKILL.md: description is missing or shorter than 40 characters
- thedotmack/claude-mem claude-mem-cursor/skills/agent-cost-report/SKILL.md: description is missing or shorter than 40 characters
- thedotmack/claude-mem claude-mem-cursor/skills/install/SKILL.md: description is missing or shorter than 40 characters
- thedotmack/claude-mem claude-mem-cursor/skills/mem-search/SKILL.md: description is missing or shorter than 40 characters
- thedotmack/claude-mem claude-mem-grok-bot/skills/agent-cost-report/SKILL.md: description is missing or shorter than 40 characters
- thedotmack/claude-mem claude-mem-grok-bot/skills/host-observer/SKILL.md: description is missing or shorter than 40 characters
- thedotmack/claude-mem claude-mem-grok-bot/skills/install/SKILL.md: description is missing or shorter than 40 characters
- thedotmack/claude-mem claude-mem-grok-bot/skills/mem-search/SKILL.md: description is missing or shorter than 40 characters
- thedotmack/claude-mem cowork/skills/agent-cost-report/SKILL.md: description is missing or shorter than 40 characters
- thedotmack/claude-mem cowork/skills/mem-search/SKILL.md: description is missing or shorter than 40 characters
- thedotmack/claude-mem cowork/skills/mem-setup/SKILL.md: description is missing or shorter than 40 characters
- thedotmack/claude-mem openclaw/skills/agent-cost-report/SKILL.md: description is missing or shorter than 40 characters
- thedotmack/claude-mem plugin/skills/agent-cost-report/SKILL.md: description is missing or shorter than 40 characters
- code-yeongyu/oh-my-openagent: license NOASSERTION is not MIT, Apache-2.0, or BSD

138 more were rejected.

## Ops notes

- Catalog update used `scripts/upsert-discovered-skills.js` because `.affitor/skills` is an uninitialized gitlink in this checkout. A full `generate-skills-index.js` pass would have dropped those 54 Affitor skills.
- Scheduled runs failed to open PRs with: `GitHub Actions is not permitted to create or approve pull requests`. Enable that setting under Settings → Actions → General.
- Review each new skill before merging. Markdown only is copied; upstream scripts stay out of this repo.
