import { useEffect, useRef, useState } from 'react';
import './contact.css';
import resumeUrl from '../Rakshit_Magan_Resume (1).docx?url';

const email = 'rakshitmagn@gmail.com';
const github = 'https://github.com/rakshitmagan-rgb/my-portfolio';
const linkedin = 'https://www.linkedin.com/in/rakshit-magan/';
const reactions = [
  'Oh, a person. I was just talking to the cursor.',
  'Excellent. This is my listening face.',
  'You made it all the way down here. Respect.',
];

export default function ContactPage() {
  const [message, setMessage] = useState('');
  const [reaction, setReaction] = useState(0);
  const messageTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    document.documentElement.classList.add('reveal-ready');
    const revealItems = document.querySelectorAll<HTMLElement>('[data-reveal]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach(item => item.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealItems.forEach(item => observer.observe(item));
      return () => observer.disconnect();
    }

    return () => {
      window.clearTimeout(messageTimer.current);
      document.documentElement.classList.remove('reveal-ready');
    };
  }, []);

  useEffect(() => () => {
    window.clearTimeout(messageTimer.current);
    document.documentElement.classList.remove('reveal-ready');
  }, []);

  const copyEmail = async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      } else {
        copied = copyWithSelection(email);
      }
    } catch {
      copied = copyWithSelection(email);
    }

    setMessage(copied
      ? 'Copied. Go make someone’s inbox interesting.'
      : 'Couldn’t copy automatically. Select the address above and copy it.');
    window.clearTimeout(messageTimer.current);
    messageTimer.current = window.setTimeout(() => setMessage(''), 5000);
  };

  return (
    <main className="last-hello" id="top">
      <nav className="hello-nav" aria-label="Portfolio navigation">
        <a className="hello-brand" href="../" aria-label="Rakshit Magan home">RM<span>✳</span></a>
        <span className="hello-nav-label">THE LAST HELLO / 04</span>
        <div className="hello-nav-links">
          <a href="../about/">About</a>
          <a href="../experience/field-notes.html">Experience</a>
          <a href="../project/index.html">Projects</a>
          <a href="../skills/index.html">Skills</a>
        </div>
      </nav>

      <section className="interruption" aria-labelledby="interruption-title">
        <div className="interruption-meta">
          <span>CONTACT DEPARTMENT</span>
          <span>NO. 04 <i aria-hidden="true">/</i> THE LAST HELLO</span>
        </div>
        <div className="interruption-grid">
          <div className="interruption-copy">
            <p className="hello-kicker">WELL, LOOK WHO MADE IT.</p>
            <h1 id="interruption-title"><span>HEY</span><span className="you-line">YOU<span className="period">.</span></span></h1>
            <p className="intro-note">Turns out, the internet is a pretty small place. We should probably say hello.</p>
            <a className="skip-to-hello" href="#big-hello">Skip the small talk <span aria-hidden="true">↓</span></a>
          </div>
          <div className="companion-area">
            <span className="orbit-note">GOOD QUESTIONS<br />START HERE</span>
            <button
              className="companion"
              type="button"
              onClick={() => setReaction(current => (current + 1) % reactions.length)}
              aria-label={`Pip the contact mascot. ${reactions[reaction]} Click for another reaction.`}
            >
              <span className="companion-face" aria-hidden="true">
                <i className="eye eye-left" /><i className="eye eye-right" />
                <i className="cheek cheek-left" /><i className="cheek cheek-right" />
                <i className="mouth" />
              </span>
              <span className="companion-stem" aria-hidden="true" />
            </button>
            <p className="speech-bubble" aria-live="polite">{reactions[reaction]}</p>
            <span className="companion-caption">PIP / HEAD OF SAYING HI</span>
          </div>
        </div>
        <span className="interruption-stamp" aria-hidden="true">NOT A<br />FORMALITY</span>
      </section>

      <section className="big-hello" id="big-hello" aria-labelledby="big-hello-title">
        <div className="big-hello-topline">
          <span>01 — OPEN INVITATION</span>
          <span>NO AWKWARD INTRODUCTIONS REQUIRED</span>
        </div>
        <div className="hello-artwork">
          <span className="artwork-burst" aria-hidden="true">✳</span>
          <span className="artwork-side-note" aria-hidden="true">GOOD THINGS<br />START SOMEWHERE</span>
          <h2 id="big-hello-title"><span>SAY</span><span className="hello-word">HELLO<span>!</span></span></h2>
          <div className="email-composition">
            <span className="email-label">YOUR MESSAGE GOES HERE ↘</span>
            <a className="email-address" href={`mailto:${email}`}>{email}</a>
            <div className="email-actions">
              <button className="copy-button" type="button" onClick={copyEmail}>
                <span aria-hidden="true">▣</span> COPY EMAIL
              </button>
              <a className="open-button" href={`mailto:${email}`}>
                OPEN EMAIL <span aria-hidden="true">↗</span>
              </a>
            </div>
            <p className="copy-message" aria-live="polite" role="status">{message}</p>
          </div>
          <span className="email-doodle" aria-hidden="true">
            <svg viewBox="0 0 120 88" role="img">
              <title>A little envelope doodle</title>
              <path d="M8 20 60 58l52-38v59H8zM8 20h104L60 58z" />
              <path d="m9 78 35-31m67 31L77 47" />
            </svg>
          </span>
        </div>
        <p className="big-hello-footnote"><span>EMAIL / NO FORM REQUIRED</span><span>THE REST IS UP TO US</span></p>
      </section>

      <section className="social-playground" aria-labelledby="social-title">
        <header className="social-heading" data-reveal>
          <p className="section-index">02 — OUTSIDE THIS PAGE</p>
          <h2 id="social-title">A FEW<br /><em>OTHER PLACES.</em></h2>
          <p>The side quests, if you’re curious.</p>
        </header>
        <div className="social-objects">
          <a className="workshop-link" href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub, the workshop: see what I'm building">
            <span className="workshop-top"><span>01 / THE WORKSHOP</span><span aria-hidden="true">↗</span></span>
            <span className="workshop-mark" aria-hidden="true">&lt; / &gt;</span>
            <span className="workshop-caption">See what I’m building.</span>
          </a>
          <a className="not-listed linkedin-note" href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn, the professional side: let's talk work">
            <span className="note-number">02 / THE PROFESSIONAL SIDE</span>
            <span className="note-title">LINKEDIN</span>
            <span className="note-detail">Let’s talk work.</span>
            <span className="note-cross" aria-hidden="true">↗</span>
          </a>
          <a className="not-listed resume-note" href={resumeUrl} download="Rakshit_Magan_Resume.docx" aria-label="Download Rakshit Magan's resume as a DOCX document">
            <span className="note-number">03 / THE FORMAL PAPERWORK</span>
            <span className="resume-mark" aria-hidden="true"><i /><i /><i /></span>
            <span className="note-title">RESUME</span>
            <span className="note-detail">The official version.<br />Download the DOCX ↗</span>
          </a>
        </div>
      </section>

      <footer className="final-wink" aria-labelledby="ending-title">
        <div className="ending-topline">
          <span>03 — THAT’S THE PAGE</span>
          <a href="#top" className="back-to-top">BACK TO TOP <span aria-hidden="true">↑</span></a>
        </div>
        <div className="ending-content">
          <p className="ending-aside">You’ve seen the work.<br />Now let’s make something.</p>
          <h2 id="ending-title">END OF<br /><span>PAGE.</span></h2>
          <span className="ending-star" aria-hidden="true">✳</span>
        </div>
        <div className="ending-bottom">
          <a className="signature" href="../" aria-label="Rakshit Magan, back to home">RM<span>✳</span></a>
          <nav aria-label="Footer navigation">
            <a href="../experience/field-notes.html">Experience</a>
            <a href="../project/index.html">Projects</a>
            <a href="../skills/index.html">Skills</a>
          </nav>
          <span>© {new Date().getFullYear()} RAKSHIT MAGAN</span>
        </div>
      </footer>
    </main>
  );
}

function copyWithSelection(value: string) {
  const field = document.createElement('textarea');
  field.value = value;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  const copied = document.execCommand('copy');
  field.remove();
  return copied;
}
