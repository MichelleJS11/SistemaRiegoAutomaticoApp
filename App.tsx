import React, { useEffect } from 'react';
import {
  PermissionsAndroid,
  View,
  Text,
  Button,
  TextInput,
  FlatList,
  StyleSheet,
} from 'react-native';
import { type AppRequiredPerms, managePermissions } from './src/Util/permissionHandler';
import { MainScreen } from './src/Components/Main';
import { StatesContextProvider } from './src/Components/Contexts';

const App: React.FC = () => {
  const appRequiredPerms: AppRequiredPerms = {
    oldBluetoothPerm: PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    newBluetoothPerms: [
      PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
      PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
    ]
  }

  useEffect(() => {
    managePermissions(appRequiredPerms).catch(e => console.log(e))
  }, []);

  return (
    <StatesContextProvider>
      <MainScreen>
      </MainScreen>
    </StatesContextProvider>
  );
};

export default App;