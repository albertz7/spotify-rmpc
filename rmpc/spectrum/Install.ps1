param([switch]$Remove)
$ErrorActionPreference = 'Stop'
$directory = Join-Path $env:LOCALAPPDATA 'rmpc'
$target = Join-Path $directory 'RmpcSpectrum.exe'
$link = Join-Path ([Environment]::GetFolderPath('Startup')) 'rmpc Spectrum.lnk'
$compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
$binary = Join-Path $PSScriptRoot 'RmpcSpectrum.exe'
if (!$Remove) {
    & $compiler /nologo /r:System.Web.Extensions.dll /optimize+ /platform:x64 /target:winexe "/out:$binary" "$PSScriptRoot\*.cs"
    if ($LASTEXITCODE -ne 0) {throw 'The spectrum helper failed to compile.'}
}
Get-Process -Name RmpcSpectrum -ErrorAction SilentlyContinue | Where-Object { $_.Path -eq $target } | Stop-Process
if ($Remove) {
    foreach ($file in @($link,$target)) {
        if (Test-Path -LiteralPath $file) {Remove-Item -LiteralPath $file}
    }
    return
}
New-Item -ItemType Directory -Path $directory -Force | Out-Null
Copy-Item -LiteralPath $binary -Destination $target -Force
$shortcut = (New-Object -ComObject WScript.Shell).CreateShortcut($link)
$shortcut.TargetPath = $target
$shortcut.WorkingDirectory = $directory
$shortcut.Description = 'Local frequency spectrum for the Spotify Queue'
$shortcut.Save()
$worker = Start-Process -FilePath $target -WorkingDirectory $directory -WindowStyle Hidden -PassThru
if ($worker.WaitForExit(600)) {throw 'The spectrum port is busy or the helper could not start.'}
Write-Output "Started $target with PID $($worker.Id)"
Write-Output "Sign-in shortcut $link"
