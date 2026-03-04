import { GlobalStyle, Grid } from "./App.styled.js";
import recipes from "./data/recipes.json";
import { Recipe } from "./components/Recipe/Recipe.jsx";

function App() {
  return (
    <>
      <GlobalStyle />
      <Grid>
        {recipes.map((recipe) => (
          <Recipe key={recipe.id} recipe={recipe} />
        ))}
      </Grid>
    </>
  );
}

export default App;
