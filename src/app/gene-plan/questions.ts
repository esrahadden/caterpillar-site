export type Question = {
  id: string;
  label: string;
  hint?: string;
  type: 'text' | 'long' | 'single' | 'multi';
  options?: string[];
  // Label for a free-text box shown under the options.
  other?: string;
  required?: boolean;
  autoComplete?: string;
};

export type Section = {
  id: string;
  title: string;
  intro?: string;
  questions: Question[];
};

const NOT_SURE = 'Not sure';

export const SECTIONS: Section[] = [
  {
    id: 'you',
    title: 'You',
    questions: [
      { id: 'name', label: 'Your name', type: 'text', required: true, autoComplete: 'name' },
      { id: 'email', label: 'Your email', type: 'text', required: true, autoComplete: 'email' },
    ],
  },
  {
    id: 'decisions',
    title: 'The app',
    questions: [
      {
        id: 'price',
        label: 'Should people pay to use it?',
        type: 'single',
        options: ['Free for everyone', 'Free for book buyers only', 'Paid', NOT_SURE],
      },
      {
        id: 'name_choice',
        label: 'What should it be called?',
        type: 'single',
        options: ['Keep “How to Have Tough Conversations”', 'Something new'],
        other: 'New name, if you have one in mind',
      },
      {
        id: 'location',
        label: 'Where should it live?',
        hint: 'Pick any that apply.',
        type: 'multi',
        options: ['A page on genehammett.com', 'Its own domain', 'The App Store as well'],
        other: 'Anything to add (a domain name, for example)',
      },
      {
        id: 'access',
        label: 'Who can use it?',
        type: 'single',
        options: ['Open to anyone', 'Email sign-up before the first chat', 'Clients only'],
      },
      {
        id: 'saving',
        label: 'Should it save conversations?',
        hint: 'People describe real employees, so this matters.',
        type: 'single',
        options: [
          'Save nothing',
          'Save only with the person’s OK',
          'Always save, so returning users pick up where they left off',
        ],
      },
      {
        id: 'checklist',
        label: 'At the end of a chat, offer to email the EMPATHETIC checklist?',
        type: 'single',
        options: ['Yes', 'No', NOT_SURE],
      },
      {
        id: 'empathetic',
        label: 'Which EMPATHETIC wording is right?',
        type: 'single',
        options: [
          '“… Explicit Expectations, Tactical Plans, Issue Documentation, Care”',
          '“… Time, Hold Your Tongue, Explicit, Tactical, Issue, Care”',
          'Other',
        ],
        other: 'If other, the right wording',
      },
      {
        id: 'ai_account',
        label: 'OK to set up your own Anthropic account for the AI costs? We’d do it together.',
        type: 'single',
        options: ['Yes', 'Let’s discuss'],
      },
    ],
  },
  {
    id: 'details',
    title: 'Details',
    questions: [
      {
        id: 'brand',
        label: 'Logo and brand colors',
        hint: 'A link or a note is fine.',
        type: 'long',
      },
      {
        id: 'situations',
        label: 'Two or three real situations to test it with',
        type: 'long',
      },
      {
        id: 'gpt_changes',
        label: 'Anything about the current GPT you’d change?',
        type: 'long',
      },
      {
        id: 'usage_viewers',
        label: 'Who should see the usage numbers?',
        type: 'text',
      },
    ],
  },
];
