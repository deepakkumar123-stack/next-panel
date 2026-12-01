import { ReactNode } from "react";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  prefix?: string | ReactNode;
};

const Input = (prop: InputProps) => {
  const { type, placeholder } = prop;

  return (
    <input
      type={type}
      className="px-2 py-1 rounded-lg border-0 
      placeholder:text-neutral-500 bg-background  "
      placeholder={placeholder}
    />
  );
};
export default Input;
