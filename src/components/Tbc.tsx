/**
 * Renders a value that the business owner has not supplied yet.
 * Never used as a substitute for real data - it is a visible "fill me in" marker
 * so no invented address, phone number or email can slip into the site.
 */
export function Tbc({ label = "To be confirmed" }: { label?: string }) {
  return (
    <span className="tbc" title="This detail has not been supplied yet">
      {label}
    </span>
  );
}

/** Renders `value` if present, otherwise the TBC marker. */
export function MaybeValue({ value }: { value: string | null | undefined }) {
  if (value && value.trim().length > 0) return <>{value}</>;
  return <Tbc />;
}

export default Tbc;
