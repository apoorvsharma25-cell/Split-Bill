import { useState } from 'react';
import FriendForm from './FriendForm.jsx';
import SplitForm from './SplitForm.jsx';

const initialFriends = [
    {
        id: 118836,
        name: "Clark",
        image: "https://i.pravatar.cc/48?u=118836",
        balance: -7,
    },
    {
        id: 933372,
        name: "Sarah",
        image: "https://i.pravatar.cc/48?u=933372",
        balance: 20,
    },
    {
        id: 499476,
        name: "Anthony",
        image: "https://i.pravatar.cc/48?u=499476",
        balance: 0,
    },
]

function Friends({ onAddingFriend }) {
    const [isFriendButtonOpen, setIsFriendButtonOpen] = useState(false);
    const [addFriend, setAddFriend] = useState(initialFriends);
    const [addFriendText, setAddFriendText] = useState("");
    const [selectedFriend, setSelectedFriend] = useState(null);

    function handleFriendButtonClick() {
        setIsFriendButtonOpen(curr => !curr);
    }

    function handleFriendSelection(id) {
        setSelectedFriend(
            (curr) => curr === id ? null : id
        );
    }

    return (
        <>
            <div className="sidebar">
                <ul>
                    {addFriend.map(friend => (
                        <Friend friend={friend} key={friend.id} selectedFriend={selectedFriend} onSelectFriend={handleFriendSelection} />
                    ))}
                </ul>
                <button className="button" onClick={handleFriendButtonClick}>Add Friend</button>
                {isFriendButtonOpen && <FriendForm addFriendText={addFriendText} setAddFriendText={setAddFriendText} setAddFriend={setAddFriend} setIsFriendButtonOpen={setIsFriendButtonOpen} />}
            </div>
            {selectedFriend && <SplitForm selectedFriend={selectedFriend} addFriend={addFriend} setAddFriend={setAddFriend} setSelectedFriend={setSelectedFriend} />}
        </>
    )
}

function Friend({ friend, selectedFriend, onSelectFriend }) {

    return (
        <li>
            <img src={friend.image} alt="image of a person" />
            <h3>{friend.name}</h3>
            <p className={friend.balance > 0 ? "green" : friend.balance < 0 ? "red" : ""}>{friend.balance > 0 ? `${friend.name} owes you ₹${friend.balance}` : friend.balance === 0 ? `You and ${friend.name} are even` : `You owe ${friend.name} ₹${-friend.balance}`}</p>
            <button className="button" onClick={() => onSelectFriend(friend.id)}>{selectedFriend === friend.id ? "Close" : "Select"}</button>
        </li>
    )

}

export default Friends;
