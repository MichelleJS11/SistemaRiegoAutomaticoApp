import { Platform, Alert, Permission, PermissionsAndroid, Linking } from "react-native";

export async function managePermissions(permissions: AppRequiredPerms) {
    if (Platform.OS !== 'android') return;
    if (Platform.Version > 30) {
        if (await allAproved(permissions.newBluetoothPerms)) return;
        if (!(await request(permissions.newBluetoothPerms))) return Alert.alert('Permisos Requeridos', 'Se necesitan los permisos de bluetooth para comunicarse con el sensor de humedad',
            [
                { text: 'ignorar', style: 'cancel' },
                { text: 'reintentar', onPress: openSettings }
            ]
        );
        return;
    }
    if (await allAproved(permissions.oldBluetoothPerm)) return;
    if (!(await request(permissions.oldBluetoothPerm))) return Alert.alert('Permisos Requeridos', 'Se necesita el permiso de ubicacion para comunicarse con el sensor de humedad',
        [
            { text: 'ignorar', style: 'cancel' },
            { text: 'reintentar', onPress: openSettings }
        ]
    );
};

export async function allAproved(permissions: Permission | Permission[]) {
    if (Array.isArray(permissions)) {
        const pendingChecks: Promise<boolean>[] = []
        for (let index = 0; index < permissions.length; index++) {
            pendingChecks.push(PermissionsAndroid.check(permissions[index]))
        }
        const checkResults = await Promise.all(pendingChecks)
        return checkResults.every((permission) => permission)
    }
    return await PermissionsAndroid.check(permissions)
}

export async function request(permission: Permission | Permission[]): Promise<boolean> {
    if (Array.isArray(permission)) {
        let permissionStatus = (await PermissionsAndroid.requestMultiple(permission))
        return Object.values(permissionStatus).every((status) => status === PermissionsAndroid.RESULTS.GRANTED);
    }
    let permissionStatus = await PermissionsAndroid.request(permission)
    return permissionStatus === PermissionsAndroid.RESULTS.GRANTED
}

function openSettings() {
    Linking.openSettings()
}

export type AppRequiredPerms = { oldBluetoothPerm: Permission, newBluetoothPerms: Permission[] }