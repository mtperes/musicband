import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Download, FileMusic, Pencil, Plus, Search, Trash2, Upload, X } from 'lucide-react';
import { supabase } from '../utils/supabase';
import { useWorkspaceAuth } from '../hooks/useWorkspaceAuth';
import Setlists, { type RepertoireSong } from './Setlists';
import type { MusicSheet } from '../utils/musicPerformance';

type Sheet = MusicSheet;
type Song = RepertoireSong;
const bucket = 'music-sheets';
const maxSize = 20 * 1024 * 1024;
const control = 'min-h-11 rounded border border-[#bdcfca] bg-white px-3 py-2 text-sm text-[#182628] disabled:opacity-50';
const command = `${control} inline-flex items-center justify-center gap-2 hover:bg-[#e6efec]`;
const instrumentNames = ['Sax Alto', 'Trompete', 'Trombone', 'Sax Tenor'];
const partLink = 'underline decoration-[#bdcfca] underline-offset-2 hover:decoration-current disabled:opacity-50';
const stampFormat = new Intl.DateTimeFormat('pt-PT', { dateStyle: 'short', timeStyle: 'short' });
type SongDraft = { title: string; artist: string; rhythm: string; video_url: string; audio_url: string };
type PartDraft = { key: string; name: string; partName: string; sheet?: Sheet; tone: string; url: string; file?: File };
const emptySong: SongDraft = { title: '', artist: '', rhythm: '', video_url: '', audio_url: '' };
const sameInstrument = (first: string, second: string) => first.trim().toLocaleLowerCase() === second.trim().toLocaleLowerCase();
const newPart = (name = ''): PartDraft => ({ key: crypto.randomUUID(), name, partName: '', tone: '', url: '' });

async function validatePdf(file: File) {
  if (!file.name.toLowerCase().endsWith('.pdf') || (file.type && file.type !== 'application/pdf') || file.size > maxSize || file.size < 5) throw new Error(`"${file.name}": escolha um PDF até 20 MB.`);
  if (await file.slice(0, 5).text() !== '%PDF-') throw new Error(`"${file.name}" não tem um cabeçalho PDF válido.`);
}

function message(error: unknown) {
  return error instanceof Error ? error.message : 'Não foi possível concluir o pedido.';
}

function SheetAttachment({ sheet, songs, busy, onSave }: { sheet: Sheet; songs: Song[]; busy: boolean; onSave: (sheet: Sheet, songId: string, instrument: string) => Promise<void> }) {
  const [songId, setSongId] = useState(sheet.song_id ?? '');
  const [instrument, setInstrument] = useState(sheet.instrument);
  const changed = songId !== (sheet.song_id ?? '') || instrument !== sheet.instrument;
  return <form className="grid w-full min-w-0 gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]" onSubmit={(event) => { event.preventDefault(); void onSave(sheet, songId, instrument); }}>
    <label className="flex min-w-0 flex-col gap-1 text-sm">Música associada<select className={`${control} w-full min-w-0`} value={songId} disabled={busy} onChange={(event) => setSongId(event.target.value)}><option value="">Sem associação</option>{songs.map((song) => <option key={song.id} value={song.id}>{song.title}</option>)}</select></label>
    <label className="flex min-w-0 flex-col gap-1 text-sm">Instrumento do PDF<input className={`${control} w-full`} list="music-instruments" value={instrument} maxLength={100} required={Boolean(songId)} disabled={busy} onChange={(event) => setInstrument(event.target.value)} /></label>
    <button className={`${command} self-end`} type="submit" disabled={busy || !changed || Boolean(songId && !instrument.trim())}>Guardar associação</button>
  </form>;
}

