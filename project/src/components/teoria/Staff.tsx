import { useEffect, useRef } from 'react';
import { Annotation, Formatter, Renderer, Stave, StaveNote, Voice } from 'vexflow';

export type ClefName = 'treble' | 'bass' | 'alto' | 'tenor' | 'soprano' | 'mezzo-soprano' | 'baritone-f' | 'french';

// Diatonic index (octave * 7 + letter) of the bottom staff line for each clef.
const BOTTOM_LINE: Record<ClefName, number> = {
  treble: 30,
  bass: 18,
  alto: 24,
  tenor: 22,
  soprano: 28,
  'mezzo-soprano': 26,
  'baritone-f': 20,
  french: 32,
};

// Staff position (0 = bottom line) of the line the clef is anchored to.
const ANCHOR_POS: Record<ClefName, number> = {
  treble: 2,
  bass: 6,
  alto: 4,
  tenor: 6,
  soprano: 0,
  'mezzo-soprano': 2,
  'baritone-f': 4,
  french: 0,
};

const LETTERS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
const NAMES = ['Dó', 'Ré', 'Mi', 'Fá', 'Sol', 'Lá', 'Si'];
const INK = '#182628';
const LINE_PX = 10;

function pitchAt(clef: ClefName, position: number) {
  const index = BOTTOM_LINE[clef] + position;
  const letter = ((index % 7) + 7) % 7;
  return { key: `${LETTERS[letter]}/${Math.floor(index / 7)}`, name: NAMES[letter] };
}

type Ctx = ReturnType<Renderer['getContext']>;

function drawClefDots(ctx: Ctx, stave: Stave, clef: ClefName) {
  if (clef === 'treble' || clef === 'bass' || clef === 'baritone-f') return;
  const x = stave.getNoteStartX() - 10;
  const line = (8 - ANCHOR_POS[clef]) / 2;
  for (const offset of [-0.25, 0.25]) {
    ctx.beginPath();
    ctx.arc(x, stave.getYForLine(line + offset), 2, 0, Math.PI * 2, false);
    ctx.fill();
  }
}

function useDrawing(draw: (host: HTMLDivElement) => void, deps: unknown[]) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    host.replaceChildren();
    draw(host);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return ref;
}

export type StaffProps = {
  clef: ClefName;
  /** Staff positions, 0 = bottom line, 1 = first space, -1 = space below. */
  positions: number[];
  /** Index of the first note of each group, used to leave a gap and a trailing "etc". */
  groups?: number[];
  showClef?: boolean;
  names?: boolean;
  etc?: boolean;
  width?: number;
  label: string;
};

export function Staff({ clef, positions, groups, showClef = true, names = false, etc = false, width = 680, label }: StaffProps) {
  const key = `${clef}|${positions.join(',')}|${(groups ?? []).join(',')}|${showClef}|${names}|${etc}|${width}`;
  const ref = useDrawing((host) => {
    const minPos = Math.min(0, ...positions);
    const maxPos = Math.max(8, ...positions);
    const above = Math.ceil((maxPos - 8) / 2) + (names ? 2 : 1);
    const below = Math.ceil(-minPos / 2) + 1;
    const height = (above + 4 + below) * LINE_PX + 4;
    const renderer = new Renderer(host, Renderer.Backends.SVG);
    renderer.resize(width, height);
    const ctx = renderer.getContext();
    ctx.setFillStyle(INK);
    ctx.setStrokeStyle(INK);

    const stave = new Stave(4, 0, width - 8, { spaceAboveStaffLn: above, spaceBelowStaffLn: below, leftBar: false, rightBar: false });
    if (showClef) stave.addClef(clef);
    stave.setContext(ctx).draw();
    if (showClef) drawClefDots(ctx, stave, clef);

    const notes = positions.map((position) => {
      const pitch = pitchAt(clef, position);
      const note = new StaveNote({ keys: [pitch.key], duration: 'w', clef });
      if (names) {
        note.addModifier(
          new Annotation(pitch.name).setFont('Rubik', 12, 'normal').setVerticalJustification(Annotation.VerticalJustify.TOP),
          0,
        );
      }
      return note;
    });
    const voice = new Voice({ numBeats: notes.length, beatValue: 1 }).setMode(Voice.Mode.SOFT).addTickables(notes);
    new Formatter().joinVoices([voice]).format([voice], stave.getNoteEndX() - stave.getNoteStartX() - 24);
    voice.draw(ctx, stave);

    if (etc && groups) {
      ctx.setFont('Rubik', 14, 'italic');
      for (const start of groups.slice(1).concat([positions.length])) {
        const last = notes[start - 1];
        const y = stave.getYForLine((8 - positions[start - 1]) / 2) + 4;
        ctx.fillText('etc', last.getAbsoluteX() + 24, y);
      }
    }
  }, [key]);
  return <div ref={ref} className="teoria-staff" role="img" aria-label={label} style={{ maxWidth: width }} />;
}

