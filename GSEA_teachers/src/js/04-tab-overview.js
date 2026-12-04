/* --- WEEKLY_NOTICEBOARD_DATA_START --- */
const WEEKLY_NOTICEBOARD_DATA = {
  "upNext": {
    "week": "Week 47 • Notice",
    "tag": "Teaching Note",
    "headline": "Oral Fluency & FE1 Mock Evaluations",
    "statement": "Week 47: Oral fluency practice and FE1 mock evaluations."
  },
  "articles": [
    {
      "source": "BBC NEWS",
      "sourceBg": "bg-[#bb1919]",
      "category": "Aviation Safety (AT)",
      "tag": "News Article",
      "title": "Spate of Bomb Threats Poses Serious Challenge to Airline Industry",
      "summary": "After a week of disruption, airlines are facing both safety and financial concerns as civil aviation authorities respond to wave of disruptions.",
      "url": "https://www.bbc.com/news/articles/cv8ezz9yn6pyo"
    },
    {
      "source": "BBC TRAVEL",
      "sourceBg": "bg-[#004f71]",
      "category": "Tourism & Leisure (AG)",
      "tag": "Travel Feature",
      "title": "Top Five 'Chippies' in London",
      "summary": "An undercover reviewer rates traditional UK fish and chip shops, highlighting five classic London spots preserving culinary heritage.",
      "url": "https://www.bbc.com/travel/article/20261106-where-to-get-the-best-fish-and-chips-in-london"
    },
    {
      "source": "BBC NEWS",
      "sourceBg": "bg-[#bb1919]",
      "category": "Flight Operations (AT)",
      "tag": "Video Report",
      "title": "Plane tail appears to strike runway during Heathrow landing",
      "summary": "BBC video footage captures a commercial aircraft appearing to suffer a tail strike during landing at London Heathrow, ideal for discussing approach stability and landing phraseology.",
      "url": "https://www.bbc.com/news/videos/cm2klx1y0gqxo"
    }
  ],
  "films": [
    {
      "badge": "🇫🇷 FRENCH CINEMA",
      "title": "Le Corset (Iron Boy) (2026)",
      "credits": "Dir. Louis Clichy • Beauce, France",
      "desc": "An 11-year-old boy in rural Beauce navigates scoliosis and medical isolation, finding his voice and connection through music.",
      "url": "https://www.imdb.com/title/tt36639956/"
    },
    {
      "badge": "🇬🇧 BRITISH / AMERICAN CINEMA",
      "title": "Wild Horse Nine (2026)",
      "credits": "Dir. Martin McDonagh • Starring John Malkovich & Sam Rockwell",
      "desc": "A dark comedy crime thriller following an eccentric ensemble facing escalating tensions in a high-stakes standoff.",
      "url": "https://www.imdb.com/title/tt15799564/"
    },
    {
      "badge": "🇫🇷🇮🇹 FRENCH / ITALIAN CINEMA",
      "title": "La Gradiva (2026)",
      "credits": "Dir. Marine Atlan • Starring Antonia Buresi & Colas Quignard",
      "desc": "A French-Italian coming-of-age drama following a graduating Paris high school class on a weeklong trip to Naples and Pompeii, where ancient ruins awaken intense emotions on the edge of adulthood.",
      "url": "https://www.imdb.com/title/tt36107185/"
    }
  ]
};
/* --- WEEKLY_NOTICEBOARD_DATA_END --- */

