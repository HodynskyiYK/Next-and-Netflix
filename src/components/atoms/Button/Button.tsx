import "./Button.scss";

interface ButtonProps {
  variant: "primary" | "secondary";
  children?: React.ReactNode;
}

export const Button = ({ variant, children }: ButtonProps) => {
  return <button className={`btn btn-${variant}`}>{children}</button>;
};
