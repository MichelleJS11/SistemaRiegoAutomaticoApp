# Proyecto React Native

Este es un nuevo proyecto de [**React Native**](https://reactnative.dev), creado con [`@react-native-community/cli`](https://github.com/react-native-community/cli).

## Comenzando

> **Nota**: Asegúrate de haber completado la guía [Configura tu entorno](https://reactnative.dev/docs/set-up-your-environment) antes de continuar.

### Paso 1: Iniciar Metro

Primero, necesitarás ejecutar **Metro**, la herramienta de compilación de JavaScript para React Native.

Para iniciar el servidor de desarrollo de Metro, ejecuta el siguiente comando desde la raíz de tu proyecto React Native:

```sh
# Usando npm
npm start

# O usando Yarn
yarn start
```

### Paso 2: Compilar y ejecutar tu aplicación

Con Metro ejecutándose, abre una nueva ventana o pestaña de terminal desde la raíz de tu proyecto React Native y usa uno de los siguientes comandos para compilar y ejecutar tu aplicación en Android o iOS:

#### Android

```sh
# Usando npm
npm run android

# O usando Yarn
yarn android
```

#### iOS

Para iOS, recuerda instalar las dependencias de CocoaPods (esto solo se necesita la primera vez que clonas el proyecto o después de actualizar dependencias nativas).

La primera vez que crees un nuevo proyecto, ejecuta el **Ruby bundler** para instalar CocoaPods:

```sh
bundle install
```

Luego, y cada vez que actualices tus dependencias nativas, ejecuta:

```sh
bundle exec pod install
```

Para más información, visita la guía [CocoaPods Getting Started](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Usando npm
npm run ios

# O usando Yarn
yarn ios
```

Si todo está configurado correctamente, deberías ver tu nueva aplicación ejecutándose en el **Emulador de Android**, el **Simulador de iOS** o en tu **dispositivo conectado**.

Esta es una forma de ejecutar tu aplicación — también puedes compilarla directamente desde **Android Studio** o **Xcode**.

### Paso 3: Modificar tu aplicación

Ahora que has ejecutado la aplicación con éxito, ¡hagamos algunos cambios!

Abre `App.tsx` en tu editor de texto preferido y realiza algunos cambios. Cuando guardes, tu aplicación se actualizará automáticamente y reflejará esos cambios — esto es posible gracias a [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

Si deseas forzar una recarga (por ejemplo, para reiniciar el estado de la app), puedes realizar una recarga completa:

- **Android**: Presiona la tecla <kbd>R</kbd> dos veces o selecciona **"Reload"** desde el **Menú de Desarrollador**, al que se accede con <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) o <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Presiona <kbd>R</kbd> en el Simulador de iOS.

## ¡Felicidades! 🎉

Has ejecutado y modificado con éxito tu aplicación de React Native. 🥳

### ¿Y ahora qué?

- Si deseas agregar este nuevo código de React Native a una aplicación existente, consulta la [guía de Integración](https://reactnative.dev/docs/integration-with-existing-apps).
- Si tienes curiosidad por aprender más sobre React Native, revisa la [documentación](https://reactnative.dev/docs/getting-started).

## Solución de problemas

Si tienes problemas para que los pasos anteriores funcionen, consulta la página de [Solución de problemas](https://reactnative.dev/docs/troubleshooting).

## Aprende más

Para aprender más sobre React Native, consulta los siguientes recursos:

- [Sitio web de React Native](https://reactnative.dev) - aprende más sobre React Native.  
- [Comenzando](https://reactnative.dev/docs/environment-setup) - una **visión general** de React Native y cómo configurar tu entorno.  
- [Aprende los conceptos básicos](https://reactnative.dev/docs/getting-started) - un **recorrido guiado** por los **fundamentos** de React Native.  
- [Blog](https://reactnative.dev/blog) - lee las últimas publicaciones del **blog oficial** de React Native.  
- [`@facebook/react-native`](https://github.com/facebook/react-native) - el **repositorio** Open Source de React Native en GitHub.
