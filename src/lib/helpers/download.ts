export function downloadCards(cards: any[], format: string, season: number, ua: string) {
    let out = ''

    if (format === 'txt') {
        out = cards.map(c => `${c.id},${season}`).join('\n')
    } else if (format === 'csv') {
        const keys = Object.keys(cards[0] ?? {})
        const cell = (v: unknown) =>
            `"${(typeof v === 'object' ? JSON.stringify(v) : String(v)).replace(/"/g, '""')}"`
        out = [keys.join(','), ...cards.map(c => keys.map(k => cell(c[k])).join(','))].join('\n')
    } else {
        out = cards
            .map(c => `<p><a target="_blank" href="https://www.nationstates.net/page=deck/card=${c.id}/season=${season}?generated_by=Queries__author_main_nation_Kractero__usedBy_${encodeURIComponent(ua)}">S${season} ${c.id}</a></p>`)
            .join('\n')
    }

    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([out], { type: format === 'html' ? 'text/html' : 'text/plain' }))
    a.download = `query.${format}`
    a.click()
    URL.revokeObjectURL(a.href)
}