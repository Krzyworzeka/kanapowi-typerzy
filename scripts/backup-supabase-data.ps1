param(
  [Parameter(Mandatory = $true)]
  [ValidatePattern('^[a-z0-9]{20}$')]
  [string]$ProjectRef,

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

$directory = [IO.Path]::GetDirectoryName($output)
if (-not (Test-Path -LiteralPath $directory -PathType Container)) {
  throw 'Katalog docelowy nie istnieje.'
}

$plain = Join-Path $directory ('.supabase-dump-' + [guid]::NewGuid().ToString('N') + '.sql')
$complete = $false
try {
  & $SupabaseExe db dump "--remote=$ProjectRef" --data-only --file $plain --agent no --output-format text
  if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $plain -PathType Leaf)) {
    throw 'Eksport Supabase nie powiódł się.'
  }

  & $AgeExe -r $Recipient -o $output $plain
  if ($LASTEXITCODE -ne 0 -or -not (Test-Path -LiteralPath $output -PathType Leaf)) {
    throw 'Szyfrowanie kopii nie powiodło się.'
  }
  if ((Get-Item -LiteralPath $output).Length -eq 0) {
    throw 'Zaszyfrowany plik jest pusty.'
  }

  $complete = $true
  Write-Output 'Zaszyfrowana kopia została utworzona. Sprawdź ją przez odtworzenie w osobnym projekcie testowym.'
}
finally {
  if (Test-Path -LiteralPath $plain) {
    Remove-Item -LiteralPath $plain -Force
  }
  if (-not $complete -and (Test-Path -LiteralPath $output)) {
    Remove-Item -LiteralPath $output -Force
  }
}
