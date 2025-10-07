import React, {useState, useEffect} from 'react'
import Footer from '../../../Components/Layouts/Footers/Footer';
import Container from '../../../Components/Layouts/Container/Container';
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import axios from 'axios';
import { useHistory } from "react-router-dom";

import { AlertaModal } from "../../../Components/Layouts/Alertas/ModalAlerta"
const Entrenamiento = () => {

  const [expanded, setExpanded] = useState(false);
  const [nuevosDatos, setNuevosDatos] = useState([]);

  const [nuevoPeso, setNuevoPeso] = useState(0)

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const consulta = async () => {
     let nuevo = await axios.get(`https://soberaniabackend.onrender.com/api/ver-datos-entr`)
     setNuevosDatos(nuevo.data)
    }

  useEffect(()=>{
    consulta()
  },[])

/* const [nuevaPlanilla, setNuevaPlanilla] = useState([]) */
  const [listaEditados, setListaEditados] = useState([])
  const guardarNuevoDato = async (x,i) =>{
    let item = nuevosDatos[0].lista[x].datos[i]
    let lista = nuevosDatos[0].lista[x].datos
    let idObj = i
    /* console.log(idObj) */
    let nuevoObj = {
      ...item,
      peso: nuevoPeso || 0,
      editado: true
     
    }
    /* console.log(nuevoObj.producto) */
    lista.splice(i, 1);
    /* console.log(lista) */
    lista.push(nuevoObj)
    nuevosDatos[0].lista[x].datos = lista
    /* console.log(nuevosDatos[0].lista[x].datos) */
    /* console.log(lista) */

    setListaEditados([
      ...listaEditados,
      {
        productoEditado:nuevoObj?.producto
      }
    ])

    /* setNuevoPeso(0) */
    
  }
  const[mostrarInput, setMostrarInput] = useState(false)
  /* console.log(nuevosDatos) */
  const history = useHistory();
  const enviarDB = async () => {
    
    const config = {headers : {'Content-Type':'application/json'}}
    let datos = nuevosDatos[0]
    const resp = await axios.put(`https://soberaniabackend.onrender.com/api/actualizar-datos-entr/64f79cf888e076d5d2fccc0c`, datos, config)
    console.log(resp)
    
    if(resp?.status == 200){
      /* consulta() */
      history.push("/panel");
      return AlertaModal({
        tituloModal: "Se Actualizó Correctamente",
        tipoModal: 'success',
        colorModal: '#7cd164',
        tiempoModal: 2000
      })
    }else{
      return AlertaModal({
        tituloModal: "Error Al Actualizar",
        tipoModal: 'error',
        colorModal: '#fe0702',
        tiempoModal: 2000
      })
    }
    /* console.log(nuevosDatos[0]) */
  }
  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="col-lg-12 grid-margin stretch-card">
            <div className="card shadow">
              <div className="card-body">
                <div>
                
                  <h4 className="card-title">Entrenamiento de Datos</h4>
                  {
                    nuevosDatos?.length > 0 && nuevosDatos[0]?.lista?.map((item, x)=>{
                      return(
                        <Accordion
                      expanded={expanded === `panel-${item?.nombreDistribuidor}`}
                      onChange={handleChange(`panel-${item?.nombreDistribuidor}`)}
                    >
                      <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel1bh-content"
                        id="panel1bh-header"
                      >
                        <Typography
                          sx={{ width: "50%", flexShrink: 0, color: "#095169" }}
                        >
                          {item?.nombreDistribuidor}
                        </Typography>
                        <Typography style={{ color: "green" }}>
                          {item?.datos?.length } Producto/s
                        </Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                       {
                        item?.datos?.map((producto, i)=>{
                         
                          let ver = producto?.peso

                          /* console.log(producto?.editado) */
                          return(
                            <div>
                              <h6>{producto?.nombre}</h6>
                              {
                                producto?.peso != 0 ?
                                <>
                                <input
                                type='text'
                                placeholder='Ingresar el peso en kilos'
                                defaultValue={ver}
                                onChange={(e)=>{setNuevoPeso(e.target.value)}}
                              />  <button className='btn btn-success btn-sm' onClick={()=>{guardarNuevoDato(x, i)}}>Guardar</button>  <span >Se Registro: {producto?.peso} Kilo/s</span> <i className='ti-check text-info'></i>     
                                </>
                              :
                              <>
                              <input
                                type='text'
                                placeholder='Ingresar el peso en kilos'
                                defaultValue={ver}
                                onChange={(e)=>{setNuevoPeso(e.target.value)}}
                              />  <button className='btn btn-success btn-sm' onClick={()=>{guardarNuevoDato(x, i)}}>Guardar</button>
                              </>
                              }
                              <hr/>
                            </div>
                          )
                        })
                       }
                     </AccordionDetails>
                     
                    </Accordion>
                      )
                    })
                  }
                  <hr/>
                  <div align="center">
                  <button className='btn btn-info' onClick={()=>{enviarDB()}}>Enviar Planilla</button>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </Container>
  )
}

export default Entrenamiento