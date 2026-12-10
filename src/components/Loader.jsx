/**
 * Kitu Jaba loading screen.
 *
 * Deliberately minimal: the wordmark is the only image, a thin lime rule is
 * the only movement. It is shown over the app while the first homepage frame
 * loads, then fades away. Readiness and the hard fallback live in `App.jsx`.
 */
export default function Loader({ leaving = false }) {
  return (
    <div
      className={`loader${leaving ? ' loader--leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Kitu Jaba"
      data-testid="loader"
    >
      <div className="loader__inner">
        <p className="loader__wordmark">KITUJABA</p>
        <span className="loader__rule" aria-hidden="true" />
        <span className="visually-hidden">Loading</span>
      </div>
    </div>
  );
}
