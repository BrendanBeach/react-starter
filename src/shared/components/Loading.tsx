import "./Loading.css";

export function Loading() {
  return (
    <div className="loading-container" role="status" aria-label="Loading">
      <div className="loading-spinner" />
    </div>
  );
}
