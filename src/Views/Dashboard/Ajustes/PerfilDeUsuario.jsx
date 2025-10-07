import PropTypes from "prop-types";
import react, { useEffect, useRef, useState } from "react";
import { connect } from "react-redux";

import Footer from "../../../Components/Layouts/Footers/Footer";
import Spinner from "../../../Components/Layouts/Spinners/Spinner";
import Container from "../../../Components/Layouts/Container/Container";
import './StylesAjustes/PanelPerfil.css'
import { actualizarUsuario } from "../../../Redux/Actions/registroUsuario.action";

const PerfilDeUsuario = ({
    auth: { user },
    actualizarUsuario
  }) => {
    const inputFileRef= useRef()

    const [guardarFoto, setGuardarFoto] = useState(user?.img)

    const visualizarIMG = (e) =>{
        setInputFoto(URL.createObjectURL(e.target.files[0]))
        setGuardarFoto(inputFileRef.current.files[0])
      }

    const [modoEditar, setModoEditar] = useState(false)
    const [fechaCreacion, setFechaCreacion] = useState("")
    const [fechaModificacion, setFechaModificacion] = useState("")

    //estados de inputs
    const [inputFoto, setInputFoto] = useState("")
    const [inputUsuario, setInputUsuario] = useState("")
    const [inputNombres, setInputNombres] = useState("")
    const [inputApellidos, setInputApellidos] = useState("")
    const [inputCorreo, setInputCorreo] = useState("")

    const [nuevosDatos, setNuevosDatos] = useState([])
    ///

    const cancelarEdicion = () =>{

            setInputFoto(user?.img)
            setInputUsuario(user?.usuario)
            setInputNombres(user?.nombre)
            setInputApellidos(user?.apellido)
            setInputCorreo(user?.correo)
            setModoEditar(false)
    }

    const[isLoading, setIsLoading] = useState(false)
    const guardarNuevosDatos = async () => {
        let imagen = inputFileRef.current.files[0]
        setIsLoading(true)

        /* console.log(imagen)
        console.log(user?.img)
        console.log(inputFoto) */

        const formData = new FormData();
        formData.append('usuario', inputUsuario)
        formData.append('nombre', inputNombres)
        formData.append('apellido', inputApellidos)
        formData.append('image', imagen ? imagen : user?.img )
        formData.append('correo', inputCorreo)

        /* console.log(imagen) */
  
     /*    let nuevosDatos = {
            img: imagen ? imagen : user?.img,
            usuario: inputUsuario,
            nombre: inputNombres,
            apellido: inputApellidos,
            correo: inputCorreo
        } */
       /*  console.log(formData) */
        await actualizarUsuario(user?.uid, formData)
        setIsLoading(false)
        setModoEditar(false)
    }
    useEffect(()=>{
        if(user){
            const fecha = new Date(user?.createdAt);
            const fechaConvertida = fecha.toLocaleDateString();
            setFechaCreacion(fechaConvertida)

            const fecha2 = new Date(user?.updatedAt);
            const fechaConvertida2 = fecha2.toLocaleDateString();
            setFechaModificacion(fechaConvertida2)

            setInputFoto(user?.img)
            setInputUsuario(user?.usuario)
            setInputNombres(user?.nombre)
            setInputApellidos(user?.apellido)
            setInputCorreo(user?.correo)
        }
        
    },[user])
  return (
    <Container>
      <div className="main-panel">
        <div className="content-wrapper">
          <div className="col-lg-12 grid-margin stretch-card">
            <div className="card shadow">
              <div className="card-body">
                <div>
                  <h4 className="card-title">Hola {user?.usuario} </h4>
                </div>

                <div className="container emp-profileSaf">
            
                <div className="row">
                    <div className="col-md-4">
                        <div className="profileSaf-img">
                            <img src={inputFoto}  alt="Foto"/>
                            {
                                modoEditar ?
                                <div className="file-selectSaf" id="src-file1" >
                                    <input ref={inputFileRef} type="file" name="src-file1" aria-label="Archivo" onChange={(e)=>{visualizarIMG(e)}}/>
                                </div>
                            : null
                            }
                        </div>
                    </div>
                    <div className="col-md-6 ">
                        <div className="profileSaf-head py-5">
                                    <h5>
                                        {user?.nombre} {user?.apellido}
                                    </h5>
                                    <h6>
                                        {user?.description}
                                    </h6>
                                    <p className="proile-rating">Rango : <span>{user?.rol?.rol}</span></p>
                            <ul className="nav nav-tabs" id="myTab" role="tablist">
                                <li className="nav-item">
                                    <a className="nav-link active" id="home-tab" data-toggle="tab" href="#home" role="tab" aria-controls="home" aria-selected="true">Datos Personales</a>
                                </li>
                               {/*  <li className="nav-item">
                                    <a className="nav-link" id="profileSaf-tab" data-toggle="tab" href="#profileSaf" role="tab" aria-controls="profileSaf" aria-selected="false">Otros</a>
                                </li> */}
                            </ul>
                        </div>
                    </div>
                   {
                    modoEditar  ?
                    <div className="col-md-2">
                    
                    <button type="button" className="btn profileSaf-edit-btn-cerrar"  onClick={()=>{cancelarEdicion()}}>Cancelar</button>
                </div>
                
                :
                <div className="col-md-2">
                <button type="button" className="btn profileSaf-edit-btn" onClick={()=>{setModoEditar(!modoEditar)}}>Editar</button>
            </div>
                   }
                </div>
                <div className="row">
                    <div className="col-md-4">
                        <div className="profileSaf-work">
                            <p>Detalles</p>
                            <a >Cuenta Creada: {fechaCreacion}</a><br/>
                            <a >Ultima Actualización: {fechaCreacion}</a><br/>
                          
                        </div>
                    </div>
                    <div className="col-md-8">
                        {
                            modoEditar ?
                            <div className="tab-content profileSaf-tab" id="myTabContent">
                            <div className="tab-pane fade show active" id="home" role="tabpanel" aria-labelledby="home-tab">
                                        <div className="row my-2">
                                            <div className="col-md-6 ">
                                                <label>Nombre De Usuario</label>
                                            </div>
                                            <div className="col-md-6 ">
                                            <div className="inputDivPerfil">
                                                <input type="text" value={inputUsuario} onChange={(e)=>{setInputUsuario(e.target.value)}}/>
                                            </div>
                                                
                                            </div>
                                        </div>
                                        <div className="row my-2">
                                            <div className="col-md-6 ">
                                                <label>Nombre/s</label>
                                            </div>
                                            <div className="col-md-6 ">
                                            <div className="inputDivPerfil ">
                                                <input type="text" value={inputNombres} onChange={(e)=>{setInputNombres(e.target.value)}}/>   
                                            </div>
                                            </div>
                                        </div>
                                        <div className="row  my-2">
                                            <div className="col-md-6 ">
                                                <label>Apellido/s</label>
                                            </div>
                                            <div className="col-md-6 ">
                                            <div className="inputDivPerfil">
                                                <input type="text" value={inputApellidos} onChange={(e)=>{setInputApellidos(e.target.value)}}/>
                                            </div>
                                            </div>
                                        </div>
                                        <div className="row  my-2">
                                            <div className="col-md-6 ">
                                                <label>Correo Electronico</label>
                                            </div>
                                            <div className="col-md-6">
                                                 <div className="inputDivPerfil ">
                                                     <input type="email" value={inputCorreo} onChange={(e)=>{setInputCorreo(e.target.value)}}/>
                                                 </div>
                                            </div>
                                        </div>

                                        <div align="center" className="py-3">
                                            {
                                                isLoading
                                                ?
                                                <Spinner/>
                                                :
                                                <button className="btn btn-success" onClick={()=>{guardarNuevosDatos()}}>Actualizar</button>
                                            }
                                                
                                        </div>
                                       {/*  <div className="row">
                                            <div className="col-md-6">
                                                <label>Contraseña</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>Web Developer and Designer</p>
                                            </div>
                                        </div> */}
                            </div>
                            {/* <div className="tab-pane fade" id="profileSaf" role="tabpanel" aria-labelledby="profileSaf-tab">
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>Experience</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>Expert</p>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>Hourly Rate</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>10$/hr</p>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>Total Projects</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>230</p>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>English Level</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>Expert</p>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>Availability</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>6 months</p>
                                            </div>
                                        </div>
                                <div className="row">
                                    <div className="col-md-12">
                                        <label>Your Bio</label><br/>
                                        <p>Your detail description</p>
                                    </div>
                                </div>
                            </div> */}
                        </div>
                            :
<div className="tab-content profileSaf-tab" id="myTabContent">
                            <div className="tab-pane fade show active" id="home" role="tabpanel" aria-labelledby="home-tab">
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>Nombre De Usuario</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>{user?.usuario}</p>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>Nombre/s</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>{user?.nombre}</p>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>Apellido/s</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>{user?.apellido}</p>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>Correo Electronico</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>{user?.correo}</p>
                                            </div>
                                        </div>
                                       {/*  <div className="row">
                                            <div className="col-md-6">
                                                <label>Contraseña</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>Web Developer and Designer</p>
                                            </div>
                                        </div> */}
                            </div>
                            {/* <div className="tab-pane fade" id="profileSaf" role="tabpanel" aria-labelledby="profileSaf-tab">
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>Experience</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>Expert</p>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>Hourly Rate</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>10$/hr</p>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>Total Projects</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>230</p>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>English Level</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>Expert</p>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <label>Availability</label>
                                            </div>
                                            <div className="col-md-6">
                                                <p>6 months</p>
                                            </div>
                                        </div>
                                <div className="row">
                                    <div className="col-md-12">
                                        <label>Your Bio</label><br/>
                                        <p>Your detail description</p>
                                    </div>
                                </div>
                            </div> */}
                        </div>
                        }
                        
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


PerfilDeUsuario.propTypes = {
    actualizarUsuario:  PropTypes.func.isRequired,
    auth: PropTypes.object.isRequired,
  };
  
  const mapStateToProps = (state) => ({
    auth: state.auth
  });
  
  export default connect(mapStateToProps,{actualizarUsuario})(PerfilDeUsuario);

