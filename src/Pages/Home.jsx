import { useState } from "react";

function Home() {

    const fruits = [
        "Apple",
        "Banana",
        "Orange",
        "Mango"
    ];

    const [count, setCount] = useState(0);

    function increaseCount() {
        setCount(count + 1);
    }

    return (
        <div>

            <h1>Home Page</h1>

            <h2>Fruit List</h2>

            {fruits.map((fruit, index) => (
                <li key={index}>
                    {fruit}
                </li>
            ))}

            <hr />

            <h2>Count: {count}</h2>

            <button onClick={increaseCount}>
                Increase
            </button>

        </div>
    );
}

export default Home;