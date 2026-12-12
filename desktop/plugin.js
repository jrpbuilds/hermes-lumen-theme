/*!
 * Lumen — a brighter, clearer, more spacious theme for Hermes Desktop.
 *
 * Generated artifact — built from src/ by scripts/build.mjs. Do not edit.
 * The committed desktop/plugin.js must match a fresh `npm run build`;
 * scripts/check-artifact.mjs guards this.
 *
 * SPDX-License-Identifier: MIT
 *
 * Theme registration and a small number of Hermes-specific contrast fixes
 * were informed by Minimalist Themes for Hermes by Miguel Euraque (MIT):
 * https://github.com/mykeura/minimalist-themes-for-hermes
 */


// src/plugin.ts
import { THEMES_AREA } from "@hermes/plugin-sdk";

// src/behaviors/section-glyphs.ts
var SECTION_ICONS = {
  results: "search",
  pinned: "pin",
  "cron jobs": "watch",
  sessions: "comment-discussion",
  projects: "project",
  النتائج: "search",
  المثبتة: "pin",
  "المهام المجدولة": "watch",
  الجلسات: "comment-discussion",
  المشاريع: "project",
  結果: "search",
  ピン留め: "pin",
  セッション: "comment-discussion",
  cronジョブ: "watch",
  プロジェクト: "project",
  результаты: "search",
  закреплённые: "pin",
  "cron-задачи": "watch",
  сеансы: "comment-discussion",
  проекты: "project",
  结果: "search",
  已置顶: "pin",
  会话: "comment-discussion",
  定时任务: "watch",
  项目: "project",
  已釘選: "pin",
  工作階段: "comment-discussion",
  排程任務: "watch",
  專案: "project"
};
var SECTION_HEADER_BUTTON_SELECTOR = "[data-tour='sessions-sidebar'] [data-sessions-mode] > [data-slot='sidebar-group'] > div:first-child button";
var GLYPH_CLASS = "lumen-section-glyph";
function isLumenActive() {
  return document.documentElement?.getAttribute("data-hermes-theme") === "lumen";
}
function undressSectionGlyphs(root) {
  let undressed = 0;
  root.querySelectorAll(`.${GLYPH_CLASS}`).forEach((glyph) => {
    glyph.querySelectorAll(":scope > .codicon").forEach((codicon) => codicon.remove());
    glyph.classList.remove(GLYPH_CLASS);
    undressed += 1;
  });
  return undressed;
}
function dressSectionGlyphs(root) {
  if (!isLumenActive()) {
    return undressSectionGlyphs(root);
  }
  let dressed = 0;
  root.querySelectorAll(SECTION_HEADER_BUTTON_SELECTOR).forEach((button) => {
    const glyph = button.querySelector(`:scope > span:first-child > .dither`);
    if (!(glyph instanceof HTMLElement) || glyph.classList.contains(GLYPH_CLASS)) {
      return;
    }
    const label = (button.querySelector(".min-w-0.truncate")?.textContent ?? "").trim().toLowerCase();
    const enteredProject = button.closest("[data-sessions-mode]")?.hasAttribute("data-sessions-project") ?? false;
    const icon = Object.hasOwn(SECTION_ICONS, label) ? SECTION_ICONS[label] : enteredProject ? "project" : void 0;
    if (!icon) {
      return;
    }
    glyph.classList.add(GLYPH_CLASS);
    const codicon = document.createElement("i");
    codicon.className = `codicon codicon-${icon}`;
    codicon.setAttribute("aria-hidden", "true");
    glyph.append(codicon);
    dressed += 1;
  });
  return dressed;
}
function installSectionGlyphs(ctx) {
  if (typeof document === "undefined" || typeof MutationObserver === "undefined" || !document.documentElement) {
    return;
  }
  let scheduled = null;
  const updateSafely = () => {
    try {
      dressSectionGlyphs(document);
    } catch (error) {
      console.warn("[lumen] failed to dress sessions section glyphs", error);
    }
  };
  const run = () => {
    scheduled = null;
    updateSafely();
  };
  const schedule = () => {
    if (scheduled !== null) {
      return;
    }
    scheduled = setTimeout(run, 100);
  };
  const observer = new MutationObserver(schedule);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-hermes-theme"],
    childList: true,
    subtree: true
  });
  updateSafely();
  const settle = setTimeout(run, 250);
  ctx.onDispose(() => {
    observer.disconnect();
    undressSectionGlyphs(document);
    if (scheduled !== null) {
      clearTimeout(scheduled);
      scheduled = null;
    }
    clearTimeout(settle);
  });
}

// src/behaviors/sidebar-search.ts
var SIDEBAR_SELECTOR = "[data-tour='sessions-sidebar']";
function isSearchWrapper(node, sidebar) {
  if (node.tagName !== "DIV") {
    return false;
  }
  const outer = node.parentElement;
  if (!outer || outer.tagName !== "DIV") {
    return false;
  }
  const content = outer.parentElement;
  return content?.getAttribute("data-slot") === "sidebar-content" && content.parentElement === sidebar;
}
function findSearchInput(target) {
  if (!(target instanceof Element)) {
    return null;
  }
  if (target.closest('input, button, a, [role="button"]')) {
    return null;
  }
  const sidebar = target.closest(SIDEBAR_SELECTOR);
  if (!sidebar) {
    return null;
  }
  let node = target;
  while (node && node !== sidebar) {
    if (isSearchWrapper(node, sidebar)) {
      const input = node.querySelector(':scope > input[type="text"]');
      if (input instanceof HTMLInputElement) {
        return input;
      }
    }
    node = node.parentElement;
  }
  return null;
}
function installSidebarSearchFocus(ctx) {
  if (typeof document === "undefined") {
    return;
  }
  const handlePointerDown = (event) => {
    const input = findSearchInput(event.target);
    if (!input) {
      return;
    }
    event.preventDefault();
    input.focus();
  };
  document.addEventListener("pointerdown", handlePointerDown);
  ctx.onDispose(() => {
    document.removeEventListener("pointerdown", handlePointerDown);
  });
}

// src/lumen-layout.ts
var LAYOUTS_AREA = "layouts";
var LUMEN_LAYOUT_ID = "lumen-layout";
var lumenLayout = {
  type: "split",
  id: "s-mu6n5hwr-9",
  orientation: "row",
  children: [
    {
      type: "group",
      id: "g-mu6n5hwr-6",
      panes: ["sessions", "hermes-bots:pane", "hermes-bots:routines"],
      active: "sessions"
    },
    {
      type: "split",
      id: "s-mu6ow7bj-q",
      orientation: "column",
      children: [
        {
          type: "group",
          id: "g-mu6ow7bj-p",
          panes: ["terminal"],
          active: "terminal",
          minimized: true
        },
        {
          type: "group",
          id: "g-mu6n5hwr-7",
          panes: ["workspace", "plugin-workspace:hermes-bots:group:orchestrator-researcher-reviewer"],
          active: "workspace"
        }
      ],
      weights: [1, 1.5322690217391304]
    },
    {
      type: "group",
      id: "g-mu6n5hwr-8",
      panes: ["files", "review"],
      active: "files"
    }
  ],
  weights: [1, 3.2, 1.2]
};
var layoutContribution = {
  id: LUMEN_LAYOUT_ID,
  area: LAYOUTS_AREA,
  title: "Lumen",
  data: lumenLayout
};

