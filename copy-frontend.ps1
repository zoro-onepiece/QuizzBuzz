# PowerShell script to safely copy new HTML files from frontend to wwwroot
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$frontendPath = Join-Path $scriptPath "frontend\html"
$wwwrootPath = Join-Path $scriptPath "backend\QuizManagementSystem\QuizManagementSystem\wwwroot\html"

Write-Host "Frontend HTML path: $frontendPath"
Write-Host "WWWRoot HTML path: $wwwrootPath"

# Check if frontend directory exists
if (-not (Test-Path $frontendPath)) {
    Write-Error "Frontend HTML directory not found at: $frontendPath"
    exit 1
}

# Create wwwroot/html directory if it doesn't exist
if (-not (Test-Path $wwwrootPath)) {
    Write-Host "Creating wwwroot/html directory..."
    New-Item -ItemType Directory -Path $wwwrootPath -Force
}

# Get all HTML files from frontend
$frontendFiles = Get-ChildItem -Path $frontendPath -Filter "*.html" -File

# Counter for copied files
$copiedCount = 0

# Copy only new files
foreach ($file in $frontendFiles) {
    $destinationPath = Join-Path $wwwrootPath $file.Name
    
    # Check if file already exists in wwwroot
    if (-not (Test-Path $destinationPath)) {
        try {
            Write-Host "Copying new file: $($file.Name)"
            Copy-Item -Path $file.FullName -Destination $destinationPath
            $copiedCount++
        }
        catch {
            Write-Error "Error copying file $($file.Name): $_"
        }
    }
    else {
        Write-Host "File already exists in wwwroot: $($file.Name)"
    }
}

Write-Host "`nCopy operation completed!"
Write-Host "New files copied: $copiedCount"
Write-Host "Total HTML files in frontend: $($frontendFiles.Count)"
exit 0 