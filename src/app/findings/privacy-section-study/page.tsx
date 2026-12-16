import type { Metadata } from 'next';
import '../../glass.css';
import './study.css';
import GlassBackdrop from '@/components/GlassBackdrop';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { STUDY_HTML } from './section';

const title = 'A privacy section removes the worry, but it doesn’t win the sale | Caterpillar AI Consulting';
const description =
  'We asked 75 AI small-business owner personas to read our consulting offer with and without a privacy section. Privacy worries dropped every time. Bookings didn’t move.';
const image = { url: 'https://www.caterpillar-consulting.ai/findings/privacy-section-study.png', width: 1600, height: 1100, alt: 'Privacy section study: results at a glance' };

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: 'article', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image.url] },
};

export default function PrivacySectionStudy() {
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
