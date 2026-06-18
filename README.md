# MY-FIRST-COMPONENT

Prazer. Me chamo Arthur e esse é o repositório do primeiro componente que fiz usando React + Vite + JavaScript. A estrutura e a utilização do componente foram ensinadas no curso Propriedades em React da plataforma [Dio.me](https://www.dio.me/), onde foi ensinada a componentização de objetos no html.

No projeto, é feita uma "réplica" da homePage do site [Starbucks at home](https://www.starbucksathome.com/br/receitas), que ensina a preparar bebidas da marca em casa.

Isso foi feito somente a caráter de aprendizado e não tem nada relacionado com a marca Starbucks.

Foram utilizadas fotos das bebidas Affogato, Caffè Mocha, Iced Caramel Macchiato, Sparkling Mint Espresso e Vanilla Latte. Todas foram extraídas da homePage do site, novamente a caráter de aprendizado.

## Componentização

Para fazer a componentização, foram criados os arquivos Coffee (será referido como Coffee), coffee (será referido como coffee) e `Recipe.jsx` (será referido como Recipe).

- Coffee contém a estrutura do componente principal:
  - A imagem da bebida pronta;
  - O texto chamativo;
  - O nome da bebida;
  - O tempo de preparo da bebida.
- coffee contém a constante das propriedades de Coffee;
- Recipe é o card da bebida. Ela utiliza Coffee e tem o botão de "Ver receita".

A constante `CoffeeProps` em coffee transforma as propriedades de `recipeTitle`, `recipeComment` e `recipeTime` no objeto `coffee`. Este objeto é usado junto das propriedades `imgSrc`, `imgAlt` e `imgSize` em Coffee.

- `imgSrc` é passado na propriedade `src` da tag `<img/>` para passar o local da imagem utilizada pelo componente;
- `imgAlt` é passado na propriedade `alt` da tag `<img/>` para passar o texto alternativo da imagem;
- `imgSize` é passado na propriedade opcional `width` da tag `<img/>` para passar a largura da imagem. Caso não seja usada, ela é passada por padrão em 230px no componente Coffee mas pode ser definida em outros valores na utilização. Isso é explicado mais abaixo;
- `recipeComment` é passada dentro da primeira tag `<p/>` do html de Coffee para passar o texto chamativo da bebida;
- `recipeTitle` é passada dentro da tag `<h2/>` do html de Coffee para passar o nome da bebida;
- `recipeTime` é passada dentro da segunda tag `<p/>` do html de Coffee para passar o valor númerico de tempo de preparo da bebida.
  Para utilizar essas três propriedades finais, é preciso chamar elas ra propriedade `coffee` (ex: {coffee.recipeTime}) pois estão dentro do objeto `coffee`.

Recipe tem as propriedades `children` e `onClick`.

- `children`, nesse context, recebe o componente Coffee na chamada de Recipe (pode receber outros componentes ou objetos pois é definido pelo que recebe).
- `onClick` vem da arrow function onClick() que vem da constante `Props` dentro de Recipe. `onClick` foi feita para receber eventos click e é chamada na propriedade `onClick` da tag `button` em Recipe.

## Utilização dos componentes

Os componentes Recipe e Coffee são utilizados da seguinte forma:

```
<Recipe onClick={() => evento click do botão}>
    <Coffee
      imgSrc={caminho da imagem no projeto ou servidor ou link da imagem na internet}
      imgAlt={"texto entre aspas descrevendo a imagem para quando a imagem não carrega"}
      imgSize={valor númerico não obrigatório}
      coffee={{
        recipeComment: "texto desejado entre aspas",
        recipeTitle: "nome desejado entre aspas",
        recipeTime: valor numérico
      }}
    />
<Recipe/>
```
