import { useState, type CSSProperties } from 'react';
import './LegacyExplorer.css';

const eras = [
  { name: 'McLaren', years: '2007 — 2012', color: '#ffae75', image: 'lh3.png', title: 'The arrival.', text: 'Fearless from the first corner. A remarkable rookie campaign became the foundation for a first world championship.', stats: [['21', 'Victories'], ['26', 'Poles'], ['1', 'World title']] },
  { name: 'Mercedes', years: '2013 — 2024', color: '#7ce5d5', image: 'mb.png', title: 'An era defined.', text: 'Twelve seasons of relentless reinvention. A driver and a team writing an extraordinary chapter in motorsport history.', stats: [['84', 'Victories'], ['78', 'Poles'], ['6', 'World titles']] },
  { name: 'Ferrari', years: 'Joined in 2025', color: '#ff7084', image: 'frr.png', title: 'A scarlet chapter.', text: 'The familiar number. An entirely new colour. Hamilton’s move to Maranello brings a lifelong ambition into focus.', stats: [['2025', 'First season'], ['44', 'Race number'], ['Maranello', 'Team home']] },
];
const races = [
  { year: '2008', place: 'Silverstone', title: 'Master of the rain.', grid: 'P4', result: 'P1', detail: '+68.577s', label: 'Winning margin', text: 'In soaking conditions at his home Grand Prix, Hamilton delivered a commanding victory. More than a minute separated him from the rest at the flag.', source: 'https://www.formula1.com/en/results/2008/races/833/great-britain/race-result', path: 'M70 165 L100 80 L170 60 L200 90 L270 55 L320 90 L300 125 L355 155 L310 195 L250 185 L210 230 L140 220 L150 175 Z' },
  { year: '2020', place: 'Istanbul Park', title: 'Seven. And history.', grid: 'P6', result: 'P1', detail: '7', label: 'World titles secured', text: 'Starting sixth on a slippery track, Hamilton combined patience with exceptional tyre management to win and equal the record of seven world championships.', source: 'https://www.formula1.com/en/results/2020/races/1058/turkey/race-result', path: 'M70 180 L85 100 L130 115 L165 65 L215 80 L240 120 L290 85 L340 120 L320 160 L345 200 L285 225 L245 185 L190 210 L160 170 L110 205 Z' },
  { year: '2024', place: 'Silverstone', title: 'Home. Once again.', grid: 'P2', result: 'P1', detail: '9', label: 'British GP victories', text: 'Changing weather, a chasing field, and the weight of a long wait. Hamilton returned to the top step with an emotional ninth British Grand Prix victory.', source: 'https://www.silverstone.co.uk/news/2024-f1-british-grand-prix-results-hamilton-takes-record-breaking-ninth-silverstone-win', path: 'M70 165 L100 80 L170 60 L200 90 L270 55 L320 90 L300 125 L355 155 L310 195 L275 180 L250 220 L215 200 L185 235 L140 220 L150 175 Z' },
];

export function LegacyExplorer() {
  const [eraIndex, setEraIndex] = useState(0);
  const [raceIndex, setRaceIndex] = useState(0);
  const era = eras[eraIndex];
  const race = races[raceIndex];
  return <div className="legacy-experiences">
    <section id="eras" className="legacy-section" aria-labelledby="era-heading" style={{ '--era-accent': era.color } as CSSProperties}>
      <header className="legacy-heading"><span className="legacy-eyebrow">THE EVOLUTION / 01</span><h2 id="era-heading">One driver. Three chapters.</h2><p>Choose an era. Discover the identity behind the legacy.</p></header>
      <div className="legacy-selectors" aria-label="Choose a career era">{eras.map((item, i) => <button key={item.name} aria-pressed={i === eraIndex} onClick={() => setEraIndex(i)}><span>0{i + 1}</span>{item.name}<small>{item.years}</small></button>)}</div>
      <div className="era-scene" key={era.name}>
        <div className="era-art"><span aria-hidden="true" className="era-watermark">44</span><img src={`/images/${era.image}`} alt={`Lewis Hamilton in ${era.name} racing attire`} loading="lazy" /></div>
        <div className="era-copy" aria-live="polite" aria-atomic="true"><span className="legacy-eyebrow">{era.name} / {era.years}</span><h3>{era.title}</h3><p>{era.text}</p><dl className="legacy-metrics">{era.stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl><small>{eraIndex < 2 ? 'Completed team-era totals.' : 'Chapter introduction · 2025 arrival'}</small><a href="#signature-races">Explore defining races <span aria-hidden="true">↘</span></a></div>
      </div>
    </section>
    <section id="signature-races" className="legacy-section race-section" aria-labelledby="race-heading">
      <header className="legacy-heading"><span className="legacy-eyebrow">THE DEFINING DRIVES / 02</span><h2 id="race-heading">Some races stay forever.</h2><p>Three victories. Three different kinds of greatness.</p></header>
      <div className="race-layout"><div className="race-selector" aria-label="Choose a signature race">{races.map((item, i) => <button key={item.year} aria-pressed={i === raceIndex} onClick={() => setRaceIndex(i)}><strong>{item.year}</strong><span>{item.place}</span><span aria-hidden="true">↗</span></button>)}</div>
        <article className="race-detail" key={race.year} aria-live="polite" aria-atomic="true"><div className="race-map"><span className="legacy-eyebrow">{race.place} / {race.year}</span><svg viewBox="0 0 420 280" role="img" aria-label={`Stylised ${race.place} circuit illustration`}><path d={race.path} className="circuit-shadow"/><path d={race.path} className="circuit-line" pathLength="1"/><circle cx="70" cy="165" r="6" /></svg><small>Stylised circuit illustration · not to scale</small></div><div className="race-story"><h3>{race.title}</h3><p>{race.text}</p><dl className="legacy-metrics"><div><dt>Started</dt><dd>{race.grid}</dd></div><div><dt>Finished</dt><dd>{race.result}</dd></div><div><dt>{race.label}</dt><dd>{race.detail}</dd></div></dl><a href={race.source} target="_blank" rel="noopener noreferrer">Explore the official result <span aria-hidden="true">↗</span></a></div></article>
      </div>
    </section>
  </div>;
}
