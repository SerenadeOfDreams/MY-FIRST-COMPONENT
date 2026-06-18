// import { CoffeeProps } from "../interfaces/coffee";

// export function Recipe({ imgSrc, imgAlt, coffee } = CoffeeProps) {
//   return (
//     <>
//       <div className="card">
//         {/* <Coffee imgSrc={imgSrc} imgAlt={imgAlt} coffee={coffee} /> */}
//         <button className="button">Ver receita</button>
//       </div>
//     </>
//   );
// }

const Props = {
  onClick: () => {},
};

export function Recipe({ children, onClick } = Props) {
  function handleClick() {
    onClick();
  }
  return (
    <>
      <div className="card">
        {/* <Coffee imgSrc={imgSrc} imgAlt={imgAlt} coffee={coffee} /> */}
        {children}
        <button onClick={handleClick} className="button">
          Ver receita
        </button>
      </div>
    </>
  );
}
