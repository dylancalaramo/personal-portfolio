import { useState } from "react";
import type { TextareaInputType } from "./Textarea";

interface TextInputType extends TextareaInputType {
  type?: string;
}

const TextInput = ({
  value,
  onChange,
  id,
  placeholder,
  type = "text",
}: TextInputType) => {
  const [inputFocused, setInputFocused] = useState<boolean>(false);

  const handleInputFocus = () => {
    setInputFocused(
      (document.activeElement && document.activeElement.id === id) ||
        value.length !== 0
        ? true
        : false
    );
  };

  return (
    <div className="w-full h-[70px] bg-gray-200 flex flex-col justify-center shadow-[0px_-2px_0px_0px] shadow-gray-400 rounded-2xl pl-3">
      <label
        className={`cursor-text select-none transition-all duration-100 ease-in flex items-center ${
          inputFocused
            ? "text-[15px] text-gray-400 h-fit"
            : "text-gray-600 h-full"
        }`}
        htmlFor={id}
      >
        <span>{placeholder}</span>
      </label>
      <input
        className={`w-full focus:outline-none transition-all duration-300 ease-in text-black font-funnel-sans ${
          inputFocused ? "h-[30px] opacity-100" : "h-0 opacity-0"
        }`}
        type={type}
        value={value}
        onChange={(x) => onChange(x.target.value)}
        id={id}
        onFocus={() => handleInputFocus()}
        onBlur={() => handleInputFocus()}
        spellCheck="false"
        required
        autoComplete="off"
      ></input>
    </div>
  );
};

export default TextInput;
