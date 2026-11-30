import React, { useState } from 'react';
import { BookOpen, ChevronRight, ArrowLeft, Copy, Check } from 'lucide-react';
import { CLASSES, NOTES } from '../data/notesData';

const StudyMaterials = () => {
  const [activeClass, setActiveClass] = useState('class-10');
  const [openNoteId, setOpenNoteId] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const openNote = NOTES.find((n) => n.id === openNoteId);
  const classNotes = NOTES.filter((n) => n.classId === activeClass);

  const copyCode = (code, idx) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  return (
    <section id="materials" className="scroll-mt-20 py-20 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 flex items-center justify-center">
            <BookOpen className="mr-3 h-8 w-8 text-blue-700" /> Study Materials
          </h2>
          <div className="w-24 h-1 bg-blue-700 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600">
            Class-wise Computer Science notes and code examples by Subhasis Sir.
          </p>
        </div>

        {/* List View */}
        {!openNote && (
          <>
            <div className="flex flex-wrap justify-center gap-3 mb-10">
              {CLASSES.map((cls) => (
                <button
                  key={cls.id}
                  onClick={() => setActiveClass(cls.id)}
                  className={`px-5 py-2.5 rounded-lg font-semibold text-sm border transition-all ${
                    activeClass === cls.id
                      ? 'bg-blue-700 text-white border-blue-700 shadow-md'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:border-blue-400 hover:text-blue-700'
                  }`}
                >
                  {cls.label}
                </button>
              ))}
            </div>

            {classNotes.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {classNotes.map((note) => (
                  <article
                    key={note.id}
                    className="bg-gray-50 rounded-2xl border border-gray-200 p-6 flex flex-col justify-between hover:shadow-lg hover:border-blue-300 transition-all"
                  >
                    <div>
                      <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold mb-3">
                        {note.category}
                      </span>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{note.title}</h3>
                      <p className="text-gray-600 text-sm mb-6">{note.summary}</p>
                    </div>
                    <button
                      onClick={() => setOpenNoteId(note.id)}
                      className="inline-flex items-center font-bold text-blue-700 hover:text-blue-900 text-sm"
                    >
                      Read Notes <ChevronRight className="w-4 h-4 ml-1" />
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <p className="text-center text-gray-500 py-10">
                Notes for this class are coming soon.
              </p>
            )}
          </>
        )}

        {/* Full Note Reader View */}
        {openNote && (
          <article className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
            <div className="bg-blue-900 text-white px-6 py-8 md:px-10">
              <button
                onClick={() => setOpenNoteId(null)}
                className="inline-flex items-center text-blue-200 hover:text-white text-sm font-semibold mb-4"
              >
                <ArrowLeft className="w-4 h-4 mr-1.5" /> Back to Notes
              </button>
              <h3 className="text-2xl md:text-3xl font-extrabold">{openNote.title}</h3>
              <p className="text-blue-100 mt-2">{openNote.summary}</p>
            </div>

            <div className="p-6 md:p-10 space-y-8">
              {openNote.sections.map((sec, idx) => (
                <div key={idx} className="space-y-4">
                  <h4 className="text-xl font-bold text-blue-900 border-b border-gray-200 pb-2">
                    {sec.heading}
                  </h4>

                  {sec.paragraphs?.map((p, i) => (
                    <p key={i} className="text-gray-700 leading-relaxed">{p}</p>
                  ))}

                  {sec.bullets && (
                    <ul className="list-disc pl-6 space-y-2 text-gray-700">
                      {sec.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {sec.table && (
                    <div className="overflow-x-auto rounded-lg border border-gray-200">
                      <table className="min-w-full divide-y divide-gray-200 text-sm">
                        <thead className="bg-blue-50">
                          <tr>
                            {sec.table.headers.map((h, i) => (
                              <th key={i} className="px-4 py-3 text-left font-bold text-blue-900">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-4 py-3 text-gray-700">{cell}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.code && (
                    <div className="rounded-xl overflow-hidden bg-gray-900 text-gray-100">
                      <div className="flex justify-between items-center px-4 py-2 bg-gray-800 text-xs text-gray-300">
                        <span>{sec.codeTitle || 'Code'}</span>
                        <button
                          onClick={() => copyCode(sec.code, idx)}
                          className="inline-flex items-center hover:text-white"
                        >
                          {copiedIndex === idx ? (
                            <><Check className="w-3.5 h-3.5 mr-1 text-green-400" /> Copied</>
                          ) : (
                            <><Copy className="w-3.5 h-3.5 mr-1" /> Copy</>
                          )}
                        </button>
                      </div>
                      <pre className="p-4 overflow-x-auto text-sm font-mono">
                        <code>{sec.code}</code>
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </article>
        )}
      </div>
    </section>
  );
};

export default StudyMaterials;