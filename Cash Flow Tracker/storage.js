// Browser storage keeps this small tracker working without a server or database.
const STORAGE_KEY = "cashFlowTrackerData";

function loadAppData() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);
        return savedData ? JSON.parse(savedData) : { salary: 0, expenses: [] };
    } catch (error) {
        console.warn("Saved tracker data could not be read.", error);
        return { salary: 0, expenses: [] };
    }
}

function saveAppData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
