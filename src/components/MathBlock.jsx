import React from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';

const MathBlock = ({ label, latex }) => {
  const html = katex.renderToString(latex, {
    displayMode: true,
    throwOnError: false,
  });

  return (
    <div className="my-4 rounded-xl border border-blue-200 bg-blue-50/50 px-5 py-4 overflow-x-auto">
      {label && (
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-blue-800">
          {label}
        </p>
      )}
      <div
        className="text-gray-900"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
};

export default MathBlock;