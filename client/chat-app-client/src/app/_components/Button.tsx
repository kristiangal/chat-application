type ButtonProps = {
  onClick?: () => void;
  onClickEvent?: (e: React.MouseEvent) => void;
  type?: ButtonTypes;
  children: React.ReactNode;
};

export enum ButtonTypes {
  SUBMIT = "submit",
  BUTTON = "button",
}

const Button = ({
  onClick,
  onClickEvent,
  children,
  type = ButtonTypes.BUTTON,
}: ButtonProps) => {
  return (
    <button
      className="bg-blue-400 px-3 py-1 rounded-xl hover:bg-blue-500"
      type={type}
      onClick={onClickEvent || (() => onClick?.())}
    >
      {children}
    </button>
  );
};

export default Button;
