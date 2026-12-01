# Draws static/og-huygensoft.png, the picture shown when a page is shared. Run on Windows after changing the headline.
param([string]$OutputPath = (Join-Path $PSScriptRoot '..\static\og-huygensoft.png'))

Add-Type -AssemblyName System.Drawing
$bitmap = [System.Drawing.Bitmap]::new(1200, 630)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = 'AntiAlias'
$graphics.TextRenderingHint = 'AntiAliasGridFit'
$graphics.Clear([System.Drawing.ColorTranslator]::FromHtml('#1F2A44'))

function Add-Shape([string]$Name, [string]$Color, [single]$X, [single]$Y, [single]$Width) {
  [xml]$svg = Get-Content (Join-Path $PSScriptRoot "..\static\brand\$Name.svg") -Raw
  $scale = $Width / [single]($svg.svg.viewBox.Split(' ')[2])
  $path = [System.Drawing.Drawing2D.GraphicsPath]::new([System.Drawing.Drawing2D.FillMode]::Alternate)
  foreach ($part in $svg.svg.path.d.Split('Z')) {
    if (-not $part) { continue }
    $points = foreach ($pair in $part.Substring(1).Split('L')) {
      $xy = $pair.Split(' ')
      [System.Drawing.PointF]::new($X + $scale * [single]$xy[0], $Y + $scale * [single]$xy[1])
    }
    $path.AddPolygon([System.Drawing.PointF[]]$points)
  }
  $brush = [System.Drawing.SolidBrush]::new([System.Drawing.ColorTranslator]::FromHtml($Color))
  $graphics.FillPath($brush, $path)
  $brush.Dispose(); $path.Dispose()
}

Add-Shape 'huygensoft-mark' '#2A3757' 600 264 634
Add-Shape 'huygensoft-mark' '#FFFFFF' 80 76 104
Add-Shape 'huygensoft-wordmark' '#FFFFFF' 206 88 208

$titleFont = [System.Drawing.Font]::new('Calibri', 64, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$textFont = [System.Drawing.Font]::new('Calibri', 32, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$white = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::White)
$graphics.DrawString("Software for lockers, kiosks`nand connected equipment", $titleFont, $white, 70, 250)
$graphics.DrawString('huygensoft.com', $textFont, $white, 74, 510)

$bitmap.Save([System.IO.Path]::GetFullPath($OutputPath), [System.Drawing.Imaging.ImageFormat]::Png)
$graphics.Dispose(); $bitmap.Dispose()
