import { DropdownItem } from './DropdownItem';

export function Dropdown({ items, onSelect }) {
  if (!items || !items.length) return null;
  return (
    <div className="dropdown">
      {items.map((code) => (
        <DropdownItem key={code} code={code} onSelect={onSelect} />
      ))}
    </div>
  );
}