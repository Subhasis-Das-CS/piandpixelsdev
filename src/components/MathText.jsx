import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

const MathText = ({ text, className = '' }) => {
  if (text === null || text === undefined) return null;
  const str = String(text);

  // Split text on $...$ inline LaTeX delimiters
  const parts = [];
  const regex = /\$([^$\n]+?)\$/g;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(str)) !== null) {
    const expr = match[1];
    // Skip accidental spaced dollar text (not LaTeX)
    if (expr.startsWith(' ') || expr.endsWith(' ')) continue;

    if (match.index > lastIndex) {
      parts.push({ type: 'text', value: str.slice(lastIndex, match.index) });
    }
    parts.push({ type: 'math', value: expr });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < str.length) {
    parts.push({ type: 'text', value: str.slice(lastIndex) });
  }

  if (parts.length === 0) {
    return <span className={`whitespace-pre-line ${className}`}>{str}</span>;
  }

  return (
    <span className={`whitespace-pre-line ${className}`}>
      {parts.map((part, idx) =>
        part.type === 'math' ? (
          <span
            key={idx}
            className="inline-block align-baseline mx-0.5"
            dangerouslySetInnerHTML={{
              __html: katex.renderToString(part.value, {
                displayMode: false,
                throwOnError: false,
              }),
            }}
          />
        ) : (
          <React.Fragment key={idx}>{part.value}</React.Fragment>
        )
      )}
    </span>
  );
};

export default MathText;