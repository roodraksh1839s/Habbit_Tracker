import { getTasks, getWeekData, updateCellData } from './storage.js';
import { getCurrentWeek, getWeekDateRange, formatDate, getDayName, getHours } from './weekUtils.js';

const gridContainer = document.getElementById('tracker-grid');
const currentWeekLabel = document.getElementById('current-week-label');
const prevWeekBtn = document.getElementById('prev-week-btn');
const nextWeekBtn = document.getElementById('next-week-btn');
const weeklySummary = document.getElementById('weekly-summary');

let currentYear;
let currentWeek;

function init() {
    const weekInfo = getCurrentWeek();
    currentYear = weekInfo.year;
    currentWeek = weekInfo.week;

    renderTracker();

    prevWeekBtn.addEventListener('click', () => changeWeek(-1));
    nextWeekBtn.addEventListener('click', () => changeWeek(1));
}

function changeWeek(offset) {
    currentWeek += offset;
    // Handle year rollover simply (approximate for this simplified version)
    if (currentWeek < 1) {
        currentYear--;
        currentWeek = 52;
    } else if (currentWeek > 52) {
        currentYear++;
        currentWeek = 1;
    }
    renderTracker();
}

function renderTracker() {
    // Update Header
    const { start, end } = getWeekDateRange(currentYear, currentWeek);
    currentWeekLabel.textContent = `Week ${currentWeek}, ${currentYear} (${formatDate(start)} - ${formatDate(end)})`;

    // Get Data
    const tasks = getTasks();
    const weekData = getWeekData(currentYear, currentWeek);
    const hours = getHours();

    gridContainer.innerHTML = '';

    // Create Header Row (Days)
    const headerRow = document.createElement('div');
    headerRow.className = 'grid-header-row';
    // Empty corner cell
    headerRow.appendChild(createCell('div', 'Time', 'header-cell corner'));

    for (let i = 0; i < 7; i++) {
        const dayName = getDayName(i);
        const date = new Date(start);
        date.setDate(start.getDate() + i);
        headerRow.appendChild(createCell('div', `${dayName} ${formatDate(date)}`, 'header-cell'));
    }
    gridContainer.appendChild(headerRow);

    // Create Grid Rows (Hours)
    let totalCompletedHours = 0;

    hours.forEach(hour => {
        const row = document.createElement('div');
        row.className = 'grid-row';

        // Time Label
        row.appendChild(createCell('div', hour, 'time-cell'));

        for (let dayIndex = 0; dayIndex < 7; dayIndex++) {
            const cellData = (weekData[dayIndex] && weekData[dayIndex][hour]) || { completed: false, taskId: '' };
            if (cellData.completed) totalCompletedHours++;

            const cell = document.createElement('div');
            cell.className = 'grid-cell';
            if (cellData.completed) cell.classList.add('completed');

            // Checkbox
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = cellData.completed;
            checkbox.addEventListener('change', (e) => {
                const isChecked = e.target.checked;
                updateCellData(currentYear, currentWeek, dayIndex, hour, {
                    ...cellData,
                    completed: isChecked,
                    taskId: select.value // Ensure we save the task ID if it was already selected
                });
                renderTracker(); // Re-render to update styles/summary
            });

            // Task Select
            const select = document.createElement('select');
            select.className = 'task-select';

            const defaultOption = document.createElement('option');
            defaultOption.value = '';
            defaultOption.text = '-';
            select.appendChild(defaultOption);

            tasks.forEach(task => {
                const option = document.createElement('option');
                option.value = task.id;
                option.text = task.name;
                if (task.id === cellData.taskId) {
                    option.selected = true;
                    // Apply task color to cell background if completed
                    if (cellData.completed) {
                        cell.style.backgroundColor = `${task.color}40`; // 40 is hex opacity
                        cell.style.borderColor = task.color;
                    }
                }
                select.appendChild(option);
            });

            select.addEventListener('change', (e) => {
                updateCellData(currentYear, currentWeek, dayIndex, hour, {
                    ...cellData,
                    taskId: e.target.value,
                    completed: checkbox.checked // Preserve completion status
                });
                renderTracker();
            });

            cell.appendChild(checkbox);
            cell.appendChild(select);
            row.appendChild(cell);
        }

        gridContainer.appendChild(row);
    });

    // Update Summary
    weeklySummary.innerHTML = `
    <h3 class="text-xl">Weekly Summary</h3>
    <p class="text-2xl mt-2">${totalCompletedHours} <span class="text-sm font-normal text-muted">hours logged</span></p>
  `;
}

function createCell(tag, text, className) {
    const el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    return el;
}

// Initialize
document.addEventListener('DOMContentLoaded', init);
