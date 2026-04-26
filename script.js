// Переключение отображения всех грамот
function toggleAchievements() {
    const achievementBlocks = document.querySelectorAll('.achievements-block');
    achievementBlocks.forEach(block => {
        block.style.display = block.style.display === 'none' ? 'flex' : 'none';
    });
}

// Переключение отображения проектов (видео и Python-приложения)
function toggleProjects() {
    const projectsBlock = document.getElementById('projects-block');
    if (projectsBlock) {
        projectsBlock.style.display = 
            projectsBlock.style.display === 'none' ? 'block' : 'none';
    }
}

// Переход на страницу контактов
function navigateToContact() {
    window.location.href = 'contact.html';
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Добавляем обработчик формы только если она существует на странице
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Предотвращает реальный submit
            alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
            this.reset(); // Сбрасывает поля формы
        });
    }
});