#!/bin/bash

echo "🚀 VPN Subscription Manager"
echo ""
echo "📦 Установка зависимостей..."

# Проверяем наличие Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js не установлен!"
    echo "📥 Установите Node.js с https://nodejs.org/"
    exit 1
fi

echo "✓ Node.js найден: $(node -v)"
echo ""

# Установка root зависимостей
echo "📥 Установка зависимостей корневого проекта..."
npm install

# Установка зависимостей клиента
echo "📥 Установка зависимостей клиента..."
cd client
npm install
cd ..

echo ""
echo "✅ Зависимости установлены!"
echo ""
echo "🎉 Приложение готово к запуску!"
echo ""
echo "Запуск всех сервисов:"
echo "  npm run dev"
echo ""
echo "Запуск отдельно:"
echo "  Terminal 1: npm run server"
echo "  Terminal 2: npm run client"
echo ""
echo "Затем откройте браузер на http://localhost:3000"