function SongForm({ initial, initialParts, instrumentOptions, rhythms, busy, onSave, onCancel }: { initial?: SongDraft; initialParts: PartDraft[]; instrumentOptions: string[]; rhythms: string[]; busy: boolean; onSave: (song: SongDraft, parts: PartDraft[]) => Promise<boolean>; onCancel: () => void }) {
  const [draft, setDraft] = useState(initial ?? emptySong);
  const [parts, setParts] = useState(initialParts);
  const formRef = useRef<HTMLFormElement>(null);
  const heading = initial ? 'Editar música' : 'Adicionar música';
  useEffect(() => { formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); formRef.current?.querySelector('input')?.focus({ preventScroll: true }); }, []);
  const setPart = (key: string, change: Partial<PartDraft>) => setParts((current) => current.map((part) => part.key === key ? { ...part, ...change } : part));
  const text = (name: keyof SongDraft, label: string, extra: { required?: boolean; maxLength?: number; type?: string; list?: string; placeholder?: string } = {}) =>
    <label className="flex min-w-0 flex-col gap-1 text-sm">{label}<input className={`${control} w-full`} maxLength={extra.maxLength ?? 160} {...extra} value={draft[name]} onChange={(event) => setDraft({ ...draft, [name]: event.target.value })} /></label>;
  return <form ref={formRef} aria-label={heading} className="mt-4 scroll-mt-4 border-y border-[#d6dfdc] py-5" onSubmit={(event) => { event.preventDefault(); void onSave(draft, parts).then((saved) => { if (saved) onCancel(); }); }}>
    <h3 className="mb-4 font-medium">{initial ? `Editar “${initial.title}”` : 'Nova música'}</h3>
    <datalist id="song-rhythms">{rhythms.map((name) => <option key={name} value={name} />)}</datalist>
    <datalist id="song-instruments">{instrumentOptions.map((name) => <option key={name} value={name} />)}</datalist>
    <fieldset disabled={busy} className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {text('title', 'Título', { required: true })}
      {text('artist', 'Artista')}
      {text('rhythm', 'Ritmo (escolha ou escreva)', { list: 'song-rhythms', maxLength: 100, placeholder: 'Ex.: Samba, Frevo...' })}
      {text('video_url', 'Link do vídeo', { type: 'url', maxLength: 2000, placeholder: 'https://' })}
      {text('audio_url', 'Link do áudio (Spotify)', { type: 'url', maxLength: 2000, placeholder: 'https://' })}
    </fieldset>
    <fieldset disabled={busy} className="mt-5 min-w-0"><legend className="text-sm font-medium">Instrumentos — tom, PDF (até 20 MB) ou link</legend>
      <div className="mt-2 divide-y divide-[#e3eae8]">{parts.map((part, index) => {
        const name = part.name.trim() || `instrumento ${index + 1}`;
        return <div key={part.key} className="grid grid-cols-[minmax(0,1fr)_3.5rem_2.75rem_2.75rem] items-center gap-2 py-2 sm:grid-cols-[10rem_3.5rem_2.75rem_minmax(0,1fr)_2.75rem]">
          <input className={`${control} w-full font-medium`} aria-label={`Nome do instrumento ${index + 1}`} placeholder="Instrumento" list="song-instruments" maxLength={100} value={part.name} onChange={(event) => setPart(part.key, { name: event.target.value })} />
          <input className={`${control} w-full px-1 text-center`} aria-label={`Tom ${name}`} title="Tom (2 caracteres)" placeholder="Tom" maxLength={2} value={part.tone} onChange={(event) => setPart(part.key, { tone: event.target.value })} />
          {part.sheet ? <span className="inline-flex size-11 items-center justify-center text-[#39736b]" title={`PDF de ${name} já carregado`}><FileMusic size={20} /><span className="sr-only">PDF de {name} já carregado</span></span>
            : <label className="inline-flex size-11 cursor-pointer items-center justify-center text-[#52625f] hover:text-[#182628] has-[:disabled]:opacity-50" title={part.file ? `PDF: ${part.file.name}` : `Carregar PDF de ${name}`}>{part.file ? <Check size={20} className="text-[#39736b]" /> : <Upload size={20} />}<input className="sr-only" type="file" accept="application/pdf,.pdf" aria-label={`Carregar PDF de ${name}`} onChange={(event) => setPart(part.key, { file: event.target.files?.[0] })} /></label>}
          <button type="button" className="inline-flex size-11 items-center justify-center text-[#52625f] hover:text-red-700 disabled:opacity-40 sm:order-last" style={{ background: 'none' }} disabled={Boolean(part.sheet)} title={part.sheet ? 'Este instrumento tem um PDF carregado; remova-o no separador PDFs' : `Remover ${name}`} aria-label={`Remover ${name}`} onClick={() => setParts((current) => current.filter((item) => item.key !== part.key))}><Trash2 size={18} /></button>
          <input className={`${control} col-span-4 w-full sm:col-span-1`} type="url" maxLength={2000} aria-label={`Link do PDF de ${name}`} placeholder="Link do PDF (Google Drive)" value={part.url} onChange={(event) => setPart(part.key, { url: event.target.value })} />
          {part.file && <p className="col-span-full truncate text-xs text-[#52625f]">PDF selecionado: {part.file.name}</p>}
        </div>;
      })}</div>
      <button type="button" className={`${command} mt-2`} onClick={() => setParts((current) => [...current, newPart()])}><Plus size={18} /> Adicionar instrumento</button>
    </fieldset>
    <div className="mt-5 flex flex-wrap gap-2"><button type="submit" className={`${command} font-medium`} disabled={busy || !draft.title.trim()}><Check size={18} />{busy ? 'A guardar...' : 'Guardar música'}</button><button type="button" className={command} disabled={busy} onClick={onCancel}><X size={18} /> Cancelar</button></div>
  </form>;
}

