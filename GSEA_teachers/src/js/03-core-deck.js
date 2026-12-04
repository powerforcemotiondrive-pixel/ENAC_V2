    function getCurrentIsoWeek(date = new Date()) {
      const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
      const dayNum = d.getUTCDay() || 7;
      d.setUTCDate(d.getUTCDate() + 4 - dayNum);
      const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
      return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    }
    window.getCurrentIsoWeek = getCurrentIsoWeek;

    function selectSemester(num) {
      activeSemester = num;
      const semData = SEMESTERS_DATA[num] || SEMESTERS_DATA[1];
      if (semData?.promotion) {
        activeAbsPromo = semData.promotion;
      }

      const mainTitle = document.getElementById('header-main-title');
      if (mainTitle) {
        mainTitle.textContent = 'GSEA Teachers Hub';
      }

      const footerStatus = document.getElementById('footer-status');
      if (footerStatus && semData) {
        footerStatus.textContent = `GSEA Teachers Hub • ${semData.title}${semData.promotion ? ' • ' + semData.promotion : ''}`;
      }

      const ecampusLink = document.getElementById('header-ecampus-link');
      if (ecampusLink && semData) {
        ecampusLink.href = semData.ecampusUrl || 'https://e-campus.enac.fr/moodle/my/';
        ecampusLink.textContent = `S${num}${semData.promotion ? ' • ' + semData.promotion : ''} ↗`;
        ecampusLink.title = `Open ENAC eCampus Course Space (${semData.title}) ↗`;
      }

      const sidebarEcampus = document.getElementById('sidebar-ecampus-link');
      if (sidebarEcampus && semData) {
        sidebarEcampus.href = semData.ecampusUrl || 'https://e-campus.enac.fr/moodle/my/';
      }

      const semMetaEl = document.getElementById('sidebar-sem-meta');
      const weekEl = document.getElementById('sidebar-current-week');
      if (weekEl) {
        weekEl.textContent = `W${getCurrentIsoWeek()}`;
      }
      if (semMetaEl && semData) {
        const studentCount = semData.students
          ? Object.values(semData.students).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0)
          : 0;
        const groupCount = semData.students ? Object.keys(semData.students).length : 0;
        const cohortHtml = studentCount > 0
          ? `${studentCount} Students${groupCount > 0 ? `<span class="ml-1 px-1 py-0.2 rounded-sm bg-slate-100 text-slate-600 font-normal text-[10px]">${groupCount} Grp</span>` : ''}`
          : '—';
        const compactTracksMap = {
          1: 'AG • AT',
          2: 'AG • AAS',
          3: 'AT (LV125E)',
          4: 'AP (LV126E)'
        };
        const compactTracks = compactTracksMap[num] || semData.tracks || '—';

        semMetaEl.innerHTML = `
          <div class="flex items-center justify-between gap-2 text-[11px] py-1 border-b border-slate-100 last:border-0 hover:bg-slate-50/50">
            <dt class="text-slate-500 shrink-0">Promotion</dt>
            <dd class="font-mono font-semibold text-slate-900 text-right truncate">${semData.promotion || '—'}</dd>
          </div>
          <div class="flex items-center justify-between gap-2 text-[11px] py-1 border-b border-slate-100 last:border-0 hover:bg-slate-50/50">
            <dt class="text-slate-500 shrink-0">Cohort</dt>
            <dd class="font-mono font-semibold text-slate-900 text-right truncate">${cohortHtml}</dd>
          </div>
          <div class="flex items-center justify-between gap-2 text-[11px] py-1 border-b border-slate-100 last:border-0 hover:bg-slate-50/50" title="${semData.tracks || compactTracks}">
            <dt class="text-slate-500 shrink-0">Tracks</dt>
            <dd class="font-mono font-semibold text-slate-900 text-right truncate">${compactTracks}</dd>
          </div>
          <div class="flex items-center justify-between gap-2 text-[11px] py-1 border-b border-slate-100 last:border-0 hover:bg-slate-50/50" title="${semData.nextMilestone?.sub || ''}">
            <dt class="text-slate-500 shrink-0">Milestone</dt>
            <dd class="text-right min-w-0">
              <span class="inline-block max-w-full px-1.5 py-0.5 rounded-sm bg-sky-50 border border-sky-200 text-[#0284c7] font-mono text-[10px] font-semibold truncate">${semData.nextMilestone?.title || '—'}</span>
            </dd>
          </div>
        `;
      }

      for (let s = 1; s <= 4; s++) {
        const btn = document.getElementById(`sem-btn-${s}`);
        if (!btn) continue;
        btn.setAttribute('aria-selected', s === num ? 'true' : 'false');
        if (s === num) {
          btn.className = "sem-btn px-2.5 py-1 rounded text-xs font-mono tabular-nums font-semibold transition-colors cursor-pointer bg-[#009FE3] text-white";
        } else if (btn.hasAttribute('disabled')) {
          btn.className = "sem-btn px-2.5 py-1 rounded text-xs font-mono tabular-nums font-medium transition-colors opacity-40 cursor-not-allowed text-slate-500";
        } else {
          btn.className = "sem-btn px-2.5 py-1 rounded text-xs font-mono tabular-nums font-medium transition-colors cursor-pointer text-slate-300 hover:text-white hover:bg-white/10";
        }
      }

      if (SEMESTERS_DATA[num]) {
        const sem = SEMESTERS_DATA[num];
        if (sem.calendar && !sem.calendar[activeCalendarTrack]) {
          activeCalendarTrack = sem.calendar.at ? 'at' : (sem.calendar.ag ? 'ag' : Object.keys(sem.calendar)[0]);
        }
        if (sem.rotas && !sem.rotas[activeRotaTrack]) {
          activeRotaTrack = sem.rotas.at ? 'at' : (sem.rotas.ag ? 'ag' : Object.keys(sem.rotas)[0]);
        }
      }

      renderCurrentView();
    }

    function stepSemester(delta) {
      const next = activeSemester + delta;
      if (next >= 1 && next <= 4) {
        selectSemester(next);
      }
    }
    window.stepSemester = stepSemester;

    function switchTab(tabKey) {
      activeTab = tabKey || 'overview';
      const scroller = document.getElementById('portal-main-scroll');
      if (scroller) scroller.scrollTop = 0;
      renderCurrentView();
    }
    window.switchTab = switchTab;

    // Backward-compatible aliases for inline tab links
    function openTeacherDrawer(tabKey) {
      switchTab(tabKey || 'calendar');
    }
    function closeTeacherDrawer() {
      switchTab('overview');
    }
    window.openTeacherDrawer = openTeacherDrawer;
    window.closeTeacherDrawer = closeTeacherDrawer;

    function updateMainNavPills(tabKey) {
      const keys = ['overview', 'calendar', 'rotas', 'groups', 'evaluations', 'portfolio'];
      keys.forEach(k => {
        const btn = document.getElementById(`tab-btn-${k}`);
        if (!btn) return;
        const isActive = (k === tabKey || (k === 'evaluations' && (tabKey === 'grading' || tabKey === 'rubrics')));
        const numSpan = btn.querySelector('.nav-num');

        if (isActive) {
          btn.className = "nav-tab-btn md:w-full text-left px-3 py-1.5 rounded-none flex items-baseline gap-2.5 text-[13px] transition-colors cursor-pointer whitespace-nowrap shrink-0 bg-white text-slate-900 font-semibold border-b-2 md:border-b-0 md:border-l-2 border-[#009FE3] shadow-2xs";
          if (numSpan) numSpan.className = "nav-num font-mono text-[11px] tabular-nums shrink-0 text-[#0284c7] font-semibold";
        } else {
          btn.className = "nav-tab-btn md:w-full text-left px-3 py-1.5 rounded-none flex items-baseline gap-2.5 text-[13px] transition-colors cursor-pointer whitespace-nowrap shrink-0 border-b-2 md:border-b-0 md:border-l-2 border-transparent text-slate-700 hover:bg-slate-200/70 hover:text-slate-900";
          if (numSpan) numSpan.className = "nav-num font-mono text-[11px] tabular-nums shrink-0 text-slate-400";
        }
      });
    }

    function getTabHeaderHtml(tabKey, sem) {
      const semTitle = sem.title || `Semester ${sem.num || activeSemester || 1}`;
      const metaMap = {
        calendar: {
          kicker: `${semTitle.toUpperCase()} • PROGRAMME`,
          title: "Weekly Course Programme & Calendar",
          subtitle: "Week-by-week syllabus pacing, track schedules, and Formative Evaluation (FE) checkpoints.",
          actionHtml: `<button type="button" onclick="window.print()" class="no-print px-3.5 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 hover:border-[#009FE3] text-xs font-semibold text-slate-800 hover:text-[#0284c7] transition-colors cursor-pointer shrink-0">Print Programme</button>`
        },
        rotas: {
          kicker: `${semTitle.toUpperCase()} • FE ORAL ROTAS`,
          title: "Formative Evaluation Tutorial Rotas",
          subtitle: "30-minute oral evaluation slots, candidate pairings, and room schedules by track.",
          actionHtml: `<button type="button" onclick="window.print()" class="no-print px-3.5 py-2 rounded-md bg-[#1e293b] hover:bg-[#0284c7] text-xs font-semibold text-white transition-colors cursor-pointer shrink-0">Print A4 Rota Sheet</button>`
        },
        groups: {
          kicker: `${semTitle.toUpperCase()} • ROSTERS & ATTENDANCE`,
          title: "Student Groups & Absence Logger",
          subtitle: "Record class absences or lateness, monitor lost syllabus hours, and review cohort rosters.",
          actionHtml: `<button type="button" onclick="openAbsenceReportModal()" class="no-print px-3.5 py-2 rounded-md bg-[#1e293b] hover:bg-[#0284c7] text-xs font-semibold text-white transition-colors cursor-pointer shrink-0">Absence Report (PDF)</button>`
        },
        evaluations: {
          kicker: `${semTitle.toUpperCase()} • EVALUATION`,
          title: "Evaluation Grading & Criteria Rubrics",
          subtitle: "20-point ENAC spontaneous spoken English assessment cockpit and student feedback bulletins.",
          actionHtml: `<button type="button" onclick="openStudentGradeReportModal()" class="no-print px-3.5 py-2 rounded-md bg-[#1e293b] hover:bg-[#0284c7] text-xs font-semibold text-white transition-colors cursor-pointer shrink-0">Student Grade Reports (PDF)</button>`
        },
        grading: {
          kicker: `${semTitle.toUpperCase()} • EVALUATION`,
          title: "Evaluation Grading & Criteria Rubrics",
          subtitle: "20-point ENAC spontaneous spoken English assessment cockpit and student feedback bulletins.",
          actionHtml: `<button type="button" onclick="openStudentGradeReportModal()" class="no-print px-3.5 py-2 rounded-md bg-[#1e293b] hover:bg-[#0284c7] text-xs font-semibold text-white transition-colors cursor-pointer shrink-0">Student Grade Reports (PDF)</button>`
        },
        rubrics: {
          kicker: `${semTitle.toUpperCase()} • EVALUATION`,
          title: "Evaluation Grading & Criteria Rubrics",
          subtitle: "20-point ENAC spontaneous spoken English assessment cockpit and student feedback bulletins.",
          actionHtml: `<button type="button" onclick="openStudentGradeReportModal()" class="no-print px-3.5 py-2 rounded-md bg-[#1e293b] hover:bg-[#0284c7] text-xs font-semibold text-white transition-colors cursor-pointer shrink-0">Student Grade Reports (PDF)</button>`
        },
        portfolio: {
          kicker: `${semTitle.toUpperCase()} • PORTFOLIOS`,
          title: "Student Reflections & Keyword Analytics",
          subtitle: "Cohort reflection logs, compliance tracking, and module readiness insights.",
          actionHtml: `<button type="button" onclick="openPortfolioReportModal()" class="no-print px-3.5 py-2 rounded-md bg-[#1e293b] hover:bg-[#0284c7] text-xs font-semibold text-white transition-colors cursor-pointer shrink-0">Compliance Report (PDF)</button>`
        }
      };
      const meta = metaMap[tabKey];
      if (!meta) return '';
      return `
        <div class="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div class="space-y-1">
            <div class="font-mono text-[11px] uppercase tracking-wider text-slate-500">${meta.kicker}</div>
            <h2 class="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">${meta.title}</h2>
            <p class="text-sm text-slate-600">${meta.subtitle}</p>
          </div>
          ${meta.actionHtml || ''}
        </div>
      `;
    }

    function renderCurrentView() {
      const container = document.getElementById('portal-content');
      const sem = SEMESTERS_DATA[activeSemester] || SEMESTERS_DATA[1];
      if (!container) return;

      if (activeTab === 'overview') {
        container.innerHTML = renderOverviewTab(sem);
      } else if (activeTab === 'calendar') {
        container.innerHTML = getTabHeaderHtml('calendar', sem) + renderCalendarTab(sem);
      } else if (activeTab === 'rotas') {
        container.innerHTML = getTabHeaderHtml('rotas', sem) + renderRotasTab(sem);
      } else if (activeTab === 'groups') {
        container.innerHTML = getTabHeaderHtml('groups', sem) + renderGroupsTab(sem);
        initGroupsTab();
      } else if (activeTab === 'evaluations' || activeTab === 'grading' || activeTab === 'rubrics') {
        container.innerHTML = getTabHeaderHtml('evaluations', sem) + renderEvaluationsTab(sem);
        initEvaluationsEvents();
      } else if (activeTab === 'portfolio') {
        container.innerHTML = getTabHeaderHtml('portfolio', sem) + renderPortfolioTab(sem);
        initPortfolioEvents();
      } else {
        container.innerHTML = renderOverviewTab(sem);
      }

      updateMainNavPills(activeTab);
    }

    // Global Keyboard Navigation & Escape Handler
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const mediaModal = document.getElementById('media-archive-modal');
        if (mediaModal && !mediaModal.classList.contains('hidden')) {
          closeMediaArchiveModal();
          return;
        }
        const reportModal = document.getElementById('portfolio-report-modal');
        if (reportModal && !reportModal.classList.contains('hidden')) {
          closePortfolioReportModal();
          return;
        }
        const groupModal = document.getElementById('group-entries-dossier-modal');
        if (groupModal && !groupModal.classList.contains('hidden')) {
          closeGroupEntriesDossierModal();
          return;
        }
        const gradeModal = document.getElementById('grade-report-modal');
        if (gradeModal && !gradeModal.classList.contains('hidden')) {
          closeStudentGradeReportModal();
          return;
        }
        const absModal = document.getElementById('absence-report-modal');
        if (absModal && !absModal.classList.contains('hidden')) {
          closeAbsenceReportModal();
          return;
        }
        return;
      }

      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const activeTag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
        if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select' || document.activeElement?.isContentEditable) {
          return;
        }

        const reportModal = document.getElementById('portfolio-report-modal');
        const groupModal = document.getElementById('group-entries-dossier-modal');
        const gradeModal = document.getElementById('grade-report-modal');
        const absModal = document.getElementById('absence-report-modal');
        if ((reportModal && !reportModal.classList.contains('hidden')) ||
            (groupModal && !groupModal.classList.contains('hidden')) ||
            (gradeModal && !gradeModal.classList.contains('hidden')) ||
            (absModal && !absModal.classList.contains('hidden'))) {
          return;
        }

        e.preventDefault();
        if (e.key === 'ArrowRight') {
          selectSemester((activeSemester % 4) + 1);
        } else {
          selectSemester(activeSemester === 1 ? 4 : activeSemester - 1);
        }
      }
    });

    function togglePortalFullScreen() {
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(() => {});
        } else if (document.documentElement.webkitRequestFullscreen) {
          document.documentElement.webkitRequestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      }
    }
    window.togglePortalFullScreen = togglePortalFullScreen;

    function updatePortalFsIcons() {
      const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
      const label = document.getElementById('portal-fs-label');
      const btn = document.getElementById('portal-fullscreen-btn');
      if (label) label.textContent = isFs ? 'Exit Fullscreen' : 'Fullscreen';
      if (btn) btn.title = isFs ? 'Exit Fullscreen' : 'Toggle Fullscreen';
    }
    document.addEventListener('fullscreenchange', updatePortalFsIcons);
    document.addEventListener('webkitfullscreenchange', updatePortalFsIcons);
