import { IconButton } from "@/components/ui/button";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import type { ReactNode } from "react";
import { View } from "react-native";
import { useUniwind } from "uniwind";
import { Text } from "./ui/text";

type AuthScreenProps = {
	header: string;
	subtext?: string;
	children: ReactNode;
	footer?: ReactNode;
};

function AuthScreen(props: AuthScreenProps) {
	const { theme } = useUniwind();
	const iconColor = theme === "dark" ? "#fff" : "#000";
	return (
		<View className="flex-1 bg-background py-16 px-6">
			<View className="flex-row">
				<IconButton
					onPress={() => {
						router.back();
					}}
				>
					<Ionicons name="arrow-back" size={20} color={iconColor} />
				</IconButton>
			</View>
			<View className="justify-center items-center pb-8 gap-y-2">
				<Text className="font-semibold text-white text-2xl">
					{props.header}
				</Text>
				{props.subtext && (
					<Text className="text-base text-center max-w-[90%] text-neutral-400">
						{props.subtext}
					</Text>
				)}
			</View>
			<View className="flex-1 justify-between">
				{props.children}
				{props.footer && props.footer}
			</View>
		</View>
	);
}

export { AuthScreen };
