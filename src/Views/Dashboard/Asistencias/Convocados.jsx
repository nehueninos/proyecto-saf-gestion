import PropTypes from "prop-types";
import react, { useEffect, useState } from "react";
import { connect } from "react-redux";
import Container from "../../../Components/Layouts/Container/Container";
import Footer from "../../../Components/Layouts/Footers/Footer";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import AddBoxIcon from "@mui/icons-material/AddBox";
import Tooltip from "@mui/material/Tooltip";
import { Link } from "react-router-dom";
import {
  getConvocados,
  getConvocadoGrupo,
  cambiarEstadoLista,
  eliminarPlanillaLog,
  getConvocadosArchivado,
  getConvocadosArchivadosMes
} from "../../../Redux/Actions/asistencia.action";
import Spinner from "../../../Components/Layouts/Spinners/Spinner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import imgArchivar from "../../../Components/Assets/Images/Icons/archivar.gif";
import LogoPortaPapeles from "../../../Components/Assets/Images/Icons/ListaConvocados.webp";
import ModalDetallesPlanilla from "./ModulosAsistencias/StylesAsistencias/ModalDetallesPlanilla";
import Paginacion from "../../../Components/Layouts/Paginacion/Paginacion";
import { PDFDownloadLink } from "@react-pdf/renderer";
import DocuAsistencias from "./PDF/DocuAsistencias";
import DocuListaMes from "./PDF/DocuListaMes";

