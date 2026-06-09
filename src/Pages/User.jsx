import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function User() {

    const [user, setUser] = useState(null);

    const { id } = useParams();

    useEffect(() => {

        const fetchUser = async () => {

            try {

                const response = await fetch(
                    `https://jsonplaceholder.typicode.com/users/${id}`
                );

                const data = await response.json();

                setUser(data);

            } catch (error) {

                console.error(error);

            }
        };

        fetchUser();

    }, [id]);

    if (!user) {
        return <h1>Loading...</h1>;
    }

    return (
        <div>

            <h1>User Details</h1>

            <h2>{user.name}</h2>

            <p>{user.email}</p>

            <p>{user.phone}</p>

        </div>
    );
}

export default User;