/**
 * Storage Utility
 * Handles all interactions with localStorage
 */

const STORAGE_KEYS = {
    TASKS: 'habitTracker_tasks',
    WEEK_PREFIX: 'habitTracker_week_'
};

// --- Task Management ---

export function getTasks() {
    const tasksJSON = localStorage.getItem(STORAGE_KEYS.TASKS);
    return tasksJSON ? JSON.parse(tasksJSON) : [];
}

export function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
}

// --- Weekly Data Management ---

function getWeekKey(year, weekNumber) {
    return `${STORAGE_KEYS.WEEK_PREFIX}${year}_${weekNumber}`;
}

export function getWeekData(year, weekNumber) {
    const key = getWeekKey(year, weekNumber);
    const dataJSON = localStorage.getItem(key);
    return dataJSON ? JSON.parse(dataJSON) : {};
}

export function saveWeekData(year, weekNumber, data) {
    const key = getWeekKey(year, weekNumber);
    localStorage.setItem(key, JSON.stringify(data));
}

/**
 * Updates a single cell in the weekly grid
 * @param {number} year 
 * @param {number} weekNumber 
 * @param {string} dayIndex (0-6)
 * @param {string} hour (06:00)
 * @param {object} cellData { completed: boolean, taskId: string|null }
 */
export function updateCellData(year, weekNumber, dayIndex, hour, cellData) {
    const weekData = getWeekData(year, weekNumber);

    if (!weekData[dayIndex]) {
        weekData[dayIndex] = {};
    }

    weekData[dayIndex][hour] = cellData;
    saveWeekData(year, weekNumber, weekData);
}