// src/styles/bots.css
var bots_default = '/*\n * Lumen clarity layer — Bots sidebar (the hermes-bots pane; vendored inside\n * Hermes Desktop since v0.23 at apps/desktop/src/plugins/hermes-bots) and\n * its group-chat room. The pane root has no background of its own, so the\n * zone\'s\n * chrome fill showed through a step darker than the sessions sidebar; this\n * layer paints it with the sidebar surface and carries the sessions\'\n * section/row language onto the roster.\n *\n * Radix `asChild` triggers overwrite a row-button\'s own data-slot, so\n * headings carry `tooltip-trigger` and rows carry `context-menu-trigger`\n * (bot rows also `data-roster-key`) — never style roster children via\n * `data-slot=\'row-button\'`. See docs/COMPATIBILITY.md.\n */\n\n/* ==========================================================================\n   Pane surface\n   ========================================================================== */\n\n/*\n * Paint the pane root, not the zone: the zone is shared with the sessions\n * tab. The surface token resolves to transparent under glass mode, so\n * translucency survives. Anchor: the roster toolbar\'s title row, present in\n * every roster state. FRAGILE FALLBACK — the toolbar has no semantic hook, so\n * this remains tied to its exact utility chain.\n */\n:root[data-hermes-theme="lumen"]\n    div.flex.h-full.flex-col:has(> div.flex.items-center.justify-between.gap-2.px-2\\.5.pt-2\\.5.pb-1\\.5) {\n    background: var(--ui-sidebar-surface-background);\n}\n\n/* ==========================================================================\n   Section headings — the sessions pill language\n   ========================================================================== */\n\n/*\n * Foldable roster headings are the roster\'s only uppercase tracking-wider\n * buttons; rows never are. The pill mirrors the sessions section header.\n */\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"] button.uppercase.tracking-wider {\n    /* Sessions pill label typography (SidebarPanelLabel). */\n    letter-spacing: 0.16em;\n    background: var(--lumen-sidebar-section-tint);\n    border-radius: 0.25rem;\n    transition:\n        background-color 120ms ease,\n        box-shadow 120ms ease;\n}\n\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"] button.uppercase.tracking-wider:hover {\n    background: color-mix(in srgb, var(--lumen-accent) 10%, var(--ui-bg-sidebar));\n}\n\n/*\n * Top-level headings — Group chats, each gateway bucket, and (in the flat\n * shape) the user sections. Vertical rhythm stays native; the accent rail is\n * Lumen\'s.\n */\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"] > div > div > button.uppercase.tracking-wider,\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    > div\n    > [data-slot="bots-section"]\n    button.uppercase.tracking-wider {\n    color: var(--theme-primary);\n    box-shadow: inset 2px 0 0 color-mix(in srgb, var(--lumen-accent) 75%, transparent);\n}\n\n/* The gateway glyph ships its own muted color; let it read with the label. */\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    > div\n    > div\n    > button.uppercase.tracking-wider\n    [data-slot="connection-glyph"] {\n    color: inherit;\n}\n\n/*\n * Sessions caret behavior: expanded sections reveal the caret on hover/focus;\n * collapsed sections keep it visible so the expand affordance never hides.\n */\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"] button.uppercase.tracking-wider > .codicon-chevron-right {\n    opacity: 0;\n    transition: opacity 120ms ease;\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    button.uppercase.tracking-wider\n    > .codicon-chevron-right:not(.rotate-90) {\n    opacity: 0.75;\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    button.uppercase.tracking-wider:hover\n    > .codicon-chevron-right,\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    button.uppercase.tracking-wider:focus-visible\n    > .codicon-chevron-right {\n    opacity: 1;\n}\n\n/*\n * Sessions headers trail their caret right after the label; the roster\n * renders it first. Reorder visually with `order` — the DOM (and so\n * screen-reader) order is untouched.\n */\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"] button.uppercase.tracking-wider > .codicon-chevron-right {\n    order: 2;\n}\n\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"] button.uppercase.tracking-wider > span.min-w-0.flex-1 {\n    order: 3;\n}\n\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"] button.uppercase.tracking-wider > span.tabular-nums {\n    order: 4;\n}\n\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"] button.uppercase.tracking-wider > .codicon-debug-disconnect {\n    order: 5;\n}\n\n/* ==========================================================================\n   Section dividers\n   ========================================================================== */\n\n/*\n * One hairline per top-level section, matching the sessions sidebar. In the\n * flat shape the user sections ARE the top level, so they inherit the rule;\n * sections nested inside a gateway bucket keep the drop zone\'s own left rail.\n * Spacing around the hairline stays native.\n */\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"] > div > div {\n    border-top: 1px solid var(--lumen-sidebar-divider);\n}\n\n/* ==========================================================================\n   Rows\n   ========================================================================== */\n\n/*\n * Bot and group rows are exactly the `context-menu-trigger` buttons (bot rows\n * also carry data-roster-key); headings and toolbar controls are\n * tooltip-trigger stamps instead. The sessions rows\' hover/selected language\n * follows.\n */\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    button:is([data-roster-key], [data-slot="context-menu-trigger"]) {\n    transition:\n        background-color 120ms ease,\n        box-shadow 120ms ease;\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    button:is([data-roster-key], [data-slot="context-menu-trigger"]):hover {\n    box-shadow: inset 0 0 0 1px var(--lumen-row-hover-outline);\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    button:is([data-roster-key], [data-slot="context-menu-trigger"])[class*="bg-(--ui-row-active-background)"] {\n    box-shadow: inset 0 0 0 1px var(--lumen-row-selected-outline);\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    button:is([data-roster-key], [data-slot="context-menu-trigger"])[class*="bg-(--ui-row-active-background)"]:hover {\n    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lumen-accent) 52%, transparent);\n}\n\n/* Keep the selected row\'s title prominent without changing its metadata. */\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    button[class*="bg-(--ui-row-active-background)"]\n    [class*="text-[0.8125rem]"] {\n    font-weight: 600;\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    button[class*="bg-(--ui-row-active-background)"]\n    .text-\\(--ui-text-tertiary\\),\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    button[class*="bg-(--ui-row-active-background)"]\n    .text-\\(--ui-text-quaternary\\) {\n    color: color-mix(in srgb, var(--ui-text-secondary) 92%, var(--ui-text-primary)) !important;\n}\n\n/* Titles rest muted and wake on hover/selection, like the sessions rows. */\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    button:is([data-roster-key], [data-slot="context-menu-trigger"])\n    [class*="text-[0.8125rem]"] {\n    color: var(--ui-text-secondary);\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    button:is([data-roster-key], [data-slot="context-menu-trigger"]):hover\n    [class*="text-[0.8125rem]"],\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    button[class*="bg-(--ui-row-active-background)"]\n    [class*="text-[0.8125rem]"] {\n    color: var(--ui-text-primary);\n}\n\n/*\n * Meta lines keep their native size; ages lift to tertiary ink.\n * The selected-row bump above still wins on active rows via its !important.\n */\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    button:is([data-roster-key], [data-slot="context-menu-trigger"])\n    [class*="text-[0.6875rem]"] {\n    color: var(--ui-text-tertiary);\n}\n\n/*\n * Group rows wrap their row button and move up/down column in a two-column\n * grid, so lift the selected/hover band onto the wrapper (`:has()` on the\n * button\'s state classes) and neutralize the button\'s own surface — the band\n * then spans the full row, move controls included. Specificity ladder:\n * hover < selected < selected-and-hovered, so no :not is needed.\n */\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"] div.grid[class*="grid-cols-[minmax(0,1fr)_auto]"] {\n    border-radius: 0.375rem;\n    transition:\n        background-color 120ms ease,\n        box-shadow 120ms ease;\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    div.grid[class*="grid-cols-[minmax(0,1fr)_auto]"]\n    > button:is([data-roster-key], [data-slot="context-menu-trigger"]) {\n    background: transparent;\n    /* Out-ranks the button\'s own selected and hovered rings. */\n    box-shadow: none;\n}\n\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"] div.grid[class*="grid-cols-[minmax(0,1fr)_auto]"]:hover {\n    box-shadow: inset 0 0 0 1px var(--lumen-row-hover-outline);\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    div.grid[class*="grid-cols-[minmax(0,1fr)_auto]"]:has(> button[class*="bg-(--ui-row-active-background)"]) {\n    background: var(--ui-row-active-background);\n    box-shadow: inset 0 0 0 1px var(--lumen-row-selected-outline);\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-slot="bots-roster"]\n    div.grid[class*="grid-cols-[minmax(0,1fr)_auto]"]:has(> button[class*="bg-(--ui-row-active-background)"]):hover {\n    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lumen-accent) 52%, transparent);\n}\n\n/* ==========================================================================\n   Search field\n   ========================================================================== */\n\n/*\n * The toolbar\'s SearchField is the sessions primitive resting on the\n * underline-only chrome variant; give it the sessions field surface so the\n * two searches read as one control.\n * FRAGILE FALLBACK — matches the toolbar row\'s exact utility chain because\n * the SearchField wrapper has no semantic hook.\n */\n:root[data-hermes-theme="lumen"]\n    div.flex.h-full.flex-col:has(> div.flex.items-center.justify-between.gap-2.px-2\\.5.pt-2\\.5.pb-1\\.5)\n    > div.flex.min-w-0.items-center.gap-1.px-2\\.5.pb-1\\.5\n    > div:has(> input[type="text"]) {\n    background: var(--lumen-field-surface);\n    border: 1px solid var(--lumen-field-border) !important;\n    border-radius: 0.375rem;\n    opacity: 0.92 !important;\n    box-shadow: none;\n    background-clip: padding-box;\n    cursor: text;\n}\n\n:root[data-hermes-theme="lumen"]\n    div.flex.h-full.flex-col:has(> div.flex.items-center.justify-between.gap-2.px-2\\.5.pt-2\\.5.pb-1\\.5)\n    > div.flex.min-w-0.items-center.gap-1.px-2\\.5.pb-1\\.5\n    > div:has(> input[type="text"]):focus-within {\n    border-color: var(--lumen-accent) !important;\n    opacity: 1 !important;\n    box-shadow: 0 0 0 1px color-mix(in srgb, var(--lumen-accent) 38%, transparent);\n}\n\n/* Search icon and placeholder ink are app-owned now (SearchField ships\n   text-muted-foreground/70 and placeholder:text-muted-foreground, and the\n   global placeholder rule in forms.css still applies). */\n\n/* ==========================================================================\n   Group chat room\n   ========================================================================== */\n\n/*\n * The room was redesigned upstream around a centered reading column: the\n * scroller (`min-h-0 flex-1 flex-col … px-4`) now wraps a `max-w-3xl`\n * `mt-auto` log grid (`grid-cols-[minmax(0,1fr)] gap-0.5 py-4`), message\n * rows carry `data-room-message`, and the app itself paints the user\'s own\n * body with the `--dt-user-bubble` bubble (RoomMessage). The old fill,\n * spacing, and seated-composer rules were retired with that redesign; the\n * reply-in-thread links and the room hairlines are re-anchored below.\n */\n\n/*\n * Every thread\'s tail trails a "Reply in thread" link (variant="link",\n * pushed into the log grid); render the links as quiet accent pills.\n * FRAGILE FALLBACK — matches the room\'s log grid utility combo, which the\n * workspace\'s activity grid does not carry (it has no grid-cols track).\n */\n:root[data-hermes-theme="lumen"]\n    div.relative.flex.h-full.flex-col\n    > div.min-h-0.flex-1.overflow-y-auto.overscroll-contain\n    > div[class*="grid-cols-[minmax(0,1fr)]"][class*="gap-0.5"]\n    > button[data-variant="link"] {\n    background: color-mix(in srgb, var(--lumen-accent) 12%, transparent);\n    border: 1px solid color-mix(in srgb, var(--lumen-accent) 30%, transparent);\n    border-radius: 0.25rem;\n}\n\n/*\n * The room\'s mention textarea parks its baseline at the box\'s bottom edge in\n * inline-level flow (overflow-y: auto), so the wrapper\'s strut lifts the\n * buttons off the input — block flow removes the strut. Geometry stays\n * native.\n */\n:root[data-hermes-theme="lumen"] div.relative.flex.h-full.flex-col textarea[data-slot="textarea"] {\n    display: block;\n}\n\n/*\n * The room\'s header hairline ships a stroke a step brighter than the\n * sessions sidebar\'s dividers; align it to --lumen-sidebar-divider instead\n * of touching the token app-wide. (The activity panel\'s divider moved to\n * the tertiary token and the composer grew its own surface, so both are\n * left native.)\n */\n:root[data-hermes-theme="lumen"] div.relative.flex.h-full.flex-col > header[class*="border-(--ui-stroke-secondary)"] {\n    border-color: var(--lumen-sidebar-divider);\n}\n\n/* ==========================================================================\n   Scrollbar\n   ========================================================================== */\n\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"]::-webkit-scrollbar {\n    width: var(--lumen-sidebar-scrollbar-width);\n}\n\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"]::-webkit-scrollbar-track {\n    background: transparent;\n}\n\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"]::-webkit-scrollbar-thumb {\n    background: color-mix(in srgb, var(--ui-text-tertiary) 28%, transparent);\n    border: 3px solid transparent;\n    border-radius: 999px;\n    background-clip: padding-box;\n}\n\n:root[data-hermes-theme="lumen"] [data-slot="bots-roster"]::-webkit-scrollbar-thumb:hover {\n    background: color-mix(in srgb, var(--ui-text-secondary) 42%, transparent);\n    border: 2px solid transparent;\n    background-clip: padding-box;\n}\n\n/* Same Firefox fallback as the sessions sidebar. Chromium keeps the pseudos. */\n@supports (-moz-appearance: none) {\n    :root[data-hermes-theme="lumen"] [data-slot="bots-roster"] {\n        scrollbar-width: thin;\n        scrollbar-color: color-mix(in srgb, var(--ui-text-tertiary) 28%, transparent) transparent;\n    }\n}\n';

