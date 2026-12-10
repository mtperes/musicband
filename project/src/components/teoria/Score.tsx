import { useEffect, useRef } from 'react';
import { Accidental, Annotation, Articulation, BarNote, Barline, Beam, Curve, Dot, Formatter, Modifier, Renderer, Stave, StaveNote, StaveTie, TextNote, Voice, type Note } from 'vexflow';
import type { ClefName } from './Staff';

const INK = '#182628';
const BOTTOM_LINE: Partial<Record<ClefName, number>> = { treble: 30, bass: 18 };
const LETTERS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
const DURATIONS: Record<string, string> = { b: '1/2', w: 'w', h: 'h', q: 'q', '8': '8', '16': '16', '32': '32', '64': '64', '128': '128' };
const BARS: Record<string, number> = { '|': Barline.type.SINGLE, '||': Barline.type.DOUBLE, '|.': Barline.type.END };
const MARKS: Record<string, string> = { '>': 'a>', '-': 'a-', '^': 'a@a', '*': 'a.', v: 'av' };

/**
 * Compact notation, tokens separated by spaces:
 * `q@4` note (duration@staff position, 0 = bottom line), `h.@2` dotted, `qr` rest, `w@1+3` chord, `w@3:#` accidental
 * (`#` `##` `b` `bb` `n`), marks after the duration: `>` accent, `-` tenuto, `^` fermata, `*` staccato, `v` wedge,
 * `[` `]` beam, `~` tie to next note, `(` `)` slur, `|` `||` `|.` barlines, `{texto}` label under previous note,
 * `{^texto}` label above it, `'ou'` text written on the staff (use `_` for spaces).
 */
