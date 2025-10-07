import React from 'react'
import { Link } from 'react-router-dom'

const SiderBarContador = () => {
  return (
    <ul className="nav">
           <li className="nav-item">
             <Link className="nav-link" to="/panel">
               <i className="icon-grid menu-icon"></i>
               <span className="menu-title">Panel</span>
             </Link>
           </li>

           <li className="nav-item">
             <Link to="/asistencias" className="nav-link" >
               <i className="ti-layout-list-thumb-alt menu-icon"></i>
               <span className="menu-title">Asistencias</span>
             </Link>
           </li>

           <li className="nav-item">
             <Link to="/convocados" className="nav-link" >
               <i className="icon-head menu-icon"></i>
               <span className="menu-title">Convocados</span>
             </Link>
           </li>

           <li className="nav-item">
             <Link to="/Puntos" className="nav-link" >
               <i className="ti-pin2 menu-icon"></i>
               <span className="menu-title">Puntos</span>
             </Link>
           </li>

           <li className="nav-item">
             <Link to="/productos" className="nav-link" >
               <i className="ti-package menu-icon"></i>
               <span className="menu-title">Productos</span>
             </Link>
           </li>
           {/* 

           <li className="nav-item">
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

           <li className="nav-item">
             <hr/>
           </li>

           <li className="nav-item">
             <Link to="/entrenamiento" className="nav-link" >
               <i className="ti-archive menu-icon"></i>
               <span className="menu-title">Entrenar</span>
             </Link>
           </li>

        
         </ul>
  )
}

export default SiderBarContador