// src/styles/capabilities.css
var capabilities_default = '/*\n * Lumen clarity layer — capabilities surfaces (Skills / Toolsets /\n * Connectors / Plugins).\n *\n * The tab group was rebuilt upstream as `apps/desktop/src/app/capabilities`\n * with semantic page classes (`.capabilities-page`, `.catalog-*`) and no\n * per-tab `data-tour="tab-*"` anchors, so the old contrast chain, the\n * "Configuring:" scope-divider fix, and the embedded-picker backdrop all\n * lost their anchors and were retired. What remains: one readability lift\n * for the small muted server/scope labels.\n *\n * FRAGILE FALLBACK — capabilities muted label: the lift anchors the exact\n * utility combo `text-[0.68rem] font-normal text-muted-foreground/60`,\n * which is unique to those two labels in the app today (the Skills tab\'s\n * server filter and the MCP editor\'s title). If the combo spreads or\n * changes, re-audit before trusting the containment.\n */\n:root[data-hermes-theme="lumen"] [class~="text-muted-foreground/60"][class~="text-[0.68rem]"][class~="font-normal"] {\n    color: var(--lumen-capabilities-readable-text) !important;\n}\n';

// src/styles/composer.css
var composer_default = '/*\n * Lumen clarity layer — composer surface.\n */\n\n:root[data-hermes-theme="lumen"] [data-slot="composer-surface"] {\n    background: color-mix(in srgb, var(--ui-bg-input) 94%, var(--ui-bg-editor));\n    border-color: var(--ui-stroke-secondary) !important;\n    border-top-color: color-mix(in srgb, var(--ui-stroke-secondary) 88%, transparent) !important;\n    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ui-stroke-secondary) 70%, transparent);\n    transition:\n        border-color 120ms ease,\n        box-shadow 120ms ease,\n        background-color 120ms ease;\n}\n\n:root[data-hermes-theme="lumen"] [data-slot="composer-surface"]:focus-within {\n    box-shadow:\n        inset 0 0 0 1px color-mix(in srgb, var(--lumen-accent) 58%, transparent),\n        0 0 0 1px color-mix(in srgb, var(--lumen-accent) 22%, transparent);\n}\n\n/*\n * Light-mode composer primary control. The app renders Send, Stop, and\n * start-voice as one slot that swaps contents per state (PRIMARY_ICON_BTN):\n * start-voice carries an inline SVG, Send a Codicon glyph, and Stop a plain\n * square span — so the fill is matched on the shared `bg-foreground` utility\n * rather than on any one child. The purple is the lighter primary (#6558d9 in\n * Lumen light mode); the disabled state keeps the app\'s dimmed treatment, and\n * dark mode keeps the native white-on-black CTA.\n * Tip\'s asChild trigger replaces Button\'s data-slot with tooltip-trigger, so\n * this intentionally targets the native button element instead. The darker\n * hover surface below intentionally deepens the app\'s own `hover:`\n * foreground mix. On a coarse-pointer Webapp the same button grows through\n * `--composer-control-primary-size` (2.75rem) and keeps `bg-foreground`, so\n * this fill follows without a host-specific rule.\n */\n:root[data-hermes-theme="lumen"]:not([data-hermes-mode="dark"])\n    [data-slot="composer-surface"]\n    button.bg-foreground:not(:disabled) {\n    background: var(--theme-primary) !important;\n}\n\n:root[data-hermes-theme="lumen"]:not([data-hermes-mode="dark"])\n    [data-slot="composer-surface"]\n    button.bg-foreground:not(:disabled):hover {\n    background: color-mix(in srgb, var(--dt-accent-foreground) 90%, #000) !important;\n}\n\n/* Match light-mode tooltip surfaces to the voice CTA without changing text. */\n:root[data-hermes-theme="lumen"]:not([data-hermes-mode="dark"]) [data-slot="tooltip-content"] {\n    background: var(--dt-accent-foreground) !important;\n}\n\n:root[data-hermes-theme="lumen"]:not([data-hermes-mode="dark"])\n    [data-slot="tooltip-content"]\n    [data-slot="tooltip-arrow"] {\n    fill: var(--dt-accent-foreground) !important;\n}\n';

