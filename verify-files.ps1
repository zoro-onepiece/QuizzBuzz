# PowerShell script to verify files between frontend and wwwroot
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$frontendPath = Join-Path $scriptPath "frontend\html"
$wwwrootPath = Join-Path $scriptPath "backend\QuizManagementSystem\QuizManagementSystem\wwwroot\html"

Write-Host "Comparing files between:"
Write-Host "Frontend: $frontendPath"
Write-Host "WWWRoot: $wwwrootPath`n"

# Get all HTML files from both directories
$frontendFiles = Get-ChildItem -Path $frontendPath -Filter "*.html" -File
$wwwrootFiles = Get-ChildItem -Path $wwwrootPath -Filter "*.html" -File

# Create hashtables for quick lookup
$frontendHash = @{}
$wwwrootHash = @{}

foreach ($file in $frontendFiles) {
    $frontendHash[$file.Name] = $file
}

foreach ($file in $wwwrootFiles) {
    $wwwrootHash[$file.Name] = $file
}

Write-Host "=== Files in Frontend but not in WWWRoot ==="
$newFiles = 0
foreach ($file in $frontendFiles) {
    if (-not $wwwrootHash.ContainsKey($file.Name)) {
        Write-Host "NEW: $($file.Name)"
        $newFiles++
    }
}
if ($newFiles -eq 0) {
    Write-Host "No new files found."
}

Write-Host "`n=== Files in WWWRoot but not in Frontend ==="
$missingFiles = 0
foreach ($file in $wwwrootFiles) {
    if (-not $frontendHash.ContainsKey($file.Name)) {
        Write-Host "MISSING: $($file.Name)"
        $missingFiles++
    }
}
if ($missingFiles -eq 0) {
    Write-Host "No missing files found."
}

Write-Host "`n=== Summary ==="
Write-Host "Total files in frontend: $($frontendFiles.Count)"
Write-Host "Total files in wwwroot: $($wwwrootFiles.Count)"
Write-Host "New files to copy: $newFiles"
Write-Host "Files only in wwwroot: $missingFiles" 