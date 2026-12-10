import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ClefGlyph, ClefRow, PautaFigure, ScaleFigure, Staff, type ClefName } from './teoria/Staff';
import { LicaoIII, LicaoIV, LicaoIX, LicaoV, LicaoVI, LicaoVII, LicaoVIII, LicaoX, LicaoXI, LicaoXII, LicaoXIII, LicaoXIV, LicaoXV, LicaoXVI, RecapitulacaoI } from './teoria/lessons';
import './Teoria.css';

const range = (from: number, to: number) =>
  Array.from({ length: Math.abs(to - from) + 1 }, (_, index) => from + (from <= to ? index : -index));

function ClefNotes({ title, clef, up, down }: { title: string; clef: ClefName; up: [number, number]; down: [number, number] }) {
  const ascending = range(...up);
  return (
    <figure className="teoria-figure">
      <figcaption>{title}</figcaption>
      <div className="teoria-scroll">
        <Staff
          clef={clef}
          positions={[...ascending, ...range(...down)]}
          groups={[0, ascending.length]}
          names
          etc
          width={760}
          label={`${title}: notas em ordem ascendente e descendente, com os nomes`}
        />
      </div>
    </figure>
  );
}

function Exercise({ number, statement, clef, lines }: { number: number; statement: string; clef: ClefName; lines: number[][] }) {
  return (
    <li className="teoria-exercise" value={number}>
      <p>{statement}</p>
      <div className="teoria-scroll">
        {lines.map((positions, index) => (
          <Staff key={index} clef={clef} positions={positions} width={760} label={`Exercício ${number}, pauta ${index + 1}`} />
        ))}
      </div>
    </li>
  );
}

const sections = [
  { id: 'licao-1', label: 'Lição I — Música · Notas, escala e pauta' },
  { id: 'licao-2', label: 'Lição II — Claves' },
  { id: 'licao-3', label: 'Lição III — Valores', numeral: 'III', Content: LicaoIII },
  { id: 'licao-4', label: 'Lição IV — Divisão proporcional dos valores', numeral: 'IV', Content: LicaoIV },
  { id: 'licao-5', label: 'Lição V — Ligadura · Ponto de aumento', numeral: 'V', Content: LicaoV },
  { id: 'licao-6', label: 'Lição VI — Compassos: generalidades', numeral: 'VI', Content: LicaoVI },
  { id: 'licao-7', label: 'Lição VII — Compassos simples', numeral: 'VII', Content: LicaoVII },
  { id: 'licao-8', label: 'Lição VIII — Tons e semitons naturais', numeral: 'VIII', Content: LicaoVIII },
  { id: 'recapitulacao-1', label: 'Recapitulação — Exercícios', heading: 'Recapitulação', Content: RecapitulacaoI },
  { id: 'licao-9', label: 'Lição IX — Acento métrico', numeral: 'IX', Content: LicaoIX },
  { id: 'licao-10', label: 'Lição X — Alterações', numeral: 'X', Content: LicaoX },
  { id: 'licao-11', label: 'Lição XI — Semitom cromático e diatônico', numeral: 'XI', Content: LicaoXI },
  { id: 'licao-12', label: 'Lição XII — Fermata · Linha de 8.ª · Legato e staccato', numeral: 'XII', Content: LicaoXII },
  { id: 'licao-13', label: 'Lição XIII — Síncope · Contratempo', numeral: 'XIII', Content: LicaoXIII },
  { id: 'licao-14', label: 'Lição XIV — Intervalos', numeral: 'XIV', Content: LicaoXIV },
  { id: 'licao-15', label: 'Lição XV — Modos da escala · Graus modais e tonais', numeral: 'XV', Content: LicaoXV },
  { id: 'licao-16', label: 'Lição XVI — Escalas do modo maior', numeral: 'XVI', Content: LicaoXVI },
];

