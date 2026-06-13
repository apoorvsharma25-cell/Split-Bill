import { useState } from 'react';

function SplitForm({ selectedFriend, addFriend, setAddFriend, setSelectedFriend }) {
    const [bill, setBill] = useState("");
    const [myExpense, setMyExpense] = useState("");
    const [option, setOption] = useState("me");
    const friendObj = addFriend.find(friend => friend.id === selectedFriend);
    const { name } = friendObj;
    const remainingAmount = Number(bill) - Number(myExpense);

    function handleSplitButtonClick(e) {
        e.preventDefault();
        if (option === "me") {
            setAddFriend(curr => curr.map(ele => ele.id === selectedFriend ? { ...ele, balance: ele.balance + remainingAmount } : ele))
        }
        else {
            setAddFriend(curr => curr.map(ele => ele.id === selectedFriend ? { ...ele, balance: ele.balance - myExpense } : ele))
        }

        setMyExpense("");
        setBill("");
        setOption("me");
        setSelectedFriend(null);
    }
    return (
        <form className="form-split-bill">
            <h2>Split the bill with {name}</h2>
            <label>💸Bill Value:</label>
            <input type="text" value={bill} onChange={(e) => setBill(e.target.value)} />
            <label>💵Your Expense:</label>
            <input type="text" value={myExpense} onChange={(e) => setMyExpense(e.target.value)} />
            <label>{name} Expense:</label>
            <input type="text" value={
                remainingAmount <= 0 && myExpense !== bill
                    ? "Invalid Amount"
                    : remainingAmount > 0 ? remainingAmount : ""
            } disabled />
            <label>Who is paying the bill?</label>
            <select value={option} onChange={(e) => setOption(e.target.value)}>
                <option value="me">You</option>
                <option value={`${name}`}>{name}</option>
            </select>
            <button className="button" onClick={handleSplitButtonClick}>Split bill</button>
        </form>
    )
}

export default SplitForm;