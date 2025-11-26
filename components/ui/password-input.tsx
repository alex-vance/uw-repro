import Feather from "@expo/vector-icons/Feather";
import { useState } from "react";
import { TextInput, type TextInputProps, View } from "react-native";
import { useUniwind } from "uniwind";

function PasswordInput(props: TextInputProps) {
	const [hidePassword, setHidePassowrd] = useState(true);
	const { theme } = useUniwind();
	const iconColor = theme === "dark" ? "#fff" : "#000";
	return (
		
			<View className="flex-row items-center justify-between px-4 bg-neutral-800 border border-neutral-600 rounded-3xl">
				<TextInput
					secureTextEntry={hidePassword}
					className="text-base text-white flex-1 pr-4 py-4"
					{...props}
				/>
				<Feather
					name={hidePassword ? "eye" : "eye-off"}
					size={24}
					color={iconColor}
					onPress={() => {
						setHidePassowrd(!hidePassword);
					}}
				/>
			</View>
		
	);
}

export { PasswordInput };
