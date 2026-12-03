@echo off
start "MongoDB" /D "C:\Program Files\MongoDB\Server\9.0\bin" "%ComSpec%" /k mongod.exe
start "API REST" /D "C:\Users\retam\Documents\CURSO NODE\api-rest-red-social" "%ComSpec%" /k npm start