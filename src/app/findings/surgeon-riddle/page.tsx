import type { Metadata } from 'next';
import '../../glass.css';
import './riddle.css';
import GlassBackdrop from '@/components/GlassBackdrop';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { RIDDLE_HTML } from './section';

export const metadata: Metadata = {
  title: 'We changed one word in a famous riddle | Caterpillar AI Consulting',
  description:
    'Seven AI models, four versions of the surgeon riddle: which ones read the question and which recalled the answer they already knew.',
};

export default function SurgeonRiddle() {
  return (
    <div className="gl">
      <GlassBackdrop />
      <div className="wrap">
        <Navigation />
        <main dangerouslySetInnerHTML={{ __html: RIDDLE_HTML }} />
        <Footer />
      </div>
    </div>
  );
}
