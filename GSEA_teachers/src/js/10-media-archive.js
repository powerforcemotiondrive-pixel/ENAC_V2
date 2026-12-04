// <!-- MEDIA_ARCHIVE_DATA_START -->
window.MEDIA_ARCHIVE_DATA = {
  "news": [
    {
      "title": "Airlines Face New Flight Deck Audio Rules",
      "url": "https://www.bbc.com/news/articles/cm9wz01dx8xro"
    },
    {
      "title": "The Peruvian Hotel with a Terrifying Check-In",
      "url": "https://www.bbc.com/travel/article/20261028-the-peruvian-hotel-with-a-terrifying-check-in"
    }
  ],
  "films": [
    {
      "title": "Primetime (2026) • Dir. Lance Oppenheim",
      "url": "https://www.imdb.com/title/tt34206385/"
    },
    {
      "title": "Hope (호프) (2026) • Dir. Na Hong-jin",
      "url": "https://www.imdb.com/title/tt27369017/"
    },
    {
      "title": "Anatomy of a Fall (2023) • Dir. Justine Triet",
      "url": "https://www.imdb.com/title/tt17009710/"
    },
    {
      "title": "Perfect Days (2023) • Dir. Wim Wenders",
      "url": "https://www.imdb.com/title/tt27503884/"
    },
    {
      "title": "Past Lives (2023) • Dir. Celine Song",
      "url": "https://www.imdb.com/title/tt13238346/"
    }
  ]
};
// <!-- MEDIA_ARCHIVE_DATA_END -->

    function openMediaArchiveModal(type) {
      const modal = document.getElementById("media-archive-modal");
      const titleEl = document.getElementById("archive-modal-title");
      const iconEl = document.getElementById("archive-modal-icon");
      const listEl = document.getElementById("archive-modal-list");
      if (!modal || !listEl) return;

      const isNews = type === "news";
      if (iconEl) iconEl.textContent = isNews ? "" : "";
      if (titleEl) titleEl.textContent = isNews ? "Previous News Articles" : "Previous Film Recommendations";

      const items = isNews ? (window.MEDIA_ARCHIVE_DATA?.news || []) : (window.MEDIA_ARCHIVE_DATA?.films || []);
      if (!items || items.length === 0) {
        listEl.innerHTML = '<p class="py-6 text-xs text-slate-400 italic text-center">No previous items archived yet.</p>';
      } else {
        listEl.innerHTML = items.map(item => `
          <a 
            href="${item.url}" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="flex items-center justify-between py-2.5 px-2 hover:bg-slate-50 rounded-lg transition-colors group cursor-pointer text-xs"
            title="Open link in new tab ↗"
          >
            <span class="text-slate-800 font-medium group-hover:text-amber-600 transition-colors line-clamp-1 pr-3">
              ${item.title}
            </span>
            <span class="text-slate-400 group-hover:text-amber-600 shrink-0 text-xs font-mono font-bold">↗</span>
          </a>
        `).join("");
      }

      modal.classList.remove("hidden");
    }

    function closeMediaArchiveModal() {
      const modal = document.getElementById("media-archive-modal");
      if (modal) modal.classList.add("hidden");
    }

    window.CURATED_WEB_DIRECTORY = [
      {
        category: "News & Current Affairs",
        sites: [
          { name: "BBC News", url: "https://www.bbc.com/news", desc: "Global and UK breaking news & warm-up articles" },
          { name: "The Guardian", url: "https://www.theguardian.com", desc: "International news, environment & opinion" },
          { name: "Reuters", url: "https://www.reuters.com", desc: "Factual global wire reporting" }
        ]
      },
      {
        category: "Aviation & Operations",
        sites: [
          { name: "SKYbrary", url: "https://skybrary.aero", desc: "EUROCONTROL operational safety & ATC reference" },
          { name: "FlightGlobal", url: "https://www.flightglobal.com", desc: "Commercial aviation & airline industry news" },
          { name: "Simple Flying", url: "https://simpleflying.com", desc: "Accessible daily commercial aviation features" },
          { name: "Flightradar24 Blog", url: "https://www.flightradar24.com/blog", desc: "Live flight tracking & route analysis" }
        ]
      },
      {
        category: "Culture, Cinema & Ideas",
        sites: [
          { name: "BBC Travel", url: "https://www.bbc.com/travel", desc: "Global mobility, tourism & cultural stories" },
          { name: "BBC Future", url: "https://www.bbc.com/future", desc: "Science, technology & climate transition" },
          { name: "BFI", url: "https://www.bfi.org.uk", desc: "British Film Institute & international cinema criticism" },
          { name: "MUBI Notebook", url: "https://mubi.com/en/notebook", desc: "Global arthouse film essays" },
          { name: "Aeon", url: "https://aeon.co", desc: "Long-form essays & short documentaries on society" },
          { name: "The Conversation", url: "https://theconversation.com/uk", desc: "Academic research written for general readers" }
        ]
      }
    ];

    function openWebDirectoryModal() {
      const modal = document.getElementById("web-directory-modal");
      const listEl = document.getElementById("web-directory-list");
      if (!modal || !listEl) return;

      listEl.innerHTML = (window.CURATED_WEB_DIRECTORY || []).map(section => `
        <div class="space-y-1.5">
          <div class="font-mono text-[11px] uppercase tracking-wider text-[#0284c7] font-semibold pb-1 border-b border-slate-200">
            ${escapeHtml(section.category)}
          </div>
          <div class="divide-y divide-slate-100">
            ${(section.sites || []).map(site => `
              <a
                href="${escapeHtml(site.url)}"
                target="_blank"
                rel="noopener noreferrer"
                class="flex items-center justify-between gap-3 py-2 px-2 hover:bg-slate-50 rounded-md transition-colors group text-xs"
                title="Open ${escapeHtml(site.name)} in new tab ↗"
              >
                <div class="min-w-0">
                  <span class="font-semibold text-slate-900 group-hover:text-[#0284c7] transition-colors">${escapeHtml(site.name)}</span>
                  <span class="text-slate-500 ml-2">&mdash; ${escapeHtml(site.desc)}</span>
                </div>
                <span class="text-slate-400 group-hover:text-[#0284c7] shrink-0 font-mono font-bold">&nearr;</span>
              </a>
            `).join("")}
          </div>
        </div>
      `).join("");

      modal.classList.remove("hidden");
    }

    function closeWebDirectoryModal() {
      const modal = document.getElementById("web-directory-modal");
      if (modal) modal.classList.add("hidden");
    }

    window.openWebDirectoryModal = openWebDirectoryModal;
    window.closeWebDirectoryModal = closeWebDirectoryModal;

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const dirModal = document.getElementById("web-directory-modal");
        if (dirModal && !dirModal.classList.contains("hidden")) {
          closeWebDirectoryModal();
        }
      }
    });