export function ClefRow({ clefs, label }: { clefs: ClefName[]; label: string }) {
  const segment = 64;
  const width = clefs.length * segment + 8;
  const ref = useDrawing((host) => {
    const renderer = new Renderer(host, Renderer.Backends.SVG);
    renderer.resize(width, 100);
    const ctx = renderer.getContext();
    ctx.setFillStyle(INK);
    ctx.setStrokeStyle(INK);
    clefs.forEach((clef, index) => {
      const stave = new Stave(4 + index * segment, 10, segment, { spaceAboveStaffLn: 1, spaceBelowStaffLn: 1, leftBar: false, rightBar: false });
      stave.addClef(clef).setContext(ctx).draw();
      drawClefDots(ctx, stave, clef);
    });
  }, [clefs.join(',')]);
  return <div ref={ref} className="teoria-staff" role="img" aria-label={label} style={{ maxWidth: width }} />;
}

export function ClefGlyph({ clef, label }: { clef: ClefName; label: string }) {
  const ref = useDrawing((host) => {
    const renderer = new Renderer(host, Renderer.Backends.SVG);
    renderer.resize(64, 100);
    const ctx = renderer.getContext();
    ctx.setFillStyle(INK);
    ctx.setStrokeStyle(INK);
    const stave = new Stave(0, 10, 60, { spaceAboveStaffLn: 1, spaceBelowStaffLn: 1, leftBar: false, rightBar: false });
    stave.setConfigForLines(Array.from({ length: 5 }, () => ({ visible: false })));
    stave.addClef(clef).setContext(ctx).draw();
    drawClefDots(ctx, stave, clef);
  }, [clef]);
  return <div ref={ref} className="teoria-clef-glyph" role="img" aria-label={label} />;
}

export function PautaFigure() {
  const lines = [1, 2, 3, 4, 5];
  const top = 14;
  const gap = 24;
  return (
    <svg className="teoria-pauta" viewBox="0 0 560 150" role="img" aria-label="Pauta com as cinco linhas e os quatro espaços numerados de baixo para cima">
      <text x="0" y={top + gap * 2 + 5} className="teoria-figure-text">linhas</text>
      <text x="530" y={top + gap * 2 + 5} className="teoria-figure-text" textAnchor="end">espaços</text>
      {lines.map((line) => {
        const y = top + (5 - line) * gap;
        return (
          <g key={line}>
            <line x1="90" x2="430" y1={y} y2={y} stroke={INK} strokeWidth="1.6" />
            <text x="80" y={y + 4} textAnchor="end" className="teoria-figure-text">{line}.ª</text>
          </g>
        );
      })}
      {[1, 2, 3, 4].map((space) => (
        <text key={space} x="440" y={top + (4 - space) * gap + gap / 2 + 4} className="teoria-figure-text">{space}.º</text>
      ))}
    </svg>
  );
}

export function ScaleFigure() {
  const names = ['dó', 'ré', 'mi', 'fá', 'sol', 'lá', 'si'];
  const step = 28;
  const baseY = 232;
  return (
    <svg className="teoria-scale" viewBox="0 0 460 250" role="img" aria-label="Escala de dó: notas em ordem ascendente à esquerda e descendente à direita">
      <text x="230" y={baseY - 7 * step + 4} textAnchor="middle" className="teoria-figure-text">Dó</text>
      {names.map((name, index) => {
        const y = baseY - index * step;
        return (
          <g key={name}>
            <text x={120 + index * 14} y={y} textAnchor="middle" className="teoria-figure-text">{name}</text>
            <text x={340 - index * 14} y={y} textAnchor="middle" className="teoria-figure-text">{name}</text>
          </g>
        );
      })}
      <text transform="translate(128 140) rotate(-63)" textAnchor="middle" className="teoria-figure-text teoria-figure-small">escala ascendente</text>
      <text transform="translate(332 140) rotate(63)" textAnchor="middle" className="teoria-figure-text teoria-figure-small">escala descendente</text>
    </svg>
  );
}
