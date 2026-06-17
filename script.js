const gameArea = document.getElementById('game-area');
const message = document.getElementById('message');
const foundList = document.getElementById('found-list');
let foundCount = 0;
let foundCharacters = [];

// === ЦЕЛЕВЫЕ ПЕРСОНАЖИ (путь к картинкам указан через папку images/) ===
const targets = [
    { id: 'wolf',  image: 'images/wolf.png',  name: 'Волка',    found: false },
    { id: 'hare',  image: 'images/hare.png',  name: 'Зайца',    found: false },
    { id: 'bear',  image: 'images/bear.png',  name: 'Медведя',  found: false },
    { id: 'masha', image: 'images/masha.png', name: 'Машу',     found: false }
];


function createItem(itemData, isTarget) {
    const item = document.createElement('div');
    item.classList.add('item');
    
    const img = document.createElement('img');
    img.src = itemData.image;
    img.alt = itemData.name || 'decor';
    
    // Запасной вариант, если картинка не загрузится (покажет первую букву имени)
    img.onerror = function() {
        this.style.display = 'none';
        item.textContent = isTarget ? itemData.name[0] : '?';
        item.style.fontSize = '30px';
        item.style.background = 'rgba(255,255,255,0.7)';
        item.style.borderRadius = '50%';
        item.style.color = '#000';
    };
    
    item.appendChild(img);
    
    // Случайная позиция внутри игрового поля (600x500 минус размер предмета 70)
    const maxX = 530;
    const maxY = 430;
    const x = Math.floor(Math.random() * maxX);
    const y = Math.floor(Math.random() * maxY);
    item.style.left = x + 'px';
    item.style.top = y + 'px';
    
    // Случайный небольшой поворот для естественности
    const rotation = Math.floor(Math.random() * 30) - 15;
    item.style.transform = `rotate(${rotation}deg)`;

    if (isTarget) {
        item.addEventListener('click', () => {
            if (item.classList.contains('found')) return;
            
            item.classList.add('found');
            itemData.found = true;
            foundCount++;
            foundCharacters.push(itemData.name);
            
            // Обновляем текст на экране
            foundList.textContent = 'Найдено: ' + foundCharacters.join(', ');
            message.textContent = `Отлично! Вы нашли ${itemData.name}!`;

            // Проверка победы
            if (foundCount === targets.length) {
                message.textContent = '🎉 Поздравляем! Вы нашли всех персонажей! 🎉';
                foundList.textContent = 'Все найдены: ' + foundCharacters.join(', ') + ' ✓';
                
                setTimeout(() => {
                    alert('🎊 Победа! Все персонажи найдены! 🎊');
                }, 600);
            }
        });
    }

    gameArea.appendChild(item);
}

function initGame() {
    gameArea.innerHTML = '';
    message.textContent = 'Ищите: Волка, Зайца, Медведя и Машу!';
    foundList.textContent = 'Найдено: ';
    foundCount = 0;
    foundCharacters = [];
    
    // Сброс статуса
    targets.forEach(t => t.found = false);

    // Создаем целевые объекты (по 1 каждому)
    targets.forEach(target => {
        createItem(target, true);
    });

    // Создаем 12 отвлекающих объектов
    for (let i = 0; i < 12; i++) {
        const randomDecoyImage = decoys[Math.floor(Math.random() * decoys.length)];
        createItem({ image: randomDecoyImage }, false);
    }
}

function restartGame() {
    initGame();
}

// Запуск игры при загрузке страницы
window.onload = initGame;