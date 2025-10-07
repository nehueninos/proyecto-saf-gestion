import PropTypes from "prop-types";
import react, { useEffect, useState } from "react";
import { connect } from "react-redux";

import imgDasboard from "./../../../Components/Assets/images/dashboard/people.png";
import Container from "./../../../Components/Layouts/Container/Container";
import Footer from "../../../Components/Layouts/Footers/Footer";
import EventNoteIcon from "@mui/icons-material/EventNote";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { mostrarNoticias } from "../../../Redux/Actions/noticia.action";
import { mostrarProductos } from "../../../Redux/Actions/productos.action";
import { mostrarProgramasNF } from "../../../Redux/Actions/programaVivo.action";
import { mostrarNotificaciones } from "../../../Redux/Actions/notificaciones.action";
import { getCronograma } from "../../../Redux/Actions/cronograma.action"
import { getAsistencias } from "../../../Redux/Actions/asistencia.action";
import "./StylePanel/Panel.css";
import parse from "html-react-parser";
import imgPlanilla from "../../../Components/Assets/Images/PlanillaConvocados.png"
const Panel = ({
  mostrarNoticias,
  mostrarProductos,
  noticia: { noticias, loading },
  producto: { productos },
  mostrarProgramasNF,
  programas: { programasNF },
  mostrarNotificaciones,
  notificacion: { notificaciones },
  getCronograma, 
  cronogramas: { cronograma },
  getAsistencias,
  lista: { asistenciaPunto },
  auth: { user }
}) => {
  const fechaActual = new Date().toLocaleDateString("es-AR");

  const [limit, setLimit] = useState(1);
  const [skip, setSkip] = useState(0);

  const [limitPrograma, setLimitPrograma] = useState(4);
  const [skipPrograma, setSkipPrograma] = useState(0);
  useEffect(() => {
    mostrarNoticias(limit, skip);

    mostrarProductos(limit, skip);
    mostrarProgramasNF(limitPrograma, skipPrograma);
    mostrarNotificaciones();
    getCronograma()
  }, []);

  useEffect(() => {
    getAsistencias();
  }, []);


/* console.log(user?.ubicacion?.puntoFijo) */
  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="row">
            <div className="col-md-12 grid-margin">
              <div className="row">
                <div className="col-12 col-xl-8 mb-4 mb-xl-0">
                  <h3 className="font-weight-bold">Bienvenido</h3>
                  <h6 className="font-weight-normal mb-0">
                    ¡Todos los sistemas funcionan sin problemas.{" "}
                    {notificaciones?.length > 0 ? (
                      <span className="text-primary">
                        Tienes alertas sin leer!
                      </span>
                    ) : null}
                  </h6>
                </div>
                {/* <div className="col-12 col-xl-4">
                  <div className="justify-content-end d-flex">
                   <div className="dropdown flex-md-grow-1 flex-xl-grow-0">
                     <button className="btn btn-sm btn-light bg-white dropdown-toggle" type="button" id="dropdownMenuDate2" data-toggle="dropdown" aria-haspopup="true" aria-expanded="true">
                      <i className="mdi mdi-calendar"></i> Todo (2023)
                     </button>
                     <div className="dropdown-menu dropdown-menu-right" aria-labelledby="dropdownMenuDate2">
                       <a className="dropdown-item" href="#">Enero - Febrero</a>
                       <a className="dropdown-item" href="#">Marzo - Abril</a>
                       <a className="dropdown-item" href="#">Mayo - Junio</a>
                       <a className="dropdown-item" href="#">Julio - Agosto</a>
                     </div>
                   </div>
                  </div>
                 </div> */}
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 grid-margin stretch-card">
              {/* className="card tale-bg" */}
              <div>
                <div className="card-people mt-auto">
                  <img src={imgDasboard} alt="people" />
                  <div className="weather-info">
                    <div className="d-flex">
                      {/*  <div className="ml-2">
                         <h4 className="mb-0 font-weight-normal"><strong><EventNoteIcon/>{fechaActual}</strong></h4>
                       </div> */}
                      <div className="ml-2">
                        <h4 className="location font-weight-normal">
                          <EventNoteIcon /> {fechaActual}
                        </h4>
                        <h6 className="font-weight-normal">
                          <LocationOnIcon /> Formosa
                        </h6>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {user?.rol?.rol == "jefe" ? null : 
            <div className="col-md-4 stretch-card grid-margin">
            {
              asistenciaPunto?.length > 0 ?
              <div className="card">
                {
                  asistenciaPunto?.map((asistencia)=>{
                    /* console.log(asistencia?.punto?._id) */
                    if(asistencia?.punto?._id == user?.ubicacion?.puntoFijo){
                      return(
                        <div className="card-body">
                          <p className="card-title">Convocados {asistencia?.punto?.nombre} </p>
                          <ul className="icon-data-list">
                            {
                              asistencia?.lista?.map((convocados)=>{
                                return(
                                  <li>
                                    <div className="d-flex">
                                      <img src="https://res.cloudinary.com/dabtnpikz/image/upload/v1687900284/Perfil2_wm2qxf.webp" alt="foto"/>
                                      <div>
                                        <p className="text-info mb-1">{convocados?.nombreCompleto}</p>
                                        <p className="mb-0">{convocados?.funcion}</p>
                                        {/* <small>9:30 am</small> */}
                                      </div>
                                    </div>
                                  </li>
                                )
                              })
                            }
                          </ul>
                        </div>
                      )
                    }
                    
                  })
                }
              </div>
            :
            <div className="card" align="center">
              <div className="card-body">
                <img src={imgPlanilla} width={150}/>
                <p className="card-title">No hay Lista De Asistencia Cargada</p>
              </div>
            </div>
            }
          </div>
            }
            
            
          </div>

          <div className="row" key={"notis"}>
            {noticias?.primeraNoticia ? (
              /*  console.log(item) */

              <div className="col-md-6 grid-margin stretch-card">
                <a
                  href="http://soberaniaalimentariafsa.com/informativo"
                  style={{ textDecoration: "none" }}
                  target="_blank"
                >
                  <div className="card">
                    <div className="card-body">
                      <h6 className="card-title">
                        {noticias?.primeraNoticia?.titulo}
                      </h6>
                      <h6 className="font-weight-500">
                        {parse(
                          noticias?.primeraNoticia?.descripcion.substring(0,300)
                        )}
                        ...
                      </h6>
                      <div>
                        <div align="center">
                          <img
                            src={noticias?.primeraNoticia?.img}
                            width="100%"
                            height="90%"
                            style={{ borderRadius: "30px" }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            ) : null}

            {noticias?.otrasNoticias?.length > 0 &&
              noticias?.otrasNoticias.map((item) => {
                /*  console.log(item) */
                return (
                  <div
                    className="col-md-6 grid-margin stretch-card"
                    key={item?.uid + "-" + item?.titulo}
                  >
                    <a
                      href="http://soberaniaalimentariafsa.com/informativo"
                      style={{ textDecoration: "none" }}
                      target="_blank"
                    >
                      <div className="card">
                        <div className="card-body">
                          <h6 className="card-title">{item?.titulo}</h6>
                          <h6 className="font-weight-500">
                            {parse(item?.descripcion.substring(0, 300))}...
                          </h6>
                          <div>
                            <div align="center">
                              <img
                                src={item?.img}
                                width="100%"
                                height="90%"
                                style={{ borderRadius: "30px" }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                );
              })}
          </div>

          <div className="wrapperPrograma wrapperPrograma-light">
            <div className="scrollable-container">
              <div className="scrollable-cardProgramas" key={"programaTAB"}>
                {programasNF.length > 0 &&
                  programasNF?.map((item) => {
                    const fecha = new Date(item?.fecha);
                    const fechaConvertida = fecha.toLocaleDateString();
                    /* console.log(item?.vivo) */
                    return (
                      <div className="cardPrograma-h " key={item?.uid}>
                        <a href={item?.videoLink} target="_blank">
                          <div className="cardPrograma-thumbnail">
                            <img
                              src={
                                item?.miniaturaLink
                                  ? item?.miniaturaLink
                                  : miniaturaFija
                              }
                            />

                            <div
                              className="cardPrograma-specialties"
                              style={{ backgroundColor: "black" }}
                            >
                              {item?.titulo}
                            </div>
                          </div>
                        </a>
                        <div className="cardPrograma-body">
                          <h3 className="cardPrograma-title">
                            {fechaConvertida}
                          </h3>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </Container>
  );
};

/* Panel.propTypes = {
  mostrarNoticias: PropTypes.func.isRequired,
  noticias: PropTypes.object.isRequired,

  mostrarProductos: PropTypes.func.isRequired,
  productos: PropTypes.object.isRequired,

  mostrarProgramasNF: PropTypes.func.isRequired,
  programasNF: PropTypes.object.isRequired,

  mostrarNotificaciones : PropTypes.func.isRequired,
  notificaciones: PropTypes.object.isRequired,
}; */

const mapStateToProps = (state) => ({
  noticia: state.noticiaReducer,
  producto: state.productosReducer,
  programas: state.programaVivoReducer,
  notificacion: state.notificacionesReducer,
  cronogramas: state.cronogramaReducer,
  lista: state.asistenciaReducer,
  auth: state.auth
});

export default connect(mapStateToProps, {
  mostrarNoticias,
  mostrarNotificaciones,
  mostrarProductos,
  mostrarProgramasNF,
  getCronograma,
  getAsistencias
})(Panel);
