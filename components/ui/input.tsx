import { cn } from "@/lib/utils";
import type { Ref } from "react";
import { TextInput, type TextInputProps, View } from "react-native";

type InputProps = TextInputProps & {
	className?: string;
	ref?: Ref<TextInput>;
};

function Input({ className, ref, ...props }: InputProps) {
	return (
		<View className="px-4 bg-neutral-800 border border-neutral-600 rounded-3xl">
			<TextInput
				ref={ref}
				className={cn("text-base text-foreground rounded-3xl py-4", className)}
				{...props}
			/>
		</View>
	);
}

export { Input };
