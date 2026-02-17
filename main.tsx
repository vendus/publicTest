import { IonButton } from '@ionic/react';
import type { CSSProperties } from 'react';

import './Button.scss';
interface ButtonProps {
    type?: 'danger' | 'dark' | 'light' | 'medium' | 'primary' | 'secondary' | 'success' | 'tertiary' | 'warning' | undefined;
    disabled?: boolean;
    icon?: any;
    text?: string;
    iconPosition?: 'left' | 'right' | 'none';
    onClick?: () => void;
    fill?: 'outline' | 'clear' | 'solid' | 'default' | undefined;
    expand?: 'full' | 'block';
    id?: string;
    className?: string;
    children?: any;
    innerClassName?: string;
    dataTest?: string;
    style?: CSSProperties;
}

const Button: React.FC<ButtonProps> = ({
    disabled = false,
    iconPosition = 'none',
    icon = null,
    text = '',
    onClick = () => null,
    fill = 'solid',
    expand = undefined,
    type = 'primary',
    id = '',
    dataTest = '',
    className,
    innerClassName,
    children,
    style,
}: ButtonProps) => {
    let leftSide: any = <></>;
    let rightSide: any = <></>;

    if (iconPosition === 'left') {
        leftSide = icon;
    }
    if (iconPosition === 'right') {
        rightSide = icon;
    }
    return (
        <IonButton
            data-test={dataTest}
            disabled={disabled}
            onClick={() => onClick()}
            fill={fill}
            expand={expand}
            color={type}
            id={id}
            className={className}
            style={style}
        >
            <div>{leftSide}</div>
            <div className={`${iconPosition === 'none' ? '' : iconPosition === 'left' ? 'pl-2' : 'pr-2'} ${innerClassName}`}>
                {text || children}
            </div>
            <div>{rightSide}</div>
        </IonButton>
    );
};

export default Button;