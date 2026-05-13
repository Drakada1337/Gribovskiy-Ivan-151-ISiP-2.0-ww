document.addEventListener('DOMContentLoaded', () => {
    const form = document.querySelector('#contactForm');
    const responseMessage = document.querySelector('#responseMessage');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Предотвращаем перезагрузку страницы

        const name = document.querySelector('#name').value;
        
        // Эмуляция отправки
        responseMessage.textContent = `Спасибо, ${name}! Ваше сообщение принято в обработку.`;
        responseMessage.style.color = 'green';
        
        form.reset(); // Очистка формы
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
