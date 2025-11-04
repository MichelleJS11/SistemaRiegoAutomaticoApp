import React, { useState, useEffect } from "react";
import { FlatListProps, ButtonProps, ViewStyle, ActivityIndicator, View, FlatList, Button, Text, Image, Linking, StyleProp, TextStyle, TouchableOpacity } from "react-native";
import { BluetoothDevice } from "react-native-bluetooth-classic";
import { getPairedDevices, connectToDevice } from "../Util/connectionHandler";
import { UseStateContext } from "./Contexts";
import Color from "../Styles/Color";
import { DevicePairingStyle } from "../Styles/StyleSheets";

export function PairedDevicesList({ listStyle, containerStyle }: { devices: BluetoothDevice[], setDevices: React.Dispatch<React.SetStateAction<BluetoothDevice[]>>, listStyle?: FlatListProps<ButtonProps>, containerStyle?: ViewStyle }) {
    const [loading, setLoading] = useState(true);
    const [refresh, setRefresh] = useState(false);
    const [pairing, setPairing] = useState(false)
    const { devices, setDevices, setConnectedDevice, setReceivedData, setSubscription } = UseStateContext()
    useEffect(() => {
        const task = async () => {
            if (refresh) {
                setDevices(await getPairedDevices())
                setRefresh(false)
            }
            if (loading) {
                setDevices(await getPairedDevices())
                setLoading(false)
            }
            console.log(devices)
        }
        task().catch(e => console.log(e))
    }, [loading, refresh, pairing]);

    if (loading || refresh || pairing) return (
        <ActivityIndicator size={80} color={Color.Secundary} />
    )

    return (
        <View style={containerStyle ?? DevicePairingStyle.FixedListContainer}>
            <PairedDevicesListHeader setRefresh={setRefresh}></PairedDevicesListHeader>
            <FlatList style={DevicePairingStyle.PairedDevicesList}
                data={devices}
                keyExtractor={(device) => device.address}
                renderItem={(device) => (<Button title={`Conectarse a ${device.item.name}`} onPress={() => {connectToDevice(device.item, setConnectedDevice, setReceivedData, setSubscription, setPairing); }} />)
                }
                ListEmptyComponent={<Text>Ningun Dispositivo Emparejado</Text>}
            />
            <PairingButton buttonStyle={{ backgroundColor: Color.Secundary, borderBottomStartRadius: 10, borderBottomEndRadius: 10, marginTop: 2, padding: 8, alignItems: "center", display: 'flex', flexDirection: 'row', justifyContent: 'center' }}>
            </PairingButton>
        </View>
    )
}

function PairedDevicesListHeader({ setRefresh }: { setRefresh: React.Dispatch<React.SetStateAction<boolean>> }) {
    return (
        <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10, borderBottomColor: Color.Text, backgroundColor: Color.Secundary, marginBottom: 2, borderTopLeftRadius: 10, borderTopRightRadius: 10 }}>
            <Text style={{ flexDirection: 'row', width: 'auto', textAlign: 'center', padding: 7, fontSize: 20, color: Color.Text }}>
                Dispositivos Emparejados
            </Text>
            <TouchableOpacity style={{ display: "flex", width: "auto", marginVertical: 'auto', alignSelf: 'flex-end' }} onPress={() => setRefresh(true)}>
                <Image style={{ width: 20, height: 20, resizeMode: "contain", marginBottom: -3 }} source={require('../Assets/refresh.png')} />
            </TouchableOpacity>
        </View>
    )
}

function PairingButton({ buttonStyle, textStyle }: { buttonStyle?: StyleProp<ViewStyle>, textStyle?: StyleProp<TextStyle> }) {
    return (
        <TouchableOpacity style={buttonStyle ?? DevicePairingStyle.Button} onPress={() => Linking.sendIntent('android.settings.BLUETOOTH_SETTINGS').then(() => console.log('Opened Bluetooth settings')).catch(err => console.error('Failed to open Bluetooth settings:', err))}>
            <Image style={{ width: 25, height: 25 }} source={require('../Assets/plus.png')} />
            <Text style={textStyle ?? DevicePairingStyle.ButtonText}>Emparejar Dispositivo</Text>
        </TouchableOpacity>
    )
}