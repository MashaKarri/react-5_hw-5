import styled from "styled-components";

export const Card = styled.div`
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-4px);
  }

  ${({ $isHard }) =>
    $isHard &&
    `
      border: 1px solid #f73426ff;
    `}
`;

export const RecipeImage = styled.img`
  width: 100%;
  height: 280px;
  object-fit: cover;
  display: block;
`;

export const CardBody = styled.div`
  padding: 14px 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

export const Title = styled.h3`
  font-size: 17px;
  font-weight: 700;
  text-align: center;
`;

export const InfoRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f5f5f5;
  border-radius: 30px;
  padding: 8px 12px;
  font-size: 12px;
  color: #555;
  gap: 8px;
`;
