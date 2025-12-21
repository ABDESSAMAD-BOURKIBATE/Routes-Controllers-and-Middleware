@echo off
cd "c:\Users\LENOVO\Routes, Controllers and Middleware\Week #6 - Day #5 - Express Min Project day\Express + MongoDB Project"
set MONGO_URL=mongodb+srv://bourkibateabdessamad_db_user:Tzlvlek59cBUgA8P@projectmongodb.5yieygy.mongodb.net/ProjectMongoDB?retryWrites=true^&w=majority
set PORT=4003
set JWT_SECRET=local_dev_super_secret_123
node ./src/main.js
pause