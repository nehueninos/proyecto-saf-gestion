import { useState } from "react";
/* import Button from 'react-bootstrap/Button'; */
import Modal from "react-bootstrap/Modal";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const ModalVerLista = ({ mostrarModal, abrirModal, data }) => {
  /* const [show, setShow] = useState(false); */

  /* console.log(data) */
  const [expanded, setExpanded] = useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <>
      <Modal
        show={mostrarModal}
        onHide={() => abrirModal(false)}
        dialogClassName="modal-90w"
        aria-labelledby="example-custom-modal-styling-title"
      >
        <Modal.Header>
          <Modal.Title id="example-custom-modal-styling-title">
            Resumen Del Inventario
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {data?.length > 0 &&
            data?.map((list) => {
              /*   console.log(list) */
              return (
                <div style={{ marginTop: "10px" }}>
                  <Accordion
                    expanded={expanded === `panel${list?.distribuidor}`}
                    onChange={handleChange(`panel${list?.distribuidor}`)}
                  >
                    <AccordionSummary
                      expandIcon={<ExpandMoreIcon />}
                      aria-controls="panel1bh-content"
                      id="panel1bh-header"
                    >
                      <Typography
                        sx={{ width: "50%", flexShrink: 0, color: "#095169" }}
                      >
                        {list?.nombre}
                      </Typography>
                    </AccordionSummary>
                    {list?.listaInv?.map((data) => {
                      /* console.log(data) */
                      return (
                        <AccordionDetails>
                          <div className="d-flex justify-content-between">
                            <small>
                            <p>Producto: <strong>{data?.nombreProducto} </strong></p>
                              Cantidad Enviada de {data?.nombre}:{" "}
                              <strong>
                                {data?.cantidadProducto} {data?.unidad}
                              </strong>
                              {/* <p></p>
                              <p>
                                Precio:{" "}
                                <strong style={{ color: "green" }}>
                                  $ {data?.precio}
                                </strong>
                              </p> */}
                              {/* <p>Destino: {descripcionDestino}</p> */}
                            </small>
                          </div>
                          <hr></hr>
                        </AccordionDetails>
                      );
                    })}
                  </Accordion>
                </div>
              );
            })}
        </Modal.Body>
      </Modal>
    </>
  );
};

export default ModalVerLista;
