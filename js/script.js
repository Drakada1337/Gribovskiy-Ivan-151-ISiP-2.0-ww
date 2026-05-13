document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('#btn-inventors');
    
    if(btn) {
        btn.addEventListener('click', (e) => {
            console.log("Переход на страницу изобретателей");
            // Можно добавить проверку или аналитику перед переходом
        });
    }

    // Пример: плавное появление блоков при прокрутке
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transition = 'opacity 1s';
        setTimeout(() => {
            section.style.opacity = '1';
        }, 500);
    });
});
const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

// Проверяем, была ли включена темная тема ранее
if (localStorage.getItem('dark-theme') === 'enabled') {
    body.classList.add('dark-theme');
}

toggleButton.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    
    // Сохраняем выбор в памяти браузера
    if (body.classList.contains('dark-theme')) {
        localStorage.setItem('dark-theme', 'enabled');
    } else {
        localStorage.setItem('dark-theme', 'disabled');
    }
});
