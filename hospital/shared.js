/**
 * Shared Mock Data and State Management for Time Flies Prototype
 */

const DEFAULT_PATIENTS = [
    { id: 101, name: "佐藤 健一", number: "A001", status: "wait", time: "09:00" },
    { id: 102, name: "鈴木 花子", number: "A002", status: "wait", time: "09:05" },
    { id: 103, name: "田中 太郎", number: "A003", status: "wait", time: "09:10" },
    { id: 104, name: "高橋 優子", number: "A004", status: "end", time: "08:45" },
    { id: 105, name: "伊藤 健太", number: "A005", status: "wait", time: "09:15" },
    { id: 106, name: "渡辺 直美", number: "A006", status: "call", time: "09:20" }
];

const CONFIG = {
    avgTimePerPatient: 5 // minutes
};

// Initialize or get data
function getPatients() {
    const stored = sessionStorage.getItem('tf_patients');
    if (stored) {
        return JSON.parse(stored);
    }
    // Initial Load
    sessionStorage.setItem('tf_patients', JSON.stringify(DEFAULT_PATIENTS));
    return DEFAULT_PATIENTS;
}

function savePatients(patients) {
    sessionStorage.setItem('tf_patients', JSON.stringify(patients));
    // Trigger an event so other components could update if they were listening (not needed for multi-page but good practice)
}

function getStats() {
    const patients = getPatients();
    const waitCount = patients.filter(p => p.status === 'wait' || p.status === 'call').length;
    const waitTime = waitCount * CONFIG.avgTimePerPatient;
    return { waitCount, waitTime };
}

function formatTime(minutes) {
    if (minutes < 60) return minutes + "分";
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}時間${m}分`;
}