// src/styles/conversation.css
var conversation_default = '/*\n * Lumen clarity layer — transcript scaffolding.\n *\n * Tool summaries and activity lines are secondary UI, not prose. A restrained\n * brand gradient gives them a little presence without turning every message\n * into a coloured block.\n */\n\n:root[data-hermes-theme="lumen"] [data-conversation-scaffold] .text-\\(--conversation-scaffold-text\\) {\n    color: var(--conversation-scaffold-text);\n}\n\n@supports ((-webkit-background-clip: text) or (background-clip: text)) {\n    :root[data-hermes-theme="lumen"] [data-conversation-scaffold] .text-\\(--conversation-scaffold-text\\) {\n        background-image: var(--lumen-scaffold-gradient);\n        background-clip: text;\n        -webkit-background-clip: text;\n        color: transparent;\n        -webkit-text-fill-color: transparent;\n    }\n}\n';

// src/styles/focus.css
var focus_default = '/*\n * Lumen clarity layer — focus visibility.\n */\n\n:root[data-hermes-theme="lumen"]\n    :is(input, textarea, button, [contenteditable="true"], [role="button"], [role="option"]):focus-visible {\n    outline-color: var(--lumen-accent);\n}\n';

// src/styles/forms.css
var forms_default = '/*\n * Lumen clarity layer — global form controls and dropdown menus.\n *\n * These selectors target the app\'s shadcn-style `data-slot` primitives and the\n * `.desktop-input-chrome` class. They are stable component API relative to the\n * utility-class selectors used elsewhere (see docs/COMPATIBILITY.md).\n */\n\n:root[data-hermes-theme="lumen"]\n    :is(\n        .desktop-input-chrome,\n        [data-slot="input-group"],\n        [data-slot="input"],\n        [data-slot="textarea"],\n        [data-slot="select-trigger"]\n    ) {\n    background: var(--lumen-field-surface) !important;\n    border: 1px solid var(--lumen-field-border) !important;\n    border-radius: 0.375rem !important;\n    color: var(--ui-text-primary) !important;\n    box-shadow: none !important;\n    transition:\n        background-color 120ms ease,\n        border-color 120ms ease,\n        box-shadow 120ms ease;\n}\n\n:root[data-hermes-theme="lumen"]\n    :is(\n        input:not([type="checkbox"])\n            :not([type="radio"])\n            :not([type="range"])\n            :not([type="color"])\n            :not([type="file"])\n            :not([type="hidden"])\n            :not([type="button"])\n            :not([type="submit"])\n            :not([type="reset"])\n            :not([type="image"]),\n        textarea,\n        select\n    ) {\n    background-color: var(--lumen-field-surface);\n    border-color: var(--lumen-field-border);\n    color: var(--ui-text-primary);\n}\n\n:root[data-hermes-theme="lumen"]\n    :is(\n        .desktop-input-chrome,\n        [data-slot="input-group"],\n        [data-slot="input"],\n        [data-slot="textarea"],\n        [data-slot="select-trigger"]\n    ):hover:not(:focus):not(:focus-within):not([data-state="open"]) {\n    background: var(--lumen-field-hover-surface) !important;\n    border-color: var(--lumen-field-hover-border) !important;\n}\n\n:root[data-hermes-theme="lumen"]\n    :is(\n        .desktop-input-chrome,\n        [data-slot="input-group"],\n        [data-slot="input"],\n        [data-slot="textarea"],\n        [data-slot="select-trigger"]\n    ):is(:focus, :focus-within, [data-state="open"]) {\n    background: var(--lumen-field-surface) !important;\n    border-color: var(--lumen-accent) !important;\n    outline: none !important;\n    box-shadow: 0 0 0 1px color-mix(in srgb, var(--lumen-accent) 38%, transparent) !important;\n}\n\n:root[data-hermes-theme="lumen"] :is(input, textarea)::placeholder {\n    color: var(--ui-text-tertiary) !important;\n    opacity: 1;\n}\n\n:root[data-hermes-theme="lumen"] [data-slot="select-trigger"] svg {\n    color: var(--ui-text-tertiary);\n    opacity: 0.9 !important;\n}\n\n/* ==========================================================================\n   Dropdown menus\n   ========================================================================== */\n\n:root[data-hermes-theme="lumen"] [data-slot="select-content"] {\n    box-sizing: border-box;\n    background: var(--ui-bg-elevated) !important;\n    border: 1px solid var(--lumen-field-border) !important;\n    border-radius: 0.5rem !important;\n    box-shadow: 0 0.5rem 1.5rem color-mix(in srgb, #000 18%, transparent) !important;\n}\n\n:root[data-hermes-theme="lumen"] [data-slot="select-item"] {\n    overflow: hidden;\n    border-radius: 0.375rem !important;\n    color: var(--ui-text-secondary);\n    transition:\n        background-color 80ms ease,\n        color 80ms ease;\n}\n\n/*\n * Menu alignment is app-owned now: the popper content pins\n * min-w-(--radix-select-trigger-width) natively (components/ui/select.tsx),\n * so the old exact-width forcing (and the item-text clamp that went with\n * it) is retired — forcing max-width with no clamp would clip long options.\n */\n\n:root[data-hermes-theme="lumen"] [data-slot="select-item"]:is(:focus, [data-highlighted]) {\n    background: color-mix(in srgb, var(--lumen-accent) 13%, transparent) !important;\n    color: var(--ui-text-primary) !important;\n    outline: none;\n}\n';

