param(
  [string]$VendorDir = 'C:\my-demo-project\prototype-runner\vendor'
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

if (-not (Test-Path -LiteralPath $VendorDir)) {
  New-Item -ItemType Directory -Path $VendorDir | Out-Null
}

$downloads = @(
  @{ Url = 'https://cdn.tailwindcss.com'; OutFile = 'tailwindcss.js' },
  @{ Url = 'https://unpkg.com/react@18/umd/react.production.min.js'; OutFile = 'react.production.min.js' },
  @{ Url = 'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js'; OutFile = 'react-dom.production.min.js' },
  @{ Url = 'https://unpkg.com/prop-types@15.8.1/prop-types.min.js'; OutFile = 'prop-types.min.js' },
  @{ Url = 'https://unpkg.com/lucide-react@0.525.0/dist/umd/lucide-react.js'; OutFile = 'lucide-react.js' },
  @{ Url = 'https://unpkg.com/recharts@2.15.4/umd/Recharts.js'; OutFile = 'Recharts.js' },
  @{ Url = 'https://unpkg.com/@babel/standalone/babel.min.js'; OutFile = 'babel.min.js' }
)

foreach ($item in $downloads) {
  $target = Join-Path $VendorDir $item.OutFile
  Invoke-WebRequest -UseBasicParsing -Uri $item.Url -OutFile $target
  Write-Output $target
}
