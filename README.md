To test the api
MAC
curl -X POST http://127.0.0.1:5000/api/move \
     -H "Content-Type: application/json" \
     -d '{"board": ["X", null, null, null, null, null, null, null, null], "player": "O"}'

DOS
curl -X POST http://127.0.0.1:5000/api/move -H "Content-Type: application/json" -d "{\"board\": [\"X\", null, null, null, null, null, null, null, null], \"player\": \"O\"}"   

POWERSHELL
curl.exe --% -X POST http://127.0.0.1:5000/api/move -H "Content-Type: application/json" -d "{\"board\": [\"X\", null, null, null, null, null, null, null, null], \"player\": \"O\"}"

NATIVE powershell
Invoke-RestMethod -Uri "http://127.0.0.1:5000/api/move" -Method Post -ContentType "application/json" -Body '{"board": ["X", null, null, null, null, null, null, null, null], "player": "O"}'

