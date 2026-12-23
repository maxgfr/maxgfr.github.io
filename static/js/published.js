// Says which commit is online and since when. The workflow that publishes the site writes
// the commit in /version.txt; the host dates the file. A copy served from anywhere else has
// no such file, and the line stays hidden.
(async function () {
    const line = document.querySelector('[data-published]');
    if (!line) return;
    try {
        const answer = await fetch('/version.txt', { cache: 'no-cache' });
        const commit = (await answer.text()).trim();
        if (!answer.ok || !/^[0-9a-f]{40}$/.test(commit)) return;

        const link = document.createElement('a');
        link.href = 'https://github.com/maxgfr/maxgfr.github.io/commit/' + commit;
        link.textContent = 'commit ' + commit.slice(0, 7);
        line.append(link);

        const date = new Date(answer.headers.get('last-modified') || NaN);
        if (!Number.isNaN(date.getTime())) {
            const time = document.createElement('time');
            time.dateTime = date.toISOString();
            time.textContent = date.toLocaleString(document.documentElement.lang === 'fr' ? 'fr-FR' : 'en-GB',
                { dateStyle: 'long', timeStyle: 'short' });
            line.append(', ' + line.dataset.on + ' ', time);
        }
        line.hidden = false;
    } catch (e) {}
})();
