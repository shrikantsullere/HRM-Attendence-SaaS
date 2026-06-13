@echo off
echo Testing MySQL Connection...
"C:\xampp\mysql\bin\mysql.exe" -u root -h localhost -e "SHOW DATABASES;"
echo.
echo ==============================================
echo Exporting XAMPP database (hrmattendencesaas)...
"C:\xampp\mysql\bin\mysqldump.exe" -u root -h localhost --result-file="hrmattendencesaas_backup.sql" hrmattendencesaas
echo.
echo Done! Check if there are any errors above.
pause
