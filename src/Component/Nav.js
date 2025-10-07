import { useContext } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { ThemeContext } from "../Context/ThemeContext";
import light from '../icons/Light.svg';
import Dark from '../icons/Dark.svg';

function Nav() {

  const { theme, setTheme } = useContext(ThemeContext);
  console.log(theme);

  let mystyle = {};
  if (theme === 'light') {
    mystyle = {
      background: '#a8708cff'
    }
  }
  else if (theme === 'dark') {
    mystyle = {
      background: '#9275b0ff'
    }
  }
  return (
    <>
      <header>
        <nav className="navbar navbar-expand-sm 
            navbar-light"
          style={mystyle}
        // onClick={() => setTheme('dark')}

        >
          <div className="container-fluid">
            <ul className="navbar-nav">
              <li className="nav-item">
                <NavLink className="nav-link active" to={"/home"}>Home</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to={"/about"}>About</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to={"/contactus"}>Contact</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link " to={"/reg"}>Register</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link " to={"/login"}>Login</NavLink>
              </li>
              {
                theme === 'light'
                  ? (
                    <img src={light}
                      onClick={() => setTheme('dark')}
                      alt="light"
                    />
                  ) :
                  (
                    <img src={Dark}
                      onClick={() => setTheme('light')}
                      alt="dark"
                    />
                  )
              }

            </ul>
          </div>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}
export default Nav;