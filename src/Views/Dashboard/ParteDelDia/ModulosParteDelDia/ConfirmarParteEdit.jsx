import PropTypes from "prop-types";
import react, { useEffect, useState } from "react";
import { connect } from "react-redux";

import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

import "./StyleParte/ConfirmacionModal.css";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { getDistribuidores } from "../../../../Redux/Actions/distribuidores.action.js";
import { mostrarProductos } from "../../../../Redux/Actions/productos.action.js";
import { actualizarParteDia } from "../../../../Redux/Actions/parteDelDia.action";
import { formatNumber } from "../../../../Components/Helpers/formatoNumero.js";
import Spinner from "../../../../Components/Layouts/Spinners/Spinner.jsx";
import { useHistory } from "react-router-dom";
import { AlertaModal } from "../../../../Components/Layouts/Alertas/ModalAlerta";

import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import EditCalendarIcon from '@mui/icons-material/EditCalendar';
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import AddTaskIcon from '@mui/icons-material/AddTask';
const DetallesParte = ({
  item,
  getDistribuidores,
  distribuidor: { distribuidores },
  mostrarProductos,
  producto: { productos },
  actualizarParteDia,
}) => {
  const [show, setShow] = useState(false);
  const history = useHistory();
  /*   console.log(item) */
  
  useEffect(() => {
    if (item?.fecha) {
      /* console.log(item?.fecha) */
      setShow(true);
      /* setFechaTexto(item?.fecha) */
      getDistribuidores();
      mostrarProductos();
    } else {
      setShow(false);
    }
  }, [item]);

  const [expanded, setExpanded] = useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };


  const [fechaDelParte,setFechaDelParte] = useState()
  const [fechaTexto, setFechaTexto] = useState("")
  const [valoInput, setValorInput] = useState("")
  const [mostrarInputFecha, setMostrarInputFecha] = useState(false)
  const [isLoadingParte, setIsLoadingParte] = useState(false);

  useEffect(()=>{
      if(item?.fecha){
        let fechaParte = item?.fecha
        let nuevaFecha = new Date(fechaParte)
        let nuevaFechaFormato = nuevaFecha.toLocaleDateString("es-ES")

        let anio = nuevaFecha.getFullYear();
        let mes = ("0" + (nuevaFecha.getMonth() + 1)).slice(-2);
        let dia = ("0" + nuevaFecha.getDate()).slice(-2);
        setValorInput(`${anio}-${mes}-${dia}`)

        setFechaTexto(nuevaFechaFormato)
        setFechaDelParte(nuevaFecha)
        
      }
  },[item])

 const cambiarFecha = (value) => {
  /* console.log(value) */
    let fechaForm = new Date(value + "T07:30")
    let texto = fechaForm.toLocaleDateString("es-ES")
    setFechaDelParte(fechaForm)
    setFechaTexto(texto)

    let anio = fechaForm.getFullYear();
    let mes = ("0" + (fechaForm.getMonth() + 1)).slice(-2);
    let dia = ("0" + fechaForm.getDate()).slice(-2);
    setValorInput(`${anio}-${mes}-${dia}`)
 }
