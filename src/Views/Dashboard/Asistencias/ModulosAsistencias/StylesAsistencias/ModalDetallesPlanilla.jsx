import react, { useEffect, useState } from "react";
/* import Button from 'react-bootstrap/Button'; */
import PropTypes from "prop-types";

import { connect } from "react-redux";
import Modal from "react-bootstrap/Modal";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { PDFDownloadLink } from "@react-pdf/renderer";
import DocuAsistencias from "../../PDF/DocuAsistencias";
import LibraryAddIcon from "@mui/icons-material/LibraryAdd";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import FileDownloadDoneIcon from "@mui/icons-material/FileDownloadDone";
import ClearIcon from "@mui/icons-material/Clear";
import axios from "axios";
import Spinner from "../../../../../Components/Layouts/Spinners/Spinner";
import '../StylesAsistencias/ModalDetallesPlanilla.css'
const ModalDetallesPlanilla = ({ mostrarModal, abrirModal, data, auth: { user } }) => {
  /* console.log(data) */
  const [fechaNueva, setFechaNueva] = useState("");
  const [mostrarInputJus, setMostrarInputJus] = useState(null);
  const [valueInput, setValueInput] = useState("");
  useEffect(() => {
    if (data?.fecha) {
      setValueInput("");
      setMostrarInputJus(null);
      let fecha = new Date(data?.fecha).toLocaleDateString("es-ES", {
        weekday: "long",
        year: "numeric",
        month: "short",
        day: "numeric",
      });
      const palabras = fecha.split(" ");
      for (let i = 0; i < palabras.length; i++) {
        palabras[i] = palabras[i][0].toUpperCase() + palabras[i].substring(1);
      }
      let fechaMayusculas = palabras.join(" ");
      setFechaNueva(fechaMayusculas);
    }
  }, [data]);

  const menuNotificaciones = (i) => {
    if (mostrarInputJus == i) {
      setMostrarInputJus(null);
      setValueInput("");
    } else {
      setMostrarInputJus(i);
    }
  };

  const cerrarMenuNotificaciones = () => {
    setMostrarInputJus(null);
    setValueInput("");
  };


  const[isLoading, setIsLoading] = useState(false)
  const guardarNuevosDatos = async (idLista, idUser) => {
    setIsLoading(true)
    const config = {headers : {"Content-type": "application/json"}}
    let nuevaJustificacion = {
      justificacionFalta: valueInput
    }
    try {
      const resp = await axios.post(`https://soberaniabackend.onrender.com/api/crear-justificacion/${idLista}/${idUser}`, nuevaJustificacion, config)
      if(resp.status == 200){
          /* console.log("enviado") */
          setMostrarInputJus(null);
          setValueInput("");
          abrirModal(false)
      }else{
        console.log("error")
      }
      setIsLoading(false)
    
    } catch (error) {
        console.log(error)
    }
      
  };

  return (
    <>
      <Modal
        show={mostrarModal}
        onHide={() => abrirModal(false)}
        scrollable={true}
        aria-labelledby="example-custom-modal-styling-title"
      >
        <Modal.Header>
          <Modal.Title id="example-custom-modal-styling-title">
            Planilla Del Punto{" "}
            <strong>
              {data?.punto?.tipo == "PuntoBarrio" ||
              data?.punto?.tipo == "PuntoInterior"
                ? data?.punto?.barrio
                : data?.punto?.nombre}
            </strong>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="container">
            <div className="text-right">
              {" "}
              <i className="fa fa-close close" data-dismiss="modal"></i>{" "}
            </div>

            <div className="px-4 ">
              <h5 className="text-uppercase">{fechaNueva}</h5>

              {/* <h5 className="mt-5 theme-color mb-5">Thanks for your order</h5> */}

              <span className="theme-color">Planilla</span>
              <div className="mb-3">
                <hr className="new1" />
              </div>

              {data?.lista?.map((item, i) => {
                /* console.log(item) */
                /*  console.log("===========")
                console.log(item?.nombreCompleto)
                console.log(i)
                console.log("===========") */
                return (
                  <div key={item?._id}>
                    <div className="d-flex justify-content-between ">
                      <span className="font-weight-bold">
                        {item?.nombreCompleto}
                      </span>
                      <span className="text-muted">{item?.funcion}</span>
                    </div>

                    <div
                      className="d-flex justify-content-between"
                      key={"asistencia"}
                    >
                      {item?.asistencia?.length > 0 ? (
                        <div>
                          {item?.asistencia?.map((estado) => {
                            if (estado?.presente == true) {
                              return (
                                <label
                                  className="badge badge-success"
                                  key={"presente"}
                                >
                                  Presente
                                </label>
                              );
                            } else if (estado?.tardanza == true) {
                              return (
                                <label
                                  className="badge badge-warning"
                                  key={"tardanza"}
                                >
                                  Tardanza
                                </label>
                              );
                            } else if (estado?.falta == true) {
                              return (
                                <>
                                  <label
                                    className="badge badge-danger"
                                    key={"falta"}
                                  >
                                    Falta
                                  </label>
                                  {
                                    user?.rol?.rol == "jefe" ? null
                                    :
                                    <>
                                    {mostrarInputJus == i ? (
                                    <Tooltip title="Cerrar Justificaciones..."
                                      className=""
                                    >
                                      <IconButton
                                        onClick={() => {
                                          cerrarMenuNotificaciones();
                                        }}
                                      >
                                        <ClearIcon
                                          style={{ color: "#ff3d5a" }}
                                        />
                                      </IconButton>
                                    </Tooltip>
                                  ) : (
                                    <Tooltip title="Agregar Justificaciones..."
                                      className=""
                                    >
                                      <IconButton
                                        onClick={() => {
                                          menuNotificaciones(i);
                                        }}
                                      >
                                        <LibraryAddIcon
                                          style={{ color: "#78ae62" }}
                                        />
                                      </IconButton>
                                    </Tooltip>
                                  )}
                                    </>
                                  }
                                  
                                </>
                              );
                            }
                          })}
                        </div>
                      ) : (
                        <label className="badge badge-info">
                          No Hay Registro
                        </label>
                      )}
                    </div>

                    {item?.asistencia?.length > 0 ? (
                      <div>
                        {item?.asistencia?.map((estado) => {
                          return (
                            <>
                              <div
                                className="d-flex justify-content-between"
                              
                              >
                                <p>Hora De LLegada: {estado?.horaDeLlegada}</p>
                              </div>

                              <div
                                className="d-flex justify-content-between"
                              
                              >
                                <p>Hora De Salida: {estado?.horaDeSalida}</p>
                              </div>
                              {estado?.justificacionFalta ? (
                                <div
                                  className="d-flex justify-content-between"
                             
                                >
                                  <p>
                                    justificación: {estado?.justificacionFalta}
                                  </p>
                                </div>
                              ) : null}
                            </>
                          );
                        })}
                      </div>
                    ) : (
                      <p>No Hay Registro</p>
                    )}

                    {mostrarInputJus == i ? (
                      <div  className="textAreaJustificacion">
                        <textarea
                       
                          placeholder="Ingresar el texto aqui.."
                          value={valueInput}
                          onChange={(e) => {
                            setValueInput(e.target.value);
                          }}
                        />
                        {
                          isLoading == true ? <div><Spinner/></div>
                          :
                          <Tooltip title="Guardar y Enviar..." className="">
                          <IconButton onClick={()=>{guardarNuevosDatos(data?.uid, item?._id)}}>
                            <FileDownloadDoneIcon
                              style={{ color: "#78ae62" }}
                            />
                          </IconButton>
                        </Tooltip>
                        }
                      </div>
                    ) : null}

                    <hr className="hrNoticias" />
                  </div>
                );
              })}

              <div className="text-center mt-5">
                <button
                  className="btn btn-primary mx-2"
                  onClick={() => abrirModal(false)}
                >
                  Cerrar
                </button>

                <PDFDownloadLink
                  document={
                    <DocuAsistencias
                      puntoAsistencia={
                        data?.punto?.tipo == "PuntoBarrio" ||
                        data?.punto?.tipo == "PuntoInterior"
                          ? data?.punto?.barrio
                          : data?.punto?.nombre
                      }
                      fechaAsistencia={fechaNueva}
                      lista={data?.lista}
                    />
                  }
                  fileName={
                    "Asistencia " +
                    data?.punto?.nombre +
                    "-" +
                    fechaNueva +
                    ".pdf"
                  }
                >
                  <button className="btn btn-success mx-2">
                    Descargar PDF
                  </button>
                </PDFDownloadLink>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

const mapStateToProps = (state) => ({
  auth: state.auth
});

export default connect(mapStateToProps)(ModalDetallesPlanilla);
