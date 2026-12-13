# Design notes (placeholder mockups, "David Luque")
Tokens (CSS vars in style.css): --bg --fg --mut --acc --line --code --focus; light: #fbf9f4/#1d1d1f/#595961/#a8300b; dark: #17181b/#e9e7e2/#a5a5ae/#ffa270 (all text pairs >= AA 4.5:1; accent is rust/orange, not terminal green).
Type: serif (Charter/Georgia stack) for headings+post body, system sans for UI/home text, mono only for dates, tags, code, prompts, badges.
Theme: prefers-color-scheme by default; button sets data-theme + localStorage "t" (~600 B inline JS).
Layout: 46rem home, 68ch post, mobile first, one breakpoint at 40rem. Cursor blink is CSS-only, off with reduced-motion.
Decisions: career as ol "CHANGELOG"; ls -lt table scrolls horizontally on mobile; no images; "#" links in demo are placeholders.
