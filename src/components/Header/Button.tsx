import React  from 'react';
import { type ReactNode } from 'react';


type ButtonProps = {
  children?: ReactNode;
  ikon?: ReactNode;
  title?: string;
  className?: string;
  action?:()=>void;
  active?: boolean;
}

function Button({ ikon, children, className, title, action,active}: ButtonProps) {
  return (
    <div className={"inline-block"}> 
      <button 
        onClick={action} 
        className={`flex items-center gap-1 ${className} ${active ? "text-custom-blue" : "text-gray-500"}`}
      > 
        {children}
        {title && <span>{title}</span>}
        {ikon && <span>{ikon}</span>}
      </button>
    </div>
  );
}

export default Button