// src/styles/kanban.css
var kanban_default = '/*\n * Lumen accents for the current Hermes Kanban UI: the board header count\n * lozenge and the native task dialog feed.\n * FRAGILE FALLBACK — task dialog feed: Hermes has no Kanban-specific dialog\n * hook, so the native 62rem width class identifies this dialog. The feed\n * structure below is only used by Activity, Runs, and Worker log. Native\n * dialog widths, feed heights, and scroll behavior are unchanged.\n */\n\n/* ==========================================================================\n   Board header count lozenge\n   ========================================================================== */\n\n/*\n * The task-count pill in the board page header ("Kanban ⟨294⟩"). FRAGILE:\n * anchors the lozenge\'s exact utility combo — `rounded-full` +\n * `bg-(--ui-bg-quaternary)` + `py-px` + `tabular-nums` is unique to it in the\n * app today (see docs/COMPATIBILITY.md). Painted with the same purple\n * language as the dialog\'s run badges, mode-aware; pill shape and padding\n * stay as shipped.\n */\n:root[data-hermes-theme="lumen"]:not([data-hermes-mode="dark"])\n    span[class~="rounded-full"][class~="bg-(--ui-bg-quaternary)"][class~="py-px"][class~="tabular-nums"] {\n    background-color: color-mix(in srgb, var(--lumen-accent) 13%, var(--theme-card-seed));\n    color: #5145be;\n    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lumen-accent) 32%, var(--dt-border));\n}\n\n:root[data-hermes-theme="lumen"][data-hermes-mode="dark"]\n    span[class~="rounded-full"][class~="bg-(--ui-bg-quaternary)"][class~="py-px"][class~="tabular-nums"] {\n    background-color: color-mix(in srgb, var(--lumen-accent) 17%, #232a31);\n    color: #d6d0ff;\n    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lumen-accent) 38%, #3e4854);\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-slot="dialog-content"][class~="w-[min(62rem,94vw)]"]\n    section.flex.flex-col.gap-3\n    > div.flex.flex-col.gap-4:has(> div.overflow-y-auto.overscroll-contain) {\n    background-color: var(--lumen-field-surface);\n    border-radius: 0.375rem;\n    box-shadow: 0 0 0 1px var(--lumen-field-border);\n}\n\n/* Keep failed run badges red; tint only the native muted status badge. */\n:root[data-hermes-theme="lumen"]:not([data-hermes-mode="dark"])\n    [data-slot="dialog-content"][class~="w-[min(62rem,94vw)]"]\n    section.flex.flex-col.gap-3\n    > div.flex.flex-col.gap-4\n    > div.overflow-y-auto.overscroll-contain\n    > ul\n    [data-slot="badge"].bg-muted {\n    background-color: color-mix(in srgb, var(--lumen-accent) 13%, var(--theme-card-seed));\n    color: #5145be;\n    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lumen-accent) 32%, var(--dt-border));\n}\n\n:root[data-hermes-theme="lumen"][data-hermes-mode="dark"]\n    [data-slot="dialog-content"][class~="w-[min(62rem,94vw)]"]\n    section.flex.flex-col.gap-3\n    > div.flex.flex-col.gap-4\n    > div.overflow-y-auto.overscroll-contain\n    > ul\n    [data-slot="badge"].bg-muted {\n    background-color: color-mix(in srgb, var(--lumen-accent) 17%, #232a31);\n    color: #d6d0ff;\n    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lumen-accent) 38%, #3e4854);\n}\n';

// src/styles/segmented.css
var segmented_default = `/*
 * Lumen clarity layer — SegmentedControl active pill.
 *
 * FRAGILE FALLBACK — SegmentedControl exposes no data-slot. Anchor the shared
 * track through its unique rounded-[5px] utility (the only rounded-[5px] in
 * the app today; see docs/COMPATIBILITY.md) and reach its options through the
 * aria-pressed buttons it renders, rather than translated labels or a global
 * aria-pressed rule. All native nodes and interactions stay intact.
 */

/*
 * One raised active pill for every SegmentedControl in the app (review scope
 * tabs, Kanban task dialog tabs, settings pages, Bots dialogs, command
 * center), painted with the same purple language as the Kanban run badges and
 * the board header count lozenge. Inactive options and the tinted track stay
 * native; pill shape and padding remain the component's own.
 */
:root[data-hermes-theme="lumen"]:not([data-hermes-mode="dark"])
    div[class~="rounded-[5px]"]
    > button[aria-pressed="true"] {
    background-color: color-mix(in srgb, var(--lumen-accent) 13%, var(--theme-card-seed));
    color: #5145be;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lumen-accent) 32%, var(--dt-border));
}

:root[data-hermes-theme="lumen"][data-hermes-mode="dark"] div[class~="rounded-[5px]"] > button[aria-pressed="true"] {
    background-color: color-mix(in srgb, var(--lumen-accent) 17%, #232a31);
    color: #d6d0ff;
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lumen-accent) 38%, #3e4854);
}
`;

