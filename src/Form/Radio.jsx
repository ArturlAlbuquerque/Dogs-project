const Radio = ({
  pergunta,
  options,
  id,
  onChange,
  value,
  active,
  resposta,
  showResult,
}) => {
  if (!active && !showResult) return null;

  return (
    <fieldset
      style={{
        width: '100%',
        maxWidth: '700px',
        boxSizing: 'border-box',
      }}
    >
      <legend>{pergunta}</legend>

      {options.map((option) => {
        const correta = option === resposta;
        const selecionada = option === value;

        return (
          <label
            key={option}
            style={{
              display: 'block',
              padding: '8px',
              margin: '5px 0',
              backgroundColor: showResult
                ? selecionada
                  ? correta
                    ? '#b6f5c3'
                    : '#ffbaba'
                  : 'none'
                : 'none',
              borderRadius: '4px',
            }}
          >
            <input
              type="radio"
              checked={value === option}
              value={option}
              onChange={onChange}
              id={id}
              disabled={showResult}
            />
            {option}
          </label>
        );
      })}
    </fieldset>
  );
};

export default Radio;
