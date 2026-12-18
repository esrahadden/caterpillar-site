import type { Metadata } from 'next';
import '../../glass.css';
import './offer.css';
import GlassBackdrop from '@/components/GlassBackdrop';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { STUDY_HTML } from './section';

const title = 'Lowering the risk of saying yes helped more than more proof | Caterpillar AI Consulting';
const description =
  'A follow-up to our privacy section study. This time we ran a simulated focus group on five versions of our consulting offer to see which changes moved small-business owners toward a call.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'article' },
  twitter: { card: 'summary', title, description },
};

export default function OfferTest() {
  return (
    <div className="gl">
      <GlassBackdrop />
      <div className="wrap">
        <Navigation />
        <main dangerouslySetInnerHTML={{ __html: STUDY_HTML }} />
        <Footer />
      </div>
    </div>
  );
}
