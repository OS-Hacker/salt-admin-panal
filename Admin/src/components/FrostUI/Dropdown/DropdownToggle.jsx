import { useContext, useRef } from "react";
import { DropdownContext } from "./dropdownContext";
import { useOutsideClick } from "../../../hooks";

export const DropdownToggle = ({
  children,
  as: tag = "button",
  classNames,
}) => {
  const { isOpen, handleDropdown, handleKeyPress } =
    useContext(DropdownContext);

  const Tag = tag;
  const ref = useRef(null);

  const onClickOutside = () => {
    handleDropdown(false);
  };

  useOutsideClick(ref, onClickOutside);

  return (
    <Tag
      ref={ref}
      className={`${classNames || ""} ${isOpen ? "open" : ""}`}
      onClick={handleDropdown}
      onKeyDown={handleKeyPress}
    >
      {children}
    </Tag>
  );
};
