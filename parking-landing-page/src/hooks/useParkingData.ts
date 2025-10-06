import { useEffect, useState, useCallback } from 'react';
import { fetchParkingData } from '../services/api';
import { ParkingSlotData } from '../types';

interface ParkingSummary {
    available: number;
    occupied: number;
    slots: ParkingSlotData[];
}

// Dummy data used as fallback when the real API is unreachable.
const DUMMY_SLOTS: ParkingSlotData[] = [
    { id: 1, isOccupied: false, distance: 120 },
    { id: 2, isOccupied: true, distance: 25 },
    { id: 3, isOccupied: false, distance: 140 },
    { id: 4, isOccupied: true, distance: 30 },
    { id: 5, isOccupied: false, distance: 110 },
    { id: 6, isOccupied: true, distance: 20 },
    { id: 7, isOccupied: false, distance: 150 },
    { id: 8, isOccupied: true, distance: 28 },
    { id: 9, isOccupied: false, distance: 130 },
    { id: 10, isOccupied: false, distance: 150 },
];

const POLL_INTERVAL_MS = 10000; // 10 seconds

const useParkingData = () => {
    const [parkingData, setParkingData] = useState<ParkingSummary>({ available: 0, occupied: 0, slots: [] });
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
    const [isFallback, setIsFallback] = useState<boolean>(false);

    const refresh = useCallback(async () => {
        setLoading(true);
        try {
            const data = await fetchParkingData(); // expects ParkingSlotData[]
            const occupied = data.filter((d) => d.isOccupied).length;
            const available = data.length - occupied;
            setParkingData({ available, occupied, slots: data });
            setIsFallback(false);
            setError(null);
        } catch (err) {
            // If fetching fails, fall back to local dummy data so the UI remains usable.
            console.warn('Failed to fetch parking data, using dummy data instead.', err);
            const data = DUMMY_SLOTS;
            const occupied = data.filter((d) => d.isOccupied).length;
            const available = data.length - occupied;
            setParkingData({ available, occupied, slots: data });
            // Do not set a blocking error message so the UI shows the dummy counts.
            setError(null);
            setIsFallback(true);
        } finally {
            setLastUpdated(new Date());
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        // initial fetch
        refresh();

        // polling
        const id = setInterval(() => {
            refresh();
        }, POLL_INTERVAL_MS);

        return () => clearInterval(id);
    }, [refresh]);

    return { parkingData, loading, error, lastUpdated, isFallback, refresh };
};

export default useParkingData;