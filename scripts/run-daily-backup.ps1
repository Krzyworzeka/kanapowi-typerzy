[CmdletBinding(DefaultParameterSetName = 'Remote')]
param(
  [Parameter(Mandatory = $true, ParameterSetName = 'Remote')]
  [ValidatePattern('^[a-z0-9]{20}$')]
  [string]$ProjectRef,

  [Parameter(Mandatory = $true, ParameterSetName = 'Local')]
  [ValidatePattern('^[a-z0-9][a-z0-9-]{1,62}$')]
  [string]$Stack,

  [Parameter(Mandatory = $true, ParameterSetName = 'Local')]
  [string]$Workdir,

  [Parameter(Mandatory = $true)]
  [ValidatePattern('^age1[0-9a-z]+$')]
  [string]$Recipient,

  [Parameter(Mandatory = $true)]
  [string]$OutputDirectory,

  [string]$SupabaseExe = 'supabase',
  [string]$AgeExe = 'age'
)

$ErrorActionPreference = 'Stop'
$env:SUPABASE_TELEMETRY_DISABLED = '1'
if ($PSCmdlet.ParameterSetName -eq 'Local') {
  $env:SUPABASE_EXPERIMENTAL_STACK = '1'
}
$directory = [IO.Path]::GetFullPath($OutputDirectory)
if (-not (Test-Path -LiteralPath $directory -PathType Container)) {
  throw 'Folder kopii jest niedostępny; zadanie nie utworzy kopii w innym miejscu.'
}

$day = Get-Date -Format 'yyyyMMdd'
$output = Join-Path $directory ("kanapowi-data-$day.sql.age")
if (Test-Path -LiteralPath $output) {
  throw 'Dzisiejsza kopia już istnieje; sprawdź jej stan przed ponowieniem zadania.'
}

$arguments = @{
  Recipient = $Recipient
  OutputFile = $output
  SupabaseExe = $SupabaseExe
  AgeExe = $AgeExe
}
if ($PSCmdlet.ParameterSetName -eq 'Remote') {
  $arguments.ProjectRef = $ProjectRef
} else {
  $arguments.Stack = $Stack
  $arguments.Workdir = $Workdir
}

& (Join-Path $PSScriptRoot 'backup-supabase-data.ps1') @arguments | Out-Null
if (-not (Test-Path -LiteralPath $output -PathType Leaf)) {
  throw 'Zaszyfrowana kopia nie powstała.'
}

$reportDirectory = Join-Path $env:LOCALAPPDATA 'KanapowiEksperci\BackupStatus'
if (-not (Test-Path -LiteralPath $reportDirectory -PathType Container)) {
  New-Item -ItemType Directory -Path $reportDirectory -Force | Out-Null
}
$reportPath = Join-Path $reportDirectory 'last-local-copy.json'
$reportTemp = Join-Path $reportDirectory ([guid]::NewGuid().ToString('N') + '.tmp')
try {
  [pscustomobject]@{
    day = $day
    completedAtUtc = (Get-Date).ToUniversalTime().ToString('o')
    file = [IO.Path]::GetFileName($output)
    bytes = (Get-Item -LiteralPath $output).Length
    sha256 = (Get-FileHash -LiteralPath $output -Algorithm SHA256).Hash
    cloudUploadVerified = $false
  } | ConvertTo-Json -Compress | Set-Content -LiteralPath $reportTemp -Encoding UTF8
  Move-Item -LiteralPath $reportTemp -Destination $reportPath -Force
} finally {
  if (Test-Path -LiteralPath $reportTemp) {
    Remove-Item -LiteralPath $reportTemp -Force
  }
}

Write-Output 'Dzisiejsza zaszyfrowana kopia powstała lokalnie. Sprawdź synchronizację z Drive.'
