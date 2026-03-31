param(
  [string]$SourcePath = 'C:\Users\Di Liu\Downloads\after_sales_dashboard_interactive_prototype.jsx',
  [int]$Port = 8123
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$runnerScript = 'C:\my-demo-project\run-after-sales-prototype.ps1'
$serverScript = 'C:\my-demo-project\serve-prototype-runner.ps1'
$vendorScript = 'C:\my-demo-project\fetch-prototype-vendor.ps1'
$browserPath = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
$vendorDir = 'C:\my-demo-project\prototype-runner\vendor'

if (-not (Test-Path -LiteralPath (Join-Path $vendorDir 'react.production.min.js'))) {
  & powershell -NoProfile -ExecutionPolicy Bypass -File $vendorScript | Out-Null
}

& powershell -NoProfile -ExecutionPolicy Bypass -File $runnerScript -SourcePath $SourcePath | Out-Null

$listenerReady = $false
try {
  $response = Invoke-WebRequest -UseBasicParsing "http://127.0.0.1:$Port/" -TimeoutSec 2
  if ($response.StatusCode -ge 200 -and $response.StatusCode -lt 500) {
    $listenerReady = $true
  }
} catch {
}

if (-not $listenerReady) {
  Start-Process -WindowStyle Minimized -FilePath powershell -ArgumentList @(
    '-NoExit',
    '-NoProfile',
    '-ExecutionPolicy', 'Bypass',
    '-File', $serverScript,
    '-Port', $Port
  ) | Out-Null

  $deadline = (Get-Date).AddSeconds(15)
  while ((Get-Date) -lt $deadline) {
    Start-Sleep -Milliseconds 400
    try {
      $response = Invoke-WebRequest -UseBasicParsing "http://127.0.0.1:$Port/" -TimeoutSec 2
      if ($response.StatusCode -ge 200 -and $response.StatusCode -lt 500) {
        $listenerReady = $true
        break
      }
    } catch {
    }
  }
}

if (-not $listenerReady) {
  throw "Local server did not start at http://127.0.0.1:$Port/."
}

$url = "http://127.0.0.1:$Port/"
if (Test-Path -LiteralPath $browserPath) {
  Start-Process -FilePath $browserPath -ArgumentList $url | Out-Null
} else {
  Start-Process $url | Out-Null
}

Write-Output $url
