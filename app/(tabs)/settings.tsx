import {Text} from 'react-native'
import {styled} from "nativewind";
import { SafeAreaView as RNSafeareaView} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeareaView);

const settings = () => {
    return(
        <SafeAreaView className="flex-1 p-5 bg-background">
            <Text>Settings</Text>
        </SafeAreaView>
    )
}
export default settings;