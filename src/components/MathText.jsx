import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

const renderKatex = (expr, displayMode = false) =>
  katex.renderToString(String(expr || '').trim(), {
    displayMode,
    throwOnError: false,
    strict: false,
  });

const isWordChar = (ch) => Boolean(ch && /[A-Za-z0-9_]/.test(ch));

// Parses inline tokens: `code`, $math$, **bold**, and *italic*
// Linear-time, lookbehind-free, and guarded against CS syntax (a*b + c*d, 2**3 + 4**2, /*comment*/, *.java)
const renderInlineTokens = (str, keyPrefix = 'in') => {
  if (!str) return null;

  const nodes = [];
  const tokenRegex = /(`[^`\n]+`|\$[^$\n]+?\$|\*\*[^*\n]+?\*\*|\*[^*\n]+?\*)/g;

  let lastIndex = 0;
  let match;
  let partIdx = 0;

  while ((match = tokenRegex.exec(str)) !== null) {
    const token = match[0];
    const prevChar = match.index > 0 ? str[match.index - 1] : '';
    const nextChar = str[tokenRegex.lastIndex] || '';

    // Skip accidental spaced dollar text (e.g., "$ 50 and $ 60")
    if (token.startsWith('$')) {
      const expr = token.slice(1, -1);
      if (expr.startsWith(' ') || expr.endsWith(' ')) {
        tokenRegex.lastIndex = match.index + 1;
        continue;
      }
    }

    // Guard **bold** against Python exponentiation (e.g., 2**3 + 4**2)
    if (token.startsWith('**')) {
      const inner = token.slice(2, -2);
      if (
        isWordChar(prevChar) ||
        isWordChar(nextChar) ||
        inner.startsWith(' ') ||
        inner.endsWith(' ')
      ) {
        tokenRegex.lastIndex = match.index + 2;
        continue;
      }
    }

    // Guard *italic* against multiplication (a*b + c*d), pointers (*p, *q), comments (/*...*/), and globs (*.java)
    if (token.startsWith('*') && !token.startsWith('**')) {
      const inner = token.slice(1, -1);
      const validBefore = !prevChar || /[\s([\u2014-]/.test(prevChar);
      const validAfter = !nextChar || /[\s.,;:!?)\]]/.test(nextChar);
      if (
        !validBefore ||
        !validAfter ||
        inner.startsWith(' ') ||
        inner.endsWith(' ') ||
        inner.startsWith('.')
      ) {
        tokenRegex.lastIndex = match.index + 1;
        continue;
      }
    }

    if (match.index > lastIndex) {
      nodes.push(
        <React.Fragment key={`${keyPrefix}-t-${partIdx++}`}>
          {str.slice(lastIndex, match.index)}
        </React.Fragment>
      );
    }

    if (token.startsWith('`')) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${partIdx++}`}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[0.88em] font-semibold text-slate-900 break-words [overflow-wrap:anywhere]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('$')) {
      const expr = token.slice(1, -1);
      nodes.push(
        <span
          key={`${keyPrefix}-m-${partIdx++}`}
          className="mx-0.5"
          dangerouslySetInnerHTML={{ __html: renderKatex(expr, false) }}
        />
      );
    } else if (token.startsWith('**')) {
      const inner = token.slice(2, -2);
      nodes.push(
        <strong key={`${keyPrefix}-b-${partIdx++}`} className="font-bold">
          {renderInlineTokens(inner, `${keyPrefix}-b${partIdx}`)}
        </strong>
      );
    } else if (token.startsWith('*')) {
      const inner = token.slice(1, -1);
      nodes.push(
        <em key={`${keyPrefix}-i-${partIdx++}`} className="italic">
          {renderInlineTokens(inner, `${keyPrefix}-i${partIdx}`)}
        </em>
      );
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < str.length) {
    nodes.push(
      <React.Fragment key={`${keyPrefix}-e-${partIdx++}`}>
        {str.slice(lastIndex)}
      </React.Fragment>
    );
  }

  return nodes;
};

const MathText = ({ text, className = '' }) => {
  if (text === null || text === undefined) return null;
  const raw = String(text);

  // Split block-level fenced code (```...```) and display math ($$...$$) first
  const blockRegex = /(```[a-zA-Z0-9_-]*\r?\n?[\s\S]*?```|\$\$[\s\S]+?\$\$)/g;
  const segments = raw.split(blockRegex);

  return (
    <span className={`whitespace-pre-line break-words [overflow-wrap:anywhere] ${className}`}>
      {segments.map((seg, idx) => {
        if (!seg) return null;

        // Fenced code block (block-level <code> remains valid inside <p> tags)
        const fenceMatch = seg.match(/^```[a-zA-Z0-9_-]*\r?\n?([\s\S]*?)```$/);
        if (fenceMatch) {
          const codeBody = fenceMatch[1].replace(/\r?\n$/, '');
          return (
            <code
              key={`blk-${idx}`}
              className="block w-full max-w-full my-2 p-3 rounded-xl bg-slate-950 text-blue-100 font-mono text-xs sm:text-[13px] whitespace-pre overflow-x-auto leading-relaxed"
            >
              {codeBody}
            </code>
          );
        }

        // Display math block ($$...$$)
        if (seg.startsWith('$$') && seg.endsWith('$$')) {
          const expr = seg.slice(2, -2);
          return (
            <span
              key={`blk-${idx}`}
              className="block w-full max-w-full my-2 text-center overflow-x-auto overflow-y-hidden"
              dangerouslySetInnerHTML={{ __html: renderKatex(expr, true) }}
            />
          );
        }

        return (
          <React.Fragment key={`blk-${idx}`}>
            {renderInlineTokens(seg, `s${idx}`)}
          </React.Fragment>
        );
      })}
    </span>
  );
};

export default MathText;