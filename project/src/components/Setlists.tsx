import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowUp, Check, ListMusic, Lock, LockOpen, Pencil, Play, Plus, Search, Trash2, X } from 'lucide-react';
import { supabase } from '../utils/supabase';
import type { MusicSheet } from '../utils/musicPerformance';

export type RepertoireSong = { id: string; rhythm: string; title: string; artist: string; key_c: string; key_eb: string; video_url: string; audio_url: string; sort_order?: number; created_at?: string; updated_at?: string | null; updated_by_name?: string; song_parts: { instrument: string; url: string; tone?: string }[] };
type Setlist = { id: string; title: string; created_at: string; setlist_songs: { song_id: string; position: number }[] };
type Draft = { id: string | null; title: string; songIds: string[] };
const control = 'min-h-11 rounded border border-[#bdcfca] bg-white px-3 py-2 text-sm text-[#182628] disabled:opacity-50';
const command = `${control} inline-flex items-center justify-center gap-2 hover:bg-[#e6efec]`;
const PerformanceReader = lazy(() => import('./PerformanceReader'));
const dateFormat = new Intl.DateTimeFormat('pt-PT', { dateStyle: 'medium' });
const songCount = (count: number) => `${count} ${count === 1 ? 'música' : 'músicas'}`;

function LockedSetlist({ title, titles, onUnlock }: { title: string; titles: string[]; onUnlock: () => void }) {
  const frame = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  useLayoutEffect(() => {
    const element = list.current;
    if (!element) return;
    // Pick the column count and largest font size that show every title without scrolling.
    const fit = () => {
      element.style.overflowY = 'hidden';
      const fits = (columns: number, size: number) => {
        element.style.columnCount = String(columns);
        element.style.fontSize = `${size}px`;
        return element.scrollHeight <= element.clientHeight + 1 && element.scrollWidth <= element.clientWidth + 1;
      };
      const maxColumns = Math.max(1, Math.min(3, Math.floor(element.clientWidth / 260)));
      let best = { columns: 1, size: 0 };
      for (let columns = 1; columns <= maxColumns; columns += 1) {
        let low = 12;
        let high = 72;
        if (!fits(columns, low)) continue;
        while (high - low > 0.5) {
          const middle = (low + high) / 2;
          if (fits(columns, middle)) low = middle; else high = middle;
        }
        if (low > best.size) best = { columns, size: low };
      }
      if (best.size) {
        element.style.columnCount = String(best.columns);
        element.style.fontSize = `${Math.floor(best.size)}px`;
      } else {
        element.style.columnCount = '1';
        element.style.fontSize = '12px';
        element.style.overflowY = 'auto';
      }
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    return () => observer.disconnect();
  }, [titles]);
  useEffect(() => {
    const element = frame.current;
    let wakeLock: WakeLockSentinel | null = null;
    let active = true;
    const keepAwake = async () => {
      if (document.visibilityState !== 'visible' || !('wakeLock' in navigator)) return;
      try {
        const sentinel = await navigator.wakeLock.request('screen');
        if (active) wakeLock = sentinel; else void sentinel.release();
      } catch { /* Wake Lock is optional; the list stays on screen regardless. */ }
    };
    const onVisibility = () => void keepAwake();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    element?.focus();
    void element?.requestFullscreen?.().catch(() => undefined);
    void keepAwake();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      active = false;
      document.removeEventListener('visibilitychange', onVisibility);
      void wakeLock?.release().catch(() => undefined);
      document.body.style.overflow = overflow;
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
    };
  }, []);
  return <div ref={frame} role="dialog" aria-modal="true" aria-label={`Setlist fixa: ${title}`} tabIndex={-1} className="fixed inset-0 z-[100] flex flex-col bg-[#101a1b] text-white outline-none">
    <div className="flex shrink-0 items-center justify-between gap-4 border-b border-white/15 px-4 py-2 sm:px-8 sm:py-3">
      <div className="min-w-0"><h2 className="truncate text-base font-semibold sm:text-xl">{title}</h2><p className="text-xs text-white/60 sm:text-sm">{songCount(titles.length)}</p></div>
      <button type="button" className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded border border-white/40 px-3 py-2 text-sm text-white hover:bg-white/10" style={{ background: 'transparent', color: 'white' }} title="Desbloquear setlist" aria-label="Desbloquear setlist" onClick={onUnlock}><LockOpen size={18} /> Desbloquear</button>
    </div>
    <ol ref={list} className="min-h-0 flex-1 gap-10 px-4 py-3 sm:px-8">
      {titles.map((name, index) => <li key={`${name}-${index}`} className="flex break-inside-avoid gap-3 py-[0.15em] font-semibold leading-tight"><span className="w-[1.8em] shrink-0 text-right tabular-nums text-white/50">{index + 1}.</span><span className="min-w-0 break-words">{name}</span></li>)}
    </ol>
  </div>;
}

