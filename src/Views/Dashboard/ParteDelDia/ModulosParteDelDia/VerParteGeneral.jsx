import React, { useState } from 'react'
import { formatNumber } from "../../../../Components/Helpers/formatoNumero.js";
import { ChartJSPie, LineChart } from '../../../../Components/Helpers/Graficos.jsx';
const VerParteGeneral = ({datosPunto}) => {
  /* console.log(datosPunto) */
  const [cambiarGrafico, setCambiarGrafico] = useState(true)
  /* console.log(datosPunto) */
  return (
    <div>
 

    <div className="row">

     

      <div className="col-lg-4 mb-4">
        <div className="card cardParte h-100 border-start-lg border-start-secondary">
          <div className="card-body cardParte-body">
            <div className="text-muted">Recaudacion General</div>
            <div
              className="h3 my-2 text-success"
            >
              $ {formatNumber(datosPunto?.recaudacionFinal)}{" "}
              {/* <i className="ti-arrow-down"></i> */}
            </div>
            {/* <a
          className="text-arrow-icon  text-secondary"
          href="#!"
        >
          View payment history
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="feather feather-arrow-right"
          >
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </a> */}
          </div>
        </div>
      </div>

      <div className="col-lg-4 mb-4">
        <div className="card cardParte h-100 border-start-lg border-start-success">
          <div className="card-body cardParte-body">
            <div className="text-muted">Total En Caja</div>
            <div className="h3 my-2">
              $ {formatNumber(datosPunto?.totalEnCaja)}
            </div>

             <div className="text-muted">Total Sistema</div>
            <div
              className={
                datosPunto?.recaudacionTotal >=
                datosPunto?.totalEnCaja
                  ? "h3 my-2 text-success"
                  : "h3 my-2 text-danger"
              }
            >
              $ {formatNumber(datosPunto?.recaudacionTotal)}{" "}
            
            </div> 
            {/* <a className="text-arrow-icon  text-success" href="#!">
          Upgrade plan
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="feather feather-arrow-right"
          >
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </a> */}
          </div>
        </div>
      </div>

      <div className="col-lg-4 mb-4">
        <div className="card cardParte h-100 border-start-lg border-start-success">
          <div className="card-body cardParte-body">
            <div className="text-muted">Kilos Vendidos</div>
            <div className="h3 my-2">
               {formatNumber(datosPunto?.kilosVendidosSemana)} KG
            </div>

          </div>
        </div>
      </div>
      
    </div>
    {/* <LineChart chartData={datosPunto?.dataGrafico}/> */}

    <div>
    {/*   <button className='btn btn-success' onClick={()=>{setCambiarGrafico(!cambiarGrafico)}}>Cambiar Grafico</button>
 */}

      <div>
        <ChartJSPie chartData={datosPunto?.dataGrafico}  chartProductos={datosPunto?.dataGraficoProductos}mostrarGrafico={cambiarGrafico}/>
      </div>
    
      
    </div>
   
  </div>
  )
}

export default VerParteGeneral