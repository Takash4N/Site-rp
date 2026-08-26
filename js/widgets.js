(function() {
    const randomUsers = [
        { name: "Кибер-Ронин", handle: "@cyber_ronin" },
        { name: "Токийская Ночь", handle: "@tokyo_night" },
        { name: "Нео-Сибуя", handle: "@neo_shibuya" },
        { name: "Призрак Сетей", handle: "@ghost_wire" },
        { name: "Синдзюку Странник", handle: "@shinjuku_drifter" },
        { name: "Агент 404", handle: "@error_404" },
        { name: "Оуэн", handle: "@owen_tns" },
        { name: "Рэйн", handle: "@electric_rain" },
        { name: "Кенджи", handle: "@kenji_99" },
        { name: "Самурай без меча", handle: "@ronin_99" },
        { name: "Хакер из метро", handle: "@subway_hacker" },
        { name: "Мертвый Пиксель", handle: "@dead_pixel" },
        { name: "Неоновый Лис", handle: "@neon_fox" },
        { name: "Акира", handle: "@akira_chan" },
        { name: "Дзиро", handle: "@jiro_90" },
        { name: "Тень Токио", handle: "@tokyo_shadow" },
        { name: "Красный Глаз", handle: "@red_eye" },
        { name: "Шин", handle: "@shin_k" },
        { name: "Юки", handle: "@yuki_snow" },
        { name: "Одинокий Волк", handle: "@lone_wolf_jp" }
    ];

    let availableAvatars = [];
    for (let i = 1; i <= 32; i++) {
        availableAvatars.push(`A${i}.jpg`);
    }

    function shuffle(array) {
        let currentIndex = array.length, randomIndex;
        while (currentIndex !== 0) {
            randomIndex = Math.floor(Math.random() * currentIndex);
            currentIndex--;
            [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
        }
        return array;
    }

    const commentTexts = [
        "Ого, ничего себе! Я как раз думал ехать туда по работе, хорошо что отменил.",
        "Кто-нибудь знает, метро вообще работает? Или ветку перекрыли?",
        "С каждым месяцем всё хуже и хуже. Когда уже власти примут меры?",
        "Видел из окна, как туда спецназ поехал. Зрелище жуть.",
        "Живу в Сибуе, сижу дома, дверь на два замка закрыл...",
        "Это из-за проклятий опять? Или хакеры постарались?",
        "Мда, прекрасное утро четверга. Обожаю наш город.",
        "Надеюсь, обойдется без жертв. В прошлый раз район знатно разнесли.",
        "А сирены кто-то слышал? У меня почему-то ничего не орало.",
        "Пишут, что барьер упал. Официальные новости молчат, как всегда.",
        "Только что со станции, там паника полная, все на выход бегут.",
        "Интересно, а на наш район это перекинется? 😰",
        "Вернулся с ночной смены, теперь вообще уснуть не могу от новостей.",
        "Поделитесь ссылкой на стрим, если кто-то ведет оттуда!",
        "Опять на работу опоздаю из-за этих аномалий, класс.",
        "Смотрю в окно на улицы — пустота, все попрятались.",
        "Надеюсь, наши оперативники быстро с этим разберутся.",
        "Слишком много ЧП за последнюю неделю, это напрягает.",
        "Кто в курсе, какие улицы перекрыли? В навигаторе тишина.",
        "Жесть... Берегите себя, народ!"
    ];

    function generateDefaultComments() {
        let defaultList = [];
        let avatarPool = shuffle([...availableAvatars]);

        for (let i = 1; i <= 40; i++) {
            let randomUser = randomUsers[Math.floor(Math.random() * randomUsers.length)];
            let randomText = commentTexts[Math.floor(Math.random() * commentTexts.length)];
            let randomMinutes = i * 2;
            
            let avatarFile = '';
            if (avatarPool.length > 0) {
                avatarFile = avatarPool.pop();
            }

            defaultList.push({
                author: randomUser.name,
                handle: randomUser.handle,
                text: randomText,
                time: `${randomMinutes} мин`,
                avatar: avatarFile ? `images/avatar/${avatarFile}` : '',
                isUser: false
            });
        }
        return defaultList;
    }

    let savedComments = localStorage.getItem('tokyo_times_x_comments');
    let commentsData = savedComments ? JSON.parse(savedComments) : generateDefaultComments();

    function renderComments() {
        let html = '';
        commentsData.forEach(item => {
            let avatarContent = item.avatar 
                ? `<img src="${item.avatar}" alt="User">` 
                : (item.isUser ? item.author.charAt(1).toUpperCase() : '');
            
            let avatarStyle = (!item.avatar && item.isUser) 
                ? 'background: #1d9bf0; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 14px;' 
                : '';

            html += `
                <div class="tweet comment-tweet ${item.isUser ? 'user-comment' : ''}">
                    <div class="tweet-avatar" style="${avatarStyle}">
                        ${avatarContent}
                    </div>
                    <div class="tweet-content">
                        <div class="tweet-author">
                            <strong>${item.author}</strong> 
                            <span class="tweet-handle">${item.handle}</span> 
                            &middot; ${item.time}
                        </div>
                        <div class="tweet-text">${item.text}</div>
                    </div>
                </div>
            `;
        });
        return html;
    }

    const widgetsHTML = `
        <div class="auth-modal" id="authModal">
            <div class="auth-box">
                <span class="close-auth-btn" id="closeAuth">&times;</span>
                <h3>Система доступа</h3>
                <div class="auth-input-group">
                    <label>Идентификатор</label>
                    <input type="text" id="authLogin" class="auth-input" placeholder="Введите логин">
                </div>
                <div class="auth-input-group">
                    <label>Ключ безопасности</label>
                    <input type="text" id="authPass" class="auth-input" placeholder="Введите пароль">
                </div>
                <button class="auth-btn" id="loginBtn">Войти</button>
            </div>
        </div>

        <!-- МОДАЛКА СЕТИ X -->
        <div class="auth-modal" id="twitterModal">
            <div class="twitter-box">
                <div class="twitter-header">
                    <span class="twitter-logo">𝕏</span>
                    <span class="close-auth-btn" id="closeTwitter">&times;</span>
                </div>
                <div class="twitter-feed" id="twitterFeedContainer">
                    
                    <div class="tweet main-post">
                        <div class="tweet-avatar">
                            <img src="images/avatar/AX.jpg" alt="Admin" onerror="this.style.display='none'">
                        </div>
                        <div class="tweet-content">
                            <div class="tweet-author">
                                <strong>Токийский Патруль [OFFICIAL]</strong> 
                                <span class="tweet-handle">@tokyo_guard</span> 
                                &middot; Закреплено
                            </div>
                            <div class="tweet-text" style="font-size: 16px; font-weight: bold; margin-bottom: 10px;">
                                ⚠️ ВНИМАНИЕ: Подтвержден пробой барьера в секторе Синдзюку. Всем гражданским немедленно покинуть улицы и уйти в укрытия! Работают оперативные группы.
                            </div>
                            <div class="main-post-image">
                                <img src="images/news/X1.jpg" alt="Incident" class="zoomable-img" onerror="this.src='images/news/Pic1.jpg'">
                            </div>
                        </div>
                    </div>

                    <div class="tweet-composer">
                        <div class="tweet-avatar" style="background: #222;"></div>
                        <div class="composer-box">
                            <input type="text" id="commentAuthorInput" placeholder="@ваш_ник" class="composer-nick-input">
                            <div class="composer-row">
                                <input type="text" id="commentTextInput" placeholder="Опубликовать ответ..." class="composer-input">
                                <button id="sendCommentBtn" class="composer-btn">Ответить</button>
                            </div>
                        </div>
                    </div>

                    <div class="comments-divider">ОТВЕТЫ И ОБСУЖДЕНИЯ</div>

                    <div id="commentsList">
                        ${renderComments()}
                    </div>

                </div>
            </div>
        </div>

        <!-- ДВУХПАНЕЛЬНЫЙ LIGHTBOX С ПОЛНЫМ ФОТО И КОММЕНТАРИЯМИ СПРАВА -->
        <div class="twitter-lightbox" id="imageLightbox">
            <button class="lightbox-close">&times;</button>
            
            <div class="lb-left-pane">
                <img class="lb-image" id="lightboxImg" alt="Full Image">
            </div>

            <div class="lb-right-pane">
                <div class="lb-post-header">
                    <div class="tweet-avatar">
                        <img src="images/avatar/AX.jpg" alt="Admin" onerror="this.style.display='none'">
                    </div>
                    <div>
                        <strong>Токийский Патруль [OFFICIAL]</strong><br>
                        <span class="tweet-handle">@tokyo_guard</span>
                    </div>
                </div>

                <div class="lb-post-text">
                    ⚠️ ВНИМАНИЕ: Подтвержден пробой барьера в секторе Синдзюку. Всем гражданским немедленно покинуть улицы и уйти в укрытия! Работают оперативные группы.
                </div>

                <div class="tweet-composer lb-composer">
                    <div class="tweet-avatar" style="background: #222;"></div>
                    <div class="composer-box">
                        <input type="text" id="lbCommentAuthor" placeholder="@ваш_ник" class="composer-nick-input">
                        <div class="composer-row">
                            <input type="text" id="lbCommentText" placeholder="Опубликовать ответ..." class="composer-input">
                            <button id="lbSendBtn" class="composer-btn">Ответить</button>
                        </div>
                    </div>
                </div>

                <div class="comments-divider">ОТВЕТЫ И ОБСУЖДЕНИЯ</div>

                <div class="lb-comments-list" id="lbCommentsList">
                    ${renderComments()}
                </div>
            </div>
        </div>

        <div class="widget-wrapper">
            <a href="#" class="floating-widget" id="twitterBtn">
                <div class="widget-tab">СЕТЬ X</div> 
                <div class="widget-content" style="background: #050505; display: flex; align-items: center; justify-content: center;">
                    <span style="font-size: 55px; color: #f7f7f5; line-height: 1;">𝕏</span>
                </div>
            </a>
            <a href="#" class="floating-widget" id="archiveBtn">
                <div class="widget-tab">АРХИВ</div> 
                <div class="widget-content">
                    <div class="widget-info">
                        <span class="sub-text">База данных</span>
                        <span class="main-text">ДОСТУП</span>
                        <span class="jp-text" style="color: #666; font-size: 14px;">Требуется авторизация</span>
                    </div>
                </div>
            </a>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', widgetsHTML);

    setTimeout(() => {
        const sendBtn = document.getElementById('sendCommentBtn');
        const authorInput = document.getElementById('commentAuthorInput');
        const textInput = document.getElementById('commentTextInput');
        const commentsList = document.getElementById('commentsList');

        const lbSendBtn = document.getElementById('lbSendBtn');
        const lbAuthorInput = document.getElementById('lbCommentAuthor');
        const lbTextInput = document.getElementById('lbCommentText');
        const lbCommentsList = document.getElementById('lbCommentsList');

        function handlePostComment(authorField, textField) {
            let authorText = authorField.value.trim() || "@гость";
            let messageText = textField.value.trim();

            if (!messageText) return;

            if (!authorText.startsWith('@')) {
                authorText = '@' + authorText.replace(/\s+/g, '_');
            }

            commentsData.unshift({
                author: authorText,
                handle: authorText,
                text: escapeHtml(messageText),
                time: "только что",
                avatar: "",
                isUser: true
            });

            localStorage.setItem('tokyo_times_x_comments', JSON.stringify(commentsData));

            commentsList.innerHTML = renderComments();
            lbCommentsList.innerHTML = renderComments();
            textField.value = '';
        }

        if (sendBtn) {
            sendBtn.addEventListener('click', () => handlePostComment(authorInput, textInput));
        }
        if (lbSendBtn) {
            lbSendBtn.addEventListener('click', () => handlePostComment(lbAuthorInput, lbTextInput));
        }

        const lightbox = document.getElementById('imageLightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const lightboxClose = document.querySelector('.lightbox-close');

        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('zoomable-img') || e.target.closest('.main-post-image')) {
                const img = e.target.tagName === 'IMG' ? e.target : e.target.querySelector('img');
                if (img) {
                    lightbox.style.display = 'flex';
                    lightboxImg.src = img.src;
                }
            }
        });

        function closeLightbox() {
            lightbox.style.display = 'none';
        }

        if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

    }, 500);

    function escapeHtml(text) {
        return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    const archiveBtn = document.getElementById('archiveBtn');
    const authModal = document.getElementById('authModal');
    const closeAuthBtn = document.getElementById('closeAuth');
    const loginInput = document.getElementById('authLogin');
    const passInput = document.getElementById('authPass');
    const loginBtn = document.getElementById('loginBtn');

    if (archiveBtn) {
        archiveBtn.addEventListener('click', (e) => {
            e.preventDefault();
            authModal.classList.add('active');
            loginInput.value = ''; passInput.value = '';
            loginInput.disabled = false; passInput.disabled = false; loginBtn.disabled = false;
            loginBtn.textContent = 'Войти';
        });
    }

    if (closeAuthBtn) {
        closeAuthBtn.addEventListener('click', () => { authModal.classList.remove('active'); });
    }

    function typeText(element, text, speed, callback) {
        let i = 0; element.value = ""; 
        function type() {
            if (i < text.length) {
                element.value += text.charAt(i); i++; setTimeout(type, speed);
            } else { if(callback) callback(); }
        }
        type();
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            loginBtn.disabled = true; loginInput.disabled = true; passInput.disabled = true;
            loginBtn.textContent = 'Обработка...';
            typeText(loginInput, "##_ROOT", 120, () => {
                setTimeout(() => {
                    typeText(passInput, "••••••••", 120, () => {
                        setTimeout(() => {
                            loginBtn.textContent = 'ДОСТУП РАЗРЕШЕН';
                            loginBtn.style.backgroundColor = '#27ae60'; 
                            // Ссылаемся на папку darknet
                            setTimeout(() => { window.location.href = 'darknet/darknet.html'; }, 600);
                        }, 400);
                    });
                }, 300);
            });
        });
    }

    const twitterBtn = document.getElementById('twitterBtn');
    const twitterModal = document.getElementById('twitterModal');
    const closeTwitterBtn = document.getElementById('closeTwitter');

    if(twitterBtn) {
        twitterBtn.addEventListener('click', (e) => {
            e.preventDefault();
            twitterModal.classList.add('active');
        });
    }
    if(closeTwitterBtn) {
        closeTwitterBtn.addEventListener('click', () => {
            twitterModal.classList.remove('active');
        });
    }

    function updateTokyoTime() {
        const timeEl = document.getElementById('live-time');
        if(timeEl) {
            const now = new Date();
            const options = { timeZone: 'Asia/Tokyo', hour: '2-digit', minute: '2-digit' };
            timeEl.textContent = new Intl.DateTimeFormat('ru-RU', options).format(now);
        }
    }
    setInterval(updateTokyoTime, 1000);
    updateTokyoTime();
})();