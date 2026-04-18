import { useState } from "react";
import axios from "axios";

const ExpenseForm = ({ data, setData }) => {
  const [form, setForm] = useState({
    name: "",
    amount: ""
  });

  const [loading, setLoading] = useState(false);

  // handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.amount) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post("http://localhost:5000/api/data",form);
      // update parent state
      setData([...data, res.data.data]);
      setForm({
        name: "",
        amount: ""
      });
    } 
    catch (err) {
      console.error(err);
      alert("Something went wrong");
    } 
    finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Expense Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="amount"
          placeholder="Enter amount"
          value={form.amount}
          onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}

export default ExpenseForm;