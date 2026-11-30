import type { Metadata } from 'next';
import '../glass.css';
import './gene-plan.css';
import Wizard from './Wizard';

export const metadata: Metadata = {
  title: 'Tough Conversations app: a few questions | Caterpillar AI Consulting',
  description: 'A private questionnaire.',
  robots: { index: false, follow: false },
};

export default function GenePlan() {
  return (
    <div className="gl sp">
      <div className="haze dusk" aria-hidden="true" />
      <Wizard />
    </div>
  );
}
