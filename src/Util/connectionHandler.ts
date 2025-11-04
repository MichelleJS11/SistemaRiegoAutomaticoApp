import { Alert } from "react-native";
import RNBluetoothClassic, {
    BluetoothDevice,
    BluetoothEventSubscription,
} from 'react-native-bluetooth-classic';
import { UseStateSetter } from "../Components/Contexts";

export async function getPairedDevices() {
    return await RNBluetoothClassic.getBondedDevices();
};

export async function connectToDevice(device: BluetoothDevice, setConnectedDevice: UseStateSetter<BluetoothDevice | null>, setReceivedData: UseStateSetter<string>, setSubscription: UseStateSetter<BluetoothEventSubscription | null>, setPairing: React.Dispatch<React.SetStateAction<boolean>>) {
    try {
        setPairing(true);
        const connected = await device.connect();
        if (connected) {
            setConnectedDevice(device);

            const dataSubscription = device.onDataReceived((event) => {
                const incoming = event.data.trim();
                setReceivedData(formatData(incoming));
                console.log(incoming)
            });

            setSubscription(dataSubscription);
        } else {
            setPairing(false);
            Alert.alert('¡Conexión Falló!', `No se pudo conectar a ${device.name}`);
        }
    } catch (error) {
        setPairing(false);
        Alert.alert('Error', 'No se pudo conectar al dispositivo');
    }
};

export async function sendDataToDevice(connectedDevice: BluetoothDevice, data: string, setData: React.Dispatch<React.SetStateAction<string>>) {
    try {
        if (!connectedDevice || !data) return;
        await connectedDevice.write(data + '\n');
        setData('');
    } catch (error) {
        console.error('Send error:', error);
    }
};

export async function closeConnection(connectedDevice: BluetoothDevice | null, setConnectedDevice: UseStateSetter<BluetoothDevice | null>, setReceivedData: UseStateSetter<string>, setSubscription: UseStateSetter<BluetoothEventSubscription | null>) {
    try {
        await connectedDevice?.disconnect();
        setConnectedDevice(null);
        setReceivedData('');
        setSubscription(null);
    } catch (error) {
        console.log(error)
    }
}
function formatData(input: string) {
    const replacements: { [key: string]: string } = {
        '"currentDayTime":"1"': '"Hora diurna actual":"Día"',
        '"currentDayTime":"0"': '"Hora diurna actual":"Noche"',
        '"isPumpWorking":"1"': '"¿Está funcionando la bomba?":"Sí"',
        '"isPumpWorking":"0"': '"¿Está funcionando la bomba?":"No"',
        '"currentHumidityThreshold"': '"Umbral de humedad actual(%)"',
        '"currentHumidity"': '"Humedad Actual(%)"',
    };
    const pattern = new RegExp(Object.keys(replacements).join("|"), "g");

    return input.replace(pattern, (match) => replacements[match]);
}
