import { CoffeeProps } from "../interfaces/coffee";

export function Coffee({
  imgSrc,
  imgAlt,
  imgSize = 230,
  coffee,
} = CoffeeProps) {
  return (
    <>
      <div className="coffee">
        <img src={imgSrc} alt={imgAlt} width={imgSize} />
        <p className="recipe-comment">{coffee.recipeComment}</p>
        <h2 className="recipe-title">{coffee.recipeTitle}</h2>
        <p className="recipe-comment">
          Tempo de preparo: <b>{coffee.recipeTime}</b> Mins
        </p>
      </div>
    </>
  );
}
