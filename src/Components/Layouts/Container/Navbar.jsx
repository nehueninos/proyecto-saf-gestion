import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";
import imgLogoSVG from "../../Assets/images/logo.png";
import imgLogoMiniSVG from "../../Assets/images/logo-mini.png";

import PropTypes from "prop-types";
import { connect } from "react-redux";
import { logout } from "../../../Redux/Actions/login.action";
import { Link } from "react-router-dom";
import {
  mostrarNotificaciones,
  leerNotificiacion,
} from "../../../Redux/Actions/notificaciones.action";
import "./StyleContainers/Navbar.css";
import { Tooltip } from "@mui/material";
import "animate.css";
import { addActiveClass } from "../Anims/OcultarMenuLateral";
import { getCronograma } from "../../../Redux/Actions/cronograma.action";
import { cambiarEstadoSemana, mostrarSemanas } from "../../../Redux/Actions/semanas.action";
import SiderBarAdmin from "./RolesSiderBar/SiderBarAdmin";
import SiderBarEncargados from "./RolesSiderBar/SiderBarEncargados";
import SiderBarUsuarios from "./RolesSiderBar/SiderBarUsuarios";
import SiderBarConsorcio from "./RolesSiderBar/SiderBarConsorcio";
import SiderBarContador from "./RolesSiderBar/SiderBarContador";
import SiderBarJefe from "./RolesSiderBar/SiderBarJefe";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const date = new Date();
const Navbar = ({
  auth: { user },
  logout,
  mostrarNotificaciones,
  leerNotificiacion,
  notificacion: { notificaciones },
  getCronograma,
  cronogramas: { cronograma },
  mostrarSemanas,
  semanas: { listaSemanas },
  cambiarEstadoSemana
}) => {
  useEffect(() => {
    mostrarNotificaciones();
    getCronograma();
    mostrarSemanas();
  }, []);

  const [arrayNotificaciones, setArrayNotificaciones] = useState([]);
  const [countArray, setCountArray] = useState(0);

  const [appAnim, setAppAnim] = useState(""); //animate__animated animate__bounceOutRight
  const [nroAnim, setNroAnim] = useState(-1);

  useEffect(() => {
    setArrayNotificaciones(notificaciones);
    setCountArray(notificaciones.length);
  }, [notificaciones]);

  const [dateTime, setDateTime] = useState({
    hours: date.getHours(),
    minutes: date.getMinutes(),
    seconds: date.getSeconds(),
  });
  useEffect(() => {
    const timer = setInterval(() => {
      const date = new Date();
      setDateTime({
        hours: date.getHours(),
        minutes: date.getMinutes(),
        seconds: date.getSeconds(),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const eliminarNotificacion = async (e, id, i) => {
    e.stopPropagation();
    /* setNroAnim(i) */
    //console.log(`${e.target.textContent} clicado!`);

    arrayNotificaciones.splice(i, 1);
    await leerNotificiacion(id);
    setCountArray(notificaciones.length);
    //mostrarNotificaciones()

    /* setNroAnim(-1) */
  };

  const [menuCalendario, setMenuCalendario] = useState(false);
  const [fechaFormato, setFechaFormato] = useState(null);

  useEffect(() => {
    if (cronograma.length > 0) {
      let fechanueva = new Date(cronograma[0]?.updatedAt);
      let formFecha = fechanueva.toLocaleDateString();

      setFechaFormato(formFecha);
    }
  }, [cronograma]);

  /*  useEffect(()=>{
  console.log(cronograma)
 },[cronograma]) */

  const [menuLateral, setMenuLateral] = useState(true);
  const cambiarClassBody = (valor) => {
    if (valor == true) {
      document.body.classList.remove("sidebar-icon-only");
    } else if (valor == false) {
      document.body.classList.add("sidebar-icon-only");
    }
    setMenuLateral(valor);
  };

  const [menuCelular, setMenuCelular] = useState(false);

  const MySwal = withReactContent(Swal);

  const botonCambiarEstado = (id, valor) => {
 /*    console.log(valor) */
    const data = {
      activo: !valor
    }

    return MySwal.fire({
      title: valor == true ? "¿Quieres Desactivar La Semana?" : "¿Quieres Activar La Semana?",
      imageWidth: 100,
      imageHeight: 100,
      icon: 'warning',
      confirmButtonColor: "#0a996f",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Si",
      cancelButtonText: "Cancelar!",
    }).then((result) => {
      if (result.isConfirmed) {
        cambiarEstadoSemana(id,data );
        /* console.log(id, data) */
        Swal.fire("Listo!", "La Semana Fue Modificada.", "success").then(
          (resultClose) => {
            mostrarSemanas()
          }
        );
      }
    });
  }

  return (
    <>
      <nav className="navbar col-lg-12 col-12 p-0 fixed-top d-flex flex-row">
        <div className="text-center navbar-brand-wrapper d-flex align-items-center justify-content-center">
          {menuLateral == true ? (
            <a className="navbar-brand brand-logo mr-5 ">
              <img src={imgLogoSVG} className="mr-2 " alt="logo" />
            </a>
          ) : (
            <a className="navbar-brand brand-logo-mini">
              <img src={imgLogoMiniSVG} alt="logo" />
            </a>
          )}
        </div>
        <div className="navbar-menu-wrapper d-flex align-items-center justify-content-end">
          <button
            className="navbar-toggler navbar-toggler align-self-center"
            type="button"
            data-toggle="minimize"
            onClick={() => {
              cambiarClassBody(!menuLateral);
            }}
          >
            <span className="icon-menu"></span>
          </button>
          <ul className="navbar-nav mr-lg-2">
            <li className="nav-item nav-search d-none d-lg-block">
              <div className="input-group">
                <div
                  className="input-group-prepend hover-cursor"
                  id="navbar-search-icon"
                >
                  <span className="input-group-text" id="search">
                    <i className="icon-search"></i>
                  </span>
                </div>
                <input
                  type="text"
                  className="form-control"
                  id="navbar-search-input"
                  placeholder="Buscar..."
                  aria-label="search"
                  aria-describedby="search"
                />
              </div>
            </li>
          </ul>
          <ul className="navbar-nav navbar-nav-right ">
            <li className="nav-item dropdown">
              <a className="nav-link count-indicator">
                <i className="ti-time mx-2"></i>
              </a>
              {dateTime.minutes < 10 ? (
                <p
                  className="nav-link "
                  style={{ position: "relative", top: "8px" }}
                >
                  {dateTime.hours < 10 ? (
                    <>0{dateTime.hours}</>
                  ) : (
                    <>{dateTime.hours}</>
                  )}
                  :0{dateTime.minutes}:
                  {dateTime.seconds < 10 ? (
                    <>0{dateTime.seconds}</>
                  ) : (
                    <>{dateTime.seconds}</>
                  )}
                </p>
              ) : (
                <p
                  className="nav-link"
                  style={{ position: "relative", top: "8px" }}
                >
                  {dateTime.hours < 10 ? (
                    <>0{dateTime.hours}</>
                  ) : (
                    <>{dateTime.hours}</>
                  )}
                  :{dateTime.minutes}:
                  {dateTime.seconds < 10 ? (
                    <>0{dateTime.seconds}</>
                  ) : (
                    <>{dateTime.seconds}</>
                  )}
                </p>
              )}
            </li>

            <li className="nav-item dropdown">
              <a
                className="nav-link count-indicator dropdown-toggle"
                id="notificationDropdown"
                href="#"
                data-toggle="dropdown"
              >
                <i className="icon-bell mx-0"></i>
                {arrayNotificaciones?.length > 0 ? (
                  <span className="count"></span>
                ) : null}
              </a>
              <div
                className="dropdown-menu dropdown-menu-right navbar-dropdown preview-list"
                aria-labelledby="notificationDropdown"
              >
                <p className="mb-0 font-weight-normal float-left dropdown-header">
                  Notificaciones Nuevas ({countArray})
                </p>
                {arrayNotificaciones?.length > 0 ? (
                  <>
                    {arrayNotificaciones?.map((item, i) => {
                      /* console.log("I: " + i)
                        console.log("nroAnim: " + nroAnim) */
                      return (
                        <React.Fragment key={item?.uid}>
                          <button
                            type="button"
                            className="dropdown-item preview-item"
                            onClick={(e) => {
                              eliminarNotificacion(e, item?.uid, i);
                            }}
                          >
                            <div className="preview-thumbnail">
                              <div className={"preview-icon " + item?.color}>
                                <i className={item?.img + " mx-0"}></i>
                              </div>
                            </div>
                            <Tooltip title={item?.descripcion}>
                              <div className="preview-item-content">
                                <h6 className="preview-subject font-weight-normal">
                                  {item?.descripcion.substring(0, 22)}
                                </h6>{" "}
                                {/* .substring(0,35) */}
                                <p
                                  className="textoBorrar font-weight-light small-text mb-0"
                                  style={{ color: "red" }}
                                >
                                  Eliminar
                                </p>
                              </div>
                            </Tooltip>
                          </button>
                        </React.Fragment>
                      );
                    })}
                  </>
                ) : (
                  <div className="dropdown-item preview-item">
                    <div className="preview-thumbnail">
                      <div className="preview-icon bg-warning">
                        <i className="ti-email mx-0"></i>
                      </div>
                    </div>
                    <div className="preview-item-content">
                      <h6 className="preview-subject font-weight-normal">
                        Sin Notificaciones
                      </h6>
                      {/* <p className="font-weight-light small-text mb-0 text-muted">
                    Private message
                  </p> */}
                    </div>
                  </div>
                )}
              </div>
            </li>
            <li className="nav-item nav-profile dropdown">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                data-toggle="dropdown"
                id="profileDropdown"
              >
                <img src={user?.img} alt="Logo" />
              </a>
              <div
                className="dropdown-menu dropdown-menu-right navbar-dropdown"
                aria-labelledby="profileDropdown"
              >
                <Link to="/perfil-usuario" style={{ textDecoration: "none" }}>
                  <p className="dropdown-item">
                    <i className="ti-user text-primary"></i>
                    {user?.nombre} {user?.apellido}
                  </p>
                </Link>
                <a className="dropdown-item">
                  <i className="ti-settings text-primary"></i>
                  Ajustes
                </a>
                <Link className="dropdown-item" to="/login" onClick={logout}>
                  <i className="ti-power-off text-primary"></i>
                  Cerrar Sesion
                </Link>
              </div>
            </li>
            <li className="nav-item nav-settings d-none d-lg-flex">
              <a
                className="nav-link"
                onClick={() => {
                  setMenuCalendario(!menuCalendario);
                }}
                style={{ cursor: "pointer" }}
              >
                <i className="ti-agenda"></i> {/* icon-ellipsis */}
              </a>
            </li>
          </ul>
          <button
            className="navbar-toggler navbar-toggler-right d-lg-none align-self-center"
            type="button"
            data-toggle="offcanvas"
            onClick={() => {
              setMenuCelular(!menuCelular);
            }}
          >
            <span className="icon-menu"></span>
          </button>
        </div>
      </nav>
      <div
        id="right-sidebar"
        className={menuCalendario ? "settings-panel open" : "settings-panel"}
      >
        <i
          className="settings-close ti-close"
          onClick={() => {
            setMenuCalendario(!menuCalendario);
          }}
        ></i>
        <ul
          className="nav nav-tabs border-top"
          id="setting-panel"
          role="tablist"
        >
          <li className="nav-item">
            <a
              className="nav-link active"
              id="todo-tab"
              data-toggle="tab"
              href="#todo-section"
              role="tab"
              aria-controls="todo-section"
              aria-expanded="true"
            >
              Cronograma
            </a>
          </li>
          {
            user?.rol?.rol == "Administrador"?
            <li className="nav-item">
            <a
              className="nav-link"
              id="chats-tab"
              data-toggle="tab"
              href="#chats-section"
              role="tab"
              aria-controls="chats-section"
            >
              Semanas
            </a>
          </li>
          :
          null
          }
        </ul>
        <div className="tab-content" id="setting-content">
          <div
            className="tab-pane fade show active scroll-wrapper list-wrapper"
            id="todo-section"
            role="tabpanel"
            aria-labelledby="todo-section"
          >
            {/* <div className="add-items d-flex px-3 mb-0">
           <form className="form w-100">
             <div className="form-group d-flex">
               
               <button type="submit" className="add btn btn-primary todo-list-add-btn" id="add-task">Editar</button>
             </div>
           </form>
         </div> */}
            {/*  <div className="list-wrapper px-3">
           <ul className="d-flex flex-column-reverse todo-list">
             <li>
               <div className="form-check">
                 <label className="form-check-label">
                   <input className="checkbox" type="checkbox"/>
                   Team review meeting at 3.00 PM
                 </label>
               </div>
               <i className="remove ti-close"></i>
             </li>
             <li>
               <div className="form-check">
                 <label className="form-check-label">
                   <input className="checkbox" type="checkbox"/>
                   Prepare for presentation
                 </label>
               </div>
               <i className="remove ti-close"></i>
             </li>
             <li>
               <div className="form-check">
                 <label className="form-check-label">
                   <input className="checkbox" type="checkbox"/>
                   Resolve all the low priority tickets due today
                 </label>
               </div>
               <i className="remove ti-close"></i>
             </li>
             <li className="completed">
               <div className="form-check">
                 <label className="form-check-label">
                   <input className="checkbox" type="checkbox" defaultChecked/>
                   Schedule meeting for next week
                 </label>
               </div>
               <i className="remove ti-close"></i>
             </li>
             <li className="completed">
               <div className="form-check">
                 <label className="form-check-label">
                   <input className="checkbox" type="checkbox" defaultChecked/>
                   Project review
                 </label>
               </div>
               <i className="remove ti-close"></i>
             </li>
           </ul>
         </div>  */}
            <h4 className="px-3 text-muted font-weight-light mb-0">
              Actualizado: {fechaFormato ? fechaFormato : "No Hay Fecha"}
            </h4>

            {cronograma?.length > 0 ? (
              <React.Fragment key={"cronograma"}>
                {cronograma[0]?.detalles.map((cronog) => {
                  let fecha = new Date(cronog?.fecha).toLocaleDateString(
                    "es-ES",
                    {
                      weekday: "long",
                      month: "short",
                      day: "numeric",
                    }
                  );
                  const palabras = fecha.split(" ");
                  for (let i = 0; i < palabras.length; i++) {
                    palabras[i] =
                      palabras[i][0].toUpperCase() + palabras[i].substring(1);
                  }
                  const fechaMayusculas = palabras.join(" ");
                  return (
                    <div className="events pt-4 px-3" key={fechaMayusculas}>
                      <div className="wrapper d-flex mb-2">
                        <i className="ti-control-record text-primary mr-2"></i>
                        <span>{fechaMayusculas}</span>
                      </div>
                      <div align="center">
                        {cronog?.puntos?.length > 0 ? (
                          <>
                            {cronog?.puntos?.map((punto) => {
                              return (
                                <div>
                                  <p className="mb-0 font-weight-thin text-gray">
                                    {punto?.puntoNombre?.nombre}
                                  </p>
                                </div>
                              );
                            })}
                          </>
                        ) : (
                          <div>
                            <p className="mb-0 font-weight-thin text-gray">
                              No hay Puntos Cargados
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </React.Fragment>
            ) : (
              <div align="center" className="py-4">
                <p>Cargando..</p>
              </div>
            )}

            {user?.rol?.rol == "Administrador" ? (
              <div align="center" className="mt-5">
                <Link to="/cronograma">
                  <button className="btn btn-info">Ver Cronograma</button>
                </Link>
              </div>
            ) : null}
          </div>
          <div
            className="tab-pane fade"
            id="chats-section"
            role="tabpanel"
            aria-labelledby="chats-section"
          >
            <div className="d-flex align-items-center justify-content-between border-bottom">
              <p className="settings-heading border-top-0 mb-3 pl-3 pt-0 border-bottom-0 pb-0">
                Semanas
              </p>
              <small className="settings-heading border-top-0 mb-3 pt-0 border-bottom-0 pb-0 pr-3 font-weight-normal">
                Lista
              </small>
            </div>
            <div>
              <ul className="chat-list">
                {listaSemanas?.map((lista)=>{
                  return(
                    <li className="list active">
                      <div className="profile"></div>
                      <div className="info">
                        <p>
                          <b>{lista?.nombre}</b>
                        </p>
                        {
                          lista?.activo == true ? 
                          <div style={{cursor:"pointer"}} className="badge badge-success" onClick={()=>{botonCambiarEstado(lista?.uid, lista?.activo)}}>Activada</div> 
                          : 
                          <div style={{cursor:"pointer"}} className="badge badge-danger" onClick={()=>{botonCambiarEstado(lista?.uid, lista?.activo)}}>Desactivada</div>
                        }
                      </div>
                    </li>
                  )
                })}
              
              </ul>
            </div>
          </div>
        </div>
      </div>

      <nav
        className={
          menuCelular
            ? "sidebar sidebar-offcanvas active"
            : "sidebar sidebar-offcanvas"
        }
        id="sidebar"
      >
        {user?.rol?.rol == "Administrador" ? (
          <SiderBarAdmin />
        ) : user?.rol?.rol == "encargados" ? (
          <SiderBarEncargados />
        ) : user?.rol?.rol == "contador" ? (
          <SiderBarContador />
        ) : user?.rol?.rol == "consorcio" ? (
          <SiderBarConsorcio />
        ) : user?.rol?.rol == "jefe" ? (
          <SiderBarJefe />
        ) : (
          <SiderBarUsuarios />
        )}
      </nav>
    </>
  );
};

/* Navbar.propTypes = {
    logout : PropTypes.func.isRequired,
    mostrarNotificaciones : PropTypes.func.isRequired,
    leerNotificiacion : PropTypes.func.isRequired,
    auth: PropTypes.object.isRequired,
    notificaciones: PropTypes.object.isRequired,
    getCronograma: PropTypes.func.isRequired,
    cronograma: PropTypes.object.isRequired,
  } */

const mapStateToProps = (state) => ({
  auth: state.auth,
  notificacion: state.notificacionesReducer,
  cronogramas: state.cronogramaReducer,
  semanas: state.semanasReducer
});

export default connect(mapStateToProps, {
  logout,
  mostrarNotificaciones,
  getCronograma,
  leerNotificiacion,
  mostrarSemanas,
  cambiarEstadoSemana
})(Navbar);
