@echo off
title SERCOTEC Pyme AI - Servidor Local
echo ========================================================
echo   Iniciando SERCOTEC Pyme AI en tu navegador...
echo ========================================================
echo.
start "" "%~dp0app.html"
echo Aplicacion abierta en tu navegador predeterminado.
echo.
if exist "%APPDATA%\Antigravity\bin\agy-node.cmd" (
    echo Iniciando servidor HTTP local en http://localhost:3000...
    "%APPDATA%\Antigravity\bin\agy-node.cmd" "%~dp0server.js"
) else (
    echo Para cerrar esta ventana presiona cualquier tecla.
    pause >nul
)