// src/styles/sidebar.css
var sidebar_default = '/*\n * Lumen clarity layer — sessions sidebar.\n *\n * Structure-anchored selectors below (`data-tour`, `data-slot`, `data-sidebar`\n * attributes) are the app\'s own hooks and reasonably stable. The session-row\n * rules match Tailwind utility classes, which are more fragile — flagged\n * inline and catalogued in docs/COMPATIBILITY.md.\n */\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    > [data-slot="sidebar-content"]\n    > [data-slot="sidebar-group"]:first-child {\n    position: relative;\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    > [data-slot="sidebar-content"]\n    > [data-slot="sidebar-group"]:first-child::after {\n    content: "";\n    position: absolute;\n    left: 0;\n    /* The sessions scroller below reserves a stable scrollbar gutter, so its\n     section border-tops end short of the sidebar padding on the right. Inset\n     this divider by the same gutter width so the two hairlines span an\n     identical box. */\n    right: var(--lumen-sidebar-scrollbar-width);\n    bottom: 0;\n    height: 1px;\n    background: var(--lumen-sidebar-divider);\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    > [data-slot="sidebar-content"]\n    > [data-slot="sidebar-group"]:first-child\n    [data-sidebar="menu-button"] {\n    border-color: transparent;\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    > [data-slot="sidebar-content"]\n    > [data-slot="sidebar-group"]:first-child\n    [data-sidebar="menu-button"]:hover {\n    background: var(--ui-control-hover-background);\n}\n\n/* ==========================================================================\n   Sidebar search\n   ========================================================================== */\n\n/*\n * Structural twin of the wrapper located by installSidebarSearchFocus()\n * (src/behaviors/sidebar-search.ts) — if the app\'s DOM shape changes, change\n * both together.\n */\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    > [data-slot="sidebar-content"]\n    > div\n    > div:has(> input[type="text"]) {\n    background: var(--lumen-field-surface);\n    border: 1px solid var(--lumen-field-border) !important;\n    border-radius: 0.375rem;\n    opacity: 0.92 !important;\n    box-shadow: none;\n    background-clip: padding-box;\n    cursor: text;\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    > [data-slot="sidebar-content"]\n    > div\n    > div:has(> input[type="text"])\n    > input[type="text"] {\n    background: transparent !important;\n    background-color: transparent !important;\n    border: 0 !important;\n    border-color: transparent !important;\n    border-radius: 0 !important;\n    outline: 0 !important;\n    box-shadow: none !important;\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    > [data-slot="sidebar-content"]\n    > div\n    > div:has(> input[type="text"]):focus-within {\n    border-color: var(--lumen-accent) !important;\n    opacity: 1 !important;\n    box-shadow: 0 0 0 1px color-mix(in srgb, var(--lumen-accent) 38%, transparent);\n}\n\n/* Search icon and placeholder ink are app-owned now (SearchField ships\n   text-muted-foreground/70 and placeholder:text-muted-foreground, and the\n   global placeholder rule below still applies). */\n\n/* ==========================================================================\n   Sidebar sections\n   ========================================================================== */\n\n/*\n * Sections keep the app\'s own spacing; Lumen only paints the divider between\n * them (hairline color is Lumen\'s, geometry is native).\n */\n:root[data-hermes-theme="lumen"] [data-tour="sessions-sidebar"] [data-sessions-mode] > [data-slot="sidebar-group"] {\n    border-top: 1px solid var(--lumen-sidebar-divider);\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    [data-sessions-mode]\n    > [data-slot="sidebar-group"]\n    > div:first-child {\n    background: var(--lumen-sidebar-section-tint);\n    border: 0;\n    border-radius: 0.25rem;\n}\n\n/*\n * Sections that carry their own glyph (messaging channels pass a platform\n * avatar as the label icon) don\'t need the label\'s little dither square\n * doubling it. Sections without one — Cron jobs — keep the square. The label\n * span is the square\'s parent, and it is only ever not the header button\'s\n * first child when a glyph precedes it.\n */\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    [data-sessions-mode]\n    > [data-slot="sidebar-group"]\n    > div:first-child\n    button\n    > span:not(:first-child)\n    > .dither {\n    display: none;\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    [data-sessions-mode]\n    > [data-slot="sidebar-group"]\n    > div:first-child\n    button\n    > span:has(> .dither):not(:first-child) {\n    padding-left: 0;\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    [data-sessions-mode]\n    > [data-slot="sidebar-group"]\n    > div:first-child\n    button\n    > span:has(> .lumen-section-glyph) {\n    padding-left: 0;\n}\n\n/*\n * Icon-less sections (Pinned, Cron jobs, Sessions, …): the behavior layer\n * injects a matching codicon into the label\'s dither square; this shapes the\n * square into a chip the size of the platform avatars, tinted in the accent\n * language the pill already speaks.\n */\n:root[data-hermes-theme="lumen"] [data-tour="sessions-sidebar"] .lumen-section-glyph {\n    box-sizing: border-box;\n    display: grid;\n    place-items: center;\n    width: 1rem;\n    height: 1rem;\n    border-radius: 0.25rem;\n    background: color-mix(in srgb, var(--lumen-accent) 14%, transparent);\n}\n\n:root[data-hermes-theme="lumen"] [data-tour="sessions-sidebar"] .lumen-section-glyph > .codicon {\n    font-size: 0.625rem;\n    color: var(--theme-primary);\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    [data-sessions-mode]\n    > [data-slot="sidebar-group"]\n    [data-sidebar="menu-button"],\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    [data-sessions-mode]\n    > [data-slot="sidebar-group"]\n    button[role="button"] {\n    box-shadow: none;\n}\n\n/* ==========================================================================\n   Session rows\n   ========================================================================== */\n\n/*\n * FRAGILE FALLBACK — matches the app\'s Tailwind utility classes, including the escaped\n * arbitrary-value classes `.text-(--ui-text-tertiary)` / quaternary. Re-verify\n * these after every Hermes Desktop update (see docs/COMPATIBILITY.md).\n */\n\n:root[data-hermes-theme="lumen"] [data-tour="sessions-sidebar"] .row-hover {\n    transition:\n        background-color 120ms ease,\n        box-shadow 120ms ease,\n        transform 120ms ease;\n}\n\n:root[data-hermes-theme="lumen"] [data-tour="sessions-sidebar"] .row-hover:hover {\n    box-shadow: inset 0 0 0 1px var(--lumen-row-hover-outline);\n}\n:root[data-hermes-theme="lumen"] [data-tour="sessions-sidebar"] .row-hover[class*="bg-(--ui-row-active-background)"] {\n    box-shadow: inset 0 0 0 1px var(--lumen-row-selected-outline);\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    .row-hover[class*="bg-(--ui-row-active-background)"]:hover {\n    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--lumen-accent) 52%, transparent);\n}\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    .row-hover[class*="bg-(--ui-row-active-background)"]\n    .text-\\(--ui-text-tertiary\\),\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    .row-hover[class*="bg-(--ui-row-active-background)"]\n    .text-\\(--ui-text-quaternary\\) {\n    color: color-mix(in srgb, var(--ui-text-secondary) 92%, var(--ui-text-primary)) !important;\n}\n\n/* Keep the selected session title prominent without changing its metadata. */\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    .row-hover[class*="bg-(--ui-row-active-background)"]\n    .hover-marquee {\n    font-weight: 600;\n}\n\n:root[data-hermes-theme="lumen"] [data-tour="sessions-sidebar"] .row-hover [data-row-actions] button {\n    border-radius: 0.3125rem;\n}\n\n/* ==========================================================================\n   Profile rail\n   ========================================================================== */\n\n/*\n * FRAGILE FALLBACK — profile rail controls. The rail root and the rest\n * squares are stable hooks (`profile-rail`, `profile-rail-rest-square`);\n * drag handles expose no hook, so their utility predicate remains contained\n * beneath the root (`cursor-grab touch-none rounded-[3px]\n * text-[0.5625rem]` + `aria-pressed`). The app ships these squares resting\n * at `opacity-55`; Lumen pins its own rest opacity instead.\n */\n\n:root[data-hermes-theme="lumen"]\n    [data-slot="profile-rail"]\n    :is(\n        button[data-slot="profile-rail-rest-square"],\n        button.cursor-grab.touch-none.rounded-\\[3px\\].text-\\[0\\.5625rem\\][aria-pressed]\n    ) {\n    color: var(--lumen-profile-rail-glyph) !important;\n    opacity: 0.92 !important;\n    filter: none !important;\n}\n\n/* ==========================================================================\n   Sidebar scrollbar\n   ========================================================================== */\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    :is([data-slot="sidebar-content"], [data-sessions-mode])::-webkit-scrollbar {\n    width: var(--lumen-sidebar-scrollbar-width);\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    :is([data-slot="sidebar-content"], [data-sessions-mode])::-webkit-scrollbar-track {\n    background: transparent;\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    :is([data-slot="sidebar-content"], [data-sessions-mode])::-webkit-scrollbar-thumb {\n    background: color-mix(in srgb, var(--ui-text-tertiary) 28%, transparent);\n    border: 3px solid transparent;\n    border-radius: 999px;\n    background-clip: padding-box;\n}\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    :is([data-slot="sidebar-content"], [data-sessions-mode])::-webkit-scrollbar-thumb:hover {\n    background: color-mix(in srgb, var(--ui-text-secondary) 42%, transparent);\n    border: 2px solid transparent;\n    background-clip: padding-box;\n}\n\n/*\n * Firefox ignores the WebKit scrollbar pseudos, so the hairline inset (tied\n * to --lumen-sidebar-scrollbar-width) would drift from the real gutter.\n * scrollbar-width only accepts auto | thin | none — a length is invalid.\n * Chromium, including native Desktop, does not honor -moz-appearance and\n * keeps the pseudos above.\n */\n@supports (-moz-appearance: none) {\n    :root[data-hermes-theme="lumen"]\n        [data-tour="sessions-sidebar"]\n        :is([data-slot="sidebar-content"], [data-sessions-mode]) {\n        scrollbar-width: thin;\n        scrollbar-color: color-mix(in srgb, var(--ui-text-tertiary) 28%, transparent) transparent;\n    }\n}\n\n/* ==========================================================================\n   Section hover\n   ========================================================================== */\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    [data-sessions-mode]\n    > [data-slot="sidebar-group"]\n    > div:first-child:hover {\n    background: color-mix(in srgb, var(--lumen-accent) 10%, var(--ui-bg-sidebar));\n}\n\n/* ==========================================================================\n   Active top navigation\n   ========================================================================== */\n\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    > [data-slot="sidebar-content"]\n    > [data-slot="sidebar-group"]:first-child\n    [data-sidebar="menu-button"][aria-current="page"],\n:root[data-hermes-theme="lumen"]\n    [data-tour="sessions-sidebar"]\n    > [data-slot="sidebar-content"]\n    > [data-slot="sidebar-group"]:first-child\n    [data-sidebar="menu-button"][data-active="true"] {\n    box-shadow: inset 2px 0 0 color-mix(in srgb, var(--lumen-accent) 72%, transparent);\n}\n';

