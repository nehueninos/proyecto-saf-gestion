import Footer from "../../../../Components/Layouts/Footers/Footer";
import Container from "../../../../Components/Layouts/Container/Container";
import { Link } from "react-router-dom";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import AddBoxIcon from "@mui/icons-material/AddBox";
import Tooltip from "@mui/material/Tooltip";
import PropTypes from "prop-types";
import react, { useEffect, useState, useRef } from "react";
import { connect } from "react-redux";
import {
  getCronograma,
  actualizarCronograma,
  actualizarEstadoCronograma,
} from "../../../../Redux/Actions/cronograma.action";
import { mostrarPunto } from "../../../../Redux/Actions/puntos.action";
import "./StyleCronograma/PanelCronograma.css";
import * as yup from "yup";
import { Field, Form, Formik } from "formik";
import MensajeErrorInput from "../../../../Components/Layouts/Alertas/MensajeErrorInput";
import Select from "react-select";
import Spinner from "../../../../Components/Layouts/Spinners/Spinner";
import imgCalendario from "../../../../Components/Assets/Images/Icons/calendario.gif";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import imgCamion from "../../../../Components/Assets/Images/Icons/distribuidores.png"

const Cronograma = ({
  getCronograma,
  cronogramas: { cronograma, loading },
  mostrarPunto,
  actualizarCronograma,
  actualizarEstadoCronograma,
  punto: { puntos },
}) => {
  useEffect(() => {
    getCronograma();
    mostrarPunto();
  }, []);

  /*   console.log(cronograma); */

  const [cardCheck, setCardCheck] = useState(null);
  const fechaActual = new Date();
  const anio = fechaActual.getFullYear();
  const mes = ("0" + (fechaActual.getMonth() + 1)).slice(-2);
  const dia = ("0" + fechaActual.getDate()).slice(-2);

  const [inputFecha, setInputFecha] = useState(`${anio}-${mes}-${dia}`);

  const [datosTemporal, setDatosTemporal] = useState([]);

  const [optionsArray, setOptionsArray] = useState([]);

  useEffect(() => {
    let arrayNewOptions = [];
    let option;
    if (puntos.length > 0) {
      for (var i = 0; i < puntos.length; i++) {
        if (
          puntos[i].mostrarPunto == true
        ) {
          if (
            puntos[i].tipo == "PuntoBarrio" ||
            puntos[i].tipo == "PuntoInterior"
          ) {
            option = {
              value: `${puntos[i]?.uid}`,
              label: `📌 ${puntos[i]?.barrio}`,
              nombreConsorcio: ``,
            };
          } else {
            option = {
              value: `${puntos[i]?.uid}`,
              label: `📌 ${puntos[i]?.nombre}`,
              nombreConsorcio: ``,
            };
          }
          arrayNewOptions.push(option);
        }
      }
      setOptionsArray(arrayNewOptions);
    }
  }, [puntos]);

  const [selectData, setSelectData] = useState([]);

  const [inputNombreConsorcio, setInputNombreConsorcio] = useState("");
  const [indexInputNombre, setIndexInputNombre] = useState(null);

  const completarDatos = async (text, data, index) => {
    // Recorro mi arreglo para obtener los datos
    setInputNombreConsorcio(text);
    setIndexInputNombre(index);

    selectData[index] = {
      value: data?.value,
      label: data?.label,
      puntoNombre: data?.value,
      nombreConsorcio: text,
    };
  };

  const MySwal = withReactContent(Swal);
  const botonEstado = (id, idCronogramaPunto, valor) => {
   /*  console.log(id, idCronogramaPunto, valor); */

    const data = {
      publicado: !valor,
    };

    return MySwal.fire({
      title: valor
        ? "¿Quieres Desactivar El Cronograma?"
        : "¿Quieres Activar El Cronograma?",
      imageUrl: imgCalendario,
      imageWidth: 100,
      imageHeight: 100,
      showCancelButton: true,
      confirmButtonColor: "#0a996f",
      cancelButtonColor: "#3085d6",

      cancelButtonText: "Cancelar!",
      confirmButtonText: "Aceptar",
    }).then((result) => {
      if (result.isConfirmed) {
        actualizarEstadoCronograma(id, idCronogramaPunto, data);
        Swal.fire("Listo!", "Cronograma Actualizado.", "success").then(
          (resultClose) => {
            getCronograma();
            setCardCheck(null);
            setDataEstadoItem(null);
          }
        );
      }
    });
  };

  const [isLoading, setIsLoading] = useState(false);
  const handleAdd = async (values) => {
    /*  console.log(values)
    console.log(selectData)
 */
    setIsLoading(true);
    let idCronograma = cronograma[0]?.uid;
    let idCronogramaPunto = cardCheck;

    let data = {
      fecha: values.fecha + "T07:30",
      puntos: selectData,
    };

    await actualizarCronograma(idCronograma, idCronogramaPunto, data);
    setIsLoading(false);
    getCronograma();
  };

  const [dataEstadoItem, setDataEstadoItem] = useState();

  const seleccionarPunto = (item) => {
    /* console.log(item) */
    setInputNombreConsorcio("");
    setIndexInputNombre(null);
    setSelectData([]);
    setDataEstadoItem("");

    const fechaActual = new Date(item?.fecha);
    const anio = fechaActual.getFullYear();
    const mes = ("0" + (fechaActual.getMonth() + 1)).slice(-2);
    const dia = ("0" + fechaActual.getDate()).slice(-2);

    setInputFecha(`${anio}-${mes}-${dia}`);

    let valoresGuardados = []
    for (var i = 0; i < item?.puntos?.length; i++) {
      let obj = item?.puntos[i]
      valoresGuardados.push({
        value: obj?.puntoNombre?._id,
        label: `📌 ${obj?.puntoNombre?.nombre}`,
        puntoNombre: obj?.puntoNombre?._id,
        nombreConsorcio: obj?.nombreConsorcio,
      })
    }

    setSelectData(valoresGuardados)

    if (cardCheck) {
      if (item?._id == cardCheck) {
        setCardCheck(null);
        setDataEstadoItem("");
        
      } else {
        setCardCheck(item?._id);
        setDataEstadoItem(item?.publicado);
      }
    } else {
      setCardCheck(item?._id);
      setDataEstadoItem(item?.publicado);
    }
  };

  const formikRef = useRef();
  const schemaFormCronograma = yup.object().shape({
    fecha: yup.date().required("Falta La Fecha Del Programa"),
  });

  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div
            className="col-lg-12 grid-margin stretch-card"
            /* style={{ height: "95%" }} */
          >
            <div className="card shadow">
              <div className="card-body">
                <div>
                  {/* <div className="float-right">
                    <Link to="/agregar-cronograma">
                      <Tooltip title="Agregar Nuevo..." className="">
                        <AddBoxIcon>
                          <AddCircleIcon style={{ color: "#78ae62" }} />
                        </AddBoxIcon>
                      </Tooltip>
                    </Link>
                  </div> */}
                  <h4 className="card-title">Cronograma</h4>
                </div>
                <div className="container two-col-example">
                  <div className="row">
                    <div className="col-lg-6 col-xs-12">
                      <h2 className="h2Cronograma">Lista</h2>
                      {cronograma.length > 0 ? (
                        <>
                          {cronograma[0]?.detalles?.map((item) => {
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
                            if (item?.publicado == true) {
                              return (
                                /* cardCronograma-deck mb-1 text-center cardCronogramaCheck */
                                <div
                                  className={
                                    cardCheck == item?._id
                                      ? "cardCronograma-deck mb-1 text-center cardCronogramaCheck"
                                      : "cardCronograma-deck mb-1 text-center"
                                  }
                                  onClick={() => {
                                    seleccionarPunto(item);
                                  }}

                                  key={item?.uid}
                                >
                                  <div className="cardCronograma mb-4 box-shadow">
                                    <div className="card-body">
                                      <i className="ti-calendar com-icon"></i>
                                      <h4 className="h4Cronograma card-title pricing-card-title">
                                        {fechaMayusculas}
                                      </h4>
                                      {item?.puntos?.map((puntos) => {
                                        return (
                                          <p className="mt-3 mb-4 pCronograma" key={puntos?.puntoNombre?.nombre}>
                                            📌 {puntos?.puntoNombre?.nombre}
                                          </p>
                                        );
                                      })}
                                    </div>
                                    {cardCheck == item?._id ? (
                                      <div className="card-footer cardFooterCronograma">
                                        <i
                                          className="ti-check"
                                          style={{ color: "green" }}
                                        ></i>
                                      </div>
                                    ) : null}
                                  </div>
                                </div>
                              );
                            }
                          })}
                        </>
                      ) : null}
                    </div>

                    <div className="col-lg-6 col-xs-12">
                      {cardCheck ? (
                        <>
                          <h2 className="h2Cronograma">Cronograma </h2>
                          <div align="center">
                            {dataEstadoItem ? (
                              <label className="pCronograma badge badge-success">
                                Publicado
                              </label>
                            ) : (
                              <label className="pCronograma badge badge-danger">
                                Oculto
                              </label>
                            )}
                          </div>

                          <div className="list-group">
                            <Formik
                              enableReinitialize={true}
                              innerRef={formikRef}
                              initialValues={{
                                fecha: inputFecha,
                              }}
                              onSubmit={handleAdd}
                              validationSchema={schemaFormCronograma}
                            >
                              {({ isSubmitting, dirty }) => (
                                <Form
                                  id="formAuthentication"
                                  className="form-group"
                                >
                                  <div /* className="row justify-content-around" */
                                  >
                                    <div className="mb-3">
                                      <label className="form-label">
                                        Fecha
                                      </label>
                                      <div className="content-inputs">
                                        <Field
                                          type="date"
                                          className="form-control"
                                          name="fecha"
                                          placeholder="Por favor ingrese la fecha"
                                          onChange={(e) => {
                                            setInputFecha(e.target.value);
                                          }}
                                        />
                                        <MensajeErrorInput
                                          name="fecha"
                                          className="alert alert-danger"
                                        />
                                      </div>
                                    </div>

                                    <div className="mb-3">
                                      <label className="form-label">
                                        Seleccione un Punto
                                      </label>
                                      <div className="content-inputs">
                                        <Select
                                          isMulti
                                          name="puntoNombre"
                                          options={optionsArray}
                                          className="basic-multi-select"
                                          classNamePrefix="select"
                                          placeholder="Seleccionar puntos..."
                                          onChange={(e) => {
                                            setSelectData(e);
                                          }}
                                          value={selectData}
                                        />
                                        <MensajeErrorInput
                                          name="puntoNombre"
                                          className="alert alert-danger"
                                        />
                                      </div>
                                    </div>

                                    {selectData?.length > 0 &&
                                      selectData?.map((data, i) => {
                                        /*    console.log(data, i) */
                                        return (
                                          <div className="mb-3" key={i}>
                                            <label className="form-label">
                                              Nombre Consorcio Del Punto:{" "}
                                              {data?.label}
                                            </label>
                                            <div className="content-inputs">
                                              <Field
                                                type="text"
                                                className="form-control"
                                                value={
                                                  i == indexInputNombre
                                                    ? inputNombreConsorcio
                                                    : data?.nombreConsorcio
                                                }
                                                placeholder="Por favor ingrese el nombre del consorcio"
                                                onChange={(e) => {
                                                  completarDatos(
                                                    e.target.value,
                                                    data,
                                                    i
                                                  );
                                                }}
                                              />
                                            </div>
                                          </div>
                                        );
                                      })}
                                  </div>
                                  {isLoading ? (
                                    <div align="center">
                                      <Spinner />
                                    </div>
                                  ) : (
                                    <div className="main-button">
                                      <button
                                        type="submit"
                                        className="btn btn-primary mx-2"
                                      >
                                        Actualizar Cronograma
                                      </button>
                                      {dataEstadoItem ? (
                                        <button
                                          type="button"
                                          className="btn btn-danger mx-2"
                                          onClick={() => {
                                            botonEstado(
                                              cronograma[0]?.uid,
                                              cardCheck,
                                              dataEstadoItem
                                            );
                                          }}
                                        >
                                          Ocultar Cronograma
                                        </button>
                                      ) : (
                                        <button
                                          type="button"
                                          className="btn btn-success mx-2"
                                          onClick={() => {
                                            botonEstado(
                                              cronograma[0]?.uid,
                                              cardCheck,
                                              dataEstadoItem
                                            );
                                          }}
                                        >
                                          Mostrar Cronograma
                                        </button>
                                      )}
                                    </div>
                                  )}
                                </Form>
                              )}
                            </Formik>
                          </div>
                        </>
                      ) : 
                      
                      <div align="center">
                        <img src={imgCamion} alt="Logo" width={400}></img>
                        <p>Seleccionar un Cronograma</p>
                      </div>
                      }
                    </div>
                  </div>
                </div>
                <hr className="hr-text" data-content="Cronogromas Ocultos"/>

                <div className="container">
                  <div className="cardCronograma-deck mb-3 text-center">
                    {cronograma.length > 0 ? (
                      <react.Fragment key={"tbCronograma"}>
                        {cronograma[0]?.detalles?.map((item) => {
                          let fecha = new Date(item?.fecha).toLocaleDateString(
                            "es-ES",
                            {
                              weekday: "long",
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          );
                          const palabras = fecha.split(" ");
                          for (let i = 0; i < palabras.length; i++) {
                            palabras[i] =
                              palabras[i][0].toUpperCase() +
                              palabras[i].substring(1);
                          }
                          const fechaMayusculas = palabras.join(" ");
                          /* console.log(item) */
                          if (item?.publicado == false) {
                            return (
                              /* cardCronograma-deck mb-1 text-center cardCronogramaCheck */
                              
                              <div className={
                                cardCheck == item?._id
                                  ? "cardCronograma cardCronogramaDesactivadosActivo mb-4 box-shadow"
                                  : "cardCronograma cardCronogramaDesactivados mb-4 box-shadow"
                              }
                              onClick={() => {
                                seleccionarPunto(item)
                               
                              }}
                              key={item?._id}
                              >
                                <div className="card-body">
                                  <i className="fas fa-shield-alt fa-4x com-icon"></i>
                                  <h4 className="h4Cronograma card-title pricing-card-title">
                                    {fechaMayusculas}
                                  </h4>
                                  {item?.puntos?.map((puntos) => {
                                    return (
                                      <p className="mt-3 mb-4 pCronograma" key={puntos?.puntoNombre?.nombre}>
                                        📌 {puntos?.puntoNombre?.nombre}
                                      </p>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          }
                        })}
                      </react.Fragment>
                    ) : <p>No Hay Cronogramas Ocultos</p>}
                  </div>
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

/* Cronograma.propTypes = {
  getCronograma: PropTypes.func.isRequired,
  actualizarCronograma: PropTypes.func.isRequired,
  actualizarEstadoCronograma: PropTypes.func.isRequired,
  cronograma: PropTypes.object.isRequired,
  mostrarPunto: PropTypes.func.isRequired,
}; */

const mapStateToProps = (state) => ({
  cronogramas: state.cronogramaReducer,
  punto: state.puntosReducer,
});

export default connect(mapStateToProps, {
  getCronograma,
  mostrarPunto,
  actualizarCronograma,
  actualizarEstadoCronograma,
})(Cronograma);
