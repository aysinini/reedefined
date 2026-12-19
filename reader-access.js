// Each entry point uses the same server-selected issue and the public,
// moderated view. No remembered flag, URL parameter or preview grants access.
window.ReaderAccess = (() => {
  const blocked = state => ({state, ready:false, articles:[]});
  const summary = 'id,user_id,updated_at';
  const fields = summary + ',title,tagline,body,photos,products,videos,category,translations,profiles';
  const pageSize = 100;
  const batchSize = 40;

  async function rows(query) {
    const {data, error} = await query;
    if (error || !Array.isArray(data)) throw new Error('Issue lookup failed');
    return data;
  }

  async function read(sb, {full=false, fresh=false} = {}) {
    try {
      const {data:{session}, error} = await sb.auth.getSession();
      if (error || !session?.user?.id) return blocked('signedOut');
      const uid = session.user.id;
      const edition = await loadPublicationCalendar(sb);
      if (!edition) return blocked('unavailable');
      // The page calendar is memoized. When a tab spans a publication date,
      // rebuild its labels and content together from the new server calendar.
      if (fresh) {
        const calendar = await rows(sb.from('publication_calendar')
          .select('issue,launch,released').order('launch'));
        const current = selectEdition(calendar);
        if (!current) return blocked('unavailable');
        if (current.issue !== edition.issue || current.released !== edition.released ||
            current.launch !== edition.launch) return blocked('changed');
      }
      if (edition.released !== true) return blocked('before');

      const authors = new Set();
      for (let start=0;;start+=pageSize) {
        const follows = await rows(sb.from('follows').select('contributor_id')
          .eq('user_id',uid).order('contributor_id').range(start,start+pageSize-1));
        for (const {contributor_id:id} of follows) if (id && id !== uid) authors.add(id);
        if (follows.length < pageSize) break;
      }
      if (!authors.size) return blocked('follow');

      // Keep requests within URL limits even for large follow lists.
      const ids = [...authors];
      const articles = [];
      for (let i=0;i<ids.length;i+=batchSize) {
        const batch = ids.slice(i,i+batchSize);
        for (let start=0;;start+=pageSize) {
          const columns = await rows(issueColumns(sb,full ? fields : summary)
            .eq('is_editors_letter',false).in('user_id',batch)
            .order('updated_at',{ascending:false}).order('id').range(start,start+pageSize-1));
          articles.push(...columns.filter(a => a.id != null && authors.has(a.user_id)));
          if (columns.length < pageSize) break;
        }
      }
      if (!articles.length) return blocked('waiting');
      const latest = await sb.auth.getSession();
      if (latest.error || latest.data?.session?.user?.id !== uid) return blocked('signedOut');
      articles.sort((a,b) => String(b.updated_at).localeCompare(String(a.updated_at)) || Number(a.id)-Number(b.id));
      const version = JSON.stringify([uid,edition.issue,articles.map(a => [a.id,a.user_id,a.updated_at])]);
      return {state:'ready', ready:true, articles, uid, full, version, issue:String(edition.issue)};
    } catch {
      return blocked('unavailable');
    }
  }

  // Refresh visible pages after changing follows, navigating back or returning
  // from another tab. Ignore older requests that finish after a newer check.
  function watch(sb, show, {poll=false, full=false} = {}) {
    let generation = 0, pending = false;
    async function refresh() {
      const fresh = generation > 0;
      const ticket = ++generation;
      pending = true;
      const result = await read(sb,{fresh,full:full && !fresh});
      if (ticket !== generation) return;
      pending = false;
      if (result.state === 'changed') { location.reload(); return; }
      show(result);
    }
    const resume = () => { if (!document.hidden && !pending) refresh(); };
    document.addEventListener('visibilitychange',resume);
    window.addEventListener('pagehide', () => { generation++; pending = false; });
    window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
    sb.auth.onAuthStateChange((event,session) => {
      if (event === 'SIGNED_OUT' || event === 'SIGNED_IN' && session?.user?.id && !pending) {
        if (event === 'SIGNED_OUT') {
          generation++;
          pending = false;
          show(blocked('signedOut'));
        } else setTimeout(resume,0);
      }
    });
    if (poll) setInterval(resume,120000);
    refresh();
    return refresh;
  }

  return {read, watch};
})();
