"use client";

import { useEffect, useRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import JXG from 'jsxgraph';

type ChartType = 'supply-demand' | 'ppc' | 'price-control';

function detectChartType(text: string): ChartType {
  if (/ppc|production possibility/i.test(text)) return 'ppc';
  if (/maximum price|minimum price|price (ceiling|floor|control)/i.test(text)) return 'price-control';
  return 'supply-demand';
}

// ========== 供需图 ==========
function SupplyDemandChart({ boardRef }: { boardRef: React.RefObject<HTMLDivElement | null> }) {
  useEffect(() => {
    if (!boardRef.current) return;
    const board = JXG.JSXGraph.initBoard(boardRef.current, {
      boundingbox: [-1, 13, 13, -1],
      showCopyright: false, showNavigation: false, axis: false,
    });
    const ax = { ticks: { visible: false }, strokeColor: '#374151', strokeWidth: 1.5 };
    board.create('axis', [[0, 0], [1, 0]], { ...ax, name: 'Q', label: { position: 'rt', offset: [20, -15], fontSize: 13 } });
    board.create('axis', [[0, 0], [0, 1]], { ...ax, name: 'P', label: { position: 'rt', offset: [-20, 20], fontSize: 13 } });

    const baseD = 12, baseS = 0;
    let dInt = baseD, sInt = baseS;

    // S₁, D₁ reference
    board.create('segment', [[0, baseD], [baseD, 0]], { strokeColor: '#93C5FD', strokeWidth: 2, dash: 3 });
    board.create('segment', [[0, baseS], [11, 11 + baseS]], { strokeColor: '#FCA5A5', strokeWidth: 2, dash: 3 });
    board.create('text', [9.5, baseD - 9.5, 'D₁'], { fontSize: 12, color: '#93C5FD' });
    board.create('text', [9.5, 9.5 + baseS + 0.5, 'S₁'], { fontSize: 12, color: '#FCA5A5' });
    board.create('point', [6, 6], { size: 3, fillColor: '#9CA3AF', strokeColor: '#6B7280', name: 'E₁', fixed: true });

    // Dynamic elements
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let d2Seg: any, s2Seg: any, d2Label: any, s2Label: any, e2Pt: any;

    const refresh = () => {
      [d2Seg, s2Seg, d2Label, s2Label, e2Pt].forEach(o => { if (o) board.removeObject(o); });
      d2Seg = board.create('segment', [[0, dInt], [dInt, 0]], { strokeColor: '#3B82F6', strokeWidth: 3 });
      s2Seg = board.create('segment', [[0, sInt], [11, 11 + sInt]], { strokeColor: '#EF4444', strokeWidth: 3 });
      d2Label = board.create('text', [3, dInt - 3 - 0.5, 'D₂'], { fontSize: 14, color: '#3B82F6', anchorY: 'bottom' });
      s2Label = board.create('text', [3, 3 + sInt + 0.8, 'S₂'], { fontSize: 14, color: '#EF4444' });
      const q2 = (dInt - sInt) / 2, p2 = (dInt + sInt) / 2;
      const moved = Math.abs(dInt - baseD) > 0.1 || Math.abs(sInt - baseS) > 0.1;
      e2Pt = board.create('point', [q2, p2], {
        size: 5, fillColor: '#F59E0B', strokeColor: '#D97706', name: 'E₂', fixed: true, visible: moved,
      });
      board.update();
    };

    const dH = board.create('point', [3, dInt - 3], { name: '↕', size: 10, fillColor: 'rgba(59,130,246,0.5)', strokeColor: '#2563EB', highlightSize: 20 });
    const sH = board.create('point', [3, 3 + sInt], { name: '↕', size: 10, fillColor: 'rgba(239,68,68,0.5)', strokeColor: '#DC2626', highlightSize: 20 });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (dH as any).on('drag', () => { dInt = (dH as any).Y() + (dH as any).X(); dInt = Math.max(2, Math.min(23, dInt)); refresh(); });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (sH as any).on('drag', () => { sInt = (sH as any).Y() - (sH as any).X(); sInt = Math.max(-6, Math.min(8, sInt)); refresh(); });

    refresh();
    return () => JXG.JSXGraph.freeBoard(board);
  }, []);
  return <div ref={boardRef} className="w-full h-[380px]" />;
}

// ========== PPC 图 ==========
function PPCChart({ boardRef }: { boardRef: React.RefObject<HTMLDivElement | null> }) {
  useEffect(() => {
    if (!boardRef.current) return;
    const board = JXG.JSXGraph.initBoard(boardRef.current, {
      boundingbox: [-1, 11, 11, -1],
      keepAspectRatio: true,
      showCopyright: false, showNavigation: false, axis: false,
    });
    const ax = { ticks: { visible: false }, strokeColor: '#374151', strokeWidth: 1.5 };
    board.create('axis', [[0, 0], [1, 0]], { ...ax, name: 'Consumer', label: { position: 'rt', offset: [20, -15], fontSize: 13 } });
    board.create('axis', [[0, 0], [0, 1]], { ...ax, name: 'Capital', label: { position: 'rt', offset: [-25, 20], fontSize: 13 } });

    const baseR = 7;
    let R = baseR;
    const genPts = () => { const pts: [number, number][] = []; for (let x = 0; x <= R; x += 0.08) pts.push([x, Math.sqrt(Math.max(0, R * R - x * x))]); if (pts[pts.length - 1][0] < R) pts.push([R, 0]); return pts; };

    const r1 = genPts();
    board.create('curve', [r1.map(p => p[0]), r1.map(p => p[1])], { strokeColor: '#E5E7EB', strokeWidth: 2, dash: 2 });

    const r2 = genPts();
    const ppc2 = board.create('curve', [r2.map(p => p[0]), r2.map(p => p[1])], { strokeColor: '#3B82F6', strokeWidth: 3 });

    board.create('glider', [R * 0.4, Math.sqrt(R * R - (R * 0.4) ** 2), ppc2], {
      name: 'A', size: 6, fillColor: '#10B981', strokeColor: '#047857',
    });

    const handle = board.create('point', [R * 0.7, Math.sqrt(R * R - (R * 0.7) ** 2)], {
      name: '↕', size: 10, fillColor: 'rgba(245,158,11,0.5)', strokeColor: '#D97706', highlightSize: 18,
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (handle as any).on('drag', () => {
      R = Math.sqrt((handle as any).X() ** 2 + (handle as any).Y() ** 2);
      R = Math.max(4, Math.min(10, R));
      const pts = genPts();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (ppc2 as any).dataX = pts.map(p => p[0]);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (ppc2 as any).dataY = pts.map(p => p[1]);
      (handle as any).setPosition(JXG.COORDS_BY_USER, [R * 0.7, Math.sqrt(R * R - (R * 0.7) ** 2)]);
      board.update();
    });

    return () => JXG.JSXGraph.freeBoard(board);
  }, []);
  return <div ref={boardRef} className="w-full h-[380px]" />;
}

// ========== 价格管制图 ==========
function PriceControlChart({ boardRef }: { boardRef: React.RefObject<HTMLDivElement | null> }) {
  useEffect(() => {
    if (!boardRef.current) return;
    const board = JXG.JSXGraph.initBoard(boardRef.current, {
      boundingbox: [-1, 13, 13, -1],
      showCopyright: false, showNavigation: false, axis: false,
    });
    const ax = { ticks: { visible: false }, strokeColor: '#374151', strokeWidth: 1.5 };
    board.create('axis', [[0, 0], [1, 0]], { ...ax, name: 'Q', label: { position: 'rt', offset: [20, -15], fontSize: 13 } });
    board.create('axis', [[0, 0], [0, 1]], { ...ax, name: 'P', label: { position: 'rt', offset: [-20, 20], fontSize: 13 } });

    // D: P = 11 - Q, S: P = Q
    board.create('functiongraph', [(q: number) => 11 - q, 1, 10], { strokeColor: '#3B82F6', strokeWidth: 3 });
    board.create('functiongraph', [(q: number) => q, 1, 10], { strokeColor: '#EF4444', strokeWidth: 3 });
    board.create('point', [5.5, 5.5], { size: 5, fillColor: '#9CA3AF', strokeColor: '#6B7280', name: 'E', fixed: true });

    let priceLevel = 7;
    const priceLine = board.create('line', [[0, priceLevel], [11, priceLevel]], {
      strokeColor: '#F59E0B', strokeWidth: 2, dash: 2,
    });
    const priceLabel = board.create('text', [11.5, priceLevel, 'Pmin'], { fontSize: 12, color: '#D97706' });

    // 手柄拖拽价格线
    const handle = board.create('point', [5, priceLevel], {
      name: '↕', size: 10, fillColor: 'rgba(245,158,11,0.5)', strokeColor: '#D97706', highlightSize: 18,
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (handle as any).on('drag', () => {
      priceLevel = Math.max(2, Math.min(10, (handle as any).Y()));
      (priceLine.point1.coords as unknown as JXG.Coords).setCoordinates(JXG.COORDS_BY_USER, [0, priceLevel, 0]);
      (priceLine.point2.coords as unknown as JXG.Coords).setCoordinates(JXG.COORDS_BY_USER, [11, priceLevel, 0]);
      priceLabel.setPosition(JXG.COORDS_BY_USER, [11.5, priceLevel]);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (handle as any).setPosition(JXG.COORDS_BY_USER, [5, priceLevel]);
      board.update();
    });

    board.create('text', [10, 1.3, 'D'], { fontSize: 14, color: '#3B82F6' });
    board.create('text', [10, 10.8, 'S'], { fontSize: 14, color: '#EF4444' });

    return () => JXG.JSXGraph.freeBoard(board);
  }, []);
  return <div ref={boardRef} className="w-full h-[380px]" />;
}

// ========== 主组件 ==========
export function DrawAnswerEditor({ questionText, marks }: { questionText: string; marks: number }) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartType = detectChartType(questionText);

  const editor = useEditor({
    extensions: [StarterKit, Placeholder.configure({ placeholder: 'Explain your diagram here...' })],
    editorProps: { attributes: { class: 'prose prose-sm max-w-none min-h-[60px] p-3 focus:outline-none text-gray-800 text-sm' } },
  });

  if (!editor) return null;

  const ChartComponent = chartType === 'ppc' ? PPCChart : chartType === 'price-control' ? PriceControlChart : SupplyDemandChart;

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-3 py-1.5 bg-orange-50 border-b border-orange-100">
        <span className="text-xs text-orange-600 font-medium">📊 Interact with the diagram below</span>
        <span className="text-xs text-gray-400">[{marks} marks]</span>
      </div>
      <ChartComponent boardRef={chartRef} />
      <div className="px-3 py-1.5 bg-gray-50 border-t border-gray-100 text-xs text-gray-400">
        Use the handles on the chart to show shifts and changes
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
