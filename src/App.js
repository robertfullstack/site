import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';

function App() {
  const [scannedData, setScannedData] = useState('Nenhum código lido ainda');
  const qrCodeRegionId = 'qr-code-region';
  const html5QrCodeRef = useRef(null);
  const scanningRef = useRef(false); // flag para saber se está escaneando

  useEffect(() => {
    html5QrCodeRef.current = new Html5Qrcode(qrCodeRegionId);

    const config = { fps: 10, qrbox: 250 };

    html5QrCodeRef.current
      .start(
        { facingMode: "environment" },
        config,
        (decodedText) => {
          setScannedData(decodedText);
          // Para o scanner depois que ler um código, para evitar múltiplas leituras
          if (scanningRef.current) {
            html5QrCodeRef.current.stop().then(() => {
              scanningRef.current = false;
            });
          }
        },
        (errorMessage) => {
          // console.log(`Erro na leitura: ${errorMessage}`);
        }
      )
      .then(() => {
        scanningRef.current = true;
      })
      .catch((err) => {
        console.error("Erro ao iniciar o scanner:", err);
      });

    return () => {
      if (scanningRef.current) {
        html5QrCodeRef.current.stop().catch(() => {});
        scanningRef.current = false;
      }
    };
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: 20 }}>
      <h1>Leitor de Código de Barras</h1>
      <div id={qrCodeRegionId} style={{ width: 300, margin: 'auto' }} />
      <p>Resultado: {scannedData}</p>
    </div>
  );
}

export default App;
