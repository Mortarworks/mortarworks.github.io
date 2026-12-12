# Mortarworks site by generalwrex. Created 2026-12-12.
# Read the LICENSE file before using any of this code.
#
# Puts a preview of the current site (working copy, not only commits) at https://mortarworks.dev/<Folder>/
# without touching the live pages. The next real deploy (Pi\site\deploy.ps1) replaces www and drops the preview.
#   powershell -ExecutionPolicy Bypass -File L:\AISANDBOX\Mortarworks\site\deploy-preview.ps1 [-Folder newsite]
param([string]$Folder = 'newsite')
$ErrorActionPreference = 'Stop'
if ($Folder -notmatch '^[a-z0-9-]+$') { throw "folder name: letters, numbers and - only" }
$out = Join-Path $PSScriptRoot "preview\$Folder"
if (Test-Path $out) { Remove-Item -Recurse -Force $out }
$env:BASE = "/$Folder"; $env:OUT = $out
node (Join-Path $PSScriptRoot 'build.js')
$code = $LASTEXITCODE
Remove-Item Env:BASE, Env:OUT
if ($code) { throw 'build failed' }
$tar = Join-Path $env:TEMP "mortarworks-$Folder.tar"
& "$env:SystemRoot\System32\tar.exe" -cf $tar -C $out .
if ($LASTEXITCODE) { throw 'tar failed' }
scp -q $tar "forgepi:/tmp/mortarworks-$Folder.tar"
Remove-Item $tar
ssh forgepi "set -e; cd /srv/site/www; rm -rf $Folder.new; mkdir $Folder.new; tar -xf /tmp/mortarworks-$Folder.tar -C $Folder.new; rm /tmp/mortarworks-$Folder.tar; rm -rf $Folder; mv $Folder.new $Folder; echo preview: `$(find $Folder -type f | wc -l) files"
if ($LASTEXITCODE) { throw "preview deploy failed ($LASTEXITCODE)" }
Write-Host "https://mortarworks.dev/$Folder/"
