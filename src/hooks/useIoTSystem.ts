import { useState, useEffect } from 'react';

interface SensorData {
  mqGas: number;
  pirMotion: boolean;
  waterLevel: number;
  floatSwitch: boolean;
  temp: number;
  humidity: number;
  doorOpen: boolean;
  emergency: boolean;
}

interface ToiletNode {
  id: string;
  name: string;
  location: string;
  status: 'clean' | 'busy' | 'maintenance' | 'offline';
  cleanlinessScore: number;
  usageCount: number;
  lastCleaned: string;
  online: boolean;
  sensors: SensorData;
}

export type { SensorData, ToiletNode };

const generateInitialNodes = (): ToiletNode[] => [
  {
    id: 'NODE-01',
    name: 'Smart Hub A',
    location: 'Central Railway Station',
    status: 'clean',
    cleanlinessScore: 98,
    usageCount: 452,
    lastCleaned: new Date().toISOString(),
    online: true,
    sensors: {
      mqGas: 12,
      pirMotion: false,
      waterLevel: 85,
      floatSwitch: true,
      temp: 24,
      humidity: 45,
      doorOpen: false,
      emergency: false
    }
  },
  {
    id: 'NODE-02',
    name: 'Smart Unit B',
    location: 'City Mall Entrance',
    status: 'busy',
    cleanlinessScore: 82,
    usageCount: 890,
    lastCleaned: new Date().toISOString(),
    online: true,
    sensors: {
      mqGas: 45,
      pirMotion: true,
      waterLevel: 42,
      floatSwitch: false,
      temp: 22,
      humidity: 50,
      doorOpen: true,
      emergency: false
    }
  },
  {
    id: 'NODE-03',
    name: 'Smart Unit C',
    location: 'Airport Terminal 2',
    status: 'maintenance',
    cleanlinessScore: 45,
    usageCount: 120,
    lastCleaned: new Date().toISOString(),
    online: true,
    sensors: {
      mqGas: 120,
      pirMotion: false,
      waterLevel: 10,
      floatSwitch: false,
      temp: 26,
      humidity: 60,
      doorOpen: false,
      emergency: false
    }
  }
];

export const useIoTSystem = () => {
  const [nodes, setNodes] = useState<ToiletNode[]>(generateInitialNodes());

  useEffect(() => {
    const interval = setInterval(() => {
      setNodes(prev => prev.map(node => {
        if (!node.online) return node;
        
        // Simulate fluctuations
        const newMq = Math.max(0, node.sensors.mqGas + (Math.random() - 0.5) * 5);
        const newWater = Math.max(0, Math.min(100, node.sensors.waterLevel + (Math.random() - 0.5) * 2));
        
        return {
          ...node,
          sensors: {
            ...node.sensors,
            mqGas: newMq,
            waterLevel: newWater,
            pirMotion: Math.random() > 0.7,
            temp: node.sensors.temp + (Math.random() - 0.5) * 0.2
          }
        };
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return { nodes };
};
