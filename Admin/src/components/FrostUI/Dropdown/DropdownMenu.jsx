import { useContext } from "react";
import { DropdownContext } from "./dropdownContext";

export const DropdownMenu = ({
  children,
  as: tag = "div",
  classNames,
  placement,
}) => {
  const { isOpen, handleDropdown } = useContext(DropdownContext);

  const Tag = tag;

  const placeAt =
    placement === "start" ? "start-0" : placement === "end" ? "end-0" : "";

  return (
    <Tag
      className={`${classNames || ""} ${placeAt} ${
        isOpen ? "open " : "hidden "
      }`}
      onClick={handleDropdown}
    >
      {children}
    </Tag>
  );
};
