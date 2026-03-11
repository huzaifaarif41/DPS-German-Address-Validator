export function FieldLabel({ htmlFor, children }) {
  return <label className="field-label" htmlFor={htmlFor}>{children}</label>;
}