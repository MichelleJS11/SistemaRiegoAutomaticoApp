import React, { useEffect } from "react";
import { ActivityIndicator, View, Text, TouchableOpacity, Image, StyleProp, ViewStyle } from "react-native";
import { UseStateContext } from "./Contexts";
import { closeConnection } from "../Util/connectionHandler";
import Color from "../Styles/Color";

type Stats = { currentDayTime: number, currentHumidity: number, currentHumidityThreshold: number, isPumpWorking: boolean }

export function StatsScreen() {
    const { receivedData } = UseStateContext();
    let data = parseToJSON<Stats>(receivedData)
    useEffect(() => {
        data = parseToJSON<Stats>(receivedData)
    }, [receivedData])

    if (data === null) return (
        <>
            <ActivityIndicator size={100} color={Color.Secundary} />
            <CloseButton style={{ display: "flex", flexDirection: 'row', justifyContent: 'center', padding: 10, width: '100%', backgroundColor: Color.Secundary }}></CloseButton>
        </>
    )
    return (
        <View style={{ width: '80%', justifyContent: 'center', margin: 'auto' }}>
            <Text style={{ margin: 'auto', color: Color.Text, textAlign: 'center', fontSize: 20, fontWeight: 500, marginBottom: 2, backgroundColor: Color.Secundary, borderTopLeftRadius: 10, borderTopRightRadius: 10 }}>Información del Sensor de Humedad</Text>
            <View style={{ display: "flex", flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', backgroundColor: Color.Secundary }}>
                {
                    Object.keys(data)
                        .map((key) => (
                            <Text style={{ color: Color.Text, textAlign: 'center', backgroundColor: Color.Secundary, height: 150, paddingLeft: 1, paddingRight: 1, verticalAlign: 'middle', borderColor: Color.Text, borderWidth: 1, borderStyle: 'dashed', borderRadius: 10, margin: 10, width: '43%', fontWeight: '700' }} key={key}>
                                {`${key}: \n\n ${data?.[key as keyof Stats]}`}
                            </Text>)
                        )
                }
            </View>
            <CloseButton></CloseButton>
        </View>
    )
}

function CloseButton({ style }: { style?: StyleProp<ViewStyle> }) {
    const { connectedDevice, setConnectedDevice, setReceivedData, setSubscription } = UseStateContext()
    return (
        <View style={{ display: 'flex', alignItems: 'center', marginTop: 2, width: '100%', height: 'auto' }}>
            <TouchableOpacity style={style ?? { backgroundColor: Color.Secundary, paddingVertical: 10, display: 'flex', flexDirection: 'row', borderBottomLeftRadius: 10, borderBottomRightRadius: 10, width: '100%', justifyContent: 'center' }} onPress={() => closeConnection(connectedDevice, setConnectedDevice, setReceivedData, setSubscription)}>
                <Image style={{ width: 20, height: 20 }} source={require('../Assets/close.png')} />
                <Text style={{ color: Color.Text, marginLeft: 10, fontSize: 20, marginTop: -5, fontWeight: 500 }}>Desconectar Sensor</Text>
            </TouchableOpacity>
        </View>
    )
}

function parseToJSON<ReturnType>(value: string): ReturnType | null {
    let returnValue = null
    try {
        returnValue = JSON.parse(value) as ReturnType
    } catch (error) {
        console.log(error)
    }
    finally {
        return returnValue
    }
}