import { useState } from "react";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0
  }
];

function Button({ children, onClick }) {
  return (
    <button className="button" onClick={onClick}>
      {children}
    </button>
  );
}

export default function App() {
  // step1 adding from data from form
  // create new piece of state => lifted up state to parent component
  const [friends, setFriends] = useState(initialFriends);
  // 1 step displaying new friend Form
  // create new state in order to rerender app
  const [showAddFriend, setShowAddFriend] = useState(false);
  // first stepp in Selecting a friend: create new component: selectedFriend
  const [selectedFriend, setSelectedFriend] = useState(null);
  // stp 4
  // create event handler, update when ever its fired
  function handleShowAddFriend() {
    setShowAddFriend((show) => !show);
  }
  // step2 adding from data from form
  // create event e.handler handleAddFriend

  function handleAddFriend(friend) {
    // take current friends obj create new array and add
    setFriends((friends) => [...friends, friend]);
    setShowAddFriend(false);
  }

  // step2 in Selecting a friend: create a e.handler
  // which collects frieind params
  // pass to friend list comp andd then friend comp
  function handleSelection(friend) {
    // stp 9 in Selecting a friend:
    // => ?
    // setSelectedFriend(friend);
    setSelectedFriend((cur) => (cur?.id === friend.id ? null : friend));
    setShowAddFriend(false);
  }

  // SPLITING BILL: stp 3 create e.handler
  function handleSplitBill(value) {
    console.log(value);

    setFriends((friends) =>
      friends.map((friend) =>
        friend.id === selectedFriend.id
          ? {
              ...friend,
              balance: friend.balance + value
            }
          : friend
      )
    );
    setSelectedFriend(null);
  }
  return (
    <div className="app">
      <div className="sidebar">
        {/* step 6 in Selecting a friend 
        "how do u know the cur frnd that was selected?": 
        pass currently selected friend  */}
        <FriendsList
          friends={friends}
          selectedFriend={selectedFriend}
          // step 3(maybe) pass e.handler as prop to friendlist
          // and then to the friend comp
          onSelection={handleSelection}
        />
        {/* 2nd stp ⬇️ we use conditonal rendering to display friend form when conmdition is true */}
        {showAddFriend && <FormAddFriend onAddFriend={handleAddFriend} />}
        {/* /* 3rd stp here we add and on click props to btn, fire event handler fro here   */}
        <Button onClick={handleShowAddFriend}>
          {showAddFriend ? "Close" : "Add friend"}
        </Button>{" "}
        {/* stp 6 conditional rendering to change btn to close when clicked => !showaddfriend form*/}
      </div>
      {/*stp4 slecting a friend: pass selected friend object into formbill */}
      {selectedFriend && (
        <FromSplitBill
          selectedFriend={selectedFriend}
          onSplitBill={handleSplitBill}
        />
      )}
    </div>
  );
}

function FriendsList({ friends, selectedFriend, onSelection }) {
  // create variable friends
  return (
    <ul>
      {friends.map((friend) => (
        <Friend
          friend={friend}
          selectedFriend={selectedFriend}
          key={friend.id}
          onSelection={onSelection}
        />
      ))}
    </ul>
  );
}

// create friend component in other to design as needed

// step 7 in Selecting a friend: in friend comp
// create var isSelected
// compare selectedfriend with the current friend ids
// CRendering with classname "selected" when condition is met:
// next change the btn  text for closing

function Friend({ friend, selectedFriend, onSelection }) {
  const isSelected = selectedFriend?.id === friend.id;

  return (
    <li className={isSelected ? "selected" : ""}>
      <img src={friend.image} alt={friend.name} />
      <h3>{friend.name}</h3>
      {/* Cconditional rendering for payment balance 
     status */}
      {friend.balance < 0 && (
        <p className="red">
          You owe {friend.name} {Math.abs(friend.balance)}$
        </p>
      )}
      {friend.balance > 0 && (
        <p className="green">
          {friend.name} owes you {Math.abs(friend.balance)}$
        </p>
      )}
      {friend.balance === 0 && <p>You and {friend.name} are even</p>}

      {/* step 3 in Selecting a friend:recieve in friend comp
    add e.handler to button */}
      <Button onClick={() => onSelection(friend)}>
        {isSelected ? "Close" : " Select"}
      </Button>
    </li>
  );
}

// Create a form Comp

function FormAddFriend({ onAddFriend }) {
  // stp 1, adding a new friend to app : set up 2 states
  const [name, setName] = useState("");
  const [image, setImage] = useState("https://i.pravatar.cc/48");

  // ⬇️ this  function handles event and
  // goes back 2 default after creatiing new friend
  // add guard clause when user types nothing
  function handleSubmit(e) {
    e.preventDefault();
    if (!name || !image) return;
    const id = crypto.randomUUID();

    const newFriend = {
      id,
      name,
      image: `${image} ${id}`,
      balance: 0
    };
    // this updates state in P.Comp n
    // rerenders application, friendlist inclusive
    onAddFriend(newFriend);
    setName("");
    setImage("https://i.pravatar.cc/48");
  }
  return (
    // step 3:listen fr onSubmit event, create e.handler handleSubmit
    <form className="form-add-friend" onSubmit={handleSubmit}>
      {/* stp 2: wire ste to input fields*/}
      <label> 👯‍♀️Friend name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      ></input>

      <label>🖼️IMG URL</label>
      <input
        type="text"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      ></input>
      <Button>Add friend</Button>
    </form>
  );
}

// FORM Split bILL COMP
// step 5 in Selecting a friend:
//  pass selected friend prop in the form

function FromSplitBill({ selectedFriend, onSplitBill }) {
  //Creatrating Controlled element
  // first stp: create 3 states

  const [bill, setBill] = useState("");
  const [paidByUser, setPaidByUser] = useState("");
  // stp 3: create derived state
  const paidByFriend = bill ? bill - paidByUser : "";
  const [whoIsPaying, setWhoIsPaying] = useState("User");

  // SPLITING BILL: stp1b create e.handler
  function handleSubmit(e) {
    e.preventDefault();

    // guard clause
    if (!bill || !paidByUser) return;
    //   SPLITING BILL:using tenary optr
    onSplitBill(whoIsPaying === "user" ? paidByFriend : -paidByUser);
  }

  return (
    // stp 2 : wire state to input feilds
    // SPLITING BILL: stp1 listen for onSubmit e in form
    <form className="form-split-bill" onSubmit={handleSubmit}>
      {/* step1  */}
      <h2> Split a bill with {selectedFriend.name}</h2>
      <label> 💵Bill Value</label>
      <input
        type="text"
        value={bill}
        onChange={(e) => setBill(Number(e.target.value))}
      ></input>

      <label> 🧍🏾‍♀️Your Expense</label>
      <input
        type="text"
        // stp 4: check if value is > bill
        value={paidByUser}
        onChange={(e) =>
          setPaidByUser(
            Number(e.target.value) > bill ? paidByUser : Number(e.target.value)
          )
        }
      ></input>

      <label>👯‍♀️ {selectedFriend.name}'s Expense </label>
      <input type="text" value={paidByFriend} disabled></input>

      <label>🤑 Who is paying the bill </label>
      <select
        value={whoIsPaying}
        onChange={(e) => setWhoIsPaying(e.target.value)}
      >
        <option value="user">You</option>
        <option value="friend">{selectedFriend.name}</option>
      </select>
      <Button>Split bill</Button>
    </form>
  );
}
