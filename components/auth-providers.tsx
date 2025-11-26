import { IconButton } from "@/components/ui/button";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { View } from "react-native";
import { useUniwind } from "uniwind";
import { Text } from "./ui/text";

function AuthProviders() {
	const { theme } = useUniwind();
	const iconColor = theme === "dark" ? "#fff" : "#000";
	return (
		<View className="flex-col gap-y-4">
			<View className="flex-row items-center gap-x-4">
				<View className="flex-1 h-0.5 bg-neutral-300 dark:bg-neutral-800" />
				<Text className="text-sm text-white">Or Login with</Text>
				<View className="flex-1 h-0.5 bg-neutral-300 dark:bg-neutral-800" />
			</View>
			<View className="flex-row justify-center items-center gap-x-4">
				<IconButton className="w-24 h-14 rounded-xl">
					<FontAwesome name="facebook-f" size={24} color={iconColor} />
				</IconButton>
				<IconButton className="w-24 h-14 rounded-xl">
					<FontAwesome name="google" size={24} color={iconColor} />
				</IconButton>
				<IconButton className="w-24 h-14 rounded-xl">
					<FontAwesome name="apple" size={24} color={iconColor} />
				</IconButton>
			</View>
		</View>
	);
}

export { AuthProviders };
