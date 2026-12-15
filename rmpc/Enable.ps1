param([switch]$Disable)
$ErrorActionPreference = 'Stop'
$root = Join-Path $env:APPDATA 'spicetify'
$config = Join-Path $root 'config-xpui.ini'
$target = Join-Path $root 'Extensions\rmpc-desktop.js'
$src = Join-Path $PSScriptRoot 'rmpc-desktop.js'
$backup = Join-Path $root 'config-before-rmpc.ini'
if (!(Test-Path -LiteralPath $config)) {throw 'Spicetify configuration was not found.'}
if (!(Test-Path -LiteralPath $backup)) {Copy-Item -LiteralPath $config -Destination $backup}
if ($Disable) {
    spicetify config extensions rmpc-desktop.js-
} else {
    if (!(Test-Path -LiteralPath $src)) {throw 'Build rmpc-desktop.js first.'}
    Copy-Item -LiteralPath $src -Destination $target
    spicetify config extensions rmpc-desktop.js
}
if ($LASTEXITCODE -ne 0) {throw 'Could not update extension list.'}
spicetify apply
if ($LASTEXITCODE -ne 0) {throw 'Could not apply. Check the Spicetify log.'}
if (!$Disable) {
    $installed=Join-Path $env:APPDATA 'Spotify\Apps\xpui\extensions\rmpc-desktop.js'
    if ((Get-FileHash -LiteralPath $src).Hash -ne (Get-FileHash -LiteralPath $installed).Hash) {throw 'Installed extension differs from build.'}
    Write-Output 'Verified installed extension.'
}
