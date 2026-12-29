import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import catalog from "../../../../../data/bstack-catalog.json";
import { SkillCatalog } from "./skill-catalog";

export const metadata: Metadata = {
  title: "BStack Guide",
  description: "A practical guide to BStack's planning, engineering, PR, and local workspace tools.",
};

const sections = [
  { id: "overview", title: "Overview" },
  { id: "compatibility", title: "Tool compatibility" },
  { id: "routes", title: "Common routes" },
  { id: "pull-requests", title: "Pull requests" },
  { id: "routing", title: "What runs when" },
  { id: "catalog", title: "Skill catalog" },
  { id: "continuity", title: "Context and memory" },
  { id: "workspace", title: "Local workspace" },
  { id: "install", title: "Install and update" },
];

const journeys = [
  {
    title: "Fix a bug",
    start: "poteto-mode or an ordinary prompt with auto mode on",
    steps: ["Understand the behavior", "Find the root cause", "Fix and verify", "to-pr if needed"],
    note: "Use how or why first if the existing code is unclear. A clear bug needs no map, spec, or ticket.",
  },
  {
    title: "Turn a rough idea into a prompt",
    start: "reframe, sharpen, or both",
    steps: ["Name the problem", "Pick a method", "Define what success looks like"],
    note: "Ask reframe to put a frustrated draft into the terms a specialist would use. Sharpen adds a method and a way to check the result. Ask for both to run them in that order. Even in auto mode, they only run on request and stop at the rewritten prompt.",
  },
  {
    title: "Test a proposal against project goals",
    start: "design-principles, project-goals, or empirical-research",
    steps: ["Name the trade-off", "Define success", "Compare outcomes"],
    note: "Suppose a retry recovers more interrupted edits but sometimes creates a duplicate. Use design-principles to decide whether that cost is acceptable. Use project-goals to define recovery and duplication limits. Ask empirical-research to replay the same edits with and without retries and report both counts.",
  },
  {
    title: "Shape a feature",
    start: "grill-me, wayfinder, or prototype",
    steps: ["Settle decisions", "Try variants if useful", "Spec or tickets if useful", "Handoff", "Implement"],
    note: "Each phase stands on its own. A handoff can move accepted scope to a fresh context and another model.",
  },
  {
    title: "Work on a PR",
    start: "to-pr, review-pr, or resolve-pr",
    steps: ["Explain the change", "Challenge the review", "Resolve useful feedback"],
    note: "Use to-pr to prepare your change or review-pr to check an existing PR. Use configure-pr for project priorities. When you get feedback, resolve-pr checks each concern against the code. A sound reply can resolve feedback without code.",
  },
  {
    title: "Understand code",
    start: "how, why, or teach",
    steps: ["Trace behavior", "Check rationale and ADRs", "Explain what is known"],
    note: "A read-only answer is a complete outcome. Nothing needs to be implemented.",
  },
  {
    title: "Return to ongoing work",
    start: "recall, reflect, or automate-me",
    steps: ["Catch up on the project", "Check what is true now", "Continue or improve the workflow"],
    note: "Recall summarizes relevant sessions and flags decisions that still need you. Reflect checks which automations ran and tests a fix by replaying a real mistake. Automate-me proposes a skill or rule for repeated preferences. Session reads stay within the project. Confirm the selected Amp threads before exporting them.",
  },
  {
    title: "Find recurring mistakes in Git history",
    start: "/reflect repo",
    steps: ["Review fixes and reverts", "Trace past failures", "Plan a replay"],
    note: "This audit runs only when you ask. It checks the last 30 non-merge commits in local Git history by default. You can specify a path or revision range. It skips sessions, makes no edits, and stops at a replay plan.",
  },
];

const modes = [
  { name: "Direct skill", action: "Invoke exactly what you need", detail: "Call a named skill such as grill-me, prototype, how, or to-pr. It loads only its relevant method and dependencies." },
  { name: "Poteto Mode", action: "Choose an engineering workflow", detail: "Invoke poteto-mode to select a matching PStack playbook and its needed principles and skills." },
  { name: "Auto mode", action: "Prompt normally", detail: "New installs start with this on; upgrades keep your saved choice. Ordinary engineering prompts can enter the same router. Use bstack-auto off for manual routing. It does not authorize publishing or product decisions." },
];

function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id: string }) {
  return (
    <div className="mb-7">
      <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2 id={`${id}-title`} className="font-mono text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
    </div>
  );
}

