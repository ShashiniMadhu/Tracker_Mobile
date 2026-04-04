import {Text} from 'react-native'
import {styled} from "nativewind";
import { SafeAreaView as RNSafeareaView} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeareaView);

const subscriptions = () => {
    return(
        <SafeAreaView className="flex-1 p-5 bg-background">
            <Text>Subscriptions</Text>
        </SafeAreaView>
    )
}
export default subscriptions;