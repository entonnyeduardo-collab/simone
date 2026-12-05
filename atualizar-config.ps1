$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$envText = [System.IO.File]::ReadAllText((Join-Path $root '.env'), [System.Text.Encoding]::UTF8)
$json = ConvertTo-Json -InputObject $envText -Compress
[System.IO.File]::WriteAllText((Join-Path $root 'env-data.js'), ('window.SIMONE_ENV_TEXT = ' + $json + ';'), (New-Object System.Text.UTF8Encoding($false)))
Write-Host 'Configuracao atualizada.'
