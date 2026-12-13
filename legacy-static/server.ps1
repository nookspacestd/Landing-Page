# Lightweight local static file server for e:\LANDING PAGE
$ErrorActionPreference = 'Stop'

$rootPath = [System.IO.Path]::GetFullPath($PSScriptRoot)
if (-not $rootPath.EndsWith([System.IO.Path]::DirectorySeparatorChar)) {
    $rootPath += [System.IO.Path]::DirectorySeparatorChar
}

$mimeTypes = @{
    '.html' = 'text/html; charset=utf-8'
    '.css'  = 'text/css; charset=utf-8'
    '.js'   = 'application/javascript; charset=utf-8'
    '.json' = 'application/json; charset=utf-8'
    '.md'   = 'text/markdown; charset=utf-8'
    '.jpg'  = 'image/jpeg'
    '.jpeg' = 'image/jpeg'
    '.png'  = 'image/png'
    '.webp' = 'image/webp'
    '.svg'  = 'image/svg+xml'
    '.gif'  = 'image/gif'
    '.ico'  = 'image/x-icon'
    '.mp4'  = 'video/mp4'
    '.webm' = 'video/webm'
}

$listener = $null
$activeUrl = $null

foreach ($port in 8080..8085) {
    $candidate = "http://localhost:$port/"
    $tryListener = New-Object System.Net.HttpListener
    $tryListener.Prefixes.Add($candidate)
    try {
        $tryListener.Start()
        $listener = $tryListener
        $activeUrl = $candidate
        break
    } catch {
        $tryListener.Close()
    }
}

if (-not $listener) {
    Write-Error "Failed to bind HttpListener on ports 8080-8085."
    exit 1
}

Write-Output "Server running at $activeUrl (Root: $rootPath)"

try {
    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response

        try {
            $rawPath = $request.Url.AbsolutePath
            $decodedPath = [System.Uri]::UnescapeDataString($rawPath).TrimStart('/')
            if ([string]::IsNullOrWhiteSpace($decodedPath)) {
                $decodedPath = 'index.html'
            }

            $relativeOsPath = $decodedPath.Replace('/', [System.IO.Path]::DirectorySeparatorChar)
            $fullTarget = [System.IO.Path]::GetFullPath((Join-Path $rootPath $relativeOsPath))

            if (-not $fullTarget.StartsWith($rootPath, [System.StringComparison]::OrdinalIgnoreCase)) {
                $response.StatusCode = 403
                $bytes = [System.Text.Encoding]::UTF8.GetBytes('403 Forbidden')
                $response.ContentType = 'text/plain; charset=utf-8'
                $response.OutputStream.Write($bytes, 0, $bytes.Length)
                continue
            }

            if ((Test-Path -LiteralPath $fullTarget -PathType Container)) {
                $fullTarget = Join-Path $fullTarget 'index.html'
            }

            if (-not (Test-Path -LiteralPath $fullTarget -PathType Leaf)) {
                $response.StatusCode = 404
                $response.Headers['Cache-Control'] = 'no-cache'
                $bytes = [System.Text.Encoding]::UTF8.GetBytes('404 Not Found')
                $response.ContentType = 'text/plain; charset=utf-8'
                $response.OutputStream.Write($bytes, 0, $bytes.Length)
                continue
            }

            $ext = [System.IO.Path]::GetExtension($fullTarget).ToLowerInvariant()
            $response.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
            $response.Headers['Cache-Control'] = 'no-cache'
            $response.Headers['Accept-Ranges'] = 'bytes'

            $fileInfo = Get-Item -LiteralPath $fullTarget
            $totalLength = [int64]$fileInfo.Length
            $start = [int64]0
            $end = if ($totalLength -gt 0) { $totalLength - 1 } else { [int64]0 }
            $isPartial = $false

            $rangeHeader = $request.Headers['Range']
            if ($rangeHeader -and $totalLength -gt 0 -and $rangeHeader -match '^bytes=(\d*)-(\d*)$') {
                $rawStart = $Matches[1]
                $rawEnd = $Matches[2]
                if ($rawStart -ne '') {
                    $start = [int64]$rawStart
                    $end = if ($rawEnd -ne '') { [int64]$rawEnd } else { $totalLength - 1 }
                } elseif ($rawEnd -ne '') {
                    $suffixLength = [int64]$rawEnd
                    $start = [Math]::Max([int64]0, $totalLength - $suffixLength)
                    $end = $totalLength - 1
                }

                if ($start -ge $totalLength -or $start -gt $end) {
                    $response.StatusCode = 416
                    $response.Headers['Content-Range'] = "bytes */$totalLength"
                    continue
                }
                if ($end -ge $totalLength) {
                    $end = $totalLength - 1
                }
                $isPartial = $true
            }

            if ($isPartial) {
                $chunkLength = ($end - $start) + 1
                $response.StatusCode = 206
                $response.Headers['Content-Range'] = "bytes $start-$end/$totalLength"
                $response.ContentLength64 = $chunkLength
            } else {
                $chunkLength = $totalLength
                $response.StatusCode = 200
                $response.ContentLength64 = $totalLength
            }

            if ($request.HttpMethod -eq 'HEAD' -or $chunkLength -eq 0) {
                continue
            }

            $fs = [System.IO.File]::Open($fullTarget, [System.IO.FileMode]::Open, [System.IO.FileAccess]::Read, [System.IO.FileShare]::ReadWrite)
            try {
                if ($start -gt 0) {
                    [void]$fs.Seek($start, [System.IO.SeekOrigin]::Begin)
                }
                $buffer = New-Object byte[] 65536
                $remaining = $chunkLength
                while ($remaining -gt 0) {
                    $toRead = [int][Math]::Min($buffer.Length, $remaining)
                    $read = $fs.Read($buffer, 0, $toRead)
                    if ($read -le 0) { break }
                    $response.OutputStream.Write($buffer, 0, $read)
                    $remaining -= $read
                }
            } finally {
                $fs.Dispose()
            }
        } catch {
            # Ignore client disconnect or transient stream errors
        } finally {
            try { $response.OutputStream.Close() } catch {}
        }
    }
} finally {
    $listener.Stop()
    $listener.Close()
}
