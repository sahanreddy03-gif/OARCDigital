# Safety rules for every AI agent (Claude, Cursor, Codex, Copilot, Replit, any other)

Read this before you read or change anything. These rules come from the owner.
A merge to `main` goes LIVE on oarcdigital.com within minutes.

## 1. Work in the right place
- The only real copy of this site is this GitHub repo: `sahanreddy03-gif/OARCDigital`, branch `main`.
- Vercel project `oarc-digital` builds production from `main` only. Nothing else goes live.
- On the owner's computer the only working folder is `OARCDigital-current`.
  A folder called just `OARCDigital` (without "-current") is old and must never be used.
- Before you start, check: `git fetch origin` and confirm your branch starts from the latest `origin/main`.
  If your copy is behind `origin/main`, update it first. Never build on old code.

## 2. How every change is made
- Never commit or push to `main` directly. One branch per change, cut from the latest `origin/main`.
- Agents work in their own branch or git worktree, never on the main folder's checkout.
- Push the branch, open a pull request, the owner says yes, then merge.
- Never force-push. Never skip hooks (`--no-verify`). Never drop, pop or clear a git stash or delete a branch.
- Only one AI works on the site at a time. If another agent or tool is editing, stop and tell the owner.

## 3. Protect the live site and its rankings
- Keep URLs. Never delete a page or URL without a redirect plan.
- Shared files hit hundreds or thousands of pages: `app/layout.tsx`, templates under `app/malta/[location]/`,
  `components/*`, `lib/seo/*`, `proxy.ts`, `next.config.*`, `package.json`, sitemaps, `robots`, `llms.txt`.
  Change them only with extra care and say so in the pull request.
- Keep page titles, H1 search words, internal links, header and footer on ranking pages.
- Keep line endings (LF). A small edit must not turn into a whole-file diff.
- After a merge: check the live page, a Malta location page and the sitemaps, and keep Vercel's rollback ready.

## 4. When unsure
Stop and ask the owner. Say what you want to change, which pages it touches, what could go wrong, and how to undo it.
