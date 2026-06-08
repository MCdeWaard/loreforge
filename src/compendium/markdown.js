// Render Obsidian-flavored markdown to HTML: strips nothing (body already has
// frontmatter removed), converts [[wikilinks]] to clickable internal links and
// > [!callouts] to labelled blockquotes, then hands off to marked.
//
// Content is the user's own trusted campaign vault, bundled at build time — not
// remote user input — so rendering its HTML is safe here.

import { marked } from 'marked'
import { resolveLink } from './loadVault'

marked.setOptions({ gfm: true, breaks: false })

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function renderMarkdown(body) {
  let md = body

  // Callout headers: "> [!quote] Title" -> "> **[QUOTE]** Title"
  md = md.replace(/^>\s*\[!(\w+)\]\s*(.*)$/gm, (_, type, rest) => `> **[${type.toUpperCase()}]** ${rest}`)

  // Wikilinks: [[target|alias]] or [[target]]
  md = md.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, target, alias) => {
    const label = esc((alias || target).trim())
    const entry = resolveLink(target)
    return entry
      ? `<a href="#" class="wikilink" data-link="${esc(entry.id)}">${label}</a>`
      : `<span class="wikilink broken" title="not in vault">${label}</span>`
  })

  return marked.parse(md)
}
