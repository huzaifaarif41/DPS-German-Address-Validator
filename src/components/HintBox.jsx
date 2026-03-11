const HINTS = [
  { bold: '"Berlin"', desc: 'Multiple Postal Codes → Shows Dropdown' },
  { bold: '"10115"', desc: 'Berlin Mitte → auto-fills "Berlin"' },
  { bold: '"99999"', desc: 'invalid → shows error' },
];

function HintItem({ bold, desc }) {
  return (
    <li className="hint-item">
      <strong>{bold}</strong> {desc}
    </li>
  );
}

export function HintBox() {
  return (
    <div className="hint-box">
      <p className="hint-title">Try typing</p>
      <ul className="hint-list">
        {HINTS.map((h, i) => <HintItem key={i} {...h} />)}
      </ul>
    </div>
  );
}