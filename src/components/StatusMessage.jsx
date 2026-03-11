export function StatusMessage({ loading, error, locality, postalCode }) {
  if (loading) return (
    <div className="status-loading">
      <span className="spinner" /> Looking up…
    </div>
  );
  if (error) return (
    <div className="status-error">
      <span className="status-error-icon">✕</span>
      {error}
    </div>
  );
  if (!error && locality && postalCode) return (
    <div className="status-success">
      ✓ Valid German address
    </div>
  );
  return null;
}