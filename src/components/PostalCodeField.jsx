import { FieldLabel } from './FieldLabel';
import { Dropdown } from './Dropdown';

export function PostalCodeField({ value, onChange, showDropdown, options, onSelect, hasError }) {
  return (
    <div className="field-group">
      <FieldLabel htmlFor="postalCode">Postal Code (PLZ)</FieldLabel>
      <div className="postal-code-wrapper">
        <input
          id="postalCode"
          type="text"
          className={`input input-plz ${hasError ? 'has-error' : ''}`}
          value={value}
          onChange={onChange}
          placeholder="e.g. 10115"
          maxLength={5}
        />
        {showDropdown && <Dropdown items={options} onSelect={onSelect} />}
      </div>
    </div>
  );
}