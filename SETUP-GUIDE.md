# Setup guide: building the portfolio with Claude Code

## The plan in one picture
- **Claude chat (this Project):** ideas, decisions, copy, reviewing progress. Anything decided
  here gets written into the docs.
- **Claude Code (Code tab in the Claude desktop app):** builds the site from the docs, one stage
  at a time.
- **GitHub + Vercel:** every push to the `redesign` branch gets its own preview link. Your current
  site stays live on `main` until you're ready to swap.

## What's in this kit
| File | Goes where in your repo | What it's for |
|---|---|---|
| `CLAUDE.md` | repo root | Rules Claude Code reads every session |
| `docs/CONTENT.md` | `docs/` | All copy and facts (public-safe version) |
| `docs/DESIGN.md` | `docs/` | The look: palette, type, layout, motion |
| `docs/INTERACTIONS.md` | `docs/` | Specs for all 9 interactions + small touches |
| `docs/PROMPTS.md` | `docs/` | The stage-by-stage prompts to paste |
| `docs/HANDOFF.md` | `docs/` | Decisions so far, why, and open items |
| `SETUP-GUIDE.md` | keep it anywhere | This guide |

Your repo is public, so `docs/CONTENT.md` already leaves out your work permit details and
the sales figure on hold. Never add private notes to the repo.

## One-time setup (about 30 minutes)

### 1. Check your tools
Open the Terminal app and run each line. Each should print a version number.
```
git --version
node --version
```
Node should be 20.19 or newer (22 is ideal). If it's older or missing, install the LTS version
from nodejs.org.

Optional, for watching pull requests in the app: install the GitHub CLI (`brew install gh`,
then `gh auth login`).

### 2. Open your project in the Code tab
1. Open the Claude desktop app and go to the **Code** tab.
2. Start a new session and choose your `paridhi-portfolio` folder (the one you used with VS Code).
   If you can't find it, clone it fresh in Terminal:
   `git clone https://github.com/pari567/paridhi-portfolio`
3. For learning, pick the permission mode that **asks before edits**. Switch to auto-accepting
   edits later, once you're comfortable.

### 3. Make a safe branch
Type this into the Code tab:
```
Create a new git branch called redesign and switch to it. Explain what a branch is in two sentences.
```
Everything you build now lives on `redesign`. Your live site doesn't change until you merge.

### 4. Add the kit files
Copy `CLAUDE.md` into the root of the repo and the five files into a new `docs/` folder.
Then in the Code tab:
```
I added CLAUDE.md and the docs folder. Commit them with the message "Add project docs".
```

### 5. Install Impeccable (design audits)
In the Code tab's terminal (or ask Claude to run it):
```
npx skills add pbakaus/impeccable
```
Choose to install it for **this project**. Then type `/` in the Code tab and check that
Impeccable shows up. If the installer offers a "design hook", you can skip it for now.

### 6. Install 21st.dev (UI building blocks, optional)
1. Create an API key at https://21st.dev/mcp.
2. In the terminal: `npx @21st-dev/cli@latest init --client claude`
3. It adds a config with a placeholder. Paste your key into that config **yourself**.
   Don't paste the key into chat.
4. Ask Claude: "Make sure the file with my 21st.dev key is in .gitignore and never committed."

We only use 21st.dev when a stage needs an accessible building block (like an expanding
section), restyled in your design.

### 7. Connect Vercel previews
Your repo already auto-deploys `main` on Vercel. Pushing the `redesign` branch creates a preview
deployment automatically. Find its link in the Vercel dashboard (or on the GitHub branch). Use it
to check each stage on your phone.

## The loop for every stage
1. Open `docs/PROMPTS.md`, copy the next stage's prompt, paste it into the Code tab.
2. Read Claude's plan. If something sounds off, say so before it starts.
3. When it's done, open **Changes** to see what it edited. Ask "why did you do X?" freely. It's
   the fastest way to learn.
4. Look at the **Browser** pane. Check phone width too.
5. Commit and push: "Commit this stage and push the redesign branch."
6. Check the Vercel preview on your phone.
7. Stuck, unsure, or have a new idea? Bring it back to the chat. We decide, update the docs,
   then you continue in Claude Code.

## What I still need from you (not blocking stage 1)
- New resume link
- Your exact part in the purchase prediction project
- One specific finding from the bank dashboards, plus the chart files
- Screenshots of Thread, Blush and the dashboard (with dummy data)
- The rating scale used in Heartstrings (for example 1 to 5)

## Good habits
- One stage per session keeps things clear. Start a new session for the next stage.
- If Claude goes in circles, stop it, say what you want in one sentence, and point to the doc.
- Before merging to `main`: test with every interaction flag off, and on a real phone.
