import { createRoot } from 'react-dom/client';
import '@fontsource-variable/wix-madefor-display/index.css';
import './styles.css';
import { HeroPhone } from './HeroPhone.jsx';
import { appVersion, asset, downloadUrl, isLocalApk, isPlay } from './release.js';

const day = [
  ['Time in', 'Tap it when you start work. It opens at 5:00 AM.'],
  ['Add your output', 'Choose the style and operation, then enter your finished pieces.'],
  ['Time out', 'Your day is saved to your record.'],
  ['Request payment', 'Send your saved days to Dina in one request.'],
  ['Look back', 'History shows what you were paid, and for which days.'],
];

const install = [
  ['Download and open the file', 'If Android asks, allow your browser to install apps from this source.'],
  ['Sign in or ask for an account', 'New here? Send a sign-up request in the app.'],
  ['Wait for approval', 'The Super Admin approves new accounts. Then you can sign in.'],
];

function DownloadButton() {
  return (
    <a className="cta" href={downloadUrl} download={isLocalApk || undefined}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 4v11m-5-4.5 5 5 5-5M5 20h14" />
      </svg>
      {isPlay ? 'Open Google Play' : 'Download for Android'}
    </a>
  );
}

function ShirtButton() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="24" fill="#123b5d" />
      <circle cx="24" cy="24" r="17" fill="none" stroke="#4c7396" strokeWidth="1.5" />
      <path d="M18.5 19h11M18.5 29h11" stroke="#7fd0c6" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

function App() {
  return (
    <div className="page" id="top">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <div className="wrap bar">
          <a className="brand" href="#top">
            <img src={asset('images/dinas-mark-small.webp')} width="42" height="45" alt="" />
            <span>Dina’s Garments</span>
          </a>
          <nav aria-label="Main">
            <a className="wide" href="#day">Your day in the app</a>
            <a href="#download">How to install</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero-band" aria-labelledby="hero-title">
          <div className="wrap hero">
            <div className="hero-copy">
              <h1 id="hero-title">Record <br />your pieces. <br />Request <br />your pay.</h1>
              <p className="lead">The Android app for everyone who works at Dina’s Garments.</p>
              {downloadUrl ? (
                <>
                  <DownloadButton />
                  <p className="note">For phones with Android 7.0 or newer</p>
                </>
              ) : (
                <>
                  <a className="cta" href="#download">How to install</a>
                  <p className="note">The download is not available yet.</p>
                </>
              )}
            </div>
            <HeroPhone />
          </div>
        </section>

        <section className="wrap day" id="day" aria-labelledby="day-title">
          <h2 className="rise" id="day-title">Your day in the app</h2>
          <ol className="steps">
            {day.map(([title, text]) => (
              <li key={title}>
                <ShirtButton />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap install" id="download" aria-labelledby="download-title">
          <div>
            <h2 className="rise" id="download-title">Put it on your phone</h2>
            <p className="install-intro">
              You only need to do this once. After that, the app tells you when there is an update.
            </p>
            {downloadUrl ? (
              <>
                <DownloadButton />
                <p className="note">
                  {appVersion ? `Version ${appVersion}, for Android 7.0 or newer` : 'For Android 7.0 or newer'}
                </p>
              </>
            ) : (
              <p className="unavailable">The Android download is not available yet.</p>
            )}
          </div>
          <ol className="install-steps">
            {install.map(([title, text], i) => (
              <li className="rise" key={title}>
                <span className="number" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <div className="roof">
        <img src={asset('images/warehouse-roof.webp')} width="1719" height="508" loading="lazy"
          alt="The blue roof of the Dina’s Garments warehouse, with coconut palms behind it" />
      </div>
      <footer className="site-footer">
        <div className="wrap">
          <span>Dina’s Garments</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
