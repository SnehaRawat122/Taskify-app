import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";
import Todo from "./Todo";
import Auth from "./Auth";

function App() {
  const [user, setUser] = useState(null);
  const [Todos, setTodos] = useState([]);

  useEffect(() => {
 
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        setUser(null);
        setTodos([]); // clear todos on logout
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div>
      {user ? (
        <Todo Todos={Todos} setTodos={setTodos} user={user} />
      ) : (
        <Auth />
      )}
    </div>
  );
}

export default App;




