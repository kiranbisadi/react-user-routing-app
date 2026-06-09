import { useState } from "react";

function About() {

    const [name, setName] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(e) {

        e.preventDefault();

        if (name.trim() === "") {

            setError("Name is required");

        } else {

            setError("");

            alert("Form Submitted");
        }
    }

    return (
        <div>

            <h1>About Page</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <button type="submit">
                    Submit
                </button>

            </form>

            {error && <p>{error}</p>}

        </div>
    );
}

export default About;