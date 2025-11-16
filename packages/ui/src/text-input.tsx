import { forwardRef } from "react";

interface TextInputProps {
  placeholder: string;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ placeholder }, ref) => {
    return (
      <input
        style={{ padding: "5px" }}
        type="text"
        placeholder={placeholder}
        ref={ref}
      />
    );
  }
);

TextInput.displayName = "TextInput";
