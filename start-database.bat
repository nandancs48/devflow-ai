@echo off
echo ========================================================
echo Starting PostgreSQL for DevFlow AI...
echo ========================================================
net start postgresql-x64-18 2>nul
if %errorlevel% equ 0 (
    echo [SUCCESS] PostgreSQL service started successfully!
    goto done
)

echo Trying to start PostgreSQL via pg_ctl...
"C:\Program Files\PostgreSQL\18\bin\pg_ctl.exe" start -D "C:\Program Files\PostgreSQL\18\data" -l "C:\Program Files\PostgreSQL\18\data\server.log"
if %errorlevel% equ 0 (
    echo [SUCCESS] PostgreSQL started successfully!
    goto done
)

echo.
echo [NOTE] If you saw Access is Denied:
echo Please right-click this file and select 'Run as administrator',
echo OR press Win+R, type services.msc, find postgresql-x64-18 and click Start.

:done
echo.
pause
