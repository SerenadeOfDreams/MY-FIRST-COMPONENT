import "./App.css";
import Affogato from "./assets/affogato.webp";
import CaffeMocha from "./assets/caffe-mocha.webp";
import IcedCaramel from "./assets/iced-caramel.webp";
import SparklingEspresso from "./assets/sparkling-espresso.webp";
import VanillaLatte from "./assets/vanilla-latte.webp";
import { Coffee } from "./components/Coffee";
import { Recipe } from "./components/Recipe";

function App() {
  return (
    <div>
      {/* <Profile />
      <Profile /> */}
      {/* <List /> */}
      <h1 className="title">Receitas Starbucks</h1>
      <div className="recipe-list">
        <Recipe onClick={() => alert("Iced Caramel Macchiato")}>
          <Coffee
            imgSrc={IcedCaramel}
            imgAlt={"Iced Caramel Macchiato"}
            coffee={{
              recipeComment: "RICO COM NOTAS DE BAUNILHA",
              recipeTitle: "Iced Caramel Macchiato",
              recipeTime: 3,
            }}
          />
        </Recipe>
        <Recipe onClick={() => alert("Affogato")}>
          <Coffee
            imgSrc={Affogato}
            imgAlt={"Affogato"}
            coffee={{
              recipeComment: "IMPACTANTE E CREMOSO",
              recipeTitle: "Affogato",
              recipeTime: 5,
            }}
          />
        </Recipe>
        <Recipe onClick={() => alert("Caffè Mocha")}>
          <Coffee
            imgSrc={CaffeMocha}
            imgAlt={"Caffè Mocha"}
            coffee={{
              recipeComment: "UM CLÁSSICO STARBUCKS",
              recipeTitle: "Caffè Mocha",
              recipeTime: 3,
            }}
          />
        </Recipe>
        <Recipe onClick={() => alert("Sparkling Mint Espresso")}>
          <Coffee
            imgSrc={SparklingEspresso}
            imgAlt={"Sparkling Mint Espresso"}
            coffee={{
              recipeComment: "ENCORPADO E REFRESCANTE",
              recipeTitle: "Sparkling Mint Espresso",
              recipeTime: 3,
            }}
          />
        </Recipe>
        <Recipe onClick={() => alert("Vanilla Latte")}>
          <Coffee
            imgSrc={VanillaLatte}
            imgAlt={"Vanilla Latte"}
            coffee={{
              recipeComment: "UM CLASSICO COM UM TOQUE ESPECIAL",
              recipeTitle: "Vanilla Latte",
              recipeTime: 3,
            }}
          />
        </Recipe>
      </div>
    </div>
  );
}

export default App;
