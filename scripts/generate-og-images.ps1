Set-StrictMode -Version Latest
$ErrorActionPreference = "Stop"

Add-Type -AssemblyName System.Drawing

$projectRoot = Split-Path -Parent $PSScriptRoot
$canvasWidth = 1200
$canvasHeight = 630

function New-HexColor {
  param(
    [Parameter(Mandatory = $true)]
    [string]$Hex,
    [int]$Alpha = 255
  )

  $cleanHex = $Hex.TrimStart("#")

  if ($cleanHex.Length -ne 6) {
    throw "Expected a 6-digit hex color, received '$Hex'."
  }

  return [System.Drawing.Color]::FromArgb(
    $Alpha,
    [Convert]::ToInt32($cleanHex.Substring(0, 2), 16),
    [Convert]::ToInt32($cleanHex.Substring(2, 2), 16),
    [Convert]::ToInt32($cleanHex.Substring(4, 2), 16)
  )
}

function New-RectF {
  param(
    [float]$X,
    [float]$Y,
    [float]$Width,
    [float]$Height
  )

  return New-Object System.Drawing.RectangleF($X, $Y, $Width, $Height)
}

function New-RoundedPath {
  param(
    [System.Drawing.RectangleF]$Rect,
    [float]$Radius
  )

  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $diameter = $Radius * 2

  if ($Radius -le 0) {
    $path.AddRectangle($Rect)
    return $path
  }

  $path.AddArc($Rect.X, $Rect.Y, $diameter, $diameter, 180, 90)
  $path.AddArc($Rect.Right - $diameter, $Rect.Y, $diameter, $diameter, 270, 90)
  $path.AddArc($Rect.Right - $diameter, $Rect.Bottom - $diameter, $diameter, $diameter, 0, 90)
  $path.AddArc($Rect.X, $Rect.Bottom - $diameter, $diameter, $diameter, 90, 90)
  $path.CloseFigure()

  return $path
}

function Fill-RoundedRect {
  param(
    [System.Drawing.Graphics]$Graphics,
    [System.Drawing.Brush]$Brush,
    [System.Drawing.RectangleF]$Rect,
    [float]$Radius
  )

  $path = New-RoundedPath -Rect $Rect -Radius $Radius

  try {
    $Graphics.FillPath($Brush, $path)
  } finally {
    $path.Dispose()
  }
}

function Stroke-RoundedRect {
  param(
    [System.Drawing.Graphics]$Graphics,
    [System.Drawing.Pen]$Pen,
    [System.Drawing.RectangleF]$Rect,
    [float]$Radius
  )

  $path = New-RoundedPath -Rect $Rect -Radius $Radius

  try {
    $Graphics.DrawPath($Pen, $path)
  } finally {
    $path.Dispose()
  }
}

function Add-Glow {
  param(
    [System.Drawing.Graphics]$Graphics,
    [float]$CenterX,
    [float]$CenterY,
    [float]$Radius,
    [string]$Hex,
    [int]$MaxAlpha = 34
  )

  for ($step = 10; $step -ge 1; $step--) {
    $scale = 0.55 + ($step * 0.18)
    $size = $Radius * $scale
    $alpha = [Math]::Max(4, [int]($MaxAlpha / $step))
    $brush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex $Hex -Alpha $alpha)
    $rect = New-RectF -X ($CenterX - $size) -Y ($CenterY - $size) -Width ($size * 2) -Height ($size * 2)

    try {
      $Graphics.FillEllipse($brush, $rect)
    } finally {
      $brush.Dispose()
    }
  }
}

