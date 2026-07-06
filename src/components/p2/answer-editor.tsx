"use client";

import { useEditor, EditorContent } from '@tiptap/react';
import { useState, useRef } from 'react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import { TextStyle } from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight';
import CharacterCount from '@tiptap/extension-character-count';
import Placeholder from '@tiptap/extension-placeholder';
import { Table, TableRow, TableCell, TableHeader } from '@tiptap/extension-table';
import { Subscript } from '@tiptap/extension-subscript';
import { Superscript } from '@tiptap/extension-superscript';
import FontFamily from '@tiptap/extension-font-family';
import Image from '@tiptap/extension-image';
import { MathNode } from '@/components/editor/extensions/math-node';
import { FormulaPopover } from '@/components/editor/formula-popover';
import { Sigma } from 'lucide-react';

export function AnswerEditor() {
  const [, setTick] = useState(0);
  const [showFormula, setShowFormula] = useState(false);
  const formulaBtnRef = useRef<HTMLButtonElement>(null);
  const editor = useEditor({
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      TextStyle, Color, Highlight,
      CharacterCount,
      Placeholder.configure({ placeholder: '开始输入你的答案...' }),
      Table.configure({ resizable: true }), TableRow, TableCell, TableHeader,
      FontFamily, Image,
      Subscript, Superscript,
      MathNode,
    ],
    editorProps: {
      attributes: { class: 'prose prose-sm max-w-none min-h-[400px] p-6 focus:outline-none text-gray-800' },
    },
    onUpdate: () => setTick(t => t + 1),
  });

  if (!editor) return <div className="max-w-4xl mx-auto mt-8 p-4">Loading editor...</div>;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const wc = (editor as any).storage?.characterCount?.words?.() ?? 0;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cc = (editor as any).storage?.characterCount?.characters?.() ?? 0;

  return (
    <div className="max-w-4xl mx-auto mt-6">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="flex items-center gap-0.5 px-4 py-2 border-b border-gray-100 flex-wrap">
          {/* 标题 */}
          <select onChange={e => { const v = e.target.value; v === 'p' ? editor.chain().focus().setParagraph().run() : editor.chain().focus().toggleHeading({ level: parseInt(v) as 1|2|3 }).run(); }}
            className="text-sm bg-gray-50 border border-gray-200 rounded px-2 py-1 outline-none w-[70px]">
            <option value="p">正文</option><option value="1">标题1</option><option value="2">标题2</option><option value="3">标题3</option>
          </select>
          <span className="w-px h-5 bg-gray-200 mx-1" />
          <TB editor={editor} cmd="toggleBold" label="B" />
          <TB editor={editor} cmd="toggleItalic" label="I" />
          <TB editor={editor} cmd="toggleUnderline" label="U" />
          <TB editor={editor} cmd="toggleStrike" label="S̶" />
          <TB editor={editor} cmd="toggleSuperscript" label="X²" />
          <TB editor={editor} cmd="toggleSubscript" label="X₂" />
          <span className="w-px h-5 bg-gray-200 mx-1" />
          <select onChange={e => { if (e.target.value) editor.chain().focus().setFontFamily(e.target.value).run(); }}
            className="text-sm bg-gray-50 border border-gray-200 rounded px-2 py-1 outline-none w-[90px]">
            <option value="">字体</option><option value="Arial">Arial</option><option value="Times New Roman">Times</option><option value="Georgia">Georgia</option><option value="monospace">等宽</option>
          </select>
          <select onChange={e => { if (e.target.value) editor.chain().focus().setMark('textStyle', { style: `font-size: ${e.target.value}px` }).run(); }}
            className="text-sm bg-gray-50 border border-gray-200 rounded px-2 py-1 outline-none w-[60px]">
            <option value="">字号</option><option value="12">12</option><option value="14">14</option><option value="16">16</option><option value="18">18</option><option value="24">24</option>
          </select>
          <select onChange={e => { if (e.target.value) editor.chain().focus().setMark('textStyle', { style: `line-height: ${e.target.value}` }).run(); }}
            className="text-sm bg-gray-50 border border-gray-200 rounded px-2 py-1 outline-none w-[60px]">
            <option value="">行距</option><option value="1.15">1</option><option value="1.5">1.5</option><option value="2">2</option>
          </select>
          <span className="w-px h-5 bg-gray-200 mx-1" />
          <TB editor={editor} cmd="toggleHighlight" label="🖊" />
          <button onClick={() => { const c = prompt('#3B82F6'); if (c) editor.chain().focus().setColor(c).run(); }}
            className="w-8 h-8 text-sm rounded flex items-center justify-center text-gray-600 hover:bg-gray-100">🎨</button>
          <span className="w-px h-5 bg-gray-200 mx-1" />
          <TB editor={editor} cmd="setTextAlign" label="⟵" active="left" />
          <TB editor={editor} cmd="setTextAlign" label="⟷" active="center" />
          <TB editor={editor} cmd="setTextAlign" label="⟶" active="right" />
          <span className="w-px h-5 bg-gray-200 mx-1" />
          <TB editor={editor} cmd="toggleBulletList" label="•" />
          <TB editor={editor} cmd="toggleOrderedList" label="1." />
          <TB editor={editor} cmd="toggleBlockquote" label="❝" />
          <TB editor={editor} cmd="setHorizontalRule" label="—" />
          <span className="w-px h-5 bg-gray-200 mx-1" />
          <button onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
            className="w-8 h-8 text-sm rounded flex items-center justify-center text-gray-600 hover:bg-gray-100">⊞</button>
          <button onClick={() => { const url = prompt('Image URL:'); if (url) editor.chain().focus().setImage({ src: url }).run(); }}
            className="w-8 h-8 text-sm rounded flex items-center justify-center text-gray-600 hover:bg-gray-100">🖼</button>
          <span className="w-px h-5 bg-gray-200 mx-1" />
          <div className="relative">
            <button
              ref={formulaBtnRef}
              onClick={() => setShowFormula(!showFormula)}
              className={`w-8 h-8 text-sm rounded flex items-center justify-center ${showFormula ? 'bg-blue-100 text-[#1e40af]' : 'text-gray-600 hover:bg-gray-100'}`}
              title="Insert Formula"
            >
              <Sigma className="h-4 w-4" />
            </button>
            {showFormula && (
              <FormulaPopover
                onInsert={(latex) => {
                  editor.chain().focus().insertMathBlock(latex).run();
                  setShowFormula(false);
                }}
                onClose={() => setShowFormula(false)}
              />
            )}
          </div>
          <span className="w-px h-5 bg-gray-200 mx-1" />
          <TB editor={editor} cmd="undo" label="↩" />
          <TB editor={editor} cmd="redo" label="↪" />
        </div>

        <EditorContent editor={editor} />

        <div className="flex items-center justify-between px-4 py-2 border-t border-gray-100 text-xs text-gray-400">
          <span>{wc} 词 | {cc} 字符</span>
        </div>
      </div>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function TB({ editor, cmd, label, active }: { editor: any; cmd: string; label: string; active?: string }) {
  const a = active || cmd.replace('toggle', '').toLowerCase();
  return (
    <button onClick={() => editor.chain().focus()[cmd]().run()}
      className={`w-8 h-8 text-sm rounded flex items-center justify-center ${editor.isActive(a) ? 'bg-gray-200 text-gray-900' : 'text-gray-600 hover:bg-gray-100'}`}>
      {label}
    </button>
  );
}