// src/styles/tokens.css
var tokens_default = `/*
 * Lumen clarity layer — design tokens.
 * ------------------------------------
 * Every rule in this layer is scoped to the Lumen skin, so the stylesheet is
 * inert while any other theme is active.
 *
 * Values that coincide with the contributed palette are expressed through the
 * app's seed/palette vars (\`--theme-*\`, \`--dt-*\`, written inline on :root by
 * the app when the theme is applied — apps/desktop/src/themes/context.tsx), so
 * src/palettes.ts stays the single source of truth for color. Fixed hexes here
 * are Lumen-authored refinements with no palette counterpart.
 */

:root[data-hermes-theme="lumen"] {
    /*
   * Global UI scale is the app's own (the redesign's 1rem --dt-base-size
   * default). Lumen contributes no baseSize and forces no root font size —
   * see src/theme.ts and docs/COMPATIBILITY.md.
   */

    /* Brand accent — tracks the palette ring (== primary) in both modes. */
    --lumen-accent: var(--dt-ring);
    /* Control strokes reuse the sharpened primary stroke defined below. */
    --lumen-control-border: var(--ui-stroke-primary);
    /* Profile rail glyphs (sidebar bottom rail). */
    --lumen-profile-rail-glyph: #343a44;

    /*
   * Shared form-control language.
   */
    --lumen-field-surface: color-mix(in srgb, var(--theme-card-seed) 82%, var(--theme-sidebar-seed));
    --lumen-field-hover-surface: color-mix(in srgb, var(--theme-card-seed) 92%, var(--theme-sidebar-seed));
    --lumen-field-border: #c6ced7;
    --lumen-field-hover-border: #aeb8c4;

    /*
   * Sidebar.
   */
    /* Width of the styled sidebar scrollbar; the sessions list reserves the same
     amount as a stable gutter, so divider rules couple to this variable to
     span the same box as the section content (see styles/sidebar.css). */
    --lumen-sidebar-scrollbar-width: 10px;
    --lumen-sidebar-nav-surface: #f8f9fb;
    --lumen-sidebar-section-tint: color-mix(in srgb, var(--dt-ring) 15%, var(--theme-sidebar-seed));
    --lumen-sidebar-divider: #c9d0d8;
    --lumen-row-hover-outline: color-mix(in srgb, var(--dt-ring) 14%, var(--lumen-sidebar-divider));
    --lumen-row-selected-outline: color-mix(in srgb, var(--dt-ring) 38%, transparent);

    /*
   * Text hierarchy — fixed inks replacing the app's color-mix-derived tiers,
   * for predictable contrast (asserted in test/contrast.test.ts).
   */
    --ui-text-primary: var(--theme-foreground);
    --ui-text-secondary: #4f5863;
    --ui-text-tertiary: #68737f;
    --ui-text-quaternary: #737d89;
    --conversation-scaffold-text: #59636f;
    --conversation-scaffold-meta: #737d89;
    --lumen-scaffold-gradient: linear-gradient(
        105deg,
        color-mix(in srgb, var(--lumen-accent) 74%, var(--ui-text-primary)) 0%,
        var(--lumen-accent) 50%,
        color-mix(in srgb, var(--lumen-accent) 58%, var(--ui-text-primary)) 100%
    );

    /*
   * Stroke hierarchy.
   */
    --ui-stroke-primary: #7f8995;
    --ui-stroke-secondary: #a7b0bb;
    --ui-stroke-tertiary: #c1c8d0;
    --ui-stroke-quaternary: #d5dae0;
    --stroke-nous: color-mix(in srgb, var(--theme-foreground) 10%, transparent);

    /*
   * Inputs. Border strength is driven by a single alpha knob the app mixes
   * into input borders (app styles.css); Lumen raises it for crisper fields.
   */
    --dt-input-border: 28%;
    --dt-input-bg: 100%;
    --dt-input-inset: none;

    /*
   * Surfaces — pinned to the palette seeds (background / sidebar / card /
   * popover); --ui-bg-card and --ui-bg-input are authored refinements.
   */
    --ui-bg-chrome: var(--theme-background-seed);
    --ui-bg-sidebar: var(--theme-sidebar-seed);
    --ui-bg-editor: var(--theme-card-seed);
    --ui-bg-elevated: var(--theme-elevated-seed);
    --ui-bg-card: #f2f4f7;
    --ui-bg-input: var(--theme-card-seed);
    --ui-widget-surface-background: var(--theme-card-seed);

    /*
   * Interaction states.
   */
    --ui-row-hover-background: #e8ebf2;
    --ui-row-active-background: #e3e0f8;
    --ui-control-hover-background: #e8ebf2;
    --ui-control-active-background: #e3e0f8;
    --chrome-action-hover: #e8ebf2;

    /*
   * Misc.
   */
    --ui-selection-background: color-mix(in srgb, var(--dt-ring) 24%, transparent);
    --ui-inline-code-background: #eceff4;
    --ui-inline-code-foreground: #262b32;
    --lumen-capabilities-readable-text: #59636f;
}

/* Light user-message bubbles use Lumen's authored lavender instead of the
   app's neutral light-mode card mix. Dark mode keeps the app's existing mix. */
:root[data-hermes-theme="lumen"]:not([data-hermes-mode="dark"]) {
    --dt-user-bubble: var(--theme-bubble-seed);
}

/* ==========================================================================
   Portal shell (the desktop redesign)
   ========================================================================== */

/*
 * The redesign runs as a "portal" shell (store/shell-variant.ts stamps
 * data-shell="portal" on the same root that carries data-hermes-theme; the
 * classic shell deletes the attribute, so these pins are inert there and
 * classic keeps reading the palette directly). The shell already maps its
 * surfaces onto Lumen's seeds for a custom skin, but keeps its own brand
 * accent (Make-it-yours blue/violet/…) and neutral chrome steps — this block
 * hands both back to Lumen.
 *
 * FRAGILE FALLBACK — Portal shell tokens: the accent family
 * (--portal-raw-accent/-on/-ink-light/-ink-dark) feeds every derived brand
 * mix (selected chips, focus ring, nav handle, control-toggled), so one
 * rename in apps/desktop/src/app/redesign/tokens/ silences the whole web.
 * Specificity matches the app's [data-portal-accent] variant blocks (0,3,0),
 * so these win by document order; the mode override below is (0,4,0).
 *
 * Accent contract: the app requires ≥4.5:1 for the on-brand ink on the fill,
 * the brand ink on every panel, and the brand ink on a brand selection —
 * duties baked into the redesign's raw primitives (tokens/raw.css; light
 * selections tint the accent 12%, dark 25%). Recomputed numerically for these
 * values against both the shell's panels and Lumen's seeds — light 5.31 /
 * 11.17 / 9.55, dark 6.86 / 7.39 / 4.72. The brand inks are not the ring
 * itself: light uses the palette's authored accent foreground (#332d71) and
 * dark a lightened ring, the same fill-bright/ink-lightened split the app's
 * own violet accent ships.
 */

:root[data-hermes-theme="lumen"][data-shell="portal"] {
    /* Brand accent — Lumen's ring; the whole derived brand web speaks it. */
    --portal-raw-accent: #6558d9;
    --portal-raw-accent-on: #ffffff;
    --portal-raw-accent-ink-light: #332d71;
    --portal-raw-accent-ink-dark: #a9a3ff;

    /* Chat body face — none. The shell's own faces render (Mona Sans body,
       Oswald display); a chat font picked in Appearance leads as the app
       designed. Lumen carries no fonts. */

    /* Chrome hovers — Lumen's control language instead of the custom skin's
       neutral ink steps (titlebar, rails, global nav). */
    --portal-surface-chrome: color-mix(in srgb, var(--ui-control-hover-background) 60%, transparent);
    --portal-surface-chrome-hover: var(--ui-control-hover-background);
    --portal-surface-chrome-pressed: var(--ui-control-active-background);
    --portal-text-chrome: var(--ui-text-secondary);

    /* Page cards — Lumen's authored card surface on Overview, Settings, and
       the welcome/collection tiles. */
    --portal-surface-card: var(--ui-bg-card);
    --portal-settings-card: var(--ui-bg-card);
    --portal-welcome-card: var(--ui-bg-card);
    --portal-surface-collection: var(--ui-bg-card);
}

/*
 * Mode override (0,4,0). The inks do not change between modes — they are
 * re-declared so the whole accent family re-pins at (0,4,0) and no shell
 * variant block can win one member back by order alone.
 */
:root[data-hermes-theme="lumen"][data-shell="portal"][data-hermes-mode="dark"] {
    --portal-raw-accent: #9b92ff;
    --portal-raw-accent-on: #14161a;
    --portal-raw-accent-ink-light: #332d71;
    --portal-raw-accent-ink-dark: #a9a3ff;
}

/* ==========================================================================
   Dark mode
   ========================================================================== */
:root[data-hermes-theme="lumen"][data-hermes-mode="dark"] {
    --lumen-accent: var(--dt-ring);
    --lumen-control-border: var(--ui-stroke-primary);
    --lumen-profile-rail-glyph: #d5dae1;

    /*
   * Forms. The dark field surface sits below the dark card (#252b32) so
   * fields read as inset wells rather than as another card.
   */
    --lumen-field-surface: color-mix(in srgb, #1f252b 82%, var(--theme-sidebar-seed));
    --lumen-field-hover-surface: color-mix(in srgb, var(--theme-card-seed) 84%, var(--theme-sidebar-seed));
    --lumen-field-border: #424c58;
    --lumen-field-hover-border: #596574;

    /*
   * Sidebar.
   */
    --lumen-sidebar-nav-surface: #272d34;
    --lumen-sidebar-section-tint: color-mix(in srgb, var(--dt-ring) 9%, var(--theme-sidebar-seed));
    --lumen-sidebar-divider: #3b444f;
    --lumen-row-hover-outline: color-mix(in srgb, var(--dt-ring) 18%, var(--lumen-sidebar-divider));
    --lumen-row-selected-outline: color-mix(in srgb, var(--dt-ring) 48%, transparent);

    /*
   * Text hierarchy.
   */
    --ui-text-primary: var(--theme-foreground);
    --ui-text-secondary: #c2c8d0;
    --ui-text-tertiary: #9da6b2;
    --ui-text-quaternary: #858f9b;
    --conversation-scaffold-text: #afb7c1;
    --conversation-scaffold-meta: #858f9b;
    --lumen-scaffold-gradient: linear-gradient(
        105deg,
        color-mix(in srgb, var(--lumen-accent) 74%, var(--ui-text-primary)) 0%,
        var(--lumen-accent) 50%,
        color-mix(in srgb, var(--lumen-accent) 58%, var(--ui-text-primary)) 100%
    );

    /*
   * Stroke hierarchy.
   */
    --ui-stroke-primary: #717e8d;
    --ui-stroke-secondary: #596574;
    --ui-stroke-tertiary: #414a55;
    --ui-stroke-quaternary: #353d46;
    --stroke-nous: color-mix(in srgb, var(--theme-foreground) 12%, transparent);

    /*
   * Inputs.
   */
    --dt-input-border: 34%;
    --dt-input-bg: 100%;
    --dt-input-inset: none;

    /*
   * Surfaces.
   */
    --ui-bg-chrome: var(--theme-background-seed);
    --ui-bg-sidebar: var(--theme-sidebar-seed);
    --ui-bg-editor: var(--theme-card-seed);
    --ui-bg-elevated: var(--theme-elevated-seed);
    --ui-bg-card: #2a3038;
    --ui-bg-input: #20262c;
    --ui-widget-surface-background: var(--theme-card-seed);

    /*
   * Interaction.
   */
    --ui-row-hover-background: #2b323a;
    --ui-row-active-background: #37334f;
    --ui-control-hover-background: #303740;
    --ui-control-active-background: #393653;
    --chrome-action-hover: #303740;

    /*
   * Misc.
   */
    --ui-selection-background: color-mix(in srgb, var(--dt-ring) 30%, transparent);
    --ui-inline-code-background: #2b323a;
    --ui-inline-code-foreground: #e7eaf0;
    --lumen-capabilities-readable-text: #b2bac4;
}
`;

