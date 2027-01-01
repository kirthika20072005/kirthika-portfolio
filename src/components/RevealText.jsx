/**
 * Splits a string into animated words (or characters inside words) while
 * keeping real spaces so text wraps and reads naturally for assistive tech.
 */
export default function RevealText({
  text,
  mode = 'words',
  delay = 0,
  step,
  className = '',
}) {
  const words = text.split(' ');
  const stepValue = step ?? (mode === 'chars' ? 55 : 70);
  const style = {
    '--rt-delay': `${delay}ms`,
    '--rt-step': `${stepValue}ms`,
  };

  let index = 0;

  return (
    <span className={`reveal-text ${className}`.trim()} style={style}>
      {words.map((word, wordIndex) => {
        const wordKey = `${word}-${wordIndex}`;
        return (
          <span key={wordKey}>
            <span className="rt-word-group">
              {mode === 'chars'
                ? Array.from(word).map((char, charIndex) => {
                    const current = index;
                    index += 1;
                    return (
                      <span
                        key={`${char}-${charIndex}`}
                        className="rt-char"
                        style={{ '--i': current }}
                      >
                        {char}
                      </span>
                    );
                  })
                : (() => {
                    const current = index;
                    index += 1;
                    return (
                      <span className="rt-word" style={{ '--i': current }}>
                        {word}
                      </span>
                    );
                  })()}
            </span>
            {wordIndex < words.length - 1 ? ' ' : null}
          </span>
        );
      })}
    </span>
  );
}
