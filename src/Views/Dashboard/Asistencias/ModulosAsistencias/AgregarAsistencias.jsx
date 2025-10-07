import PropTypes from "prop-types";
import react, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Link } from "react-router-dom";
import Container from "../../../../Components/Layouts/Container/Container";
import Footer from "../../../../Components/Layouts/Footers/Footer";
import {
  getAsistencias,
  guardarAsistencia,
} from "../../../../Redux/Actions/asistencia.action";
import Spinner from "../../../../Components/Layouts/Spinners/Spinner";
import ModalAsistencias from "./ModalAsistencias";

const AgregarAsistencias = ({
  guardarAsistencia,
  lista: { asistenciaUnicaPunto, loading },
}) => {
  /*  console.log(asistenciaUnicaPunto) */

  

  const [optSmModalAsistencia, setOptSmModalAsistencia] = useState(false);
  const [datosPersona, setDatosPersona] = useState(false);

  const toggleShowCambioInicial = (data) => {
    setDatosPersona(data);
    setOptSmModalAsistencia(!optSmModalAsistencia);
  };

  const [arrayAsistencia, setArrayAsistencia] = useState(asistenciaUnicaPunto);
  const crearArrayAsistencia = async (datos) => {
    /*  setArrayAsistencia([
        ...arrayAsistencia,
        datos
      ]) */
    /*   console.log(arrayAsistencia[0].lista)
      console.log(datos?._id) */
      /* console.log(arrayAsistencia) */

    const remove = await removeIndex(arrayAsistencia.lista, datos?._id);

    arrayAsistencia.lista.splice(remove, 1);
    arrayAsistencia.lista.push(datos);
  };

  const removeIndex = (list, value) => {
    for (let i = 0; i < list.length; i++) {
      /*  console.log(list) */
      if (list[i]._id === value) {
        /*   console.log(list) */
        return i;
      }
    }
  };
  /*   */
  const [isLoading, setIsLoading] = useState(false);
  const enviarAsistencia = async () => {
    setIsLoading(true);
    let idAsistencia = arrayAsistencia.uid;
    await guardarAsistencia(idAsistencia, arrayAsistencia.lista);
    setIsLoading(false);
  };

  const[fechaConvertida, setFechaConvertirda] = useState("")
  useEffect(()=>{
    if(arrayAsistencia?.fecha){
      let fecha = new Date(
        arrayAsistencia?.fecha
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
      let fechaMayusculas = palabras.join(" ");
      setFechaConvertirda(fechaMayusculas)
    }
  },[arrayAsistencia])

 /*  console.log(arrayAsistencia) */
  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="col-lg-12 grid-margin stretch-card">
            <div className="card shadow">
              {arrayAsistencia ? (
                <div class="card-body">
                  <div>
                    <div className="float-right">
                      {isLoading ? (
                        <Spinner />
                      ) : (
                        <button
                          type="button"
                          class="btn btn-outline-success btn-icon-text"
                          onClick={() => {
                            enviarAsistencia();
                          }}
                        >
                          <i class="ti-upload btn-icon-prepend"></i>
                          Guardar Asistencias
                        </button>
                      )}
                    </div>
                    <h4 className="card-title">
                      <Link to="/asistencias">
                        <button
                          type="button"
                          class="btn btn-inverse-success btn-icon"
                        >
                          <i class="ti-arrow-left"></i>
                        </button>
                      </Link>{" "}
                      Lista De Asistencia : {fechaConvertida}
                    </h4>
                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr align="center">
                            <th>#</th>
                            <th>Nombre Del Convocado</th>
                            <th>Funciones</th>
                            <th>Hora De Entrada</th>
                            <th>Hora De Salida</th>
                            <th>Asistencia</th>
                          </tr>
                        </thead>
                        <tbody>
                          {
                            arrayAsistencia?.lista?.map((data) => {
                               /* console.log(data) */

                              return (
                                <tr align="center" key={data?.nombreCompleto}>
                                  <td className="py-1">
                                    <img
                                      src="https://clipart-library.com/images/Bcar7E4di.png"
                                      alt="image"
                                    />
                                  </td>
                                  <td>{data?.nombreCompleto}</td>
                                  <td>{data?.funcion}</td>
                                  <td>
                                    {data?.asistencia?.length > 0 ? (
                                      <>
                                        {data?.asistencia?.map((item) => {
                                          return item?.horaDeLlegada;
                                        })}
                                      </>
                                    ) : (
                                      "Sin Hora De LLegada"
                                    )}
                                  </td>
                                  <td>
                                    {data?.asistencia?.length > 0 ? (
                                      <>
                                        {data?.asistencia?.map((item) => {
                                          return item?.horaDeSalida;
                                        })}
                                      </>
                                    ) : (
                                      "Sin Hora De Salida"
                                    )}
                                  </td>
                                  <td>
                                    {data?.asistencia?.length > 0 ? (
                                      <>
                                        {data?.asistencia?.map((item) => {
                                          if (item?.presente == true) {
                                            return (
                                              <a>
                                                <label
                                                  className="badge badge-success"
                                                  style={{ cursor: "pointer" }}
                                                  onClick={() => {
                                                    toggleShowCambioInicial(
                                                      data
                                                    );
                                                  }}
                                                >
                                                  Presente
                                                </label>
                                              </a>
                                            );
                                          } else if (item?.tardanza == true) {
                                            return (
                                              <a
                                                onClick={() => {
                                                  toggleShowCambioInicial(data);
                                                }}
                                              >
                                                <label
                                                  className="badge badge-warning"
                                                  style={{ cursor: "pointer" }}
                                                >
                                                  Tardanza
                                                </label>
                                              </a>
                                            );
                                          } else if (item?.falta == true) {
                                            return (
                                              <a>
                                                <label
                                                  className="badge badge-danger"
                                                  style={{ cursor: "pointer" }}
                                                  onClick={() => {
                                                    toggleShowCambioInicial(
                                                      data
                                                    );
                                                  }}
                                                >
                                                  Falta
                                                </label>
                                              </a>
                                            );
                                          } else {
                                            return (
                                              <a>
                                                <label
                                                  className="badge badge-info"
                                                  style={{ cursor: "pointer" }}
                                                  onClick={() => {
                                                    toggleShowCambioInicial(
                                                      data
                                                    );
                                                  }}
                                                >
                                                  Todavia No Se Registro Su
                                                  Asistencia
                                                </label>
                                              </a>
                                            );
                                          }
                                        })}
                                      </>
                                    ) : (
                                      <>
                                        <a>
                                          <label
                                            className="badge badge-info"
                                            style={{ cursor: "pointer" }}
                                            onClick={() => {
                                              toggleShowCambioInicial(data);
                                            }}
                                          >
                                            Seleccionar
                                          </label>
                                        </a>
                                      </>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : (
                <div align="center">
                  <Spinner />
                </div>
              )}
              <ModalAsistencias
                optSmModalAsistencia={optSmModalAsistencia}
                setOptSmModalAsistencia={setOptSmModalAsistencia}
                datosPersona={datosPersona}
                crearArrayAsistencia={crearArrayAsistencia}
                setDatosPersona={setDatosPersona}
              />
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </Container>
  );
};

/* AgregarAsistencias.propTypes = {
  
  asistenciaPunto: PropTypes.object.isRequired,
  guardarAsistencia: PropTypes.func.isRequired,
};
 */
/* getAsistencias: PropTypes.func.isRequired, */
const mapStateToProps = (state) => ({
  lista: state.asistenciaReducer,
});

export default connect(mapStateToProps, { guardarAsistencia })(
  AgregarAsistencias
); /*  */
