const r=`/* Application controls only. Researcher-authored content keeps its own styles.\r
   One set of values for the whole application (2026-11-17), taken from artifacts/redesign-samples-2026-11-06/sample.html. (removed 2026-11-20; in git at 61ea175) */\r
/* Width thresholds shared by component media/container queries (custom properties cannot be queried):\r
   wide = 960px; spacious = 1600px. The product is used on a PC (940px and wider, with a mouse); there are no phone\r
   or touch layouts (removed 2026-11-26). Use width < threshold for the narrower layout. */\r
:root {\r
  --ui-bg: #f3f4f6;\r
  --ui-bg-sunken: #eceef2;\r
  --ui-surface: #ffffff;\r
  --ui-ink: #1b1e22;\r
  --ui-ink-secondary: #454b55;\r
  --ui-muted: #6b717a;\r
  --ui-line: #e3e6ea;\r
  --ui-line-strong: #c3c8d0;\r
  --ui-dark-surface: #2e3136;\r
  --ui-accent: #2f5fd0;\r
  --ui-accent-strong: #2551b8;\r
  --ui-accent-soft: #e8eefc;\r
  --ui-accent-ink: #163275;\r
  --ui-on-accent: #ffffff;\r
  --ui-danger: #b3261e;\r
  --ui-danger-strong: #86271f;\r
  --ui-danger-soft: #f8e4e1;\r
  --ui-danger-line: #edc3be;\r
  --ui-warn: #8a5a00;\r
  --ui-warn-ink: #6b4600;\r
  --ui-warn-soft: #fbf1db;\r
  --ui-warn-line: #ecd9ae;\r
  --ui-ok: #1e7a46;\r
  --ui-ok-soft: #e3f1e5;\r
  --ui-ok-line: #c7e2cc;\r
  --ui-accent-line: #c9d6f5;\r
  /* Inline code, code blocks and table headers in editor and respondent views. */\r
  /* Syntax highlighting shared by code editors, rich text and the respondent view. */\r
  --ui-sh-comment: #64748b;\r
  --ui-sh-string: #0f766e;\r
  --ui-sh-number: #905b00;\r
  --ui-sh-keyword: #6d28d9;\r
  --ui-sh-literal: #b91c1c;\r
  --ui-sh-tag: #1d4ed8;\r
  --ui-sh-attribute: #8a5b0a;\r
  --ui-focus-ring: 0 0 0 3px rgb(47 95 208 / .18);\r
  --ui-focus-ring-danger: 0 0 0 3px var(--ui-danger-soft);\r
  /* Type (2026-11-20): four sizes, two line heights, two weights. Nothing else is written as a number. */\r
  --ui-type-body: 14px;\r
  --ui-type-heading: 16px;\r
  /* The researcher's own text (question bodies, endings) where it sets no size: the rich text editor's 「16」 and\r
     「1.75倍」. The editor and the respondent screen both read these, so what the editor shows is what respondents\r
     see (2026-11-26). */\r
  --ui-type-content: 16px;\r
  --ui-leading-content: 1.75;\r
  /* The respondent screen's own words and controls (choices, inputs, buttons) take the same size as that text. */\r
  --ui-type-answer: var(--ui-type-content);\r
  --ui-type-answer-heading: 20px;\r
  /* line: one-line things whose height is set (buttons, tabs, selects, chips); text: every other text. */\r
  --ui-leading-line: 1;\r
  --ui-leading-text: 1.5;\r
  /* regular: text, labels, notes, choices; strong: things you press, headings, what is chosen, names. */\r
  --ui-weight-regular: 400;\r
  --ui-weight-strong: 600;\r
  --ui-radius: 8px;\r
  /* Alias of --ui-radius (kept for the screens that still use the old name). */\r
  --ui-radius-sm: var(--ui-radius);\r
  --ui-radius-lg: 16px;\r
  --ui-radius-xs: 4px;\r
  --ui-shadow-surface: 0 1px 2px rgb(16 24 40 / .06), 0 1px 3px 1px rgb(16 24 40 / .05);\r
  /* Old screens only (style.css, LibraryDialog.css). The parts use the one control height (--ui-btn-h, 36px);\r
     do not use these in new code. */\r
  --ui-control-height: 34px;\r
  --ui-control-height-sm: 28px;\r
  /* Respondent controls are as tall as the administration's (2026-11-26, chosen with samples): a PC screen. */\r
  --ui-answer-height: var(--ui-btn-h);\r
  --ui-answer-px: 16px;\r
  --ui-answer-icon: 20px;\r
  --ui-answer-textarea-py: 10px;\r
  --ui-link-px: 6px;\r
  --ui-notice-mark: 32px;\r
  --ui-notice-py: 14px;\r
  --ui-gap-sm: 8px;\r
  --ui-gap-md: 12px;\r
  --ui-gap-lg: 16px;\r
  --ui-gap-xl: 28px;\r
  --ui-field-gap: 6px;\r
  --ui-option-px: 16px;\r
  /* One line of choice text (16px × 1.5) with a 1px frame comes to the control height. */\r
  --ui-option-py: 5px;\r
  --ui-option-control: 20px;\r
  --ui-option-inner-gap: 12px;\r
  --ui-panel-max: 46rem;\r
  --ui-panel-pad: 2rem;\r
  --ui-rscreen-pad: 32px 16px 64px;\r
  --ui-overlay: rgb(29 33 37 / .42);\r
  --ui-shadow-overlay: 0 4px 8px 3px rgb(16 24 40 / .10), 0 1px 3px rgb(16 24 40 / .14);\r
  --ui-font: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Noto Sans JP", sans-serif;\r
  /* Data names and codes. */\r
  --ui-font-mono: "Cascadia Code", Consolas, ui-monospace, SFMono-Regular, Menlo, monospace;\r
  /* Layers over the page (2026-11-21), lowest first. A sheet beside the content (the narrow right sheet, a floating\r
     panel), the bottom dock, the dimmed scrim behind a drawer, toasts, then popovers and drawers; tooltips are above\r
     everything. Toasts sit above the scrim so a message stays readable while a drawer is open; a sheet that dims the\r
     page puts its own scrim just under itself (calc(var(--ui-layer-sheet) - 1)). */\r
  --ui-layer-sheet: 30;\r
  --ui-layer-dock: 40;\r
  --ui-layer-scrim: 45;\r
  --ui-layer-toast: 50;\r
  --ui-layer-popover: 60;\r
  --ui-layer-tooltip: 1000;\r
\r
  /* Part sizes (2026-11-20). Each part in src/admin/parts takes its size only from these, so one change here\r
     changes that part everywhere. An icon-only button is a square of the same height: an icon needs less room\r
     around it than text does. */\r
  /* A container's corner is its content's corner plus its inner padding: a menu (8px rows, 8px padding) is 16px\r
     like every surface; a tab group (8px tabs, 4px padding) is 12px. */\r
  --ui-group-pad: 4px;\r
  --ui-radius-group: calc(var(--ui-radius) + var(--ui-group-pad));\r
  --ui-menu-pad: 8px;\r
  /* Busy indicators (2026-11-20): one calm motion everywhere — a slow, even turn of a short arc on a faint ring.\r
     Easing in and out made it look like stopping and starting, so the turn is linear. */\r
  --ui-spin: 0.8s;\r
  --ui-spin-ease: linear;\r
  --ui-spin-track: var(--ui-line);\r
  --ui-spin-arc: var(--ui-muted);\r
  --ui-busy-slide: 1.2s;\r
  --ui-btn-h: 36px;\r
  --ui-btn-px: 14px;\r
  --ui-btn-gap: 6px;\r
  --ui-icon: 18px;\r
  --ui-icon-sm: 16px;\r
  --ui-tab-h: 36px;\r
  --ui-tab-px: 14px;\r
  --ui-field-h: 36px;\r
  --ui-field-px: 12px;\r
  --ui-switch-w: 40px;\r
  --ui-switch-h: 24px;\r
  --ui-row-h: 40px;\r
  --ui-row-px: 12px;\r
  --ui-row-gap: 10px;\r
  --ui-rail-w: 56px;\r
  --ui-rail-btn: 40px;\r
  --ui-menu-row-h: 36px;\r
  --ui-menu-px: 14px;\r
  --ui-card-head-h: 52px;\r
  --ui-card-px: 20px;\r
  --ui-card-py: 16px;\r
  --ui-table-row-h: 44px;\r
  --ui-table-px: 16px;\r
}\r
`,e=`:root {\r
  --sp-bg: var(--ui-bg);\r
  --sp-panel: var(--ui-surface);\r
  --sp-ink: var(--ui-ink);\r
  --sp-muted: var(--ui-muted);\r
  --sp-line: var(--ui-line);\r
  --sp-accent: var(--ui-accent);\r
  --sp-accent-ink: var(--ui-on-accent);\r
  --sp-accent-soft: var(--ui-accent-soft);\r
  --sp-danger: var(--ui-danger);\r
  --sp-danger-soft: var(--ui-danger-soft);\r
  --sp-warn-soft: var(--ui-warn-soft);\r
  --sp-focus: var(--ui-accent);\r
  --sp-radius: var(--ui-radius);\r
  color-scheme: light;\r
}\r
\r
.sp-button, :where(.survey-script-ui button) {\r
  display: inline-flex; align-items: center; justify-content: center;\r
  height: var(--ui-answer-height); padding: 0 var(--ui-answer-px);\r
  font: inherit; font-size: var(--ui-type-answer); line-height: var(--ui-leading-line); font-weight: var(--ui-weight-strong); color: var(--ui-ink); text-decoration: none;\r
  background: var(--ui-surface); border: 1px solid var(--ui-line-strong); border-radius: var(--sp-radius); cursor: pointer;\r
}\r
.sp-button:hover:not(:disabled), :where(.survey-script-ui button:hover:not(:disabled)) { background: var(--ui-accent-soft); color: var(--ui-accent-ink); }\r
.sp-button--primary { background: var(--sp-accent); border-color: var(--sp-accent); color: var(--sp-accent-ink); }\r
.sp-button--primary:hover:not(:disabled) { background: var(--ui-accent-strong); border-color: var(--ui-accent-strong); }\r
.sp-button--danger { background: var(--sp-danger); border-color: var(--sp-danger); color: var(--ui-on-accent); }\r
.sp-button--danger:hover:not(:disabled) { background: var(--ui-danger-strong); border-color: var(--ui-danger-strong); }\r
.sp-button:disabled, :where(.survey-script-ui button:disabled) { opacity: 0.5; cursor: not-allowed; }\r
.sp-button[hidden] { display: none; }\r
\r
\r
.sp-choices { display: grid; gap: 0.5rem; }\r
.sp-choices--horizontal { display: flex; flex-wrap: wrap; gap: 0.5rem; }\r
.sp-choices--horizontal .sp-choice { flex: 1 1 auto; min-width: 0; max-width: 100%; align-items: flex-start; }\r
.sp-choices--horizontal .sp-choice input { font: inherit; margin-top: calc((1lh - 1.2rem) / 2); }\r
.sp-choice {\r
  display: flex; align-items: center; gap: 0.75rem;\r
  min-height: var(--ui-answer-height); padding: var(--ui-option-py) var(--ui-option-px); line-height: var(--ui-leading-text);\r
  background: var(--sp-panel); border: 1px solid var(--sp-line); border-radius: var(--sp-radius); cursor: pointer;\r
}\r
.sp-choice:hover { border-color: var(--ui-line-strong); }\r
.sp-choice:has(input:checked) { border-color: var(--sp-accent); background: var(--sp-accent-soft); }\r
.sp-choice:has(input:disabled) { cursor: default; opacity: 0.75; }\r
.sp-choice input { flex: none; width: 1.2rem; height: 1.2rem; margin: 0; accent-color: var(--sp-accent); }\r
.sp-choice > span { overflow-wrap: anywhere; min-width: 0; }
.sp-choice > span:not(.survey-html) { white-space: pre-wrap; }
.sp-choice > .survey-html > :first-child { margin-top: 0; }
.sp-choice > .survey-html > :last-child { margin-bottom: 0; }\r
.sp-choice--exclusive { border-style: dashed; }\r
\r
.sp-input, :where(.survey-script-ui input:not([type]), .survey-script-ui input:is([type="text"],[type="number"],[type="email"],[type="url"],[type="password"]), .survey-script-ui textarea, .survey-script-ui select) {\r
  width: 100%; height: var(--ui-answer-height); padding: 0 var(--ui-answer-px); font: inherit; line-height: var(--ui-leading-text); color: inherit;\r
  background: var(--sp-panel); border: 1px solid var(--ui-line-strong); border-radius: var(--sp-radius);\r
}\r
.sp-input:disabled { background: var(--ui-bg); }\r
.sp-input[aria-invalid="true"] { border-color: var(--sp-danger); }\r
textarea.sp-input { height: auto; resize: vertical; min-height: 7rem; padding: var(--ui-answer-textarea-py) var(--ui-answer-px); }\r
.sp-input--number { max-width: 14rem; }\r
.sp-input--dropdown {\r
  max-width: 26rem; cursor: pointer; appearance: none; padding-right: 2.5rem;\r
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%235f6368' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");\r
  background-repeat: no-repeat; background-position: right 0.875rem center; background-size: 1rem;\r
}\r
\r
\r
.sp-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 0.75rem; margin-top: 1rem; }\r
\r
.sp-button:focus-visible, .sp-choice input:focus-visible { outline: 2px solid var(--sp-focus); outline-offset: 2px; }\r
.sp-input:focus { outline: none; border-color: var(--sp-focus); box-shadow: var(--ui-focus-ring); }\r
\r
:where(.survey-script-ui input,.survey-script-ui select,.survey-script-ui textarea) { accent-color:var(--sp-accent); }\r
:where(.survey-script-ui button,.survey-script-ui input,.survey-script-ui select,.survey-script-ui textarea):focus-visible { outline:2px solid var(--sp-focus); outline-offset:2px; }\r
`,n=`/* Respondent-size parts without React (2026-11-20): the same looks as Button (answer size), TextInput, TextArea,\r
   Select, OptionCards, NoticeBand, RespondentScreen and RespondentPanel in src/admin/parts, as plain classes for\r
   pages that cannot run the app's code — inside a script iframe (body.survey-script-ui) and the server-made\r
   404/500 page (server/api/src/error_page.rs).\r
\r
   How to include it: put src/shared/ui-tokens.css first, then this file, in the page's own <style> (both are plain\r
   CSS with no imports or URLs, so they can be inlined as text):\r
     import uiTokens from '../shared/ui-tokens.css?raw';      // Vite (the script iframe host)\r
     import partsStatic from '../shared/parts-static.css?raw';\r
     a style element holding uiTokens then partsStatic (no closing style tag is written here, because this\r
     file itself is inlined into a style element and the tag would end it early)\r
   On the server read both files once at start-up and inline them the same way. Then write HTML with the classes:\r
     <main class="ui-s-page"><section class="ui-s-card">\r
       <h1 class="ui-s-title">…</h1><p class="ui-s-text">…</p>\r
       <div class="ui-s-notice ui-s-notice--error">…</div>\r
       <label class="ui-s-field"><span class="ui-s-label">…</span><input class="ui-s-input"></label>\r
       <label class="ui-s-choice"><input type="radio" name="q"><span>…</span></label>\r
       <div class="ui-s-actions"><a class="ui-s-btn ui-s-btn--link">…</a><button class="ui-s-btn ui-s-btn--primary">…</button></div>\r
     </section></main>\r
   Every class starts with ui-s- so it never meets a React part's class. Colours, corners, shadows and the press\r
   weight are the shared tokens; the sizes below are the respondent sizes of parts.css and tools-layout.css. */\r
:root {\r
  --ui-s-type: var(--ui-type-answer);\r
  --ui-s-title: var(--ui-type-answer-heading);\r
  --ui-s-px: var(--ui-answer-px);\r
  --ui-s-gap: var(--ui-gap-md);\r
  --ui-s-link-px: var(--ui-link-px);\r
  --ui-s-control: var(--ui-option-control);\r
  --ui-s-option-py: var(--ui-option-py);\r
  --ui-s-textarea-py: var(--ui-answer-textarea-py);\r
  --ui-s-notice-py: var(--ui-notice-py);\r
  --ui-s-notice-mark: var(--ui-notice-mark);\r
  --ui-s-panel-max: var(--ui-panel-max);\r
  --ui-s-panel-pad: var(--ui-panel-pad);\r
  --ui-s-page-pad: var(--ui-rscreen-pad);\r
  --ui-s-field-gap: var(--ui-field-gap);\r
  --ui-s-stack-gap: var(--ui-gap-xl);\r
}\r
\r
/* The page and the white card (RespondentScreen, RespondentPanel). */\r
.ui-s-page { box-sizing:border-box; min-height:100vh; min-height:100dvh; margin:0; padding:var(--ui-s-page-pad); background:var(--ui-bg); color:var(--ui-ink); font:var(--ui-weight-regular) var(--ui-s-type)/var(--ui-leading-text) var(--ui-font); }\r
.ui-s-card { box-sizing:border-box; container:ui-static-panel / inline-size; display:flex; flex-direction:column; gap:var(--ui-s-stack-gap); width:100%; max-width:var(--ui-s-panel-max); margin:0 auto; padding:var(--ui-s-panel-pad); border-radius:var(--ui-radius-lg); background:var(--ui-surface); box-shadow:var(--ui-shadow-surface); color:var(--ui-ink); font:var(--ui-weight-regular) var(--ui-s-type)/var(--ui-leading-text) var(--ui-font); }\r
.ui-s-title { margin:0; color:var(--ui-ink); font-size:var(--ui-s-title); line-height:var(--ui-leading-text); font-weight:var(--ui-weight-strong); }\r
.ui-s-text { margin:0; overflow-wrap:anywhere; }\r
.ui-s-muted { color:var(--ui-muted); }\r
\r
/* Buttons: default (bordered), primary, link (underlined, a light way out). */\r
.ui-s-btn { box-sizing:border-box; display:inline-flex; align-items:center; justify-content:center; gap:var(--ui-s-field-gap); height:var(--ui-answer-height); padding:0 var(--ui-s-px); border:0; border-radius:var(--ui-radius); background:var(--ui-surface); box-shadow:inset 0 0 0 1px var(--ui-line-strong); color:var(--ui-ink); font:var(--ui-weight-strong) var(--ui-s-type)/var(--ui-leading-line) var(--ui-font); text-decoration:none; white-space:nowrap; cursor:pointer; }\r
.ui-s-btn:hover { background:var(--ui-accent-soft); color:var(--ui-accent-ink); }\r
.ui-s-btn--primary { background:var(--ui-accent); box-shadow:none; color:var(--ui-on-accent); }\r
.ui-s-btn--primary:hover { background:var(--ui-accent-strong); color:var(--ui-on-accent); }\r
.ui-s-btn--link { padding:0 var(--ui-s-link-px); background:transparent; box-shadow:none; color:var(--ui-accent); text-decoration:underline; text-underline-offset:3px; }\r
.ui-s-btn--link:hover { background:transparent; color:var(--ui-accent-ink); text-decoration-thickness:2px; }\r
.ui-s-btn:disabled, .ui-s-btn[aria-disabled="true"] { opacity:.45; cursor:default; pointer-events:none; }\r
.ui-s-actions { display:flex; flex-wrap:wrap; align-items:center; justify-content:flex-end; gap:var(--ui-s-gap); }\r
\r
/* A labelled field: the label, the control, then a hint or an error. */\r
.ui-s-field { display:flex; flex-direction:column; gap:var(--ui-s-field-gap); min-width:0; }\r
.ui-s-label { color:var(--ui-ink); font-weight:var(--ui-weight-strong); }\r
.ui-s-hint { color:var(--ui-muted); font-size:var(--ui-type-body); }\r
.ui-s-error { color:var(--ui-danger); font-size:var(--ui-type-body); }\r
\r
/* Text box, multi-line text box and drop-down. */\r
.ui-s-input, .ui-s-textarea, .ui-s-select { box-sizing:border-box; width:100%; min-width:0; height:var(--ui-answer-height); margin:0; padding:0 var(--ui-s-px); border:1px solid var(--ui-line-strong); border-radius:var(--ui-radius); background:var(--ui-surface); color:var(--ui-ink); font:var(--ui-weight-regular) var(--ui-s-type)/var(--ui-leading-text) var(--ui-font); }\r
.ui-s-textarea { display:block; height:auto; min-height:calc(var(--ui-answer-height) * 2.5); padding:var(--ui-s-textarea-py) var(--ui-s-px); line-height:var(--ui-leading-text); resize:none; }\r
.ui-s-select { cursor:pointer; }\r
.ui-s-input:focus, .ui-s-textarea:focus, .ui-s-select:focus { outline:none; border-color:var(--ui-accent); box-shadow:var(--ui-focus-ring); }\r
.ui-s-input[aria-invalid="true"], .ui-s-textarea[aria-invalid="true"], .ui-s-select[aria-invalid="true"] { border-color:var(--ui-danger); }\r
.ui-s-input:disabled, .ui-s-textarea:disabled, .ui-s-select:disabled { background:var(--ui-bg); color:var(--ui-muted); }\r
\r
/* Checkbox and radio rows (OptionCards). */\r
.ui-s-choices { display:grid; gap:var(--ui-s-field-gap); }\r
.ui-s-choice { box-sizing:border-box; display:flex; align-items:center; gap:var(--ui-s-gap); min-height:var(--ui-answer-height); padding:var(--ui-s-option-py) var(--ui-s-px); border:1px solid var(--ui-line-strong); border-radius:var(--ui-radius); background:var(--ui-surface); color:var(--ui-ink); font:var(--ui-weight-regular) var(--ui-s-type)/var(--ui-leading-text) var(--ui-font); cursor:pointer; }\r
.ui-s-choice input { flex:none; width:var(--ui-s-control); height:var(--ui-s-control); margin:0; accent-color:var(--ui-accent); cursor:pointer; }\r
.ui-s-choice > span { flex:1; min-width:0; overflow-wrap:anywhere; }\r
.ui-s-choice:hover { border-color:var(--ui-accent); }\r
.ui-s-choice:has(input:checked) { border-color:var(--ui-accent); background:var(--ui-accent-soft); box-shadow:inset 0 0 0 1px var(--ui-accent); }\r
.ui-s-choice:has(input:disabled) { opacity:.45; cursor:default; }\r
\r
/* A band telling something about the whole page (NoticeBand): a white face with a thin line, and at its left a small\r
   pale square in the kind's colour with its sign (NoticeMark). The square is drawn by ::before, so the markup stays\r
   the same (a title and a line, or one line); the sign is a text character because this file has no URLs or icons. */\r
.ui-s-notice { box-sizing:border-box; display:grid; grid-template-columns:var(--ui-s-notice-mark) minmax(0, 1fr); align-items:center; gap:2px var(--ui-s-gap); padding:var(--ui-s-notice-py) var(--ui-card-px) var(--ui-s-notice-py) var(--ui-s-notice-py); border-radius:var(--ui-radius-lg); background:var(--ui-surface); box-shadow:inset 0 0 0 1px var(--ui-line); color:var(--ui-ink-secondary); font:var(--ui-weight-regular) var(--ui-s-type)/var(--ui-leading-text) var(--ui-font); }\r
.ui-s-notice:has(> strong)::before { grid-row:span 2; }\r
.ui-s-notice::before { content:"i"; align-self:start; display:grid; place-items:center; width:var(--ui-s-notice-mark); height:var(--ui-s-notice-mark); border-radius:var(--ui-radius); background:var(--ui-accent-soft); color:var(--ui-accent); font:var(--ui-weight-strong) var(--ui-s-type)/var(--ui-leading-line) var(--ui-font); }\r
.ui-s-notice strong { color:var(--ui-ink); font-weight:var(--ui-weight-strong); }\r
.ui-s-notice--ok::before { content:"✓"; background:var(--ui-ok-soft); color:var(--ui-ok); }\r
.ui-s-notice--warn::before { content:"!"; background:var(--ui-warn-soft); color:var(--ui-warn); }\r
.ui-s-notice--error::before { content:"!"; background:var(--ui-danger-soft); color:var(--ui-danger); }\r
.ui-s-notice--error strong { color:var(--ui-danger-strong); }\r
\r
.ui-s-btn:focus-visible, .ui-s-choice:has(input:focus-visible) { outline:2px solid var(--ui-accent); outline-offset:2px; }\r
.ui-s-choice input:focus-visible { outline:none; }\r
`;export{n as p,e as r,r as u};
