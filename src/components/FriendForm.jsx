function FriendForm({ addFriendText, setAddFriendText, setAddFriend, setIsFriendButtonOpen, setSelectedFriend }) {
    function handleFriendAdd(e) {
        e.preventDefault();
        const newObj = {
            id: Date.now(),
            name: addFriendText,
            image: `https://i.pravatar.cc/48?u=${Date.now()}`,
            balance: 0
        }

        setAddFriend(currArray => [...currArray, newObj]);
        setAddFriendText("");
        setIsFriendButtonOpen(curr => !curr);
        setSelectedFriend(null);

    }
    return (
        <form className="form-add-friend">
            <label>👯 Name:</label>
            <input type="text" value={addFriendText} onChange={(e) => setAddFriendText(e.target.value)} />
            <label>🌅 Image Url</label>
            <input type="text" value="https://i.pravatar.cc/48?u=" />
            <button className="button" onClick={handleFriendAdd}>Add</button>
        </ form>
    )
}

export default FriendForm;