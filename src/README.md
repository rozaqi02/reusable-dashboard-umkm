# Source Layout

Folder `src` adalah source code library yang dipublish ke npm.

Struktur utama:

1. `presentation/`: komponen UI dashboard reusable.
2. `config/`: widget configuration per domain.
3. `data-adapter/`: transform data ke format widget standar.
4. `data-source/`: connector data source (Supabase/API).
5. `hooks/`: orkestrasi state, fetch, refresh, live update.
6. `utils/`: helper format, date range, i18n labels.

Entry point package ada di `src/index.js`.
