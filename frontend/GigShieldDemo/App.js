import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import * as Location from 'expo-location';
import { Accelerometer } from 'expo-sensors';
import * as Network from 'expo-network';

export default function GigShieldDemo() {
  const [status, setStatus] = useState('READY');
  const [trustScore, setTrustScore] = useState(92);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Request permissions on mount
    (async () => {
      const { status: locStatus } = await Location.requestForegroundPermissionsAsync();
      if (locStatus !== 'granted') {
        console.warn('Location permission denied');
      }
    })();
  }, []);

  const submitClaim = async () => {
    setLoading(true);
    setStatus('VERIFYING...');
    
    try {
      // Collect GPS data
      let gpsData = {
        lat: 37.7749,
        lng: -122.4194,
        accuracy: 5,
        speed: 0,
        trajectory: { speedVariance: 0.05 }
      };

      try {
        const location = await Location.getCurrentPositionAsync({ 
          accuracy: Location.Accuracy.High 
        });
        gpsData = {
          lat: location.coords.latitude,
          lng: location.coords.longitude,
          accuracy: location.coords.accuracy || 5,
          speed: location.coords.speed || 0,
          trajectory: { speedVariance: 0.05 }
        };
      } catch (e) {
        console.warn('Location error, using defaults:', e.message);
      }

      // Get network info
      let networkData = { isConnected: true, cellTowers: 3 };
      try {
        const net = await Network.getNetworkStateAsync();
        networkData = {
          isConnected: net.isInternetReachable || true,
          cellTowers: net.type === 'wifi' ? 1 : 3
        };
      } catch (e) {
        console.warn('Network error, using defaults:', e.message);
      }

      // Mock accelerometer data
      const accelData = { x: 0.1, y: 0.2, z: 9.8 };
      
      const payload = {
        workerId: 'demo_worker',
        verificationSignals: {
          gps: gpsData,
          accel: accelData,
          network: networkData,
          behavioral: {
            typingCadence: 0.75,
            swipePatterns: { variance: 0.15 }
          }
        },
        deviceFingerprint: 'demo_device',
        claimType: 'weather_stranded'
      };

      console.log('Sending payload:', payload);

      // Update to use 127.0.0.1 instead of localhost for web compatibility
      const response = await fetch('http://127.0.0.1:8000/v1/claims/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('Backend response:', result);
      
      setStatus(result.status);
      setTrustScore(Math.round(result.confidence * 100));
      
      Alert.alert(
        'GigShield Verification',
        `Status: ${result.status}\nConfidence: ${(result.confidence * 100).toFixed(1)}%${result.payout ? `\nPayout: $${result.payout}` : ''}`,
        [{ text: 'OK' }]
      );
    } catch (e) {
      console.error('Error:', e);
      setStatus('ERROR');
      Alert.alert(
        'Verification Failed',
        `Error: ${e.message}\n\nMake sure backend is running on http://127.0.0.1:8000`,
        [{ text: 'OK' }]
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>🛡️ GigShield Demo</Text>
        <Text style={styles.subtitle}>Fraud Detection Verification</Text>
        
        <View style={styles.infoCard}>
          <Text style={styles.label}>Status:</Text>
          <Text style={[styles.value, getStatusColor(status)]}>{status}</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.label}>Trust Score:</Text>
          <View style={styles.scoreBar}>
            <View 
              style={[styles.scoreFill, { width: `${trustScore}%` }]} 
            />
          </View>
          <Text style={styles.scoreText}>{trustScore}%</Text>
        </View>

        <TouchableOpacity 
          style={[styles.button, loading && styles.buttonDisabled]} 
          onPress={submitClaim}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? '⏳ Verifying...' : '🚨 Submit Claim'}
          </Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Backend: http://127.0.0.1:8000</Text>
          <Text style={styles.footerSmall}>Collecting GPS, accelerometer, and network data</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const getStatusColor = (status) => {
  switch (status) {
    case 'APPROVED':
      return { color: '#4CAF50' };
    case 'DENIED':
      return { color: '#F44336' };
    case 'QUICK_VERIFY':
      return { color: '#FF9800' };
    case 'VERIFYING...':
      return { color: '#2196F3' };
    case 'ERROR':
      return { color: '#F44336' };
    default:
      return { color: '#666' };
  }
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f8ff',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1976D2',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
  },
  infoCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    color: '#999',
    marginBottom: 8,
    fontWeight: '600',
  },
  value: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  scoreBar: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  scoreFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 4,
  },
  scoreText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  button: {
    backgroundColor: '#2196F3',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 12,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonDisabled: {
    backgroundColor: '#BDBDBD',
    opacity: 0.7,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  footer: {
    marginTop: 40,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    width: '100%',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginBottom: 4,
  },
  footerSmall: {
    fontSize: 11,
    color: '#CCC',
    textAlign: 'center',
  },
});
