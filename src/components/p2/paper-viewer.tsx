"use client";

import { useState } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import type { Paper, QuestionPart, SourceBlock } from '@/data/papers';
import { DrawAnswerEditor } from './draw-editor';

function SourceBlocks({ blocks }: { blocks: SourceBlock[] }) {
  if (!blocks || blocks.length === 0) {
    return <p className="text-sm text-gray-400 italic">No source material available for this paper.</p>;
  }
  return (
    <div className="text-sm text-gray-700">
      {blocks.map((b, i) => {
        if (b.type === 'heading') return (
          <h3 key={i} className="font-semibold text-gray-800 text-base mt-8 mb-4 first:mt-0 pb-1.5 border-b-2 border-gray-300">
            {b.content}
          </h3>
        );
        if (b.type === 'text') return <p key={i} className="mb-4 leading-relaxed">{b.content}</p>;
        if (b.type === 'table') return (
          <div key={i} className="my-8 pt-2">
            {b.caption && (
              <p className="text-xs text-gray-500 mb-2 font-semibold uppercase tracking-wide">{b.caption}</p>
            )}
            <div className="overflow-x-auto rounded-lg border border-gray-300 shadow-sm">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-gray-100 border-b-2 border-gray-300">
                    {b.headers.map((h, j) => (
                      <th key={j} className="px-4 py-2.5 text-left font-semibold text-gray-700">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((row, r) => (
                    <tr key={r} className={`${r % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'} border-b border-gray-200`}>
                      {row.map((cell, c) => (
                        <td key={c} className="px-4 py-2.5">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
        return null;
      })}
    </div>
  );
}

function AnswerEditor({ part }: { part: QuestionPart }) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      Placeholder.configure({ placeholder: `Type your answer for ${part.label}...` }),
    ],
    editorProps: {
      attributes: { class: 'prose prose-sm max-w-none min-h-[80px] p-3 focus:outline-none text-gray-800 text-sm' },
    },
  });

  if (!editor) return null;

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden group">
      <div className="flex items-center gap-0.5 px-2 py-1 bg-gray-50 border-b border-gray-100">
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        <TB editor={editor as any} cmd="toggleBold" label="B" />
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        <TB editor={editor as any} cmd="toggleItalic" label="I" />
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        <TB editor={editor as any} cmd="toggleUnderline" label="U" />
        <span className="w-px h-4 bg-gray-200 mx-1" />
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        <TB editor={editor as any} cmd="toggleBulletList" label="•" />
        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
        <TB editor={editor as any} cmd="toggleOrderedList" label="1." />
        <span className="flex-1" />
        <span className="text-xs text-gray-400">[{part.marks} marks]</span>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function TB({ editor, cmd, label }: { editor: any; cmd: string; label: string }) {
  const a = cmd.replace('toggle', '').toLowerCase();
  return (
    <button onClick={() => editor.chain().focus()[cmd]().run()}
      className={`w-6 h-6 text-xs rounded flex items-center justify-center ${editor.isActive(a) ? 'bg-gray-200 text-gray-900' : 'text-gray-500 hover:bg-gray-200'}`}>
      {label}
    </button>
  );
}

export function PaperViewer({ paper }: { paper: Paper }) {
  const [activeQ, setActiveQ] = useState('1a');

  return (
    <div className="max-w-5xl mx-auto mt-6 space-y-6">
      {/* Paper header */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-800">
              Cambridge IGCSE Economics
            </h1>
            <p className="text-gray-500 mt-1">
              {paper.code} — Paper 2 Structured Questions — {paper.session}
            </p>
          </div>
          <div className="text-right text-sm text-gray-400">
            <div>Total: 90 marks</div>
            <div>2h 15min</div>
          </div>
        </div>
      </div>

      {/* Source Material */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4 flex items-center gap-2">
          <span className="w-1.5 h-5 bg-blue-500 rounded-full" />
          Source Material
        </h2>
        <SourceBlocks blocks={paper.sourceMaterial} />
      </div>

      {/* Section A — Question 1 */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <span className="w-1.5 h-5 bg-blue-500 rounded-full" />
          Section A — Question 1 (Compulsory)
        </h2>
        <div className="space-y-4">
          {paper.sectionA.parts.map(part => (
            <div key={part.id} id={part.id} className="border-l-2 border-blue-200 pl-4">
              <p className="text-gray-800 font-medium text-sm">
                {part.label}. {part.text} <span className="text-gray-400">[{part.marks}]</span>
              </p>
              <div className="mt-2">
                {part.type === 'draw' ? (
                  <DrawAnswerEditor questionText={part.text} marks={part.marks} />
                ) : (
                  <AnswerEditor part={part} />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section B — Questions 2-5 */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <span className="w-1.5 h-5 bg-green-500 rounded-full" />
          Section B — Choose any three questions
        </h2>
        <div className="space-y-8">
          {paper.sectionB.map(q => (
            <div key={q.id} id={q.id}>
              <h3 className="text-md font-semibold text-gray-800 mb-2">
                Question {q.number}
              </h3>
              {q.stimulus && (
                <div className="bg-gray-50 rounded-lg p-3 mb-3 text-sm text-gray-600 italic border border-gray-100">
                  {q.stimulus}
                </div>
              )}
              <div className="space-y-4">
                {q.parts.map(part => (
                  <div key={part.id} id={part.id} className="border-l-2 border-green-200 pl-4">
                    <p className="text-gray-800 font-medium text-sm">
                      {part.label}. {part.text} <span className="text-gray-400">[{part.marks}]</span>
                    </p>
                    <div className="mt-2">
                      {part.type === 'draw' ? (
                        <DrawAnswerEditor questionText={part.text} marks={part.marks} />
                      ) : (
                        <AnswerEditor part={part} />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
