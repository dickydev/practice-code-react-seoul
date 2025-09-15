import React from "react";

const Button = ({ children, width }) => {
  return (
    <button className={`bg-amber-600 w-[${width}] cursor-pointer`}>
      {children}
    </button>
  );
};

export default Button;
