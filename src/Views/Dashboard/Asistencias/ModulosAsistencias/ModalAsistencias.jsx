import React, { useEffect, useState } from "react";

import {
  MDBBtn,
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalHeader,
  MDBModalTitle,
} from "mdb-react-ui-kit";
import Spinner from "../../../../Components/Layouts/Spinners/Spinner";

const ModalAsistencias = ({
  optSmModalAsistencia,
  setOptSmModalAsistencia,
  datosPersona,
  crearArrayAsistencia,
  setDatosPersona
}) => {

  const [inputAsistencia, setInputAsistencia] = useState("")
  const [inputHoraLlegada, setInputHoraLlegada] = useState("")
  const [inputHoraSalida, setInputHoraSalida] = useState("")

  const agregarValores = (valorBoton) => {
    setInputAsistencia(valorBoton)
  }

/* console.log(datosPersona) */
const [isLoading, setIsLoading] = useState(false)
const guardarDatos = async () =>{
  setIsLoading(true)
  let objDatosPersona = 
  {
    "_id" : datosPersona?._id,
    "nombreCompleto": datosPersona?.nombreCompleto,
      "funcion": datosPersona?.funcion,
       "asistencia": [
                        {
                            "presente": inputAsistencia == 1 ? true : false,
                            "tardanza": inputAsistencia == 2 ? true : false,
                            "falta": inputAsistencia == 3 ? true : false,
                            "horaDeLlegada": inputHoraLlegada,
                            "horaDeSalida" : inputHoraSalida
                        }
                    ]
}   

 await crearArrayAsistencia(objDatosPersona)
setIsLoading(false)
setOptSmModalAsistencia(!optSmModalAsistencia)
setDatosPersona("")
setInputHoraLlegada('')
  setInputHoraSalida('')
  setInputAsistencia('')
}

useEffect(()=>{
  if(datosPersona?.asistencia?.length > 0) {
      if(datosPersona?.asistencia[0]?.presente == true){
        setInputAsistencia(1)
      }else if(datosPersona?.asistencia[0]?.tardanza == true){
        setInputAsistencia(2)
      }else if(datosPersona?.asistencia[0]?.falta == true){
        setInputAsistencia(3)
      }

      setInputHoraLlegada(datosPersona?.asistencia[0]?.horaDeLlegada)
      setInputHoraSalida(datosPersona?.asistencia[0]?.horaDeSalida)

  } 
},[datosPersona])

const cerrarModal = () => {
  setInputHoraLlegada('')
  setInputHoraSalida('')
  setInputAsistencia('')
  setOptSmModalAsistencia(!optSmModalAsistencia)
}

  return (
    <div className="container">
      <MDBModal
        staticBackdrop
        stabindex="-1"
        show={optSmModalAsistencia}
        setShow={setOptSmModalAsistencia}
      >
        <MDBModalDialog>
          <MDBModalContent>
            <MDBModalHeader>
              <MDBModalTitle>
                <div>
                  <h5>
                  <i className="ti-user"> </i> Convocado: {datosPersona ? datosPersona?.nombreCompleto : null}
                  </h5>
                </div>
              </MDBModalTitle>
            </MDBModalHeader>
            <MDBModalBody>
              <div align="center">
                <div >
                  <div >
                    <p className="dis fw-bold mb-2">SELECCIONAR LA ASISTENCIA</p>
                    <button type="button" className={ inputAsistencia == 1 ? "btn btn-success btn-icon-text mx-1" : "btn btn-outline-success btn-icon-text mx-1"} onClick={()=>{agregarValores(1)}}>
                      <i className="ti-user"> </i>
                        Presente
                    </button>
                    <button type="button" className={ inputAsistencia == 2 ? "btn btn-warning btn-icon-text mx-1" : "btn btn-outline-warning btn-icon-text mx-1"} onClick={()=>{agregarValores(2)}}>
                      <i className="ti-user"> </i>
                        Tardanza
                    </button>
                    <button type="button" className={ inputAsistencia == 3 ? "btn btn-danger btn-icon-text mx-1" : "btn btn-outline-danger btn-icon-text mx-1"} onClick={()=>{agregarValores(3)}}>
                      <i className="ti-user"> </i>
                        Falta
                    </button>
                    <hr />
                    <p className="dis fw-bold mb-2"><i className="ti-arrow-down text-success"></i> HORA DE ENTRADA</p>
                    <input
                    className="form-control"
                    type="time"
                    value={inputHoraLlegada}
                    onChange={(e)=>{setInputHoraLlegada(e.target.value)}}
                    /* onChange={(e)=>{setNotaText(e.target.value)}} */
                    rows="3"
                    >
                    </input>
                    <hr />
                    <p className="dis fw-bold mb-2"><i className="ti-arrow-up text-danger"></i> HORA DE SALIDA</p>
                    <input
                    className="form-control"
                    type="time"
                    value={inputHoraSalida}
                    onChange={(e)=>{setInputHoraSalida(e.target.value)}}
                    /* onChange={(e)=>{setNotaText(e.target.value)}} */
                    rows="3"
                    >
                    </input>
                  </div>
                </div>
                <hr/>
                {/* {
                    notaText == "" ?
                    <button className="btn btn-warning" onClick={()=>{enviarNota()}}>Cerrar</button>
                    :
                    <button className="btn btn-success" onClick={()=>{enviarNota()}}>Guardar</button>
                } */}
                {
                  isLoading ?
                  <div align="center">
                    <Spinner/>
                  </div>
                  :
                  <div>
                    <button className="btn btn-warning mx-1" onClick={()=>{cerrarModal()}}>Cerrar</button>
                    <button className="btn btn-success mx-1" onClick={()=>{guardarDatos()}}>Guardar</button>
                  </div>
                }
                
              </div>
            </MDBModalBody>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </div>
  );
};

export default ModalAsistencias;