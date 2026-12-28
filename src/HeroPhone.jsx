import { asset } from './release.js';

// The app's Record Input screen with sample data, inside the thread of the
// logo. It is a picture made of text: screen readers get one description.
const rows = [
  ['Polo Jack', 'Collar Prep', 12],
  ['Polo Jack', 'Hemming', 24],
  ['Polo Jack', 'Trim', 24],
];

const tabs = [
  ['Output', <path key="i" d="M5 3h14v18H5zM9 9h6M9 14h6" />],
  ['History', <path key="i" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7v5l3 2" />],
  ['Profile', <path key="i" d="M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM4 21c0-4 3.5-6 8-6s8 2 8 6" />],
];

function TabIcon({ children }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

export function HeroPhone() {
  return (
    <div className="art">
      <div className="art-inner">
        <svg className="loop" width="640" height="700" viewBox="0 0 640 700" aria-hidden="true">
          <path pathLength="1" d="M92 196C40 150 62 74 170 70H330C500 70 612 180 612 344C612 500 500 596 330 600" />
          <path pathLength="1" d="M524 236C500 330 400 356 250 380C90 406 14 446 22 530C28 596 110 630 240 612" />
        </svg>
        <div className="phone" role="img"
          aria-label="The app’s Record Input screen: today is being recorded, with three operations and their pieces in a table">
          <div className="phone-bar">
            <img src={asset('images/dinas-mark-small.webp')} width="27" height="29" alt="" />
            <span>Dina’s Garments</span>
            <i>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 17V11a6 6 0 0 1 12 0v6M4 17h16M11 21h2" />
              </svg>
            </i>
          </div>
          <div className="phone-body">
            <div className="phone-title">Record Input</div>
            <div className="phone-muted">Today · Mon, Jan 4</div>
            <div className="phone-day">
              <div className="phone-line">
                <b>Recording today</b>
                <span className="phone-badge">Recording</span>
              </div>
              <div className="phone-muted">Time in · 7:02 AM</div>
              <div className="phone-button">Time out</div>
            </div>
            <div className="phone-line phone-output">
              <b>Today’s output</b>
              <span className="phone-muted">3 entries</span>
            </div>
            <div className="phone-table">
              <div><span>Style</span><span>Operation</span><span>Pieces</span></div>
              {rows.map(([style, operation, pieces]) => (
                <div key={operation}><span>{style}</span><span>{operation}</span><span>{pieces}</span></div>
              ))}
            </div>
            <div className="phone-button phone-add">+ Add output</div>
          </div>
          <div className="phone-tabs">
            <span className="phone-tab-on">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 5h14v16H5zM9 3h6v3H9z" />
                <path d="m8.5 13.5 2.5 2.5 4.5-5" fill="none" stroke="#123b5d" />
              </svg>
              Input
            </span>
            {tabs.map(([label, icon]) => <span key={label}><TabIcon>{icon}</TabIcon>{label}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}