export function Score({ notation, clef = 'treble', showClef = true, keySig, time, lines = true, width = 520, height, label, className }: {
  notation: string;
  clef?: ClefName;
  showClef?: boolean;
  keySig?: string;
  time?: string;
  lines?: boolean;
  width?: number;
  height?: number;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    host.replaceChildren();
    const renderer = new Renderer(host, Renderer.Backends.SVG);
    const totalHeight = height ?? (lines ? 120 : 96);
    renderer.resize(width, totalHeight);
    const ctx = renderer.getContext();
    ctx.setFillStyle(INK);
    ctx.setStrokeStyle(INK);
    const stave = new Stave(2, lines ? 10 : 0, width - 4, { leftBar: false, rightBar: false, spaceAboveStaffLn: 3 });
    if (!lines) stave.setConfigForLines(Array.from({ length: 5 }, () => ({ visible: false })));
    if (showClef && lines) stave.addClef(clef);
    if (keySig) stave.addKeySignature(keySig);
    if (time) stave.addTimeSignature(time);
    stave.setContext(ctx).draw();

    const tickables: Note[] = [];
    const beams: StaveNote[][] = [];
    const ties: [StaveNote, StaveNote][] = [];
    const slurs: [StaveNote, StaveNote][] = [];
    let beam: StaveNote[] | null = null;
    let tieFrom: StaveNote | null = null;
    let slurFrom: StaveNote | null | 'pending' = null;
    let last: StaveNote | null = null;
    const bottom = BOTTOM_LINE[clef] ?? 30;

    for (const token of notation.trim().split(/\s+/)) {
      if (token === '[') { beam = []; continue; }
      if (token === ']') { if (beam) beams.push(beam); beam = null; continue; }
      if (token === '~') { tieFrom = last; continue; }
      if (token === '(') { slurFrom = 'pending'; continue; }
      if (token === ')') { if (slurFrom && slurFrom !== 'pending' && last) slurs.push([slurFrom, last]); slurFrom = null; continue; }
      if (token in BARS) { tickables.push(new BarNote(BARS[token])); continue; }
      if (token.startsWith("'")) {
        tickables.push(new TextNote({ text: token.slice(1, -1).replaceAll('_', ' '), duration: 'q', font: { family: 'Rubik', size: 13, style: 'italic' } }).setJustification(TextNote.Justification.CENTER).setLine(6));
        continue;
      }
      if (token.startsWith('{')) {
        const above = token[1] === '^';
        last?.addModifier(
          new Annotation(token.slice(above ? 2 : 1, -1).replaceAll('_', ' '))
            .setFont('Rubik', 12, 'normal')
            .setVerticalJustification(above ? Annotation.VerticalJustify.TOP : Annotation.VerticalJustify.BOTTOM),
          0,
        );
        continue;
      }
      const match = /^(b|w|h|q|8|16|32|64|128)(\.{0,3})(r?)([>\-^*v]?)(?:@(-?\d+(?:\+-?\d+)*))?(?::(##|#|bb|b|n))?$/.exec(token);
      if (!match) continue;
      const [, base, dot, rest, mark, at, accidental] = match;
      const positions = at === undefined ? [4] : at.split('+').map(Number);
      const keyAt = (position: number) => {
        const index = bottom + position;
        return `${LETTERS[((index % 7) + 7) % 7]}/${Math.floor(index / 7)}`;
      };
      const note = new StaveNote({
        keys: rest ? [base === 'w' ? 'd/5' : 'b/4'] : positions.map(keyAt),
        duration: DURATIONS[base] + (rest ? 'r' : ''),
        clef,
        autoStem: true,
      });
      for (let count = 0; count < dot.length; count += 1) Dot.buildAndAttach([note], { all: true });
      if (mark) note.addModifier(new Articulation(MARKS[mark]).setPosition(Modifier.Position.ABOVE), 0);
      if (accidental) note.addModifier(new Accidental(accidental), 0);
      if (beam && !rest) beam.push(note);
      if (tieFrom) { ties.push([tieFrom, note]); tieFrom = null; }
      if (slurFrom === 'pending') slurFrom = note;
      tickables.push(note);
      last = note;
    }

    const voice = new Voice({ numBeats: 4, beatValue: 4 }).setMode(Voice.Mode.SOFT).addTickables(tickables);
    const beamObjects = beams.filter((group) => group.length > 1).map((group) => new Beam(group));
    new Formatter().joinVoices([voice]).format([voice], stave.getNoteEndX() - stave.getNoteStartX() - 10);
    voice.draw(ctx, stave);
    beamObjects.forEach((item) => item.setContext(ctx).draw());
    ties.forEach(([firstNote, lastNote]) => new StaveTie({ firstNote, lastNote, firstIndexes: [0], lastIndexes: [0] }).setContext(ctx).draw());
    slurs.forEach(([from, to]) => new Curve(from, to, { position: Curve.Position.NEAR_TOP, positionEnd: Curve.Position.NEAR_TOP, invert: true, cps: [{ x: 0, y: 14 }, { x: 0, y: 14 }] }).setContext(ctx).draw());
  }, [notation, clef, showClef, keySig, time, lines, width, height]);
  return <div ref={ref} className={className ?? 'teoria-staff'} role="img" aria-label={label} style={{ maxWidth: width }} />;
}

/** Empty measures separated by barlines; `end` sets the final barline. */
export function EmptyMeasures({ measures, end = 'single', keySig, time, width = 300, label }: { measures: number; end?: 'single' | 'double' | 'end'; keySig?: string; time?: string; width?: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    host.replaceChildren();
    const renderer = new Renderer(host, Renderer.Backends.SVG);
    renderer.resize(width, 100);
    const ctx = renderer.getContext();
    ctx.setFillStyle(INK);
    ctx.setStrokeStyle(INK);
    const first = new Stave(2, 0, 0, { leftBar: false, rightBar: false }).addClef('treble');
    if (keySig) first.addKeySignature(keySig);
    if (time) first.addTimeSignature(time);
    const clefWidth = first.getNoteStartX() - 2;
    const size = (width - 6 - clefWidth) / measures;
    for (let index = 0; index < measures; index += 1) {
      const stave = new Stave(index === 0 ? 2 : 2 + clefWidth + index * size, 0, index === 0 ? clefWidth + size : size, { leftBar: false });
      if (index === 0) stave.addClef('treble');
      if (index === 0 && keySig) stave.addKeySignature(keySig);
      if (index === 0 && time) stave.addTimeSignature(time);
      if (index === measures - 1) stave.setEndBarType(end === 'double' ? Barline.type.DOUBLE : end === 'end' ? Barline.type.END : Barline.type.SINGLE);
      stave.setContext(ctx).draw();
    }
  }, [measures, end, keySig, time, width]);
  return <div ref={ref} className="teoria-staff" role="img" aria-label={label} style={{ maxWidth: width }} />;
}

/** A single figure (note or rest) without staff lines, for tables and inline use. */
export function Figure({ notation, label, width = 44 }: { notation: string; label: string; width?: number }) {
  return <Score notation={notation} lines={false} showClef={false} width={width} height={86} label={label} className="teoria-figure-glyph" />;
}