function Draw-Grid {
  param(
    [System.Drawing.Graphics]$Graphics,
    [int]$Width,
    [int]$Height,
    [string]$Hex,
    [int]$Gap = 42,
    [int]$Alpha = 16
  )

  $pen = New-Object System.Drawing.Pen (New-HexColor -Hex $Hex -Alpha $Alpha), 1

  try {
    for ($x = 0; $x -le $Width; $x += $Gap) {
      $Graphics.DrawLine($pen, $x, 0, $x, $Height)
    }

    for ($y = 0; $y -le $Height; $y += $Gap) {
      $Graphics.DrawLine($pen, 0, $y, $Width, $y)
    }
  } finally {
    $pen.Dispose()
  }
}

function Draw-TextBlock {
  param(
    [System.Drawing.Graphics]$Graphics,
    [string]$Text,
    [System.Drawing.Font]$Font,
    [System.Drawing.Brush]$Brush,
    [System.Drawing.RectangleF]$Rect
  )

  $format = New-Object System.Drawing.StringFormat
  $format.Alignment = [System.Drawing.StringAlignment]::Near
  $format.LineAlignment = [System.Drawing.StringAlignment]::Near

  try {
    $Graphics.DrawString($Text, $Font, $Brush, $Rect, $format)
  } finally {
    $format.Dispose()
  }
}

function Draw-CoverImage {
  param(
    [System.Drawing.Graphics]$Graphics,
    [string]$ImagePath,
    [System.Drawing.RectangleF]$DestinationRect,
    [float]$Radius = 24,
    [float]$FocusX = 0.5,
    [float]$FocusY = 0.5
  )

  if (-not (Test-Path -LiteralPath $ImagePath)) {
    return
  }

  $image = [System.Drawing.Image]::FromFile($ImagePath)
  $clipPath = New-RoundedPath -Rect $DestinationRect -Radius $Radius
  $previousClip = $Graphics.Clip

  try {
    $scale = [Math]::Max($DestinationRect.Width / $image.Width, $DestinationRect.Height / $image.Height)
    $sourceWidth = $DestinationRect.Width / $scale
    $sourceHeight = $DestinationRect.Height / $scale
    $maxSourceX = [Math]::Max(0, $image.Width - $sourceWidth)
    $maxSourceY = [Math]::Max(0, $image.Height - $sourceHeight)
    $sourceX = $maxSourceX * [Math]::Max(0, [Math]::Min(1, $FocusX))
    $sourceY = $maxSourceY * [Math]::Max(0, [Math]::Min(1, $FocusY))
    $sourceRect = New-Object System.Drawing.RectangleF($sourceX, $sourceY, $sourceWidth, $sourceHeight)

    $Graphics.SetClip($clipPath)
    $Graphics.DrawImage($image, $DestinationRect, $sourceRect, [System.Drawing.GraphicsUnit]::Pixel)
    $Graphics.ResetClip()
    if ($null -ne $previousClip) {
      $Graphics.SetClip($previousClip, [System.Drawing.Drawing2D.CombineMode]::Replace)
    }
  } finally {
    $clipPath.Dispose()
    $image.Dispose()
    if ($null -ne $previousClip) {
      $previousClip.Dispose()
    }
  }
}

function Save-Canvas {
  param(
    [string]$OutputPath,
    [scriptblock]$Painter
  )

  $directory = Split-Path -Parent $OutputPath

  if (-not (Test-Path -LiteralPath $directory)) {
    New-Item -ItemType Directory -Path $directory | Out-Null
  }

  $bitmap = New-Object System.Drawing.Bitmap $canvasWidth, $canvasHeight
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)

  try {
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
    $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit
    & $Painter $graphics

    if ($OutputPath.ToLowerInvariant().EndsWith(".jpg") -or $OutputPath.ToLowerInvariant().EndsWith(".jpeg")) {
      $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
        Where-Object { $_.MimeType -eq "image/jpeg" } |
        Select-Object -First 1
      $quality = New-Object System.Drawing.Imaging.EncoderParameter(
        [System.Drawing.Imaging.Encoder]::Quality,
        [long]88
      )
      $encoderParams = New-Object System.Drawing.Imaging.EncoderParameters 1
      $encoderParams.Param[0] = $quality

      try {
        $bitmap.Save($OutputPath, $codec, $encoderParams)
      } finally {
        $quality.Dispose()
        $encoderParams.Dispose()
      }
    } else {
      $bitmap.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
    }
  } finally {
    $graphics.Dispose()
    $bitmap.Dispose()
  }
}

