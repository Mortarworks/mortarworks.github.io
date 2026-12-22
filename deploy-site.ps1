# Mortarworks site by generalwrex. Created 2026-12-12.
# Read the LICENSE file before using any of this code.
#
# Publishes the committed site (docs/ at HEAD) to https://mortarworks.dev: mortarworks-vps (main) and forgepi (backup),
# both /srv/site/www behind nginx (hosting\site). GitHub Pages is the other backup: push main for that.
#   powershell -ExecutionPolicy Bypass -File L:\AISANDBOX\Mortarworks\site\deploy-site.ps1
param([string[]]$Hosts = @('mortarworks-vps', 'forgepi'))
$ErrorActionPreference = 'Stop'
$repo = $PSScriptRoot
$tar = Join-Path $env:TEMP 'mortarworks-site.tar'
git -C $repo archive --format=tar -o $tar HEAD docs
if ($LASTEXITCODE) { throw 'git archive failed' }
foreach ($h in $Hosts) {
  ssh $h 'mkdir -p /srv/site'
  scp -q $tar "${h}:/tmp/mortarworks-site.tar"
  scp -q (Join-Path $repo 'hosting\site\default.conf') "${h}:/srv/site/default.conf"
  scp -q (Join-Path $repo 'hosting\site\docker-compose.yml') "${h}:/srv/site/docker-compose.yml"
  if ($LASTEXITCODE) { throw "copy to $h failed" }
  # nginx keeps the old folder after the swap (bind mount), so the container restarts on every deploy
  ssh $h 'set -e; cd /srv/site; rm -rf www.new; mkdir www.new; tar -xf /tmp/mortarworks-site.tar -C www.new --strip-components=1; rm /tmp/mortarworks-site.tar; if [ -d dev ]; then cp -a dev www.new/dev; fi; rm -rf www; mv www.new www; docker compose up -d >/dev/null 2>&1; docker compose restart web >/dev/null 2>&1; echo $(hostname): $(find www -type f | wc -l) files'
  if ($LASTEXITCODE) { throw "site deploy on $h failed ($LASTEXITCODE)" }
}
Remove-Item $tar
Write-Host 'https://mortarworks.dev/'
