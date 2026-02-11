// import React, { useState, useRef, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "../style/Coordinador/NavbarCoordinador.css"; 
// import logo from "../../assets/logoSenaNaranja.png";
// import defaultUserIcon from "../../assets/149071.png";

// const NavbarMesaAyuda = ({ onLogout }) => {
//   const navigate = useNavigate();
//   const [menuVisible, setMenuVisible] = useState(false);
//   const menuRef = useRef(null);

//   const toggleMenu = () => {
//     setMenuVisible(!menuVisible);
//   };

//   const handleClickOutside = (event) => {
//     if (menuRef.current && !menuRef.current.contains(event.target)) {
//       setMenuVisible(false);
//     }
//   };

//   useEffect(() => {
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <nav className="navbar-coordinador">
//       <div className="navbar-container">
//         {/* Marca */}
//         <div className="navbar-brand">
//           <img src={logo} alt="Logo" className="navbar-logo" />
//           <span className="navbar-title1">Bienvenido, </span>
//           <span className="navbar-title">Mesa de Ayuda</span>
//         </div>

//         {/* Menú principal */}
//         <ul className="navbar-menu">
//           <li>
//             <Link to="/inventa">Inventario</Link>
//           </li>
//           <li>
//             <Link to="/peticiones">Peticiones</Link>
//           </li>
//           <li>
//             <Link to="/historial">Historial</Link>
//           </li>
//         </ul>

//         {/* Perfil y cerrar sesión */}
//         <div className="profile-menu-container" ref={menuRef}>
//           <img
//             src={defaultUserIcon}
//             alt="Perfil"
//             className="profile-icon"
//             onClick={toggleMenu}
//           />
//           {menuVisible && (
//             <div className="profile-dropdown">
//               <button onClick={() => navigate("/perfil")}>Mi Perfil</button>
//               <button className="logout-button" onClick={onLogout}>
//                 Cerrar Sesión
//               </button>
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default NavbarMesaAyuda;
