document.addEventListener('DOMContentLoaded', () => {
    const gantt = document.getElementById('gantt');
    const addTaskBtn = document.getElementById('addTaskBtn');
    let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

    function renderGantt() {
        gantt.innerHTML = '';

        if (tasks.length === 0) return;

        const start = new Date(Math.min(...tasks.map(t => new Date(t.start).getTime())));
        const end = new Date(Math.max(...tasks.map(t => new Date(t.end).getTime())));
        const days = Math.ceil((end - start) / (1000*60*60*24)) + 1;

        // Month row
        const monthRow = document.createElement('div');
        monthRow.className = 'month-row';
        let currentMonth = start.getMonth();
        let monthStartIndex = 0;
        for (let i = 0; i < days; i++) {
            const date = new Date(start);
            date.setDate(start.getDate() + i);
            if (date.getMonth() !== currentMonth || i === days-1) {
                const monthCell = document.createElement('div');
                monthCell.className = 'month-cell';
                monthCell.style.flex = (i - monthStartIndex + 1) + ' 0 auto';
                monthCell.textContent = date.toLocaleString('default', { month: 'short', year: 'numeric' });
                monthRow.appendChild(monthCell);
                currentMonth = date.getMonth();
                monthStartIndex = i;
            }
        }
        gantt.appendChild(monthRow);

        // Day row
        const dayRow = document.createElement('div');
        dayRow.className = 'day-row';
        for (let i = 0; i < days; i++) {
            const date = new Date(start);
            date.setDate(start.getDate() + i);
            const cell = document.createElement('div');
            cell.className = 'day-cell';
            cell.textContent = date.getDate();
            dayRow.appendChild(cell);
        }
        gantt.appendChild(dayRow);

        // Tasks rows
        tasks.forEach(task => {
            const taskRow = document.createElement('div');
            taskRow.className = 'task-row';
            for (let i = 0; i < days; i++) {
                const date = new Date(start);
                date.setDate(start.getDate() + i);
                const cell = document.createElement('div');
                cell.className = 'day-cell';
                if (date >= new Date(task.start) && date <= new Date(task.end)) {
                    cell.innerHTML = `<div class="task-bar" style="background:${task.color}"></div>`;
                }
                taskRow.appendChild(cell);
            }
            gantt.appendChild(taskRow);
        });
    }

    addTaskBtn.addEventListener('click', () => {
        const name = document.getElementById('taskName').value;
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;
        const color = document.getElementById('taskColor').value;

        if (!name || !startDate || !endDate) return;

        tasks.push({ name, start: startDate, end: endDate, color });
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderGantt();
    });

    renderGantt();
});