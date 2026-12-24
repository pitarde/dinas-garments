import { createRoot } from 'react-dom/client';
import './styles.css';

const asset = (path) => import.meta.env.BASE_URL + path;
const release = import.meta.env.VITE_ANDROID_DOWNLOAD_URL?.trim();
const isLocalApk = /^\.\/downloads\/[\w.-]+\.apk$/i.test(release ?? '');
const downloadUrl = isLocalApk
  ? asset(release.slice(2))
  : /^https:\/\/[^\s]+$/i.test(release ?? '') ? release : null;

const icons = {
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  arrowDown: 'M12 5v14m-6-6 6 6 6-6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4',
  clipboard: 'M9 4H6a2 2 0 0 0-2 2v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a2 2 0 0 0-2-2h-3M10 3h4a1 1 0 0 1 1 1v2H9V4a1 1 0 0 1 1-1ZM8 14l3 3 5-6',
  wallet: 'M19 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2m17 1H5a2 2 0 0 1-2-2v13a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-3m0-5V8a1 1 0 0 0-1-1m2 4h-6a2.5 2.5 0 0 0 0 5h6v-5m-6 2.5h.01',
  history: 'M3 12a9 9 0 1 1 2.6 6.4M3 7v5h5m4-5v5l3 2',
  phone: 'M9 3h6a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm2 15h2',
};

function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

function Brand() {
  return (
    <a className="brand" href="#top">
      <img src={asset('images/dinas-mark.png')} width="44" height="44" alt="" />
      <span>Dina’s Garments</span>
    </a>
  );
}

const features = [
  ['clipboard', 'Record your output', 'Time in, log the pieces you complete, and time out when you’re done.'],
  ['wallet', 'Request payment', 'Submit your completed work for payment and check whether it’s been paid.'],
  ['history', 'Review your history', 'Find your past workdays and payments in one place.'],
];

function DownloadAction({ hero = false }) {
  if (downloadUrl) {
    const isPlay = new URL(downloadUrl, window.location.href).hostname === 'play.google.com';
    const button = (
      <a className={hero ? 'button button-primary' : 'button button-light'} href={downloadUrl} download={isLocalApk || undefined}>
        <Icon name={isPlay ? 'phone' : 'download'} size={20} />
        {isPlay ? 'Open Google Play' : 'Download for Android'}
      </a>
    );
    return hero || isPlay ? button : (
      <div>
        {button}
        <p className="download-note">Works on 32-bit and 64-bit phones with Android 7.0 or newer.</p>
      </div>
    );
  }
  return hero ? (
    <a className="button button-primary" href="#download">Get the Android app <Icon name="arrowDown" size={19} /></a>
  ) : (
    <p className="release-status">
      <span className="status-dot" aria-hidden="true" />
      Android download is not available yet.
    </p>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="top">
        <div className="container header-inner">
          <Brand />
          <nav aria-label="Main navigation">
            <a className="nav-features" href="#features">App features</a>
            <a className="button button-outline" href="#download">Get the app <Icon name="arrow" size={16} /></a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero-wrap" aria-labelledby="hero-title">
          <picture className="hero-photo" aria-hidden="true">
            <source media="(max-width: 640px)" srcSet={asset('images/warehouse-close.jpg')} />
            <img src={asset('images/warehouse-wide.jpg')} width="1719" height="967" alt="" fetchPriority="high" />
          </picture>
          <div className="container hero">
            <div className="hero-copy">
              <p className="hero-platform"><Icon name="phone" size={18} /> Android app for the Dina’s Garments team</p>
              <h1 id="hero-title">Your workday,<br className="hero-break" /> <span>in one place.</span></h1>
              <p className="hero-description">Record your output, request payment, and see your work history from your phone.</p>
              <DownloadAction hero />
              {!downloadUrl && <p className="hero-status">Download available after release.</p>}
            </div>
            <p className="hero-caption">Dina’s Garments warehouse</p>
          </div>
        </section>

        <section className="container feature-section" id="features" aria-labelledby="features-title">
          <h2 id="features-title">What you can do</h2>
          <ul className="feature-grid">
            {features.map(([icon, title, text]) => (
              <li className="feature" key={icon}>
                <span className="icon-tile"><Icon name={icon} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="container download-section" id="download" aria-labelledby="download-title">
          <div className="download-panel">
            <div className="download-copy">
              <span className="download-icon"><Icon name="phone" size={26} /></span>
              <h2 id="download-title">Get the app for Android</h2>
              <DownloadAction />
            </div>
            <div className="setup">
              <h3>Getting started</h3>
              <ol>
                <li>
                  Download and install the app on your Android phone. If Android asks, allow your browser to install
                  apps from this source.
                </li>
                <li>Open the app and sign in or submit a sign-up request.</li>
                <li>If you requested an account, wait for the Super Admin to approve it before signing in.</li>
              </ol>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <Brand />
          <a href="#top" className="back-top">Back to top <Icon name="arrowDown" size={16} /></a>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
