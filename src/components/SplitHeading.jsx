export default function SplitHeading({ children }) {
  const words = String(children).trim().split(/\s+/);

  return (
    <h2 data-split>
      {words.map((word, index) => (
        <span className="w" key={`${word}-${index}`}>
          <span style={{ '--i': index }}>{word}</span>
        </span>
      ))}
    </h2>
  );
}
