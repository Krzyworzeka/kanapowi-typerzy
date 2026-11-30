[CmdletBinding(DefaultParameterSetName = 'Remote')]
param(
  [Parameter(Mandatory = $true, ParameterSetName = 'Remote')]
  [ValidatePattern('^[a-z0-9]{20}$')]
  [string]$ProjectRef,

  [Parameter(Mandatory = $true, ParameterSetName = 'Local')]
  [ValidatePattern('^[a-z0-9][a-z0-9-]{1,62}$')]
  [string]$Stack,

  [Parameter(ParameterSetName = 'Local')]
  [string]$Workdir,

  [Parameter(Mandatory = $true)]
  [ValidatePattern('^age1[0-9a-z]+$')]
  [string]$Recipient,

  [Parameter(Mandatory = $true)]
  [string]$OutputFile,

  [string]$SupabaseExe = 'supabase',
  [string]$AgeExe = 'age'
)

$ErrorActionPreference = 'Stop'
$repository = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..'))
$output = [IO.Path]::GetFullPath($OutputFile)
$separator = [IO.Path]::DirectorySeparatorChar

if ($output.StartsWith($repository + $separator, [StringComparison]::OrdinalIgnoreCase)) {
  throw 'Plik kopii musi być poza repozytorium.'
}
if ([IO.Path]::GetExtension($output) -ne '.age') {
  throw 'Plik wynikowy musi mieć rozszerzenie .age.'
}
if (Test-Path -LiteralPath $output) {
  throw 'Plik wynikowy już istnieje; wybierz nową nazwę.'
}
$uploading = $output + '.uploading'
if (Test-Path -LiteralPath $uploading) {
  throw 'Niedokończony transfer już istnieje; sprawdź go przed ponowieniem.'
}

$directory = [IO.Path]::GetDirectoryName($output)
if (-not (Test-Path -LiteralPath $directory -PathType Container)) {
  throw 'Katalog docelowy nie istnieje.'
}

$staging = Join-Path $env:LOCALAPPDATA 'KanapowiEksperci\BackupTemp'
if ($staging.StartsWith($repository + $separator, [StringComparison]::OrdinalIgnoreCase)) {
  throw 'Folder tymczasowy musi być poza repozytorium.'
}
if (-not (Test-Path -LiteralPath $staging -PathType Container)) {
  New-Item -ItemType Directory -Path $staging -Force | Out-Null
}
$runId = [guid]::NewGuid().ToString('N')
$plain = Join-Path $staging ('.supabase-dump-' + $runId + '.sql')
$encrypted = Join-Path $staging ('.supabase-dump-' + $runId + '.sql.age')
$target = @()
if ($PSCmdlet.ParameterSetName -eq 'Remote') {
  $target += "--remote=$ProjectRef"
} else {
  if (-not $Workdir) { throw 'Lokalna próba wymaga ścieżki Workdir.' }
  $target += @('--stack', $Stack, '--workdir', ([IO.Path]::GetFullPath($Workdir)))
}
$complete = $false
try {
  & $SupabaseExe db dump @target --data-only --schema 'auth,public,app_private' --file $plain --agent no --output-format text
  if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $plain -PathType Leaf)) {
    throw 'Eksport Supabase nie powiódł się.'
  }

  & $AgeExe -r $Recipient -o $encrypted $plain
  if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $encrypted -PathType Leaf)) {
    throw 'Szyfrowanie kopii nie powiodło się.'
  }
  if ((Get-Item -LiteralPath $encrypted).Length -eq 0) {
    throw 'Zaszyfrowany plik jest pusty.'
  }

  Copy-Item -LiteralPath $encrypted -Destination $uploading -ErrorAction Stop
  $localHash = (Get-FileHash -LiteralPath $encrypted -Algorithm SHA256).Hash
  $copiedHash = (Get-FileHash -LiteralPath $uploading -Algorithm SHA256).Hash
  if ($localHash -ne $copiedHash) {
    throw 'Kopia zaszyfrowanego pliku różni się od oryginału.'
  }
  Move-Item -LiteralPath $uploading -Destination $output -ErrorAction Stop

  $complete = $true
  Write-Output 'Zaszyfrowana kopia została utworzona. Sprawdź ją przez odtworzenie w osobnym projekcie testowym.'
}
finally {
  if (Test-Path -LiteralPath $plain) {
    Remove-Item -LiteralPath $plain -Force
  }
  if (Test-Path -LiteralPath $encrypted) {
    Remove-Item -LiteralPath $encrypted -Force
  }
  if (Test-Path -LiteralPath $uploading) {
    Remove-Item -LiteralPath $uploading -Force
  }
  if (-not $complete -and (Test-Path -LiteralPath $output)) {
    Remove-Item -LiteralPath $output -Force
  }
}
