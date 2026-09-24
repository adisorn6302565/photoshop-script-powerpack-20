# KANAO Photoshop PowerPack — installer
# Copies every script into each Photoshop's Presets\Scripts (as "KANAO PowerPack - *.jsx") plus Presets\lib.
# Usage: right-click install.bat > Run as administrator   (or: powershell -ExecutionPolicy Bypass -File install.ps1)
param(
    [switch]$Uninstall,
    # Optional: a Photoshop 'Presets' folder, for non-standard install locations
    [string]$PresetsPath
)

$ErrorActionPreference = 'Stop'
$src = $PSScriptRoot

$isAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole(
    [Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $isAdmin -and -not $PresetsPath) {
    Write-Host 'Requesting administrator rights (Program Files is write-protected)...' -ForegroundColor Yellow
    $argList = "-NoProfile -ExecutionPolicy Bypass -File `"$PSCommandPath`""
    if ($Uninstall) { $argList += ' -Uninstall' }
    Start-Process powershell.exe -Verb RunAs -ArgumentList $argList
    exit
}

$Prefix = 'KANAO PowerPack - '
$OldPrefix = 'PowerPack - '  # files from older installs

$roots = @("$env:ProgramFiles\Adobe", "${env:ProgramFiles(x86)}\Adobe") | Where-Object { $_ -and (Test-Path $_) }
$presets = if ($PresetsPath) { $PresetsPath } else { foreach ($r in $roots) {
    Get-ChildItem $r -Directory -Filter 'Adobe Photoshop*' |
        Where-Object { Test-Path (Join-Path $_.FullName 'Presets\Scripts') } |
        ForEach-Object { Join-Path $_.FullName 'Presets' }
} }

if (-not $presets) {
    Write-Host 'No Photoshop installation found under Program Files\Adobe.' -ForegroundColor Red
    Write-Host 'Use File > Scripts > Browse... in Photoshop instead.'
    if (-not $PresetsPath) { Read-Host 'Press Enter to close' }
    exit 1
}

# Photoshop's File > Scripts menu lists only .jsx files directly inside Presets\Scripts,
# so scripts are copied flat. lib goes to Presets\lib so "#include ../lib/common.jsxinc" resolves.
$scripts = Get-ChildItem $src -Directory | Where-Object { $_.Name -notmatch '^(\.|tools$|lib$)' } |
    ForEach-Object { Get-ChildItem $_.FullName -Filter *.jsx | Select-Object -First 1 }

foreach ($p in $presets) {
    $scriptDir = Join-Path $p 'Scripts'
    $libDir = Join-Path $p 'lib'
    Get-ChildItem $scriptDir -Filter "$Prefix*.jsx" | Remove-Item -Force
    Get-ChildItem $scriptDir -Filter "$OldPrefix*.jsx" | Remove-Item -Force
    if (Test-Path (Join-Path $libDir 'common.jsxinc')) { Remove-Item $libDir -Recurse -Force }

    if ($Uninstall) {
        Write-Host "Removed KANAO PowerPack from $scriptDir" -ForegroundColor Green
        continue
    }

    New-Item $libDir -ItemType Directory -Force | Out-Null
    Copy-Item (Join-Path $src 'lib\common.jsxinc') $libDir -Force
    foreach ($s in $scripts) {
        Copy-Item $s.FullName (Join-Path $scriptDir ($Prefix + $s.Directory.Name + '.jsx')) -Force
    }
    Write-Host "Installed $($scripts.Count) scripts -> $scriptDir" -ForegroundColor Green
}

Write-Host ''
if ($Uninstall) {
    Write-Host 'Uninstalled. Restart Photoshop.' -ForegroundColor Cyan
}
else {
    Write-Host 'Done. Restart Photoshop, then open File > Scripts > "KANAO PowerPack - ..."' -ForegroundColor Cyan
}
if (-not $PresetsPath) { Read-Host 'Press Enter to close' }
