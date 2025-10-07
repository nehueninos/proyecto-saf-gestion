import React from 'react'
import { Link } from 'react-router-dom'
const SiderBarJefe = () => {
  return (
    <ul className="nav">
           <li className="nav-item">
             <Link className="nav-link" to="/panel">
               <i className="icon-grid menu-icon"></i>
               <span className="menu-title">Panel</span>
             </Link>
           </li>

           <li className="nav-item">
             <Link to="/convocados" className="nav-link" >
               <i className="icon-head menu-icon"></i>
               <span className="menu-title">Listas De Asistencias</span>
             </Link>
           </li>

           <li className="nav-item">
             <Link to="/productos" className="nav-link" >
               <i className="ti-package menu-icon"></i>
               <span className="menu-title">Productos</span>
             </Link>
           </li>

           {/* <li className="nav-item">
             <Link className="nav-link" to="/inventario">
               <i className="icon-layout menu-icon"></i>
               <span className="menu-title">Inventario</span>
             </Link>
           </li> */}

           <li className="nav-item">
             <Link to="/parte-del-dia" className="nav-link" >
               <i className="icon-paper menu-icon"></i>
               <span className="menu-title">Parte del dia</span>
             </Link>
           </li>

         </ul>
  )
}

export default SiderBarJefe