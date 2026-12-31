/** A rule that turns out to be tiny lettering up close, as on banknotes. */
export function Microprint({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div aria-hidden className={`microprint ${className}`}>
      {`${text} `.repeat(Math.ceil(420 / text.length))}
    </div>
  );
}
