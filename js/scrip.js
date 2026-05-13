document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('.inventor-img');

    images.forEach(img => {
        img.addEventListener('click', () => {
            alert("Вы просматриваете информацию о: " + img.alt);
        });
    });

    console.log("Страница изобретателей загружена.");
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
