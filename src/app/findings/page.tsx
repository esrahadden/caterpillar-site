import type { Metadata } from 'next';
import Link from 'next/link';
import '../glass.css';
import GlassBackdrop from '@/components/GlassBackdrop';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Research Findings | Caterpillar AI Consulting',
  description:
    'What we learn testing AI models on real small-business work: model scores, agent harness scores and short experiments.',
};

type Finding = { title: string; text: string; href: string; kind: string };

// Newest first.
const findings: Finding[] = [
  {
    kind: 'Experiment',
    title: 'Lowering the risk of saying yes helped more than more proof',
    text: 'A follow-up to our privacy section study. This time we ran a simulated focus group on five versions of our consulting offer to see which changes moved small-business owners toward a call.',
    href: '/findings/offer-test',
  },
  {
    kind: 'Experiment',
    title: 'A privacy section removes the worry, but it doesn’t win the sale',
    text: 'We asked 75 AI small-business owner personas to read our consulting offer with and without a privacy section. Privacy worries dropped every time. Bookings didn’t move.',
    href: '/findings/privacy-section-study',
  },
  {
    kind: 'Experiment',
    title: 'We changed one word in a famous riddle',
    text: 'Seven AI models, four versions of the surgeon riddle: which ones read the question and which recalled the answer they already knew.',
    href: '/findings/surgeon-riddle',
  },
  {
    kind: 'Scores',
    title: 'AI model scores',
    text: 'How each AI model we tested scored on small-business work: client emails, call summaries, legal reading, admin, images, video and code.',
    href: '/findings/model-scores',
  },
  {
    kind: 'Scores',
    title: 'Harness Bench: what the agent tool changes',
    text: 'Seven models ran the same everyday computer jobs inside six different agent tools, and a script scored what actually changed on disk.',
    href: '/findings/harness-scores',
  },
];

export default function Findings() {
  return (
    <div className="gl">
      <GlassBackdrop />
      <div className="wrap">
        <Navigation />
        <main>
          <section className="col" id="findings">
            <div className="content">
              <div className="panel">
                <div className="kick">Research Findings</div>
                <h1>What we&rsquo;ve found</h1>
                <p className="lede">
                  We test AI models on the kind of work small businesses actually do, and publish what we find.
                </p>
                <ul className="guide-list">
                  {findings.map((f) => (
                    <li className="guide-item" key={f.href}>
                      <div className="kick" style={{ marginBottom: 6 }}>{f.kind}</div>
                      <h2>{f.title}</h2>
                      <p>{f.text}</p>
                      <div className="row" style={{ marginTop: 16 }}>
                        <Link className="btn" href={f.href} aria-label={`Read: ${f.title}`}>
                          Read
                        </Link>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </div>
  );
}
