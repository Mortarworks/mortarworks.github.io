# Mortarworks site by generalwrex. Created 2026-12-12.
# Read the LICENSE file before using any of this code.
#
# Puts a preview of the current site (working copy, not only commits) at https://tests.mortarworks.dev/<Folder>/
# (/srv/tests/www on mortarworks-vps and on forgepi, the backup; noindex, made for things we pass around).
# The live site is not touched.
#   powershell -ExecutionPolicy Bypass -File L:\AISANDBOX\Mortarworks\site\deploy-preview.ps1 [-Folder newsite]
param([string]$Folder = 'newsite')
$www = '/srv/tests/www'; $url = "https://tests.mortarworks.dev/$Folder/"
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
foreach ($h in 'mortarworks-vps', 'forgepi') {
  scp -q $tar "${h}:/tmp/mortarworks-$Folder.tar"
  if ($LASTEXITCODE) { throw "copy to $h failed" }
  ssh $h "set -e; cd $www; rm -rf $Folder.new; mkdir $Folder.new; tar -xf /tmp/mortarworks-$Folder.tar -C $Folder.new; rm /tmp/mortarworks-$Folder.tar; rm -rf $Folder; mv $Folder.new $Folder; echo ${h}: `$(find $Folder -type f | wc -l) files"
  if ($LASTEXITCODE) { throw "preview deploy on $h failed ($LASTEXITCODE)" }
}
Remove-Item $tar
Write-Host $url
