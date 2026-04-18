import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const DetailExpense = ({ data, setData }) => {

    const { id } = useParams();
    const navigate = useNavigate();
    const item = data.find(
        (d) => String(d.id) === id
    );
    if (!item) return <p>Item not found</p>;

    const [isEditing, setIsEditing] = useState(false);

    const [editData, setEditData] = useState({
        name: item?.name,
        amount: item?.amount
    });

    const handleSave = async () => {
        const res = await axios.put(
            `http://localhost:5000/api/data/${id}`,
            editData
        );

        const updated = data.map((d) =>
            String(d.id) === id ? res.data.data : d
        );

        setData(updated);
        console.log(updated);
        setIsEditing(false);
    };

    const handleDelete = async () => {
        await axios.delete(`http://localhost:5000/api/data/${id}`);

        const updated = data.filter((d) => String(d.id) !== id);
        setData(updated);
        console.log(updated);
        navigate("/");
    };

    return (
        <>
            <h1 style={{ marginBottom: "5%" }}>
                Expense Detail
            </h1>
            {isEditing ? (
                <>
                    <input type="text" value={editData.name} onChange={(e) => setEditData({ ...editData, name: e.target.value })} />
                    <input type="text" value={editData.amount} onChange={(e) => setEditData({ ...editData, amount: e.target.value })} />
                    <button onClick={handleSave}>Save</button>
                    <button onClick={() => setIsEditing(false)}>Cancel</button>

                </>
            ) : (
                <>
                    <div style={{
                        display: "flex",
                        justifyContent: "space-around"
                    }}>
                        <p>Name: {item.name}</p>
                        <p>Amount: {item.amount}</p>
                    </div>
                    <button onClick={() => setIsEditing(true)}>Edit</button>
                    <button onClick={handleDelete}>Delete</button>
                    <button onClick={() => navigate("/")}>Go Back</button>
                </>
            )}
        </>
    )
}

export default DetailExpense;


