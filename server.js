const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// ===== Статические HTML-страницы =====
const staticPages = ['/', '/news', '/updates', '/guides', '/about'];
staticPages.forEach(route => {
    const fileName = route === '/' ? 'index.html' : route.substring(1) + '.html';
    app.get(route, (req, res) => {
        const filePath = path.join(__dirname, 'public', fileName);
        // Проверяем существование файла
        if (fs.existsSync(filePath)) {
            res.sendFile(filePath);
        } else {
            res.status(404).send(`
                <html>
                <head>
                    <title>404 - Страница не найдена</title>
                    <style>
                        body { 
                            font-family: Arial, sans-serif; 
                            text-align: center; 
                            padding: 50px;
                            background: linear-gradient(135deg, #4CAF50 0%, #2E7D32 50%, #1B5E20 100%);
                            color: white;
                        }
                        h1 { font-size: 3em; margin-bottom: 20px; }
                        p { font-size: 1.2em; margin-bottom: 30px; }
                        a { color: #4CAF50; text-decoration: none; font-weight: bold; }
                        a:hover { text-decoration: underline; }
                    </style>
                </head>
                <body>
                    <h1>404</h1>
                    <p>Страница не найдена</p>
                    <p><a href="/">← Вернуться на главную</a></p>
                </body>
                </html>
            `);
        }
    });
});

// ===== Список CFG-файлов (для совместимости) =====
app.get('/cfg-files', (req, res) => {
    const cfgDir = path.join(__dirname, 'public', 'cfg');
    if (fs.existsSync(cfgDir)) {
        fs.readdir(cfgDir, (err, files) => {
            if (err) {
                return res.status(500).json({ error: '❌ Ошибка чтения CFG-файлов' });
            }
            res.json(files);
        });
    } else {
        res.json([]);
    }
});

// ===== Обработка всех остальных маршрутов =====
app.get('*', (req, res) => {
    res.status(404).send(`
        <html>
        <head>
            <title>404 - Страница не найдена</title>
            <style>
                body { 
                    font-family: 'Press Start 2P', cursive; 
                    text-align: center; 
                    padding: 50px;
                    background: linear-gradient(135deg, #4CAF50 0%, #2E7D32 50%, #1B5E20 100%);
                    color: white;
                    line-height: 1.6;
                }
                h1 { font-size: 2em; margin-bottom: 20px; text-shadow: 0 0 10px #4CAF50; }
                p { font-size: 0.8em; margin-bottom: 30px; }
                a { 
                    color: #4CAF50; 
                    text-decoration: none; 
                    font-weight: bold;
                    padding: 10px 20px;
                    border: 2px solid #4CAF50;
                    border-radius: 5px;
                    transition: all 0.3s;
                }
                a:hover { 
                    background: #4CAF50;
                    color: #000;
                }
            </style>
            <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet">
        </head>
        <body>
            <h1>🎮 404 - Страница не найдена 🎮</h1>
            <p>Упс! Похоже, эта страница ушла в Нижний мир...</p>
            <p><a href="/">← Вернуться на главную</a></p>
        </body>
        </html>
    `);
});

// ===== Запуск сервера =====
app.listen(port, () => {
    console.log(`🚀 Minecraft News сервер запущен: http://localhost:${port}`);
    console.log(`📰 Доступные страницы:`);
    console.log(`   • Главная: http://localhost:${port}/`);
    console.log(`   • Новости: http://localhost:${port}/news`);
    console.log(`   • Обновления: http://localhost:${port}/updates`);
    console.log(`   • Гайды: http://localhost:${port}/guides`);
    console.log(`   • О нас: http://localhost:${port}/about`);
});
