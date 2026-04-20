import React, { useEffect, useState } from "react";

const App = () => {
  const [drink, setDrink] = useState([]);
  const [openId, setOpenId] = useState(null); // 👈 toggle state

  useEffect(() => {
    async function fetchDrink() {
      const url =
        "https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita";

      const response = await fetch(url);
      const data = await response.json();

      setDrink(data.drinks);
    }

    fetchDrink();
  }, []);

  const toggleInfo = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="app">
      {drink.map((d) => (
        <div className={`main ${openId === d.idDrink ? "open" : ""}`} key={d.idDrink}>

          {/* IMAGE SECTION */}
          <div className="container1">
            <div className="DrinkImage">
              <img src={d.strDrinkThumb} alt="" className="img" />

              <h2>{d.strDrink}</h2>

              <button
                className="toggleBtn"
                onClick={() => toggleInfo(d.idDrink)}
              >
                {openId === d.idDrink ? "Hide Info" : "Show Info"}
              </button>
            </div>
          </div>

          {/* INFO SECTION */}
          <div className="container2">
            <div className="Drinkinfo">
              <h2>Type: {d.strAlcoholic}</h2>
              <p>Modified Date: {d.dateModified}</p>
              <p>Category: {d.strCategory}</p>
              <p>Instruction: {d.strInstructions}</p>
            </div>
          </div>

        </div>
      ))}
    </div>
  );
};

export default App;