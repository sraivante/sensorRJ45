import { useEffect, useRef, useState } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

export function useWebSocket(sensorIds = []) {
  const clientRef = useRef(null);
  const [latestReadings, setLatestReadings] = useState({});
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    // Don't connect if no sensors to watch
    if (sensorIds.length === 0) return;

    let client;
    try {
      client = new Client({
        webSocketFactory: () => new SockJS('/ws'),
        reconnectDelay: 5000,
        heartbeatIncoming: 4000,
        heartbeatOutgoing: 4000,
        onConnect: () => {
          setConnected(true);

          // Subscribe to each sensor's topic
          sensorIds.forEach((id) => {
            client.subscribe(`/topic/sensors/${id}`, (message) => {
              const reading = JSON.parse(message.body);
              setLatestReadings((prev) => ({
                ...prev,
                [id]: reading,
              }));
            });
          });

          // Subscribe to the "all" topic for dashboard
          client.subscribe('/topic/sensors/all', (message) => {
            const reading = JSON.parse(message.body);
            setLatestReadings((prev) => ({
              ...prev,
              [reading.sensorId]: reading,
            }));
          });
        },
        onDisconnect: () => setConnected(false),
        onStompError: (frame) => {
          console.error('STOMP error:', frame.headers?.['message']);
        },
        onWebSocketError: (event) => {
          console.warn('WebSocket connection error - backend may be unavailable');
        },
      });

      client.activate();
      clientRef.current = client;
    } catch (err) {
      console.warn('Failed to initialize WebSocket client:', err);
    }

    return () => {
      if (clientRef.current) {
        clientRef.current.deactivate();
      }
    };
  }, [JSON.stringify(sensorIds)]);

  return { latestReadings, connected };
}