export default function BStackPage() {
  return (
    <div className="text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1480px] items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3 text-sm">
            <Link href="/home" className="font-mono font-semibold hover:text-primary">bbish.dev</Link>
            <span className="text-muted-foreground">/</span>
            <span className="font-mono font-semibold">bstack</span>
            <span className="hidden text-muted-foreground sm:inline">/ guide</span>
            <a href={`https://github.com/bbishdotdev/ai-tools/releases/tag/v${catalog.version}`} className="hidden rounded border border-border px-2 py-0.5 font-mono text-[10px] text-muted-foreground hover:text-foreground sm:inline-flex">v{catalog.version}</a>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <a href="#catalog" className="hover:text-foreground">Browse skills</a>
            <a href="https://github.com/bbishdotdev/ai-tools/tree/main/bstack" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">Source ↗</a>
          </div>
        </div>
        <nav aria-label="BStack guide sections" className="flex gap-4 overflow-x-auto border-t border-border px-5 py-2 text-xs text-muted-foreground sm:px-8 lg:hidden">
          {sections.map((section) => <a key={section.id} href={`#${section.id}`} className="shrink-0 hover:text-foreground">{section.title}</a>)}
        </nav>
      </header>
      <div className="mx-auto grid max-w-[1480px] grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[220px_minmax(0,1fr)_160px] xl:gap-14">
        <nav aria-label="BStack guide" className="hidden self-start py-9 lg:sticky lg:top-14 lg:block lg:max-h-[calc(100vh-56px)] lg:overflow-y-auto">
          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Guide</p>
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground">{section.title}</a>
          ))}
          <div className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">Start wherever your task starts. This is a reference, not a required pipeline.</div>
        </nav>
        <main className="min-w-0 max-w-[850px] pb-24 pt-10 text-[15px] leading-7 sm:pt-14">
          <section id="overview" aria-labelledby="overview-title" className="scroll-mt-28 pb-14">
            <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-primary">Guide / overview</p>
            <h1 id="overview-title" className="mb-5 font-mono text-5xl font-semibold tracking-tight sm:text-6xl">bstack</h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">Skills and local tools for planning, building, and reviewing software with agents. Start with the work you have. There&apos;s no required pipeline.</p>
            <p className="mt-5 max-w-2xl text-muted-foreground">BStack connects <a className="text-foreground underline decoration-border underline-offset-4 hover:text-primary" href="https://github.com/cursor/plugins/tree/main/pstack">Lauren Tan&apos;s PStack</a>, <a className="text-foreground underline decoration-border underline-offset-4 hover:text-primary" href="https://github.com/mattpocock/skills">Matt Pocock&apos;s skills</a>, and my own workflows in one project-local package.</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a href="#routes" className="rounded-lg border border-border p-4 hover:border-primary"><span className="font-mono text-sm font-semibold">Find your starting point →</span><span className="mt-1 block text-sm text-muted-foreground">A few common ways in.</span></a>
              <a href="#catalog" className="rounded-lg border border-border p-4 hover:border-primary"><span className="font-mono text-sm font-semibold">Browse the whole catalog →</span><span className="mt-1 block text-sm text-muted-foreground">What each skill does and when it loads.</span></a>
            </div>
            <div className="mt-9 overflow-hidden rounded-lg border border-border">
              <div className="flex items-center justify-between border-b border-border px-4 py-2 font-mono text-xs"><span>Quick start</span><span className="text-muted-foreground">terminal</span></div>
              <pre className="overflow-x-auto bg-muted/40 px-4 py-4 font-mono text-xs leading-6"><code>npx skills add bbishdotdev/ai-tools --skill install-bstack</code></pre>
              <p className="border-t border-border px-4 py-3 text-sm text-muted-foreground">Then ask your agent to install BStack in the current project. <a href="#install" className="text-foreground underline underline-offset-4">Other options →</a></p>
            </div>
          </section>
          <section id="compatibility" aria-labelledby="compatibility-title" className="scroll-mt-28 border-t border-border py-14">
            <SectionHeading eyebrow="Tools" title="Tool compatibility" id="compatibility" />
            <p className="mb-5 text-muted-foreground">Use the same project package across Claude Code, Codex, Cursor, OpenCode, GitHub Copilot, Grok, and Amp. All seven CLIs have native skill bindings and hooks. Claude Code, Codex, Cursor, OpenCode, and Copilot also have bindings for their desktop app or editor (VS Code for Copilot).</p>
            <Image src="/bstack/supported-tools.svg" alt="BStack works with Claude Code, Codex, Cursor, OpenCode, and GitHub Copilot in their CLIs and desktop apps, and with Grok and Amp in their CLIs." width={1120} height={240} className="mb-6 h-auto w-full rounded-lg border border-border" unoptimized />
            <p className="mb-5 text-muted-foreground">A binding is not proof. This matrix shows which workflows have passed real tasks in disposable projects.</p>
            <a href="/bstack/compatibility.svg" className="block overflow-hidden rounded-lg border border-border" aria-label="Open the full tool compatibility matrix">
              <Image src="/bstack/compatibility.svg" alt="BStack compatibility across skills, automatic routing, PR workflows, and hooks. Six CLIs are supported throughout, and Copilot CLI's PR workflows are partial. Claude Code desktop, Cursor desktop, and VS Code with Copilot are supported throughout. Codex desktop and OpenCode desktop are partial." width={1120} height={838} className="h-auto w-full" unoptimized />
            </a>
            <p className="mt-3 text-xs text-muted-foreground"><a href="/bstack/compatibility.svg" className="text-foreground underline underline-offset-4">Open matrix full size</a> · Compatibility observations recorded November 2, 2026</p>
            <p className="mt-5 text-sm text-muted-foreground">Copilot&apos;s final PR guard check hit its monthly usage limit, so that cell stays partial. Desktop apps run the same scenarios with a computer-use agent at the controls. That covers first-run trust, folder pickers, approvals, and native compaction. Claude Code desktop, Cursor desktop, and VS Code with Copilot have passed all four: skills, auto mode, PR workflows including the PR guard, and hooks. Codex desktop and OpenCode desktop are still being exercised.</p>
            <p className="mt-4 text-sm text-muted-foreground">With <code>to-pr</code>, the creating agent writes the briefing and prepares the PR in its own session. To let the hook identify the model, run <code>sh .bstack/package/runtime/launch.sh . github/pr.py prepare</code> with the preparation arguments from the project root. The hook also recognizes <code>&quot;$PWD&quot;</code> for the project when the host reports the matching directory. Keep other paths literal. BStack does not switch models to get a signature or guess which model an Auto setting used. If the hook misses the identity, repair it and retry with the same host and model. VS Code Copilot can omit the model ID from its hook; without verified identity, the footer reads <code>Model attribution unavailable</code>. The signature identifies the preparation call, not who wrote every change.</p>
            <p className="mt-4 text-sm text-muted-foreground">Supported means the integration passed its scenarios. It does not mean every model solves every task. Multi-model PR review currently runs through Codex and Claude Code, whichever tool starts it.</p>
          </section>
          <section id="routes" aria-labelledby="routes-title" className="scroll-mt-28 border-t border-border py-14">
            <SectionHeading eyebrow="Workflows" title="Common routes" id="routes" />
            <p className="mb-7 text-muted-foreground">These are examples, not mandatory sequences. Pick the part that helps with your current task.</p>
            <div className="divide-y divide-border border-y border-border">
              {journeys.map((journey) => (
                <div key={journey.title} className="py-6">
                  <h3 className="mb-1 font-mono text-base font-semibold">{journey.title}</h3>
                  <p className="mb-3 text-sm text-muted-foreground">Start with <span className="text-foreground">{journey.start}</span>.</p>
                  <div className="flex flex-wrap items-center gap-2" aria-label={`${journey.title} example path`}>
                    {journey.steps.map((step, index) => <span key={step} className="flex items-center gap-2"><span className="rounded border border-border px-2 py-1 font-mono text-xs">{step}</span>{index < journey.steps.length - 1 && <span className="text-muted-foreground">→</span>}</span>)}
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">{journey.note}</p>
                </div>
              ))}
            </div>
          </section>
          <section id="pull-requests" aria-labelledby="pull-requests-title" className="scroll-mt-28 border-t border-border py-14">
            <SectionHeading eyebrow="GitHub" title="Pull requests" id="pull-requests" />
            <h3 className="mb-3 font-mono text-base font-semibold">Check what will ship</h3>
            <p className="text-sm text-muted-foreground">Before <code>to-pr</code> prepares a PR, the agent reviews the commits, staged edits, unstaged edits and relevant new files separately. This catches fixes that only exist in your working tree. The <a href={`https://github.com/bbishdotdev/ai-tools/blob/v${catalog.version}/bstack/engineering/to-pr/references/local-review.md`} className="text-foreground underline underline-offset-4">local review</a> checks the requirements and the project&apos;s engineering standards independently.</p>
            <p className="mt-4 text-sm text-muted-foreground">The overlap scan compares your pushed branch with every open PR, including drafts. BStack accepts an old repository name when GitHub confirms the rename under the same owner and host. It prefers local Git history and can fetch missing commits with <code>--source git</code>. If GitHub omits patches, the summary groups gaps and the saved scan keeps the details. Incomplete coverage keeps the PR in draft. A timestamp change alone leaves the scan valid. If someone edits the title or description of another open PR, BStack reports the change without forcing a rescan when the complete review found no overlap and the changed paths are disjoint. Changes to commits, shared paths or the set of open PRs still require a fresh check.</p>
            <h3 className="mb-3 mt-9 font-mono text-base font-semibold">How BStack connects to GitHub</h3>
            <p className="text-sm text-muted-foreground">Ask your agent to open a PR, review one or reply to feedback. It can read through the CLI, create through REST, edit through GraphQL and reply through MCP. It remembers verified methods locally for 14 days. If a method is unavailable, it tries another permitted method. It stops if an access denial could reflect a policy restriction. See <a href={`https://github.com/bbishdotdev/ai-tools/blob/v${catalog.version}/bstack/engineering/to-pr/references/publishing.md#select-methods-for-github-operations`} className="text-foreground underline underline-offset-4">method selection and limits</a>.</p>
            <p className="mt-4 text-sm text-muted-foreground">BStack reuses a working method for each operation while policy allows. With no saved preference, BStack tries a configured local MCP writer or a connection offered by the agent first. A hosted connection alone does not prevent CLI writes. If your project restricts writes, check <code>sh .bstack/package/runtime/launch.sh . scripts/bstack.py github-writes status</code> and set the policy before the first write. Use <code>github-writes off</code> for reads and local previews, <code>github-writes mcp</code> for MCP-only writes, or <a href={`https://github.com/bbishdotdev/ai-tools/blob/v${catalog.version}/bstack/INSTALL.md#restrict-github-writes`} className="text-foreground underline underline-offset-4">limit individual operations</a>. Commit <code>.bstack/config.json</code> to share the policy. MCP-only mode and any limit on <code>attach</code> disable separate host uploads. Verified image URLs can still go in the description. Running <code>github-writes auto</code> alone clears BStack&apos;s project write restrictions.</p>
            <p className="mt-4 text-sm text-muted-foreground">A trusted local GitHub MCP server can send the full PR body and return results directly. See the <a href={`https://github.com/bbishdotdev/ai-tools/blob/v${catalog.version}/bstack/engineering/to-pr/references/host-bridge.md#use-an-approved-local-server`} className="text-foreground underline underline-offset-4">local server setup</a>. With a host-only connection, your agent sends the full request. If the host rejects a large result, the agent can use another permitted read method. With <code>--bridge-mode file</code>, trusted Claude Code and Codex hooks can return matching results automatically. If a request stays open, your agent can send the original result with <code>bridge.py respond</code> without repeating the call. See the <a href={`https://github.com/bbishdotdev/ai-tools/blob/v${catalog.version}/bstack/engineering/to-pr/references/host-bridge.md#use-claude-code-in-the-background`} className="text-foreground underline underline-offset-4">Claude Code recipe</a>.</p>
            <p className="mt-4 text-sm text-muted-foreground">Look for screenshots beside the change they explain. If inline uploads are unavailable, your agent can link a screenshot report on the PR&apos;s Artifacts tab when GitHub supports it. BStack checks the author, commit and content before linking it. If the connector lacks an upload tool, keep the files locally or use a verified image URL. The PR stays in draft until the required evidence and final description are verified.</p>
            <p className="mt-4 text-sm text-muted-foreground">Your agent checks what reached GitHub before retrying a write. BStack keeps independent edits to the description, including links, notes and reference definitions. For example, adding a screenshot leaves a teammate’s new paragraph intact. If both edits change the same passage, BStack stops with <code>body_changed</code>. Inspect the draft and reconcile the edits before retrying.</p>
            <p className="mt-4 text-sm text-muted-foreground">To mark a PR ready or return it to draft, ask your agent to use <code>to-pr</code> with the completed publication bundle. The helper checks the current diff, overlap and attachments before changing the PR.</p>
            <h3 className="mb-3 mt-9 font-mono text-base font-semibold">Review an existing PR</h3>
            <p className="text-sm text-muted-foreground"><code>review-pr</code> checks the diff against issues the PR closes, such as <code>Fixes #42</code>, and relevant specs in the repository. Reviewers can inspect summaries of artifacts for the current commit. A safety check screens the diff, issues, discussion and artifact summaries for instructions aimed at controlling the reviewers. Codex and Claude Code then inspect the saved repository with read-only tools and no MCP access. The Codex reviewer defaults to GPT-6.3 Astra at high effort. Existing project overrides still apply.</p>
            <p className="mt-4 text-sm text-muted-foreground">Only a changed diff triggers another automatic review pass. Comments, approvals and CI updates can arrive while the review continues. Ask for a follow-up to include new feedback. If linked requirements changed, that follow-up checks the full diff again. You can switch how you publish reviews, replies, comments and reactions without losing the saved assessment. See <a href={`https://github.com/bbishdotdev/ai-tools/blob/v${catalog.version}/bstack/engineering/review-pr/references/running.md#github-connection-and-source`} className="text-foreground underline underline-offset-4">review setup</a>.</p>
            <p className="mt-4 text-sm text-muted-foreground">Use <code>configure-pr</code> to require human review for specific paths. For example, <code>.bstack/**</code> covers committed changes to the shared installation. A match withholds AI approval. To enforce a merge requirement, configure branch protection on GitHub.</p>
            <h3 className="mb-3 mt-9 font-mono text-base font-semibold">Review large PRs deliberately</h3>
            <p className="text-sm text-muted-foreground"><code>review-pr</code> warns before starting models if a PR changes more than 2,500 paths, the diff exceeds 640 KiB, the collected context exceeds 768 KiB, or safety checks need extra batches. The warning includes counts and a continuation command for that revision. Expect more time and model usage. Separate safety batches may miss instructions split across them. Approval keeps the saved model-call budget in place. Every batch must pass before reviewers run.</p>
          </section>
          <section id="routing" aria-labelledby="routing-title" className="scroll-mt-28 border-t border-border py-14">
            <SectionHeading eyebrow="Behavior" title="What runs when" id="routing" />
            <p className="mb-6 text-muted-foreground">Auto routing is on for new installs. You can still invoke a skill directly, and auto mode does not run every phase.</p>
            <div className="divide-y divide-border border-y border-border">
              {modes.map((mode) => <div key={mode.name} className="grid gap-2 py-5 sm:grid-cols-[150px_1fr] sm:gap-5"><span className="font-mono text-xs font-semibold text-primary">{mode.name}</span><div><h3 className="font-mono text-sm font-semibold">{mode.action}</h3><p className="mt-1 text-sm text-muted-foreground">{mode.detail}</p></div></div>)}
            </div>
            <h3 className="mb-3 mt-9 font-mono text-base font-semibold">The connections</h3>
            <p className="text-sm text-muted-foreground"><code>grill-me</code> loads the grilling method. <code>wayfinder</code> chooses grilling, research, or prototype for each question. <code>implement</code> and <code>poteto-mode</code> enter BStack&apos;s engineering router, which picks the relevant PStack playbook and principles. <code>to-spec</code>, <code>to-tickets</code>, implementation, and PR work remain separate jobs unless you ask for them.</p>
            <p className="mt-4 text-sm text-muted-foreground"><code>arena</code> creates competing proposals, prototypes, or implementations within the work you authorized, then combines the strongest parts. <code>interrogate</code> reviews existing work and returns findings without applying fixes. Before either starts, the agent explains the scope, participant count, any separate judge, and actual models or inherited-model policy. Several attempts use more model calls; using the same model twice does not provide independent model families. PR review and grilling settings do not choose these participants.</p>
            <h3 className="mb-3 mt-9 font-mono text-base font-semibold">Reuse project decisions</h3>
            <p className="text-sm text-muted-foreground">Keep principles and goals in your existing project docs or use <code>docs/design-principles.md</code> and <code>docs/project-goals.md</code>. Both are optional. Grilling, Architect, Arena and implementation reuse relevant accepted entries. PR reviews check the target branch, so a proposed edit cannot change the criteria for its own review.</p>
            <p className="mt-4 text-sm text-muted-foreground">Use <code>research</code> for questions a source can answer. Use <code>empirical-research</code> to measure a baseline or compare a proposal with current behavior. A result can inform a decision. The decision owner still approves changes to <a href={`https://github.com/bbishdotdev/ai-tools/blob/v${catalog.version}/bstack/shared/references/project-direction.md`} className="text-foreground underline underline-offset-4">project principles and goals</a>.</p>
            <h3 className="mb-3 mt-9 font-mono text-base font-semibold">Check whether a change helped</h3>
            <p className="text-sm text-muted-foreground">Before making a meaningful change, your agent explains how to prove it works. It names the user action, the result that distinguishes success from failure, the evidence to save, and how to repeat the check.</p>
            <p className="mt-4 text-sm text-muted-foreground"><a href={`https://github.com/bbishdotdev/ai-tools/blob/v${catalog.version}/bstack/shared/skills/bstack-router/playbooks/eval.md`} className="text-foreground underline underline-offset-4">Eval</a> compares agent behavior before and after a proposed change. To test whether you can retire a rule, it pairs runs of the same task and model with and without the rule. Take the rule “Reload the profile after saving.” If skipping the reload saves a call but hides a lost edit, keep the rule. Eval checks for leaked answers and unwanted behavior on unrelated tasks. It asks a judge only about unresolved results and never removes a rule automatically.</p>
            <p className="mt-4 text-sm text-muted-foreground">For a speed claim, use <code>benchmark-checklist</code>. Perf issue and Hillclimb check the bottleneck, count completed work and errors, and compare results across runs. Skipping work or failing early can look fast.</p>
            <p className="mt-4 text-sm text-muted-foreground">Project verification is a separate choice. <code>ask</code> proposes a check when feature work changes behavior, <code>auto</code> maintains the affected verifier, and <code>off</code> leaves it alone unless you ask. New installs use <code>ask</code>. For apps with storage, verifier setup checks migrations, seed data and readiness on an empty disposable instance. It records any setup steps a substitute environment skipped. When a path runs through a desktop app or interactive terminal, the verifier can hand it to a computer-use agent with the <a href={`https://github.com/bbishdotdev/ai-tools/blob/v${catalog.version}/bstack/engineering/create-verification-skill/computer-use/README.md`} className="text-foreground underline underline-offset-4">computer-use kit</a>, and code grades the result.</p>
            <p className="mt-4 text-sm text-muted-foreground">For a full verifier audit, ask for <code>maintain-verification-skill</code>. It checks every mapped user path, looks for failures the verifier would miss, and ranks gaps by risk to users and strength of evidence.</p>
          </section>
          <section id="catalog" aria-labelledby="catalog-title" className="scroll-mt-28 border-t border-border py-14">
            <SectionHeading eyebrow="Reference" title="Skill catalog" id="catalog" />
            <p className="mb-5 text-muted-foreground">Search direct skills, routed principles, playbooks, and internal aliases. Open an entry for its purpose and loading behavior.</p>
            <SkillCatalog />
          </section>
          <section id="continuity" aria-labelledby="continuity-title" className="scroll-mt-28 border-t border-border py-14">
            <SectionHeading eyebrow="Context" title="What survives a chat" id="continuity" />
            <div className="divide-y divide-border border-y border-border">
              {[
                ["Project baseline", "Seven engineering rules live in project instructions, even with auto routing off."],
                ["ADRs", "Short repository records preserve consequential architecture choices. Routine feature decisions stay out."],
                ["Domain language", "Domain modeling follows glossary maps and reads the relevant GLOSSARY.md or CONTEXT.md for your part of the project."],
                ["Local work and handoffs", "Wayfinder maps, specs, and tickets persist in a private SQLite workspace. A timestamped handoff carries accepted scope into the next session and flags what to recheck."],
                ["Optional personal memory", "Approved preferences can travel across Codex, Claude Code, and Cursor. Project facts stay in the project."],
              ].map(([title, detail]) => <div key={title} className="grid gap-2 py-5 sm:grid-cols-[170px_1fr] sm:gap-5"><h3 className="font-mono text-sm font-semibold">{title}</h3><p className="text-sm text-muted-foreground">{detail}</p></div>)}
            </div>
          </section>
          <section id="workspace" aria-labelledby="workspace-title" className="scroll-mt-28 border-t border-border py-14">
            <SectionHeading eyebrow="Local data" title="Workspace and operations" id="workspace" />
            <p className="mb-5 text-muted-foreground">The browser app and agent CLI use the same local records. Plan in Focus or Atlas, then manage implementation tickets on the Kanban board. No external tracker is needed.</p>
            <h3 className="mb-2 font-mono text-sm font-semibold">Start the local app</h3>
            <pre className="mb-6 overflow-x-auto rounded-lg border border-border bg-muted/40 p-4 font-mono text-xs leading-6"><code>{`sh .bstack/package/runtime/launch.sh . workspace/cli.py --project . init\nsh .bstack/package/runtime/launch.sh . workspace/cli.py --project . serve --port 4174`}</code></pre>
            <h3 className="mb-2 font-mono text-sm font-semibold">Read it from an agent</h3>
            <pre className="overflow-x-auto rounded-lg border border-border bg-muted/40 p-4 font-mono text-xs leading-6"><code>{`sh .bstack/package/runtime/launch.sh . workspace/cli.py --project . request workspace.read\nsh .bstack/package/runtime/launch.sh . workspace/cli.py request --help`}</code></pre>
            <p className="mt-4 text-sm text-muted-foreground">Use the CLI&apos;s operations rather than having an agent rewrite database logic. Maps and tickets have independent adapter settings; this release implements local operations only.</p>
          </section>
          <section id="install" aria-labelledby="install-title" className="scroll-mt-28 border-t border-border py-14">
            <SectionHeading eyebrow="Setup" title="Install and update" id="install" />
            <p className="mb-4 text-muted-foreground">Install the entry skill through skills.sh, then ask your agent to install its bundled package into the current project.</p>
            <pre className="overflow-x-auto rounded-lg border border-border bg-muted/40 p-4 font-mono text-xs"><code>npx skills add bbishdotdev/ai-tools --skill install-bstack</code></pre>
            <p className="mt-5 text-muted-foreground">You can also download the <a href={`https://github.com/bbishdotdev/ai-tools/releases/tag/v${catalog.version}`} className="text-foreground underline underline-offset-4">v{catalog.version} release ZIP and notes</a> or clone the repo and run the bundled <code>install.py</code>. Setup uses pinned copies of upstream skills; it does not fetch their latest versions.</p>
            <h3 className="mb-3 mt-9 font-mono text-base font-semibold">Install from a skill catalog</h3>
            <p className="text-muted-foreground">Add the <code>bstack</code> entry, then open your agent in the target repository. Run <code>/bstack</code> or <code>$bstack</code> in Codex. This installs all {catalog.counts.skills} skills, runs <code>doctor</code> and offers PR review, PR visuals and grilling models. You can skip all three.</p>
            <p className="mt-4 text-muted-foreground">For installation and checks only, run <code>/bstack install</code> or <code>$bstack install</code>. The existing <code>/bstack setup</code> and <code>$bstack setup</code> commands still open guided setup. To change settings later, use <code>bstack-setup</code>.</p>
            <p className="mt-4 text-muted-foreground">If you maintain a catalog, copy the complete <code>bstack/release/bstack/</code> folder, preserve file permissions and register just its root skill. Catalogs that display <code>metadata.installMessage</code> can remind users which command to run. Adding the folder alone does not start setup. <a href={`https://github.com/bbishdotdev/ai-tools/blob/v${catalog.version}/bstack/INSTALL.md#distribute-the-complete-folder`} className="text-foreground underline underline-offset-4">Complete-folder setup</a></p>
            <p className="mt-4 text-muted-foreground">If setup reports <code>Package file mode changed</code>, refresh the complete folder or use the release ZIP above. Setup checks both the contents and permissions of each file against <code>manifest.json</code>.</p>
            <p className="mt-4 text-muted-foreground">Setup copies the pinned package into <code>.bstack/package/</code>. The baseline goes into <code>AGENTS.md</code>. When a project has no <code>CLAUDE.md</code>, setup creates one that only imports <code>AGENTS.md</code>; an existing <code>CLAUDE.md</code> keeps its own copy. Updating the distributor&apos;s folder takes effect only after project setup runs again.</p>
            <h3 className="mb-3 mt-9 font-mono text-base font-semibold">Share one installation with the team</h3>
            <p className="text-muted-foreground">A maintainer runs setup in the repository, reviews its <code>sharing</code> report, and commits the portable installation. Include the package, project defaults, generated skills and instruction files, host bindings, and managed project instructions and ignore rules. Setup does not stage files. Review mixed host settings and any private files already tracked in Git; ignore rules cannot hide tracked files. <a href={`https://github.com/bbishdotdev/ai-tools/blob/v${catalog.version}/bstack/INSTALL.md#share-an-installation-with-your-team`} className="text-foreground underline underline-offset-4">Files to share and upgrade guidance</a></p>
            <p className="mt-4 text-muted-foreground">Upgrade older installations to v{catalog.version} in the original checkout before sharing them. Review and commit the resulting portable files. After the upgrade, use <code>bstack-setup</code> and update saved prompts or automation to that entry.</p>
            <p className="mt-4 text-muted-foreground">Teammates clone the configured repository and start a fresh agent session there. The skills and instructions already exist, so they do not need to repeat project setup. Hooks need Python 3.11+ and the host&apos;s normal trust. A fresh clone discovers a compatible Python on PATH; an explicit interpreter selection stays local. Credentials, personal model launch commands, workspace records, and review artifacts also stay private.</p>
            <p className="mt-4 text-muted-foreground">After install or upgrade, start a new agent session in the same checkout to pick up the new skills and model attribution hooks. In Claude Code desktop, start a new Code chat rooted in that checkout. An upgrade keeps the project&apos;s selected hosts, routing choice, and verification preference. Claude&apos;s portable hooks use <code>.claude/settings.json</code>. Setup removes recognized older BStack hooks from private settings and preserves unrelated entries. Check <code>sharing.local_claude_hooks</code> for anything that needs manual review.</p>
            <p className="mt-4 text-sm text-muted-foreground">If a pull leaves files from a local 3.5.1 install, run <code>python3.11 -B .bstack/package/scripts/bstack.py setup</code> in that checkout. Setup can retire unchanged, untracked files from the old package. It stops for unexpected files. If doctor reports obsolete Claude hooks, open the checkout named in <code>binding_issues</code> and finish the upgrade there first. Run <code>sh .bstack/package/runtime/launch.sh . scripts/bstack.py cleanup-claude-hooks</code> there to preview the cleanup. Add <code>--apply</code> to remove the listed hooks from local settings. Cleanup leaves the original scripts and unrelated settings in place.</p>
            <pre className="mt-5 overflow-x-auto rounded-lg border border-border bg-muted/40 p-4 font-mono text-xs leading-6"><code>{`sh .bstack/package/runtime/launch.sh . scripts/bstack.py doctor --project "$PWD"\nsh .bstack/package/runtime/launch.sh . scripts/bstack.py auto status --project "$PWD"\nsh .bstack/package/runtime/launch.sh . scripts/bstack.py verification status --project "$PWD"`}</code></pre>
            <p className="mt-4 text-sm text-muted-foreground">The launcher uses the same Python selection as the hooks. Without Python 3.11+, Claude Code and Codex can still run basic diagnostics such as <code>git status</code> and selected GitHub reads if Python 3.8+ or Node can parse the request and no interpreter preference is saved. Common commands such as <code>make</code>, <code>go test ./...</code> and <code>npm test</code> also work in this mode. Direct PR writes, unknown commands and shell chains stay blocked. A broken <code>.bstack/python.path</code> or missing parser blocks diagnostics too. Install Python 3.11+ in a separate terminal, run setup with that interpreter and restart your agent.</p>
            <p className="mt-4 text-sm text-muted-foreground">Doctor checks package integrity, bindings and command startup. It shows where the model settings came from. Live checks identify the CLI for each review role. Review <code>sharing.installer_paths</code> separately before committing a shared installation. When a skill path collides, setup reports its resolved path and stops without replacing the existing project file. Resolve the collision before retrying. Use a fresh native session to verify skill discovery and hook delivery. Codex hook trust still needs the host&apos;s normal approval.</p>
            <p className="mt-4 text-sm text-muted-foreground">Full setup offers PR review, PR visuals, and grilling model configuration. Before you keep or change review settings, it shows the CLI, exact model ID, and effort for both reviewers and the fresh final checker, including any project overrides. PR visuals are a separate choice. Basic installation needs none of these optional workflows.</p>
            <p className="mt-4 text-sm text-muted-foreground">You can save and check the grilling interviewer and respondent for later while keeping interviews human-guided. Setup preserves those choices and does not start an interview. Each autonomous run still needs your request or a defined scope you have delegated.</p>
            <p className="mt-4 text-sm text-muted-foreground">Before a selected workflow&apos;s first live check, setup reuses saved launch commands or asks for the headless command that works in your terminal, including any wrapper. It asks for command syntax, never credentials. Launchers must preserve arguments, stdin, output files, and exit status. Keep stdout for the CLI response and send wrapper messages to stderr. Failed calls report the step, available exit status, and a bounded, redacted cause. Check that cause before changing login or certificate settings.</p>
            <p className="mt-4 text-sm text-muted-foreground">When Arena or Interrogate launches a headless CLI directly, it uses the wrapper you saved for that CLI. This includes candidates, reviewers, and judges working in other folders. The wrapper doesn&apos;t choose the role or model. The host starts its native delegates separately.</p>
            <pre className="mt-5 overflow-x-auto rounded-lg border border-border bg-muted/40 p-4 font-mono text-xs leading-6"><code>{`sh .bstack/package/runtime/launch.sh . scripts/bstack.py doctor --project "$PWD" --live --workflow review-pr`}</code></pre>
            <p className="mt-4 text-sm text-muted-foreground">The review live doctor uses the same command, permitted environment, restrictions, and response parser as the actual reviewers. These small requests count toward model usage but do not start a review or interview. A failed optional check leaves basic installation usable; fix that workflow before running it. The <code>to-pr</code> text check does not prove image generation, GitHub write access, native MCP hook delivery, or attachment uploads work. Check those separately.</p>
            <p className="mt-4 text-sm text-muted-foreground">Static PR review needs configured Codex and Claude Code CLIs, plus the selected GitHub and source connections. MCP with local or ordinary Git source does not require gh. Reviewers read the saved repository, including unchanged callers, with their own CLI&apos;s read-only tools and no MCP access. Claude gets its file tools. Codex runs in its read-only sandbox, where it can run read-only commands and read any file your account can read. Neither can write files or use the network. BStack reviews only PRs opened against the project&apos;s own repository, forks included, and does not confine those reads itself, so decide which PRs are safe to review on your machine. Keep an explicit vetted worker if you require OS isolation; running the app or tests needs a separate credential-free worker. Read the <a href={`https://github.com/bbishdotdev/ai-tools/blob/v${catalog.version}/bstack/engineering/review-pr/references/security.md`} className="text-foreground underline underline-offset-4">review security contract</a>.</p>
            <p className="mt-4 text-sm text-muted-foreground">Select your tools during setup. Amp, Copilot, and OpenCode now have native skill bindings and hooks alongside Codex, Claude Code, Cursor, and Grok. Check <a href="#compatibility" className="text-foreground underline underline-offset-4">tool compatibility</a> for the remaining limits. The short skills.sh command tracks main; use the release download for a fixed version.</p>
          </section>
          <footer className="border-t border-border py-7 text-sm text-muted-foreground">Built by <Link href="/home" className="text-foreground underline underline-offset-4">Brenden Bishop</Link>, on work by <a href="https://github.com/cursor/plugins/tree/main/pstack" className="text-foreground underline underline-offset-4">Lauren “poteto” Tan</a> and <a href="https://github.com/mattpocock/skills" className="text-foreground underline underline-offset-4">Matt Pocock</a>.</footer>
        </main>
        <nav aria-label="On this page" className="hidden self-start py-9 xl:sticky xl:top-14 xl:block xl:max-h-[calc(100vh-56px)] xl:overflow-y-auto">
          <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">On this page</p>
          {sections.map((section) => <a key={section.id} href={`#${section.id}`} className="block py-1 text-xs leading-5 text-muted-foreground hover:text-foreground">{section.title}</a>)}
        </nav>
      </div>
    </div>
  );
}
