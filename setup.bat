@echo off
echo 🚀 VPN Subscription Manager
echo.
echo 📦 Установка зависимостей...
echo.

REM Проверяем наличие Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js не установлен!
    echo 📥 Установите Node.js с https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✓ Node.js найден: %NODE_VERSION%
echo.

echo 📥 Установка зависимостей корневого проекта...
call npm install

echo 📥 Установка зависимостей клиента...
cd client
call npm install
cd ..

echo.
echo ✅ Зависимости установлены!
echo.
echo 🎉 Приложение готово к запуску!
echo.
echo Запуск всех сервисов:
echo   npm run dev
echo.
echo Запуск отдельно:
echo   Terminal 1: npm run server
echo   Terminal 2: npm run client
echo.
pause
