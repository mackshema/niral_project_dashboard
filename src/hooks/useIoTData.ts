import { useState, useEffect } from 'react';

export interface DeviceData {
    id: string;
    status: 'online' | 'offline';
    waterLevel: number; // 0-100
    odorLevel: number;  // ppm
    motionDetected: boolean;
    usageCount: number;
    lastUpdate: string;
}

export interface ToiletUnit {
    id: string;
    name: string;
    devices: DeviceData[];
}

export interface LocationData {
    id: string;
    name: string;
    units: ToiletUnit[];
}

// Initial Mock Data Structure
const INITIAL_DATA: LocationData[] = [
    {
        id: 'loc-01',
        name: 'City Center Hub',
        units: [
            {
                id: 'unit-m-01',
                name: 'Male Section (Room A)',
                devices: [
                    { id: 'ESP32-A1', status: 'online', waterLevel: 85, odorLevel: 12, motionDetected: false, usageCount: 142, lastUpdate: new Date().toISOString() },
                    { id: 'ESP32-A2', status: 'online', waterLevel: 78, odorLevel: 15, motionDetected: true, usageCount: 138, lastUpdate: new Date().toISOString() }
                ]
            },
            {
                id: 'unit-f-01',
                name: 'Female Section (Room B)',
                devices: [
                    { id: 'ESP32-B1', status: 'online', waterLevel: 92, odorLevel: 8, motionDetected: false, usageCount: 165, lastUpdate: new Date().toISOString() },
                    { id: 'ESP32-B2', status: 'online', waterLevel: 88, odorLevel: 10, motionDetected: false, usageCount: 159, lastUpdate: new Date().toISOString() }
                ]
            }
        ]
    },
    {
        id: 'loc-02',
        name: 'Metro Station North',
        units: [
            {
                id: 'unit-m-02',
                name: 'Main Block',
                devices: [
                    { id: 'ESP32-C1', status: 'online', waterLevel: 45, odorLevel: 45, motionDetected: true, usageCount: 89, lastUpdate: new Date().toISOString() },
                    { id: 'ESP32-C2', status: 'offline', waterLevel: 0, odorLevel: 0, motionDetected: false, usageCount: 0, lastUpdate: new Date().toISOString() }
                ]
            }
        ]
    }
];

export const useIoTData = () => {
    const [locations, setLocations] = useState<LocationData[]>(INITIAL_DATA);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // REAL-TIME CONNECTION LOGIC
        // -------------------------------------------------------------------------
        // To connect to real ESP32 devices via Firebase/MQTT/WebSockets:
        // 1. Initialize your client here.
        // 2. Subscribe to the 'locations' or 'devices' path.
        // 3. Update the state using setLocations whenever data arrives.
        // -------------------------------------------------------------------------

        const interval = setInterval(() => {
            setLocations(current =>
                current.map(loc => ({
                    ...loc,
                    units: loc.units.map(unit => ({
                        ...unit,
                        devices: unit.devices.map(dev => {
                            if (dev.status === 'offline') return dev;

                            // Simulate real-time sensor fluctuation
                            const waterDelta = (Math.random() - 0.5) * 2;
                            const odorDelta = (Math.random() - 0.5) * 5;

                            return {
                                ...dev,
                                waterLevel: Math.max(0, Math.min(100, dev.waterLevel + waterDelta)),
                                odorLevel: Math.max(0, dev.odorLevel + odorDelta),
                                motionDetected: Math.random() > 0.8,
                                lastUpdate: new Date().toISOString()
                            };
                        })
                    }))
                }))
            );
        }, 2000); // Update every 2 seconds

        return () => clearInterval(interval);
    }, []);

    return { locations, loading };
};
