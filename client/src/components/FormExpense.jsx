import axios from "axios";
import { useState } from "react";

const FormExpense = ({data, setData}) => {

    const [form, setForm] = useState({
        name: "",
        amount: ""
    })
    const handleChange = (e) => {
        setForm({
            ...form, [e.target.name]: e.target.value
        })
    }
    const handleSubmit = async(e) => {
        e.preventDefault();

        if (!form.name || !form.amount) {
            alert("Please enter all fields");
            return;
        }

        try {
            const response = await axios.post("http://localhost:5000/api/data",form);
            setData([...data, response.data.data]);
            setForm({
                name: "",
                amount: ""
            })
        }
        catch(err){
            console.error(err);
        }
    }
    return (
        <>
            <h2>Expense Form</h2>

            <form onClick={handleSubmit}>
                <input type="text" name="name" placeholder="Enter Name" value={form.name} onChange={handleChange} />
                <input type="text" name="amount" placeholder="Enter Amount" value={form.amount} onChange={handleChange} />
                <button type="submit">Submit</button>
            </form>

        </>


    );
}

export default FormExpense;