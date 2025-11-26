import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { Text, TextClassContext } from "./text";

type ButtonBaseProps = {
	children: ReactNode;
	onPress?: () => void;
	className?: string;
};

type ButtonProps = ButtonBaseProps & {
	Icon?: ReactNode;
	textClassName?: string;
	fullWidth?: boolean;
};

const Button = ({
	children,
	Icon,
	onPress,
	className,
	textClassName,
	fullWidth,
}: ButtonProps) => {
	const widthClass = fullWidth ? "w-full" : undefined;

	return (
		<TextClassContext.Provider value="text-foreground">
			<View
				className={cn(
					"bg-red-500 rounded-3xl items-center justify-center",
					widthClass,
					className,
				)}
			>
				<Pressable
					onPress={onPress}
					className={cn(
						"flex-row gap-x-2 py-3.5 rounded-3xl items-center justify-center self-stretch ",
						widthClass,
					)}
				>
					<Text
						className={cn("pl-5 font-semibold", textClassName, !Icon && "pr-4")}
					>
						{children}
					</Text>
					{Icon && <View className={cn("pr-4")}>{Icon}</View>}
				</Pressable>
			</View>
		</TextClassContext.Provider>
	);
};

const IconButton = ({ children, onPress, className }: ButtonBaseProps) => {
	return (
		<Pressable
			onPress={onPress}
			className={cn(
				"rounded-full items-center justify-center bg-neutral-800 border border-neutral-600",
			)}
		>
			<View
				className={cn(
					"p-4 rounded-full items-center justify-center",
					className,
				)}
			>
				{children}
			</View>
		</Pressable>
	);
};

export { Button, IconButton };
