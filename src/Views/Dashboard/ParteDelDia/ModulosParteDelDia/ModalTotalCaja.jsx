import React, { useState } from "react";

import {
  MDBBtn,
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalHeader,
  MDBModalTitle,
} from "mdb-react-ui-kit";

const ModalTotalCaja = ({
  optSmModalTotalCaja,
  setOptSmModalTotalCaja,
  funcionGuardarTotalCaja
}) => {

    const [totalCaja, setTotalCaja] = useState("")

    const enviarTotalCaja = () => {
        let totalCajaText;
        if(totalCaja == ""){
            totalCajaText = 0
        }else{
            totalCajaText = totalCaja
        }
        funcionGuardarTotalCaja( totalCajaText)
        setTotalCaja("")
    }


  return (
    <div className="container">
      <MDBModal
        staticBackdrop
        stabindex="-1"
        show={optSmModalTotalCaja}
        setShow={setOptSmModalTotalCaja}
      >
        <MDBModalDialog >
          <MDBModalContent>
            <MDBModalHeader>
              <MDBModalTitle>
                <div>
                  <h5>
                   💰 Agregar el Total De La Caja
                  </h5>
                </div>
              </MDBModalTitle>
            </MDBModalHeader>
            <MDBModalBody>
              <div align="center">
                <div >
                  <div >
                    <p className="dis fw-bold mb-2">INGRESAR EL TOTAL DE CAJA</p>
                    <input
                    className="form-control"
                    onChange={(e)=>{setTotalCaja(e.target.value)}}
                    type="number"
                    >
                    </input>
                  </div>
                </div>
                <hr/>
                {
                    totalCaja == "" ?
                    <button className="btn btn-warning" onClick={()=>{enviarTotalCaja()}}>Cerrar</button>
                    :
                    <button className="btn btn-success" onClick={()=>{enviarTotalCaja()}}>Guardar</button>
                }
              </div>
            </MDBModalBody>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </div>
  );
};

export default ModalTotalCaja;