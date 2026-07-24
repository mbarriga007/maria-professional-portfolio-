// Digital Clock JavaScript

// Define time zones and their UTC offsets
const timeZones = {
    'clock-est': { name: 'EST', offset: -5 },
    'clock-gmt': { name: 'GMT', offset: 0 },
    'clock-cet': { name: 'CET', offset: 1 },
    'clock-jst': { name: 'JST', offset: 9 },
    'clock-aedt': { name: 'AEDT', offset: 11 },
    'clock-pst': { name: 'PST', offset: -8 },
    'clock-gst': { name: 'GST', offset: 4 },
    'clock-sgt': { name: 'SGT', offset: 8 }
};

function formatTime(date) {
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
}

function getTimeInTimeZone(offset) {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const newTime = new Date(utc + 3600000 * offset);
    return newTime;
}

function updateClocks() {
    // Update timezone clocks
    for (const [elementId, tzInfo] of Object.entries(timeZones)) {
        const element = document.getElementById(elementId);
        if (element) {
            const timeInZone = getTimeInTimeZone(tzInfo.offset);
            element.textContent = formatTime(timeInZone);
        }
    }

    // Update local time
    const localClockElement = document.getElementById('clock-local');
    if (localClockElement) {
        const now = new Date();
        localClockElement.textContent = formatTime(now);
    }

    // Update timezone info
    const tzInfoElement = document.getElementById('timezone-info');
    if (tzInfoElement) {
        const now = new Date();
        const offset = -now.getTimezoneOffset() / 60;
        const sign = offset >= 0 ? '+' : '';
        const tzName = Intl.DateTimeFormat().resolvedOptions().timeZone;
        tzInfoElement.textContent = `${tzName} (UTC${sign}${offset})`;
    }
}

// Update clocks immediately and then every second
updateClocks();
setInterval(updateClocks, 1000);

// Optional: Add date display
function updateDate() {
    const dateElement = document.getElementById('date-display');
    if (dateElement) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = now.toLocaleDateString('en-US', options);
    }
}

updateDate();
setInterval(updateDate, 1000);
