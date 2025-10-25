import { Link } from "react-router-dom"

export const Nav = () => {
  return 
    <nav>
        <ul>
            <li>
                <Link to={"/"}>Home</Link >

            </li>
            <li>
                <Link to={"/category/libros"}>Libros</Link>

            </li><li>
                <Link to={"/category/discos"}>Discos</Link >

            </li>
        </ul>
    </nav>
  
    }