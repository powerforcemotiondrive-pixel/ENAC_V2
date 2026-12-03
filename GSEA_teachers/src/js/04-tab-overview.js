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
      return `
        <div class="space-y-6">
          <!-- Subtle Editorial Aviation Print Banner -->
          <div class="w-full h-28 overflow-hidden border border-slate-200 bg-slate-100 rounded-none">
            <img src="./assets/img/header-banner.webp" alt="Commercial aircraft wing cruising above clouds at blue hour" class="w-full h-full object-cover object-center contrast-105 block">
          </div>

          <!-- Compact Editorial Page Header -->
          <div class="border-b border-slate-200 pb-5 flex flex-wrap items-end justify-between gap-4">
            <div class="space-y-1">
              <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">ENAC &bull; DÉPARTEMENT LANGUES (LH/LAN)</div>
              <h2 class="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">GSEA English Teachers Hub</h2>
              <p class="text-sm text-slate-600 max-w-[65ch]">${sem.title} &bull; ${sem.tracks || 'AG &amp; AT'}</p>
            </div>
            <a
              href="${sem.ecampusUrl || 'https://e-campus.enac.fr/moodle/my/'}"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 hover:border-[#009FE3] text-xs font-semibold text-slate-800 hover:text-[#0284c7] transition-colors shrink-0"
              title="Open official ENAC eCampus Moodle space for ${sem.title}"
            >
              <span>Open ${sem.title} on eCampus</span>
              <span aria-hidden="true">&nearr;</span>
            </a>
          </div>

          <!-- Weekly Noticeboard Header & Inline Callout -->
          <div class="space-y-3">
            <div class="flex flex-wrap items-baseline justify-between gap-3">
              <h3 class="text-base font-semibold tracking-tight text-slate-900">Weekly Noticeboard &amp; Culture / Media</h3>
              <div class="flex items-center gap-4 text-xs">
                <button
                  type="button"
                  onclick="openMediaArchiveModal('news')"
                  class="font-medium text-slate-600 hover:text-[#0284c7] underline underline-offset-2 transition-colors cursor-pointer"
                >
                  Past Articles (<span id="news-archive-badge">${(window.MEDIA_ARCHIVE_DATA?.news || []).length}</span>)
                </button>
                <button
                  type="button"
                  onclick="openMediaArchiveModal('films')"
                  class="font-medium text-slate-600 hover:text-[#0284c7] underline underline-offset-2 transition-colors cursor-pointer"
                >
                  Past Films (<span id="films-archive-badge">${(window.MEDIA_ARCHIVE_DATA?.films || []).length}</span>)
                </button>
              </div>
            </div>

            <!-- Subtle Single-Line Inline Callout -->
            <div class="border-l-2 border-[#0284c7] bg-slate-50 border-y border-r border-slate-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
              <div class="text-xs sm:text-sm text-slate-800">
                <span class="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#0284c7] mr-2">NEW</span>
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
            <div class="bg-white border border-slate-200 rounded-none grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
              <!-- Left Column: Speaking Warm-ups -->
              <div class="p-5 sm:p-6 space-y-5">
                <div class="space-y-1">
                  <h4 class="text-sm font-semibold text-slate-900">Classroom Speaking Warm-ups (AT &amp; AG)</h4>
                  <p class="text-xs text-slate-500 max-w-[65ch] leading-relaxed">
                    Weekly teaching priorities and 5-minute BBC topical articles to activate student speaking at the start of class.
                  </p>
                </div>

                <!-- Up Next Notice -->
                <div class="border-l-2 border-slate-900 bg-slate-50/70 border-y border-r border-slate-200 p-4 space-y-1">
                  <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    ${escapeHtml((WEEKLY_NOTICEBOARD_DATA.upNext?.week || 'WEEKLY NOTICE').split('•')[0].trim())}
                  </div>
                  <div class="text-sm font-semibold text-slate-900 leading-snug">
                    ${escapeHtml(WEEKLY_NOTICEBOARD_DATA.upNext?.headline || 'Weekly Teaching Focus')}
                  </div>
                  <p class="text-xs text-slate-600 leading-relaxed max-w-[65ch]">
                    ${escapeHtml(WEEKLY_NOTICEBOARD_DATA.upNext?.statement || '')}
                  </p>
                </div>

                <!-- BBC Articles -->
                <div class="space-y-4">
                  ${(WEEKLY_NOTICEBOARD_DATA.articles || []).map(a => `
                  <div class="border-t border-slate-200 pt-4 space-y-1.5">
                    <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      ${escapeHtml(a.category || a.source || 'ARTICLE')}
                    </div>
                    <h5 class="text-sm font-semibold text-slate-900 leading-snug">
                      ${escapeHtml(a.title || '')}
                    </h5>
                    <p class="text-xs text-slate-600 leading-relaxed max-w-[65ch]">
                      ${escapeHtml(a.summary || '')}
                    </p>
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
                  </div>`).join('')}
                </div>
              </div>

              <!-- Right Column: Cultural Cinema & Independent Listening -->
              <div class="p-5 sm:p-6 space-y-5">
                <div class="space-y-1">
                  <h4 class="text-sm font-semibold text-slate-900">Cultural Cinema &amp; Independent Listening</h4>
                  <p class="text-xs text-slate-500 max-w-[65ch] leading-relaxed">
                    Curated weekly film suggestions for students to practice listening comprehension outside class.
                  </p>
                </div>

                <!-- Film Items -->
                <div class="space-y-4">
                  ${(WEEKLY_NOTICEBOARD_DATA.films || []).map(f => `
                  <div class="border-t border-slate-200 pt-4 space-y-1.5">
                    <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      ${escapeHtml(f.badge || 'CINEMA')}
                    </div>
                    <h5 class="text-sm font-semibold text-slate-900 leading-snug">
                      ${escapeHtml(f.title || '')}
                    </h5>
                    ${f.credits ? `<p class="text-xs text-slate-500 max-w-[65ch]">${escapeHtml(f.credits)}</p>` : ''}
                    <p class="text-xs text-slate-600 leading-relaxed max-w-[65ch]">
                      ${escapeHtml(f.desc || '')}
                    </p>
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
                  </div>`).join('')}
                </div>
              </div>
            </div>
          </div>

          <!-- Section: Recent Aviation Live Traffic -->
          <div class="bg-white border border-slate-200 rounded-none overflow-hidden">
            <div class="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex flex-wrap items-baseline justify-between gap-2">
              <h3 class="text-sm font-semibold text-slate-900">Recent Aviation Live Traffic &amp; ATC Debriefs</h3>
              <span class="font-mono text-[11px] uppercase tracking-wider text-slate-500">VASAVIATION &bull; 2 CASES</span>
            </div>

            <div class="divide-y divide-slate-200">
              <!-- Case 1: Runway Evacuation (DFW) -->
              <div class="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div class="lg:col-span-7 flex flex-col space-y-2.5">
                  <div class="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    <span>CASE 01 &bull; ACTIVE RUNWAY EVACUATION</span>
                    <span>DFW &bull; RWY 17L</span>
                  </div>
                  <h4 class="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                    Plane Evacuating on Runway at Busy DFW | Smoke on Board
                  </h4>
                  <div class="aspect-video w-full rounded-none overflow-hidden bg-slate-950 border border-slate-200">
                    <iframe class="w-full h-full" src="https://www.youtube-nocookie.com/embed/-LDLo2WhCIU" title="Plane EVACUATING ON RUNWAY at Busy DFW | Smoke on Board!" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                  </div>
                  <div class="flex items-center justify-between pt-1 text-xs">
                    <span class="text-slate-500">VASAviation &bull; Authentic ATC audio &amp; radar animation</span>
                    <a
                      href="https://www.youtube.com/watch?v=-LDLo2WhCIU"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="font-medium text-[#0284c7] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Watch on YouTube</span>
                      <span aria-hidden="true">&nearr;</span>
                    </a>
                  </div>
                </div>

                <div class="lg:col-span-5 flex flex-col justify-between space-y-4 bg-slate-50 rounded-none p-5 border border-slate-200">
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
              <div class="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div class="lg:col-span-7 flex flex-col space-y-2.5">
                  <div class="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    <span>CASE 02 &bull; APRON &amp; TAXIWAY COLLISION</span>
                    <span>GROUND MOVEMENT</span>
                  </div>
                  <h4 class="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                    Two Planes Collide During Taxi | Ground Control Breakdown
                  </h4>
                  <div class="aspect-video w-full rounded-none overflow-hidden bg-slate-950 border border-slate-200">
                    <iframe class="w-full h-full" src="https://www.youtube-nocookie.com/embed/i4IePwbw8kU" title="Two Planes COLLIDE During Taxi | This Error Caused Severe Damage!" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
                  </div>
                  <div class="flex items-center justify-between pt-1 text-xs">
                    <span class="text-slate-500">VASAviation &bull; Authentic ground control recordings</span>
                    <a
                      href="https://www.youtube.com/watch?v=i4IePwbw8kU"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="font-medium text-[#0284c7] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Watch on YouTube</span>
                      <span aria-hidden="true">&nearr;</span>
                    </a>
                  </div>
                </div>

                <div class="lg:col-span-5 flex flex-col justify-between space-y-4 bg-slate-50 rounded-none p-5 border border-slate-200">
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
      `;
    }

    // ============================================================================
    // TAB 4: EVALUATIONS (MERGED GRADING & RUBRICS)
