import {Text} from 'react-native'
import {styled} from "nativewind";
import { SafeAreaView as RNSafeareaView} from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeareaView);

const insights = () => {
    return(
        <SafeAreaView className="flex-1 p-5 bg-background">
            <Text>insights</Text>
        </SafeAreaView>
    )
}
export default insights;