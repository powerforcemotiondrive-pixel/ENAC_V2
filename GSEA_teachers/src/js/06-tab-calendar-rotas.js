// ============================================================================
    function renderRotasTab(sem) {
      if (!sem.rotas || (!sem.rotas.ag && !sem.rotas.at)) {
        // Fallback for other semesters
        return `
          <div class="bg-white rounded-none p-5 sm:p-6 border border-slate-200 space-y-4 print-card">
            <div class="p-6 text-center text-slate-500 text-sm">Rotas for ${sem.title} are scheduled closer to evaluation dates.</div>
          </div>
        `;
      }

      const activeTrack = sem.rotas[activeRotaTrack] || sem.rotas.at || sem.rotas.ag;
      const currentFe = activeTrack.fes[activeRotaFe] || activeTrack.fes[Object.keys(activeTrack.fes)[0]];

      const availableGroups = [];
      if (currentFe.groupA) availableGroups.push({ key: "groupA", letter: "A", name: "Group A", teacher: currentFe.groupA.teacher, slots: currentFe.groupA.slots });
      if (currentFe.groupB) availableGroups.push({ key: "groupB", letter: "B", name: "Group B", teacher: currentFe.groupB.teacher, slots: currentFe.groupB.slots });
      if (currentFe.groupC) availableGroups.push({ key: "groupC", letter: "C", name: "Group C", teacher: currentFe.groupC.teacher, slots: currentFe.groupC.slots });
      if (currentFe.groupD) availableGroups.push({ key: "groupD", letter: "D", name: "Group D", teacher: currentFe.groupD.teacher, slots: currentFe.groupD.slots });

      const maxSlots = Math.max(4, ...availableGroups.map(g => (g.slots || []).length));

      return `
        <div class="space-y-4">
          <!-- Main Rotas Table Card -->
          <div class="bg-white rounded-none p-5 sm:p-6 border border-slate-200 space-y-5 print-card">
          <!-- Controls: Track Selector & Milestone Selector -->
          <div class="no-print bg-slate-50 rounded-none p-3 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <!-- Track Switcher -->
            <div class="flex items-center gap-2">
              <span class="font-mono text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Track:</span>
              <div class="inline-flex rounded-md border border-slate-200 p-0.5 bg-white">
                ${sem.rotas.ag ? `
                  <button type="button" onclick="setRotaTrack('ag')" class="px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${activeRotaTrack === 'ag' ? 'bg-[#009FE3] text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}">
                    General English (AG • ${sem.rotas.ag.code || 'LV101E'})
                  </button>
                ` : ''}
                ${sem.rotas.at ? `
                  <button type="button" onclick="setRotaTrack('at')" class="px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${activeRotaTrack === 'at' ? 'bg-[#009FE3] text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}">
                    Technical English (AT • ${sem.rotas.at.code || 'LV125E'})
                  </button>
                ` : ''}
              </div>
            </div>

            <!-- Milestone Switcher -->
            <div class="flex items-center gap-2">
              <span class="font-mono text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Milestone:</span>
              <div class="inline-flex rounded-md border border-slate-200 p-0.5 bg-white">
                ${Object.keys(activeTrack.fes || {}).map(feKey => {
                  const fe = activeTrack.fes[feKey];
                  const num = Number(feKey);
                  return `
                    <button type="button" onclick="setRotaFe(${num})" class="px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer tabular-nums ${activeRotaFe === num ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}">
                      FE${num} (${fe.week || 'Week'})
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <!-- Active Milestone Overview Banner -->
          <div class="p-4 bg-slate-50 border border-slate-200 rounded-none flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2 py-0.5 rounded-sm text-[11px] font-mono font-semibold uppercase text-white ${activeRotaTrack === 'at' ? 'bg-[#1e293b]' : 'bg-[#0284c7]'}">
                  ${activeTrack.code}
                </span>
                <h3 class="text-sm font-semibold text-slate-900">${currentFe.title}</h3>
                <span class="text-xs font-mono font-semibold text-amber-900 bg-amber-400/20 border border-amber-400/60 px-2 py-0.5 rounded-sm tabular-nums">${currentFe.week}</span>
              </div>
              <p class="text-xs text-slate-600 mt-1 tabular-nums">${currentFe.dateStr} • ${activeTrack.schedule}</p>
            </div>
            <div class="text-xs space-y-0.5 sm:text-right">
              ${availableGroups.map(g => `<div><span class="text-slate-500 font-medium">Group ${g.letter}:</span> <strong class="text-slate-900">${g.teacher}</strong></div>`).join('')}
            </div>
          </div>

          <!-- Dynamic Slots Table -->
          <div class="overflow-x-auto border border-slate-200 rounded-none">
            <table class="w-full text-left text-xs border-collapse">
              <thead>
                <tr class="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200 uppercase tracking-wider text-[10px]">
                  <th class="py-3 px-3 w-32">Slot &amp; Time</th>
                  ${availableGroups.map(g => `<th class="py-3 px-3">Group ${g.letter} (${g.teacher})</th>`).join('')}
                  <th class="py-3 px-3 text-right">Length</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200">
                ${Array.from({ length: maxSlots }, (_, idx) => {
                  const firstGrp = availableGroups[0];
                  const slotTime = (firstGrp && firstGrp.slots && firstGrp.slots[idx] && firstGrp.slots[idx].time) || `Slot ${idx + 1}`;
                  return `
                    <tr class="hover:bg-slate-50 transition-colors">
                      <td class="py-3 px-3 font-mono font-semibold text-slate-900 whitespace-nowrap tabular-nums">
                        <span class="text-slate-400 font-normal">Slot ${idx + 1}:</span> ${slotTime}
                      </td>
                      ${availableGroups.map(g => {
                        const s = (g.slots && g.slots[idx]) || { students: [] };
                        return `
                          <td class="py-3 px-3">
                            <div class="flex items-center gap-1.5 flex-wrap">
                              ${(s.students || []).map(st => `<span class="px-2 py-0.5 rounded-sm font-mono font-semibold bg-slate-50 border border-slate-200 text-slate-800" title="${formatStudentName(st)}">${getStudentShortName(st)}</span>`).join('')}
                            </div>
                          </td>
                        `;
                      }).join('')}
                      <td class="py-3 px-3 text-right font-mono text-slate-500 whitespace-nowrap tabular-nums">30 mins</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      `;
    }

    // ============================================================================
    // TAB 3: PROGRAMME & CALENDAR
    // ============================================================================
    function renderCalendarTab(sem) {
      if (!sem.calendar || (!sem.calendar.ag && !sem.calendar.at)) {
        // Fallback for other semesters
        return `
          <div class="bg-white rounded-none p-5 sm:p-6 border border-slate-200 space-y-4 print-card">
            <div class="p-6 text-center text-slate-500 text-sm">Programme scheduled for future terms.</div>
          </div>
        `;
      }

      const activeCal = sem.calendar[activeCalendarTrack] || sem.calendar.at || sem.calendar.ag;

      return `
        <div class="space-y-4">
          <!-- Main Timetable Card -->
          <div class="bg-white rounded-none p-5 sm:p-6 border border-slate-200 space-y-5 print-card">
          <!-- Course Track Switcher -->
          <div class="no-print bg-slate-50 rounded-none p-3 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div class="flex items-center gap-2 flex-wrap">
              <span class="font-mono text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Course Track:</span>
              <div class="inline-flex rounded-md border border-slate-200 p-0.5 bg-white">
                ${sem.calendar.ag ? `
                  <button type="button" onclick="setCalendarTrack('ag')" class="px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${activeCalendarTrack === 'ag' ? 'bg-[#009FE3] text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}">
                    General English (AG • ${sem.calendar.ag.code || 'LV101E'})
                  </button>
                ` : ''}
                ${sem.calendar.at ? `
                  <button type="button" onclick="setCalendarTrack('at')" class="px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${activeCalendarTrack === 'at' ? 'bg-[#009FE3] text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}">
                    Technical English (AT • ${sem.calendar.at.code || 'LV125E'})
                  </button>
                ` : ''}
              </div>
            </div>
            <div class="flex items-center gap-2 text-xs text-slate-600 font-medium flex-wrap">
              <span class="font-mono text-[11px] font-semibold text-slate-700 bg-white px-2 py-0.5 rounded-sm border border-slate-200">${activeCal.code}</span>
              <span>${activeCal.dayTime}</span> • <strong>${activeCal.faculty}</strong>
            </div>
          </div>

          <!-- Module Breakdown Tables -->
          <div class="space-y-4">
            ${activeCal.modules.map(mod => `
              <div class="rounded-none border border-slate-200 overflow-hidden bg-white">
                <div class="px-4 py-2.5 bg-[#1e293b] text-white flex items-center justify-between">
                  <h3 class="text-xs font-semibold uppercase tracking-wider">${mod.title}</h3>
                  <span class="text-[11px] font-mono text-slate-300 font-medium tabular-nums">${mod.weeks}</span>
                </div>
                <div class="overflow-x-auto">
                  <table class="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200 text-[10px] uppercase tracking-wider">
                        <th class="py-2.5 px-3 w-16">Week</th>
                        <th class="py-2.5 px-3 w-28">Date</th>
                        <th class="py-2.5 px-3">Session Title &amp; Topic</th>
                        <th class="py-2.5 px-3 text-right">Session Type</th>
                      </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-200">
                      ${mod.sessions.map(s => {
                        if (s.isHoliday) {
                          return `
                            <tr class="bg-slate-50">
                              <td colspan="4" class="py-2 px-3 text-center text-xs font-semibold text-slate-600">${s.text}</td>
                            </tr>
                          `;
                        }
                        return `
                          <tr class="${s.isFe ? 'bg-amber-400/10 font-semibold ' : 'hover:bg-slate-50'} transition-colors">
                            <td class="py-2.5 px-3 font-mono font-semibold tabular-nums ${s.isFe ? 'text-amber-900' : 'text-slate-700'}">${s.week || '—'}</td>
                            <td class="py-2.5 px-3 font-medium text-slate-600 whitespace-nowrap tabular-nums">${s.date || '—'}</td>
                            <td class="py-2.5 px-3">
                              <div class="font-semibold text-slate-900">${s.title}</div>
                              ${s.subtitle ? `<div class="text-[11px] text-slate-500 mt-0.5">${s.subtitle}</div>` : ''}
                            </td>
                            <td class="py-2.5 px-3 text-right whitespace-nowrap">
                              <span class="px-2 py-0.5 rounded-sm text-[10px] font-semibold font-mono ${s.isFe ? 'bg-amber-400/20 text-amber-900 border border-amber-400/60' : 'bg-slate-100 text-slate-700 border border-slate-200'}">
                                ${s.tag || 'Session'}
                              </span>
                            </td>
                          </tr>
                        `;
                      }).join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
      `;
    }

    // ============================================================================
    // TAB 4: GROUPS AND ABSENCES (POWERED BY GOOGLE FORMS & GOOGLE SHEETS)
