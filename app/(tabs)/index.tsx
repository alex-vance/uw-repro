import { AuthProviders } from "@/components/auth-providers";
import { AuthScreen } from "@/components/auth-screen";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Text } from "@/components/ui/text";
import { View } from "react-native";

function Footer() {
	return (
		<View className="gap-y-16">
			<AuthProviders />
			<View className="flex-row justify-center items-center gap-x-1">
				<Text className="text-sm text-white">Don&apos;t have an account?</Text>
				<Text className="text-red-500 font-semibold text-sm" onPress={() => {}}>
					Register Now!
				</Text>
			</View>
		</View>
	);
}

export default function LoginScreen() {
	const submit = () => {
		console.log("log in!");
	};

	return (
		<AuthScreen header="Welcome Back!" footer={<Footer />}>
			<View className="gap-y-2 pb-8">
				<Input placeholder="Enter your email..." />
				<PasswordInput placeholder="Enter your password..." />
				<Text
					className="text-sm text-secondary-foreground text-right"
					onPress={() => {}}
				>
					Forgot Password?
				</Text>
				<Button
					textClassName="text-white"
					className="text-base h-14 mt-2"
					fullWidth
					onPress={submit}
				>
					Log In
				</Button>
			</View>
		</AuthScreen>
	);
}
