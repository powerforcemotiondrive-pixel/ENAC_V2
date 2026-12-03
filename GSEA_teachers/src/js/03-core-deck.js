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
      if (semMetaEl && semData) {
        const studentCount = semData.students
          ? Object.values(semData.students).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0)
          : 0;
        const groupCount = semData.students ? Object.keys(semData.students).length : 0;
        const cohortStr = studentCount > 0 ? `${studentCount} students (${groupCount} groups)` : '—';

        semMetaEl.innerHTML = `
          <div>
            <dt class="text-[11px] text-slate-500">Promotion</dt>
            <dd class="font-mono font-semibold text-slate-900">${semData.promotion || '—'}</dd>
          </div>
          <div>
            <dt class="text-[11px] text-slate-500">Cohort</dt>
            <dd class="font-medium text-slate-800">${cohortStr}</dd>
          </div>
          <div>
            <dt class="text-[11px] text-slate-500">Tracks</dt>
            <dd class="font-medium text-slate-800">${semData.tracks || '—'}</dd>
          </div>
          <div>
            <dt class="text-[11px] text-slate-500">Next Milestone</dt>
            <dd class="font-semibold text-[#c2410c]">${semData.nextMilestone?.title || '—'}</dd>
            ${semData.nextMilestone?.sub ? `<dd class="text-[11px] text-slate-500">${semData.nextMilestone.sub}</dd>` : ''}
          </div>
        `;
      }

      for (let s = 1; s <= 4; s++) {
        const btn = document.getElementById(`sem-btn-${s}`);
        if (!btn) continue;
        btn.setAttribute('aria-selected', s === num ? 'true' : 'false');
        if (s === num) {
          btn.className = "sem-btn px-2.5 py-1 rounded text-xs font-mono tabular-nums font-semibold transition-colors cursor-pointer bg-[#ea580c] text-white";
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
          btn.className = "nav-tab-btn w-full text-left px-4 py-2.5 rounded-none flex items-baseline gap-3 text-sm transition-colors cursor-pointer border-l-2 border-[#ea580c] bg-orange-50/70 text-slate-900 font-semibold";
          if (numSpan) numSpan.className = "nav-num font-mono text-xs tabular-nums shrink-0 text-[#c2410c] font-semibold";
        } else {
          btn.className = "nav-tab-btn w-full text-left px-4 py-2.5 rounded-none flex items-baseline gap-3 text-sm transition-colors cursor-pointer border-l-2 border-transparent text-slate-700 hover:bg-slate-100 hover:text-slate-900";
          if (numSpan) numSpan.className = "nav-num font-mono text-xs tabular-nums shrink-0 text-slate-400";
        }
      });
    }

    function getTabHeaderHtml(tabKey, sem) {
      const semTitle = sem.title || `Semester ${sem.num || activeSemester || 1}`;
      const metaMap = {
        calendar: { kicker: `${semTitle.toUpperCase()} • PROGRAMME`, title: "Weekly Course Programme & Calendar" },
        rotas: { kicker: `${semTitle.toUpperCase()} • FE ORAL ROTAS`, title: "Formative Evaluation Tutorial Rotas" },
        groups: { kicker: `${semTitle.toUpperCase()} • ROSTERS & ATTENDANCE`, title: "Student Groups & Absence Logger" },
        evaluations: { kicker: `${semTitle.toUpperCase()} • EVALUATION`, title: "Evaluation Grading & Criteria Rubrics" },
        grading: { kicker: `${semTitle.toUpperCase()} • EVALUATION`, title: "Evaluation Grading & Criteria Rubrics" },
        rubrics: { kicker: `${semTitle.toUpperCase()} • EVALUATION`, title: "Evaluation Grading & Criteria Rubrics" },
        portfolio: { kicker: `${semTitle.toUpperCase()} • PORTFOLIOS`, title: "Student Reflections & Keyword Analytics" }
      };
      const meta = metaMap[tabKey];
      if (!meta) return '';
      return `
        <div class="space-y-1.5 border-b border-slate-200 pb-4">
          <div class="font-mono text-xs uppercase tracking-wider text-slate-500">${meta.kicker}</div>
          <h2 class="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">${meta.title}</h2>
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
