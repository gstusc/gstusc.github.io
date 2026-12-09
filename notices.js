// Replace these demo entries with official club notices. Dates use YYYY-MM-DD.
const notices = [
    { name: '8th EC - Member Termination', date: '2026-12-05', link: 'https://drive.google.com/file/d/10gLzkG_OvadfDPnSkMi-cyR1XFdfXxa3/view?usp=sharing' },
    { name: '8th EC- Member Promotion', date: '2026-12-05', link: 'https://drive.google.com/file/d/1nZ7m3KZn0LkKwlqa5v01MzbiN2ODgvfk/view?usp=sharing' },
    { name: 'Official Website - On Live', date: '2026-11-18', link: 'https://drive.google.com/file/d/1cpAyrAkwlL6mfQ2meZiVUaAg1LqD06mE/view?usp=sharing' },
    { name: 'Grand Ceremony 2026', date: '2026-11-13', link: 'https://drive.google.com/file/d/1wsBYAZ7uie_Nw8RTncV5IturtlhQXNAp/view?usp=sharing' },
    { name: 'Official Website - Announcement', date: '2026-10-30', link: 'https://drive.google.com/file/d/1nDWpY85g9Jxe4a3TriaYUmR8IeEO0bpT/view?usp=sharing' },
    { name: 'Physics Olympiad 4.0 - Winners', date: '2026-10-06', link: 'https://drive.google.com/file/d/1QMmnWqNV2mksFpqgvrTQG8K2ZO2oaXdb/view?usp=sharing' },
    { name: 'Math Olympiad 4.0 - Winners', date: '2026-10-06', link: 'https://drive.google.com/file/d/1h-LFqaKGBBrHWeSShicgZ7iu1nrXKV5l/view?usp=sharing' },
    { name: 'ChemQuest 2.0 - Winners', date: '2026-10-06', link: 'https://drive.google.com/file/d/1MC7JvMj0PcW-7-1gbKixprp5Jb7D_7y_/view?usp=sharing' },
    { name: 'Genomic Olympiad 3.0 - Winners', date: '2026-10-06', link: 'https://drive.google.com/file/d/1zWVINXjmUYtTAJvD6Js-C8yW1DnJGKdY/view?usp=sharing' },
    { name: 'Junior Science Olympiad 3.0 - Winners', date: '2026-10-06', link: 'https://drive.google.com/file/d/1xVDQJiuHl3lp8lRRcHwyauxLqP-LJgtQ/view?usp=sharing' },
    { name: '4th GSTU National Science Olympiad 2026 - Event Schedule', date: '2026-10-01', link: 'https://drive.google.com/file/d/1fePZ5unMyS6pp_JhW7qwIaB8glnpuSxI/view?usp=sharing' },
    { name: '4th GSTU National Science Olympiad 2026 - Convenor Committee', date: '2026-09-10', link: 'https://drive.google.com/file/d/1hs_Id_O23N6XPCdjlQT1sutj9-dc_4v1/view?usp=sharing' },
    { name: '4th GSTU National Science Olympiad 2026 - Announcement', date: '2026-09-09', link: 'https://drive.google.com/file/d/1-42wR3EL_BlpwphLg3PZs_2C-ywhggWJ/view?usp=sharing' },
    { name: 'Treasure Hunt 2026 - Finalists', date: '2026-07-24', link: 'https://drive.google.com/file/d/166G0TrxpS6ZtTVx0SI1o35tegHhmnmdJ/view?usp=sharing' },
    { name: 'Treasure Hunt 2026 - Venue & Location', date: '2026-07-23', link: 'https://drive.google.com/file/d/1PwU9T-XjnQFL1kbd45Wy4t4dRIzK_Wpj/view?usp=sharing' },
    { name: 'Treasure Hunt 2026 - Group List', date: '2026-07-22', link: 'https://drive.google.com/file/d/1lWGLllBGp9qodFcVLEqiVcU6-mEkPKWb/view?usp=sharing' },
    { name: 'Treasure Hunt 2026 - Competition Format', date: '2026-07-22', link: 'https://drive.google.com/file/d/1lDke7-DBDICpwgrvHFU-DlZCF8mW2psB/view?usp=sharing' },
    { name: 'Problem Finding & Solving Competition 2026 - Winners', date: '2026-07-18', link: 'https://drive.google.com/file/d/1mpR3qf_2-dl0V-lDHM6es1j6kzUeeXNe/view?usp=sharing' },
    { name: 'Scientific Photography Contest 2026 - Winners', date: '2026-07-17', link: 'https://drive.google.com/file/d/1vMjGblUeUWn_nKtZCyUFF6Kq8HY_PuPJ/view?usp=sharing' },
    { name: 'Treasure Hunt 2026 - Convenor Team', date: '2026-07-07', link: 'https://drive.google.com/file/d/1xYFYaC4Fd22vPq6cQEmtaVxkW146rLcD/view?usp=sharing' },
    { name: 'Treasure Hunt 2026 - Announcement', date: '2026-07-04', link: 'https://drive.google.com/file/d/1O0LX37mpP7HQBr_jxz4Gtru0H5kopE-m/view?usp=sharing' },
    { name: 'World Environment Day 2026', date: '2026-06-05', link: 'https://drive.google.com/file/d/1SQ0pxekZ3LgAh7-HQS4A9OHB4YdBHWi7/view?usp=sharing' },
    { name: 'Eid-ul-Adha Greetings', date: '2026-05-27', link: 'https://drive.google.com/file/d/1Kp2rZBB-Z9iAP8O9ynun-QyjG9SNWmKD/view?usp=sharing' },
    { name: 'Problem Finding & Solving Competition 2026 - Announcement', date: '2026-05-25', link: 'https://drive.google.com/file/d/1xFVlWJplaYJX1CAfuKFJu0fXhglm63Y0/view?usp=sharing' },
    { name: 'Scientific Photography Contest 2026 - Announcement', date: '2026-05-25', link: 'https://drive.google.com/file/d/1OFLLEPbTCeSoCANSGvdbbyGdC8n1I9yi/view?usp=sharing' },
    { name: 'Global Research Bootcamp', date: '2026-05-21', link: 'https://drive.google.com/file/d/1f82WLOTrXFEckUG0CPnfZYN6wiOufT8T/view?usp=sharing' },
    { name: 'Orientation Ceremony 2024-25 - Convenor and Volunteer Team', date: '2026-05-16', link: 'https://drive.google.com/file/d/1zgzNIWiYDLAA2-8gyLiNa-uuja94CJ8H/view?usp=sharing' },
    { name: 'Orientation Ceremony 2024-25 - Announcement', date: '2026-05-16', link: 'https://drive.google.com/file/d/1AjYt6hgpm_N9UEnPOO2k6x_MGl33erSZ/view?usp=sharing' },
];

