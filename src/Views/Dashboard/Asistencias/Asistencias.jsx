import PropTypes from "prop-types";
import react, { useEffect, useState } from "react";
import { connect } from "react-redux";

import Container from "../../../Components/Layouts/Container/Container";
import Footer from "../../../Components/Layouts/Footers/Footer";
import { getAsistencias,cambiarEstadoLista,getAsistenciaUnica } from "../../../Redux/Actions/asistencia.action";
import { Link } from "react-router-dom";
import Spinner from "../../../Components/Layouts/Spinners/Spinner";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import imgArchivar from "../../../Components/Assets/Images/Icons/archivar.gif"
import { Tooltip } from "@mui/material";
import LogoPortaPapeles from "../../../Components/Assets/Images/Icons/ClipboardLogo.webp"

const Asistencias = ({
  getAsistencias,
  cambiarEstadoLista,
  getAsistenciaUnica,
  lista: { asistenciaPunto, loading },
}) => {
  useEffect(() => {
    getAsistencias();
  }, []);

  const MySwal = withReactContent(Swal);
  const botonEstado = (obj , id, valor) => {
    /* console.log(obj) */
    let asistenciasIncompletas = 0;
    const data = {
      vigente: !valor
    }

    for (let i = 0; i < obj.length; i++) {
      const element = obj[i]?.asistencia?.length
      if(element == 0){
        asistenciasIncompletas = asistenciasIncompletas + 1
      }
    }

    /* console.log(asistenciasIncompletas) */

    if(asistenciasIncompletas > 0 ){
      return MySwal.fire({
        title:  "Faltan Registrar Asistencias" ,
        icon: "error",
        confirmButtonColor: "#cf023b",
        cancelButtonColor: "#3085d6",
        cancelButtonText: "Cancelar!",
        confirmButtonText: "Volver Atras",
      })
    }else{
      return MySwal.fire({
        title:  "¿Quieres Archivar La Planilla?" ,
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
          cambiarEstadoLista(id,data );
          /* console.log("listo") */
          Swal.fire("Listo!", "La Planilla Fue Archivada.", "success").then(
            (resultClose) => {
              getAsistencias()
              
            }
          );
        }
      });
    }
  };

   /* console.log(loading) */
  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="col-lg-12 grid-margin stretch-card">
            <div className="card shadow">
              <div className="card-body">
                <div>
                  <h4 className="card-title">Asistencias De Hoy</h4>

                  {asistenciaPunto.length > 0 ? (
                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr align="center">
                            <th>#</th>
                            <th>Fecha De La Lista</th>
                            <th>Punto</th>
                            <th>Tomar Asistencia</th>
                            <th>Finalizar</th>
                          </tr>
                        </thead>
                        <tbody>
                          {
                            asistenciaPunto?.map((item) => {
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
                               /* console.log(item) */
                              if(item?.vigente == true){
                                return (
                                  <tr align="center" key={item?.uid}>
                                    <td className="py-1">
                                      <img
                                        src={LogoPortaPapeles}
                                        alt="image"
                                      />
                                    </td>
                                    <td>{fechaMayusculas}</td>
                                    <td>{item?.punto?.nombre}</td>
                                    <td>
                                      <Link to="/agregar-asistencia">
                                        <button
                                          type="button"
                                          className="btn btn-inverse-success btn-icon"
                                          onClick={()=>{getAsistenciaUnica(item)}}
                                        >
                                          <i className="ti-check-box"></i>
                                        </button>
                                      </Link>
                                    </td>
                                    <td>
                                    <Tooltip
                                      title="Guarda La Lista Del Dia"
                                    >
                                      <button
                                          type="button"
                                          className="btn btn-inverse-info btn-icon"
                                          onClick={()=>{botonEstado(item?.lista, item?.uid, item?.vigente)}}
                                        >
                                          <i className="ti-archive"></i>
                                        </button>
                                    </Tooltip>
                                        
                                    </td>
                                  </tr>
                                );
                              }
                            })}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div align="center">
                      <p>No Hay Planilla Activa</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </Container>
  );
};

/* Asistencias.propTypes = {
  getAsistencias: PropTypes.func.isRequired,
  getAsistenciaUnica: PropTypes.func.isRequired,
  asistenciaPunto: PropTypes.object.isRequired,
  cambiarEstadoLista: PropTypes.func.isRequired,
}; */

const mapStateToProps = (state) => ({
  lista: state.asistenciaReducer,
});

export default connect(mapStateToProps, { getAsistencias, getAsistenciaUnica, cambiarEstadoLista })(Asistencias);
