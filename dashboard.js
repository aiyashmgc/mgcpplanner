document.addEventListener('DOMContentLoaded', () => {
    const projectList = document.getElementById('project-list');
    const projects = JSON.parse(localStorage.getItem('projects') || '[]');

    if (projects.length === 0) {
        projectList.innerHTML = '<p>No projects found.</p>';
    } else {
        projects.forEach((proj, idx) => {
            const div = document.createElement('div');
            div.className = 'project-item';
            div.innerHTML = `<strong>${proj.name}</strong> (${proj.start} - ${proj.end})`;
            projectList.appendChild(div);
        });
    }
});