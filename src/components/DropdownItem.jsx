export function DropdownItem({ code, onSelect }) {
  return (
    <div className="dropdown-item" onClick={() => onSelect(code)}>
      {code}
    </div>
  );
}