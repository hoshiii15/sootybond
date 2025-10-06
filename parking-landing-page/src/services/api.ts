import axios from 'axios';
import { ParkingSlotData } from '../types';

const API_BASE_URL = 'http://<raspberry-pi-ip>:<port>'; // Replace with your Raspberry Pi's IP and port

export const fetchParkingData = async (): Promise<ParkingSlotData[]> => {
    try {
        const response = await axios.get(`${API_BASE_URL}/api/parking-status`);
        return response.data;
    } catch (error) {
        console.error('Error fetching parking data:', error);
        throw error;
    }
};