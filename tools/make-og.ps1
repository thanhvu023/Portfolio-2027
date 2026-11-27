# Tao public/og.png (1200x630) cho the Open Graph.
# Chay lai sau khi doi ten / vai tro:  powershell -ExecutionPolicy Bypass -File tools\make-og.ps1
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$out  = Join-Path $root 'public\og.png'
$W = 1200; $H = 630
$MID = [char]0x00B7   # dau cham giua, tranh ky tu non-ASCII trong file script

$PAPER = [System.Drawing.ColorTranslator]::FromHtml('#F3F1EC')
$INK   = [System.Drawing.ColorTranslator]::FromHtml('#1A1A1A')
$PINK  = [System.Drawing.ColorTranslator]::FromHtml('#D1215E')
$MUTE  = [System.Drawing.ColorTranslator]::FromHtml('#6B6B63')

$bmp = New-Object System.Drawing.Bitmap($W, $H, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$g.Clear($PAPER)

# Vet hong nhat nga ve goc phai tren. Dung linear thay radial: radial de lo vien cung
# va banding o alpha thap, linear trai het khung nen khong co ranh gioi nhin thay.
$rect = New-Object System.Drawing.Rectangle(0, 0, $W, $H)
$lgb = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
  $rect,
  [System.Drawing.Color]::FromArgb(0, 209, 33, 94),
  [System.Drawing.Color]::FromArgb(22, 209, 33, 94),
  -28.0)
$g.FillRectangle($lgb, $rect)

$px = [System.Drawing.GraphicsUnit]::Pixel
$fName = New-Object System.Drawing.Font('Segoe UI', 112, [System.Drawing.FontStyle]::Bold, $px)
$fRole = New-Object System.Drawing.Font('Segoe UI', 31, [System.Drawing.FontStyle]::Regular, $px)
$fMono = New-Object System.Drawing.Font('Consolas', 21, [System.Drawing.FontStyle]::Regular, $px)
$fMonoB = New-Object System.Drawing.Font('Consolas', 21, [System.Drawing.FontStyle]::Bold, $px)

$sf = [System.Drawing.StringFormat]::GenericTypographic
$sf.FormatFlags = $sf.FormatFlags -bor [System.Drawing.StringFormatFlags]::MeasureTrailingSpaces

$bInk = New-Object System.Drawing.SolidBrush($INK)
$bPink = New-Object System.Drawing.SolidBrush($PINK)
$bMute = New-Object System.Drawing.SolidBrush($MUTE)

# GDI+ khong co letter-spacing: ve tung ky tu de gian chu cho phan mono.
function Write-Tracked($text, $font, $brush, $x0, $y, $sp) {
  $cx = $x0
  foreach ($ch in $text.ToCharArray()) {
    $s = [string]$ch
    $g.DrawString($s, $font, $brush, $cx, $y, $sf)
    $cx += $g.MeasureString($s, $font, [System.Drawing.PointF]::Empty, $sf).Width + $sp
  }
  return $cx
}
function Measure-Tracked($text, $font, $sp) {
  $w = 0
  foreach ($ch in $text.ToCharArray()) {
    $w += $g.MeasureString([string]$ch, $font, [System.Drawing.PointF]::Empty, $sf).Width + $sp
  }
  return $w
}

# Nhan tren cung ben trai
[void](Write-Tracked "PORTFOLIO $MID 2026" $fMonoB $bPink 80 80 1.8)

# Cham trang thai + noi lam viec, canh phai
$loc = "Frontend Developer @ CloudHub $MID TP.HCM"
$lw = Measure-Tracked $loc $fMono 1.2
$g.FillEllipse($bPink, (1120 - $lw - 24), 86, 11, 11)
[void](Write-Tracked $loc $fMono $bMute (1120 - $lw) 80 1.2)

# Ten, hai dong nhu hero
$g.DrawString('Huynh', $fName, $bInk, 74, 150, $sf)
$g.DrawString('Thanh Vu', $fName, $bInk, 74, 272, $sf)

# Ke ngang
$g.FillRectangle((New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(46, 23, 22, 15))), 80, 440, 1040, 1)

# Vai tro
$g.DrawString("Frontend Developer $MID ReactJS, Next.js, TypeScript", $fRole, $bInk, 78, 470, $sf)

# Ba du an, duoi cung
$cx = 80.0
$items = @('CloudHub Cloud Platform', 'CloudHub Mobile', 'I.T. Can Cook')
for ($i = 0; $i -lt $items.Count; $i++) {
  $cx = Write-Tracked $items[$i] $fMono $bMute $cx 552 1.1
  if ($i -lt $items.Count - 1) { $cx = Write-Tracked '  /  ' $fMono $bPink $cx 552 1.1 }
}

$g.Dispose()
$bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
"Da tao $out"