/* 
  useEffect(()=>{
    console.log(fechaTexto)
  },[fechaTexto]) */

  const MySwal = withReactContent(Swal);

  const confirmacionGuardar = () => {
    return MySwal.fire({
      title: "¿Quieres enviar este parte de dia?",
      icon: "warning",
      showCloseButton: true,
      showCancelButton: true,
      confirmButtonColor: "#4fda4f",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Enviar",
      cancelButtonText: "Cancelar!",
    }).then((result) => {
      if (result.isConfirmed) {
        
        if (item?.cambioInicial == "No Hay Cambio Inicial") {
      setIsLoadingParte(false);
      return AlertaModal({
        tituloModal: "Falta Agregar El Cambio Inicial",
        tipoModal: "warning",
        colorModal: "#8cbfaf",
        tiempoModal: 4000,
      });
    } else if (item?.totalEnCaja == 0) {
      setIsLoadingParte(false);
      return AlertaModal({
        tituloModal: "Falta Agregar El Total De Caja",
        tipoModal: "warning",
        colorModal: "#8cbfaf",
        tiempoModal: 4000,
      });
    } else {
      guardarDB();
      Swal.fire("Enviado!", "El parte se envio correctamente.", "success");
    }
        
      }
    });
  };

  /*useEffect(()=>{
    console.log(fechaDelParte)
  },[fechaDelParte])*/
  const guardarDB = async () => {
    setIsLoadingParte(true);
    /* let fechaFor = new Date(fechaDelParte + "T07:30") */

    let mesSemana = fechaDelParte.toLocaleString('default', { month: 'long' })
    const data = {
      ...item,
      fecha: fechaDelParte,
      mesSemana: mesSemana
    };

    console.log(data?.uid)

    
      await actualizarParteDia(data, data?.uid);
      setIsLoadingParte(false);
      history.push("/parte-del-dia");
  };
  /* console.log(item); */
  /* console.log(item?.uid) */
  return (
    <>
       <Modal
        show={show}
        onHide={() => setShow(false)}
        dialogclassName="modal-90w"
        aria-labelledby="example-custom-modal-styling-title"
        scrollable={true}
      >
        <Modal.Header>
          <Modal.Title id="example-custom-modal-styling-title">
            <h5>Parte Del Dia [ Resumen ] <strong style={{color:"green"}}>Semana {item?.nroSemana}</strong></h5>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <div className="px-4">
              {
                mostrarInputFecha ?
                <p className="text-uppercase">
                Fecha Del Dia: <input type="date" defaultValue={valoInput} onChange={(e)=>{cambiarFecha(e.target.value)}}/>
                <Tooltip title="Confirmar Fecha Del Parte..." className="">
                  <IconButton onClick={()=>{setMostrarInputFecha(!mostrarInputFecha)}}>
                    <AddTaskIcon style={{ color: "#78ae62" }} />
                  </IconButton>
                </Tooltip>
              </p>
              :
              <p className="text-uppercase">
                Fecha Del Dia: <strong>{fechaTexto}</strong>
                <Tooltip title="Cambiar Fecha Del Parte..." className="">
                  <IconButton onClick={()=>{setMostrarInputFecha(!mostrarInputFecha)}}>
                    <EditCalendarIcon style={{ color: "#2a7e84" }} />
                  </IconButton>
                </Tooltip>
              </p>
              }
              
              <p className="text-uppercase">
                Cambio Inicial: <strong>{item?.cambioInicial}</strong>
              </p>
              <span className="theme-color">Punto: {item?.ubicacionText}</span>
              <div className="mb-3">
                <hr className="new1" />
              </div>

              {/*  <div className="d-flex justify-content-between">
                <span className="font-weight-bold">Ether Chair(Qty:1)</span>
                <span className="text-muted">$1750.00</span>
              </div> */}

              {item?.distribuidor?.map((data) => {
                var descripcionDistribuidor;

                //console.info(item?.distribuidor?.length)
                for (var i = 0; i < distribuidores?.length; i++) {
                  //console.log("nro", i , data.nombre)
                  if (data.nombre === distribuidores[i]?.uid) {
                    descripcionDistribuidor = distribuidores[i]?.nombre;
                  }
                }

                return (
                  <div style={{ marginTop: "10px" }}>
                    <Accordion
                      expanded={expanded === `panel${data?.nombre}`}
                      onChange={handleChange(`panel${data?.nombre}`)}
                    >
                      <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel1bh-content"
                        id="panel1bh-header"
                      >
                        <Typography
                          sx={{ width: "50%", flexShrink: 0, color: "#095169" }}
                        >
                          {descripcionDistribuidor}
                        </Typography>
                        <Typography style={{ color: "green" }}>
                          Total: $ {formatNumber(data?.totalVendidoStock)}
                        </Typography>
                      </AccordionSummary>
                      {data?.recaudacionRetirada == true ?  
                       <AccordionDetails>
                       <div>
                       <h6 style = {{color:"#4491d1", fontWeight: "bold"}}>Se retiró la recaudación.</h6>
                       </div>
                     </AccordionDetails>
                      : null}
                      <AccordionDetails>
                        <div>
                          <small
                            className="font-weight-bold"
                            style={{ wordWrap: "break-word" }}
                          >
                            {data.nota}
                          </small>
                          
                        </div>
                      </AccordionDetails>
                     
                     
                      <AccordionDetails>
                        {data?.stock?.map((dataProducto) => {
                          return (
                            <>
                              <div className="d-flex justify-content-between">
                                <small>
                                  Producto: {dataProducto?.productoNombre}
                                  <hr />
                                  <p>
                                    Unidad Medida:{" "}
                                    {dataProducto?.unidadProducto}
                                  </p>
                                  <p>
                                    Stock Incial: {dataProducto?.stockInicial}
                                  </p>
                                  <p>Stock Final: {dataProducto?.stockFinal}</p>
                                  <p>
                                    <strong>
                                      Total Vendido:{" "}
                                      {dataProducto?.totalvendido}
                                    </strong>
                                  </p>
                                  
                                </small>
                                <small style={{ color: "green" }}>
                                  Recaudado: ${" "}
                                  {formatNumber(dataProducto?.totalRecaudado)}
                                </small>
                              </div>
                              <hr></hr>
                            </>
                          );
                        })}
                      </AccordionDetails>
                    </Accordion>
                  </div>
                );
              })}

              <div className="d-flex justify-content-between mt-3">
                <span className="font-weight-bold">Total En Caja</span>
                <span className="font-weight-bold theme-color">
                  ${" "}
                  {formatNumber(item?.totalEnCaja ? item?.totalEnCaja : "0.00")}
                </span>
              </div>
              <div className="d-flex justify-content-between mt-3">
                <span className="font-weight-bold">Total Recaudado</span>
                <span className="font-weight-bold theme-color">
                  $ {formatNumber(item?.recaudacionTotal)}
                </span>
              </div>
              {isLoadingParte ? (
                <div align="center">
                  <Spinner />
                </div>
              ) : (
                <div className="text-center mt-5">
                  <button
                    className="btn btn-success mx-2"
                    onClick={() => {
                      confirmacionGuardar();
                    }}
                  >
                    Guardar y Enviar
                  </button>
                  <button
                    className="btn btn-info mx-2"
                    onClick={() => {
                      setShow(false);
                    }}
                  >
                    Cerrar
                  </button>
                </div>
              )}
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

DetallesParte.propTypes = {
  getDistribuidores: PropTypes.func.isRequired,
  mostrarProductos: PropTypes.func.isRequired,
  actualizarParteDia: PropTypes.func.isRequired,
};

const mapStateToProps = (state) => ({
  distribuidor: state.distribuidoresReducer,
  producto: state.productosReducer,
});

export default connect(mapStateToProps, {
  getDistribuidores,
  mostrarProductos,
  actualizarParteDia,
})(DetallesParte);
