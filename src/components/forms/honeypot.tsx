/** Invisible for people; robots fill it in and are ignored. */
export function Honeypot() {
  return (
    <div className="sr-only" aria-hidden="true">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
