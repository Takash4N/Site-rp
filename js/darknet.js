document.addEventListener("DOMContentLoaded", () => {
    
    // --- ПУТИ К КАРТИНКАМ ОБНОВЛЕНЫ ---
    const allTargets = [
        { id: 1, img: "images/targets/Pic4.jpg", category: "students", title: "Цель #01", catName: "Студенты", status: "Живым или мёртвым", bountyNum: 12000000, bounty: "¥12,000,000", desc: "Высокая степень опасности. Обнаружен в секторе Сибуя. Ликвидация или захват разрешены." },
        { id: 2, img: "images/targets/Pic5.jpg", category: "students", title: "Цель #02", catName: "Студенты", status: "Живым или мёртвым", bountyNum: 8500000, bounty: "¥8,500,000", desc: "Специализируется на пробое барьеров. Требуется поддержка группы зачистки." },
        { id: 3, img: "images/targets/Pic6.jpg", category: "free", title: "Цель #03", catName: "Свободные", status: "Живым или мёртвым", bountyNum: 3200000, bounty: "¥3,200,000", desc: "Контрабандист проклятых артефактов. Передвигается по линии метро." },
        { id: 4, img: "images/targets/Pic7.jpg", category: "free", title: "Цель #04", catName: "Свободные", status: "Живым или мёртвым", bountyNum: 6700000, bounty: "¥6,700,000", desc: "Замечен на крышах верхнего уровня. Вооружен хакерским модулем." },
        { id: 5, img: "images/targets/Pic8.jpg", category: "free", title: "Цель #05", catName: "Свободные", status: "Живым или мёртвым", bountyNum: 2100000, bounty: "¥2,100,000", desc: "Информатор теневых сетей. Скрывается в жилых кварталах." },
        { id: 6, img: "images/targets/Pic9.jpg", category: "free", title: "Цель #06", catName: "Свободные", status: "Живым или мёртвым", bountyNum: 900000, bounty: "¥900,000", desc: "Мелкий дилер нелегального софта. Не представляет особой угрозы." },
        { id: 7, img: "images/targets/Pic10.jpg", category: "aod", title: "Цель #07", catName: "А.О.Д", status: "Живым или мёртвым", bountyNum: 15000000, bounty: "¥15,000,000", desc: "Элитный оперативник Синдиката. Чрезвычайно опасен в ближнем бою." },
        { id: 8, img: "images/targets/Pic11.jpg", category: "aod", title: "Цель #08", catName: "А.О.Д", status: "Живым или мёртвым", bountyNum: 11400000, bounty: "¥11,400,000", desc: "Лидер ячейки А.О.Д. Организатор кибератак на корпоративные шлюзы." },
        { id: 9, img: "images/targets/Pic12.jpg", category: "aod", title: "Цель #09", catName: "А.О.Д", status: "Живым или мёртвым", bountyNum: 9800000, bounty: "¥9,800,000", desc: "Специалист по взлому защищенных узлов связи." },
        { id: 10, img: "images/targets/Pic13.jpg", category: "aod", title: "Цель #10", catName: "А.О.Д", status: "Живым или мёртвым", bountyNum: 7500000, bounty: "¥7,500,000", desc: "Подрывник. Зафиксировано участие в диверсиях на электростанциях." },
        { id: 11, img: "images/targets/Pic14.jpg", category: "aod", title: "Цель #11", catName: "А.О.Д", status: "Живым или мёртвым", bountyNum: 14000000, bounty: "¥14,000,000", desc: "Входит в высший круг командования А.О.Д. Приоритетная цель." }
    ];

    const postersContainer = document.getElementById('postersContainer');
    let currentCategory = 'all';
    let priceSortState = 0;

    function renderPosters(category) {
        if (!postersContainer) return;
        postersContainer.innerHTML = '';

        let filtered = category === 'all' 
            ? [...allTargets] 
            : allTargets.filter(t => t.category === category);

        if (priceSortState === 1) {
            filtered.sort((a, b) => b.bountyNum - a.bountyNum);
        } else if (priceSortState === 2) {
            filtered.sort((a, b) => a.bountyNum - b.bountyNum);
        }

        filtered.forEach(item => {
            const card = document.createElement('div');
            card.className = 'poster-card';
            
            card.innerHTML = `
                <img src="${item.img}" alt="${item.title}" onerror="this.src='images/news/Pic1.jpg'">
                <div class="poster-title">${item.title}</div>
            `;

            card.addEventListener('click', () => {
                createFloatingWindow(item);
            });

            postersContainer.appendChild(card);
        });
    }

    window.filterPosters = function(category, btn) {
        if (currentCategory === category) {
            currentCategory = 'all';
            btn.classList.remove('active');
            renderPosters('all');
        } else {
            currentCategory = category;
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderPosters(category);
        }
    };

    window.togglePriceSort = function() {
        const btn = document.getElementById('sortPriceBtn');
        priceSortState = (priceSortState + 1) % 3;

        btn.className = 'sort-price-btn';
        if (priceSortState === 1) {
            btn.classList.add('asc');
            btn.textContent = 'ЦЕНА: ДОРОГИЕ ↕';
        } else if (priceSortState === 2) {
            btn.classList.add('desc');
            btn.textContent = 'ЦЕНА: ДЕШЕВЫЕ ↕';
        } else {
            btn.textContent = 'ЦЕНА ↕';
        }

        renderPosters(currentCategory);
    };

    renderPosters('all');

    let zIndexCounter = 100001;

    function createFloatingWindow(item) {
        const win = document.createElement('div');
        win.className = 'floating-window';
        win.style.zIndex = zIndexCounter++;

        const randomOffset = (Math.random() - 0.5) * 60;
        win.style.top = `${100 + randomOffset}px`;
        win.style.left = `${150 + randomOffset}px`;

        win.innerHTML = `
            <div class="window-header">
                <span>ДОСЬЕ СУБЪЕКТА // ${item.title}</span>
                <button class="window-close">&times;</button>
            </div>
            <div class="window-body">
                <div class="win-name">${item.title} (${item.catName})</div>
                
                <div class="window-image-container">
                    <img src="${item.img}" alt="${item.title}" onerror="this.src='images/news/Pic1.jpg'">
                </div>

                <div class="win-status">Статус: <span>${item.status}</span></div>
                <div class="win-desc">${item.desc}</div>
                <div class="win-bounty">НАГРАДА: ${item.bounty}</div>
            </div>
        `;

        document.getElementById('windowsContainer').appendChild(win);

        win.querySelector('.window-close').addEventListener('click', (e) => {
            e.stopPropagation();
            win.remove();
        });

        win.addEventListener('mousedown', () => {
            win.style.zIndex = zIndexCounter++;
        });

        const header = win.querySelector('.window-header');
        let isDragging = false;
        let startX, startY, initialLeft, initialTop;

        header.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            initialLeft = win.offsetLeft;
            initialTop = win.offsetTop;
            win.style.zIndex = zIndexCounter++;
            e.preventDefault();
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
            win.style.left = `${initialLeft + dx}px`;
            win.style.top = `${initialTop + dy}px`;
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
    }

    const targets = [
        { name: "Бомж 1 (Сибуя)", bounty: 1500000, tier: 4 },
        { name: "Бомж 2 (Осака)", bounty: 8500000, tier: 9 },
        { name: "Бомж 3 (Синдзюку)", bounty: 320000, tier: 2 },
        { name: "Бомж 4 (Порт)", bounty: 12000000, tier: 10 },
        { name: "Бомж 5 (Метро)", bounty: 4500000, tier: 6 },
        { name: "Бомж 6 (Трущобы)", bounty: 900000, tier: 3 },
        { name: "Бомж 7 (Крыша)", bounty: 6700000, tier: 8 },
        { name: "Бомж 8 (Аллея)", bounty: 2100000, tier: 5 },
        { name: "Бомж 9 (Канализация)", bounty: 50000, tier: 1 },
        { name: "Бомж 10 (Центр)", bounty: 9800000, tier: 9 }
    ];

    const tbody = document.getElementById('bountyTableBody');
    if (tbody) {
        function renderTable(data) {
            tbody.innerHTML = '';
            data.forEach(item => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${item.name}</td>
                    <td>¥${item.bounty.toLocaleString()}</td>
                    <td>Tier ${item.tier}</td>
                `;
                tbody.appendChild(tr);
            });
        }

        renderTable(targets);

        let sortDirections = [false, false, false];

        window.sortTable = function(columnIndex) {
            sortDirections[columnIndex] = !sortDirections[columnIndex];
            const dir = sortDirections[columnIndex] ? 1 : -1;

            targets.sort((a, b) => {
                if (columnIndex === 0) {
                    return a.name.localeCompare(b.name) * dir;
                } else if (columnIndex === 1) {
                    return (a.bounty - b.bounty) * dir;
                } else if (columnIndex === 2) {
                    return (a.tier - b.tier) * dir;
                }
            });

            renderTable(targets);
        };
    }
});