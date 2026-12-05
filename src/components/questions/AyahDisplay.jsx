
import "./AyahDisplay.css";

function AyahDisplay({
  text,
  surah,
  ayahNumber,
  label = "الآية",
  highlightedText = "", differenceRange
}) {
  const renderText = () => {
    if (differenceRange) {
      const [start,end]=differenceRange;
      const mark = part => highlightedText && part.includes(highlightedText) ? part.split(highlightedText).map((p,i)=><span key={i}>{i>0&&<mark className="ayah-highlight">{highlightedText}</mark>}{p}</span>) : part;
      return <>{mark(text.slice(0,start))}<mark className="ayah-difference">{text.slice(start,end)}</mark>{mark(text.slice(end))}</>;
    }
    if (!highlightedText || !text.includes(highlightedText)) {
      return text;
    }

    const parts = text.split(highlightedText);

    return parts.map((part, index) => (
      <span key={index}>
        {part}
        {index < parts.length - 1 && (
          <mark className="ayah-highlight">
            {highlightedText}
          </mark>
        )}
      </span>
    ));
  };

  return (
    <article className="ayah-display">
      <div className="ayah-display-header">
        <span>{label}</span>

        {surah && (
          <span>
            سورة {surah}
            {ayahNumber ? ` - آية ${ayahNumber}` : ""}
          </span>
        )}
      </div>

      <div className="ayah-text" dir="rtl">
        {renderText()}
      </div>
    </article>
  );
}

export default AyahDisplay;
