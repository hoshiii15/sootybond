export interface ParkingSlotData {
    id: number;
    isOccupied: boolean;
    distance: number; // Distance measured by the ultrasonic sensor
}

export interface ParkingData {
    totalSlots: number;
    availableSlots: number;
    occupiedSlots: number;
    slots: ParkingSlotData[];
}