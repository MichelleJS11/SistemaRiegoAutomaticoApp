import { ReactNode } from "react";
import { StyleProp, ViewStyle, TextStyle, View, Text, Image } from "react-native";
import { HeaderStyles } from "../Styles/StyleSheets";

export function Header({ title }: { title: string }) {
    return (
        <View style={HeaderStyles.Header}>
            <Image style={HeaderStyles.HeaderImage} source={require('../Assets/icon.png')} />
            <Text style={HeaderStyles.HeaderText}>
                {title}
            </Text>
        </View>
    )
}