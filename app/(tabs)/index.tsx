import { Text} from "react-native";
import {Link} from "expo-router";
import {styled} from "nativewind";
import { SafeAreaView as RNSafeareaView} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeareaView);

export default function Index() {
    return (
        <SafeAreaView className="flex-1 p-5 bg-background">
            <Text className="text-7xl font-bold">
                Home
            </Text>
            <Text className="text-7xl font-sans-extrabold">
                Home
            </Text>

            <Link
                href="/onboarding"
                className="mt-4 bg-black p-4 font-sans-bold rounded text-white text-center"
            >
                Go to onboarding
            </Link>
            <Link
                href="/(auth)/sign-in"
                className="mt-4 bg-black p-4 font-sans-bold rounded text-white text-center"
            >
                Go to Sign In
            </Link>
            <Link
                href="/(auth)/sign-up"
                className="mt-4 bg-black p-4 font-sans-bold rounded text-white text-center"
            >
                Go to Sign Up
            </Link>
    
        </SafeAreaView>
    );
}