function New-FontSet {
  $fontSet = [ordered]@{}
  $fontSet.Brand = New-Object System.Drawing.Font("Segoe UI Semibold", 22, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $fontSet.MonoSmall = New-Object System.Drawing.Font("Consolas", 18, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $fontSet.MonoTiny = New-Object System.Drawing.Font("Consolas", 16, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $fontSet.Body = New-Object System.Drawing.Font("Segoe UI", 24, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $fontSet.BodySmall = New-Object System.Drawing.Font("Segoe UI", 20, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $fontSet.DevopsTitle = New-Object System.Drawing.Font("Segoe UI Semibold", 88, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  $fontSet.PhotoTitle = New-Object System.Drawing.Font("Georgia", 104, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $fontSet.PhotoTitleCompact = New-Object System.Drawing.Font("Georgia", 90, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $fontSet.Badge = New-Object System.Drawing.Font("Segoe UI Semibold", 18, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
  return $fontSet
}

function Dispose-FontSet {
  param([hashtable]$FontSet)

  foreach ($font in $FontSet.Values) {
    $font.Dispose()
  }
}

function Draw-BrandStamp {
  param(
    [System.Drawing.Graphics]$Graphics,
    [hashtable]$Fonts,
    [float]$X,
    [float]$Y,
    [string]$PrimaryHex,
    [string]$SecondaryHex
  )

  $brandBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex $PrimaryHex)
  $noteBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex $SecondaryHex)

  try {
    $Graphics.DrawString("Radu Circei", $Fonts.Brand, $brandBrush, $X, $Y)
    $Graphics.DrawString("raduhhr.xyz", $Fonts.MonoTiny, $noteBrush, $X, $Y + 476)
  } finally {
    $brandBrush.Dispose()
    $noteBrush.Dispose()
  }
}

function Draw-ApertureMark {
  param(
    [System.Drawing.Graphics]$Graphics,
    [float]$X,
    [float]$Y,
    [float]$Size,
    [string]$RingHex,
    [string]$BladeHex,
    [string]$CoreHex
  )

  $outerPen = New-Object System.Drawing.Pen (New-HexColor -Hex $RingHex), 2
  $innerPen = New-Object System.Drawing.Pen (New-HexColor -Hex $RingHex -Alpha 110), 1
  $bladeBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex $BladeHex)
  $coreBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex $CoreHex)

  try {
    $outerRect = New-RectF -X $X -Y $Y -Width $Size -Height $Size
    $innerInset = $Size * 0.13
    $innerRect = New-RectF -X ($X + $innerInset) -Y ($Y + $innerInset) -Width ($Size - ($innerInset * 2)) -Height ($Size - ($innerInset * 2))
    $coreInset = $Size * 0.39
    $coreRect = New-RectF -X ($X + $coreInset) -Y ($Y + $coreInset) -Width ($Size - ($coreInset * 2)) -Height ($Size - ($coreInset * 2))
    $innerPieRect = [System.Drawing.Rectangle]::Round($innerRect)

    $Graphics.DrawEllipse($outerPen, $outerRect)
    $Graphics.DrawEllipse($innerPen, $innerRect)

    for ($index = 0; $index -lt 6; $index++) {
      $startAngle = -18 + ($index * 60)
      $Graphics.FillPie($bladeBrush, $innerPieRect, $startAngle, 48)
    }

    $Graphics.FillEllipse($coreBrush, $coreRect)
    $Graphics.DrawEllipse($innerPen, $coreRect)
  } finally {
    $outerPen.Dispose()
    $innerPen.Dispose()
    $bladeBrush.Dispose()
    $coreBrush.Dispose()
  }
}

function Draw-RootPreview {
  param(
    [System.Drawing.Graphics]$Graphics,
    [hashtable]$Fonts
  )

  $Graphics.Clear((New-HexColor -Hex "0C1118"))
  Add-Glow -Graphics $Graphics -CenterX 268 -CenterY 458 -Radius 220 -Hex "6D56FF" -MaxAlpha 18
  Add-Glow -Graphics $Graphics -CenterX 974 -CenterY 520 -Radius 260 -Hex "A2684B" -MaxAlpha 18

  $leftPanel = New-RectF -X 0 -Y 0 -Width 600 -Height 630
  $rightPanel = New-RectF -X 600 -Y 0 -Width 600 -Height 630
  $leftBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $leftPanel,
    (New-HexColor -Hex "090E16"),
    (New-HexColor -Hex "0D131D"),
    90
  )
  $rightBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $rightPanel,
    (New-HexColor -Hex "2A1C1A"),
    (New-HexColor -Hex "33211E"),
    90
  )
  $seamPen = New-Object System.Drawing.Pen (New-HexColor -Hex "090C11"), 2
  $brandBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "87909E")
  $pillBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "221C1D" -Alpha 236)
  $pillBorder = New-Object System.Drawing.Pen (New-HexColor -Hex "3C2F30"), 1.5
  $pillTextBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "F2ECE6")
  $pillIconBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "7BCFFF")
  $devopsLabelBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "7F67FF")
  $devopsTitleBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "815EFF")
  $devopsMutedBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "97A2B3")
  $cursorBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "8A64FF")
  $terminalBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "151C26")
  $terminalBorder = New-Object System.Drawing.Pen (New-HexColor -Hex "8A68FF"), 2
  $terminalRule = New-Object System.Drawing.Pen (New-HexColor -Hex "394252"), 1
  $terminalTextBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "E6ECF7")
  $terminalMutedBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "94A0B3")
  $photoLabelBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "D39C74")
  $photoTitleBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "F2E7DC")
  $photoMutedBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "DDD0C5")
  $photoCardBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "281B19" -Alpha 224)
  $photoCardBorder = New-Object System.Drawing.Pen (New-HexColor -Hex "4D3A37"), 1.5
  $photoCardBarBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "AE9A90")

  try {
    $Graphics.FillRectangle($leftBrush, $leftPanel)
    $Graphics.FillRectangle($rightBrush, $rightPanel)
    $Graphics.DrawLine($seamPen, 599, 0, 599, $canvasHeight)

    $Graphics.DrawString("RADU CIRCEI", $Fonts.MonoSmall, $brandBrush, 22, 18)

    $themePillRect = New-RectF -X 1064 -Y 22 -Width 104 -Height 42
    Fill-RoundedRect -Graphics $Graphics -Brush $pillBrush -Rect $themePillRect -Radius 20
    Stroke-RoundedRect -Graphics $Graphics -Pen $pillBorder -Rect $themePillRect -Radius 20
    $Graphics.DrawString([string][char]0x263E, $Fonts.Badge, $pillIconBrush, 1084, 32)
    $Graphics.DrawString("dark", $Fonts.Badge, $pillTextBrush, 1108, 32)

    $Graphics.DrawString("DEVOPS", $Fonts.MonoSmall, $devopsLabelBrush, 48, 72)
    $Graphics.DrawString("DevOps", $Fonts.DevopsTitle, $devopsTitleBrush, 48, 94)
    Fill-RoundedRect -Graphics $Graphics -Brush $cursorBrush -Rect (New-RectF -X 386 -Y 110 -Width 32 -Height 104) -Radius 2
    Draw-TextBlock -Graphics $Graphics -Text "Systems, escalation paths," -Font $Fonts.Body -Brush $devopsMutedBrush -Rect (New-RectF -X 48 -Y 210 -Width 360 -Height 34)
    Draw-TextBlock -Graphics $Graphics -Text "infrastructure, and operational" -Font $Fonts.Body -Brush $devopsMutedBrush -Rect (New-RectF -X 48 -Y 242 -Width 430 -Height 34)
    Draw-TextBlock -Graphics $Graphics -Text "calm." -Font $Fonts.Body -Brush $devopsMutedBrush -Rect (New-RectF -X 48 -Y 274 -Width 140 -Height 30)

    $terminalRect = New-RectF -X 52 -Y 326 -Width 540 -Height 228
    Fill-RoundedRect -Graphics $Graphics -Brush $terminalBrush -Rect $terminalRect -Radius 0
    Stroke-RoundedRect -Graphics $Graphics -Pen $terminalBorder -Rect $terminalRect -Radius 0
    $Graphics.DrawLine($terminalRule, 52, 370, 592, 370)
    $Graphics.DrawString("OPS://HIGHLIGHTS", $Fonts.MonoTiny, $terminalMutedBrush, 68, 348)
    $Graphics.DrawString("STABLE", $Fonts.MonoTiny, $terminalMutedBrush, 520, 348)
    $terminalLines = @(
      "# production support",
      "# ansible + linux",
      "# observability + automation",
      "# incident response",
      "# delivery pipelines"
    )
    for ($index = 0; $index -lt $terminalLines.Length; $index++) {
      $Graphics.DrawString($terminalLines[$index], $Fonts.MonoTiny, $terminalTextBrush, 72, 392 + ($index * 26))
    }

    $Graphics.DrawString("PHOTO", $Fonts.MonoSmall, $photoLabelBrush, 648, 72)
    Draw-ApertureMark -Graphics $Graphics -X 648 -Y 126 -Size 84 -RingHex "E6D8CC" -BladeHex "F2E7DC" -CoreHex "2A1B18"
    $Graphics.DrawString("Photo", $Fonts.PhotoTitleCompact, $photoTitleBrush, 756, 110)
    Draw-TextBlock -Graphics $Graphics -Text "Albums, selection, and the slower side of the same eye." -Font $Fonts.Body -Brush $photoMutedBrush -Rect (New-RectF -X 648 -Y 228 -Width 440 -Height 78)

    $frameRect = New-RectF -X 648 -Y 326 -Width 468 -Height 228
    Fill-RoundedRect -Graphics $Graphics -Brush $photoCardBrush -Rect $frameRect -Radius 18
    Stroke-RoundedRect -Graphics $Graphics -Pen $photoCardBorder -Rect $frameRect -Radius 18
    $Graphics.DrawString("CURRENT FRAME", $Fonts.MonoTiny, $photoCardBarBrush, 664, 342)
    $Graphics.DrawString("COLOUR 2026", $Fonts.MonoTiny, $photoCardBarBrush, 968, 342)
    Draw-CoverImage -Graphics $Graphics -ImagePath (Join-Path $projectRoot "public\photo\albums\colour\17963798683221415.jpg") -DestinationRect (New-RectF -X 648 -Y 368 -Width 468 -Height 186) -Radius 18 -FocusY 0.72
  } finally {
    $leftBrush.Dispose()
    $rightBrush.Dispose()
    $seamPen.Dispose()
    $brandBrush.Dispose()
    $pillBrush.Dispose()
    $pillBorder.Dispose()
    $pillTextBrush.Dispose()
    $pillIconBrush.Dispose()
    $devopsLabelBrush.Dispose()
    $devopsTitleBrush.Dispose()
    $devopsMutedBrush.Dispose()
    $cursorBrush.Dispose()
    $terminalBrush.Dispose()
    $terminalBorder.Dispose()
    $terminalRule.Dispose()
    $terminalTextBrush.Dispose()
    $terminalMutedBrush.Dispose()
    $photoLabelBrush.Dispose()
    $photoTitleBrush.Dispose()
    $photoMutedBrush.Dispose()
    $photoCardBrush.Dispose()
    $photoCardBorder.Dispose()
    $photoCardBarBrush.Dispose()
  }
}

