import { StyleSheet } from "react-native";
import Color from "./Color";

export const HeaderStyles = StyleSheet.create({
    Header: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        backgroundColor: '#333446',
        width: '100%',
        paddingBottom: 15,
        paddingVertical: 10,
        paddingStart: 10,
        marginTop: '10%'
    },
    HeaderText: {
        color: Color.Text,
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'left',
        marginLeft: 10
    },
    HeaderImage: {
        width: 25,
        height: 25
    }
})

export const MainStyles = StyleSheet.create({
    Container: {
        display: 'flex',
        flex: 1,
        backgroundColor: '#333446',
        width: '100%',
        color: Color.Text,
        verticalAlign: 'middle'
    }
})

export const DevicePairingStyle = StyleSheet.create({
    FixedListContainer: {
        width: '95%',
        height: '55%',
        marginTop: 0,
        marginHorizontal: 'auto',
        color: Color.Text,
    },
    PairedDevicesList: {
        width: '100%',
        height: '100%',
        backgroundColor: Color.Secundary,
    },
    Button: {
        backgroundColor: Color.Secundary,
        paddingVertical: 46,
        display: 'flex',
        flexDirection: 'row',
        marginVertical: 'auto'
    },
    ButtonText: {
        marginLeft: 5,
        color: Color.Text,
        fontSize: 20,
        textAlign: 'center',
        marginTop: -3
    },
})

export const ErrorScreenStyles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
    },
    Image: {
        width: 150,
        height: 150,
        marginBottom: 24,
        resizeMode: 'contain',
    },
    Title: {
        fontSize: 22,
        fontWeight: '600',
        color: '#222',
        marginBottom: 8,
        textAlign: 'center',
    },
    Message: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 24,
    },
    Button: {
        backgroundColor: '#b81818ff',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 8,
    },
    ButtonText: {
        color: '#fff',
        fontWeight: '500',
        fontSize: 16,
    },
});