// Project data
const projects = [
    {
        title: "프로젝트 1",
        description: "이 프로젝트는 멋진 웹사이트로, 사용자 친화적인 인터페이스를 제공합니다. HTML, CSS, JavaScript를 사용하여 구축되었으며, 반응형 디자인을 지원합니다.",
        tags: ["HTML", "CSS", "JavaScript"]
    },
    {
        title: "프로젝트 2",
        description: "이 프로젝트는 반응형 디자인을 강조한 웹사이트입니다. 다양한 디바이스에서 최적의 사용자 경험을 제공하며, CSS 미디어 쿼리를 활용했습니다.",
        tags: ["HTML", "CSS"]
    },
    {
        title: "프로젝트 3",
        description: "이 프로젝트는 인터랙티브 앱으로, 외부 API를 통합하여 실시간 데이터를 표시합니다. JavaScript를 사용하여 동적 기능을 구현했습니다.",
        tags: ["JavaScript", "API"]
    }
];

// Smooth scrolling for navigation links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Optional: Add active class to nav links on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Modal functionality
function showProjectDetails(index) {
    const project = projects[index];
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-description').textContent = project.description;
    const tagsContainer = document.getElementById('modal-tags');
    tagsContainer.innerHTML = '';
    project.tags.forEach(tag => {
        const span = document.createElement('span');
        span.textContent = tag;
        tagsContainer.appendChild(span);
    });
    document.getElementById('project-modal').style.display = 'block';
}

// Close modal
document.querySelector('.close').addEventListener('click', () => {
    document.getElementById('project-modal').style.display = 'none';
});

window.addEventListener('click', (event) => {
    const modal = document.getElementById('project-modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});