export default function Setlists({ bandId, songs, sheets, songsLoading, canEdit }: { bandId: string; songs: RepertoireSong[]; sheets: MusicSheet[]; songsLoading: boolean; canEdit: boolean }) {
  const [setlists, setSetlists] = useState<Setlist[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [instrument, setInstrument] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [query, setQuery] = useState('');
  const [pendingDelete, setPendingDelete] = useState(false);
  const [reload, setReload] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [locked, setLocked] = useState(false);
  const selected = setlists.find((setlist) => setlist.id === selectedId) ?? setlists[0];
  const songMap = new Map(songs.map((song) => [song.id, song]));
  const entries = selected ? [...selected.setlist_songs].sort((first, second) => first.position - second.position) : [];
  const instruments = [...new Set([...songs.flatMap((song) => song.song_parts.map((part) => part.instrument)), ...sheets.filter((sheet) => sheet.song_id).map((sheet) => sheet.instrument)])].sort();
  const availableSongs = songs.filter((song) => `${song.title} ${song.artist} ${song.rhythm}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()));

  useEffect(() => {
    let active = true;
    if (!supabase) return;
    setLoading(true);
    setError('');
    void supabase.from('setlists').select('id, title, created_at, setlist_songs(song_id, position)').eq('band_id', bandId).order('created_at', { ascending: false }).then(({ data, error: loadError }) => {
      if (!active) return;
      if (loadError) setError(`Não foi possível carregar as setlists: ${loadError.message}`);
      else setSetlists((data ?? []) as Setlist[]);
      setLoading(false);
    });
    return () => { active = false; };
  }, [bandId, reload]);

  function editSetlist() {
    if (!selected || !canEdit) return;
    setDraft({ id: selected.id, title: selected.title, songIds: entries.map((entry) => entry.song_id) });
    setPendingDelete(false);
    setQuery('');
  }

  function moveSong(index: number, direction: number) {
    setDraft((current) => {
      if (!current) return current;
      const songIds = [...current.songIds];
      const destination = index + direction;
      if (destination < 0 || destination >= songIds.length) return current;
      [songIds[index], songIds[destination]] = [songIds[destination], songIds[index]];
      return { ...current, songIds };
    });
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || !canEdit || !draft || busy) return;
    setBusy(true);
    setError('');
    try {
      const { data, error: saveError } = await supabase.rpc('save_setlist', {
        target_band: bandId, target_setlist: draft.id, setlist_title: draft.title.trim(), song_ids: draft.songIds,
      });
      if (saveError) throw saveError;
      setSelectedId(data as string);
      setDraft(null);
      setReload((value) => value + 1);
    } catch (saveError) {
      setError(`Não foi possível guardar a setlist: ${saveError instanceof Error ? saveError.message : String((saveError as { message?: string }).message ?? saveError)}`);
    } finally { setBusy(false); }
  }

  async function remove() {
    if (!supabase || !canEdit || !selected || busy) return;
    setBusy(true);
    setError('');
    try {
      const { data, error: deleteError } = await supabase.from('setlists').delete().eq('id', selected.id).eq('band_id', bandId).select('id');
      if (deleteError) throw deleteError;
      if (!data?.length) throw new Error('Setlist indisponível ou sem permissão.');
      setSetlists((current) => current.filter((setlist) => setlist.id !== selected.id));
      setSelectedId('');
      setPendingDelete(false);
    } catch (deleteError) {
      setError(`Não foi possível eliminar a setlist: ${deleteError instanceof Error ? deleteError.message : String((deleteError as { message?: string }).message ?? deleteError)}`);
    } finally { setBusy(false); }
  }

  return (
    <section aria-labelledby="setlists-heading" className="mt-6 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="setlists-heading" className="flex items-center gap-2 text-lg font-medium"><ListMusic size={22} /> Setlists</h2>
        {canEdit && !draft && <button type="button" className={command} disabled={loading || busy || songsLoading} onClick={() => { setDraft({ id: null, title: '', songIds: [] }); setQuery(''); setPendingDelete(false); }}><Plus size={18} /> Nova setlist</button>}
      </div>
      {error && <div role="alert" className="mt-4 flex items-start justify-between gap-3 border-l-4 border-red-600 bg-red-50 p-4 text-sm text-red-900"><span className="min-w-0 break-words">{error}</span><button type="button" aria-label="Fechar erro de setlist" title="Fechar erro" onClick={() => setError('')}><X size={18} /></button></div>}
      {loading || songsLoading ? <p role="status" className="py-8">A carregar setlists...</p> : error && !setlists.length && !draft ? <button type="button" className={`${command} mt-4`} onClick={() => setReload((value) => value + 1)}>Tentar novamente</button> : draft ? (
        <form onSubmit={(event) => void save(event)} className="mt-4 border-y border-[#d6dfdc] py-5">
          <fieldset disabled={busy} className="min-w-0">
            <label className="flex flex-col gap-1 text-sm">Nome da setlist<input autoFocus className={`${control} w-full`} required maxLength={160} value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></label>
            <div className="mt-5 grid min-w-0 gap-6 lg:grid-cols-2">
              <section aria-label="Ordem da setlist" className="min-w-0">
                <h3 className="font-medium">Ordem <span className="text-sm text-[#52625f]">({draft.songIds.length}/200)</span></h3>
                {!draft.songIds.length && <p className="py-6 text-sm text-[#52625f]">Nenhuma música selecionada.</p>}
                <ol className="mt-2 max-h-[32rem] overflow-y-auto divide-y divide-[#d6dfdc]">
                  {draft.songIds.map((id, index) => <li key={`${id}-${index}`} className="flex items-center gap-2 py-2"><span className="w-6 shrink-0 text-sm tabular-nums text-[#52625f]">{index + 1}.</span><span className="min-w-0 flex-1 break-words text-sm">{songMap.get(id)?.title ?? 'Música indisponível'}</span><div className="flex shrink-0 gap-1"><button type="button" className={`${command} px-2`} title={`Subir música ${index + 1}`} aria-label={`Subir música ${index + 1}`} disabled={busy || index === 0} onClick={() => moveSong(index, -1)}><ArrowUp size={16} /></button><button type="button" className={`${command} px-2`} title={`Descer música ${index + 1}`} aria-label={`Descer música ${index + 1}`} disabled={busy || index === draft.songIds.length - 1} onClick={() => moveSong(index, 1)}><ArrowDown size={16} /></button><button type="button" className={`${command} px-2`} title={`Remover música ${index + 1}`} aria-label={`Remover música ${index + 1}`} onClick={() => setDraft({ ...draft, songIds: draft.songIds.filter((_, position) => position !== index) })}><X size={16} /></button></div></li>)}
                </ol>
              </section>
              <section aria-label="Adicionar músicas" className="min-w-0">
                <label className="relative block"><Search className="absolute left-3 top-3 text-[#52625f]" size={18} /><input type="search" aria-label="Pesquisar músicas para a setlist" placeholder="Pesquisar músicas" className={`${control} w-full pl-10`} value={query} onChange={(event) => setQuery(event.target.value)} /></label>
                {!availableSongs.length && <p className="py-6 text-sm text-[#52625f]">Nenhuma música encontrada.</p>}
                <ul className="mt-2 max-h-[32rem] overflow-y-auto divide-y divide-[#d6dfdc]">{availableSongs.map((song) => <li key={song.id} className="flex items-center justify-between gap-3 py-2"><div className="min-w-0 text-sm"><p className="break-words font-medium">{song.title}</p><p className="break-words text-[#52625f]">{song.artist}</p></div><button type="button" className={`${command} shrink-0`} title={`Adicionar ${song.title}`} aria-label={`Adicionar ${song.title}`} disabled={busy || draft.songIds.length >= 200} onClick={() => setDraft({ ...draft, songIds: [...draft.songIds, song.id] })}><Plus size={18} /></button></li>)}</ul>
              </section>
            </div>
            <div className="mt-5 flex flex-wrap gap-2"><button type="submit" className={`${command} font-medium`} disabled={busy || !draft.title.trim() || !draft.songIds.length}><Check size={18} />{busy ? 'A guardar...' : 'Guardar setlist'}</button><button type="button" className={command} onClick={() => setDraft(null)}><X size={18} /> Cancelar</button></div>
          </fieldset>
        </form>
      ) : !selected ? <p className="py-8 text-[#52625f]">Ainda não há setlists.</p> : <div className="mt-4 grid min-w-0 gap-6 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <ul aria-label="Setlists (mais recentes primeiro)" className="flex max-h-[60vh] min-w-0 flex-col gap-2 overflow-y-auto pr-1">
          {setlists.map((setlist) => {
            const current = setlist.id === selected.id;
            return <li key={setlist.id}><button type="button" aria-current={current ? 'true' : undefined} disabled={busy} className={`flex min-h-14 w-full items-center justify-between gap-3 rounded border px-3 py-2.5 text-left hover:border-[#182628] disabled:opacity-50 ${current ? 'border-[#182628] shadow-sm' : 'border-[#d6dfdc]'}`} style={{ background: current ? '#f1f3f3' : 'white' }} onClick={() => { setSelectedId(setlist.id); setPendingDelete(false); }}>
              <span className="min-w-0"><span className={`block break-words ${current ? 'font-semibold' : 'font-medium'}`}>{setlist.title}</span>{setlist.created_at && <time dateTime={setlist.created_at} className="block text-xs text-[#52625f]">{dateFormat.format(new Date(setlist.created_at))}</time>}</span>
              <span className="shrink-0 rounded-full bg-[#eceeee] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#52625f]">{songCount(setlist.setlist_songs.length)}</span>
            </button></li>;
          })}
        </ul>
        <div className="min-w-0">
        <div className="flex flex-wrap items-end gap-3">
          <label className="flex min-w-0 flex-1 flex-col gap-1 text-sm sm:max-w-52">Instrumento<select className={`${control} w-full`} value={instrument} onChange={(event) => setInstrument(event.target.value)}><option value="">Todos</option>{instruments.map((name) => <option key={name}>{name}</option>)}</select></label>
          {canEdit && <button type="button" className={command} title="Editar setlist" aria-label="Editar setlist" disabled={busy} onClick={editSetlist}><Pencil size={18} /></button>}
          {canEdit && <button type="button" className={command} title="Eliminar setlist" aria-label="Eliminar setlist" disabled={busy} onClick={() => setPendingDelete(true)}><Trash2 size={18} /></button>}
          <button type="button" className={`${command} font-medium`} disabled={!entries.length} onClick={() => setPlaying(true)}><Play size={18} /> Tocar setlist</button>
        </div>
        {pendingDelete && <div role="alert" className="mt-4 border-l-4 border-red-600 bg-white p-4"><p className="break-words">Eliminar "{selected.title}"? As músicas permanecem no repertório.</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" className={command} disabled={busy} onClick={() => void remove()}><Trash2 size={18} /> Eliminar</button><button type="button" className={command} disabled={busy} onClick={() => setPendingDelete(false)}>Cancelar</button></div></div>}
        <div className="mt-6 flex items-end justify-between gap-3 border-b border-[#bdcfca] pb-3"><div className="min-w-0"><h3 className="break-words text-xl font-semibold">{selected.title}</h3><p className="mt-1 text-sm text-[#52625f]">{songCount(entries.length)}</p></div><button type="button" className={`${command} shrink-0`} title="Fixar setlist no ecrã" aria-label="Fixar setlist no ecrã" disabled={!entries.length} onClick={() => setLocked(true)}><Lock size={18} /></button></div>
        {!entries.length && <p className="py-8 text-[#52625f]">Esta setlist não tem músicas.</p>}
        <ol className="divide-y divide-[#d6dfdc]">{entries.map((entry) => <li key={entry.position} className="flex gap-3 py-2.5 sm:gap-4"><span className="w-7 shrink-0 text-right tabular-nums text-[#52625f]">{entry.position}.</span><span className="min-w-0 flex-1 break-words font-medium">{songMap.get(entry.song_id)?.title ?? 'Música indisponível'}</span></li>)}</ol>
        </div>
      </div>}
      {locked && selected && <LockedSetlist title={selected.title} titles={entries.map((entry) => songMap.get(entry.song_id)?.title ?? 'Música indisponível')} onUnlock={() => setLocked(false)} />}
      {playing && selected && <Suspense fallback={<p role="status" className="py-4">A abrir modo de palco...</p>}><PerformanceReader bandId={bandId} setlistId={selected.id} title={selected.title} entries={entries.map((entry) => ({ songId: entry.song_id, position: entry.position, title: songMap.get(entry.song_id)?.title ?? 'Música indisponível' }))} songs={songs} sheets={sheets} instruments={instruments} initialInstrument={instrument} onClose={() => setPlaying(false)} /></Suspense>}
    </section>
  );
}