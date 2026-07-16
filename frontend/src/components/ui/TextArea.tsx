import { TextareaHTMLAttributes } from "react";

type TextAreaProps = TextareaHTMLAttributes<HTMLTextAreaElement>;

export default function TextArea(props: TextAreaProps) {
  return (
    <textarea
      className="
        w-full
        rounded-xl
        border
        border-slate-700
        bg-slate-900
        p-4
        text-white
        outline-none
        focus:border-blue-500
        resize-none
      "
      rows={8}
      {...props}
    />
  );
}