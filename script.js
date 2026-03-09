const locations = [
    { city: "Hanoi, Vietnam", tz: "Asia/Ho_Chi_Minh", code: "VN" },
    { city: "Yangon, Myanmar", tz: "Asia/Yangon", code: "MM" },
    { city: "Seoul, Korea", tz: "Asia/Seoul", code: "KR" },
    { city: "Tokyo, Japan", tz: "Asia/Tokyo", code: "JP" },
    { city: "Singapore", tz: "Asia/Singapore", code: "SG" },
    { city: "Kuala Lumpur, Malaysia", tz: "Asia/Kuala_Lumpur", code: "MY" }
];

function updateClocks() {
    const grid = document.getElementById('clockGrid');
    grid.innerHTML = '';

    locations.forEach(loc => {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-GB', { timeZone: loc.tz, hour12: false });
        const dateStr = now.toLocaleDateString('en-US', { timeZone: loc.tz, weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

        // Tính góc quay kim đồng hồ
        const tzDate = new Date(now.toLocaleString('en-US', { timeZone: loc.tz }));
        const s = tzDate.getSeconds() * 6;
        const m = tzDate.getMinutes() * 6;
        const h = (tzDate.getHours() % 12) * 30 + (m / 12);

        const card = document.createElement('div');
        card.className = 'clock-card';
        card.innerHTML = `
            <div class="location">${loc.code} ${loc.city}</div>
            <div class="digital-time">${timeStr}</div>
            <div class="date">${dateStr}</div>
            <div class="analog-clock">
                <div class="hand hour" style="transform: translateX(-50%) rotate(${h}deg)"></div>
                <div class="hand min" style="transform: translateX(-50%) rotate(${m}deg)"></div>
                <div class="hand sec" style="transform: translateX(-50%) rotate(${s}deg)"></div>
            </div>
        `;
        grid.appendChild(card);
    });
}

setInterval(updateClocks, 1000);
updateClocks();