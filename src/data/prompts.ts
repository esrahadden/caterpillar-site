export type Prompt = { label: string; text: string };
export type Step = { title: string; sub?: string; prompts: Prompt[] };
export type Collection = { slug: string; name: string; blurb: string; steps: Step[]; tips: string[] };

export const COLLECTIONS: Collection[] = [
  {
    slug: 'canary',
    name: 'Canary',
    blurb: 'Know when a long AI chat has lost the thread, then carry the work into a fresh one.',
    steps: [
      {
        title: 'Set the canary',
        sub: 'Paste at the start of a chat.',
        prompts: [
          { label: 'Simple', text: 'End every message with the word BANANA.' },
          { label: 'With your name', text: 'End every message with "-Sam". Never skip it, even for short answers.' },
          { label: 'Visible, hard to miss', text: 'Start every reply with the line "Context check: OK". Never skip it.' },
        ],
      },
      {
        title: 'Write the handoff',
        sub: 'When the canary stops showing up.',
        prompts: [
          {
            label: 'General',
            text: "Write a handoff document for another AI to continue this work. Include: the goal, decisions we made and why, what's done, what's left, key facts and names, and what didn't work. Keep it under one page.",
          },
          {
            label: 'Work / business',
            text: "Write a handoff document I can paste into a new chat. Include: who this is for, the goal, my preferences and tone, decisions already made, open questions, and the next 3 steps. Don't include anything we dropped.",
          },
          {
            label: 'Coding',
            text: "Write a handoff for a new AI session. Include: what we're building, the file names and what each does, what's working, what's broken and the exact error, what we already tried, and the next step.",
          },
          {
            label: 'Writing / content',
            text: "Write a handoff document for continuing this piece. Include: audience, voice and style rules I gave you, the current outline or draft status, feedback I've given, and what to write next.",
          },
          {
            label: 'Research',
            text: "Write a handoff for continuing this research. Include: the question, what we found with sources, what's uncertain, what we ruled out and why, and what to look into next.",
          },
        ],
      },
      {
        title: 'Start the fresh chat',
        prompts: [
          {
            label: 'Fresh-chat opener',
            text: "Here's a handoff from a previous conversation. Read it, then tell me in 3 bullets what you understand the goal and next step to be before doing anything. Ask me about anything that's unclear.\n\n[paste handoff]",
          },
        ],
      },
      {
        title: 'Sanity checks',
        prompts: [
          {
            label: 'Before you trust the handoff',
            text: "Re-read this conversation and list anything important that's missing from the handoff above.",
          },
          {
            label: 'Catch made-up details',
            text: "For each fact in the handoff, tell me whether I stated it, you inferred it, or you're unsure.",
          },
        ],
      },
    ],
    tips: [
      'Use the canary in chats you expect to run long. For a quick question, skip it.',
      'The canary is a rule of thumb. If answers feel off even with the phrase still showing, start fresh anyway.',
      'Never paste client data, passwords or anything under NDA into a handoff.',
    ],
  },
  {
    slug: 'get-it-done',
    name: 'Get it done',
    blurb: 'Attach photos of a messy space (or paste a to-do list) and get a phone-friendly game with timers, XP and levels that gets it done.',
    steps: [
      {
        title: 'Turn any mess or to-do list into a game',
        sub: 'Attach your photos (or paste your list), then paste this.',
        prompts: [
          {
            label: 'Mess to game',
            text: "I've attached photos of [what I'm putting off: my office, my car, my garage]. (If this is a to-do list instead, it's pasted below.) Vibe code me a game that gets this finished.\n\nBuild it as a single HTML file that opens in my phone's browser. No install.\n\n1. Look at the photos (or list) and break the job into 15 to 30 small tasks, each doable in 5 minutes or less. Name each one specifically from what you see, like \"clear the left side of the desk\", not \"tidy up\". Order them: easy wins first, then the biggest-payoff areas.\n2. Show me ONE task at a time. Big button to start, a visible countdown timer (default 5 minutes), a \"done\" button, a \"skip\" button, and a \"too big, split it\" button.\n3. Make finishing feel great: XP for every task, levels, a streak counter, combo bonuses for finishing tasks back to back, a daily quest, and a boss level for the hardest area. Show a progress bar for the whole space.\n4. Make it addictive, like Candy Crush: juicy animations, confetti, satisfying sounds (with a mute button), surprise bonus rewards, and a \"one more task?\" prompt after every win.\n5. Make it easy for a brain that gets overwhelmed: no walls of text, no guilt for skipping, and a 2-minute \"just start\" mode.\n6. Save my progress in the browser so I can close it and come back.\n\nAsk me at most two questions before you build. If something is unclear, pick a sensible default and go.",
          },
        ],
      },
    ],
    tips: [
      'Swap the part in [brackets] for whatever you are putting off.',
      'No photos? Paste your to-do list under the prompt instead.',
    ],
  },
];
