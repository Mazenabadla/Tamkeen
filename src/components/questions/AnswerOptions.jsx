
import "./AnswerOptions.css";

function AnswerOptions({
  options,
  selectedOptions = [],
  onSelect,
  multiple = false,
  checked = false,
  correctAnswers = []
}) {
  const isSelected = (value) =>
    selectedOptions.includes(value);

  const getClassName = (value) => {
    if (!checked) {
      return isSelected(value) ? "selected" : "";
    }

    if (correctAnswers.includes(value)) {
      return "correct";
    }

    if (isSelected(value)) {
      return "incorrect";
    }

    return "";
  };

  return (
    <div className="answer-options">
      {options.map((option) => {
        const value = option.value;

        return (
          <button
            key={value}
            type="button"
            disabled={checked}
            className={`answer-option ${getClassName(value)}`}
            onClick={() => onSelect(value)}
          >
            <span className="answer-option-indicator">
              {checked && correctAnswers.includes(value)
                ? "✓"
                : isSelected(value)
                  ? "●"
                  : multiple
                    ? "□"
                    : "○"}
            </span>

            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export default AnswerOptions;
