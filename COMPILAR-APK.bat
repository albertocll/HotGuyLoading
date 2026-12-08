@echo off
cd /d "%~dp0"
echo RUNNING> build-status.txt
call compilar.bat > build-log.txt 2>&1
type build-log.txt | more +0 > nul
echo.
type build-status.txt
pause
