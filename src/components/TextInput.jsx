import { FieldLabel } from './FieldLabel';

export function TextInput({ id, label, value, onChange, placeholder, hasError }) {
  return (
    <div className="field-group">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <input
        id={id}
        type="text"
        className={`input ${hasError ? 'has-error' : ''}`}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  );
}