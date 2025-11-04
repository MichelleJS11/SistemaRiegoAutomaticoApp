import React, { createContext, ReactNode, useContext, useState } from "react";
import { BluetoothDevice, BluetoothEventSubscription } from "react-native-bluetooth-classic";

const StatesContext = createContext<StatesContext | undefined>(undefined);

export function StatesContextProvider({ children }: { children: ReactNode }) {
    const [devices, setDevices] = useState<BluetoothDevice[]>([]);
    const [connectedDevice, setConnectedDevice] = useState<BluetoothDevice | null>(null);
    const [data, setData] = useState<string>('');
    const [receivedData, setReceivedData] = useState<string>('');
    const [subscription, setSubscription] = useState<BluetoothEventSubscription | null>(null);

    return (
        <StatesContext.Provider value={{ devices, setDevices, connectedDevice, setConnectedDevice, data, setData, receivedData, setReceivedData, subscription, setSubscription }}>
            {children}
        </StatesContext.Provider>
    )
};

export function UseStateContext() {
    const context = useContext(StatesContext)
    if (context === undefined) {
        throw new Error('Solo se pueden usar UseStateContext dentro del componente StatesContextProvider')
    }
    return context
}

export type UseStateSetter<T> = React.Dispatch<React.SetStateAction<T>>

type StatesContext = {
    devices: BluetoothDevice[],
    setDevices: UseStateSetter<BluetoothDevice[]>,
    connectedDevice: BluetoothDevice | null,
    setConnectedDevice: UseStateSetter<BluetoothDevice | null>,
    data: string,
    setData: UseStateSetter<string>,
    receivedData: string,
    setReceivedData: UseStateSetter<string>,
    subscription: BluetoothEventSubscription | null,
    setSubscription: UseStateSetter<BluetoothEventSubscription | null>
}