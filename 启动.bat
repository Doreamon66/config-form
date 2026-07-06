@echo off
chcp 65001 >nul 2>nul
cd /d "%~dp0"
node serve.cjs
if %errorlevel% neq 0 (
    echo.
    echo 启动失败，请确认已安装 Node.js
    pause
)
