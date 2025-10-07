import PropTypes from "prop-types";
import react, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Link } from "react-router-dom";
import Container from "../../../Components/Layouts/Container/Container";
import Footer from "../../../Components/Layouts/Footers/Footer";
import Spinner from "../../../Components/Layouts/Spinners/Spinner";
import {
  mostrarParteDiaSemanales,
  mostrarParteDiaPorFecha,
} from "../../../Redux/Actions/parteDelDia.action";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import "./ModulosParteDelDia/StyleParte/Parte.css";
import { formatNumber } from "../../../Components/Helpers/formatoNumero";

const ParteDelDia = ({
  mostrarParteDiaSemanales,
  auth: { user },
  parteDia: { partes_dias, loading, totalPartes },
  mostrarParteDiaPorFecha,
}) => {
  /* console.log(loading) */
  const [limit, setLimit] = useState(4);
  const [skip, setSkip] = useState(0); //VOLVER A 0
  const [nroPagina, setNroPagina] = useState(1);

  useEffect(() => {
    mostrarParteDiaSemanales(limit, skip);
  }, []);

  /* const [filtroFecha, setFiltroFecha] = useState("Todo (2023)") */

  const cambiarFiltro = (nro) => {
    /* console.log(nro) */
    if (nro == "0") {
      let fechaInicio = "2023/01/01";
      let fechaFinal = "2023/12/31";
      mostrarParteDiaSemanales(limit, skip, fechaInicio, fechaFinal);
    } else if (nro == "12") {
      let fechaInicio = `2023/${nro}/01`;
      let fechaFinal = `2024/01/01`;
      mostrarParteDiaSemanales(limit, skip, fechaInicio, fechaFinal);
    } else {
      let fechaInicio = `2023/${nro}/01`;
      let fechaFinal = `2023/${parseInt(nro) + 1}/01`;
      mostrarParteDiaSemanales(limit, skip, fechaInicio, fechaFinal);
    }
  };

  useEffect(() => {
    //console.log(skip)
    //console.log(totalProductos)
    if (totalPartes) {
      if (skip >= totalPartes) {
        setSkip(skip - limit);
        setNroPagina(nroPagina - 1);
      } else {
        mostrarParteDiaSemanales(limit, skip);
      }
    }
  }, [skip]);

  const [mostrarSubTabla, setMostrarSubTabla] = useState(null);

  const agregarSubTabla = (i) => {
    /* console.log(i) */
    // Encuentra el elemento de la subtabla por su ID
    const subTabla = document.getElementById(`subTabla${i}`);
    
    if (subTabla) {
      // Muestra u oculta la subtabla alternando su estilo de visualización
      subTabla.style.display = subTabla.style.display === "none" ? "" : "none";

      if(mostrarSubTabla == i){
        setMostrarSubTabla(null)
      }else{
        setMostrarSubTabla(i)
      }
    }
  };

  /* console.log(partes_dias) */
  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="col-md-12 grid-margin stretch-card">
            <div className="card">
              <div className="card-body">
                <div className="float-right">
                  {user?.rol?.rol == "jefe" ? null : (
                    <Link to="/seleccionar-punto">
                      <Tooltip
                        title="Agregar Nuevo Parte..."
                        className=""
                        arrow
                      >
                        <IconButton>
                          <AddCircleIcon style={{ color: "#78ae62" }} />
                        </IconButton>
                      </Tooltip>
                    </Link>
                  )}
                </div>
                <p className="card-title">Partes Del Dia</p>
                <div className="row">
                  <div className="col-12">
                    <div className="table-responsive">
                      <div
                        id="example_wrapper"
                        className="dataTables_wrapper dt-bootstrap4 no-footer"
                      >
                        <div className="row">
                          <div className="col-sm-12 col-md-6"></div>
                          <div className="col-sm-12 col-md-6"></div>
                        </div>
                        <div className="row">
                          <div className="col-sm-12">
                            <table
                              id="example"
                              className="display expandable-table no-footer"
                              style={{ width: "100%" }}
                            >
                              <thead>
                                <tr role="row" align="center">
                                  <th
                                    className="select-checkbox sorting_disabled"
                                    rowspan="1"
                                    colspan="1"
                                    style={{ width: "112px" }}
                                  >
                                    #
                                  </th>
                                  <th
                                    className="sorting_asc"
                                    tabindex="0"
                                    aria-controls="example"
                                    rowspan="1"
                                    colspan="1"
                                    style={{ width: "126px" }}
                                  >
                                    Mes
                                  </th>
                                  <th
                                    className="sorting"
                                    tabindex="0"
                                    aria-controls="example"
                                    rowspan="1"
                                    colspan="1"
                                    style={{ width: "151px" }}
                                  >
                                    Total De Semanas
                                  </th>
                                  <th
                                    className="sorting"
                                    tabindex="0"
                                    aria-controls="example"
                                    rowspan="1"
                                    colspan="1"
                                    style={{ width: "143px" }}
                                  >
                                    Acciones
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                {partes_dias?.length > 0 &&
                                  partes_dias?.map((pd, inx) => {
                                    /* console.log(pd) */
                                    let fechaRegistro = new Date(pd?.ultimoRegistro)
                                    let fechaUltimoRegistro = fechaRegistro?.toLocaleDateString()
                                    let mesFormato = pd?.mes?.toUpperCase();

                                    const gruposDeDos = [];
                                    for (
                                      let i = 0;
                                      i < pd?.semanas?.length;
                                      i += 2
                                    ) {
                                      gruposDeDos.push(
                                        pd?.semanas.slice(i, i + 2)
                                      );
                                    }
                                    /* console.log(pd) */
                                     /* console.log(gruposDeDos) */
                                    return (
                                      <react.Fragment
                                        key={pd?.semanas + pd?.datos?.length}
                                      >
                                        <tr
                                          className="odd trPDSelector"
                                          style={{ cursor: "pointer" }}
                                          onClick={() => {
                                            agregarSubTabla(inx);
                                          }}
                                          
                                        >
                                          <td align="center">
                                            <img
                                              src="https://images.vexels.com/media/users/3/199820/isolated/preview/892bfdfcb80b356c53405aafbb716513-caja-de-carton-isometrica.png"
                                              alt="image"
                                              width={40}
                                            />
                                          </td>
                                          <td className="sorting_1" align="center">
                                            {mesFormato}
                                          </td>
                                          <td align="center">
                                            Se Registro {pd?.semanas?.length}{" "}
                                            Semana/s
                                          </td>
                                          <td
                                            className={mostrarSubTabla == inx ? "details-control text-success text-bold" : "details-control text-bold"}
                                            align="center"
                                          ></td>
                                        </tr>

                                        <tr id={"subTabla" + inx} style={{display:"none"}}>
                                          <td colspan="8">
                                            <table
                                              cellpadding="5"
                                              cellspacing="0"
                                              border="0"
                                              style={{ width: "100%" }}
                                            >
                                              <tbody>
                                                <tr className="expanded-row">
                                                  <td
                                                    colspan="8"
                                                    className="row-bg"
                                                  >
                                                    <div>
                                                      <div className="d-flex justify-content-between">
                                                        <div className="cell-hilighted pdTotalMes">
                                                          <div className="d-flex mb-2">
                                                            <div className="mr-2 min-width-cell">
                                                              <p>Registros</p>
                                                              <h6>
                                                                De {pd?.mes}
                                                              </h6>
                                                            </div>
                                                            <div className="min-width-cell">
                                                              <p>
                                                                Ultimo Registro
                                                              </p>
                                                              <h6>
                                                                {fechaUltimoRegistro}
                                                              </h6>
                                                            </div>
                                                          </div>
                                                          <div className="d-flex">
                                                            <div className="mr-2 min-width-cell">
                                                              <p>Recaudacion</p>
                                                              <h5>$ {formatNumber(pd?.recaudacionMes)}</h5>
                                                            </div>
                                                            {/* <div className="min-width-cell">
                                                              <p>
                                                                Kilos Vendidos
                                                              </p>
                                                              <h5>1200 KG</h5>
                                                            </div> */}
                                                          </div>

                                                          <div className="d-flex">
                                                            <div className="mr-2 min-width-cell">
                                                              <p>Kilos Vendidos</p>
                                                              <h5>{formatNumber(pd?.kiloVendidoPorMes)} KG</h5>
                                                            </div>
                                                            {/* <div className="min-width-cell">
                                                              <p>
                                                                Kilos Vendidos
                                                              </p>
                                                              <h5>1200 KG</h5>
                                                            </div> */}
                                                          </div>
                                                        </div>
                                                        {gruposDeDos?.map(
                                                          (pdSemana, index) => {
                                                            /* console.log(pdSemana) */
                                                            return (
                                                              <div className="expanded-table-normal-cell">
                                                                {pdSemana?.map(
                                                                  (
                                                                    detalles,
                                                                    indexDetalle
                                                                  ) => {
                                                                    
                                                                    const numeroEncontrado = detalles?.semana.match(/\d+/);
                                                                    let numero
                                                                    if (numeroEncontrado) {
                                                                       numero = parseInt(numeroEncontrado[0], 10);
                                                                      
                                                                    } 

                                                                    if (
                                                                      indexDetalle ==
                                                                      0
                                                                    ) {
                                                                     /*  console.log(detalles) */
                                                                      return (
                                                                        <Link to={`/ver-parte`}>
                                                                          <div
                                                                          className="mr-2 mb-3 d-flex semanaSeleccionar"
                                                                          style={{
                                                                            cursor:
                                                                              "pointer",
                                                                          }}
                                                                          onClick={() => {
                                                                            mostrarParteDiaPorFecha(detalles);
                                                                          }}
                                                                        >
                                                                          <div className="highlighted-alpha">
                                                                            {" "}
                                                                            {
                                                                              numero
                                                                            }
                                                                          </div>
                                                                          <div>
                                                                            <p>
                                                                              Seleccionar
                                                                            </p>
                                                                            <h6>
                                                                              {
                                                                                detalles?.semana
                                                                              }
                                                                            </h6>
                                                                          </div>
                                                                        </div>
                                                                        </Link>
                                                                      );
                                                                    } else {
                                                                      return (
                                                                        <Link to={`/ver-parte`}>
                                                                        <div
                                                                          className="mr-2 d-flex semanaSeleccionar"
                                                                          style={{
                                                                            cursor:
                                                                              "pointer",
                                                                          }}
                                                                          onClick={()=>{mostrarParteDiaPorFecha(detalles);}}
                                                                        >
                                                                          <div className="highlighted-alpha">
                                                                            {" "}
                                                                            {
                                                                              numero
                                                                            }
                                                                          </div>
                                                                          <div>
                                                                            <p>
                                                                              Seleccionar
                                                                            </p>
                                                                            <h6>
                                                                              {
                                                                                detalles?.semana
                                                                              }
                                                                            </h6>
                                                                          </div>
                                                                        </div>
                                                                        </Link>
                                                                      );
                                                                    }
                                                                  }
                                                                )}
                                                              </div>
                                                            );
                                                          }
                                                        )}

                                                        {/* <div className="expanded-table-normal-cell">
                                                  <div className="mr-2 mb-3 d-flex" style={{cursor:"pointer"}}>
                                                    <div className="highlighted-alpha">
                                                      {" "}
                                                      1
                                                    </div>
                                                    <div>
                                                      <p>Seleccionar</p>
                                                      <h6>Semana 1</h6>
                                                    </div>
                                                  </div>
                                                  <div className="mr-2 d-flex" style={{cursor:"pointer"}}>
                                                  <div className="highlighted-alpha">
                                                      {" "}
                                                      2
                                                    </div>
                                                    <div>
                                                      <p>Seleccionar</p>
                                                      <h6>Semana 2</h6>
                                                    </div>
                                                  </div>
                                                </div>

                                                <div className="expanded-table-normal-cell">
                                                  <div className="mr-2 mb-3 d-flex" style={{cursor:"pointer"}}>
                                                    <div className="highlighted-alpha">
                                                      {" "}
                                                      3
                                                    </div>
                                                    <div>
                                                      <p>Seleccionar</p>
                                                      <h6>Semana 3</h6>
                                                    </div>
                                                  </div>
                                                  <div className="mr-2 d-flex" style={{cursor:"pointer"}}>
                                                  <div className="highlighted-alpha">
                                                      {" "}
                                                      4
                                                    </div>
                                                    <div>
                                                      <p>Seleccionar</p>
                                                      <h6>Semana 4</h6>
                                                    </div>
                                                  </div>
                                                </div>

                                                <div className="expanded-table-normal-cell">
                                                  <div className="mr-2 mb-3 d-flex" style={{cursor:"pointer"}}>
                                                    <div className="highlighted-alpha">
                                                      {" "}
                                                      5
                                                    </div>
                                                    <div>
                                                      <p>Seleccionar</p>
                                                      <h6>Semana 5</h6>
                                                    </div>
                                                  </div>
                                                </div> */}

                                                        {/*  <div className="expanded-table-normal-cell">
                                                  <div className="mr-2 mb-4">
                                                    <p>Branch</p>
                                                    <h6>
                                                      Koramangala, Bangalore
                                                    </h6>
                                                  </div>
                                                </div>
                                                <div className="expanded-table-normal-cell">
                                                  <div className="mr-2 mb-4">
                                                    <p>Channel</p>
                                                    <h6>Online</h6>
                                                  </div>
                                                </div> */}
                                                      </div>
                                                    </div>
                                                  </td>
                                                </tr>
                                              </tbody>
                                            </table>
                                          </td>
                                        </tr>
                                      </react.Fragment>
                                    );
                                  })}
                              </tbody>

                              {/* <div align="center"><Spinner/></div> */}
                            </table>
                            {partes_dias?.length > 0 ? null : (
                              <div align="center">
                                <Spinner />
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-sm-12 col-md-5"></div>
                          <div className="col-sm-12 col-md-7"></div>
                        </div>
                      </div>
                    </div>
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

/* ParteDelDia.propTypes = {
  mostrarParteDia: PropTypes.func.isRequired,
  partes_dias: PropTypes.object.isRequired,
  mostrarParteDiaPorFecha: PropTypes.func.isRequired,
  auth: PropTypes.object.isRequired,
}; */

const mapStateToProps = (state) => ({
  parteDia: state.parteDelDiaReducer,
  auth: state.auth,
});

export default connect(mapStateToProps, {
  mostrarParteDiaSemanales,
  mostrarParteDiaPorFecha,
})(ParteDelDia);
