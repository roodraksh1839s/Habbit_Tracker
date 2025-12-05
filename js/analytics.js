import { getTasks, getWeekData } from './storage.js';
import { getCurrentWeek, getWeekDateRange, formatDate } from './weekUtils.js';

// Chart.js is loaded via CDN in HTML, so it's available globally as 'Chart'

const barChartCanvas = document.getElementById('bar-chart');
const pieChartCanvas = document.getElementById('pie-chart');
const usuallyPerformedList = document.getElementById('usually-performed');
const usuallySkippedList = document.getElementById('usually-skipped');
const currentWeekLabel = document.getElementById('analytics-week-label');

function init() {
    const { year, week } = getCurrentWeek();
    const { start, end } = getWeekDateRange(year, week);

    currentWeekLabel.textContent = `Analytics for Week ${week}, ${year} (${formatDate(start)} - ${formatDate(end)})`;

    const stats = calculateStats(year, week);
    renderCharts(stats);
    renderInsights(stats);
}

function calculateStats(year, week) {
    const tasks = getTasks();
    const weekData = getWeekData(year, week);

    // Initialize stats map
    const taskStats = {};
    tasks.forEach(task => {
        taskStats[task.id] = {
            name: task.name,
            color: task.color,
            scheduled: 0,
            completed: 0
        };
    });

    // Process week data
    // weekData structure: { dayIndex: { hour: { completed, taskId } } }
    Object.values(weekData).forEach(dayHours => {
        Object.values(dayHours).forEach(cell => {
            if (cell.taskId && taskStats[cell.taskId]) {
                taskStats[cell.taskId].scheduled++;
                if (cell.completed) {
                    taskStats[cell.taskId].completed++;
                }
            }
        });
    });

    return Object.values(taskStats);
}

function renderCharts(stats) {
    // Filter out tasks with 0 scheduled hours to keep charts clean
    const activeStats = stats.filter(s => s.scheduled > 0);

    const labels = activeStats.map(s => s.name);
    const dataCompleted = activeStats.map(s => s.completed);
    const backgroundColors = activeStats.map(s => s.color);

    // Bar Chart
    new Chart(barChartCanvas, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Completed Hours',
                data: dataCompleted,
                backgroundColor: backgroundColors,
                borderColor: backgroundColors,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            },
            plugins: {
                legend: { display: false },
                title: {
                    display: true,
                    text: 'Completed Hours per Task'
                }
            }
        }
    });

    // Doughnut Chart
    new Chart(pieChartCanvas, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: dataCompleted,
                backgroundColor: backgroundColors,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Time Distribution'
                }
            }
        }
    });
}

function renderInsights(stats) {
    usuallyPerformedList.innerHTML = '';
    usuallySkippedList.innerHTML = '';

    let hasPerformed = false;
    let hasSkipped = false;

    stats.forEach(s => {
        if (s.scheduled === 0) return;

        const rate = s.completed / s.scheduled;

        if (rate >= 0.8) {
            hasPerformed = true;
            usuallyPerformedList.appendChild(createInsightItem(s, rate));
        } else if (rate <= 0.3) {
            hasSkipped = true;
            usuallySkippedList.appendChild(createInsightItem(s, rate));
        }
    });

    if (!hasPerformed) usuallyPerformedList.innerHTML = '<li class="text-muted text-sm">No tasks meet the criteria yet.</li>';
    if (!hasSkipped) usuallySkippedList.innerHTML = '<li class="text-muted text-sm">No tasks meet the criteria yet.</li>';
}

function createInsightItem(stat, rate) {
    const li = document.createElement('li');
    li.className = 'flex items-center gap-2 mb-2';

    const percentage = Math.round(rate * 100);

    li.innerHTML = `
    <span class="w-3 h-3 rounded-full" style="background-color: ${stat.color}"></span>
    <span class="font-medium">${stat.name}</span>
    <span class="text-sm text-muted">(${percentage}%)</span>
  `;

    return li;
}

document.addEventListener('DOMContentLoaded', init);
