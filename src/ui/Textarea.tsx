import React, { useRef, useState } from "react";

export interface TextareaInputType {
  value: string;
  onChange: React.Dispatch<React.SetStateAction<string>>;
  id: string;
  placeholder: string;
}

const Textarea = ({ value, onChange, id, placeholder }: TextareaInputType) => {
  const [inputFocused, setInputFocused] = useState<boolean>(false);
  const messageTextAreaRef = useRef<HTMLTextAreaElement>(null);

  const handleInputFocus = () => {
    setInputFocused(
      (document.activeElement && document.activeElement.id === id) ||
        value.length !== 0
        ? true
        : false
    );
  };

  const handleMessageInput = (
    x: React.ChangeEvent<HTMLTextAreaElement>
  ): void => {
    if (messageTextAreaRef.current) {
      messageTextAreaRef.current.style.height = "100px";
      messageTextAreaRef.current.style.height = `${messageTextAreaRef.current.scrollHeight}px`;
    }
    onChange(x.target.value);
  };

  return (
    <div className="w-full h-fit bg-gray-200 flex flex-col shadow-[0px_-2px_0px_0px] shadow-gray-400 rounded-2xl pl-3 py-2">
      <label
        className={`cursor-text select-none transition-all duration-100 ease-in ${
          inputFocused
            ? "text-[15px] h-fit text-gray-400"
            : "h-full text-gray-600"
        }`}
        htmlFor="id"
      >
        {placeholder}
      </label>
      <textarea
        className={`w-full h-[100px] focus:outline-none resize-none overflow-hidden pr-3 text-black font-funnel-sans ${
          inputFocused ? "opacity-100" : "opacity-0"
        }`}
        value={value}
        onChange={(x) => handleMessageInput(x)}
        id={id}
        ref={messageTextAreaRef}
        onFocus={() => handleInputFocus()}
        onBlur={() => handleInputFocus()}
        required
      ></textarea>
    </div>
  );
};

export default Textarea;
