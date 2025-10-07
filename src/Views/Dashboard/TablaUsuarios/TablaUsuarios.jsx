import PropTypes from "prop-types";
import react, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { Link } from "react-router-dom";
import Container from "../../../Components/Layouts/Container/Container";
import Footer from "../../../Components/Layouts/Footers/Footer";
import { mostrarListaUsuarios, mostrarUsuarioUnico } from "../../../Redux/Actions/registroUsuario.action";
import Spinner from "../../../Components/Layouts/Spinners/Spinner";
import Tooltip from "@mui/material/Tooltip";
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import AddCircleIcon from '@mui/icons-material/AddCircle';
const TablaUsuarios = ({ mostrarListaUsuarios,mostrarUsuarioUnico, lista: { listaUsers } }) => {
  useEffect(() => {
    mostrarListaUsuarios();
  }, []);

  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="col-lg-12 grid-margin stretch-card">
            <div className="card shadow">
              <div className="card-body">
                <div>
                <div className="float-right">
                      <Link to="/agregar-nuevo-usuario">
                        <Tooltip title="Agregar Nuevo Usuario..." className="">
                          <GroupAddIcon style={{ color: "#78ae62" }} />
                        </Tooltip>
                      </Link>
                    </div>
                  <h4 className="card-title">Usuarios Del Sistema</h4>

                  {listaUsers?.length > 0 ? (
                    <div className="table-responsive">
                      <table className="table table-striped">
                        <thead>
                          <tr align="center">
                            <th>Perfil</th>
                            <th>Nombre Completo</th>
                            <th>Correo</th>
                            <th>Rol</th>
                            <th>Estado</th>
                            <th>Acciones</th>
                          </tr>
                        </thead>
                        <tbody>
                          {listaUsers?.map((item) => {
                            /* let fecha = new Date(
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
                                   console.log(item) */
                           /*  console.log(item); */
                            return (
                              <tr align="center" key={item?.uid}>
                                <td className="py-1">
                                  <Tooltip
                                    title={item?.usuario}
                                    className=""
                                  >
                                    <img src={item?.img} alt="image" />
                                  </Tooltip>
                                </td>
                                <td>
                                  {item?.nombre} {item?.apellido}
                                </td>
                                <td>{item?.correo}</td>
                                <td>
                                  {item?.rol?.rol == "Administrador" ? (
                                    <a>
                                      <label className="badge badge-success">
                                        ADMIN
                                      </label>
                                    </a>
                                  ) : (
                                    <a>
                                      <label className="badge badge-danger">
                                        {item?.rol?.rol}
                                      </label>
                                    </a>
                                  )}
                                </td>
                                <td>
                                  {item?.estado == true ? (
                                    <a>
                                      <label className="badge badge-success">
                                        Activo
                                      </label>
                                    </a>
                                  ) : (
                                    <a>
                                      <label className="badge badge-danger">
                                        Inactivo
                                      </label>
                                    </a>
                                  )}
                                </td>
                                <td>
                                  <button
                                    type="button"
                                    className="btn btn-inverse-success btn-icon"
                                    /* onClick={()=>{mostrarUsuarioUnico(item)}} */
                                  >
                                    <i className="ti-eye"></i>
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div align="center">
                      <Spinner />
                    </div>
                  )}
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

/* TablaUsuarios.propTypes = {
  mostrarListaUsuarios: PropTypes.func.isRequired,
  mostrarUsuarioUnico: PropTypes.func.isRequired,
  listaUsers: PropTypes.object.isRequired,
}; */

const mapStateToProps = (state) => ({
  lista: state.registroUsuarioReducer,
});

export default connect(mapStateToProps, { mostrarListaUsuarios, mostrarUsuarioUnico })(
  TablaUsuarios
);
