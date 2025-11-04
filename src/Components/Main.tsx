import { View, Text, TouchableOpacity, Image } from "react-native";
import { useEffect, useState } from "react";
import { UseStateContext } from "./Contexts";
import { PairedDevicesList } from "./DevicePairing";
import { StatsScreen } from "./Stats";
import { Header } from "./Header";
import { ErrorScreenStyles, MainStyles } from "../Styles/StyleSheets";

type ErrorScreenProps = {
    title: string;
    message: string;
    setRefreshApp: React.Dispatch<React.SetStateAction<boolean>>;
}

export function MainScreen() {
    const [refreshApp, setRefreshApp] = useState<boolean>(false)
    try {
        const { devices, setDevices, connectedDevice, subscription } = UseStateContext()
        useEffect(() => {
            return () => {
                subscription?.remove();
            };
        }, [refreshApp])
        return (
            <View style={MainStyles.Container} >
                <Header title={'Sensor de Humedad'}>
                </Header>
                <View style={{ width: '100%', height: '90%', display: 'flex', alignContent: 'center', justifyContent: 'center' }}>
                    {
                        !connectedDevice ? (
                            <PairedDevicesList devices={devices} setDevices={setDevices}>
                            </PairedDevicesList>
                        ) : (
                            <StatsScreen>
                            </StatsScreen>
                        )
                    }
                </View>
            </View>
        )
    } catch (error) {
        return error instanceof Error ? (<ErrorScreen title={error.name} message={error.message} setRefreshApp={setRefreshApp}></ErrorScreen>) : (<><Text>Text</Text></>)
    }
}

function ErrorScreen({ title, message, setRefreshApp }: ErrorScreenProps) {
    return (
        <View style={ErrorScreenStyles.Container}>
            <Image
                source={require('../Assets/warning.png')}
                style={ErrorScreenStyles.Image}
            />
            <Text style={ErrorScreenStyles.Title}>{title}</Text>
            <Text style={ErrorScreenStyles.Message}>{message}</Text>

            <TouchableOpacity onPress={() => setRefreshApp(true)} style={ErrorScreenStyles.Button}>
                <Text style={ErrorScreenStyles.ButtonText}>Try Again</Text>
            </TouchableOpacity>
        </View>
    );
}