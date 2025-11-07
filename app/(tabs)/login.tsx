import { Button, TextInput, View, Text } from "react-native";


export default function LoginPage() {
    return <View>
        <Text>Login Page</Text>
        <TextInput placeholder="Username" />
        <TextInput placeholder="Password" secureTextEntry />
        <Button title="Login" onPress={() => {}} />
    </View>;
}