const Convocados = ({
  getConvocados,
  getConvocadosArchivado,
  getConvocadoGrupo,
  cambiarEstadoLista,
  eliminarPlanillaLog,
  getConvocadosArchivadosMes,
  lista: {
    convocados,
    archivados,
    totalPaginaConvocados,
    totalPaginaArchivados,
    listaPDF,
    loading
  },
  auth: { user }
}) => {

  
  const [filtroMes, setFiltroMes] = useState("0");

  const [limitArc, setLimitArc] = useState(4);
  const [skipArc, setSkipArc] = useState(0);

  const [limitConv, setLimitConv] = useState(4);
  const [skipConv, setSkipConv] = useState(0);

  const [nroPaginaConv, setNroPaginaConv] = useState(1);
  const [nroPaginaArc, setNroPaginaArc] = useState(1);

  

  useEffect(() => {

    if(filtroMes == "0"){
      
      getConvocados(limitConv, skipConv);
      getConvocadosArchivado(limitArc, skipArc);
    }else{
      cambiarFiltro(filtroMes)
    }
    
  }, []);

  /* console.log(convocados) */

  useEffect(() => {
    if(filtroMes == "0"){
      
      getConvocados(limitConv, skipConv);
      getConvocadosArchivado(limitArc, skipArc);
    }else{
      cambiarFiltro(filtroMes)
    }
  }, [skipArc || skipConv]);

  const [mostrarTablaArc, setMostrarTablaArc] = useState(false);

  const MySwal = withReactContent(Swal);
  const botonEstado = (id, valor) => {
    const data = {
      vigente: !valor,
    };

    return MySwal.fire({
      title: "¿Quieres Activar La Planilla?",
      imageUrl: imgArchivar,
      imageWidth: 100,
      imageHeight: 100,
      showCancelButton: true,
      confirmButtonColor: "#0a996f",
      cancelButtonColor: "#3085d6",

      cancelButtonText: "Cancelar!",
      confirmButtonText: "Aceptar",
    }).then((result) => {
      if (result.isConfirmed) {
        cambiarEstadoLista(id, data);
        Swal.fire("Listo!", "La Planilla Fue Activada.", "success").then(
          (resultClose) => {

            if(filtroMes == "0"){
              getConvocados(limitConv, skipConv);
              getConvocadosArchivado(limitArc, skipArc);
            }else{
              cambiarFiltro(filtroMes)
            }
           
          }
        );
      }
    });
  };

  const eliminarLogLista = (id, nombre) => {
   
    let valorNombre = ''

   if(nombre?.tipo == "PuntoBarrio" || nombre?.tipo == "PuntoInterior"){
    valorNombre = nombre?.barrio
   }else{
    valorNombre = nombre.nombre
   }

    return MySwal.fire({
      title: `¿Quieres Eliminar La Planilla De ${valorNombre}?`,
      icon: "error",
      imageWidth: 100,
      imageHeight: 100,
      showCancelButton: true,
      confirmButtonColor: "#f5061d",
      cancelButtonColor: "#3085d6",
      cancelButtonText: "Cancelar!",
      confirmButtonText: "Eliminar",
    }).then((result) => {
      if (result.isConfirmed) {
        eliminarPlanillaLog(id);
        Swal.fire("Listo!", `La Planilla "${valorNombre}" Fue Eliminada.`, "success").then(
          (resultClose) => {
            if(filtroMes == "0"){
              getConvocados(limitConv, skipConv);
              getConvocadosArchivado(limitArc, skipArc);
            }else{
              cambiarFiltro(filtroMes);
            }
          }
        );
      }
    });
  };

  const [mostrarModal, setMostrarModal] = useState(false);
  const [dataModal, setDataModal] = useState([]);
  const abrirModal = (valor, data) => {
    setMostrarModal(valor);
    if (data) {
      setDataModal(data);
    }
  };

  /* optSmModalJustificaciones,
    setOptSmModalJustificaciones,
    datosAsistencia, 
    */

   
 
  const [mostrarBotonPDF, setMostrarBotonPDF] = useState(false)
  const [nombreMes, setNombreMes] = useState("")

  const [numeroYear, setNumeroYear] = useState(0)
 /*  useEffect(()=>{
    console.log(nombreMes)
  },[nombreMes]) */
  const cambiarFiltro =  async (nro) =>{
   
/*     console.log(limitArc)
    console.log(skipArc) */
    if(nro !== filtroMes){
      setFiltroMes(nro)
    }

    if(nro == "0"){
      setSkipArc(0)
      setLimitArc(4)
      setNroPaginaArc(1)
      setMostrarBotonPDF(false)
      getConvocados(limitConv, skipConv);
      await getConvocadosArchivado(limitArc, skipArc);

      
    }else if(nro == "12"){
   
      setMostrarBotonPDF(true)
      let fechaInicio = ``
      let fechaFinal = ``

      if(numeroYear == 0){
        fechaInicio = `2024/${nro}/01`
        fechaFinal = `2025/01/01`
      }else if(numeroYear == 1){
        fechaInicio = `2023/${nro}/01`
        fechaFinal = `2024/01/01`
      }
      
      getConvocados(limitConv, skipConv);
      await getConvocadosArchivadosMes(fechaInicio, fechaFinal, limitArc, skipArc)

     
    }else {
     
      setMostrarBotonPDF(true)
      let fechaInicio = ``
      let fechaFinal = ``

      if(numeroYear == 0){
        fechaInicio = `2024/${nro}/01`
        fechaFinal = `2024/${parseInt(nro) + 1}/01`
      }else if(numeroYear == 1){
        fechaInicio = `2023/${nro}/01`
        fechaFinal = `2023/${parseInt(nro) + 1}/01`
      }
      
      getConvocados(limitConv, skipConv);
      await getConvocadosArchivadosMes(fechaInicio, fechaFinal, limitArc, skipArc);

      
    }

  }

 /*  console.log(loading) */
  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="col-lg-12 grid-margin stretch-card">
            <div className="card shadow">
              <div className="card-body">
                <div>
                  {
                    user?.rol?.rol == "jefe" ? null
                    :
                    <div className="float-right">
                    <Link to="/agregar-convocados">
                      <Tooltip title="Agregar Nuevo..." className="">
                        <AddBoxIcon>
                          <AddCircleIcon style={{ color: "#78ae62" }} />
                        </AddBoxIcon>
                      </Tooltip>
                    </Link>
                  </div>
                  }
                  
                  <h4 className="card-title">Lista De Convocados</h4>

                  {convocados?.length > 0 ? (
                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr align="center">
                            <th>#</th>
                            <th>Fecha</th>
                            <th>Cantidad De Informes</th>
                            <th>Acciones</th>
                          </tr>
                        </thead>
                        <tbody key={"tab"}>
                          {convocados?.map((item) => {
                            /* console.log(item) */
                            let fecha = new Date(
                              item?.fecha_convocados
                            ).toLocaleDateString("es-ES", {
                              weekday: "long",
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            });
                            const palabras = fecha.split(" ");
                            for (let i = 0; i < palabras.length; i++) {
                              palabras[i] =
                                palabras[i][0].toUpperCase() +
                                palabras[i].substring(1);
                            }
                            const fechaMayusculas = palabras.join(" ");
                            /*  console.log(item) */

                            return (
                              <tr align="center" key={`fila-${item?.fecha_convocados}`}>
                                <td className="py-1">
                                  <img src={LogoPortaPapeles} alt="image" />
                                </td>
                                <td>{fechaMayusculas}</td>
                                <td>{item?.datos?.length}</td>
                                <td>
                                  <Tooltip title="Ver Asistencias" className="">
                                    <Link to="/ver-asistencias-convocados">
                                      <button
                                        type="button"
                                        className="btn btn-inverse-success btn-icon mx-2"
                                        onClick={() =>
                                          getConvocadoGrupo(item?.datos)
                                        }
                                      >
                                        <i className="ti-layers-alt"></i>
                                      </button>
                                    </Link>
                                  </Tooltip>

                                  {
                                    user?.rol?.rol == "jefe" ? null
                                    :
                                    <Tooltip title="Editar Convocados" className=""
                                    >
                                      <Link to="/editar-convocados">
                                        <button
                                          type="button"
                                          className="btn btn-inverse-warning btn-icon mx-2"
                                          onClick={() =>
                                            getConvocadoGrupo(item?.datos)
                                          }
                                        >
                                          <i className="ti-pencil"></i>
                                        </button>
                                      </Link>
                                    </Tooltip>
                                  }
                                 

                                  {/* <button
                                    type="button"
                                    className="btn btn-inverse-danger btn-icon"
                                  >
                                    <i className="ti-trash"></i>
                                  </button> */}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>

                      <div className="wrapper">
                        <nav aria-label="Page navigation example">
                          <ul className="pagination">
                            <li className="page-item">
                              <button
                                className="page-link"
                                onClick={() => {
                                  setSkipConv(skipConv - limitConv),
                                    setNroPaginaConv(
                                      parseInt(nroPaginaConv - 1)
                                    );
                                }}
                                type="button"
                                disabled={skipConv == 0 ? true : false}
                              >
                                Anterior
                              </button>
                            </li>
                            <Paginacion
                              totalPaginas={totalPaginaConvocados}
                              nroPagina={nroPaginaConv}
                            />
                            <li className="page-item">
                              <button
                                type="button"
                                className="page-link"
                                onClick={() => {
                                  setSkipConv(skipConv + limitConv),
                                    setNroPaginaConv(
                                      parseInt(nroPaginaConv + 1)
                                    );
                                }}
                                disabled={
                                  skipConv >= totalPaginaConvocados.at(-1)
                                    ? true
                                    : false
                                }
                              >
                                Siguiente
                              </button>
                            </li>
                          </ul>
                        </nav>
                      </div>

                      {/* {partes_dias.length == 0 ? (
                      <div align="center" style={{marginTop: "20px"}}>
                        <h6>No hay Partes Del Dia Cargados</h6>
                      </div>
                    ) : null} */}
                    </div>
                  ) : (
                    <div align="center">
                      <p>No Hay Listas De Convocados</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-12 grid-margin stretch-card">
            <div className="card shadow">
              <div className="card-body">
                <div > 
                 
                <div className="float-right mx-2"> 
                    <div className="dropdown flex-md-grow-1 ">
                       
                       <label className="selectFiltroFecha" htmlFor="slct">
                        <select id="slct" onChange={(e)=>{cambiarFiltro(e.target.value), setNombreMes(e.target.selectedOptions[0].innerHTML)}}>
                          <option value="0" >Todos ({ numeroYear == 0 ? "2024" : "2023"})</option>
                          <option value="1" >Enero</option>
                          <option value="2" >Febrero</option>
                          <option value="3" >Marzo</option>
                          <option value="4" >Abril</option>
                          <option value="5" >Mayo</option>
                          <option value="6" >Junio</option>
                          <option value="7" >Julio</option>
                          <option value="8" >Agosto</option>
                          <option value="9" >Septiembre</option>
                          <option value="10" >Octubre</option>
                          <option value="11" >Noviembre</option> 
                          <option value="12" >Diciembre</option>
                        </select>
                        <svg>
                          <use xlinkHref="#select-arrow-down"></use>
                        </svg>
                      </label>
                      
                      {/* <svg className="sprites">
                        <symbol id="select-arrow-down" viewbox="0 0 10 6">
                          <polyline points="1 1 5 5 9 1"></polyline>
                        </symbol>
                        </svg> */}
                       
                     </div>
                </div>

                <div className="float-right mx-2"> 
                    <div className="dropdown flex-md-grow-1 ">
                       
                       <label className="selectFiltroFecha" htmlFor="slct">
                        <select id="slct" defaultValue={0} onChange={(e)=>{setNumeroYear(e.target.value)}}>
                          <option value="0" >2024</option>
                          <option value="1" >2023</option>
                        </select>
                        <svg>
                          <use xlinkHref="#select-arrow-down"></use>
                        </svg>
                      </label>
                      
                      {/* <svg className="sprites">
                        <symbol id="select-arrow-down" viewbox="0 0 10 6">
                          <polyline points="1 1 5 5 9 1"></polyline>
                        </symbol>
                        </svg> */}
                       
                     </div>
                </div>

                      <div className="float-right mx-2">
                  {mostrarBotonPDF && listaPDF?.length > 0 ? 
                 
                  <PDFDownloadLink
                  document={
                    <DocuListaMes
                      archivados={listaPDF}
                      nombreMes = {nombreMes}
                    />
                  }
                  fileName={"Asistencia-" + nombreMes + ".pdf"}
                  >
                      <Tooltip title="Descargar PDF Del Mes">
                    <button
                      type="button"
                      className="btn btn-inverse-warning btn-icon mx-2"
                    >
                      <i className="ti-import"></i>
                    </button>
                    </Tooltip>
                  </PDFDownloadLink>
                
                  : null}
                       </div>

                  <h4 className="card-title">Listas Archivadas</h4>
                  <button
                    className="btn btn-inverse-success btn-icon"
                    onClick={() => {
                      setMostrarTablaArc(!mostrarTablaArc);
                    }}
                  >
                    <i
                      className={
                        mostrarTablaArc
                          ? "ti-angle-double-up"
                          : "ti-angle-double-down"
                      }
                    ></i>
                  </button>

                  {mostrarTablaArc ? (
                    <>
                      {loading ? (
                       <div align = "center">
                        <Spinner/>
                       </div>
                      ) : (
                        <div className="table-responsive" >
                        <table className="table table-striped">
                          <thead>
                            <tr align="center">
                              <th>#</th>
                              <th>Fecha</th>
                              <th>Nombre Del Punto</th>
                              <th>Cantidad De Personas</th>
                              <th>Acciones</th>
                            </tr>
                          </thead>
                          <tbody>
                            {archivados?.map((item) => {
                              /* console.log(item) */
                              let fecha = new Date(
                                item?.fecha
                              ).toLocaleDateString("es-ES", {
                                weekday: "long",
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                              });
                              const palabras = fecha.split(" ");
                              for (let i = 0; i < palabras.length; i++) {
                                palabras[i] =
                                  palabras[i][0].toUpperCase() +
                                  palabras[i].substring(1);
                              }
                              const fechaMayusculas = palabras.join(" ");
                               /* console.log(`fila-${item?.uid}`) */
                              /* console.log(item?.punto) */
                              return (
                                <tr align="center"  key={`fila-${item?.uid}`}>
                                  <td className="py-1">
                                    <img src={LogoPortaPapeles} alt="image" />
                                  </td>
                                  <td>{fechaMayusculas}</td>
                                  <td>{
                                  item?.punto?.tipo == "PuntoBarrio"
                                  ? item?.punto?.barrio
                                  : item?.punto?.tipo == "PuntoInterior"
                                  ? item?.punto?.barrio
                                  : item?.punto?.nombre}</td>
                                  <td>{item?.lista?.length}</td>
                                  <td>
                                    
                                      <PDFDownloadLink
                                        document={
                                          <DocuAsistencias
                                            puntoAsistencia={
                                              item?.punto?.tipo == "PuntoBarrio" || item?.punto?.tipo == "PuntoInterior"
                                              ? item?.punto?.barrio
                                              : item?.punto?.nombre
                                              }
                                            fechaAsistencia={fechaMayusculas}
                                            lista={item?.lista}
                                          />
                                        }
                                        fileName={
                                          "Asistencia " +
                                          item?.punto?.nombre +
                                          "-" +
                                          fechaMayusculas +
                                          ".pdf"
                                        }
                                      >
                                        <Tooltip title="Descargar PDF">
                                        <button
                                          type="button"
                                          className="btn btn-inverse-warning btn-icon mx-2"
                                        >
                                          <i className="ti-import"></i>
                                        </button>
                                        </Tooltip>
                                      </PDFDownloadLink>

                                      <Tooltip title="Detalles">
                                      <button
                                      type="button"
                                      className="btn btn-inverse-info btn-icon mx-2"
                                      onClick={() => {
                                        abrirModal(!mostrarModal, item);
                                      }}
                                    >
                                      <i className="ti-eye"></i>
                                    </button>
                                      </Tooltip>
                                    
                                      {
                                        user?.rol?.rol == "jefe" ? null
                                        :
                                        <>
                                        <Tooltip title="Activar">
                                    <button
                                      type="button"
                                      className="btn btn-inverse-success btn-icon mx-2"
                                      onClick={() => {
                                        botonEstado(item?.uid, item?.vigente);
                                      }}
                                    >
                                      <i className="ti-archive"></i>
                                    </button>
                                    </Tooltip>
                                    <Tooltip title="Eliminar">
                                    <button
                                      type="button"
                                      className="btn btn-inverse-danger btn-icon mx-2"
                                      onClick={() => {
                                        eliminarLogLista(item?.uid, item?.punto);
                                      }}
                                    >
                                      <i className="ti-trash"></i>
                                    </button>
                                    </Tooltip>
                                        </>
                                      }
                                    
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>

                      {
                        archivados?.length > 0 ?
                        <div className="wrapper">
                        <nav aria-label="Page navigation example">
                          <ul className="pagination">
                            <li className="page-item">
                              <button
                                className="page-link"
                                onClick={() => {
                                  setSkipArc(skipArc - limitArc),
                                    setNroPaginaArc(
                                      parseInt(nroPaginaArc - 1)
                                    );
                                }}
                                type="button"
                                disabled={skipArc == 0 ? true : false}
                              >
                                Anterior
                              </button>
                            </li>
                            <Paginacion
                              totalPaginas={totalPaginaArchivados}
                              nroPagina={nroPaginaArc}
                            />
                            <li className="page-item">
                              <button
                                type="button"
                                className="page-link"
                                onClick={() => {
                                  setSkipArc(skipArc + limitArc),
                                    setNroPaginaArc(
                                      parseInt(nroPaginaArc + 1)
                                    );
                                }}
                                disabled={
                                  skipArc >= totalPaginaArchivados?.at(-1)
                                    ? true
                                    : false
                                }
                              >
                                Siguiente
                              </button>
                            </li>
                          </ul>
                        </nav>
                      </div>
                      :
                      <div align="center">
                        <p>...</p>
                      </div>
                      }
                        
                        {/* {partes_dias.length == 0 ? (
                    <div align="center" style={{marginTop: "20px"}}>
                      <h6>No hay Partes Del Dia Cargados</h6>
                    </div>
                  ) : null} */}
                        
                      </div>
                      )}
                    </>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
      <ModalDetallesPlanilla
        mostrarModal={mostrarModal}
        abrirModal={abrirModal}
        data={dataModal}
      />

    
    </Container>
  );
};

/* Convocados.propTypes = {
  getConvocados: PropTypes.func.isRequired,
  getConvocadosArchivado: PropTypes.func.isRequired,
  getConvocadoGrupo: PropTypes.func.isRequired,
  archivados: PropTypes.object.isRequired,
  cambiarEstadoLista: PropTypes.func.isRequired,
  eliminarPlanillaLog: PropTypes.func.isRequired,
}; */

const mapStateToProps = (state) => ({
  lista: state.asistenciaReducer,
  auth: state.auth
});

export default connect(mapStateToProps, {
  eliminarPlanillaLog,
  getConvocadosArchivado,
  getConvocados,
  getConvocadoGrupo,
  cambiarEstadoLista,
  getConvocadosArchivadosMes
})(Convocados);