document.addEventListener('DOMContentLoaded', () => {
    const body = document.getElementById('noticeTableBody');
    const search = document.getElementById('noticeSearch');
    const yearFilter = document.getElementById('noticeYearFilter');
    const monthFilter = document.getElementById('noticeMonthFilter');
    const empty = document.getElementById('noticeEmpty');
    if (!body || !search || !yearFilter || !monthFilter || !empty) return;

    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const years = [...new Set(notices.map(notice => notice.date.slice(0, 4)))].sort((a, b) => b.localeCompare(a));
    years.forEach(year => yearFilter.add(new Option(year, year)));
    months.forEach((month, index) => monthFilter.add(new Option(month, String(index + 1).padStart(2, '0'))));

    const render = () => {
        const query = search.value.trim().toLocaleLowerCase();
        const filtered = notices
            .filter(notice => notice.name.toLocaleLowerCase().includes(query)
                && (yearFilter.value === 'all' || notice.date.slice(0, 4) === yearFilter.value)
                && (monthFilter.value === 'all' || notice.date.slice(5, 7) === monthFilter.value))
            .slice()
            .sort((a, b) => b.date.localeCompare(a.date));

        body.replaceChildren();
        empty.hidden = filtered.length > 0 || notices.length === 0;
        if (!filtered.length) {
            if (notices.length > 0) return;
            const row = body.insertRow();
            const cell = row.insertCell();
            cell.colSpan = 3;
            cell.textContent = 'No notices have been published yet.';
            return;
        }

        filtered.forEach(notice => {
            const row = body.insertRow();
            row.insertCell().textContent = notice.name;
            const dateCell = row.insertCell();
            const date = new Date(`${notice.date}T00:00:00`);
            dateCell.textContent = Number.isNaN(date.getTime()) ? notice.date : date.toLocaleDateString('en-GB', {
                day: 'numeric', month: 'short', year: 'numeric'
            });
            const viewCell = row.insertCell();
            const link = document.createElement('a');
            link.className = 'notice-view-button';
            link.href = notice.link;
            link.textContent = 'Download';
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.setAttribute('aria-label', `Download notice: ${notice.name}`);
            viewCell.append(link);
        });
    };

    search.addEventListener('input', render);
    yearFilter.addEventListener('change', render);
    monthFilter.addEventListener('change', render);
    render();
});
