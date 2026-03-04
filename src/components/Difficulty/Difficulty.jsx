import { Wrapper, Label, ButtonRow, DifficultyBtn } from "./Difficulty.styled";
import PropTypes from "prop-types";

const levels = [
  { label: "Easy", value: 0 },
  { label: "Medium", value: 1 },
  { label: "Hard", value: 3 },
];

export const Difficulty = ({ difficulty }) => {
  return (
    <Wrapper>
      <Label>Difficulty</Label>
      <ButtonRow>
        {levels.map(({ label, value }) => (
          <DifficultyBtn
            key={label}
            $active={difficulty === value}
            $level={value}
          >
            {label}
          </DifficultyBtn>
        ))}
      </ButtonRow>
    </Wrapper>
  );
};

Difficulty.propTypes = {
  difficulty: PropTypes.oneOf([0, 1, 3]).isRequired,
};
