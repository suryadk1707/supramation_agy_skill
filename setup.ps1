$ErrorActionPreference = "Stop"

Write-Host "=== Supramation Studio Setup (Windows PowerShell) ===" -ForegroundColor Cyan

# 1. Check required system tools
$missing = @()
foreach ($tool in @("node", "npm", "python", "ffmpeg", "git")) {
    if (-not (Get-Command $tool -ErrorAction SilentlyContinue)) {
        $missing += $tool
    }
}

if ($missing.Count -gt 0) {
    Write-Host ("ERROR: Missing required tools: " + ($missing -join ", ")) -ForegroundColor Red
    Write-Host "Please install them and make sure they are on your PATH before running setup.ps1."
    exit 1
}

Write-Host ("Found: Node " + (node -v) + " | npm " + (npm -v) + " | " + (python --version))

# 2. Install Node dependencies & Remotion Chrome Headless Shell
Write-Host ""
Write-Host ">>> Installing npm dependencies..." -ForegroundColor Yellow
npm install

Write-Host ""
Write-Host ">>> Ensuring Remotion Headless Chrome..." -ForegroundColor Yellow
npx remotion browser ensure

# 3. Create Python virtual environment & install audio beat-sync packages
Write-Host ""
Write-Host ">>> Setting up Python virtual environment (.venv)..." -ForegroundColor Yellow
if (-not (Test-Path ".venv")) {
    python -m venv .venv
}

$venvPython = ".venv\Scripts\python.exe"
if (Get-Command "uv" -ErrorAction SilentlyContinue) {
    uv pip install --python $venvPython librosa soundfile numpy
} else {
    & $venvPython -m pip install --upgrade pip
    & $venvPython -m pip install librosa soundfile numpy
}

# 4. Ensure public/clips directory exists
New-Item -ItemType Directory -Force -Path "public\clips" | Out-Null

# 4b. Ensure .claude\skills links to .agents\skills on Windows (fixes plain-text git symlinks)
$claudeSkills = ".claude\skills"
$agentsSkills = (Resolve-Path ".agents\skills").Path
if ((Test-Path $claudeSkills) -and -not (Get-Item $claudeSkills).PSIsContainer) {
    Remove-Item $claudeSkills -Force
}
if (-not (Test-Path $claudeSkills)) {
    New-Item -ItemType Directory -Force -Path ".claude" | Out-Null
    cmd /c mklink /J "$claudeSkills" "$agentsSkills" | Out-Null
    Write-Host ">>> Linked .claude\skills -> .agents\skills (Claude Code parity)" -ForegroundColor Green
}

# 5. Optional: Clone Lemo Opuscar style library (non-commercial license)
$lemoDir = Join-Path $HOME "lemo-opuscar"
Write-Host ""
if (Test-Path (Join-Path $lemoDir ".git")) {
    Write-Host ">>> Lemo Opuscar library already present at $lemoDir" -ForegroundColor Green
} else {
    $reply = Read-Host "Clone Lemo Opuscar style library (~107 MB, non-commercial license) to $lemoDir? [y/N]"
    if ($reply -match "^[Yy]$") {
        git clone --depth 1 https://github.com/lemomo-ai/lemo-opuscar.git $lemoDir
        Write-Host ">>> Cloned Lemo Opuscar to $lemoDir" -ForegroundColor Green
    } else {
        Write-Host ">>> Skipping Lemo Opuscar clone (you can clone it later to $lemoDir)."
    }
}

Write-Host ""
Write-Host "=== Setup Complete! ===" -ForegroundColor Green
Write-Host "Next steps:"
Write-Host "  1. Open this folder in Google Antigravity"
Write-Host "  2. Run 'npm run dev' to launch Remotion Studio"
Write-Host "  3. Optional music sync: .venv\Scripts\python.exe scripts\extract_beats.py public\music.mp3 30"
