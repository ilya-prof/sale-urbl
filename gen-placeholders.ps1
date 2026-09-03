# Генерирует jpeg-заглушки для позиций каталога (по 1 фото на позицию).
# Пути к фото — как в src/data/data.json.
# Запуск: powershell -NoProfile -ExecutionPolicy Bypass -File gen-placeholders.ps1
$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Drawing

$bg     = [System.Drawing.Color]::FromArgb(30, 41, 59)    # slate-800
$accent = [System.Drawing.Color]::FromArgb(245, 158, 11)  # amber-500

function New-Placeholder {
    param($Path, $Title, $Sub)

    $w = 1280
    $h = 960
    $bmp = New-Object System.Drawing.Bitmap($w, $h)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $g.Clear($bg)

    $pen = New-Object System.Drawing.Pen($accent, 10)
    $g.DrawRectangle($pen, 36, 36, ($w - 72), ($h - 72))

    $bigFont = New-Object System.Drawing.Font('Arial', 64, [System.Drawing.FontStyle]::Bold)
    $subFont = New-Object System.Drawing.Font('Arial', 30)
    $white = [System.Drawing.Brushes]::White
    $amber = New-Object System.Drawing.SolidBrush($accent)
    $fmt = New-Object System.Drawing.StringFormat
    $fmt.Alignment = [System.Drawing.StringAlignment]::Center

    $g.DrawString($Title, $bigFont, $white, ($w / 2), ($h / 2 - 110), $fmt)
    $g.DrawString($Sub, $subFont, $amber, ($w / 2), ($h / 2 + 10), $fmt)

    $g.Dispose()
    $bmp.Save($Path, [System.Drawing.Imaging.ImageFormat]::Jpeg)
    $bmp.Dispose()
    Write-Output "Created: $Path"
}

$photos = @(
    @{ Path = 'src\assets\images\trucks\kamaz-main.jpg';       Title = 'KAMAZ 54901';         Sub = 'Truck 2024' },
    @{ Path = 'src\assets\images\trucks\gazel-next.jpg';       Title = 'GAZelle NEXT';        Sub = 'Truck 2023' },
    @{ Path = 'src\assets\images\trucks\man-tgx.jpg';          Title = 'MAN TGX 18.480';      Sub = 'Truck 2021' },
    @{ Path = 'src\assets\images\cars\lada-largus.jpg';        Title = 'LADA Largus';         Sub = 'Car 2022' },
    @{ Path = 'src\assets\images\cars\toyota-camry.jpg';       Title = 'Toyota Camry 2.5';    Sub = 'Car 2023' },
    @{ Path = 'src\assets\images\special\jcb-js130.jpg';       Title = 'JCB JS130';           Sub = 'Excavator 2020' },
    @{ Path = 'src\assets\images\special\shantui-sd16.jpg';    Title = 'SHANTUI SD16';        Sub = 'Bulldozer 2022' },
    @{ Path = 'src\assets\images\special\kran-galichanin.jpg'; Title = 'Galichanin KS-45717'; Sub = 'Crane 2019' },
    @{ Path = 'src\assets\images\equipment\generator-ad60.jpg';Title = 'AD-60S';              Sub = 'Generator 2023' },
    @{ Path = 'src\assets\images\equipment\kompressor-k5.jpg'; Title = 'K-5';                 Sub = 'Compressor 2021' }
)

foreach ($photo in $photos) {
    $fullPath = Join-Path $PSScriptRoot $photo.Path
    $dir = Split-Path $fullPath -Parent
    New-Item -ItemType Directory -Force -Path $dir | Out-Null
    New-Placeholder -Path $fullPath -Title $photo.Title -Sub $photo.Sub
}

Write-Output "Done. Photos: $($photos.Count)"
