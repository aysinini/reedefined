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

  async function followed(sb,uid){
    const authors = new Set();
    for (let start=0;;start+=pageSize) {
      const follows = await rows(sb.from('follows').select('contributor_id')
        .eq('user_id',uid).order('contributor_id').range(start,start+pageSize-1));
      for (const {contributor_id:id} of follows) if (id && id !== uid) authors.add(id);
      if (follows.length < pageSize) break;
    }
    return authors;
  }

  // Back issues use the same current follows and moderated publication view as the reader.
  async function library(sb, uid) {
    const current = await loadPublicationCalendar(sb);
    if (!current?.released || !uid) return [];
    const past = publicationCalendar.filter(row => row.released === true && row.launch < current.launch).reverse();
    if (!past.length) return [];
    const writers = [...await followed(sb,uid)];
    const byIssue = new Map();
    for(let i=0;i<writers.length;i+=batchSize){
      const ids = writers.slice(i,i+batchSize);
      for(let j=0;j<past.length;j+=batchSize){
        const issues = past.slice(j,j+batchSize).map(row=>String(row.issue));
        for(let start=0;;start+=pageSize){
          const batch = await rows(sb.from('published_contributions')
            .select('id,user_id,issue,title,updated_at')
            .eq('is_editors_letter',false).in('issue',issues).in('user_id',ids)
            .order('updated_at',{ascending:false}).order('id').range(start,start+pageSize-1));
          for(const row of batch){
            const key = String(row.issue);
            if(row.id==null || !ids.includes(row.user_id) || !issues.includes(key)) continue;
            const lead=byIssue.get(key);
            if(!lead || row.updated_at>lead.updated_at ||
               (row.updated_at===lead.updated_at && Number(row.id)<Number(lead.id))) byIssue.set(key,row);
          }
          if(batch.length<pageSize) break;
        }
      }
    }
    const check = await sb.auth.getSession();
    if(check.error || check.data?.session?.user?.id !== uid) return [];
    return past.filter(row=>byIssue.has(String(row.issue))).map(row=>({
      issue:String(row.issue), launch:row.launch, lead:byIssue.get(String(row.issue))
    }));
  }

  // Both Newsstand and the flip book must agree about playability for this language.
  async function puzzle(sb, issue, lang) {
    try {
      if(!ISSUE.released || String(issue)!==String(ISSUE_NUMBER)) return null;
      const {data,error} = await sb.from('puzzles').select('grid_data, clues')
        .eq('issue_number',Number(issue)).eq('lang',lang).maybeSingle();
      if(error || !data) return null;
      const {width,height,cells}=data.grid_data || {};
      const {across,down}=data.clues || {};
      if(!Number.isInteger(width) || !Number.isInteger(height) || width<1 || height<1 ||
        !Array.isArray(cells) || cells.length!==height || !cells.every(row =>
          Array.isArray(row) && row.length===width && row.every(cell => cell &&
            (cell.blocked===true || (typeof cell.letter==='string' && cell.letter.length>0))))) return null;
      if(!Array.isArray(across) || !Array.isArray(down) || (!across.length && !down.length)) return null;
      const playable=(word,vertical)=>{
        if(!word || !Number.isInteger(word.length) || word.length<1 ||
           !Number.isInteger(word.row) || !Number.isInteger(word.col) ||
           !Number.isInteger(word.number) || typeof word.clue!=='string' || !word.clue.trim() ||
           typeof word.answer!=='string' || !word.answer.trim()) return false;
        for(let n=0;n<word.length;n++){
          const cell=cells[word.row+(vertical?n:0)]?.[word.col+(vertical?0:n)];
          if(!cell || cell.blocked) return false;
        }
        return true;
      };
      if(!across.every(w=>playable(w,false)) || !down.every(w=>playable(w,true))) return null;
      return {width,height,cells,across,down};
    } catch { return null; }
  }

  // A location is a hint, never permission to load an article.
  function positionKey(uid,issue){
    return 'rd-position-v1:'+uid+':'+issue;
  }
  function position(uid,issue){
    if(!uid || !issue) return null;
    try {
      const row = JSON.parse(window.REEDEFINED_AUTH_STORAGE.getItem(positionKey(uid,issue)));
      if(!row || typeof row.key!=='string' || !Number.isFinite(row.ratio) || row.ratio<0 || row.ratio>1) return null;
      return row;
    } catch { return null; }
  }
  function remember(uid,issue,key,ratio=0){
    if(!uid || !issue || !key || !Number.isFinite(ratio)) return;
    try {
      window.REEDEFINED_AUTH_STORAGE.setItem(positionKey(uid,issue),
        JSON.stringify({key,ratio:Math.max(0,Math.min(1,ratio))}));
    } catch {}
  }
  function clearPosition(uid,issue){
    try { window.REEDEFINED_AUTH_STORAGE.removeItem(positionKey(uid,issue)); } catch {}
  }


  async function read(sb, {full=false, fresh=false, issue=null} = {}) {
    try {
      const {data:{session}, error} = await sb.auth.getSession();
      if (error || !session?.user?.id) return blocked('signedOut');
      const uid = session.user.id;
      const edition = await loadPublicationCalendar(sb,false,issue);
      if (issue!==null && (!edition?.released || String(edition.issue)!==String(issue))) return blocked('unavailable');
      if (!edition) return blocked('unavailable');
      // The page calendar is memoized. When a tab spans a publication date,
      // rebuild its labels and content together from the new server calendar.
      if (fresh) {
        const calendar = await rows(sb.from('publication_calendar')
          .select('issue,launch,released').order('launch'));
        const current = issue===null ? selectEdition(calendar) :
          calendar.find(row => row.released===true && String(row.issue)===String(issue));
        if (!current) return blocked('unavailable');
        if (current.issue !== edition.issue || current.released !== edition.released ||
            current.launch !== edition.launch) return blocked('changed');
      }
      if (edition.released !== true) return blocked('before');

      const authors = await followed(sb,uid);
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
  function watch(sb, show, {poll=false, full=false, issue=null} = {}) {
    let generation = 0, pending = false;
    async function refresh() {
      const fresh = generation > 0;
      const ticket = ++generation;
      pending = true;
      const result = await read(sb,{fresh,full:full && !fresh,issue});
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

  return {read, watch, library, puzzle, position, remember, clearPosition};
})();
