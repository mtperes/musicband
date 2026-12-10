import { EmptyMeasures, Figure, Score } from './Score';

const VALUES = [
  { name: 'semibreve', code: 'w' },
  { name: 'mínima', code: 'h' },
  { name: 'semínima', code: 'q' },
  { name: 'colcheia', code: '8' },
  { name: 'semicolcheia', code: '16' },
  { name: 'fusa', code: '32' },
  { name: 'semifusa', code: '64' },
] as const;

const valueName = (code: string) => VALUES.find((value) => value.code === code)?.name ?? 'quartifusa';

function AncientFigure({ kind, noteOnly = false }: { kind: 'máxima' | 'longa' | 'breve'; noteOnly?: boolean }) {
  const top = 20;
  const gap = 10;
  const lineY = (line: number) => top + (4 - line) * gap;
  const noteWidth = kind === 'máxima' ? 34 : 16;
  return (
    <svg viewBox={noteOnly ? '0 0 70 80' : '0 0 150 80'} className="teoria-ancient" style={noteOnly ? { width: 70 } : undefined} role="img" aria-label={noteOnly ? `Figura de som da ${kind}` : `Figura de som e pausa da ${kind}`}>
      {[0, 1, 2, 3, 4].map((line) => <line key={line} x1="4" x2={noteOnly ? 66 : 146} y1={lineY(line)} y2={lineY(line)} stroke="#182628" strokeWidth="1" />)}
      {kind === 'breve' ? (
        <g fill="none" stroke="#182628" strokeWidth="2">
          <rect x="22" y={lineY(2) - gap / 2} width="16" height={gap} />
          <line x1="18" x2="18" y1={lineY(2) - 8} y2={lineY(2) + 8} />
          <line x1="42" x2="42" y1={lineY(2) - 8} y2={lineY(2) + 8} />
        </g>
      ) : (
        <g fill="#182628">
          <rect x="18" y={lineY(2) - gap / 2} width={noteWidth} height={gap} />
          <rect x={18 + noteWidth - 2} y={lineY(2)} width="2.2" height={gap * 3} />
        </g>
      )}
      <g fill="#182628">
        {!noteOnly && kind === 'máxima' && <><rect x="96" y={lineY(3)} width="6" height={gap * 2} /><rect x="110" y={lineY(3)} width="6" height={gap * 2} /></>}
        {!noteOnly && kind === 'longa' && <rect x="104" y={lineY(3)} width="6" height={gap * 2} />}
        {!noteOnly && kind === 'breve' && <rect x="104" y={lineY(3)} width="6" height={gap} />}
      </g>
    </svg>
  );
}

