param(
  [string]$SourcePath = 'C:\Users\Di Liu\Downloads\after_sales_dashboard_interactive_prototype.jsx',
  [string]$OutputPath = 'C:\my-demo-project\prototype-runner\index.html'
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

if (-not (Test-Path -LiteralPath $SourcePath)) {
  throw "Source file not found: $SourcePath"
}

$outputDir = Split-Path -Parent $OutputPath
if (-not (Test-Path -LiteralPath $outputDir)) {
  New-Item -ItemType Directory -Path $outputDir | Out-Null
}

$vendorDir = Join-Path $outputDir 'vendor'
if (-not (Test-Path -LiteralPath $vendorDir)) {
  New-Item -ItemType Directory -Path $vendorDir | Out-Null
}

$source = [System.Text.Encoding]::UTF8.GetString([System.IO.File]::ReadAllBytes($SourcePath))
$source = [regex]::Replace($source, '(?s)import React,\s*\{\s*useEffect,\s*useMemo,\s*useState\s*\}\s*from\s*"react";\s*', '')
$source = [regex]::Replace($source, '(?s)import\s*\{\s*AlertTriangle,.*?\}\s*from\s*"lucide-react";\s*', '')
$source = [regex]::Replace($source, '(?s)import\s*\{\s*Bar,.*?\}\s*from\s*"recharts";\s*', '')
$source = $source -replace 'export default function AfterSalesDashboardInteractivePrototype\(', 'function AfterSalesDashboardInteractivePrototype('
$source = $source -replace '</script>', '<\/script>'

$prefix = @'
<!DOCTYPE html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>&#36864;&#27454;&#38382;&#39064;&#20998;&#26512;&#30475;&#26495;</title>
    <script>
      (function () {
        function renderError(message) {
          var root = document.getElementById("root");
          if (!root) return;
          root.innerHTML =
            '<div style="font-family: ui-sans-serif, system-ui; margin: 24px; padding: 16px; border: 1px solid #fecaca; background: #fff1f2; color: #881337; border-radius: 12px;">' +
            '<div style="font-weight: 700; margin-bottom: 8px;">\u539f\u578b\u52a0\u8f7d\u5931\u8d25</div>' +
            '<pre style="white-space: pre-wrap; margin: 0;">' + message + '</pre>' +
            '</div>';
        }
        window.addEventListener("error", function (event) {
          renderError((event && event.message) || "\u672a\u77e5\u9519\u8bef");
        });
        window.addEventListener("unhandledrejection", function (event) {
          var reason = event && event.reason;
          renderError(reason && reason.message ? reason.message : String(reason));
        });
        window.__renderPrototypeError = renderError;
      })();
    </script>
    <script src="./vendor/tailwindcss.js"></script>
    <script src="./vendor/react.production.min.js"></script>
    <script src="./vendor/react-dom.production.min.js"></script>
    <script src="./vendor/prop-types.min.js"></script>
    <script>window.react = window.React;</script>
    <script src="./vendor/lucide-react.js"></script>
    <script src="./vendor/Recharts.js"></script>
    <script src="./vendor/babel.min.js"></script>
    <style>
      html, body, #root {
        margin: 0;
        min-height: 100%;
      }
    </style>
  </head>
  <body>
    <div id="root"></div>
    <script type="text/babel" data-presets="env,react">
const { createRoot } = ReactDOM;
const { useEffect, useMemo, useState } = React;
const {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpDown,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronUp,
  Filter,
  RefreshCcw,
  Search,
} = LucideReact;
const {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} = Recharts;

'@

$suffix = @'

const root = createRoot(document.getElementById("root"));
try {
  root.render(<AfterSalesDashboardInteractivePrototype />);
} catch (error) {
  window.__renderPrototypeError(error && error.message ? error.message : String(error));
}
    </script>
  </body>
</html>
'@

[System.IO.File]::WriteAllText($OutputPath, $prefix + $source + "`r`n" + $suffix, [System.Text.Encoding]::UTF8)
Write-Output $OutputPath
