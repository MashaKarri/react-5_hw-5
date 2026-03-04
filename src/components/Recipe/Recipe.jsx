import {
  Card,
  RecipeImage,
  CardBody,
  Title,
  InfoRow,
} from "./Recipe.styled.js";
import { GiAlarmClock } from "react-icons/gi";
import { TbChartPie } from "react-icons/tb";
import { HiOutlineChartBar } from "react-icons/hi";
import PropTypes from "prop-types";
import { RecipeInfo } from "../RecipeInfo/RecipeInfo";
import { Difficulty } from "../Difficulty/Difficulty.jsx";

const difficultyMap = { Easy: 0, Medium: 1, Hard: 3 };

export const Recipe = ({ recipe }) => {
  const { title, image, time, servings, calories, difficulty } = recipe;

  return (
    <Card $isHard={difficulty === "Hard"}>
      <RecipeImage src={image} alt={title} />
      <CardBody>
        <Title>{title}</Title>
        <InfoRow>
          <RecipeInfo icon={GiAlarmClock} text={`${time} min`} />
          <RecipeInfo icon={TbChartPie} text={`${servings} servings`} />
          <RecipeInfo icon={HiOutlineChartBar} text={`${calories} calories`} />
        </InfoRow>
        <Difficulty difficulty={difficultyMap[difficulty]} />
      </CardBody>
    </Card>
  );
};

Recipe.propTypes = {
  recipe: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    time: PropTypes.number.isRequired,
    servings: PropTypes.number.isRequired,
    calories: PropTypes.number.isRequired,
    difficulty: PropTypes.string.isRequired,
  }).isRequired,
};
