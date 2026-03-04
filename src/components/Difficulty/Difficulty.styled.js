import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Label = styled.p`
  font-weight: 600;
  font-size: 16px;
`;

export const ButtonRow = styled.div`
  display: flex;
  gap: 8px;
`;

const Colours = {
  0: "#54b858ff",
  1: "#fda219ff",
  3: "#f73426ff",
};

export const DifficultyBtn = styled.button`
  padding: 5px 14px;
  border-radius: 20px;
  border: 1px solid #ddd;
  font-size: 14px;
  cursor: default;
  font-weight: 500;
  background: transparent;
  color: #999;

  ${({ $active, $level }) =>
    $active &&
    `
      background: ${Colours[$level]};
      color: white;
      border-color: ${Colours[$level]};
    `}
`;
