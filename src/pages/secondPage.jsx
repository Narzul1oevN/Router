import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Second = () => {
  const [data, setData] = useState([]);
  var api = "https://6888b980adf0e59551bb21d8.mockapi.io/learnIT/ToDo";

  async function GetData() {
    try {
      const response = await fetch(api);
      const data = await response.json();
      setData(data);
      console.log(data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    GetData();
  }, []);

  return (
    <div>
      {data.map((element) => {
        return (
          <Link key={element.id} to={`/singe/${element.id}`}>
            <div>
              <h1>{element.name}</h1>
              <h1>{element.age}</h1>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Second;
