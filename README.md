# Skills

Agent skills I use every day with Claude Code and Codex. Each folder is one skill: a `SKILL.md` with the instructions, and sometimes scripts, references and assets next to it.

## Video

| Skill | What it does | Language |
| --- | --- | --- |
| [videocreation](videocreation) | Animated videos with voice-over on any topic: explainers, true stories, "what if", top lists, promos. Goes from idea and facts to script, ElevenLabs voice, Apple-style motion, sound and a finished MP4. | RU |
| [ChtoEsliSaga](ChtoEsliSaga) | Long YouTube stories in parts for a "What if?" channel: a detailed animated world (streets, rooms, people), narrator and villain voices, music, then cuts for Shorts and TikTok. Builds on `videocreation`. Includes a full example episode. | RU |
| [AISlopRemover](AISlopRemover) | Vertical promos and Reels with a talking head where the captions don't look AI-generated: "sports poster" type, punchy animations, a layout that keeps the face clear, music that hits on key moments. Runs on HyperFrames. | RU |
| [VideoWatch](VideoWatch) | Turns a video, playlist or course into an installed skill that can teach, quiz and answer questions about it. | EN |

## Thinking and decisions

| Skill | What it does |
| --- | --- |
| [Court](Court) | Puts an idea on trial: a prosecutor and a defense argue, 12 jurors with different backgrounds vote on their own, and a judge gives the verdict and what would flip it. For honest pushback instead of agreement. |
| [AllIdeas](AllIdeas) | Multi-agent debate for decisions that matter: several sub-agents attack the question from different angles, then one synthesizes consensus and outliers. |
| [BrainStorm](BrainStorm) | Talks through the idea before building anything new: goals, constraints, options, then a short design to agree on. |

## Working with agents

| Skill | What it does |
| --- | --- |
| [ParrallelAgents](ParrallelAgents) | Splits two or more independent tasks across parallel agents and merges the results. |
| [CreatingPrompts](CreatingPrompts) | Writes and fixes prompts for a specific AI tool: chat models, Cursor, Midjourney, video models, coding agents. |

## Install

Copy a skill folder into your skills directory:

```bash
git clone https://github.com/FoXs1953/skills.git
cp -R skills/Court ~/.claude/skills/
```

For Codex, copy into `~/.codex/skills/` (or `~/.agents/skills/`). The agent picks a skill up by its `description` when a request matches.

Video skills need Node, Python 3 and `ffmpeg`. Voice-over uses ElevenLabs through the browser, so no API key is stored here.

## Notes

- Some skills are written in Russian, because that's how I use them. Agents read them fine in any language.
- Third-party skills I also use (antislop, HyperFrames, frontend patterns, Harvey) live in their own repos and aren't copied here.
