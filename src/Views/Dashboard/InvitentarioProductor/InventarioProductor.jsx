import { mostrarInventarios, eliminarInventario } from "../../../Redux/Actions/inventario.action"
import PropTypes from "prop-types";
import react, { useEffect, useState } from "react";
import { connect } from "react-redux";
import Container from '../../../Components/Layouts/Container/Container'
import Footer from '../../../Components/Layouts/Footers/Footer'
import Spinner from "../../../Components/Layouts/Spinners/Spinner";


import { Link } from "react-router-dom";
import AddCircleIcon from '@mui/icons-material/AddCircle';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';


import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const InventarioProductor = ({ mostrarInventarios, eliminarInventario, inventario: { inventarios, loading, totalInventario } }) => {

  const [limit, setLimit] = useState(4)
  const [skip, setSkip] = useState(0)
  const [nroPagina, setNroPagina] = useState(1)

  useEffect(() => {
    mostrarInventarios(limit,skip);
  }, []);

  useEffect(()=>{
    //console.log(skip)
    //console.log(totalProductos)
    if(totalInventario){
      if(skip >= totalInventario){
        setSkip(skip-limit)
        setNroPagina(nroPagina - 1)
      }else{
        mostrarInventarios(limit,skip);
      }
    }
  },[skip])

  const [optSmModalDetalles, setOptSmModalDetalles] = useState(false);
  const [datosInventario, setDatosInventario] = useState("");


  const toggleShowDetalles = (item) => {
    //console.log(item)
    setDatosInventario(item);
    setOptSmModalDetalles(!optSmModalDetalles);
  };


  const MySwal = withReactContent(Swal)
  const handleBounceIn = (id) => {
    //console.log(id)
    return MySwal.fire({
      title: 'Seguro que lo quiere eliminar?',
      text: "Quedara Guardado En 'Archivados'",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Si, eliminar!',
      cancelButtonText: 'Cancelar!',
    }).then((result) => {
      //console.log(result.isDismissed)
      if (result.isConfirmed) {
        //console.log(id)
          eliminarInventario(id)
        Swal.fire(
          'Eliminado!',
          'El archivo fue eliminado.',
          'success'
        ).then((resultClose) => {
          //console.log(resultClose)
          mostrarInventarios()
        })
      }
    })
  }

  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">

          {
            loading ? <Spinner />
              :
              <div className="col-lg-12 grid-margin stretch-card" >
                <div className="card shadow" >
                  <div className="card-body" >
                    <div>
                    <div className="float-right">
                        <Link to="/agregar-inventario-productores">
                        <Tooltip title="Agregar Nuevo..." className="">
                          <IconButton>
                            <AddCircleIcon style={{ color: '#78ae62' }} />
                          </IconButton>
                        </Tooltip>
                        </Link>
                      </div>
                      <h4 className="card-title ">Inventario</h4>
                    </div>
                    {/*  <Tooltip title="Agregar Nuevo Producto Al Inventario...">
                    <button type="button" className="btn btn-inverse-primary btn-rounded btn-icon ">
                      <i className="ti-clipboard"></i>
                    </button>
                    </Tooltip> */}


                    {/* <p className="card-description">
                    Add className <code>.table-striped</code>
                  </p> */}
                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr align='center'>
                            <th>
                              #
                            </th>
                            <th>
                              Productor
                            </th>
                            <th>
                              Fecha
                            </th>
                            <th>
                              Cantidad de productos
                            </th>
                            <th>
                              Acciones
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                        <tr align='center' >
                                        <td className="py-1">
                                          <img src="https://images.vexels.com/media/users/3/199820/isolated/preview/892bfdfcb80b356c53405aafbb716513-caja-de-carton-isometrica.png" alt="image" />
                                        </td>
                                        <td>
                                          Tres Laguna Produce
                                        </td>
                                        <td>
                                        Miércoles, 5 De Jul De 2023
                                        </td>
                                        <td>
                                          40
                                        </td>
                                        <td>
                                          <button type="button" className="btn btn-inverse-success btn-icon">
                                            <i className="ti-eye"></i>
                                          </button>
                                          <Link >
                                          <button type="button" className="btn btn-inverse-warning btn-icon mx-2">
                                            <i className="ti-pencil"></i>
                                          </button>
                                          </Link>
                                          <button type="button" className="btn btn-inverse-danger btn-icon" 
                                          
                                          >
                                            <i className="ti-trash"></i>
                                          </button>
                                        </td>
                                      </tr>
                        </tbody>
                      </table>
                      
                      
                    </div>
                    
                  </div>
                  <div className="wrapper" >
                            <nav aria-label="Page navigation example">
                              <ul className="pagination">
                                <li className="page-item"><button className="page-link" onClick={()=>{setSkip(skip - limit), setNroPagina( parseInt(nroPagina - 1))}} type="button" disabled={skip == 0 ? true : false}>Anterior</button></li>
                                <li className="page-item"><button type="button" className="page-link">{nroPagina}</button></li>
                                <li className="page-item"><button type="button" className="page-link" onClick={()=>{setSkip(skip + limit), setNroPagina( parseInt(nroPagina + 1))}} disabled={skip >= totalInventario ? true : false}>Siguiente</button></li>
                              </ul>
                            </nav>
                    </div>
                </div>
                
              </div>
          }
           
        </div>
        <Footer />
      </div>
    </Container>
  )
}

/* Inventario.propTypes = {
  mostrarInventarios: PropTypes.func.isRequired,
  inventarios: PropTypes.object.isRequired,
  eliminarInventario: PropTypes.object.isRequired
}; */

const mapStateToProps = (state) => ({
  inventario: state.inventarioReducer,
});

export default connect(mapStateToProps, { mostrarInventarios, eliminarInventario })(InventarioProductor);