export default function MusicLibrary() {
  const { session, memberships: allMemberships } = useWorkspaceAuth();
  const memberships = allMemberships.filter((member) => member.roles.some((role) => ['owner', 'admin', 'musician', 'viewer'].includes(role)));
  const isAdmin = allMemberships.some((member) => member.roles.some((role) => ['owner', 'admin'].includes(role)));
  const [loading, setLoading] = useState(false);
  const [bandId, setBandId] = useState(memberships[0]?.band_id ?? '');
  const [sheets, setSheets] = useState<Sheet[]>([]);
  const [songs, setSongs] = useState<Song[]>([]);
  const [songsLoading, setSongsLoading] = useState(true);
  const [musicView, setMusicView] = useState<'setlists' | 'repertoire' | 'sheets'>('setlists');
  const [songQuery, setSongQuery] = useState('');
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const [viewer, setViewer] = useState<{ sheet: Sheet; url: string } | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Sheet | null>(null);
  const [title, setTitle] = useState('');
  const [instrument, setInstrument] = useState('');
  const [songId, setSongId] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [songEditor, setSongEditor] = useState<'new' | Song | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const viewerRef = useRef<HTMLElement>(null);
  const operation = useRef(0);
  const member = memberships.find((item) => item.band_id === bandId);
  const canRead = Boolean(member);
  const canEdit = member?.roles.some((role) => ['owner', 'admin', 'musician'].includes(role)) ?? false;
  const visibleSheets = sheets.filter((sheet) => `${sheet.title} ${sheet.instrument} ${sheet.file_name}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
  const rhythms = [...new Set(songs.map((song) => song.rhythm.trim()).filter(Boolean))].sort((first, second) => first.localeCompare(second, 'pt'));
  const visibleSongs = songs.filter((song) => `${song.rhythm} ${song.title} ${song.artist} ${song.updated_by_name ?? ''}`.toLocaleLowerCase().includes(songQuery.toLocaleLowerCase()));
  const instrumentOptions = [...instrumentNames, ...[...songs.flatMap((song) => song.song_parts.map((part) => part.instrument)), ...sheets.map((sheet) => sheet.instrument.trim())].filter((name, index, all) => name && !instrumentNames.some((known) => sameInstrument(known, name)) && all.findIndex((other) => sameInstrument(other, name)) === index).sort((first, second) => first.localeCompare(second, 'pt'))];
  const songParts = (song: Song): PartDraft[] => {
    const songSheets = sheets.filter((sheet) => sheet.song_id === song.id);
    const names = [...song.song_parts.map((part) => part.instrument), ...songSheets.map((sheet) => sheet.instrument.trim())].filter((name, index, all) => all.findIndex((other) => sameInstrument(other, name)) === index);
    if (!names.length) return instrumentNames.map((name) => newPart(name));
    return names.map((name) => {
      const part = song.song_parts.find((item) => sameInstrument(item.instrument, name));
      return { ...newPart(name), partName: part?.instrument ?? '', sheet: songSheets.find((sheet) => sameInstrument(sheet.instrument, name)), tone: part?.tone ?? '', url: part?.url ?? '' };
    });
  };

  useEffect(() => { if (viewer) viewerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, [viewer]);

  useEffect(() => {
    let active = true;
    operation.current += 1;
    setSheets([]);
    setSongs([]);
    setViewer(null);
    setPendingDelete(null);
    if (!supabase || !bandId || !canRead) return;
    setLoading(true);
    setSongsLoading(true);
    void supabase.from('music_sheets').select('*').eq('band_id', bandId).order('title').then(({ data, error: loadError }) => {
      if (!active) return;
      if (loadError) setError(`Não foi possível carregar as partituras: ${loadError.message}`);
      setSheets((data ?? []) as Sheet[]);
      setLoading(false);
    });
    void supabase.from('songs').select('*, song_parts(instrument, url, tone)').eq('band_id', bandId).order('sort_order').then(({ data, error: songError }) => {
      if (!active) return;
      if (songError) setError(`Não foi possível carregar o repertório: ${songError.message}`);
      setSongs((data ?? []) as Song[]);
      setSongsLoading(false);
    });
    return () => { active = false; };
  }, [bandId, canRead, refresh]);

  async function storeSheet(pdf: File, sheetTitle: string, sheetInstrument: string, sheetSong: string) {
    if (!supabase || !session) throw new Error('Sessão indisponível.');
    await validatePdf(pdf);
    const id = crypto.randomUUID();
    const path = `${bandId}/${id}.pdf`;
    const { error: uploadError } = await supabase.storage.from(bucket).upload(path, pdf, { contentType: 'application/pdf', upsert: false });
    if (uploadError) throw uploadError;
    const { error: saveError } = await supabase.from('music_sheets').insert({ id, band_id: bandId, song_id: sheetSong || null, title: sheetTitle, instrument: sheetInstrument, file_name: pdf.name, file_size: pdf.size, storage_path: path, uploaded_by: session.user.id });
    if (saveError) {
      const { error: cleanupError } = await supabase.storage.from(bucket).remove([path]);
      if (cleanupError) throw new Error(`${saveError.message} O ficheiro ficou no armazenamento; peça a um administrador para o remover.`);
      throw saveError;
    }
  }

  async function saveSong(values: SongDraft, partDrafts: PartDraft[]) {
    if (!supabase || !session || !canEdit || busy || !songEditor) return false;
    const editing = songEditor === 'new' ? null : songEditor;
    setBusy(true);
    setError('');
    try {
      const song = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value.trim()])) as SongDraft;
      const parts = partDrafts.map((part) => ({ ...part, instrument: part.name.trim(), tone: part.tone.trim(), url: part.url.trim() }))
        .filter((part) => part.instrument || part.tone || part.url || part.file || part.sheet || part.partName);
      if (!song.title) throw new Error('Indique o título da música.');
      if (parts.some((part) => !part.instrument)) throw new Error('Indique o nome de todos os instrumentos.');
      if (parts.some((part, index) => parts.findIndex((other) => sameInstrument(other.instrument, part.instrument)) !== index)) throw new Error('Há instrumentos repetidos.');
      if ([song.video_url, song.audio_url, ...parts.map((part) => part.url)].some((url) => url && !/^https:\/\//i.test(url))) throw new Error('Os links devem começar por https://.');
      for (const part of parts) if (part.file) await validatePdf(part.file);
      const sortOrder = songs.reduce((highest, item) => Math.max(highest, item.sort_order ?? 0), 0) + 1;
      const { data, error: saveError } = editing
        ? await supabase.from('songs').update(song).eq('id', editing.id).eq('band_id', bandId).select('id').single()
        : await supabase.from('songs').insert({ band_id: bandId, sort_order: sortOrder, ...song }).select('id').single();
      if (saveError) throw new Error(saveError.code === '23505' ? 'Já existe uma música com este título.' : saveError.code === 'PGRST116' ? 'Música indisponível ou sem permissão para editar.' : saveError.message);
      const savedId = (data as { id: string }).id;
      const kept = parts.filter((part) => part.tone || part.url).map(({ instrument, tone, url }) => ({ song_id: savedId, instrument, tone, url }));
      const cleared = editing ? editing.song_parts.map((part) => part.instrument).filter((name) => !kept.some((part) => part.instrument === name)) : [];
      const failed: string[] = [];
      if (kept.length) {
        const { error: partError } = await supabase.from('song_parts').upsert(kept, { onConflict: 'song_id,instrument' });
        if (partError) failed.push(`tons/links: ${partError.message}`);
      }
      if (cleared.length && !failed.length) {
        const { error: clearError } = await supabase.from('song_parts').delete().eq('song_id', savedId).in('instrument', cleared);
        if (clearError) failed.push(`limpar tons/links: ${clearError.message}`);
      }
      for (const part of parts) {
        if (!part.sheet || part.sheet.instrument === part.instrument) continue;
        const { error: renameError } = await supabase.from('music_sheets').update({ instrument: part.instrument }).eq('id', part.sheet.id).eq('band_id', bandId);
        if (renameError) failed.push(`renomear PDF de ${part.sheet.instrument}: ${renameError.message}`);
      }
      for (const part of parts) {
        if (!part.file) continue;
        try { await storeSheet(part.file, song.title, part.instrument, savedId); } catch (sheetError) { failed.push(`${part.instrument}: ${message(sheetError)}`); }
      }
      if (failed.length) setError(`Música guardada, mas houve falhas — ${failed.join('; ')}`);
      setRefresh((value) => value + 1);
      return true;
    } catch (songError) { setError(message(songError)); return false; }
    finally { setBusy(false); }
  }

  async function upload(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || !session || !file || !canEdit || busy) return;
    setBusy(true);
    setError('');
    const currentOperation = operation.current;
    try {
      if (!title.trim() || title.trim().length > 160 || instrument.trim().length > 100) throw new Error('Verifique o título e o instrumento.');
      if (songId && !instrument.trim()) throw new Error('Escolha o instrumento da partitura.');
      await storeSheet(file, title.trim(), instrument.trim(), songId);
      if (currentOperation === operation.current) {
        setTitle(''); setInstrument(''); setSongId(''); setFile(null);
        if (inputRef.current) inputRef.current.value = '';
        setRefresh((value) => value + 1);
      }
    } catch (uploadError) { setError(message(uploadError)); }
    finally { setBusy(false); }
  }

  async function openSheet(sheet: Sheet, download = false) {
    if (!supabase || busy) return;
    setBusy(true);
    setError('');
    const currentOperation = operation.current;
    const { data, error: openError } = await supabase.storage.from(bucket).createSignedUrl(sheet.storage_path, 300, download ? { download: sheet.file_name } : undefined);
    if (currentOperation === operation.current) {
      if (openError) setError(openError.message);
      else if (download) {
        const anchor = document.createElement('a');
        anchor.href = data.signedUrl;
        anchor.rel = 'noopener noreferrer';
        anchor.click();
      } else setViewer({ sheet, url: data.signedUrl });
    }
    setBusy(false);
  }

  async function attachSheet(sheet: Sheet, targetSong: string, targetInstrument: string) {
    if (!supabase || !canEdit || busy) return;
    setBusy(true);
    setError('');
    const currentOperation = operation.current;
    try {
      const { data, error: attachError } = await supabase.from('music_sheets')
        .update({ song_id: targetSong || null, instrument: targetInstrument.trim() })
        .eq('id', sheet.id).eq('band_id', bandId).select('*').single();
      if (attachError) throw new Error(attachError.code === '23505' ? 'Esta música já tem um PDF para esse instrumento. Desassocie o anterior antes de o substituir.' : attachError.message);
      if (currentOperation === operation.current) setSheets((current) => current.map((item) => item.id === sheet.id ? data as Sheet : item));
    } catch (attachError) { if (currentOperation === operation.current) setError(message(attachError)); }
    finally { setBusy(false); }
  }

  async function removeSheet() {
    if (!supabase || !canEdit || !pendingDelete || busy) return;
    setBusy(true);
    setError('');
    try {
      const { error: storageError } = await supabase.storage.from(bucket).remove([pendingDelete.storage_path]);
      if (storageError) throw storageError;
      const { error: deleteError } = await supabase.from('music_sheets').delete().eq('id', pendingDelete.id).eq('band_id', pendingDelete.band_id);
      if (deleteError) throw new Error(`${deleteError.message} O PDF foi removido; tente novamente para remover o registo.`);
      setPendingDelete(null);
      setRefresh((value) => value + 1);
    } catch (deleteError) { setError(message(deleteError)); }
    finally { setBusy(false); }
  }

  return (
    <section aria-labelledby="music-heading" className="[&_button]:cursor-pointer [&_button:disabled]:cursor-wait [&_input]:max-w-full">
      {error && <div role="alert" className="mt-5 flex items-start justify-between gap-3 border-l-4 border-red-600 bg-red-50 p-4 text-sm text-red-900"><span className="min-w-0 break-words">{error}</span><button type="button" aria-label="Fechar erro" title="Fechar erro" onClick={() => setError('')}><X size={18} /></button></div>}
      {!supabase ? <p role="status" className="mt-8">Supabase indisponível. Configure o URL e a chave pública e reinicie o servidor.</p>
        : loading ? <p role="status" className="mt-8">A carregar...</p>
        : !memberships.length ? <p role="status" className="mt-8">A sua conta ainda não tem acesso a uma banda. Contacte o administrador.</p>
        : <>
          {isAdmin && <label className="mt-6 flex max-w-sm flex-col gap-1 text-sm">Banda<select className={control} value={bandId} disabled={busy} onChange={(event) => setBandId(event.target.value)}>{memberships.map((item) => <option key={item.band_id} value={item.band_id}>{item.bands?.name ?? item.band_id}</option>)}</select></label>}
          {!canRead ? <p role="status" className="mt-8">Não tem permissão para aceder às partituras desta banda.</p> : <>
            <div aria-label="Biblioteca musical" className="mt-6 flex flex-wrap gap-1 border-b border-[#bdcfca] pb-2">
              {([{ id: 'setlists', label: 'Setlists' }, { id: 'repertoire', label: 'Repertório' }, { id: 'sheets', label: 'PDFs' }] as const).map((view) => <button key={view.id} type="button" aria-pressed={musicView === view.id} aria-controls={`music-${view.id}`} className={`${command} ${musicView === view.id ? 'bg-[#dcece7] font-semibold' : ''}`} onClick={() => setMusicView(view.id)}>{view.label}</button>)}
            </div>
            <div id="music-setlists" hidden={musicView !== 'setlists'}><Setlists key={`${bandId}-${canEdit}`} bandId={bandId} songs={songs} sheets={sheets} songsLoading={songsLoading} canEdit={canEdit} /></div>
            <div id="music-repertoire" hidden={musicView !== 'repertoire'}>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4"><h2 className="text-lg font-medium">Repertório <span className="text-sm text-[#52625f]">({songs.length})</span></h2><div className="flex w-full flex-wrap gap-2 sm:w-auto">{canEdit && !songEditor && <button type="button" className={command} disabled={busy || songsLoading} onClick={() => setSongEditor('new')}><Plus size={18} /> Adicionar música</button>}<label className="relative w-full sm:w-72"><Search className="absolute left-3 top-3 text-[#52625f]" size={18} /><input type="search" aria-label="Pesquisar repertório" placeholder="Pesquisar repertório" className={`${control} w-full pl-10`} value={songQuery} onChange={(event) => setSongQuery(event.target.value)} /></label></div></div>
            {canEdit && songEditor && <SongForm key={songEditor === 'new' ? 'new' : songEditor.id} initial={songEditor === 'new' ? undefined : { title: songEditor.title, artist: songEditor.artist, rhythm: songEditor.rhythm, video_url: songEditor.video_url, audio_url: songEditor.audio_url }} initialParts={songEditor === 'new' ? instrumentNames.map((name) => newPart(name)) : songParts(songEditor)} instrumentOptions={instrumentOptions} rhythms={rhythms} busy={busy} onSave={saveSong} onCancel={() => setSongEditor(null)} />}
            <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[48rem] text-left text-sm"><thead><tr className="border-b border-[#bdcfca] text-[#52625f]">{canEdit && <th className="w-8 py-2"><span className="sr-only">Editar</span></th>}<th className="py-2 pr-3">Música</th><th className="py-2 pr-3">Ritmo</th><th className="py-2 pr-3">Partituras</th><th className="py-2 pr-3">Ouvir</th><th className="py-2">Carregado por</th></tr></thead><tbody>{visibleSongs.map((song) => {
              const songSheets = sheets.filter((sheet) => sheet.song_id === song.id);
              const names = [...new Set([...instrumentNames, ...[...songSheets.map((sheet) => sheet.instrument.trim()), ...song.song_parts.map((part) => part.instrument)].filter((name) => !instrumentNames.some((known) => sameInstrument(known, name)))])];
              const parts = names.map((name) => ({ name, sheet: songSheets.find((sheet) => sameInstrument(sheet.instrument, name)), part: song.song_parts.find((part) => sameInstrument(part.instrument, name)) })).filter((item) => item.sheet || item.part);
              return <tr key={song.id} className="border-b border-[#d6dfdc] align-top">{canEdit && <td className="py-1.5"><button type="button" className="inline-flex size-8 items-center justify-center text-[#52625f] hover:text-[#182628] disabled:opacity-50" style={{ background: 'none' }} disabled={busy} title={`Editar ${song.title}`} aria-label={`Editar ${song.title}`} onClick={() => setSongEditor(song)}><Pencil size={16} /></button></td>}<td className="py-2 pr-3"><span className="font-medium">{song.title}</span>{song.artist && <span className="block text-[#52625f]">{song.artist}</span>}</td><td className="py-2 pr-3">{song.rhythm}</td><td className="py-2 pr-3"><span className="flex flex-wrap gap-x-4 gap-y-1">{parts.map(({ name, sheet, part }) => <span key={name} className="inline-flex items-baseline gap-1.5 whitespace-nowrap">{sheet ? <button type="button" className={partLink} disabled={busy} title={`Abrir PDF: ${song.title} — ${name}`} aria-label={`Abrir PDF ${name} de ${song.title}`} onClick={() => void openSheet(sheet)}>{name}</button> : part?.url ? <a className={partLink} href={part.url} target="_blank" rel="noopener noreferrer" title={`Abrir link: ${song.title} — ${name}`}>{name}</a> : <span>{name}</span>}{part?.tone && <span className="text-xs font-semibold text-[#52625f]" title={`Tom ${name}`}>{part.tone}</span>}</span>)}</span></td><td className="py-2 pr-3"><span className="flex flex-wrap gap-x-3">{song.video_url && <a className="underline" href={song.video_url} target="_blank" rel="noopener noreferrer">Vídeo</a>}{song.audio_url && <a className="underline" href={song.audio_url} target="_blank" rel="noopener noreferrer">Spotify</a>}</span></td><td className="py-2 text-xs text-[#52625f]">{song.updated_by_name && song.updated_at ? <><span className="block font-medium text-[#182628]">{song.updated_by_name}</span><time dateTime={song.updated_at}>{stampFormat.format(new Date(song.updated_at))}</time></> : <span>Importação inicial</span>}</td></tr>;
            })}</tbody></table></div>
            </div>
            <div id="music-sheets" hidden={musicView !== 'sheets'}>
            {canEdit && <form onSubmit={(event) => void upload(event)} className="mt-8 border-y border-[#d6dfdc] py-6">
              <h2 className="mb-4 text-lg font-medium">Adicionar partitura</h2>
              <datalist id="music-instruments">{instrumentOptions.map((name) => <option key={name} value={name} />)}</datalist>
              <fieldset disabled={busy} className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <label className="flex min-w-0 flex-col gap-1 text-sm">Música<select className={`${control} w-full min-w-0`} value={songId} onChange={(event) => { setSongId(event.target.value); if (!title.trim()) setTitle(songs.find((song) => song.id === event.target.value)?.title ?? ''); }}><option value="">Sem associação</option>{songs.map((song) => <option key={song.id} value={song.id}>{song.title}</option>)}</select></label>
                <label className="flex min-w-0 flex-col gap-1 text-sm">Título<input className={control} value={title} onChange={(event) => setTitle(event.target.value)} required maxLength={160} /></label>
                <label className="flex min-w-0 flex-col gap-1 text-sm">Instrumento<input className={control} list="music-instruments" value={instrument} onChange={(event) => setInstrument(event.target.value)} required={Boolean(songId)} maxLength={100} /></label>
                <label className="flex min-w-0 flex-col gap-1 text-sm">PDF (até 20 MB)<input ref={inputRef} className={`${control} w-full file:mr-2 file:cursor-pointer`} type="file" accept="application/pdf,.pdf" required onChange={(event) => setFile(event.target.files?.[0] ?? null)} /></label>
                <button className={`${command} self-end`} type="submit" disabled={busy || !file || !title.trim()}><Upload size={18} /> Carregar</button>
              </fieldset>
            </form>}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4"><h2 className="text-lg font-medium">Biblioteca <span className="text-sm text-[#52625f]">({sheets.length})</span></h2><label className="relative w-full sm:w-72"><Search className="absolute left-3 top-3 text-[#52625f]" size={18} /><input type="search" aria-label="Pesquisar partituras" placeholder="Pesquisar partituras" className={`${control} w-full pl-10`} value={query} onChange={(event) => setQuery(event.target.value)} /></label></div>
            {!visibleSheets.length ? <p className="py-10 text-[#52625f]">{query ? 'Nenhuma partitura encontrada.' : 'Ainda não há partituras.'}</p> : <ul className="mt-4 divide-y divide-[#d6dfdc]">{visibleSheets.map((sheet) => <li key={sheet.id} className="flex flex-wrap items-center justify-between gap-4 py-4"><div className="flex min-w-0 flex-1 items-center gap-3"><FileMusic size={28} className="shrink-0 text-[#39736b]" /><div className="min-w-0"><button type="button" className="break-words text-left font-medium underline-offset-4 hover:underline" onClick={() => void openSheet(sheet)} disabled={busy}>{sheet.title}</button><p className="break-words text-sm text-[#52625f]">{sheet.instrument || 'Geral'} · {(sheet.file_size / 1024 / 1024).toFixed(1)} MB</p></div></div><div className="flex shrink-0 gap-2"><button type="button" className={command} disabled={busy} title={`Descarregar ${sheet.title}`} aria-label={`Descarregar ${sheet.title}`} onClick={() => void openSheet(sheet, true)}><Download size={18} /></button>{canEdit && <button type="button" className={command} disabled={busy} title={`Eliminar ${sheet.title}`} aria-label={`Eliminar ${sheet.title}`} onClick={() => setPendingDelete(sheet)}><Trash2 size={18} /></button>}</div></li>)}</ul>}
            {canEdit && <section aria-label="Associar PDFs a músicas" className="mt-6 space-y-5">{visibleSheets.map((sheet) => <div key={`${sheet.id}-${sheet.song_id}-${sheet.instrument}`} className="border-t border-[#d6dfdc] pt-4"><h3 className="mb-2 break-words font-medium">{sheet.title}</h3><SheetAttachment sheet={sheet} songs={songs} busy={busy} onSave={attachSheet} /></div>)}</section>}
            {pendingDelete && <div role="alert" className="mt-5 border-l-4 border-red-600 bg-white p-4"><p className="break-words">Eliminar "{pendingDelete.title}" definitivamente?</p><div className="mt-3 flex flex-wrap gap-2"><button type="button" className={command} disabled={busy} onClick={() => void removeSheet()}><Trash2 size={18} /> Eliminar</button><button type="button" className={command} disabled={busy} onClick={() => setPendingDelete(null)}>Cancelar</button></div></div>}
            </div>
            {viewer && musicView !== 'setlists' && <section ref={viewerRef} aria-label={`PDF: ${viewer.sheet.title}`} className="mt-8 scroll-mt-4 border-t border-[#d6dfdc] pt-4"><div className="mb-3 flex items-center justify-between gap-3"><h2 className="min-w-0 break-words text-lg font-medium">{viewer.sheet.title} <span className="ml-1 align-middle text-sm text-[#52625f]">{viewer.sheet.instrument || 'Geral'}</span></h2><button type="button" className={command} title="Fechar PDF" aria-label="Fechar PDF" onClick={() => setViewer(null)}><X size={18} /></button></div><object data={viewer.url} type="application/pdf" aria-label={viewer.sheet.title} className="h-[70dvh] min-h-80 w-full bg-white"><p className="p-4">Pré-visualização indisponível. <a className="underline" href={viewer.url} target="_blank" rel="noopener noreferrer">Abrir PDF</a></p></object><button type="button" className={`${command} mt-3`} disabled={busy} onClick={() => void openSheet(viewer.sheet)}>Reabrir PDF</button></section>}
          </>}
        </>}
    </section>
  );
}