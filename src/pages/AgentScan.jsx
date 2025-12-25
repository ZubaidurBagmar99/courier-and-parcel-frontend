import React, { useEffect, useRef, useState } from 'react';
import Quagga from 'quagga';
import api from '../api';

export default function AgentScan() {
  const videoRef = useRef(null);
  const [status, setStatus] = useState('PICKED_UP'); // or IN_TRANSIT/DELIVERED/FAILED
  const [message, setMessage] = useState('');

  useEffect(() => {
    Quagga.init({
      inputStream: {
        name: 'Live',
        type: 'LiveStream',
        target: videoRef.current,
        constraints: { facingMode: 'environment' }
      },
      decoder: { readers: ['code_128_reader', 'ean_reader', 'qr_reader'] }
    }, (err) => {
      if (err) { setMessage(`Init error: ${err.message}`); return; }
      Quagga.start();
    });

    Quagga.onDetected(async (data) => {
      try {
        // Try QR JSON; fallback barcode string
        let parcelId = null;
        try {
          const parsed = JSON.parse(data.codeResult.code);
          parcelId = parsed.parcelId;
        } catch (_) {
          parcelId = data.codeResult.code; // if barcode encodes parcelId
        }
        if (parcelId) {
          await api.post(`/parcels/${parcelId}/status`, { status });
          setMessage(`Updated ${parcelId} to ${status}`);
        } else {
          setMessage('Invalid code');
        }
      } catch (err) {
        setMessage(err?.response?.data?.message || 'Update failed');
      }
    });

    return () => {
      Quagga.offDetected();
      Quagga.stop();
    };
  }, [status]);

  return (
    <div style={{ padding: 16 }}>
      <h3>Scan Parcel Code</h3>
      <div style={{ display:'flex', gap:12, marginBottom:12 }}>
        <select value={status} onChange={e => setStatus(e.target.value)}>
          <option value="PICKED_UP">Picked Up</option>
          <option value="IN_TRANSIT">In Transit</option>
          <option value="DELIVERED">Delivered</option>
          <option value="FAILED">Failed</option>
        </select>
      </div>
      <div ref={videoRef} style={{ width: 600, height: 400, background: '#000' }} />
      {message && <div style={{ marginTop: 12 }}>{message}</div>}
    </div>
  );
}