// ============================================================================
    function renderOverviewTab(sem) {
      const studentCount = sem.students
        ? Object.values(sem.students).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0)
        : 0;
      const groupCount = sem.students ? Object.keys(sem.students).length : 0;
      const portfolioData = (typeof getPortfolioDataForSemester === 'function')
        ? getPortfolioDataForSemester(sem.num || activeSemester)
        : null;

      const stripEmojis = (str) => String(str || '')
        .replace(/[\u{1F1E6}-\u{1F1FF}\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu, '')
        .replace(/\s+/g, ' ')
        .trim();

      const getArticleTrackCode = (article) => {
        const match = String(article?.category || '').match(/\((AT|AG|AAS|AP)\)/i);
        return match ? match[1].toUpperCase() : 'NEWS';
      };

      const getFilmYearCode = (film) => {
        const match = String(film?.title || '').match(/\((19\d{2}|20\d{2})\)/);
        return match ? match[1] : 'FILM';
      };

      const newsIconSvg = '<svg class="w-4 h-4 text-sky-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>';
      const filmIconSvg = '<svg class="w-4 h-4 text-slate-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/></svg>';

      const currentWeek = (typeof getCurrentIsoWeek === 'function') ? getCurrentIsoWeek() : 49;
      const rowStartClasses = ['lg:row-start-2', 'lg:row-start-3', 'lg:row-start-4', 'lg:row-start-5', 'lg:row-start-6'];

      const portfolioValue = (portfolioData && typeof portfolioData.totalSubmissions === 'number')
        ? portfolioData.totalSubmissions
        : '—';
      const portfolioSub = portfolioData?.lastUpdated
        ? `Updated ${escapeHtml(portfolioData.lastUpdated)}`
        : (sem.tracks ? `${escapeHtml(sem.tracks)}` : 'Awaiting submissions');

      return `
        <div class="space-y-4">
          <div>
            <!-- Block 1: Clean White Editorial Header -->
            <section class="bg-white border border-slate-200 rounded-none overflow-hidden">
              <div class="px-5 py-4 sm:px-6 sm:py-5 flex flex-wrap items-center justify-between gap-4">
                <div class="min-w-0 space-y-1">
                  <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">ENAC &bull; DÉPARTEMENT LANGUES (LH/LAN)</div>
                  <h2 class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 truncate">GSEA English Teachers Hub</h2>
                  <p class="text-xs sm:text-sm text-slate-600 truncate">${escapeHtml(sem.title)} &bull; ${escapeHtml(sem.tracks || 'AG & AT')}${sem.teacherFocus ? ` &bull; ${escapeHtml(sem.teacherFocus)}` : ''}</p>
                </div>
                <div class="shrink-0">
                  <a
                    href="${sem.ecampusUrl || 'https://e-campus.enac.fr/moodle/my/'}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 hover:border-[#009FE3] text-xs font-semibold text-slate-800 hover:text-[#0284c7] transition-colors shrink-0"
                    title="Open official ENAC eCampus Moodle space for ${escapeHtml(sem.title)}"
                  >
                    <span>Open ${escapeHtml(sem.title)} on eCampus</span>
                    <span aria-hidden="true">&nearr;</span>
                  </a>
                </div>
              </div>
            </section>

            <!-- Block 2: Flush 4-Column Semester Telemetry / KPI Strip -->
            <section class="bg-white border-x border-b border-slate-200 rounded-none grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200" aria-label="Semester Telemetry">
              <div class="p-3 flex flex-col justify-between gap-1 odd:border-r lg:odd:border-r-0 border-slate-200">
                <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">ACTIVE PROMOTION</div>
                <div class="font-mono text-lg font-semibold tracking-tight text-slate-900 tabular-nums">${escapeHtml(sem.promotion || '—')}</div>
                <div class="text-xs text-slate-600">${escapeHtml(sem.title)} &bull; W${currentWeek} Active</div>
              </div>
              <div class="p-3 flex flex-col justify-between gap-1 odd:border-r lg:odd:border-r-0 border-slate-200">
                <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">COHORT HEADCOUNT</div>
                <div class="text-lg font-semibold tracking-tight text-slate-900 tabular-nums">${studentCount > 0 ? `${studentCount} Students` : '—'}</div>
                <div class="text-xs text-slate-600 tabular-nums">${groupCount > 0 ? `${groupCount} teaching groups` : 'Roster pending'}</div>
              </div>
              <div class="p-3 flex flex-col justify-between gap-1 odd:border-r lg:odd:border-r-0 border-slate-200">
                <div class="flex items-center justify-between gap-2">
                  <span class="font-mono text-[11px] uppercase tracking-wider text-slate-500">NEXT MILESTONE</span>
                  <span class="px-1.5 py-0.5 rounded-sm bg-amber-400/20 border border-amber-400/60 text-amber-900 font-mono text-[10px] font-semibold uppercase tracking-wider">MILESTONE</span>
                </div>
                <div class="text-base font-semibold tracking-tight text-slate-900">${escapeHtml(sem.nextMilestone?.title || '—')}</div>
                <div class="text-xs text-slate-600 tabular-nums">${escapeHtml(sem.nextMilestone?.sub || '')}</div>
              </div>
              <div class="p-3 flex flex-col justify-between gap-1 odd:border-r lg:odd:border-r-0 border-slate-200">
                <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">PORTFOLIO SUBMISSIONS</div>
                <div class="font-mono text-lg font-semibold tracking-tight text-slate-900 tabular-nums">${portfolioValue}</div>
                <div class="text-xs text-slate-600 tabular-nums">${portfolioSub}</div>
              </div>
            </section>
          </div>

          <!-- Block 3: Weekly Noticeboard & Culture / Media -->
          <div class="space-y-3">
            <div class="border-b border-slate-200 pb-2.5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div class="font-mono text-[11px] uppercase tracking-wider text-[#0284c7] font-semibold">CURATED RESOURCES &bull; WEEKLY BRIEFING</div>
                <h3 class="text-base sm:text-lg font-bold tracking-tight text-slate-900">Weekly Noticeboard &amp; Culture / Media</h3>
              </div>
              <div class="flex items-center gap-4 text-xs">
                <button
                  type="button"
                  onclick="openMediaArchiveModal('news')"
                  class="font-medium text-slate-600 hover:text-[#0284c7] underline underline-offset-2 transition-colors cursor-pointer tabular-nums"
                >
                  Past Articles (<span id="news-archive-badge">${(window.MEDIA_ARCHIVE_DATA?.news || []).length}</span>)
                </button>
                <button
                  type="button"
                  onclick="openMediaArchiveModal('films')"
                  class="font-medium text-slate-600 hover:text-[#0284c7] underline underline-offset-2 transition-colors cursor-pointer tabular-nums"
                >
                  Past Films (<span id="films-archive-badge">${(window.MEDIA_ARCHIVE_DATA?.films || []).length}</span>)
                </button>
              </div>
            </div>

            <div class="bg-white border border-slate-200 rounded-none overflow-hidden">
              <!-- Subtle Single-Line Inline Callout -->
              <div class="bg-slate-50/70 border-b border-slate-200 rounded-none px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
                <div class="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800">
                  <span class="px-1.5 py-0.5 rounded-sm bg-sky-50 border border-sky-200 font-mono text-[10px] uppercase tracking-wider font-semibold text-[#0284c7] shrink-0">NEW</span>
                  <span class="font-medium">Listening / Live Traffic Practice Hub &mdash; interactive ATC radio recordings &amp; ICAO calls on eCampus.</span>
                </div>
                <a
                  href="https://e-campus.enac.fr/moodle/mod/scorm/view.php?id=270051"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="text-xs font-semibold text-[#0284c7] hover:underline shrink-0"
                >
                  Open on eCampus &nearr;
                </a>
              </div>

              <!-- Two-Column Editorial Grid -->
              <div class="grid grid-cols-1 lg:grid-cols-2">
                <!-- Left Column Header: Speaking Warm-ups -->
                <div class="lg:col-start-1 lg:row-start-1 px-4 py-3.5 sm:px-5 sm:py-4 lg:border-r border-slate-200 space-y-1">
                  <h4 class="text-sm font-semibold text-slate-900">Classroom Speaking Warm-ups (AT &amp; AG)</h4>
                  <p class="text-xs text-slate-500 max-w-[65ch] leading-relaxed">
                    Weekly teaching priorities and 5-minute BBC topical articles to activate student speaking at the start of class.
                  </p>
                </div>

                <!-- BBC Articles -->
                ${(WEEKLY_NOTICEBOARD_DATA.articles || []).map((a, idx) => {
                  const trackCode = getArticleTrackCode(a);
                  const rowCls = rowStartClasses[idx] || '';
                  const imgSrc = a.image || `./assets/img/media-bbc-${idx + 1}.webp`;
                  return `
                <div class="lg:col-start-1 ${rowCls} px-4 py-3.5 sm:px-5 sm:py-4 border-t border-slate-200 lg:border-r flex items-start gap-3.5">
                  <div class="w-16 h-16 shrink-0 rounded-none border border-slate-200 overflow-hidden relative bg-slate-100" aria-hidden="true">
                    <img
                      src="${escapeHtml(imgSrc)}"
                      alt=""
                      loading="lazy"
                      decoding="async"
                      class="w-full h-full object-cover object-center block"
                      onerror="this.style.display='none'; if (this.nextElementSibling) this.nextElementSibling.style.display='flex';"
                    />
                    <div style="display:none" class="w-full h-full bg-[#1e293b] text-white border-t-2 border-t-[#009FE3] flex-col items-center justify-between py-1.5 px-1">
                      <span class="font-mono text-[10px] font-semibold tracking-wider text-slate-300 tabular-nums">${escapeHtml(trackCode)}</span>
                      ${newsIconSvg}
                      <span class="font-mono text-[9px] uppercase tracking-wider text-slate-400">BBC</span>
                    </div>
                  </div>
                  <div class="min-w-0 flex-1 h-full flex flex-col justify-between gap-2">
                    <div class="space-y-1.5">
                      <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                        ${escapeHtml(stripEmojis(a.category || a.source || 'ARTICLE'))}
                      </div>
                      <h5 class="text-sm font-semibold text-slate-900 leading-snug">
                        ${escapeHtml(a.title || '')}
                      </h5>
                      <p class="text-xs text-slate-600 leading-relaxed max-w-[65ch]">
                        ${escapeHtml(a.summary || '')}
                      </p>
                    </div>
                    <div class="pt-0.5">
                      <a
                        href="${escapeHtml(a.url || '#')}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-xs font-medium text-[#0284c7] hover:underline inline-flex items-center gap-1"
                      >
                        <span>Read on ${escapeHtml(a.source || 'BBC')}</span>
                        <span aria-hidden="true">&nearr;</span>
                      </a>
                    </div>
                  </div>
                </div>`;
                }).join('')}

                <!-- Right Column Header: Cultural Cinema & Independent Listening -->
                <div class="lg:col-start-2 lg:row-start-1 px-4 py-3.5 sm:px-5 sm:py-4 border-t lg:border-t-0 border-slate-200 space-y-1">
                  <h4 class="text-sm font-semibold text-slate-900">Cultural Cinema &amp; Independent Listening</h4>
                  <p class="text-xs text-slate-500 max-w-[65ch] leading-relaxed">
                    Curated weekly film suggestions for students to practice listening comprehension outside class.
                  </p>
                </div>

                <!-- Film Items -->
                ${(WEEKLY_NOTICEBOARD_DATA.films || []).map((f, idx) => {
                  const yearCode = getFilmYearCode(f);
                  const cleanBadge = stripEmojis(f.badge) || 'CINEMA';
                  const rowCls = rowStartClasses[idx] || '';
                  const imgSrc = f.image || `./assets/img/media-film-${idx + 1}.webp`;
                  return `
                <div class="lg:col-start-2 ${rowCls} px-4 py-3.5 sm:px-5 sm:py-4 border-t border-slate-200 flex items-start gap-3.5">
                  <div class="w-16 h-16 shrink-0 rounded-none border border-slate-200 overflow-hidden relative bg-slate-100" aria-hidden="true">
                    <img
                      src="${escapeHtml(imgSrc)}"
                      alt=""
                      loading="lazy"
                      decoding="async"
                      class="w-full h-full object-cover object-center block"
                      onerror="this.style.display='none'; if (this.nextElementSibling) this.nextElementSibling.style.display='flex';"
                    />
                    <div style="display:none" class="w-full h-full bg-slate-100 border-t-2 border-t-amber-400 text-slate-800 flex-col items-center justify-between py-1.5 px-1">
                      <span class="font-mono text-[10px] font-semibold tracking-wider text-slate-700 tabular-nums">${escapeHtml(yearCode)}</span>
                      ${filmIconSvg}
                      <span class="font-mono text-[9px] uppercase tracking-wider text-slate-500">FILM</span>
                    </div>
                  </div>
                  <div class="min-w-0 flex-1 h-full flex flex-col justify-between gap-2">
                    <div class="space-y-1.5">
                      <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                        ${escapeHtml(cleanBadge)}
                      </div>
                      <h5 class="text-sm font-semibold text-slate-900 leading-snug">
                        ${escapeHtml(f.title || '')}
                      </h5>
                      ${f.credits ? `<p class="text-xs text-slate-500 max-w-[65ch]">${escapeHtml(f.credits)}</p>` : ''}
                      <p class="text-xs text-slate-600 leading-relaxed max-w-[65ch]">
                        ${escapeHtml(f.desc || '')}
                      </p>
                    </div>
                    <div class="pt-0.5">
                      <a
                        href="${escapeHtml(f.url || '#')}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="text-xs font-medium text-[#0284c7] hover:underline inline-flex items-center gap-1"
                      >
                        <span>IMDb</span>
                        <span aria-hidden="true">&nearr;</span>
                      </a>
                    </div>
                  </div>
                </div>`;
                }).join('')}
              </div>
            </div>
          </div>

          <!-- Block 4: Recent Aviation Live Traffic -->
          <div class="space-y-3">
            <div class="border-b border-slate-200 pb-2.5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div class="font-mono text-[11px] uppercase tracking-wider text-[#0284c7] font-semibold">ATC RECORDINGS &bull; INCIDENT ANALYSIS</div>
                <h3 class="text-base sm:text-lg font-bold tracking-tight text-slate-900">Recent Aviation Live Traffic &amp; ATC Debriefs</h3>
              </div>
              <span class="font-mono text-[11px] uppercase tracking-wider text-slate-500 tabular-nums">VASAVIATION &bull; 2 CASES</span>
            </div>

            <div class="bg-white border border-slate-200 rounded-none overflow-hidden">

            <div class="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
              <!-- Case 1: Runway Evacuation (DFW) -->
              <div class="p-4 sm:p-5 flex flex-col justify-between space-y-3">
                <div class="space-y-2.5">
                  <div class="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-500 tabular-nums">
                    <span>CASE 01 &bull; ACTIVE RUNWAY EVACUATION</span>
                    <span>DFW &bull; RWY 17L</span>
                  </div>
                  <h4 class="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                    Plane Evacuating on Runway at Busy DFW | Smoke on Board
                  </h4>
                  <div class="w-full max-w-md aspect-video rounded-none overflow-hidden bg-slate-950 border border-slate-200">
                    <iframe class="w-full h-full" src="https://www.youtube.com/embed/-LDLo2WhCIU" title="Plane EVACUATING ON RUNWAY at Busy DFW | Smoke on Board!" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
                  </div>
                  <div class="flex items-center justify-between gap-2 text-xs max-w-md">
                    <span class="text-slate-500">VASAviation &bull; Authentic ATC audio &amp; radar animation</span>
                    <a
                      href="https://www.youtube.com/watch?v=-LDLo2WhCIU"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="font-medium text-[#0284c7] hover:underline inline-flex items-center gap-1 shrink-0"
                    >
                      <span>Watch on YouTube</span>
                      <span aria-hidden="true">&nearr;</span>
                    </a>
                  </div>
                </div>

                <div class="bg-slate-50 rounded-none p-4 border border-slate-200 space-y-3 flex-1 flex flex-col justify-between">
                  <div class="space-y-3">
                    <div class="border-b border-slate-200 pb-2">
                      <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">Operational Incident Debrief</div>
                      <h5 class="text-sm font-semibold text-slate-900 mt-0.5">Emergency Stop, ARFF Rollout &amp; Traffic Diversion</h5>
                    </div>
                    <div class="space-y-2 text-xs text-slate-600 leading-relaxed max-w-[65ch]">
                      <p>
                        <strong class="text-slate-800">Situation:</strong> An American Airlines Boeing 737 declares an emergency on final approach reporting dense smoke in the passenger cabin. The aircraft comes to a complete halt directly on active Runway 17L and deploys evacuation slides.
                      </p>
                      <p>
                        <strong class="text-slate-800">Phraseology &amp; ATC Coordination:</strong> Tower controller immediately coordinates Airport Rescue &amp; Firefighting (ARFF), halts departures, and transmits rapid go-around instructions (<em>"Go around, aircraft evacuating on runway"</em>) to closely trailing arrivals.
                      </p>
                    </div>
                    <div class="p-3 bg-white border border-slate-200 rounded-none space-y-1.5">
                      <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">Classroom Discussion Prompts</div>
                      <ul class="text-xs text-slate-600 space-y-1 list-disc list-inside leading-relaxed">
                        <li>How does the local controller prioritize workload between the emergency aircraft and trailing traffic?</li>
                        <li>Listen to the readbacks: what standard phraseology ensures ARFF vehicles enter the active runway safely?</li>
                      </ul>
                    </div>
                  </div>
                  <div class="pt-2 border-t border-slate-200 flex items-center justify-between font-mono text-[11px] text-slate-500">
                    <span>LEVEL: B1+/B2</span>
                    <span>TRACK: TECHNICAL ENGLISH (AT)</span>
                  </div>
                </div>
              </div>

              <!-- Case 2: Taxiway Collision -->
              <div class="p-4 sm:p-5 flex flex-col justify-between space-y-3">
                <div class="space-y-2.5">
                  <div class="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-500 tabular-nums">
                    <span>CASE 02 &bull; APRON &amp; TAXIWAY COLLISION</span>
                    <span>GROUND MOVEMENT</span>
                  </div>
                  <h4 class="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                    Two Planes Collide During Taxi | Ground Control Breakdown
                  </h4>
                  <div class="w-full max-w-md aspect-video rounded-none overflow-hidden bg-slate-950 border border-slate-200">
                    <iframe class="w-full h-full" src="https://www.youtube.com/embed/i4IePwbw8kU" title="Two Planes COLLIDE During Taxi | This Error Caused Severe Damage!" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
                  </div>
                  <div class="flex items-center justify-between gap-2 text-xs max-w-md">
                    <span class="text-slate-500">VASAviation &bull; Authentic ground control recordings</span>
                    <a
                      href="https://www.youtube.com/watch?v=i4IePwbw8kU"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="font-medium text-[#0284c7] hover:underline inline-flex items-center gap-1 shrink-0"
                    >
                      <span>Watch on YouTube</span>
                      <span aria-hidden="true">&nearr;</span>
                    </a>
                  </div>
                </div>

                <div class="bg-slate-50 rounded-none p-4 border border-slate-200 space-y-3 flex-1 flex flex-col justify-between">
                  <div class="space-y-3">
                    <div class="border-b border-slate-200 pb-2">
                      <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">Operational Incident Debrief</div>
                      <h5 class="text-sm font-semibold text-slate-900 mt-0.5">Spatial Awareness &amp; Progressive Taxi Readback</h5>
                    </div>
                    <div class="space-y-2 text-xs text-slate-600 leading-relaxed max-w-[65ch]">
                      <p>
                        <strong class="text-slate-800">Situation:</strong> Two commercial aircraft make wingtip contact during ground taxiing near a congested ramp intersection. One aircraft clips the horizontal stabilizer and wing of the second aircraft, inflicting substantial structural damage.
                      </p>
                      <p>
                        <strong class="text-slate-800">Phraseology &amp; Communication Breakdown:</strong> Analysis highlights ambiguous position reports, spatial clearance misunderstandings on narrow taxiways, and the critical importance of progressive taxi instructions when ground visibility or wingtip clearance is in doubt.
                      </p>
                    </div>
                    <div class="p-3 bg-white border border-slate-200 rounded-none space-y-1.5">
                      <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">Classroom Discussion Prompts</div>
                      <ul class="text-xs text-slate-600 space-y-1 list-disc list-inside leading-relaxed">
                        <li>Where did the miscommunication or spatial assumption occur between pilots and ground control?</li>
                        <li>What standard phraseology should a flight crew use if wingtip clearance behind or beside another taxiing aircraft appears doubtful?</li>
                      </ul>
                    </div>
                  </div>
                  <div class="pt-2 border-t border-slate-200 flex items-center justify-between font-mono text-[11px] text-slate-500">
                    <span>LEVEL: B1+/B2</span>
                    <span>TRACK: GROUND OPS &amp; SAFETY</span>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      `;
    }

    // ============================================================================
    // TAB 4: EVALUATIONS (MERGED GRADING & RUBRICS)
