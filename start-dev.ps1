$env:PORT=5000
$env:DATABASE_URL="postgres://localhost/dummy"
$env:NODE_ENV="development"
$env:BASE_PATH="/"
Write-Host "Starting API Server..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd h:\project\AI-Doctor\AI-Doctor\artifacts\api-server; npx tsx ./src/index.ts"
Write-Host "Starting Frontend..."
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd h:\project\AI-Doctor\AI-Doctor\artifacts\ai-doctor; npx vite"
