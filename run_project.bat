@echo off
echo Starting Task Tracker Pro...
echo.
echo 1. Starting local server on http://127.0.0.1:8080
echo 2. Opening index_static.html in your browser
echo.
echo Press Ctrl+C in this window to stop the server when you are done.
echo.

:: Start the browser
start http://127.0.0.1:8080/index_static.html

:: Start the PHP server
php -S 127.0.0.1:8080
