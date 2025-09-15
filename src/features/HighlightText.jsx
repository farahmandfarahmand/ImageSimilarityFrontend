// HighlightText.jsx
export default function HighlightText({ text, query }) {
  if (!text) return null; // handle null/undefined
  const str = String(text); // make sure it's a string
  if (!query) return <>{str}</>;

  const regex = new RegExp(`(${query})`, "gi");
  const parts = str.split(regex);

  return (
    <>
      {parts.map((part, index) =>
        regex.test(part) ? (
          <span key={index} className="font-bold text-red-500">
            {part}
          </span>
        ) : (
          part
        )
      )}
    </>
  );
}