function Draw-DevopsPreview {
  param(
    [System.Drawing.Graphics]$Graphics,
    [hashtable]$Fonts
  )

  $Graphics.Clear((New-HexColor -Hex "0B0F16"))
  Add-Glow -Graphics $Graphics -CenterX 250 -CenterY 210 -Radius 210 -Hex "7C5CFF" -MaxAlpha 32
  Add-Glow -Graphics $Graphics -CenterX 860 -CenterY 380 -Radius 220 -Hex "3B82F6" -MaxAlpha 18
  Draw-Grid -Graphics $Graphics -Width $canvasWidth -Height $canvasHeight -Hex "9AA4B0" -Gap 40 -Alpha 10

  $panel = New-RectF -X 54 -Y 54 -Width 1092 -Height 522
  $panelBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "0E1623" -Alpha 244)
  $panelBorder = New-Object System.Drawing.Pen (New-HexColor -Hex "344964"), 2
  $titleBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "F5F7FF")
  $accentBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "9A7BFF")
  $bodyBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "9DB1CC")
  $chipBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "121F32")
  $chipBorder = New-Object System.Drawing.Pen (New-HexColor -Hex "4A5D79"), 1.5
  $chipTextBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "C9D8ED")
  $linePen = New-Object System.Drawing.Pen (New-HexColor -Hex "6A80A2"), 2

  try {
    Fill-RoundedRect -Graphics $Graphics -Brush $panelBrush -Rect $panel -Radius 34
    Stroke-RoundedRect -Graphics $Graphics -Pen $panelBorder -Rect $panel -Radius 34
    Draw-BrandStamp -Graphics $Graphics -Fonts $Fonts -X 92 -Y 82 -PrimaryHex "E3EBF7" -SecondaryHex "7788A1"

    $monoBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "97AACE")
    try {
      $Graphics.DrawString("support / infra / automation", $Fonts.MonoSmall, $monoBrush, 92, 150)
    } finally {
      $monoBrush.Dispose()
    }

    $Graphics.DrawString("DevOps", $Fonts.DevopsTitle, $titleBrush, 88, 214)
    Fill-RoundedRect -Graphics $Graphics -Brush $accentBrush -Rect (New-RectF -X 436 -Y 230 -Width 32 -Height 116) -Radius 8
    Draw-TextBlock -Graphics $Graphics -Text "Platform support, incident handling, automation, and systems that stay calm under pressure." -Font $Fonts.Body -Brush $bodyBrush -Rect (New-RectF -X 94 -Y 342 -Width 484 -Height 128)

    $chips = @(
      @{ Label = "ansible + linux"; X = 92; Y = 486; Width = 214 },
      @{ Label = "observability"; X = 324; Y = 486; Width = 190 },
      @{ Label = "delivery pipelines"; X = 532; Y = 486; Width = 244 }
    )

    foreach ($chip in $chips) {
      $chipRect = New-RectF -X $chip.X -Y $chip.Y -Width $chip.Width -Height 44
      Fill-RoundedRect -Graphics $Graphics -Brush $chipBrush -Rect $chipRect -Radius 16
      Stroke-RoundedRect -Graphics $Graphics -Pen $chipBorder -Rect $chipRect -Radius 16
      $Graphics.DrawString($chip.Label, $Fonts.Badge, $chipTextBrush, $chip.X + 14, $chip.Y + 10)
    }

    $diagramPanel = New-RectF -X 670 -Y 150 -Width 412 -Height 330
    $diagramBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "101B2B")
    $diagramBorder = New-Object System.Drawing.Pen (New-HexColor -Hex "405372"), 2
    $diagramLabelBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "8CA2BF")
    $nodeBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "172840")
    $nodeAccentBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "BCA7FF")
    $nodeBorder = New-Object System.Drawing.Pen (New-HexColor -Hex "60799B"), 1.5
    try {
      Fill-RoundedRect -Graphics $Graphics -Brush $diagramBrush -Rect $diagramPanel -Radius 26
      Stroke-RoundedRect -Graphics $Graphics -Pen $diagramBorder -Rect $diagramPanel -Radius 26
      $Graphics.DrawString("ops://overview", $Fonts.MonoTiny, $diagramLabelBrush, 696, 174)

      $nodeRects = @(
        @{ Rect = (New-RectF -X 706 -Y 236 -Width 110 -Height 58); Label = "alerts" },
        @{ Rect = (New-RectF -X 858 -Y 212 -Width 134 -Height 62); Label = "support" },
        @{ Rect = (New-RectF -X 850 -Y 336 -Width 144 -Height 62); Label = "automation" },
        @{ Rect = (New-RectF -X 710 -Y 370 -Width 120 -Height 58); Label = "infra" }
      )

      $Graphics.DrawLine($linePen, 816, 264, 858, 244)
      $Graphics.DrawLine($linePen, 828, 390, 850, 366)
      $Graphics.DrawLine($linePen, 816, 290, 816, 370)
      $Graphics.DrawLine($linePen, 924, 274, 924, 336)

      foreach ($node in $nodeRects) {
        Fill-RoundedRect -Graphics $Graphics -Brush $nodeBrush -Rect $node.Rect -Radius 18
        Stroke-RoundedRect -Graphics $Graphics -Pen $nodeBorder -Rect $node.Rect -Radius 18
        Fill-RoundedRect -Graphics $Graphics -Brush $nodeAccentBrush -Rect (New-RectF -X ($node.Rect.X + 12) -Y ($node.Rect.Y + 18) -Width 10 -Height 10) -Radius 5
        $Graphics.DrawString($node.Label, $Fonts.Badge, $chipTextBrush, $node.Rect.X + 34, $node.Rect.Y + 17)
      }

      $Graphics.DrawString("production support / observability / escalation paths", $Fonts.BodySmall, $diagramLabelBrush, 696, 442)
    } finally {
      $diagramBrush.Dispose()
      $diagramBorder.Dispose()
      $diagramLabelBrush.Dispose()
      $nodeBrush.Dispose()
      $nodeAccentBrush.Dispose()
      $nodeBorder.Dispose()
    }
  } finally {
    $panelBrush.Dispose()
    $panelBorder.Dispose()
    $titleBrush.Dispose()
    $accentBrush.Dispose()
    $bodyBrush.Dispose()
    $chipBrush.Dispose()
    $chipBorder.Dispose()
    $chipTextBrush.Dispose()
    $linePen.Dispose()
  }
}

