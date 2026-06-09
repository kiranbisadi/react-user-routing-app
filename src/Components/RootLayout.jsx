import { Link, Outlet } from "react-router-dom";

function RootLayout() {

    return (
        <div>

            <nav>
                <Link to="/">Home</Link> |{" "}

                <Link to="/about">About</Link> |{" "}

                <Link to="/user/1">User</Link> | { " "}

                <Link to="/Login">Login</Link>
            </nav>

            <hr />

            <Outlet />

        </div>
    );
}

export default RootLayout;