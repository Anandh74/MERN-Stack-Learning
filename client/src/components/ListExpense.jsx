import { useNavigate } from "react-router-dom";

const ListExpense = ({data}) => {

    const navigate = useNavigate();
    return(
        <ul>
           {data.map((item)=> (
            <li key={item.id}>
               <p>Name: {item.name}</p>
               <p>Amount: {item.amount}</p>
               <button onClick={() => navigate(`/view/${item.id}`)}>View</button>
            </li>
           ))}
        </ul>
    );
}

export default ListExpense;