import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ThirdPage = () => {
  const { id } = useParams()
  console.log(id);
  var api = "https://6888b980adf0e59551bb21d8.mockapi.io/learnIT/ToDo";
  const [data, setData] = useState([])


  async function get() {
    try {
      const { data } = await axios.get(`${api}/${id}`);
      setData(data);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    get()
  }, [id])

  return (
    <div>
      <h1>{data.name}</h1>
      <h1>{data.age}</h1>
    </div>
  )
}

export default ThirdPage
