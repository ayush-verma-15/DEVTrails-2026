# GigShield Fraud Detection Test Suite

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "GIGSHIELD SYNDICATE DEFENSE TEST" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# TEST 1: Legitimate Worker (Should be APPROVED)
Write-Host "TEST 1: HONEST WORKER - LEGITIMATE CLAIM" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green

$legitClaim = @{
    workerId = "honest_worker_001"
    timestamp = [System.DateTime]::UtcNow.ToString("o")
    verificationSignals = @{
        gps = @{ 
            lat = 37.7749
            lng = -122.4194
            accuracy = 5
            speed = 0
            trajectory = @{ speedVariance = 0.05 }
        }
        accel = @{ x = 0.1; y = 0.2; z = 9.8 }
        network = @{ 
            isConnected = $true
            cellTowers = 3
            isWifi = $false
        }
        behavioral = @{ 
            typingCadence = 0.75
            swipePatterns = @{ variance = 0.15 }
        }
    }
    deviceFingerprint = "device_001_legitimate"
    claimType = "weather_stranded"
}

$body1 = $legitClaim | ConvertTo-Json -Depth 10
Write-Host "Sending legitimate claim..." -ForegroundColor Yellow

try {
    $response1 = Invoke-RestMethod -Uri "http://127.0.0.1:8000/v1/claims/verify" `
        -Method Post `
        -Body $body1 `
        -ContentType "application/json" `
        -TimeoutSec 5
    
    Write-Host "✅ Response Status:" $response1.status -ForegroundColor Green
    Write-Host "   Confidence: " ($response1.confidence * 100).ToString("F1") "%" -ForegroundColor Green
    if ($response1.payout) {
        Write-Host "   Payout: $" $response1.payout -ForegroundColor Green
    }
} catch {
    Write-Host "❌ Error: " $_.Exception.Message -ForegroundColor Red
}

Write-Host ""
Write-Host ""

# TEST 2: Spoofed GPS (Should be DENIED - Syndicate Defense)
Write-Host "TEST 2: SPOOFED GPS - SYNDICATE ATTACK" -ForegroundColor Red
Write-Host "=======================================" -ForegroundColor Red

$spoofClaim = @{
    workerId = "spoofed_attacker_002"
    timestamp = [System.DateTime]::UtcNow.ToString("o")
    verificationSignals = @{
        gps = @{ 
            lat = 37.7749
            lng = -122.4194
            accuracy = 250  # VERY HIGH INACCURACY = SPOOFED GPS
            speed = 0
            trajectory = @{ speedVariance = 5.0 }  # ERRATIC MOVEMENT
        }
        accel = @{ x = 2.1; y = 3.2; z = 8.5 }  # ABNORMAL ACCELERATION
        network = @{ 
            isConnected = $true
            cellTowers = 15  # UNUSUALLY HIGH CELL TOWERS
            isWifi = $false
        }
        behavioral = @{ 
            typingCadence = 0.05  # EXTREMELY FAST (AUTOMATED)
            swipePatterns = @{ variance = 2.5 }  # ERRATIC PATTERN
        }
    }
    deviceFingerprint = "device_002_spoofed"
    claimType = "weather_stranded"
}

$body2 = $spoofClaim | ConvertTo-Json -Depth 10
Write-Host "Sending spoofed claim with GPS manipulation..." -ForegroundColor Yellow

try {
    $response2 = Invoke-RestMethod -Uri "http://127.0.0.1:8000/v1/claims/verify" `
        -Method Post `
        -Body $body2 `
        -ContentType "application/json" `
        -TimeoutSec 5
    
    Write-Host "❌ Response Status:" $response2.status -ForegroundColor Red
    Write-Host "   Confidence: " ($response2.confidence * 100).ToString("F1") "%" -ForegroundColor Red
    Write-Host "   Reason: " $response2.reason -ForegroundColor Red
} catch {
    Write-Host "❌ Error: " $_.Exception.Message -ForegroundColor Red
}

Write-Host ""
Write-Host ""

# TEST 3: Anomaly Detection (Should trigger QUICK_VERIFY)
Write-Host "TEST 3: BORDERLINE CLAIM - QUICK VERIFY" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Yellow

$borderlineClaim = @{
    workerId = "borderline_worker_003"
    timestamp = [System.DateTime]::UtcNow.ToString("o")
    verificationSignals = @{
        gps = @{ 
            lat = 37.7749
            lng = -122.4194
            accuracy = 25  # MODERATE INACCURACY
            speed = 5
            trajectory = @{ speedVariance = 1.5 }  # SOME VARIANCE
        }
        accel = @{ x = 0.5; y = 0.8; z = 9.6 }
        network = @{ 
            isConnected = $true
            cellTowers = 5
            isWifi = $false
        }
        behavioral = @{ 
            typingCadence = 0.35  # GETTING SUSPICIOUS
            swipePatterns = @{ variance = 0.8 }  # SLIGHTLY ERRATIC
        }
    }
    deviceFingerprint = "device_003_borderline"
    claimType = "weather_stranded"
}

$body3 = $borderlineClaim | ConvertTo-Json -Depth 10
Write-Host "Sending borderline claim..." -ForegroundColor Yellow

try {
    $response3 = Invoke-RestMethod -Uri "http://127.0.0.1:8000/v1/claims/verify" `
        -Method Post `
        -Body $body3 `
        -ContentType "application/json" `
        -TimeoutSec 5
    
    Write-Host "⚠️  Response Status:" $response3.status -ForegroundColor Yellow
    Write-Host "   Confidence: " ($response3.confidence * 100).ToString("F1") "%" -ForegroundColor Yellow
} catch {
    Write-Host "⚠️  Error: " $_.Exception.Message -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "TEST COMPLETE" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