export function LicaoIII() {
  return (
    <>
      <h3 className="teoria-subtitle">3 — Valores</h3>
      <p>Nem tôdas as notas têm a mesma duração.</p>
      <p>Para representar as várias durações dos sons musicais as notas são escritas sob formas diferentes.</p>
      <p>Essas diversas formas das notas são chamadas <strong>figuras</strong> ou <strong>valores</strong>.</p>
      <p>São essas as figuras mais usadas:</p>
      <figure className="teoria-figure">
        <table className="teoria-values">
          <thead><tr><th scope="col">Figura</th><th scope="col">Som</th><th scope="col">Pausa</th></tr></thead>
          <tbody>
            {VALUES.map((value) => (
              <tr key={value.code}>
                <th scope="row">{value.name}</th>
                <td><Figure notation={`${value.code}@2`} label={`Figura de som: ${value.name}`} /></td>
                <td><Score notation={`${value.code}r`} showClef={false} width={70} height={90} label={`Pausa da ${value.name}`} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
      <p>Essas figuras representam os sons; são chamadas <strong>valores</strong> ou ainda, <strong>figuras de som</strong>.</p>
      <p><strong>Pausas</strong> são figuras que indicam duração de silêncio entre os sons. Alguns tratadistas dão às pausas a denominação de <strong>figuras negativas</strong> ou <strong>valores negativos</strong>. Não concordamos. <strong>As pausas</strong> têm função rítmica e função estética definidas no sentido musical. Logo, não podem ser consideradas como <strong>figuras negativas</strong>, o que vem dar sentido de <strong>ausência de valor</strong>. A figura da <strong>pausa</strong> é, na construção musical, tão importante e significativa quanto a <strong>figura do som</strong>.</p>
      <p>Cada <strong>figura de som</strong> tem sua respctiva <strong>pausa</strong> que lhe corresponde ao tempo de duração.</p>
      <p className="teoria-note">A tabela acima reúne cada figura de som e a sua pausa, apresentadas em separado no livro (“Vejamos: Pausa da …”).</p>
      <p>Há ainda uma fi[…]nos freqüência que as demais; é a <strong>quartifusa</strong> […]bém chamada […]mifusa)<span className="teoria-note-inline"> — trecho apagado no exemplar digitalizado.</span></p>
      <figure className="teoria-figure teoria-pair">
        <Figure notation="128@2" label="Figura de som da quartifusa" width={56} />
        <Score notation="128r" showClef={false} width={70} height={90} label="Pausa da quartifusa" />
        <figcaption>Figura de som e pausa da quartifusa</figcaption>
      </figure>
      <p>Havia antigamente 3 figuras que pouco a pouco, foram deixando de ser usadas, até desaparecerem completamente da grafia musical: a <strong>máxima</strong>, a <strong>longa</strong> e a <strong>breve</strong>.</p>
      <figure className="teoria-figure">
        <figcaption>Figuras de som e pausas da</figcaption>
        <div className="teoria-ancient-row">
          {(['máxima', 'longa', 'breve'] as const).map((kind) => (
            <div key={kind}><span>{kind}</span><AncientFigure kind={kind} /></div>
          ))}
        </div>
      </figure>
      <p>Essas figuras só aparecem em trechos de autores antigos, pois os modernos não as usam mais.</p>

      <aside className="teoria-questions" aria-labelledby="questionario-3">
        <h4 id="questionario-3">Questionário III</h4>
        <ol>
          <li>Tôdas as notas têm a mesma duração?</li>
          <li>Que são <em>figuras</em>?</li>
          <li>Que outro nome têm as <em>figuras</em>?</li>
          <li>Como se chamam as <em>figuras</em> mais usadas?</li>
          <li>Que são <em>figuras de som</em>?</li>
          <li>Que são <em>pausas</em>?</li>
          <li>Em que linhas se escrevem as pausas de semibreves e de mínima?</li>
          <li>Que outro nome tem a quartifusa?</li>
          <li>Quantas e quais são as figuras que não se usam mais?</li>
        </ol>
        <p className="teoria-end">Fim da lição III</p>
      </aside>
    </>
  );
}

const DIVISION = ['w', 'h', 'q', '8', '16', '32'] as const;
const SMALLER = ['h', 'q', '8', '16', '32', '64'] as const;

const EXERCISE_IV: [string, string][][] = [
  [['w', '16'], ['q', '16'], ['h', 'q']],
  [['16', '64'], ['h', '32'], ['q', '8'], ['32', '64']],
  [['w', '8'], ['q', '32'], ['8', '32'], ['w', 'q']],
  [['q@2 q@2', '8'], ['h@2 h@2', 'q'], ['[ 8@2 8@2 ]', '32'], ['[ 16@2 16@2 ]', '64']],
];

const figureNotation = (value: string) => (value.includes('@') ? value : `${value}@2`);

export function LicaoIV() {
  return (
    <>
      <h3 className="teoria-chapter"><span>III</span>Divisão proporcional dos valores</h3>
      <p>A semibreve é a figura de maior duração e tomada como <strong>unidade</strong> na divisão proporcional dos valores; assim sendo, a semibreve é a <strong>única figura</strong> que compreende tôdas as demais.</p>
      <p>Vejamos:</p>
      <figure className="teoria-figure">
        <div className="teoria-scroll">
          <table className="teoria-division">
            <caption className="sr-only">Quantas figuras menores cabem em cada figura</caption>
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">Figura</span></th>
                {SMALLER.map((code) => <th key={code} scope="col">{valueName(code)}</th>)}
              </tr>
            </thead>
            <tbody>
              {DIVISION.map((code, row) => (
                <tr key={code}>
                  <th scope="row"><Figure notation={`${code}@2`} label={valueName(code)} /><span>{valueName(code)} =</span></th>
                  {SMALLER.map((smaller, column) => (
                    <td key={smaller}>{column >= row ? <span className="teoria-count">{2 ** (column - row + 1)}</span> : null}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </figure>
      <p className="teoria-note">No livro, cada figura aparece seguida de uma chave com as figuras menores que contém (por exemplo: semibreve = 2 mínimas, 4 semínimas, 8 colcheias, 16 semicolcheias, 32 fusas, 64 semifusas). A tabela reúne essas chaves.</p>
      <p>Quando se escrevem duas ou mais colcheias, semicolcheias, fusas ou semifusas consecutivas, usa-se também substituir os colchetes por barras horizontais, ficando as notas unidas em grupos.</p>
      <figure className="teoria-figure">
        <div className="teoria-scroll">
          <Score
            lines={false}
            showClef={false}
            width={620}
            height={90}
            notation="[ 8@2 8@2 ] [ 16@2 16@2 ] [ 32@2 32@2 ] [ 64@2 64@2 ] [ 8@2 8@2 8@2 8@2 ] [ 16@2 16@2 16@2 16@2 ] [ 32@2 32@2 32@2 32@2 ] [ 64@2 64@2 64@2 64@2 ]"
            label="Colcheias, semicolcheias, fusas e semifusas unidas por barras, em grupos de duas e de quatro"
          />
        </div>
      </figure>

      <aside className="teoria-questions" aria-labelledby="questionario-4">
        <h4 id="questionario-4">Questionário IV</h4>
        <ol>
          <li>Qual a figura que pode conter na sua divisão tôdas as outras figuras?</li>
          <li>Quantas colcheias vale uma semibreve?</li>
          <li>Quantas colcheias vale uma mínima?</li>
          <li>Quantas fusas vale uma colcheia?</li>
          <li>Quantas fusas vale uma semibreve?</li>
          <li>Quantas semínimas vale uma mínima?</li>
          <li>Quantas semifusas vale uma semicolcheia?</li>
          <li>Quantas fusas vale uma semínima?</li>
          <li>Quantas semicolcheias vale uma mínima?</li>
          <li>Quantas semifusas vale uma fusa?</li>
        </ol>

        <h4>Exercício</h4>
        <p>Substituir o sinal de interrogação pelo número de figuras convenientes.</p>
        <div className="teoria-equivalences">
          <div className="teoria-equivalence teoria-model">
            <Figure notation="h@2" label="mínima" />
            <span>ou</span>
            <Figure notation="[ 8@2 8@2 8@2 8@2 ]" width={110} label="quatro colcheias" />
            <small>modêlo</small>
          </div>
          {EXERCISE_IV.flat().map(([from, to], index) => (
            <div key={index} className="teoria-equivalence">
              <Figure notation={figureNotation(from)} width={from.includes(' ') ? 80 : 44} label={from.split(' ').filter((part) => /\d|[whq]/.test(part)).map((part) => valueName(part.split('@')[0])).join(' e ')} />
              <span>ou</span>
              <strong aria-label="quantas?">?</strong>
              <Figure notation={figureNotation(to)} label={valueName(to)} />
            </div>
          ))}
        </div>
        <p className="teoria-end">Fim da lição IV</p>
      </aside>
    </>
  );
}

const EXERCISE_V = [
  "h.@0 {modêlo} 'ou' h@0 ~ q@0 || q.@1 || 8.@7 || h..@5 || q...@0 |.",
  "q@1 {modêlo} ~ 8@1 'ou' q.@1 || h@2 ~ h@2 || h@0 ~ q@0 ~ 8@0 ~ 16@0 || 8@1 ~ 16@1 || w@0 ~ h@0 ~ q@0 |.",
  "h@0 ~ q@0 ~ 8@0 || q..@2 || q@7 ~ 8@7 ~ 16@7 || w..@1 || 8...@3 || 32@0 ~ 64@0 |.",
];

export function LicaoV() {
  return (
    <>
      <h3 className="teoria-chapter"><span>IV</span>Ligadura — Ponto de aumento</h3>
      <h4 className="teoria-subtitle">1 — Ligadura</h4>
      <p>A <strong>ligadura</strong> é uma linha curva (⁀), que se estiver colocada sôbre ou sob dois ou mais sons da mesma entonação, indica que os <strong>sons ligados não devem ser repetidos</strong>; isto é, sòmente o primeiro som é emitido, os demais serão apenas uma prolongação do primeiro.</p>
      <p>Esta prolongação terá a duração das figuras <strong>ligadas</strong>.</p>
      <figure className="teoria-figure">
        <div className="teoria-scroll">
          <Score width={620} notation="h@1 ~ q@1 || q@1 ~ 8@1 || 8@5 ~ 16@5 ~ 32@5 || q@6 ~ 16@6 ~ 32@6 || h@0 ~ q@0 ~ 8@0 ||" label="Figuras da mesma altura unidas por ligaduras" />
        </div>
      </figure>
      <p>Quando a <strong>ligadura</strong> vem colocada por cima ou por baixo de sons de entoação diferente, seu efeito é meramente de execução instrumental ou vocal, determinando que entre o primeiro e o último som compreendidos dentro da <strong>ligadura</strong> não deve haver interrupção e sim, que tais sons se executam <strong>ligadamente</strong> (conforme demonstração do professor).</p>
      <figure className="teoria-figure teoria-center">
        <div className="teoria-scroll">
          <Score width={460} notation="( h@-1 q@-2 | h@-1 q@2 | q@-1 q@0 q@1 | h@-2 ) ||" label="Melodia de sons diferentes sob uma única ligadura" />
        </div>
      </figure>

      <h4 className="teoria-subtitle">2 — Ponto de aumento</h4>
      <p>Um ponto colocado à direita de uma figura serve para aumentar a metade do valor de duração dessa figura.</p>
      <p>É por isso chamado <strong>ponto de aumento</strong>.</p>
      <figure className="teoria-figure teoria-center"><Score width={160} notation="h.@5" label="Mínima pontuada" /></figure>
      <p>No exemplo abaixo a <strong>mínima pontuada</strong> está valendo uma <strong>mínima</strong> e mais uma semínima (metade da mínima), uma vez que o <strong>ponto</strong> serve para aumentar a metade do valor da figura. Logo,</p>
      <figure className="teoria-figure teoria-center"><Score width={300} notation="h.@5 'OU' h@5 ~ q@5" label="Mínima pontuada, ou mínima ligada a uma semínima" /></figure>
      <p><strong>As pausas</strong> também podem ser <strong>pontuadas</strong>.</p>
      <figure className="teoria-figure teoria-center"><Score width={300} showClef={false} notation="h.r 'OU' hr qr" label="Pausa de mínima pontuada, ou pausa de mínima seguida de pausa de semínima" /></figure>
      <p><strong>Dois</strong> ou mais pontos podem ser colocados à <strong>direita da nota</strong> ou da <strong>pausa</strong>, tendo neste caso, o primeiro, o valor já conhecido e os seguintes, cada qual a metade do valor do antecedente.</p>
      <figure className="teoria-figure teoria-stack">
        <Score width={320} notation="h..@5 'OU' h@5 ~ q@5 ~ 8@5" label="Mínima com dois pontos, ou mínima ligada a semínima e colcheia" />
        <Score width={360} notation="q...@5 'OU' q@5 ~ 8@5 ~ 16@5 ~ 32@5" label="Semínima com três pontos, ou semínima ligada a colcheia, semicolcheia e fusa" />
        <Score width={320} showClef={false} notation="h..r 'OU' hr qr 8r" label="Pausa de mínima com dois pontos, ou pausas de mínima, semínima e colcheia" />
      </figure>
      <p>Os valores positivos <strong>pontuados</strong> podem ser substituídos por valores ligados, como vimos nos exemplos precedentes.</p>
      <p className="teoria-note">Parte do texto e dos exemplos da página 18 está apagada no exemplar digitalizado; foi completada pelo texto que transparece no verso e pela regra enunciada.</p>

      <aside className="teoria-questions" aria-labelledby="questionario-5">
        <h4 id="questionario-5">Questionário V</h4>
        <ol>
          <li>Que é ligadura?</li>
          <li>Qual a função da ligadura se vier colocada sôbre sons da mesma entoação?</li>
          <li>Para que serve a ligadura se vier colocada sôbre sons de entoação diferente?</li>
          <li>Para que serve o ponto de aumento?</li>
          <li>Onde se coloca o ponto de aumento?</li>
          <li>As pausas também podem ser pontuadas?</li>
          <li>É possível colocar na mesma nota mais de um ponto de aumento?</li>
          <li>Qual o valor do 2.º ponto?</li>
          <li>Qual o valor do 3.º ponto?</li>
          <li>Há diferença de duração entre a mínima pontuada e a mínima ligada a uma semínima?</li>
        </ol>
        <h4>Exercícios</h4>
        <p>Substituir as figuras pontuadas por figuras ligadas e as figuras ligadas por figuras pontuadas.</p>
        <div className="teoria-scroll">
          {EXERCISE_V.map((notation, index) => (
            <Score key={index} width={640} height={130} notation={notation} label={`Exercício, pauta ${index + 1}`} />
          ))}
        </div>
        <p className="teoria-end">Fim da lição V</p>
      </aside>
    </>
  );
}

export function LicaoVI() {
  return (
    <>
      <h3 className="teoria-chapter"><span>V</span>Compassos</h3>
      <h4 className="teoria-subtitle">Generalidades — Compassos simples</h4>
      <h4 className="teoria-subtitle">1 — Generalidades</h4>
      <p>As figuras que representam o valor das notas têm duração indeterminada, isto é, não têm valor fixo.</p>
      <p>Para que as figuras tenham um valor determinado na duração do som êsse valor é prèviamente convencionado, e é a êsse espaço de duração que se dá o nome de <strong>tempo</strong>.</p>
      <p>Assim, se estabelecermos que a semínima (<span className="teoria-glyph">♩</span>) tem a duração de <strong>1 tempo</strong>, veremos que a mínima (<span className="teoria-glyph">𝅗𝅥</span>) valerá <strong>2 tempos</strong>, visto o seu valor ser o dôbro do da semínima; a semibreve (<span className="teoria-glyph">𝅝</span>) valerá <strong>4 tempos</strong>, uma vez que precisamos de quatro semínimas para formar uma semibreve; a colcheia (<span className="teoria-glyph">♪</span>) valerá apenas <strong>meio tempo</strong>, pois são precisas duas colcheias para a formação de uma semínima; e assim por diante.</p>
      <p>Os <strong>tempos</strong> são agrupados em porções iguais, de <strong>dois em dois</strong>, de <strong>três em três</strong> ou de <strong>quatro em quatro</strong>, constituindo unidades métricas às quais se dá o nome de <strong>compasso</strong>.</p>
      <table className="teoria-plain">
        <tbody>
          <tr><td>Os compassos de 2 tempos são chamados</td><td><strong>binários</strong>.</td></tr>
          <tr><td>Os compassos de 3 tempos são chamados</td><td><strong>ternários</strong>.</td></tr>
          <tr><td>Os compassos de 4 tempos são chamados</td><td><strong>quaternários</strong>.</td></tr>
        </tbody>
      </table>
      <p>Cada grupo de tempos, isto é, cada <strong>compasso</strong>, é separado do seguinte por uma linha vertical <strong>travessão</strong>.</p>
      <figure className="teoria-figure teoria-center"><EmptyMeasures measures={3} width={340} label="Pauta dividida em três compassos por travessões" /></figure>
      <p>Na terminação de um trecho musical usa-se colocar dois travessões denominados: <strong>travessão duplo</strong> (ou <strong>travessão dobrado</strong>) ou <strong>pausa final</strong> (se a terminação fôr absoluta, isto é na finalização do trecho).</p>
      <figure className="teoria-figure teoria-pair">
        <div><EmptyMeasures measures={2} end="double" width={220} label="Travessão duplo" /><span>Travessão duplo</span></div>
        <div><EmptyMeasures measures={2} end="end" width={220} label="Pausa final" /><span>Pausa final</span></div>
      </figure>
      <p>Em qualquer compasso a figura que preenche um tempo chama-se <strong>unidade de tempo</strong>; e a figura que preenche um compasso chama-se <strong>unidade de compasso</strong>.</p>
      <p>Os compassos se dividem em duas categorias: <strong>simples</strong> e <strong>compostos</strong>. São representados por uma fração ordinária colocada no princípio da pauta, depois da clave.</p>

      <aside className="teoria-questions" aria-labelledby="questionario-6">
        <h4 id="questionario-6">Questionário VI</h4>
        <ol>
          <li>Que é <em>tempo</em> de duração de uma nota?</li>
          <li>Se a mínima vale 1 tempo, quanto vale a semínima?</li>
          <li>Se a semínima vale 1 tempo, quanto vale a mínima? E a colcheia? E a semicolcheia?</li>
          <li>Que é compasso?</li>
          <li>Como se chamam os compassos de 2, 3 e 4 tempos?</li>
          <li>Que é travessão?</li>
          <li>Como se chamam os travessões colocados no fim de um trecho?</li>
          <li>Que é unidade de tempo? E unidade de compasso?</li>
          <li>Em quantas categorias se dividem os compassos?</li>
          <li>Como são representados os compassos?</li>
        </ol>
        <p className="teoria-end">Fim da lição VI</p>
      </aside>
    </>
  );
}

const DENOMINATORS = [
  ['1', 'semibreve', '(considerada como unidade)'],
  ['2', 'mínima', '(metade da semibreve)'],
  ['4', 'semínima', '(4.ª parte da semibreve)'],
  ['8', 'colcheia', '(8.ª parte da semibreve)'],
  ['16', 'semicolcheia', '(16.ª parte da semibreve)'],
  ['32', 'fusa', '(32.ª parte da semibreve)'],
  ['64', 'semifusa', '(64.ª parte da semibreve)'],
] as const;

const UNIT: Record<string, string> = { '1': 'w', '2': 'h', '4': 'q', '8': '8', '16': '16', '32': '32', '64': '64' };
const SIMPLE_TABLE = [
  { title: 'Compassos binários', beats: 2, measure: { '1': 'b', '2': 'w', '4': 'h', '8': 'q', '16': '8', '32': '16', '64': '32' } },
  { title: 'Compassos ternários', beats: 3, measure: { '1': 'w.', '2': 'w.', '4': 'h.', '8': 'q.', '16': '8.', '32': '16.', '64': '32.' } },
  { title: 'Compassos quaternários', beats: 4, measure: { '1': 'longa', '2': 'b', '4': 'w', '8': 'h', '16': 'q', '32': '8', '64': '16' } },
] as const;

const MODERN = [['2', '𝅗𝅥', '2/2'], ['2', '♩', '2/4'], ['2', '♪', '2/8'], ['3', '♩', '3/4'], ['3', '♪', '3/8'], ['3', '𝅘𝅥𝅯', '3/16'], ['4', '♩', '4/4'], ['4', '♪', '4/8'], ['4', '𝅘𝅥𝅯', '4/16']] as const;

function beatNotes(beats: number, unit: string) {
  const note = `${unit}@5`;
  const notes = Array.from({ length: beats }, () => note).join(' ');
  return ['8', '16', '32', '64'].includes(unit) ? `[ ${notes} ]` : notes;
}

function ConductingFigure() {
  const arrow = 'url(#teoria-arrow)';
  return (
    <svg viewBox="0 0 600 230" className="teoria-conducting" role="img" aria-label="Movimentos das mãos para marcar os compassos binário, ternário e quaternário">
      <defs>
        <marker id="teoria-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#182628" />
        </marker>
      </defs>
      <g stroke="#182628" strokeWidth="1.6" fill="none">
        <line x1="76" y1="190" x2="76" y2="52" markerStart={arrow} markerEnd={arrow} />
        <line x1="210" y1="52" x2="210" y2="186" markerEnd={arrow} />
        <line x1="212" y1="186" x2="296" y2="122" markerEnd={arrow} />
        <line x1="294" y1="118" x2="214" y2="54" markerEnd={arrow} />
        <line x1="478" y1="30" x2="478" y2="186" markerEnd={arrow} />
        <line x1="476" y1="188" x2="410" y2="104" markerEnd={arrow} />
        <line x1="412" y1="102" x2="560" y2="102" markerEnd={arrow} />
        <line x1="560" y1="100" x2="480" y2="32" markerEnd={arrow} />
      </g>
      <g className="teoria-figure-text teoria-figure-small" textAnchor="middle">
        <text x="76" y="16">Compasso binário</text>
        <text x="250" y="16">Compasso ternário</text>
        <text x="478" y="16" dx="20">Compasso quaternário</text>
        <text x="76" y="44">2.º tempo</text>
        <text x="76" y="210">1.º tempo</text>
        <text x="200" y="44">3.º tempo</text>
        <text x="318" y="122">2.º tempo</text>
        <text x="210" y="206">1.º tempo</text>
        <text x="478" y="22" dy="-2" dx="40">4.º tempo</text>
        <text x="384" y="100">2.º tempo</text>
        <text x="580" y="96">3.º tempo</text>
        <text x="478" y="206">1.º tempo</text>
      </g>
    </svg>
  );
}

export function LicaoVII() {
  return (
    <>
      <h4 className="teoria-subtitle">2 — Compassos simples</h4>
      <p><strong>Compassos simples</strong> são aquêles cuja unidade de tempo é representada por uma figura divisível por 2.</p>
      <p>Tais figuras são chamadas <strong>simples</strong>, isto é, são <strong>figuras não pontuadas</strong>.</p>
      <p>Vejamos por exemplo, um <strong>compasso</strong> qualquer (binário, ternário ou quaternário) no qual a unidade de tempo seja a semínima (<span className="teoria-glyph">♩</span>) ou a colcheia (<span className="teoria-glyph">♪</span>). A semínima (<span className="teoria-glyph">♩</span>) vale 2 colcheias (<span className="teoria-glyph">♪</span>), e a colcheia (<span className="teoria-glyph">♪</span>) vale 2 semicolcheias (<span className="teoria-glyph">𝅘𝅥𝅯</span>), logo, <strong>ambas</strong> são divisíveis por 2; por conseguinte os compassos que tiverem a semínima (<span className="teoria-glyph">♩</span>) ou a colcheia (<span className="teoria-glyph">♪</span>) como <strong>unidade de tempo</strong> serão <strong>compassos simples</strong>.</p>
      <figure className="teoria-figure teoria-pair teoria-center">
        {[['q@5', '[ 8@5 8@5 ]', 'semínima', 'duas colcheias'], ['8@5', '[ 16@5 16@5 ]', 'colcheia', 'duas semicolcheias']].map(([unit, parts, unitName, partsName]) => (
          <div key={unit} className="teoria-tree">
            <span>Unidade de tempo</span>
            <Figure notation={unit} label={unitName} />
            <svg viewBox="0 0 60 18" width="60" height="18" aria-hidden="true"><path d="M30 0 L10 18 M30 0 L50 18" stroke="#182628" strokeWidth="1.4" fill="none" /></svg>
            <Figure notation={parts} width={80} label={partsName} />
          </div>
        ))}
      </figure>
      <p>Analisemos os têrmos das frações que representam os <strong>compassos simples</strong>.</p>
      <p>O <strong>numerador</strong> determina o número de tempos do compasso. Os algarismos que servem para numerador dos <strong>compassos simples</strong> são: 2 (para o binário), 3 (para o ternário) e 4 (para o quaternário).</p>
      <p>O <strong>denominador</strong> indica a figura que representa a unidade de tempo.</p>
      <p>Os números que servem como denominador são os seguintes:</p>
      <table className="teoria-plain">
        <tbody>
          {DENOMINATORS.map(([number, name, note]) => (
            <tr key={number}><td>{number} —</td><td>representando a {name}</td><td>{note}</td></tr>
          ))}
        </tbody>
      </table>
      <p>Vejamos um compasso indicado da seguinte forma: <span className="teoria-fraction"><span>2</span><span>4</span></span>.</p>
      <p>Deduz-se o seguinte: — nesta fração 2/4 o <strong>numerador</strong> (2) indica o número de tempos, logo, trata-se de um compasso de 2 tempos, isto é, binário. O denominador (4) determina para <strong>unidade de tempo</strong> a figura que representa a 4.ª parte da semibreve, ou seja, a semínima (<span className="teoria-glyph">♩</span>).</p>
      <figure className="teoria-figure teoria-center">
        <div className="teoria-scroll">
          <Score time="2/4" width={560} notation="h@5 | q@5 q@5 | [ 8@5 8@5 ] [ 8@5 8@5 ] | [ 16@5 16@5 16@5 16@5 ] [ 16@5 16@5 16@5 16@5 ] | 'etc'" label="Compasso 2/4 preenchido por mínima, semínimas, colcheias e semicolcheias" />
        </div>
      </figure>

      <h4 className="teoria-subtitle teoria-center-text">Quadro de todos os compassos simples com suas unidades de tempo e compasso</h4>
      {SIMPLE_TABLE.map(({ title, beats, measure }) => (
        <figure key={title} className="teoria-figure">
          <figcaption>{title}</figcaption>
          <div className="teoria-scroll">
            <table className="teoria-values teoria-meters">
              <thead><tr><th scope="col">Compasso</th><th scope="col">Unid. de tempo · Unid. de comp.</th></tr></thead>
              <tbody>
                {Object.entries(measure).map(([denominator, unit]) => (
                  <tr key={denominator}>
                    <th scope="row">{beats}/{denominator}</th>
                    <td>
                      <div className="teoria-meter-row">
                        {unit === 'longa' ? (
                          <>
                            <Score time={`${beats}/${denominator}`} width={260} height={100} notation={`${beatNotes(beats, UNIT[denominator])} ||`} label={`Compasso ${beats}/${denominator}: unidade de tempo semibreve`} />
                            <AncientFigure kind="longa" noteOnly />
                          </>
                        ) : (
                          <Score
                            time={`${beats}/${denominator}`}
                            width={340}
                            height={100}
                            notation={`${beatNotes(beats, UNIT[denominator])} | ${unit}@5 ||`}
                            label={`Compasso ${beats}/${denominator}: unidade de tempo e unidade de compasso`}
                          />
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      ))}
      <p className="teoria-note">No compasso 4/1 a unidade de compasso é a longa, figura antiga desenhada à parte.</p>

      <p>Os compassos 4/4, 3/4 e 2/2 também podem ser assim representados:</p>
      <table className="teoria-plain teoria-alt-meters">
        <tbody>
          <tr><td>4/4</td><td><EmptyMeasures measures={1} time="C" width={110} label="Compasso C" /></td><td>ou 4.</td></tr>
          <tr><td>3/4</td><td /><td>ou 3.</td></tr>
          <tr><td>2/2</td><td><EmptyMeasures measures={1} time="C|" width={110} label="Compasso C cortado" /></td><td>ou 2.</td></tr>
        </tbody>
      </table>
      <p>Atualmente se encontra, em trechos de autores modernos, a indicação dos compassos da seguinte forma:</p>
      <ul className="teoria-modern">
        {MODERN.map(([number, glyph, fraction]) => (
          <li key={fraction}>
            <span className="teoria-fraction"><span>{number}</span><span className="teoria-glyph">{glyph}</span></span>
            representando
            <span className="teoria-fraction"><span>{fraction.split('/')[0]}</span><span>{fraction.split('/')[1]}</span></span>
          </li>
        ))}
        <li>e etc..</li>
      </ul>
      <p>Os compassos simples mais usados são aquêles cujas frações têm para denominador os números 4 e 8 (2/4, 3/4, 4/4, 2/8, 3/8 e 4/8).</p>
      <p>Os compassos que têm para denominador os algarismos 1 e 2 (2/1, 3/1, 4/1, 3/2 e 4/2), isto é, aquêles que têm como <strong>unidade de compasso figura de maior duração que a semibreve</strong> (<span className="teoria-glyph">𝅝</span>) deixaram de ser usados na música moderna, com exceção do compasso 2/2 (cuja unidade de compasso é igual a <span className="teoria-glyph">𝅝</span>), que é ainda usado, principalmente em trechos de ritmo característico.</p>
      <p>Também os compassos cujas <strong>unidades de tempo</strong> forem preenchidas por figuras menores que a colcheia (<span className="teoria-glyph">♪</span>) são usados menos freqüentemente. Esses compassos são os que têm para denominador os números 16, 32 e 64.</p>
      <p><strong>Marcar um compasso</strong> é indicar a divisão dos tempos por meio de <strong>movimentos</strong> executados, geralmente, com as mãos.</p>
      <figure className="teoria-figure teoria-center"><ConductingFigure /></figure>

      <aside className="teoria-questions" aria-labelledby="questionario-7">
        <h4 id="questionario-7">Questionário VII</h4>
        <ol>
          <li>Quando é que uma figura é <em>simples</em>?</li>
          <li>Que são compassos simples?</li>
          <li>Nos compassos simples o que determina o numerador da fração?</li>
          <li>Quais os números que servem como numerador das frações dos compassos simples?</li>
          <li>Que determina o denominador?</li>
          <li>Quais os números que servem como denominador das frações que indicam os compassos?</li>
          <li>No compasso 2/4 que indica o numerador? E o denominador?</li>
          <li>Qual a sua unidade de tempo? E a unidade de compasso?</li>
          <li>No compasso 3/2 que indica o numerador? E o denominador?</li>
          <li>Qual a sua unidade de tempo? E a unidade de compasso?</li>
          <li>No compasso 4/8 que indica o numerador? E o denominador?</li>
          <li>Qual a sua unidade de tempo? E a unidade de compasso?</li>
          <li>Quais são os compassos simples que têm para unidade de tempo a semínima?</li>
          <li>Quais são as outras formas de representar o compasso 4/4? E o 3/4? E o 2/2?</li>
          <li>Represente os compassos 2/8, 4/16, 3/4 e 2/2 de acôrdo com a indicação moderna.</li>
          <li>Quais são os compassos simples mais usados?</li>
          <li>Quais são os compassos que deixaram de ser usados?</li>
          <li>O compasso 2/2 também deixou de ser usado?</li>
          <li>Quais são os compassos menos usados?</li>
          <li>Que significa marcar o compasso?</li>
        </ol>

        <h4>Exercícios</h4>
        <ol className="teoria-exercises">
          <li><p>Determinar as unidades de tempo e compasso de todos os compassos simples.</p></li>
          <li>
            <p>Completar os seguintes compassos com figuras de som e pausas:</p>
            <img className="teoria-scan" src="/teoria/licao7-ex2.webp" width={1400} height={236} loading="lazy" alt="Pauta com cinco compassos incompletos: 4/4, 3/8, 2/4, 3/2 e 4/8" />
          </li>
          <li>
            <p>Separar os compassos:</p>
            <img className="teoria-scan" src="/teoria/licao7-ex3.webp" width={1400} height={1038} loading="lazy" alt="Quatro melodias sem travessões, nos compassos 3/4, 2/4, 4/8 e 2/2" />
          </li>
          <li>
            <p>Determinar as seguintes figuras:</p>
            <ol type="a" className="teoria-sublist">
              <li>a unidade de tempo do compasso 3/2;</li>
              <li>o valor de 2 tempos no compasso 4/8;</li>
              <li>o valor de meio tempo no compasso C;</li>
              <li>o valor de 3 tempos no compasso 4/16;</li>
              <li>o valor de 1 tempo e meio no compasso 2/4;</li>
              <li>o valor de 1 tempo e meio no compasso 3/8;</li>
              <li>o valor de 2 tempos no compasso 3/4.</li>
            </ol>
          </li>
          <li>
            <p>Completar os seguintes compassos com figuras de som e pausas:</p>
            <img className="teoria-scan" src="/teoria/licao7-ex5.webp" width={1400} height={248} loading="lazy" alt="Pauta com cinco compassos incompletos: 3/16, C, 3/32, 3/8 e C" />
          </li>
        </ol>
        <p className="teoria-note">As pautas dos exercícios 2, 3 e 5 são reproduzidas do exemplar digitalizado, com o contraste ajustado, porque a impressão está gasta demais para uma transcrição fiel das alturas.</p>
        <p className="teoria-end">Fim da lição VII</p>
      </aside>
    </>
  );
}

const SCALE_NOTES = ['dó', 'ré', 'mi', 'fá', 'sol', 'lá', 'si', 'dó'];
const SCALE_STEPS = ['tom', 'tom', 'semitom', 'tom', 'tom', 'tom', 'semitom'];
const DEGREES = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
const DEGREE_NAMES = ['tônica', 'supertônica', 'mediante', 'subdominante', 'dominante', 'superdominante', 'sensível', 'tônica'];

function IntervalStrip({ labels, steps, label }: { labels: string[]; steps: string[]; label: string }) {
  return (
    <p className="teoria-intervals" aria-label={label}>
      {labels.map((item, index) => (
        <span key={index} className="teoria-interval-item">
          <span className="teoria-interval-note">{item}</span>
          {steps[index] && <span className={`teoria-interval-step${steps[index] === 'semitom' ? ' is-half' : ''}`}>{steps[index]}</span>}
        </span>
      ))}
    </p>
  );
}

const ascending = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index);

export function LicaoVIII() {
  const up = ascending(-2, 5);
  const down = [...up].reverse();
  return (
    <>
      <h3 className="teoria-chapter"><span>VI</span>Tons e semitons naturais</h3>
      <h4 className="teoria-subtitle">(Escala diatônica de Dó — sua formação e seus graus)</h4>
      <p><strong>Semitom</strong> é menor intervalo, entre dois sons, que o ouvido pode perceber e classificar.</p>
      <p><strong>Tom</strong> é o intervalo, entre dois sons, formado por dois semitons.</p>
      <p><strong>Escala diatônica</strong> é a sucessão de 8 sons conjuntos guardando de um para outro intervalo de tom ou de semitom.</p>
      <figure className="teoria-figure">
        <figcaption>Escala ascendente · Escala descendente</figcaption>
        <div className="teoria-scroll">
          <Score width={720} notation={`${up.map((position) => `w@${position}`).join(' ')} | ${down.slice(1).map((position) => `w@${position}`).join(' ')} ||`} label="Escala de dó ascendente e descendente" />
        </div>
        <IntervalStrip labels={SCALE_NOTES} steps={SCALE_STEPS} label="Escala ascendente: tom, tom, semitom, tom, tom, tom, semitom" />
        <IntervalStrip labels={[...SCALE_NOTES].reverse()} steps={[...SCALE_STEPS].reverse()} label="Escala descendente: semitom, tom, tom, tom, semitom, tom, tom" />
      </figure>
      <p>Os tons e semitons contidos na escala diatônica são chamados <strong>naturais</strong>.</p>
      <p>A cada uma das notas da <strong>escala</strong>, de acôrdo com a sua função na própria <strong>escala</strong>, dá-se o nome de <strong>grau</strong>.</p>
      <p><strong>Tem a escala diatônica</strong>, por conseguinte, 8 graus, sendo o VIII grau a repetição do I.</p>
      <p>Os graus da <strong>escala</strong> são assim denominados.</p>
      <table className="teoria-plain teoria-degrees">
        <tbody>
          {DEGREES.map((degree, index) => <tr key={degree}><td>{degree} grau</td><td>— {DEGREE_NAMES[index]}{index === 7 ? '.' : ''}</td></tr>)}
        </tbody>
      </table>
      <p>A <strong>escala diatônica</strong> é formada por 5 tons e 2 semitons.</p>
      <p>Os <strong>semitons</strong> são encontrados:</p>
      <ul className="teoria-plain-list">
        <li>Do III grau para o IV.</li>
        <li>Do VII para o VIII.</li>
      </ul>
      <p>Os <strong>tons</strong> são encontrados:</p>
      <ul className="teoria-plain-list">
        <li>Do I grau para o II.</li>
        <li>Do II grau para o III</li>
        <li>Do IV grau para o V</li>
        <li>Do V grau para o VI</li>
        <li>Do VI grau para o VII.</li>
      </ul>
      <figure className="teoria-figure teoria-center">
        <div className="teoria-scroll">
          <Score width={460} notation={up.map((position, index) => `w@${position} {${DEGREES[index]}}`).join(' ')} label="Escala de dó com os graus I a VIII" />
          <IntervalStrip labels={DEGREES} steps={SCALE_STEPS.map((step) => (step === 'tom' ? 't' : 'st'))} label="Graus da escala: tons (t) e semitons (st)" />
        </div>
      </figure>
      <p>O I grau (<strong>tônica</strong>) é o mais importante da escala.</p>
      <p>Todos os <strong>demais</strong> graus têm com êle afinidade absoluta.</p>
      <p>É o I grau (tônica) que dá seu nome à escala e que a termina de um modo completo, sem nada deixar a desejar.</p>
      <p>Vejamos a seguinte escala:</p>
      <figure className="teoria-figure">
        <figcaption>Escala ascendente · Escala descendente</figcaption>
        <div className="teoria-scroll">
          <Score
            width={820}
            height={140}
            notation={`${up.map((position, index) => `w@${position} {${DEGREES[index]}${index === 0 || index === 7 ? '_tônica' : ''}}`).join(' ')} | ${down.slice(1).map((position, index) => `w@${position} {${DEGREES[6 - index]}${index === 6 ? '_tônica' : ''}}`).join(' ')} ||`}
            label="Escala de dó ascendente e descendente com os graus; a tônica no I e no VIII grau"
          />
        </div>
      </figure>
      <p>Temos aí a nota <strong>Dó</strong> em função de <strong>tônica</strong>. Esta escala é, portanto, chamada <strong>escala de Dó</strong>, ou ainda escala no <strong>tom de Dó</strong>.</p>
      <p>Depois da tônica, as notas de maior importância são a dominante (V grau) e a <strong>subdominante</strong> (IV grau).</p>
      <p>Os graus da escala também se classificam como <strong>conjuntos</strong> ou <strong>disjuntos</strong>.</p>
      <p>São <strong>conjuntos</strong> quando sucessivos, de acôrdo com sua relação de altura.</p>
      <figure className="teoria-figure teoria-center">
        <Score width={460} notation="( w@-2 w@-1 ) | ( w@3 w@4 ) | ( w@4 w@5 ) | ( w@3 w@2 ) ||" label="Graus conjuntos" />
      </figure>
      <p>São <strong>disjuntos</strong> quando entre ambos vem intercalado um ou mais graus.</p>
      <figure className="teoria-figure teoria-center">
        <Score width={460} notation="( w@-2 w@2 ) | ( w@-1 w@4 ) | ( w@7 w@5 ) | ( w@6 w@1 ) ||" label="Graus disjuntos" />
      </figure>

      <aside className="teoria-questions" aria-labelledby="questionario-8">
        <h4 id="questionario-8">Questionário VIII</h4>
        <ol>
          <li>Que é semitom?</li>
          <li>Que é tom?</li>
          <li>Que é escala diatônica?</li>
          <li>Como se chamam os tons e semitons da escala diatônica?</li>
          <li>Que é grau?</li>
          <li>Quantos graus tem uma escala?</li>
          <li>Como se chamam os graus da escala?</li>
          <li>Quantos tons e semitons contém a escala diatônica?</li>
          <li>Quais os graus separados por tons?</li>
          <li>Quais os graus separados por semitom?</li>
          <li>Qual o grau mais importante?</li>
          <li>Porque?</li>
          <li>Depois dêste, quais os graus mais importantes?</li>
          <li>Que são graus conjuntos?</li>
          <li>Que são graus disjuntos?</li>
        </ol>
        <h4>Exercícios</h4>
        <ol className="teoria-exercises">
          <li>
            <p>Dizer como se chamam e qual o número correspondente a êstes graus, na escala de Dó:</p>
            <div className="teoria-scroll"><Score width={560} notation="w@2 || w@4 || w@1 || w@5 || w@6 || w@7 || w@3 ||" label="Exercício 1: sete notas isoladas na clave de sol" /></div>
          </li>
          <li>
            <p>Formar 2 graus conjuntos e 3 graus disjuntos com cada nota:</p>
            <div className="teoria-scroll"><Score width={620} notation="w@5 || w@1 || w@4 || w@7 || w@3 || w@-1 || w@-2 || w@2 ||" label="Exercício 2: oito notas isoladas na clave de sol" /></div>
          </li>
        </ol>
        <p className="teoria-end">Fim da lição VIII</p>
      </aside>
    </>
  );
}

const scan = (name: string, height: number, alt: string, width = 1400) => (
  <img className="teoria-scan" src={`/teoria/${name}.webp`} width={width} height={height} loading="lazy" alt={alt} style={width < 1400 ? { maxWidth: width / 2 } : undefined} />
);

export function RecapitulacaoI() {
  return (
    <aside className="teoria-questions" aria-labelledby="recapitulacao-1">
      <h4 id="recapitulacao-1">Exercícios</h4>
      <ol className="teoria-exercises">
        <li><p>Escrever o nome das notas:</p>{scan('recap1-ex1', 254, 'Notas nas claves de sol, de fá na 4.ª linha, de sol e de dó na 3.ª linha')}</li>
        <li><p>Colocar as claves que dêem às notas os seguintes nomes:</p>{scan('recap1-ex2', 203, 'Pautas sem clave com notas e os nomes fá, ré, sol, fá, dó, sol, ré, si, dó, mi, sol')}</li>
        <li><p>Escrever as pausas de: semibreve, semicolcheia e mínima.</p></li>
        <li><p>Substituir as figuras ligadas por figuras pontuadas e vice-versa.</p>{scan('recap1-ex4', 216, 'Figuras pontuadas e figuras ligadas em compassos separados')}</li>
        <li><p>Determinar os compassos simples que tenham como unidade de tempo as figuras: colcheia, mínima, fusa e semínima.</p></li>
        <li><p>Determinar os compassos simples que tenham como unidade de compasso as figuras, semínima, mínima pontuada, semibreve, colcheia e colcheia pontuada.</p></li>
        <li><p>Dividir os compassos:</p>{scan('recap1-ex7', 216, 'Melodia sem travessões nos compassos C cortado e 3/4')}</li>
        <li><p>Completar os compassos:</p>{scan('recap1-ex8', 229, 'Compassos incompletos 3/8, 2/4 e C')}</li>
      </ol>
      <p className="teoria-note">As pautas são reproduzidas do exemplar digitalizado, com o contraste ajustado.</p>
      <p className="teoria-end">Fim da recapitulação</p>
    </aside>
  );
}

const ACCENT = { F: 'forte', f: 'fraco', mF: 'meio-forte' } as const;

function accentMeasure(pattern: (keyof typeof ACCENT)[]) {
  return pattern.map((mark) => `q${mark === 'f' ? '' : '>'}@5 {^${mark}}`).join(' ');
}

function AccentExample({ time, pattern }: { time: string; pattern: (keyof typeof ACCENT)[] }) {
  const measure = accentMeasure(pattern);
  return (
    <div className="teoria-accent">
      <ol className="teoria-plain-list">
        {pattern.map((mark, index) => <li key={index}>{index + 1}.º tempo — {ACCENT[mark]}</li>)}
      </ol>
      <Score time={time} width={100 + pattern.length * 70} height={120} notation={`${measure} | ${measure} ||`} label={`Compasso ${time}: ${pattern.map((mark) => ACCENT[mark]).join(', ')}`} />
    </div>
  );
}

function partsNotation(beats: number) {
  return Array.from({ length: beats }, (_, index) => `[ 8${index === 0 ? '>' : '-'}@5 {F} 8@5 {f} ]`).join(' ');
}

export function LicaoIX() {
  return (
    <>
      <h3 className="teoria-chapter"><span>VII</span>Acento métrico</h3>
      <p>Os tempos dos compassos obedecem a diversas <strong>acentuações</strong>, isto é, umas <strong>fortes</strong>, outras <strong>fracas</strong>.</p>
      <p>Essas <strong>acentuações</strong> constituem o <strong>acento métrico</strong>.</p>
      <p>É por meio do <strong>acento métrico</strong> que podemos reconhecer pelo ouvido, se o compasso é binário, ternário ou quaternário.</p>
      <p><strong>O acento métrico obedece à seguinte ordem:</strong></p>
      <h4 className="teoria-subtitle">Compasso binário</h4>
      <AccentExample time="2/4" pattern={['F', 'f']} />
      <h4 className="teoria-subtitle">Compasso ternário</h4>
      <AccentExample time="3/4" pattern={['F', 'f', 'f']} />
      <h4 className="teoria-subtitle">Compasso quaternário</h4>
      <AccentExample time="4/4" pattern={['F', 'f', 'f', 'f']} />
      <p>Alguns autores usam para o compasso <strong>quaternário</strong> o seguinte <strong>acento métrico</strong>:</p>
      <AccentExample time="4/4" pattern={['F', 'f', 'mF', 'f']} />
      <p>Dando-se, entretanto, no compasso <strong>quaternário</strong> uma acentuação ao 3.º tempo mais forte que à do 2.º e à do 4.º tempo, têmo-lo subdividido em 2 compassos de 2 tempos cada, isto é, dois compassos binários, desaparecendo assim o compasso quaternário. Consideramos, portanto, defeituosa a acentuação <strong>meio-forte</strong> do 3.º tempo do compasso quaternário, uma vez que tal acentuação desvirtua o caráter do compasso de 4 tempos. Êste, como os demais compassos, tem a sua feição própria, bastando para isto, dar acentuação forte ao 1.º tempo e fraca aos tempos subseqüentes.</p>
      <p>Exemplo:</p>
      <figure className="teoria-figure teoria-center">
        <Score time="4/4" width={400} height={120} notation={`${accentMeasure(['F', 'f', 'f', 'f'])} | ${accentMeasure(['F', 'f', 'f', 'f'])} ||`} label="Compasso quaternário: forte, fraco, fraco, fraco" />
      </figure>
      <p>Os tempos também se dividem em partes <strong>fortes</strong> e <strong>fracas</strong>.</p>
      <p>Como vimos, nos compassos <strong>simples</strong> os tempos se dividem em 2 partes, sendo <strong>forte</strong> a <strong>1.ª</strong> parte e <strong>fraca</strong> a 2.ª parte (em qualquer tempo).</p>
      <figure className="teoria-figure teoria-pair">
        {[2, 3, 4].map((beats) => (
          <Score key={beats} time={`${beats}/4`} width={90 + beats * 62} height={130} notation={`${partsNotation(beats)} ||`} label={`Compasso ${beats}/4: em cada tempo, 1.ª parte forte e 2.ª parte fraca`} />
        ))}
      </figure>

      <aside className="teoria-questions" aria-labelledby="questionario-9">
        <h4 id="questionario-9">Questionário IX</h4>
        <ol>
          <li>Que é <em>acento métrico</em>?</li>
          <li>Para que serve o <em>acento métrico</em>?</li>
          <li>Como se faz o <em>acento métrico</em> no compasso binário?</li>
          <li>E no ternário?</li>
          <li>E no compasso quaternário?</li>
          <li>Porque razão não se deve fazer acentuação <em>meio-forte</em> no 3.º tempo do compasso quaternário?</li>
          <li>Como se faz o <em>acento métrico</em> das partes de tempo dos compassos simples?</li>
        </ol>
        <h4>Exercícios</h4>
        <ol className="teoria-exercises">
          <li><p>Marcar o acento métrico dos tempos e das partes de tempo nas melodias seguintes:</p>{scan('licao9-ex1', 1053, 'Quatro melodias nos compassos 2/4, 3/8, 4/4 e C')}</li>
        </ol>
        <p className="teoria-note">As melodias são reproduzidas do exemplar digitalizado, com o contraste ajustado.</p>
        <p className="teoria-end">Fim da lição IX</p>
      </aside>
    </>
  );
}

function Pair({ title, notation }: { title: string; notation: string }) {
  return (
    <div className="teoria-labeled">
      <span>{title}</span>
      <Score width={220} height={110} notation={notation} label={title} />
    </div>
  );
}

export function LicaoX() {
  return (
    <>
      <h3 className="teoria-chapter"><span>VIII</span>Alterações</h3>
      <p>Dá-se o nome de <strong>alteração</strong> ao sinal que se coloca antes de uma nota e serve para modificar-lhe a entoação.</p>
      <p>A entoação das notas, conforme o sinal de <strong>alteração</strong>, poderá ser elevada ou abaixada <strong>um</strong> ou <strong>dois semitons</strong>.</p>
      <p>São êstes os sinais de alteração:</p>
      <p className="teoria-symbols">
        <span className="teoria-glyph">♯</span> (sustenido), <span className="teoria-glyph">♭</span> (bemol), <span className="teoria-glyph">𝄪</span> (dobrado-sustenido), <span className="teoria-glyph">𝄫</span> (dobrado-bemol) e <span className="teoria-glyph">♮</span> (bequadro).
      </p>
      <p>Nas notas naturais a função das alterações é a seguinte:</p>
      <table className="teoria-plain teoria-symbol-table">
        <tbody>
          <tr><td className="teoria-glyph">♯</td><td>eleva um semitom</td></tr>
          <tr><td className="teoria-glyph">𝄪</td><td>eleva dois semitons</td></tr>
          <tr><td className="teoria-glyph">♭</td><td>abaixa um semitom</td></tr>
          <tr><td className="teoria-glyph">𝄫</td><td>abaixa dois semitons</td></tr>
          <tr><td className="teoria-glyph">♮</td><td>anula o efeito de qualquer um dos sinais precedentes, fazendo a nota voltar à entoação natural. O bequadro pode elevar ou abaixar a entoação das notas.</td></tr>
        </tbody>
      </table>
      <p>Nas notas sustenizadas o dobrado-sustenido eleva um semitom, e nas notas bemolizadas o dobrado-bemol abaixa um semitom.</p>
      <figure className="teoria-figure teoria-pair">
        <Pair title="Elevação de 1 semitom" notation="( w@3:# w@3:## ) ||" />
        <Pair title="Abaixamento de 1 semitom" notation="( w@3:b w@3:bb ) ||" />
      </figure>
      <p>O sustenido (<span className="teoria-glyph">♯</span>) e o dobrado-sustenido (<span className="teoria-glyph">𝄪</span>) são consideradas alterações <strong>ascendentes</strong>.</p>
      <figure className="teoria-figure teoria-pair">
        <Pair title="Elevação de 1 semitom" notation="( w@3 w@3:# ) ||" />
        <Pair title="Elevação de 2 semitons" notation="( w@3 w@3:## ) ||" />
      </figure>
      <p>O bemol (<span className="teoria-glyph">♭</span>) e o dobrado-bemol (<span className="teoria-glyph">𝄫</span>) são considerados alterações <strong>descendentes</strong>.</p>
      <figure className="teoria-figure teoria-pair">
        <Pair title="Abaixamento de 1 semitom" notation="( w@3 w@3:b ) ||" />
        <Pair title="Abaixamento de 2 semitons" notation="( w@3 w@3:bb ) ||" />
      </figure>
      <p>O bequadro (<span className="teoria-glyph">♮</span>) é uma alteração de <strong>duplo efeito</strong>.</p>
      <p>Ora é <strong>ascendente</strong>, quando modifica a entoação de uma nota bemolizada; ora é <strong>descendente</strong>, quando modifica a entoação de uma nota sustenizada.</p>
      <figure className="teoria-figure teoria-pair">
        <Pair title="alt. asc." notation="( w@4:b w@4:n ) ||" />
        <Pair title="alt. desc." notation="( w@3:# w@3:n ) |." />
      </figure>
      <p>Observação: se o <strong>sustenido</strong> (<span className="teoria-glyph">♯</span>) modificar a entoação de uma nota alterada por um dobrado-sustenido (<span className="teoria-glyph">𝄪</span>) terá <strong>efeito descendente</strong>.</p>
      <figure className="teoria-figure teoria-pair teoria-center"><Pair title="alt. desc." notation="( w@3:## w@3:# )" /></figure>
      <p>Se o <strong>bemol</strong> (<span className="teoria-glyph">♭</span>) modificar a entoação de uma nota alterada por um dobrado-bemol (<span className="teoria-glyph">𝄫</span>) terá <strong>efeito ascendente</strong>.</p>
      <figure className="teoria-figure teoria-pair teoria-center"><Pair title="alt. asc." notation="( w@3:bb w@3:b )" /></figure>
      <p>A única alteração cujo efeito é sempre ascendente é o dobrado-sustenido (<span className="teoria-glyph">𝄪</span>). Também a única alteração cujo efeito é sempre descendente é o dobrado-bemol (<span className="teoria-glyph">𝄫</span>).</p>

      <aside className="teoria-questions" aria-labelledby="questionario-10">
        <h4 id="questionario-10">Questionário X</h4>
        <ol>
          <li>Que é <em>alteração</em>?</li>
          <li>Que espécie de modificação sofre a entoação das <em>notas alteradas</em>?</li>
          <li>Como se chamam os sinais de alteração?</li>
          <li>Qual a função das alterações nas notas naturais?</li>
          <li>Como age o dobrado-sustenido numa nota sustenizada?</li>
          <li>Como age o dobrado-bemol numa nota bemolizada?</li>
          <li>Quais as <em>alterações</em> consideradas <em>ascendentes</em>?</li>
          <li>Quais as alterações consideradas <em>descendentes</em>?</li>
          <li>Qual a função do bequadro?</li>
          <li>Quando é que o sustenido tem efeito de alteração descendente?</li>
          <li>Quando é que o bemol tem efeito de alteração ascendente?</li>
          <li>Quais as <em>alterações</em> cujo efeito é sempre ascendente ou descendente?</li>
        </ol>
        <h4>Exercícios</h4>
        <ol className="teoria-exercises">
          <li><p>Colocar as alterações convenientes:</p>{scan('licao10-ex1', 1067, 'Quatro pautas de notas com as indicações elevar ou abaixar 1 ou 2 semitons; o primeiro compasso é o modêlo')}</li>
          <li><p>Determinar a função das alterações:</p>{scan('licao10-ex2', 1015, 'Três pautas com pares de notas alteradas ligadas; o primeiro compasso, modêlo, indica abaixou 1 st.')}</li>
        </ol>
        <p className="teoria-note">As pautas dos exercícios são reproduzidas do exemplar digitalizado, com o contraste ajustado.</p>
        <p className="teoria-end">Fim da lição X</p>
      </aside>
    </>
  );
}

function CommaFigure({ title, chromatic, diatonic }: { title: string; chromatic: string; diatonic: string }) {
  return (
    <figure className="teoria-figure teoria-labeled">
      <span>{title}</span>
      <Score width={260} height={130} notation="w@-2 {st._cr.} w@-2:# {^tom_(9_comas)} {st._diat.} w@-1" label={`${title} tom de 9 comas: semitom cromático com ${chromatic} e diatônico com ${diatonic}`} />
      <figcaption>st. cr.: {chromatic} · st. diat.: {diatonic}</figcaption>
    </figure>
  );
}

export function LicaoXI() {
  return (
    <>
      <h3 className="teoria-chapter"><span>IX</span>Semitom cromático e diatônico</h3>
      <h4 className="teoria-subtitle">(Formação do tom)</h4>
      <p>Há 2 espécies de semitom:</p>
      <table className="teoria-plain teoria-brace">
        <tbody>
          <tr><th rowSpan={2} scope="rowgroup">semitom</th><td><strong>cromático</strong> — quando formado por 2 notas do mesmo nome (entoação diferente)</td></tr>
          <tr><td><strong>diatônico</strong> — quando formado por 2 notas diferentes (sons sucessivos)</td></tr>
        </tbody>
      </table>
      <figure className="teoria-figure">
        <div className="teoria-scroll">
          <Score width={640} notation="( w@3 w@3:# ) | ( w@4 w@4:b ) | ( w@3:# w@3:## ) | ( w@4:b w@4:bb ) | ( w@3:# w@3:n ) ||" label="Semitons cromáticos" />
        </div>
        <figcaption>st. crom.</figcaption>
        <div className="teoria-scroll">
          <Score width={640} notation="( w@3 w@4:b ) | ( w@1:# w@2 ) | ( w@4 w@5 ) | ( w@0 w@1 ) | ( w@2 w@3:b ) ||" label="Semitons diatônicos" />
        </div>
        <figcaption>st. diat.</figcaption>
      </figure>
      <p>Já sabemos que o tom é formado de 2 semitons Observa-se que, na formação do <strong>tom</strong>, um dos semitons é cromático e o outro é <strong>diatônico</strong>.</p>
      <figure className="teoria-figure teoria-center">
        <Score width={460} height={130} notation="w@-2 {st._cr.} w@-2:# {^tom} {st._diat.} w@-1 'ou' w@-2 {st._diat.} w@-1:b {^tom} {st._cr.} w@-1" label="Tom formado por semitom cromático e diatônico, ou por semitom diatônico e cromático" />
      </figure>
      <p>Teòricamente, sabemos que o intervalo de <strong>tom</strong> se divide em 9 pequeníssimas partes chamadas <strong>comas</strong>, sendo que o semitom <strong>diatônico</strong> e o <strong>cromático</strong> diferem entre si por <strong>uma coma</strong>.</p>
      <p>É quase impossível ao nosso ouvido a percepção de <strong>uma coma</strong>; entretanto, baseados em cálculos matemáticos, e por meio de aparelhos de acústica, provam os físicos a diferença de <strong>uma coma</strong> existente entre os dois <strong>semitons</strong> — <strong>diatônico</strong> e <strong>cromático</strong>.</p>
      <p>Durante muito tempo discordaram os físicos e os músicos no número de <strong>comas</strong> de que se compõe o semitom <strong>cromático</strong> e o <strong>diatônico</strong>.</p>
      <div className="teoria-pair">
        <CommaFigure title="Segundo os físicos:" chromatic="4 comas" diatonic="5 comas" />
        <CommaFigure title="Segundo os músicos:" chromatic="5 comas" diatonic="4 comas" />
      </div>
      <p>Para anular esta pequeníssima diferença — <strong>uma coma</strong> — foi estabelecido um sistema que, sem prejuízo algum para a audição, iguala os dois semitons (diatônico e cromático) em partes perfeitamente iguais, isto é, ficando cada um com 4 ½ comas.</p>
      <CommaFigure title="Sistema temperado:" chromatic="4 ½ comas" diatonic="4 ½ comas" />
      <p>Êste sistema é chamado <strong>temperamento</strong> (ou sistema <strong>temperado</strong>) e é por meio dêle que temos em certos instrumentos, o dó <span className="teoria-glyph">♯</span> igual a ré <span className="teoria-glyph">♭</span>, e mi <span className="teoria-glyph">♭</span> igual a ré <span className="teoria-glyph">♯</span>, etc..</p>
      <p>Esses instrumentos são classificados como <strong>instrumentos temperados</strong> ou <strong>de som fixo</strong>, entre os quais se encontram: o piano, o órgão, o harmônio, a harpa, etc.</p>
      <p>Os instrumentos que não têm <strong>som fixo</strong> são classificados como <strong>instrumentos não temperados</strong>, tais como o violino, o violoncelo, e outros.</p>

      <aside className="teoria-questions" aria-labelledby="questionario-11">
        <h4 id="questionario-11">Questionário XI</h4>
        <ol>
          <li>Quantas são as espécies de semitons?</li>
          <li>Qual a diferença entre o <em>semitom cromático</em> e o <em>diatônico</em>?</li>
          <li>De que espécie são os <em>semitons</em> que formam o <em>tom</em>?</li>
          <li>Que são <em>comas</em>?</li>
          <li>Como se prova que o <em>semitom cromático</em> e o <em>diatônico</em> têm a diferença de uma <em>coma</em>?</li>
          <li>De acôrdo com os físicos qual o número de <em>comas</em> dos semitons?</li>
          <li>E de acôrdo com os músicos?</li>
          <li>Como se chama o <em>sistema</em> estabelecido para anular a diferença dos semitons?</li>
          <li>Por meio dêste sistema com quantas <em>comas</em> fica cada um dos semitons?</li>
          <li>Que é <em>instrumento temperado</em>?</li>
          <li>Que outro nome têm êsses instrumentos?</li>
          <li>Dê o nome de um <em>instrumento temperado</em>.</li>
          <li>Que é um <em>instrumento não temperado</em>?</li>
          <li>Dê o nome de um <em>instrumento não temperado</em>.</li>
        </ol>
        <h4>Exercícios</h4>
        <ol className="teoria-exercises">
          <li><p>Classificar os semitons:</p>{scan('licao11-ex1', 1015, 'Quatro pautas com pares de notas ligadas; o primeiro, modêlo, é st. cr. ascend.')}</li>
          <li><p>Formar os <em>semitons diatônicos</em> e <em>cromáticos</em> (ascendentes e descendentes) com as seguintes notas:</p>{scan('licao11-ex2', 1016, 'Três pautas de notas isoladas; o modêlo mostra st. cr. asc., st. cr. desc., st. diat. asc. e st. diat. desc.')}</li>
        </ol>
        <p className="teoria-note">As pautas dos exercícios são reproduzidas do exemplar digitalizado, com o contraste ajustado.</p>
        <p className="teoria-end">Fim da lição XI</p>
      </aside>
    </>
  );
}

const STACCATO_MELODY = [5, 7, 6, 4, 5];
const staccatoNotation = (mark: string) => {
  const [a, b, c, d, e] = STACCATO_MELODY.map((position) => `q${mark}@${position}`);
  return `${a} ${b} | ${c} ${d} | ${e} qr ||`;
};
const staccatoExecution = (note: string, rest: string) => {
  const [a, b, c, d, e] = STACCATO_MELODY.map((position) => `${note}@${position} ${rest}`);
  return `${a} ${b} | ${c} ${d} | ${e} qr ||`;
};

function NotationExecution({ notation, execution, label }: { notation: string; execution: string; label: string }) {
  return (
    <div className="teoria-notation-execution">
      <span>Notação</span>
      <Score time="2/4" width={340} height={110} notation={notation} label={`${label}: notação`} />
      <span>Execução</span>
      <Score time="2/4" width={340} height={110} notation={execution} label={`${label}: execução aproximada`} />
    </div>
  );
}

export function LicaoXII() {
  const legato = 'q@-2 q@-1 q@0 | q@5 q@3 q@4 | h@2 q@1 | h.@-1 ||';
  return (
    <>
      <h3 className="teoria-chapter"><span>X</span>Fermata — Linha de 8.ª — “Legato” e “Staccato”</h3>
      <h4 className="teoria-subtitle">1 — Fermata</h4>
      <p>A <strong>fermata</strong> (<span className="teoria-glyph">𝄐</span>) é um sinal que, colocado acima ou abaixo de uma nota, indica que se deve prolongar a duração do som mais tempo do que o seu valor estabelecido.</p>
      <figure className="teoria-figure teoria-center"><Score time="3/4" width={180} notation="h.^@5 ||" label="Mínima pontuada com fermata" /></figure>
      <p>A <strong>fermata</strong> não tem duração determinada, isto é, varia de acôrdo com a interpretação do executante.</p>
      <p>Pode-se ainda acrescentar sôbre a <strong>fermata</strong> as palavras <strong>longa</strong> ou <strong>curta</strong>, indicando uma sustentação maior ou menor do som.</p>
      <figure className="teoria-figure teoria-pair">
        <div className="teoria-labeled"><span>Curta</span><Score time="3/4" width={180} notation="h.^@5 {^curta} ||" label="Fermata curta" /></div>
        <div className="teoria-labeled"><span>Longa</span><Score time="3/4" width={180} notation="h.^@5 {^longa} ||" label="Fermata longa" /></div>
      </figure>
      <p>Também se pode colocar a <strong>fermata</strong> sôbre uma pausa.</p>
      <p>Neste caso a <strong>fermata</strong> passa a chamar-se <strong>suspensão</strong>.</p>
      <figure className="teoria-figure teoria-pair">
        <Score time="2/4" width={240} notation="q@5 qr^ | q@5 qr^ ||" label="Suspensões em compasso 2/4" />
        <Score time="3/4" width={280} notation="q@5 hr^ {^curta} | q@5 qr^ {^longa} q@5 ||" label="Suspensões curta e longa em compasso 3/4" />
      </figure>

      <h4 className="teoria-subtitle">2 — Linha de 8.ª</h4>
      <p>A <strong>linha de 8.ª</strong> (8.ª - - - - - - -), quando colocada acima ou abaixo de uma nota ou de um grupo de notas, indica que as mesmas devem ser executadas respectivamente uma 8.ª acima ou abaixo.</p>
      <figure className="teoria-figure">
        {scan('licao12-oitava', 1225, 'Notação com linha de 8.ª acima, na clave de sol, e abaixo, na clave de fá, seguida da execução uma oitava acima ou abaixo')}
        <figcaption className="teoria-note">Exemplo reproduzido do exemplar digitalizado.</figcaption>
      </figure>
      <p>A <strong>linha de 8.ª</strong> tem por fim facilitar a leitura das notas escritas em linhas e espaços suplementares, sendo por êsse motivo empregada com freqüência.</p>

      <h4 className="teoria-subtitle">3 — “Legato” e “Staccato”</h4>
      <p>O “legato” e o “staccato” são sinais que determinam a <strong>articulação</strong> dos sons.</p>
      <p><strong>Articulação</strong> é o modo de atacar os sons.</p>
      <p>O “legato”, palavra italiana cuja significação é — <strong>ligado</strong>, determina que se passe de uma nota a outra (tocando ou cantando) sem <strong>interrupção de som</strong>.</p>
      <p>É indicado por dois modos:</p>
      <p>a) pela <strong>ligadura</strong> — linha curva sôbre ou sob as notas que desejamos ligar.</p>
      <figure className="teoria-figure teoria-center"><Score time="3/4" width={420} notation={`( ${legato.replace(' ||', '')} ) ||`} label="Melodia sob uma ligadura" /></figure>
      <p>b) pela palavra “legato” — escrita acima ou abaixo do grupo de notas que desejamos ligar.</p>
      <figure className="teoria-figure teoria-center"><Score time="3/4" width={420} notation={legato.replace('q@-2', 'q@-2 {legato}')} label="Melodia com a palavra legato" /></figure>
      <p>O “staccato” (palavra italiano significando — <strong>destacado</strong>) indica que os sons devem ser articulados de modo <strong>sêco</strong>, <strong>destacado</strong>.</p>
      <p>Há três formas de representar o “staccato”, sendo cada uma execução diferente. Vejamos:</p>
      <p>a) um <strong>ponto</strong> colocado acima das notas. É chamado “staccato” <strong>simples</strong>.</p>
      <NotationExecution label="Staccato simples" notation={staccatoNotation('*')} execution={staccatoExecution('8', '8r')} />
      <p>b) Combinado o <strong>ponto</strong> e a <strong>ligadura</strong>. É chamado “meio-staccato” ou “staccato” <strong>brando</strong>.</p>
      <NotationExecution label="Meio-staccato" notation={`( ${staccatoNotation('*').replace(' qr ||', ' )')} qr ||`} execution={staccatoExecution('8.', '16r')} />
      <p>c) Um <strong>ponto alongado</strong> colocado acima das notas.</p>
      <p>Êste “staccato” é chamado <strong>grande</strong> “staccato” ou “staccato” <strong>sêco</strong> ou <strong>martelado</strong>.</p>
      <NotationExecution label="Grande staccato" notation={staccatoNotation('v')} execution={staccatoExecution('16', '8.r')} />
      <p>O ponto que indica o “staccato” é chamado <strong>ponto de diminuição</strong>, pois na execução faz com que a nota perca parte do seu valor. Convém notar que a parte que o “staccato” tira do <strong>valor</strong> da nota, não é <strong>valor</strong> rigorosamente matemático. Assim sendo, a execução indicada é apenas uma execução aproximada.</p>

      <aside className="teoria-questions" aria-labelledby="questionario-12">
        <h4 id="questionario-12">Questionário XII</h4>
        <ol>
          <li>Que é <em>fermata</em>?</li>
          <li>A fermata tem duração determinada?</li>
          <li>Que significam as palavras <em>longa</em> e <em>curta</em> sôbre a fermata?</li>
          <li>Que é <em>suspensão</em>?</li>
          <li>Onde se coloca a linha de 8.ª?</li>
          <li>Qual é a utilidade da linha de 8.ª?</li>
          <li>Que é <em>articulação dos sons</em>?</li>
          <li>Como se chamam os sinais que determinam a <em>articulação dos sons</em>?</li>
          <li>Que significa a palavra “legato”?</li>
          <li>Como é indicado o “legato”?</li>
          <li>Que significa a palavra “staccato”?</li>
          <li>Como se chamam as formas de representar o “staccato”?</li>
          <li>Como é representado o “staccato” <em>simples</em>?</li>
          <li>E o <em>meio-“staccato”</em>?</li>
          <li>E o <em>grande “staccato”</em>?</li>
          <li>Por que razão dá-se ao <em>ponto</em> que indica o “staccato” o nome de <em>ponto de diminuição</em>?</li>
        </ol>
        <p className="teoria-end">Fim da lição XII</p>
      </aside>
    </>
  );
}

export function LicaoXIII() {
  return (
    <>
      <h3 className="teoria-chapter"><span>XI</span>Síncope — Contratempo</h3>
      <h4 className="teoria-subtitle">1 — Síncope</h4>
      <p>Se uma nota executada em tempo fraco ou parte fraca de tempo fôr prolongada ao tempo forte ou parte forte do tempo seguinte, teremos o que se chama — <strong>síncope</strong>.</p>
      <figure className="teoria-figure">
        <div className="teoria-scroll">
          <Score time="2/4" width={460} height={140} notation="q@5 {^F} q@2 {^f} {síncope} ~ | q@2 {^F} q@6 {^f} {síncope} ~ | q@6 {^F} q@5 {^f} | h@5 ||" label="Notas em tempo fraco prolongadas ao tempo forte seguinte" />
        </div>
        <figcaption>Notas em tempo fraco prolongadas ao tempo forte seguinte.</figcaption>
        <div className="teoria-scroll">
          <Score time="2/4" width={460} height={140} notation="q@5 [ 8@3 8@2 {síncope} ~ ] | [ 8@2 8@7 {síncope} ~ ] [ 8@7 8@5 {síncope} ~ ] | [ 8@5 8@4 ] q@-2 ||" label="Notas em parte fraca de tempo prolongadas à parte forte do tempo seguinte" />
        </div>
        <figcaption>Notas em parte fraca de tempo prolongadas à parte forte do tempo seguinte.</figcaption>
      </figure>
      <p>A <strong>síncope</strong> produz efeito de deslocamento das acentuações naturais.</p>
      <p>A <strong>síncope</strong> pode ser <strong>regular</strong> ou <strong>irregular</strong>.</p>
      <p><strong>É regular</strong> quando as notas que a formam têm a mesma duração.</p>
      <figure className="teoria-figure teoria-center">
        <Score time="3/4" width={420} height={130} notation="q@2 [ 8@3 8@4 {síncope} ~ ] [ 8@4 8@5 ] | [ 8@4 8@3 ] q@4 q@5 | h@5 ||" label="Síncope regular: colcheia ligada a colcheia" />
      </figure>
      <p>São muito freqüentes as síncopes regulares de quarto de tempo.</p>
      <figure className="teoria-figure teoria-center">
        <Score time="2/4" width={300} height={130} notation="[ 16@3 8@4 {sínc.} 16@3 ] [ 16@2 8@3 {sínc.} 16@2 ] | h@-2 ||" label="Síncopes regulares de quarto de tempo" />
      </figure>
      <p><strong>É irregular</strong> quando as notas que a compõem não têm a mesma duração.</p>
      <figure className="teoria-figure teoria-center">
        <Score time="2/4" width={400} height={130} notation="q@5 [ 8@3 8@4 {^sínc.} ~ ] | q@4 [ 16@3 16@2 8@3 ] | [ 8@4 8@3 ] q@2 | h@2 ||" label="Síncope irregular: colcheia ligada a semínima" />
      </figure>
      <p className="teoria-note">Exemplos redesenhados a partir do exemplar digitalizado; as alturas das notas são aproximadas.</p>

      <h4 className="teoria-subtitle">2 — Contratempo</h4>
      <p>Dá-se o nome de <strong>contratempo</strong> às notas executadas em tempo fraco ou parte fraca de tempo, ficando os tempos fortes ou partes fortes dos tempos preenchidos por pausas.</p>
      <figure className="teoria-figure teoria-pair">
        <Score time="2/4" width={280} notation="qr q@5 | qr q@2 | qr q@5 ||" label="Contratempos de tempo inteiro" />
        <Score time="2/4" width={280} notation="8r 8@5 8r 8@3 | 8r 8@5 qr ||" label="Contratempos de parte de tempo" />
      </figure>
      <p>O <strong>contratempo</strong> também provoca <strong>efeito de deslocamento da acentuação natural</strong>, porquanto o tempo sôbre o qual deveria recair a acentuação é preenchido por silêncio — <strong>pausa</strong>.</p>

      <aside className="teoria-questions" aria-labelledby="questionario-13">
        <h4 id="questionario-13">Questionário XIII</h4>
        <ol>
          <li>Que é <em>síncope</em>?</li>
          <li>Qual o efeito da <em>síncope</em>?</li>
          <li>Quando é que a <em>síncope</em> é <em>regular</em>?</li>
          <li>Quando é que a <em>síncope</em> é <em>irregular</em>?</li>
          <li>Que é <em>contratempo</em>?</li>
          <li>Qual o efeito provocado pelo <em>contratempo</em>? Porque?</li>
        </ol>
        <h4>Exercícios</h4>
        <ol className="teoria-exercises">
          <li><p>Assinale as síncopes:</p>{scan('licao13-ex1', 620, 'Duas melodias em compasso 2/4 com notas ligadas')}</li>
          <li><p>Dê exemplo de síncope regular no compasso 3/8.</p></li>
          <li><p>Dê exemplo de síncope irregular no compasso 3/4.</p></li>
          <li><p>Assinale os contratempos:</p>{scan('licao13-ex4', 609, 'Duas melodias em compasso 2/4 com pausas nos tempos e partes fortes')}</li>
        </ol>
        <p className="teoria-note">As pautas dos exercícios são reproduzidas do exemplar digitalizado, com o contraste ajustado.</p>
        <p className="teoria-end">Fim da lição XIII</p>
      </aside>
    </>
  );
}

// Second note of each interval above dó (C4, staff position -2).
const INTERVAL_TABLE: { number: string; rows: [string, string, string][] }[] = [
  { number: '2.ª', rows: [['maior', '1 tom', 'w@-1'], ['menor', '1 semit.', 'w@-1:b'], ['aument.', '1 tom e 1 semit.', 'w@-1:#'], ['dimin.', 'nulo, nos instrumentos temperados', 'w@-1:bb']] },
  { number: '3.ª', rows: [['maior', '2 tons', 'w@0'], ['menor', '1 tom e 1 semit.', 'w@0:b'], ['aument.', '2 tons e 1 semit.', 'w@0:#'], ['dimin.', '1 tom', 'w@0:bb']] },
  { number: '4.ª', rows: [['justa', '2 tons e 1 semit.', 'w@1'], ['aument.', '3 tons', 'w@1:#'], ['dimin.', '2 tons', 'w@1:b']] },
  { number: '5.ª', rows: [['justa', '3 tons e 1 semit.', 'w@2'], ['aument.', '4 tons', 'w@2:#'], ['dimin.', '3 tons', 'w@2:b']] },
  { number: '6.ª', rows: [['maior', '4 tons e 1 semit.', 'w@3'], ['menor', '4 tons', 'w@3:b'], ['aument.', '5 tons', 'w@3:#'], ['dimin.', '3 tons e 1 semit.', 'w@3:bb']] },
  { number: '7.ª', rows: [['maior', '5 tons e 1 semit.', 'w@4'], ['menor', '5 tons', 'w@4:b'], ['aument.', '6 tons', 'w@4:#'], ['dimin.', '4 tons e 1 semit.', 'w@4:bb']] },
  { number: '8.ª', rows: [['justa', '6 tons', 'w@5'], ['aument.', '6 tons e 1 semit.', 'w@5:#'], ['dimin.', '5 tons e 1 semit.', 'w@5:b']] },
];

const intervalNote = (number: string, quality: string) =>
  INTERVAL_TABLE.find((group) => group.number === number)?.rows.find(([name]) => name === quality)?.[2] ?? 'w@-1';

function IntervalRow({ items, label }: { items: [string, string][]; label: string }) {
  const notation = items.map(([number, quality]) => `( w@-2 ${intervalNote(number, quality)} {^${number}_${quality}} )`).join(' | ');
  return <Score width={Math.max(260, items.length * 130)} height={130} notation={`${notation} ||`} label={label} />;
}

const DISSONANT: [string, string][] = [
  ['2.ª', 'maior'], ['2.ª', 'menor'], ['2.ª', 'aument.'], ['3.ª', 'aument.'], ['3.ª', 'dimin.'], ['4.ª', 'aument.'], ['4.ª', 'dimin.'], ['5.ª', 'aument.'], ['5.ª', 'dimin.'],
  ['6.ª', 'aument.'], ['6.ª', 'dimin.'], ['7.ª', 'maior'], ['7.ª', 'menor'], ['7.ª', 'aument.'], ['7.ª', 'dimin.'], ['8.ª', 'aument.'], ['8.ª', 'dimin.'],
];

const INVERSIONS: [string, string, number][] = [['2.ª', '7.ª', -1], ['3.ª', '6.ª', 0], ['4.ª', '5.ª', 1], ['5.ª', '4.ª', 2], ['6.ª', '3.ª', 3], ['7.ª', '2.ª', 4]];

export function LicaoXIV() {
  return (
    <>
      <h3 className="teoria-chapter"><span>XII</span>Intervalos</h3>
      <h4 className="teoria-subtitle">(Simples e composto — Harmônico e melódico — Ascendente e descendente — Consonante e dissonante — Inversão dos intervalos)</h4>
      <p><strong>Intervalo</strong> é a diferença de altura entre dois sons.</p>
      <p>Conforme o número de sons que abrange o <strong>intervalo</strong> pode ser de: 2.ª, 3.ª, 4.ª, 5.ª, etc..</p>
      <figure className="teoria-figure">
        <div className="teoria-scroll">
          <Score width={760} height={130} notation={`${['2.ª', '3.ª', '4.ª', '5.ª', '6.ª', '7.ª', '8.ª', '9.ª'].map((number, index) => `( w@-2 w@${index - 1} {^${number}} )`).join(' | ')} | 'etc' ||`} label="Intervalos de 2.ª a 9.ª a partir de dó" />
        </div>
      </figure>
      <p>O <strong>intervalo</strong> pode ser:</p>
      <table className="teoria-plain teoria-brace">
        <tbody>
          <tr><th rowSpan={2} scope="rowgroup">Intervalo</th><td><strong>simples</strong> — quando se acha contido dentro de uma 8.ª.</td></tr>
          <tr><td><strong>composto</strong> — quando ultrapassa a 8.ª</td></tr>
        </tbody>
      </table>
      <p>Exemplo:</p>
      <figure className="teoria-figure teoria-pair">
        <div className="teoria-labeled"><span>Intervalo simples</span><Score width={320} height={120} notation="( w@-2 w@-1 {^2.ª} ) | ( w@-2 w@2 {^5.ª} ) | ( w@-2 w@3 {^6.ª} ) ||" label="Intervalos simples: 2.ª, 5.ª e 6.ª" /></div>
        <div className="teoria-labeled"><span>Intervalo composto</span><Score width={360} height={130} notation="( w@-2 w@6 {^9.ª_ou_2.ª_composta} ) | ( w@-2 w@8 {^11.ª_ou_4.ª_composta} ) ||" label="Intervalos compostos: 9.ª ou 2.ª composta, 11.ª ou 4.ª composta" /></div>
      </figure>
      <table className="teoria-plain teoria-brace">
        <tbody>
          <tr><th rowSpan={2} scope="rowgroup">Intervalo</th><td><strong>Melódico</strong> — quando as notas são ouvidas sucessivamente</td></tr>
          <tr><td><strong>Harmônico</strong> — quando as notas são ouvidas simultâneamente</td></tr>
        </tbody>
      </table>
      <p>Os intervalos <strong>melódicos</strong> também se classificam como <strong>ascendentes</strong> (quando a primeira nota é mais grave que a segunda) ou <strong>descendentes</strong> (quando a primeira nota é mais aguda que a segunda).</p>
      <figure className="teoria-figure teoria-pair">
        <Score width={280} height={120} notation="( w@1 {^melódico_ascend.} w@3 ) | ( w@5 {^melódico_descend.} w@-1 ) ||" label="Intervalos melódicos ascendente e descendente" />
        <Score width={240} height={120} notation="w@1+3 {^harmônicos} | w@-1+1 | w@-1+6 ||" label="Intervalos harmônicos" />
      </figure>
      <p>De acôrdo com o número de tons e semitons que compõem o intervalo êle pode ser classificado como: <strong>maior</strong>, <strong>menor</strong>, <strong>justo</strong>, <strong>aumentado</strong> e <strong>diminuto</strong>.</p>
      <table className="teoria-plain teoria-brace">
        <tbody>
          <tr><th scope="row">Intervalos de 2.ª, 3.ª, 6.ª e 7.ª</th><td>maior · menor · aumentado · diminuto</td></tr>
          <tr><th scope="row">Intervalos de 4.ª, 5.ª e 8.ª</th><td>justo · aumentado · diminuto</td></tr>
        </tbody>
      </table>

      <h4 className="teoria-subtitle teoria-center-text">Quadro dos intervalos</h4>
      <div className="teoria-scroll">
        <table className="teoria-values teoria-intervals-table">
          <thead><tr><th scope="col">Intervalo</th><th scope="col">Classificação</th><th scope="col">Composição</th><th scope="col">Exemplo</th></tr></thead>
          <tbody>
            {INTERVAL_TABLE.flatMap(({ number, rows }) => rows.map(([quality, size, note], index) => (
              <tr key={`${number}-${quality}`}>
                {index === 0 && <th scope="rowgroup" rowSpan={rows.length}>{number.replace('ª', 'as')}</th>}
                <td>{number} {quality}</td>
                <td>({size})</td>
                <td><Score width={150} height={100} notation={`( w@-2 ${note} )`} label={`${number} ${quality} a partir de dó`} /></td>
              </tr>
            )))}
          </tbody>
        </table>
      </div>
      <p>Os intervalos aumentados acrescidos de 1 semitom são chamados <strong>super-aumentados</strong>; e, se subtrairmos 1 semitom dos intervalos diminutos, <strong>êles tomarão</strong> o nome de <strong>subdiminutos</strong>. Êsses intervalos, porém, na prática não são usados, isto é, são simplesmente teóricos.</p>
      <p>Nos instrumentos temperados o intervalo de 2.ª <strong>diminuta</strong> é <strong>nulo</strong>, ou seja, as duas notas que o formam têm o mesmo som, não havendo, por conseguinte, <strong>intervalo</strong>, isto é, <strong>diferença de altura entre dois sons</strong>.</p>

      <h4 className="teoria-subtitle teoria-center-text">Intervalos formados com as notas naturais</h4>
      <table className="teoria-plain teoria-naturals">
        <tbody>
          <tr><th scope="row">2.as</th><td>— são tôdas <strong>maiores</strong> (dó-ré, ré-mi, etc.), com exceção de mi-fá e si-dó que são <strong>menores</strong>.</td></tr>
          <tr><th scope="row">3.as</th><td>— tôdas as que contiverem intercalado um dos semitons, mi-fá ou si-dó, são <strong>menores</strong> (ré-fá, mi-sol, etc.); aquelas que não contiverem o semitom intercalado são <strong>maiores</strong> (dó-mi, etc.).</td></tr>
          <tr><th scope="row">4.as</th><td>— são tôdas <strong>justas</strong> (dó-fá, ré-sol, etc.), com exceção de fá-si que é <strong>aumentada</strong>.</td></tr>
          <tr><th scope="row">5.as</th><td>— são tôdas justas (dó-sol, ré-lá, etc.), com exceção de si-fá que é <strong>diminuta</strong>.</td></tr>
          <tr><th scope="row">6.as e 7.as</th><td>— tôdas as que contiverem intercalado um dos semitons, mi-fá ou si-dó, são <strong>maiores</strong> (dó-lá, dó-si, etc.); aquelas que contiverem ambos os semitons são <strong>menores</strong> (mi-dó, mi-ré, etc.).</td></tr>
          <tr><th scope="row">8.as</th><td>— são tôdas <strong>justas</strong>.</td></tr>
        </tbody>
      </table>
      <p>Esses intervalos chamam-se <strong>naturais</strong> e são encontrados na <strong>escala diatônica de dó</strong>.</p>
      <p>Quando ambas as notas de um intervalo têm alteração da mesma espécie o intervalo recebe classificação idêntica àquele formado com as mesmas notas naturais.</p>
      <figure className="teoria-figure teoria-center">
        <Score width={300} height={120} notation="( w@0:# w@3:# {^4.ª_justa} ) | ( w@0 w@3 {^4.ª_justa} ) ||" label="Mi sustenido e lá sustenido formam 4.ª justa, como mi e lá" />
      </figure>
      <p><strong>Inverter</strong> um intervalo consiste em transportar sua nota mais grave uma 8.ª acima ou sua nota mais aguda uma 8.ª abaixo.</p>
      <figure className="teoria-figure teoria-center">
        <Score width={420} height={130} notation="w@-2 w@1 {^4.ª} w@5 {5.ª} 'ou' w@1 w@5 {^5.ª} w@-2 {4.ª} ||" label="Inversão: a 4.ª dó-fá torna-se a 5.ª fá-dó, transportando uma das notas uma oitava" />
      </figure>
      <p><strong>Sòmente</strong> os <strong>intervalos simples</strong> podem ser <strong>invertidos</strong>. Os <strong>intervalos compostos</strong> não podem ser invertidos, pois colocando a nota mais grave na 8.ª acima ou a nota mais aguda uma 8.ª abaixo, perdem sua característica de <strong>intervalos compostos</strong> (aquêles que ultrapassam o intervalo de 8.ª) e transformam-se em <strong>intervalos simples</strong> (compreendidos dentro de uma 8.ª).</p>
      <p>Na inversão dos intervalos observa-se o seguinte:</p>
      <table className="teoria-plain">
        <tbody>
          {INVERSIONS.map(([from, to]) => <tr key={from}><td>a {from} depois de invertida passa a ser {to}</td></tr>)}
        </tbody>
      </table>
      <figure className="teoria-figure">
        <div className="teoria-scroll">
          <Score width={760} height={130} notation={`${INVERSIONS.map(([from, to, position]) => `w@-2 w@${position} {^${from}} w@5 {${to}}`).join(' | ')} ||`} label="Cada intervalo a partir de dó e a sua inversão até o dó agudo" />
        </div>
      </figure>
      <p>A 8.ª justa quando invertida, deixa de formar intervalo; transforma-se apenas na <strong>repetição de um som</strong>.</p>
      <figure className="teoria-figure teoria-center">
        <Score width={420} height={130} notation="( w@-2 w@5 {^8.ª_justa} ) w@5 {(som_repetido)} 'ou' ( w@5 w@-2 {^8.ª_justa} ) w@-2 {(som_repetido)} ||" label="A 8.ª justa invertida torna-se repetição do mesmo som" />
      </figure>
      <p>A 8.ª aumentada e a 8.ª diminuta invertidas passam a ser um intervalo de <strong>semitom cromático</strong>.</p>
      <figure className="teoria-figure teoria-center">
        <Score width={440} height={130} notation="( w@-2 w@5:# {^8.ª_aument.} ) w@5 {semit._cromát.} | ( w@5:b w@-2 {^8.ª_dimin.} ) w@-2:b {semit._cromát.} ||" label="A 8.ª aumentada e a 8.ª diminuta invertidas tornam-se semitom cromático" />
      </figure>
      <p>Observa-se ainda na inversão dos intervalos que:</p>
      <table className="teoria-plain">
        <tbody>
          <tr><td>os <strong>maiores</strong></td><td>tornam-se</td><td><strong>menores</strong></td><td>depois de invertidos</td></tr>
          <tr><td>” <strong>menores</strong></td><td>”</td><td><strong>maiores</strong></td><td>” ” ”</td></tr>
          <tr><td>” <strong>aumentados</strong></td><td>”</td><td><strong>diminutos</strong></td><td>” ” ”</td></tr>
          <tr><td>” <strong>diminutos</strong></td><td>”</td><td><strong>aumentados</strong></td><td>” ” ”</td></tr>
          <tr><td>” <strong>justos</strong></td><td>conservam-se</td><td><strong>justos</strong></td><td>” ” ”</td></tr>
        </tbody>
      </table>
      <p>Os intervalos também podem ser <strong>consonantes</strong> ou <strong>dissonantes</strong>.</p>
      <p>São <strong>consonantes</strong> aquêles que não pedem resolução sôbre outro intervalo.</p>
      <table className="teoria-plain teoria-brace">
        <tbody>
          <tr><th rowSpan={2} scope="rowgroup">Intervalos consonantes</th><td>3.as e 6.as maiores e menores (<strong>consonantes variáveis ou imperfeitos</strong>)</td></tr>
          <tr><td>4.as, 5.as e 8.as justas (<strong>consonantes invariáveis ou perfeitos</strong>)</td></tr>
        </tbody>
      </table>
      <p>Os intervalos de 3.as e 6.as maiores e menores, também são chamados <strong>variáveis</strong> (ou <strong>imperfeitos</strong>) <strong>porque podem variar</strong> a classificação e continuam <strong>consonantes</strong>, isto é, sejam <strong>maiores</strong> ou <strong>menores</strong> são <strong>consonantes</strong>.</p>
      <figure className="teoria-figure">
        <figcaption>Intervalos consonantes (variáveis)</figcaption>
        <div className="teoria-scroll"><IntervalRow items={[['3.ª', 'maior'], ['3.ª', 'menor'], ['6.ª', 'maior'], ['6.ª', 'menor']]} label="Intervalos consonantes variáveis: 3.ª maior, 3.ª menor, 6.ª maior, 6.ª menor" /></div>
      </figure>
      <p>Os intervalos de 4.as, 5.as e 8.as justas também são chamados <strong>consonantes invariáveis</strong> (ou <strong>perfeitos</strong>) porque <strong>não podem variar</strong> a classificação e continuar <strong>consonantes</strong>, isto é, <strong>se deixarem de ser justos passam a ser dissonantes</strong>.</p>
      <figure className="teoria-figure">
        <figcaption>Intervalos consonantes (invariáveis)</figcaption>
        <div className="teoria-scroll"><IntervalRow items={[['4.ª', 'justa'], ['5.ª', 'justa'], ['8.ª', 'justa']]} label="Intervalos consonantes invariáveis: 4.ª, 5.ª e 8.ª justas" /></div>
      </figure>
      <p>São <strong>dissonantes</strong> aquêles que pedem resolução sôbre um intervalo <strong>consonante</strong>.</p>
      <table className="teoria-plain teoria-brace">
        <tbody>
          <tr><th scope="row">Intervalos dissonantes</th><td>2.as e 7.as maiores e menores e todos os intervalos aumentados e diminutos.</td></tr>
        </tbody>
      </table>
      <figure className="teoria-figure">
        <div className="teoria-scroll teoria-stack-left">
          <IntervalRow items={DISSONANT.slice(0, 6)} label="Intervalos dissonantes" />
          <IntervalRow items={DISSONANT.slice(6, 12)} label="Intervalos dissonantes (continuação)" />
          <IntervalRow items={DISSONANT.slice(12)} label="Intervalos dissonantes (continuação)" />
        </div>
      </figure>

      <aside className="teoria-questions" aria-labelledby="questionario-14">
        <h4 id="questionario-14">Questionário XIV</h4>
        <ol>
          <li>Que é <em>intervalo</em>?</li>
          <li>O que diferencia um intervalo de 2.ª de um intervalo de 6.ª?</li>
          <li>Quando é que um intervalo é <em>simples</em>?</li>
          <li>E quando é <em>composto</em>?</li>
          <li>Qual a diferença entre os intervalos <em>melódicos</em> e <em>harmônicos</em>?</li>
          <li>Conforme o número de tons e semitons como se classificam os intervalos?</li>
          <li>Como podem ser classificados os intervalos de 2.ª, 3.ª, 6.ª e 7.ª?</li>
          <li>Como se classificam os de 4.ª, 5.ª e 8.ª?</li>
          <li>Quantos tons tem o intervalo de 2.ª maior? E o de 2.ª aumentada?</li>
          <li>Por que razão se diz que o intervalo de 2.ª diminuta é nulo nos instrumentos temperados?</li>
          <li>Quantos tons e semitons tem a 3.ª maior?</li>
          <li>E a 4.ª justa?</li>
          <li>E a 5.ª justa?</li>
          <li>E a 6.ª maior?</li>
          <li>E a 7.ª maior?</li>
          <li>E a 8.ª justa?</li>
          <li>Onde se encontram os <em>intervalos naturais</em>?</li>
          <li>Como se classificam as 2.as formadas com as notas naturais?</li>
          <li>E as 3.as?</li>
          <li>E as 4.as?</li>
          <li>E as 5.as?</li>
          <li>E as 6.as?</li>
          <li>E as 7.as?</li>
          <li>E as 8.as?</li>
          <li>Em que consiste a inversão de um intervalo?</li>
          <li>Os intervalos compostos podem ser invertidos?</li>
          <li>Qual o número correspondente aos intervalos de 2.ª, 3.ª, 4.ª, 5.ª, 6.ª e 7.ª depois de <em>invertidos</em>?</li>
          <li>A 8.ª justa invertida forma um intervalo? Porque?</li>
          <li>A 8.ª aumentada e a 8.ª diminuta invertidas que intervalo passam a ser?</li>
          <li>Como se classificam os intervalos maiores, menores, aumentados, diminutos e justos, depois de invertidos?</li>
          <li>Quando é que um intervalo é <em>consonante</em>?</li>
          <li>Quais são os intervalos consonantes?</li>
          <li>Como se classificam os intervalos consonantes? Porque?</li>
          <li>Quando é que o intervalo é <em>dissonante</em>?</li>
          <li>Quais são os intervalos dissonantes?</li>
        </ol>
        <h4>Exercícios</h4>
        <ol className="teoria-exercises">
          <li><p>Determinar o número correspondente a cada intervalo e dizer se é: simples ou composto, melódico ou harmônico:</p>{scan('licao14-ex1', 845, 'Três pautas de intervalos melódicos e harmônicos; o modêlo indica 7.ª simples melódico ascendente e 5.ª simples harmônico')}</li>
          <li><p>Formar tôdas as 2.as ascendentes e descendentes com as seguintes notas:</p>{scan('licao14-ex2', 966, 'Três pautas de notas isoladas; o modêlo mostra 2.ª maior, menor, aumentada e diminuta, ascendentes e descendentes')}</li>
          <li><p>Formar tôdas as 3.as, 4.as e 5.as ascendentes e descendentes com as notas:</p>{scan('licao14-ex3', 272, 'Pauta de notas isoladas')}</li>
          <li><p>Formar tôdas as 6.as, 7.as e 8.a ascendentes e descendentes com as notas:</p>{scan('licao14-ex4', 322, 'Pauta de notas isoladas')}</li>
          <li><p>Classificar os intervalos de acôrdo com o número de tons e semitons:</p>{scan('licao14-ex5', 845, 'Três pautas de intervalos; o modêlo indica 5.ª justa')}</li>
          <li><p>Completar os intervalos pedidos:</p>{scan('licao14-ex6', 604, 'Duas pautas de notas com os intervalos pedidos, como 3.ª menor superior e 4.ª diminuta inferior')}</li>
          <li><p>Classificar e determinar os intervalos consonantes e dissonantes:</p>{scan('licao14-ex7', 580, 'Duas pautas de intervalos; o modêlo indica 5.ª justa, consonante invariável')}</li>
          <li><p>Analisar os intervalos:</p>{scan('licao14-ex8', 594, 'Pautas de intervalos; o modêlo indica 6.ª menor, simples, melódico ascendente, consonante variável, inversão 3.ª maior')}</li>
        </ol>
        <p className="teoria-note">As pautas dos exercícios são reproduzidas do exemplar digitalizado, com o contraste ajustado.</p>
        <p className="teoria-end">Fim da lição XIV</p>
      </aside>
    </>
  );
}

type Accidentals = Record<number, string>;

const C_MINOR: Accidentals = { 0: 'b', 3: 'b' };

/** Eight-note scale from a staff position, with optional accidentals and labels per degree index. */
function scaleNotation(start: number, accidentals: Accidentals = {}, labels: Record<number, string> = {}) {
  return Array.from({ length: 8 }, (_, index) => {
    const position = start + index;
    const accidental = accidentals[position] ? `:${accidentals[position]}` : '';
    return `w@${position}${accidental}${labels[index] ? ` ${labels[index]}` : ''}`;
  }).join(' ');
}

const degreeLabels = (only?: number[]) =>
  Object.fromEntries(DEGREES.map((degree, index) => [index, !only || only.includes(index) ? `{${degree}}` : '']));

export function LicaoXV() {
  return (
    <>
      <h3 className="teoria-chapter"><span>XIII</span>Modos da escala: maior e menor</h3>
      <h4 className="teoria-subtitle">(Graus modais — Graus tonais — Escalas do modo maior — Escalas do modo menor: harmônicas e melódicas — Escalas relativas — Escalas homônimas — Intervalos nos graus das escalas maiores e menores — Intervalos diatônicos e cromáticos)</h4>
      <h4 className="teoria-subtitle">1 — Modos da escala: maior e menor.</h4>
      <p>Já sabemos que a escala diatônica é constituída por uma sucessão de tons e semitons diatônicos.</p>
      <p>Os tons e semitons na escala diatônica podem ser dispostos de duas maneiras diferentes. E é a êsses dois modos de dispor os tons e semitons na escala que se dá, genèricamente, o nome de — <strong>modos da escala</strong>.</p>
      <p>Há, portanto, dois modos, denominados: <strong>modo maior</strong> e <strong>modo menor</strong>. Cada modo tem a sua feição própria, o seu caráter particular, podendo ser perfeitamente distinguido pela simples audição da escala.</p>
      <p>Eis a disposição dos tons e <strong>semitons</strong> nos dois modos:</p>
      <table className="teoria-plain teoria-brace">
        <tbody>
          <tr><th rowSpan={2} scope="rowgroup">Modo Maior</th><td>semitons — do III para o IV; do VII para o VIII.</td></tr>
          <tr><td>tons — do I para o II; do II para o III; do IV para o V; do V para o VI; do VI para o VII.</td></tr>
        </tbody>
      </table>
      <figure className="teoria-figure">
        <div className="teoria-scroll"><Score width={460} notation={scaleNotation(-2, {}, degreeLabels())} label="Escala de Dó maior com os graus" /></div>
        <IntervalStrip labels={DEGREES} steps={['t', 't', 'st', 't', 't', 't', 'st']} label="Escala de Dó maior: tons e semitons" />
        <figcaption>Escala de Dó maior</figcaption>
      </figure>
      <p>Como vemos, a escala diatônica que já estudamos detalhadamente é a escala de <strong>Dó maior</strong>, ou escala no tom de <strong>Dó maior</strong>.</p>
      <p>Chama-se <strong>tom de uma escala</strong>, ao conjunto de sons presos por laços de afinidade mais ou menos direta para com o de maior preponderância dentre êles — a tônica (1 grau).</p>
      <table className="teoria-plain teoria-brace">
        <tbody>
          <tr><th rowSpan={2} scope="rowgroup">Modo Menor</th><td>semitons — do II para o III; do V para o VI; do VII para o VIII.</td></tr>
          <tr><td>tons — do I para o II; do III para o IV; do IV para o V.</td></tr>
        </tbody>
      </table>
      <p>O intervalo encontrado do VI para o VII grau será tratado oportunamente.</p>
      <figure className="teoria-figure">
        <div className="teoria-scroll"><Score width={480} notation={scaleNotation(-2, C_MINOR, degreeLabels())} label="Escala de Dó menor com os graus" /></div>
        <IntervalStrip labels={DEGREES} steps={['t', 'st', 't', 't', 'st', '', 'st']} label="Escala de Dó menor: tons e semitons; o intervalo do VI para o VII grau será tratado depois" />
        <figcaption>Escala de Dó menor</figcaption>
      </figure>

      <h4 className="teoria-subtitle">2 — Graus modais</h4>
      <p>No <strong>modo maior</strong> há entre o I grau e o III e entre o I grau e o VI, respectivamente, intervalo de <strong>3.ª maior</strong> e <strong>6.ª maior</strong>.</p>
      <figure className="teoria-figure">
        <div className="teoria-scroll"><Score width={480} height={140} notation={scaleNotation(-2, {}, { 0: '{I}', 2: '{III} {^3.ª_maior}', 5: '{VI} {^6.ª_maior}' })} label="Escala de Dó maior: 3.ª maior do I ao III grau e 6.ª maior do I ao VI grau" /></div>
        <figcaption>Escala de Dó maior ou tom de Dó maior</figcaption>
      </figure>
      <p>No <strong>modo menor</strong> há entre o I grau e o III, e entre o I grau e o VI, respectivamente, intervalo de <strong>3.ª menor</strong> e <strong>6.ª menor</strong>.</p>
      <figure className="teoria-figure">
        <div className="teoria-scroll"><Score width={500} height={140} notation={scaleNotation(-2, C_MINOR, { 0: '{I}', 2: '{III} {^3.ª_menor}', 5: '{VI} {^6.ª_menor}' })} label="Escala de Dó menor: 3.ª menor do I ao III grau e 6.ª menor do I ao VI grau" /></div>
        <figcaption>Escala de Dó menor ou tom de Dó menor</figcaption>
      </figure>
      <p>O <strong>III grau</strong> (mediante) e o <strong>VI grau</strong> (<strong>superdominante</strong>) são chamados <strong>graus modais</strong>, pois caracterizam o <strong>modo</strong>.</p>

      <h4 className="teoria-subtitle">3 — Graus tonais</h4>
      <p>O <strong>I grau</strong> (<strong>tônica</strong>), o <strong>IV grau</strong> (<strong>subdominante</strong>) e o <strong>V grau</strong> (<strong>dominante</strong>) são chamados <strong>graus tonais</strong>, pois são êles, como já estudamos, os graus mais importantes da escala, ou seja, aquêles que caracterizam o <strong>tom da escala</strong>.</p>
      <figure className="teoria-figure">
        <div className="teoria-scroll"><Score width={460} notation={scaleNotation(-2, {}, { 0: '{I}', 3: '{IV}', 4: '{V}' })} label="Escala de Dó maior com os graus tonais I, IV e V" /></div>
        <figcaption>Escala de Dó maior (graus tonais)</figcaption>
      </figure>
      <p>Observe-se pois, que os <strong>graus tonais</strong> são: a tônica (I grau) e os graus que com ela formam intervalo de 5.ª justa superior (V grau) e 5.ª justa inferior (IV grau).</p>
      <figure className="teoria-figure teoria-center">
        <Score width={420} height={140} notation="( w@5 {I} w@9 {^V_—_5.ª_justa_sup.} ) | ( w@5 {I} w@1 {IV_—_5.ª_justa_inf.} ) ||" label="A partir da tônica dó: 5.ª justa superior sol (V grau) e 5.ª justa inferior fá (IV grau)" />
      </figure>

      <aside className="teoria-questions" aria-labelledby="questionario-15">
        <h4 id="questionario-15">Questionário XV</h4>
        <ol>
          <li>Como é constituída a escala diatônica?</li>
          <li>De quantas maneiras podem ser distribuídos os tons e semitons na escala diatônica?</li>
          <li>Que quer dizer <em>modo</em> de uma escala?</li>
          <li>Quantos são os <em>modos</em> e como se chamam?</li>
          <li>Onde se encontram os tons e semitons no <em>modo maior</em>?</li>
          <li>Que é <em>tom de uma escala</em>?</li>
          <li>Onde se encontram os tons e semitons no <em>modo menor</em>?</li>
          <li>No <em>modo maior</em> quais os intervalos formados pelo I e III graus e pelo I e VI graus?</li>
          <li>No <em>modo menor</em> quais os intervalos formados pelos mesmos graus?</li>
          <li>Quais são os <em>graus modais</em>?</li>
          <li>Por que razão se chamam <em>modais</em> êsses graus?</li>
          <li>Quais são os <em>graus tonais</em>?</li>
          <li>Por que se chamam <em>tonais</em> êsses graus?</li>
          <li>Qual o intervalo que com a tônica, formam os outros dois <em>graus tonais</em>?</li>
        </ol>
        <h4>Exercícios</h4>
        <ol className="teoria-exercises">
          <li><p>Determinar o nome da escala e procurar os <em>graus modais</em> de acôrdo com as <em>tônicas</em> e os <em>modos</em> dados:</p>{scan('licao15-ex1', 793, 'Duas pautas de tônicas com o modo indicado (maior ou menor); o modêlo indica Sol maior, graus modais III e VI')}</li>
          <li><p>Determinar o nome da escala e procurar os <em>graus tonais</em> de acôrdo com as <em>tônicas</em> e os <em>modos</em> dados:</p>{scan('licao15-ex2', 718, 'Duas pautas de tônicas com o modo indicado; o modêlo indica Mi maior, graus tonais I, IV e V')}</li>
        </ol>
        <p className="teoria-note">As pautas dos exercícios são reproduzidas do exemplar digitalizado, com o contraste ajustado.</p>
        <p className="teoria-end">Fim da lição XV</p>
      </aside>
    </>
  );
}

const TETRACHORDS = { 0: '{^1.º_tetrac.}', 4: '{^2.º_tetrac.}' };

const SHARP_SCALES: [string, string, number, string][] = [
  ['Sol maior', 'G', 2, 'fá'], ['Ré maior', 'D', -1, 'fá-dó'], ['Lá maior', 'A', -4, 'fá-dó-sol'], ['Mi maior', 'E', 0, 'fá-dó-sol-ré'],
  ['Si maior', 'B', -3, 'fá-dó-sol-ré-lá'], ['Fá ♯ maior', 'F#', 1, 'fá-dó-sol-ré-lá-mi'], ['Dó ♯ maior', 'C#', -2, 'fá-dó-sol-ré-lá-mi-si'],
];
const FLAT_SCALES: [string, string, number, string][] = [
  ['Fá maior', 'F', 1, 'si'], ['Si ♭ maior', 'Bb', -3, 'si-mi'], ['Mi ♭ maior', 'Eb', 0, 'si-mi-lá'], ['Lá ♭ maior', 'Ab', -4, 'si-mi-lá-ré'],
  ['Ré ♭ maior', 'Db', -2, 'si-mi-lá-ré-sol'], ['Sol ♭ maior', 'Gb', 2, 'si-mi-lá-ré-sol-dó'], ['Dó ♭ maior', 'Cb', -2, 'si-mi-lá-ré-sol-dó-fá'],
];

function KeyScales({ title, scales }: { title: string; scales: [string, string, number, string][] }) {
  return (
    <>
      <h4 className="teoria-subtitle teoria-center-text">Armaduras da clave das escalas maiores com {title}</h4>
      <div className="teoria-key-grid">
        {scales.map(([name, key]) => (
          <div key={key} className="teoria-labeled"><span>{name}</span><EmptyMeasures measures={1} keySig={key} width={150} label={`Armadura de ${name}`} /></div>
        ))}
      </div>
      <h4 className="teoria-subtitle teoria-center-text">Escalas maiores com armaduras de {title}</h4>
      <div className="teoria-scroll teoria-stack-left">
        {scales.map(([name, key, start]) => (
          <div key={key} className="teoria-scale-row">
            <Score keySig={key} width={540} height={130} notation={scaleNotation(start, {}, TETRACHORDS)} label={`Escala de ${name} com armadura`} />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function ScaleList({ scales, sign }: { scales: [string, string, number, string][]; sign: string }) {
  return (
    <table className="teoria-plain teoria-scale-list">
      <tbody>
        <tr><td>Dó</td><td>maior — (escala modêlo)</td></tr>
        {scales.map(([name, , , notes], index) => (
          <tr key={name}><td>{name.replace(' maior', '')}</td><td>maior — (com {index + 1} {sign} — {notes})</td></tr>
        ))}
      </tbody>
    </table>
  );
}

export function LicaoXVI() {
  return (
    <>
      <h4 className="teoria-subtitle">4 — Escalas do modo maior</h4>
      <p>A escala de <strong>Dó maior</strong> é modêlo das escalas do modo maior. Convém lembrar que nesta escala os intervalos de semitom são encontrados do III grau para o IV e do VII para o VIII.</p>
      <p>Esta escala se divide em dois grupos de 4 sons.</p>
      <p>A cada grupo dá-se o nome de <strong>tetracorde</strong>; cada tetracorde é formado de 2 tons e 1 semitom diatônico.</p>
      <figure className="teoria-figure">
        <div className="teoria-scroll"><Score width={480} height={130} notation={scaleNotation(-2, {}, { 0: '{^1.º_tetracorde}', 4: '{^2.º_tetracorde}' })} label="Escala de Dó maior dividida em dois tetracordes" /></div>
        <IntervalStrip labels={SCALE_NOTES} steps={SCALE_STEPS} label="Cada tetracorde: tom, tom, semitom; entre os tetracordes, um tom" />
      </figure>
      <p>O primeiro <strong>tetracorde</strong> é separado do segundo <strong>tetracorde</strong> por intervalo de <strong>tom</strong>.</p>
      <p>As demais escalas do <strong>modo maior</strong> têm na distribuição dos tons e semitons formação idêntica à de Dó maior (modêlo), e são formadas por meio do <strong>seguinte processo</strong>:</p>
      <p>a) divide-se a <strong>escala modêlo</strong> (Dó maior) em 2 <strong>tetracordes</strong>.</p>
      <p>b) <strong>converte-se o 2.º tetracorde</strong> da escala de <strong>Dó maior</strong> em <strong>1.º tetracorde</strong> de uma nova escala. Teremos, assim, uma escala cujo I grau será <strong>a nota sol</strong>, logo, como a <strong>tônica</strong> é que dá nome à escala, será essa a escala de <strong>Sol maior</strong>.</p>
      <figure className="teoria-figure teoria-stack-left">
        <div className="teoria-scroll"><Score width={480} height={130} notation={scaleNotation(-2, {}, TETRACHORDS)} label="Escala de Dó maior" /></div>
        <div className="teoria-scroll"><Score width={480} height={130} notation={scaleNotation(2, {}, TETRACHORDS)} label="Nova escala começando em sol, ainda sem alteração" /></div>
      </figure>
      <p>Notemos, entretanto, que o semitom do 2.º tetracorde desta escala não obedece fielmente à mesma posição que se observa na <strong>escala modêlo</strong>. O semitom que deve figurar do VII grau para o VIII, aparece aí do VI grau para o VII.</p>
      <p>Para corrigir essa imperfeição elevamos a nota fá um semitom (fá <span className="teoria-glyph">♯</span>), e assim fica perfeitamente constituída a escala de Sol maior, uma vez que no 2.º tetracorde o semitom passa a ser encontrado do VII grau para o VIII.</p>
      <p>Vejamos:</p>
      <figure className="teoria-figure">
        <div className="teoria-scroll"><Score width={480} height={130} notation={scaleNotation(2, { 8: '#' }, TETRACHORDS)} label="Escala de Sol maior com fá sustenido" /></div>
        <figcaption>Escala de Sol maior (ou tom de Sol maior)</figcaption>
      </figure>
      <p>Aparece, assim, a <strong>escala</strong> em cuja formação entra 1 sustenido (na nota fá), o primeiro da série dos <strong>sustenidos</strong>.</p>
      <p>Continuando o mesmo processo, obtém-se da escala de <strong>Sol maior</strong> o tom seguinte, isto é, <strong>Ré maior</strong>, com 2 sustenidos (nas notas <strong>fá</strong> e <strong>dó</strong>). O <span className="teoria-glyph">♯</span> na nota dó aparece em conseqüência da mesma irregularidade encontrada na escala anterior.</p>
      <figure className="teoria-figure teoria-stack-left">
        <figcaption>Escala de Sol maior</figcaption>
        <div className="teoria-scroll"><Score width={480} height={130} notation={scaleNotation(-4, { 1: '#' }, TETRACHORDS)} label="Escala de Sol maior" /></div>
        <div className="teoria-scroll"><Score width={480} height={130} notation={scaleNotation(-1, { 1: '#', 5: '#' }, TETRACHORDS)} label="Escala de Ré maior com fá e dó sustenidos" /></div>
        <figcaption>Escala de Ré maior (ou tom de Ré maior)</figcaption>
      </figure>
      <p>E assim, pelo mesmo sistema, encontraremos as demais escalas maiores formadas com <span className="teoria-glyph">♯</span>. Convém notar também que essas escalas são reproduzidas por 5.as justas ascendentes, a partir da escala de Dó maior.</p>
      <p>Vejamos:</p>
      <ScaleList scales={SHARP_SCALES} sign="♯" />
      <p>Observa-se que, também os <strong>sustenidos</strong> aparecem (a começar na nota <strong>fá</strong>) por intervalos de <strong>5.as ascendentes</strong>. Contudo, para colocá-los na pauta, como não há possibilidade de escrevê-los todos, do primeiro ao último, em ordem ascendente, sua disposição se faz por 5.as ascendentes e 4.as descendentes.</p>
      <figure className="teoria-figure teoria-center">
        <Score width={420} notation="w@1:# w@5:# w@2:# w@6:# w@3:# w@7:# w@4:#" label="Série dos sustenidos: fá, dó, sol, ré, lá, mi, si" />
      </figure>
      <p>Usa-se agrupar, logo após a clave, os sinais de alteração que entram na formação das <strong>escalas</strong>. Dá-se às alterações assim agrupadas a denominação de <strong>armadura da clave</strong>.</p>
      <p>As alterações da <strong>armadura da clave</strong> agem sôbre tôdas as notas daquele nome e que aparecem no trecho. Essas alterações são também chamadas <strong>alterações fixas</strong>.</p>
      <KeyScales title="♯" scales={SHARP_SCALES} />

      <p>Tomemos agora o <strong>1.º tetracorde</strong> da escala de <strong>Dó maior</strong> (modêlo) e transformemo-lo em <strong>2.º tetracorde</strong> de uma outra escala.</p>
      <figure className="teoria-figure teoria-stack-left">
        <div className="teoria-scroll"><Score width={480} height={130} notation={scaleNotation(-2, {}, TETRACHORDS)} label="Escala de Dó maior" /></div>
        <div className="teoria-scroll"><Score width={480} height={130} notation={scaleNotation(-5, {}, TETRACHORDS)} label="Nova escala começando em fá, ainda sem alteração" /></div>
      </figure>
      <p>Encontramos a <strong>escala maior</strong> cujo 1 grau é <strong>a nota fá</strong>; logo, temos aí <strong>a escala de fá maior</strong>.</p>
      <p>Nota-se entretanto que nesta <strong>escala</strong>, o <strong>1.º tetracorde</strong> não está correto, pois se acha desprovido do <strong>semitom</strong> que, conforme a escala <strong>modêlo</strong> (Dó maior), deve figurar do III para o IV grau.</p>
      <p>Para corrigir esta falha abaixamos a nota Si um semitom, isto é, colocamos na nota si, 1 <span className="teoria-glyph">♭</span>, e assim fica corretamente formada a <strong>escala de Fá maior</strong>, uma vez que no <strong>1.º tetracorde</strong> o <strong>semitom</strong> passa a ser encontrado no seu devido lugar, quer dizer, do III grau para o IV grau.</p>
      <figure className="teoria-figure">
        <div className="teoria-scroll"><Score width={480} height={130} notation={scaleNotation(-5, { [-2]: 'b' }, TETRACHORDS)} label="Escala de Fá maior com si bemol" /></div>
        <figcaption>Escala de Fá maior (tom de Fá maior)</figcaption>
      </figure>
      <p>Temos então a escala em cuja formação entre 1 bemol (na nota si); e é êste o primeiro da série dos <strong>bemóis</strong>.</p>
      <p>Da <strong>escala</strong> de <strong>Fá</strong> maior deriva-se, pelo mesmo processo, a <strong>escala</strong> de <strong>Si <span className="teoria-glyph">♭</span> maior</strong>, com dois bemóis (nas notas <strong>si</strong> e <strong>mi</strong>).</p>
      <p>O <span className="teoria-glyph">♭</span> na nota <strong>mi</strong> surge também, como na escala anterior, para corrigir a posição do <strong>semitom</strong> no <strong>1.º tetracorde</strong>.</p>
      <figure className="teoria-figure teoria-stack-left">
        <div className="teoria-scroll"><Score width={480} height={130} notation={scaleNotation(1, { 4: 'b' }, TETRACHORDS)} label="Escala de Fá maior" /></div>
        <div className="teoria-scroll"><Score width={480} height={130} notation={scaleNotation(-3, { [-3]: 'b', 0: 'b', 4: 'b' }, TETRACHORDS)} label="Escala de Si bemol maior com si e mi bemóis" /></div>
      </figure>
      <p>Seguindo o mesmo sistema encontraremos as demais escalas maiores formadas com <span className="teoria-glyph">♭</span>. Essas escalas são encontradas por <strong>5.as justas descendentes</strong>.</p>
      <p>Ei-las:</p>
      <ScaleList scales={FLAT_SCALES} sign="♭" />
      <p>Os bemóis aparecem (a começar da nota <strong>si</strong>) por <strong>intervalos de 5.as descendentes</strong>.</p>
      <figure className="teoria-figure teoria-center">
        <Score width={420} notation="w@4:b w@7:b w@3:b w@6:b w@2:b w@5:b w@1:b" label="Série dos bemóis: si, mi, lá, ré, sol, dó, fá" />
      </figure>
      <KeyScales title="♭" scales={FLAT_SCALES} />

      <p>Eis aí, os <strong>15 tons</strong> que constituem o <strong>modo maior</strong>: a <strong>escala modêlo</strong> (Dó maior), 7 tons formados com <span className="teoria-glyph">♯</span> e 7 tons formados com <span className="teoria-glyph">♭</span>.</p>
      <p><strong>Nota</strong>: — As alterações que aparecem no decorrer do trecho e não figuram na <strong>armadura da clave</strong> são chamadas <strong>acidentais</strong>. Essas alterações afetam apenas as notas do mesmo nome que estiverem dentro de um compasso depois do seu aparecimento.</p>
      <figure className="teoria-figure">{scan('licao16-acid1', 242, 'Melodia em 3/4 com alterações acidentais e, entre parêntesis, as que ficam subentendidas no mesmo compasso')}</figure>
      <p>Contudo, não só para maior clareza na leitura, mas também para facilitar a execução, usa-se repetir os sinais de alteração acidental quando as mesmas notas mudam de lugar na pauta.</p>
      <figure className="teoria-figure">{scan('licao16-acid2', 242, 'A mesma melodia com os sinais de alteração acidental repetidos')}</figure>
      <p>Quando as notas que levam <strong>alteração acidental</strong> voltam, no compasso seguinte, ao som primitivo, usa-se colocar entre parêntesis as alterações que tiram o efeito das alterações acidentais. A essas alterações dá-se o nome de <strong>alterações de prevenção</strong>.</p>
      <figure className="teoria-figure">{scan('licao16-acid3', 363, 'Melodia em 3/4 com alterações de prevenção entre parêntesis')}</figure>
      <p className="teoria-note">Os três exemplos de alterações acidentais são reproduzidos do exemplar digitalizado.</p>

      <aside className="teoria-questions" aria-labelledby="questionario-16">
        <h4 id="questionario-16">Questionário XVI</h4>
        <ol>
          <li>Qual é a <em>escala modêlo</em> do <em>modo maior</em>?</li>
          <li>Onde se encontram os <em>semitons</em> na <em>escala modêlo</em>?</li>
          <li>Em quantos grupos de sons se divide a escala de <em>Dó maior</em>?</li>
          <li>Como é formado cada <em>tetracorde</em>?</li>
          <li>Os <em>tetracordes</em> são separados por intervalo de tom ou semitom?</li>
          <li>Explique como se formam as escalas maiores de ♯?</li>
          <li>Por que razão a escala de <em>Sol maior</em> tem 1 sustenido?</li>
          <li>Em que nota da escala de <em>Sol maior</em> deve ser colocado o sustenido?</li>
          <li>Quantos sustenidos tem a escala de <em>Ré maior</em>? Em que notas são colocados?</li>
          <li>Quais são as <em>escalas maiores</em> formadas com <em>sustenidos</em>?</li>
          <li>Dê a série dos ♯ na devida ordem.</li>
          <li>Que é <em>armadura da clave</em>?</li>
          <li>Como agem as alterações da <em>armadura</em>?</li>
          <li>Que outro nome têm as alterações da <em>armadura</em>?</li>
          <li>Quais as <em>armaduras das escalas maiores</em> formadas com ♯?</li>
          <li>Explique como se formam as <em>escalas maiores de bemóis</em>?</li>
          <li>Por que razão a escala de <em>Fá maior</em> tem 1 ♭? E em que nota deve ser colocado?</li>
          <li>Qual a escala derivada do tom de <em>Fá maior</em>?</li>
          <li>Quantos <em>bemóis</em> tem essa escala e em que notas devem ser colocadas?</li>
          <li>Dê a série dos ♭.</li>
          <li>Quais as <em>armaduras</em> das <em>escalas maiores de bemóis</em>?</li>
          <li>De quantas escalas é formado o <em>modo maior</em>?</li>
          <li>Como se chamam as alterações que aparecem no decorrer do trecho e não figuram na <em>armadura</em>?</li>
          <li>Que são <em>alterações de prevenção</em>?</li>
        </ol>
        <h4>Exercícios</h4>
        <ol className="teoria-exercises">
          <li><p>Colocar a armadura dos tons pedidos e os graus onde se encontram os semitons: Sol maior; Ré maior; Fá maior; Lá maior; Fá ♯ maior; Mi ♭ maior; Si maior; Mi maior; Si ♭ maior; Lá ♭ maior.</p>{scan('licao16-ex1', 396, 'Modêlo: armadura de Sol maior com os graus III, IV, VII e VIII', 1120)}</li>
          <li><p>Coloque as armaduras e dê os seguintes graus (marcando os números correspondentes): <em>tônica</em> — Fá maior; <em>dominante</em> — Lá maior; <em>sensível</em> — Ré maior; <em>sensível</em> — Ré ♭ maior; <em>mediante</em> — Do ♯ maior; <em>subdominante</em> — Fá maior; <em>superdominante</em> — Sol maior; <em>supertônica</em> — Dó maior.</p>{scan('licao16-ex2', 368, 'Modêlo: armadura de Fá maior com a tônica, I grau', 800)}</li>
          <li><p>Faça as escalas pedidas, marcando os tons, os semitons, os tetracordes e os graus tonais: Ré maior; Lá maior; Fá maior; Sol maior; Si ♭ maior; Lá ♭ maior; Dó ♯ maior.</p>{scan('licao16-ex3', 340, 'Modêlo: escala com armadura, tetracordes e graus I, IV e V marcados', 1120)}</li>
          <li><p>Faça as escalas pedidas, marcando os semitons, os tetracordes e os graus modais. Fá maior; Mi maior; Mi ♭ maior; Si maior; Ré ♭ maior; Dó ♯ maior; e Sol ♭ maior.</p></li>
          <li><p>Determine as escalas maiores onde se encontram os seguintes graus:</p>{scan('licao16-ex5', 628, 'Duas pautas de notas, cada uma com o número do grau; o primeiro compasso, modêlo, indica Si ♭ maior')}</li>
        </ol>
        <p className="teoria-note">As pautas dos exercícios são reproduzidas do exemplar digitalizado, com o contraste ajustado.</p>
        <p className="teoria-end">Fim da lição XVI</p>
      </aside>
    </>
  );
}