// src/palettes.ts
var LIGHT = {
  background: "#F6F7F9",
  foreground: "#171A1F",
  card: "#FFFFFF",
  cardForeground: "#171A1F",
  muted: "#E9EDF2",
  mutedForeground: "#68737F",
  popover: "#FFFFFF",
  popoverForeground: "#171A1F",
  primary: "#6558D9",
  primaryForeground: "#FFFFFF",
  secondary: "#ECEAFB",
  secondaryForeground: "#332D71",
  accent: "#EFEDFB",
  accentForeground: "#332D71",
  border: "#C7CDD5",
  input: "#AEB7C2",
  ring: "#6558D9",
  midground: "#6558D9",
  midgroundForeground: "#FFFFFF",
  composerRing: "#8E83EA",
  destructive: "#C4324A",
  destructiveForeground: "#FFFFFF",
  sidebarBackground: "#EEF1F5",
  sidebarBorder: "#C7CDD5",
  userBubble: "#EFEDFB",
  userBubbleBorder: "#C9C4F0"
};
var DARK = {
  background: "#1B1F24",
  foreground: "#F2F4F7",
  card: "#252B32",
  cardForeground: "#F2F4F7",
  muted: "#303740",
  mutedForeground: "#9DA6B2",
  popover: "#2B323A",
  popoverForeground: "#F2F4F7",
  primary: "#9B92FF",
  primaryForeground: "#14161A",
  secondary: "#34314F",
  secondaryForeground: "#E5E2FF",
  accent: "#393653",
  accentForeground: "#F1EFFF",
  border: "#414A55",
  input: "#596574",
  ring: "#9B92FF",
  midground: "#9B92FF",
  midgroundForeground: "#14161A",
  composerRing: "#8C82F4",
  destructive: "#F06472",
  destructiveForeground: "#190709",
  sidebarBackground: "#22272E",
  sidebarBorder: "#414A55",
  userBubble: "#302D46",
  userBubbleBorder: "#514C75"
};
var LIGHT_TERMINAL = {
  foreground: "#2A3038",
  cursor: "#6558D9",
  selectionBackground: "#DAD6FA",
  black: "#303740",
  red: "#B4233C",
  green: "#247A52",
  yellow: "#8B6508",
  blue: "#3F63C8",
  magenta: "#7657C5",
  cyan: "#267781",
  white: "#E4E8ED",
  brightBlack: "#68737F",
  brightRed: "#D13D57",
  brightGreen: "#2E9365",
  brightYellow: "#A77A0C",
  brightBlue: "#5275DE",
  brightMagenta: "#8A6ADC",
  brightCyan: "#328C97",
  brightWhite: "#FFFFFF"
};
var DARK_TERMINAL = {
  foreground: "#E7EAF0",
  cursor: "#9B92FF",
  selectionBackground: "#4B466E",
  black: "#252B32",
  red: "#F06472",
  green: "#68C596",
  yellow: "#DDB65D",
  blue: "#83A9FF",
  magenta: "#BEA8FF",
  cyan: "#75C7D0",
  white: "#C2C8D0",
  brightBlack: "#717E8D",
  brightRed: "#FF8993",
  brightGreen: "#8BD8B1",
  brightYellow: "#EACB83",
  brightBlue: "#A6C2FF",
  brightMagenta: "#D3C4FF",
  brightCyan: "#99D9E0",
  brightWhite: "#FFFFFF"
};

// src/theme.ts
var THEME_NAME = "lumen";
var theme = {
  name: THEME_NAME,
  label: "Lumen",
  description: "A brighter, clearer, more spacious Hermes",
  // Colors only: no typography, no scale knobs, no font pins anywhere in
  // the clarity layer — the app renders its own stock faces (system UI
  // sans, JetBrains-Mono-first mono, the redesign's Mona Sans/Oswald).
  colors: LIGHT,
  darkColors: DARK,
  terminal: LIGHT_TERMINAL,
  darkTerminal: DARK_TERMINAL
};

// src/plugin.ts
var STYLE_ID = `${THEME_NAME}-styles`;
var CSS = [
  tokens_default,
  conversation_default,
  forms_default,
  sidebar_default,
  bots_default,
  composer_default,
  kanban_default,
  segmented_default,
  capabilities_default,
  focus_default
].join("\n");
function installStyles(ctx) {
  if (typeof document === "undefined" || !document.head) {
    return;
  }
  document.getElementById(STYLE_ID)?.remove();
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = CSS;
  document.head.append(style);
  ctx.onDispose(() => {
    style.remove();
  });
}
function installOptional(ctx, name, install) {
  try {
    install(ctx);
  } catch (error) {
    console.warn(`[lumen] ${name} layer could not be installed`, error);
  }
}
var themeContribution = {
  id: THEME_NAME,
  area: THEMES_AREA,
  data: theme
};
var plugin_default = {
  id: THEME_NAME,
  name: "Lumen",
  description: theme.description,
  register(ctx) {
    ctx.register(themeContribution);
    ctx.register(layoutContribution);
    installOptional(ctx, "styles", installStyles);
    installOptional(ctx, "section glyphs", installSectionGlyphs);
    installOptional(ctx, "sidebar search", installSidebarSearchFocus);
  }
};
export {
  plugin_default as default
};
