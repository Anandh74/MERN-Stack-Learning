import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import FormExpense from "./components/FormExpense";
import ListExpense from "./components/ListExpense";
import DetailExpense from "./components/DetailExpense";

const App = () => {
  const [data, setData] = useState([]);

  // GET data
  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get("http://localhost:5000/api/data");
      setData(res.data.data);
    };
    fetchData();
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <FormExpense setData={setData} data={data} />
              <ListExpense data={data} />
            </>
          }
        />
        <Route
          path="/view/:id"
          element={<DetailExpense data={data} setData={setData} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;