function Draw-PhotoPreview {
  param(
    [System.Drawing.Graphics]$Graphics,
    [hashtable]$Fonts
  )

  $Graphics.Clear((New-HexColor -Hex "120F10"))
  Add-Glow -Graphics $Graphics -CenterX 280 -CenterY 180 -Radius 210 -Hex "8A5A4D" -MaxAlpha 22
  Add-Glow -Graphics $Graphics -CenterX 960 -CenterY 320 -Radius 240 -Hex "5E7F8C" -MaxAlpha 18
  Draw-Grid -Graphics $Graphics -Width $canvasWidth -Height $canvasHeight -Hex "FFF5EB" -Gap 44 -Alpha 8

  $panel = New-RectF -X 54 -Y 54 -Width 1092 -Height 522
  $panelBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "191213" -Alpha 244)
  $panelBorder = New-Object System.Drawing.Pen (New-HexColor -Hex "3E2E31"), 2
  $titleBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "F6E9DD")
  $bodyBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "BBA59C")
  $monoBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "C9A58C")
  $frameBorder = New-Object System.Drawing.Pen (New-HexColor -Hex "5C4549"), 2
  $framePlateBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "24191B")
  $captionBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "D4BEB3")
  $captionMutedBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "8C746E")

  try {
    Fill-RoundedRect -Graphics $Graphics -Brush $panelBrush -Rect $panel -Radius 34
    Stroke-RoundedRect -Graphics $Graphics -Pen $panelBorder -Rect $panel -Radius 34
    Draw-BrandStamp -Graphics $Graphics -Fonts $Fonts -X 92 -Y 82 -PrimaryHex "F2E4D8" -SecondaryHex "7E6762"

    $Graphics.DrawString("albums / edits / selected frames", $Fonts.MonoSmall, $monoBrush, 92, 150)
    $Graphics.DrawString("Photo", $Fonts.PhotoTitleCompact, $titleBrush, 88, 206)
    Draw-TextBlock -Graphics $Graphics -Text "Dark editorial previews for the slower branch: albums, sequencing, and selected frames." -Font $Fonts.Body -Brush $bodyBrush -Rect (New-RectF -X 94 -Y 332 -Width 420 -Height 132)

    $badgeRect = New-RectF -X 94 -Y 484 -Width 220 -Height 44
    $badgeBrush = New-Object System.Drawing.SolidBrush (New-HexColor -Hex "231819")
    $badgeBorder = New-Object System.Drawing.Pen (New-HexColor -Hex "5A4341"), 1.5
    try {
      Fill-RoundedRect -Graphics $Graphics -Brush $badgeBrush -Rect $badgeRect -Radius 16
      Stroke-RoundedRect -Graphics $Graphics -Pen $badgeBorder -Rect $badgeRect -Radius 16
      $Graphics.DrawString("current edit / colour", $Fonts.Badge, $captionBrush, 108, 494)
    } finally {
      $badgeBrush.Dispose()
      $badgeBorder.Dispose()
    }

    $frameRect = New-RectF -X 648 -Y 126 -Width 404 -Height 364
    Fill-RoundedRect -Graphics $Graphics -Brush $framePlateBrush -Rect $frameRect -Radius 28
    Draw-CoverImage -Graphics $Graphics -ImagePath (Join-Path $projectRoot "public\photo\albums\colour\17996652862023889.jpg") -DestinationRect $frameRect -Radius 28
    Stroke-RoundedRect -Graphics $Graphics -Pen $frameBorder -Rect $frameRect -Radius 28

    $Graphics.DrawString("photo://current-frame", $Fonts.MonoTiny, $captionMutedBrush, 662, 508)
    $Graphics.DrawString("curated albums / dark mode palette", $Fonts.BodySmall, $captionBrush, 662, 538)
  } finally {
    $panelBrush.Dispose()
    $panelBorder.Dispose()
    $titleBrush.Dispose()
    $bodyBrush.Dispose()
    $monoBrush.Dispose()
    $frameBorder.Dispose()
    $framePlateBrush.Dispose()
    $captionBrush.Dispose()
    $captionMutedBrush.Dispose()
  }
}

$fonts = New-FontSet

try {
  Save-Canvas -OutputPath (Join-Path $projectRoot "public\og-root-20260405.png") -Painter {
    param($graphics)
    Draw-RootPreview -Graphics $graphics -Fonts $fonts
  }

  Save-Canvas -OutputPath (Join-Path $projectRoot "public\devops\og-image.png") -Painter {
    param($graphics)
    Draw-DevopsPreview -Graphics $graphics -Fonts $fonts
  }

  Save-Canvas -OutputPath (Join-Path $projectRoot "public\photo\og-image.jpg") -Painter {
    param($graphics)
    Draw-PhotoPreview -Graphics $graphics -Fonts $fonts
  }
} finally {
  Dispose-FontSet -FontSet $fonts
}
