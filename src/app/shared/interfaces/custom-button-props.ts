export interface CustomButtonProps {
  color: ButtonColors;
  clickFn: () => void;
  withLoader?: boolean;
  svgIcon?: string;
}

type ButtonColors = 'primary' | 'accent' | 'save';
