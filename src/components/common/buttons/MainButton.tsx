interface ButtonProps {
  text: string;
  className?: string;
}

export default function MainButton({ text, className }: ButtonProps) {
  return (
    <button
      className={`
        btn-shadow px-4 py-3 rounded-xl font-medium transition border-2 border-lightBlack cursor-pointer 
        ${className}
      `}
    >
      {text}
    </button>
  );
}
