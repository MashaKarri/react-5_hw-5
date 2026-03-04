import { InfoItem } from "./RecipeInfo.styled";
import PropTypes from "prop-types";

export const RecipeInfo = ({ text, icon: Icon }) => {
  return (
    <InfoItem>
      <Icon />
      {text}
    </InfoItem>
  );
};

RecipeInfo.propTypes = {
  text: PropTypes.string.isRequired,
  icon: PropTypes.elementType.isRequired,
};
