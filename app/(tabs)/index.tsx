import { Text, View } from "react-native";
import {Link} from "expo-router";

export default function Index() {
    return (
        <View className="flex-1 items-center justify-center bg-background">
            <Text className="text-xl font-bold text-green-500">
                Welcome to Nativewind!
            </Text>

            <Link
                href="/onboarding"
                className="mt-4 bg-black p-4 rounded text-white text-center"
            >
                Go to onboarding
            </Link>
            <Link
                href="/(auth)/sign-in"
                className="mt-4 bg-black p-4 rounded text-white text-center"
            >
                Go to Sign In
            </Link>
            <Link
                href="/(auth)/sign-up"
                className="mt-4 bg-black p-4 rounded text-white text-center"
            >
                Go to Sign Up
            </Link>
            <Link href="/app/subscriptions/spotify">Spotify Subcription</Link>
            <Link
                href={{
                    pathname: "/subscriptions/[id]",
                    params:{ id:"claude"},
                }}
            >
                Claude max subscription
            </Link>
        </View>
    );
}