export default function Teoria() {
  const [current, setCurrent] = useState(() => Math.max(0, sections.findIndex((section) => `#${section.id}` === window.location.hash)));
  const articleRef = useRef<HTMLElement>(null);
  const goTo = (index: number) => {
    setCurrent(index);
    window.history.replaceState(null, '', `#${sections[index].id}`);
    articleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const previous = sections[current - 1];
  const next = sections[current + 1];
  return (
    <article ref={articleRef} className="teoria" lang="pt-BR">
      <header className="teoria-cover">
        <h2>Princípios Básicos da Música para a Juventude</h2>
        <p className="teoria-author">Maria Luísa de Mattos Priolli</p>
        <p className="teoria-credit">
          Conteúdo transcrito do livro de <strong>Maria Luísa de Mattos Priolli</strong>, mantendo o texto original. As figuras foram
          redesenhadas em formato vetorial apenas para facilitar a leitura. Todos os direitos pertencem à autora e aos seus editores.
        </p>
        <nav aria-label="Lições" className="teoria-toc">
          {sections.map((section, index) => (
            <button
              key={section.id}
              type="button"
              aria-current={index === current ? 'page' : undefined}
              onClick={() => goTo(index)}
            >
              {section.label}
            </button>
          ))}
        </nav>
      </header>

      <section id="licao-1" className="teoria-lesson" aria-labelledby="licao-1-title" hidden={current !== 0}>
        <h1 id="licao-1-title" className="teoria-lesson-title">Lição I</h1>

        <h3 className="teoria-chapter"><span>I</span>Música</h3>
        <h4 className="teoria-subtitle">Definição — Elementos constitutivos</h4>
        <p><strong>Música</strong> é a arte dos sons, combinados de acôrdo com as variações da altura, proporcionados segundo a sua duração e ordenados sob as leis da estética.</p>
        <p>São três os elementos fundamentais de que se compõe a <strong>música</strong>: <strong>melodia</strong>, <strong>ritmo</strong> e <strong>harmonia</strong>.</p>
        <p>A <strong>melodia</strong> consiste na sucessão dos sons formando sentido musical.</p>
        <p>O <strong>ritmo</strong> é o movimento dos sons regulados pela sua maior ou menor duração.</p>
        <p>A <strong>harmonia</strong> consiste na execução de vários sons ouvidos ao mesmo tempo, observadas as leis que regem os agrupamentos dos sons simultâneos.</p>
        <p>A <strong>melodia</strong> e o ritmo combinados já encerram um sentido expressivo musical.</p>
        <p>Para exprimir profundamente qualquer sentimento, ou descrever por meio da música qualquer quadro da natureza, torna-se imprescindível a participação em comum dêsses três elementos: <strong>melodia, ritmo e harmonia</strong>.</p>

        <h3 className="teoria-chapter"><span>II</span>Notação musical</h3>
        <h4 className="teoria-subtitle">1 — Notas — Escala — Pauta</h4>
        <p>Os sons musicais são representados gràficamente por sinais chamados <strong>notas</strong>; e a à escrita da música dá-se o nome de <strong>notação musical</strong>.</p>
        <p>As notas são 7: dó-ré-mi-fá-sol-lá-si.</p>
        <p>Essas 7 notas ouvidas sucessivamente formam uma série de sons à qual se dá o nome de <strong>escala</strong>.</p>
        <p>Quando essa série de sons segue sua ordem natural (dó-ré-mi-fá-sol-lá-si) temos uma <strong>escala ascendente</strong>; seguindo em ordem inversa (si-lá-sol-fá-mi-ré-dó) temos uma <strong>escala descendente</strong>. A escala estará completa se fôr terminada a série ascendente ou iniciada a descendente com a nota <strong>dó</strong>.</p>
        <figure className="teoria-figure teoria-center"><ScaleFigure /></figure>
        <p><strong>Pauta</strong> é a reunião de 5 linhas horizontais, paralelas e eqüidistantes, formando entre si <strong>4 espaços</strong>. É nas linhas e nos espaços da pauta que se escrevem as <strong>notas</strong>.</p>
        <p>A <strong>pauta</strong> é também chamada <strong>pentagrama</strong>.</p>
        <figure className="teoria-figure teoria-center">
          <Staff clef="treble" showClef={false} positions={range(0, 8)} width={420} label="Notas escritas nas linhas e nos espaços da pauta, de baixo para cima" />
        </figure>
        <p>As <strong>linhas</strong>, bem como os <strong>espaços</strong> da pauta, são contadas de baixo para <strong>cima</strong>.</p>
        <figure className="teoria-figure teoria-center"><PautaFigure /></figure>
        <p>A <strong>pauta</strong>, entretanto, não é suficiente para conter todos os sons musicais que o ouvido pode apreciar. Por êsse motivo, usam-se linhas chamadas <strong>suplementares superiores</strong> ou <strong>suplementares inferiores</strong>, quando são colocadas, respectivamente, <strong>acima</strong> ou <strong>abaixo</strong> da pauta. Usa-se também escrever notas nos espaços formados por essas linhas (<strong>espaços suplementares superiores ou inferiores</strong>).</p>
        <p>As linhas e espaços suplementares contam-se de baixo para cima quando <strong>superiores</strong> e de cima para baixo quando <strong>inferiores</strong>. O número de <strong>linhas ou espaços suplementares</strong> não é limitado, contudo, não é comum empregar-se mais de 5.</p>
        <figure className="teoria-figure teoria-side">
          <figcaption>Linhas e espaços suplementares superiores</figcaption>
          <div className="teoria-scroll"><Staff clef="treble" showClef={false} positions={range(9, 18)} width={520} label="Notas em linhas e espaços suplementares superiores" /></div>
        </figure>
        <figure className="teoria-figure teoria-side">
          <figcaption>Linhas e espaços suplementares inferiores</figcaption>
          <div className="teoria-scroll"><Staff clef="treble" showClef={false} positions={range(-1, -10)} width={520} label="Notas em linhas e espaços suplementares inferiores" /></div>
        </figure>

        <aside className="teoria-questions" aria-labelledby="questionario-1">
          <h4 id="questionario-1">Questionário I</h4>
          <ol>
            <li>Que é <em>notação musical</em>?</li>
            <li>Como se chamam as <em>notas</em>?</li>
            <li>Que é <em>pauta</em>?</li>
            <li>Que é <em>pentagrama</em>?</li>
            <li>Como devem ser contados os <em>espaços</em> e as <em>linhas de pauta</em>?</li>
            <li>Para que servem as <em>linhas suplementares superiores</em> ou <em>inferiores</em>?</li>
            <li>Como são contados os <em>espaços</em> e as <em>linhas suplementares superiores</em>?</li>
            <li>E as <em>suplementares inferiores</em>?</li>
            <li>Quantas <em>linhas</em> e <em>espaços suplementares</em> podemos empregar?</li>
            <li>Que é <em>escala</em>?</li>
          </ol>
          <p className="teoria-end">Fim da lição I</p>
        </aside>
      </section>

      <section id="licao-2" className="teoria-lesson" aria-labelledby="licao-2-title" hidden={current !== 1}>
        <h1 id="licao-2-title" className="teoria-lesson-title">Lição II</h1>
        <h3 className="teoria-subtitle">2 — Claves</h3>
        <p>Para determinar o <strong>nome da nota</strong> e a sua <strong>altura na escala</strong> coloca-se no princípio da pauta um sinal chamado <strong>clave</strong>.</p>
        <p>Há três sinais de <strong>clave</strong>:</p>
        <dl className="teoria-clefs">
          <div><dt>Clave de sol</dt><dd><ClefGlyph clef="treble" label="Sinal da clave de sol" /></dd></div>
          <div><dt>Clave de fá</dt><dd><ClefGlyph clef="bass" label="Sinal da clave de fá" /></dd></div>
          <div><dt>Clave de dó</dt><dd><ClefGlyph clef="alto" label="Sinal da clave de dó" /></dd></div>
        </dl>
        <p><strong>A clave de sol</strong> é escrita na 2.ª linha.<br /><strong>A clave de fá</strong> é escrita na 3.ª e 4.ª linha.<br />A clave de dó é escrita na 1.ª, na 2.ª, na 3.ª e na 4.ª linha.</p>
        <p>Também foi usada, antigamente, uma clave de <strong>sol</strong> na 1.ª linha; contudo, deixou de ser empregada porque suas notas ficavam exatamente iguais às notas da <strong>clave de fá na 4.ª</strong> linha (embora, nesta última clave as notas fôssem entoadas duas 8.ªs abaixo).</p>
        <figure className="teoria-figure teoria-side">
          <figcaption>Notas na clave de sol na 1.ª linha <span>(desusada)</span></figcaption>
          <div className="teoria-scroll"><Staff clef="french" positions={[0, 1, 2]} groups={[0, 3]} names etc width={360} label="Clave de sol na 1.ª linha: sol, lá, si" /></div>
        </figure>
        <figure className="teoria-figure teoria-side">
          <figcaption>Notas na clave de fá na 4.ª linha <span>(muito usada)</span></figcaption>
          <div className="teoria-scroll"><Staff clef="bass" positions={[0, 1, 2]} groups={[0, 3]} names etc width={360} label="Clave de fá na 4.ª linha: sol, lá, si" /></div>
        </figure>
        <p>Observa-se que os dois pontinhos colocados ao lado das claves de fá e de dó servem para indicar a linha em que se acha assinada a clave.</p>
        <figure className="teoria-figure teoria-center">
          <ClefRow clefs={['soprano', 'mezzo-soprano', 'alto', 'tenor', 'baritone-f', 'bass']} label="Claves de dó na 1.ª, 2.ª, 3.ª e 4.ª linha e claves de fá na 3.ª e 4.ª linha" />
        </figure>
        <p>Na clave de sol deixaram de ser usados êsses dois pontinhos, uma vez que, desaparecendo o seu emprêgo na 1.ª linha, usa-se apenas uma clave de sol, assinada exclusivamente na 2.ª linha.</p>
        <p>Cada clave dá seu nome à nota escrita em sua linha.</p>
        <p>Nos espaços e nas linhas subseqüentes, ascendentes ou descendentes, as notas vão sendo nomeadas sucessivamente, de acôrdo com a ordem já referida.</p>

        <ClefNotes title="Notas na clave de sol" clef="treble" up={[2, 10]} down={[2, -2]} />
        <ClefNotes title="Notas na clave de fá na 4.ª linha" clef="bass" up={[6, 10]} down={[6, -2]} />
        <ClefNotes title="Notas na clave de dó na 1.ª linha" clef="soprano" up={[0, 10]} down={[0, -2]} />
        <ClefNotes title="Notas na clave de dó na 3.ª linha" clef="alto" up={[4, 10]} down={[4, -2]} />
        <ClefNotes title="Notas na clave de dó na 4.ª linha" clef="tenor" up={[6, 10]} down={[6, -2]} />
        <ClefNotes title="Notas na clave de dó na 2.ª linha" clef="mezzo-soprano" up={[2, 10]} down={[2, -2]} />
        <ClefNotes title="Notas na clave de fá na 3.ª linha" clef="baritone-f" up={[4, 10]} down={[4, -2]} />

        <p>As duas claves mais usadas são a de sol e a de fá na 4.ª linha. São essas as claves empregadas para tôdas as vozes, bem como para a maior <strong>parte</strong> dos instrumentos, inclusive o mais comum dentre todos — o piano.</p>

        <aside className="teoria-questions" aria-labelledby="questionario-2">
          <h4 id="questionario-2">Questionário II</h4>
          <ol>
            <li>Que é clave?</li>
            <li>Quantas formas têm as claves?</li>
            <li>Em que linha da pauta se escreve a clave de sol?</li>
            <li>E a de fá?</li>
            <li>E a de dó?</li>
            <li>Quantas são as claves?</li>
            <li>Porque deixou de ser usada a clave de sol escrita na 1.ª linha?</li>
            <li>Para que servem os pontos colocados ao lado de cada clave?</li>
            <li>Qual a clave que dispensa os pontos? Porque?</li>
            <li>Quais são as claves mais usadas?</li>
          </ol>

          <h4>Exercícios</h4>
          <ol className="teoria-exercises">
            <Exercise number={1} statement="Escrever o nome das seguintes notas:" clef="treble" lines={[
              [2, 3, 5, 4, 3, 5, 7, 8, 6, 4, 2, 0, 3, 5, 7],
              [6, 8, 7, 5, 3, 2, 4, 8, 0, 3, 7, 8, 0, 5, 1, 8, 2, 0],
              [5, 6, 7, 4, 6, 1, 5, 6, 2, 0, 1, 3, 7, 6, 4, 5],
            ]} />
            <Exercise number={2} statement="Escrever o nome das notas e assinalar as que estiverem escritas em linhas e espaços suplementares." clef="treble" lines={[
              [-2, 0, 1, -1, 2, 5, 10, 9, 7, 11, 7, 4, 7, -4, -5, 0, 12],
              [8, 13, 2, -2, -1, -3, -5, 1, 5, 11, 13, 6, 2, 1, -5, 2, 13],
              [7, 4, 1, 8, -4, 0, 7, 13, 11, -3, -2, 5, 13, 6, 1, -4, 3, 5],
            ]} />
            <Exercise number={3} statement="Escrever o nome das notas." clef="bass" lines={[
              [6, 5, 4, 3, 4, 6, 8, 7, 5, 4, 3, 2, 1, 3, 0, 2, 4, 6, 3],
              [6, 8, 5, 4, 2, 0, 0, 2, 1, 2, 3, 4, 6, 8, 7, 5, 1],
            ]} />
            <Exercise number={4} statement="Escrever o nome das notas e assinalar as que estiverem escritas em linhas e espaços suplementares." clef="bass" lines={[
              [6, -3, 3, 1, -2, 0, 3, 6, 9, 5, 9, 12, 10, 4, 1, -2, -4, 6],
              [-2, -3, 1, 0, -2, 1, -4, 1, 4, 6, 9, 7, 11, 10, 7, 12, 8, 13, 6],
            ]} />
          </ol>
          <p className="teoria-end">Fim da lição II</p>
        </aside>
      </section>

      {sections.map(({ id, numeral, heading, Content }, index) => Content && (
        <section key={id} id={id} className="teoria-lesson" aria-labelledby={`${id}-title`} hidden={current !== index}>
          <h1 id={`${id}-title`} className="teoria-lesson-title">{heading ?? `Lição ${numeral}`}</h1>
          <Content />
        </section>
      ))}

      <nav aria-label="Navegação entre lições" className="teoria-pager">
        {previous ? (
          <button type="button" onClick={() => goTo(current - 1)}>
            <ChevronLeft size={18} aria-hidden="true" />
            <span><small>Anterior</small><span className="teoria-pager-label">{previous.label}</span></span>
          </button>
        ) : <span />}
        {next && (
          <button type="button" className="teoria-pager-next" onClick={() => goTo(current + 1)}>
            <span><small>Próxima</small><span className="teoria-pager-label">{next.label}</span></span>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        )}
      </nav>

      <footer className="teoria-footer">
        <p>
          Fonte: Maria Luísa de Mattos Priolli, <cite>Princípios Básicos da Música para a Juventude</cite>, capítulos I e II.
          Texto mantido conforme o original, incluindo a ortografia da época. Uso interno dos membros, para estudo.
        </p>
      </footer>
    </article>
  );
}
