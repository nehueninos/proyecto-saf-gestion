import React from "react";
import { PieChart, Pie, Tooltip, Cell  } from "recharts";
import { formatNumber } from "./formatoNumero";



const colors = ["#005bc5", "#00952d", "#ffc658", "#0de5a8"];
export const LineChart = ({ chartData }) => {

    const renderCustomTooltip = ({ payload }) => {
        if (payload && payload.length) {

            const texto = payload[0].name
            const palabras = texto.split(",");
            const primeraPalabra = palabras[0];
           /*  console.log(primeraPalabra);  */

          return (
            <div className="custom-tooltip">
              <h6>El Día {primeraPalabra} Se Recaudó $ {formatNumber(payload[0].value)}</h6>
            </div>
          );
        }
        return null;
      };
   
  return (
    <PieChart width={800} height={800}>
      <Pie
        dataKey="value"
        isAnimationActive={true}
        data={chartData}
        cx="40%"
        cy="40%"
        outerRadius={100}
        label={({ name, percent }) => `${name}`}
        fill="#8884d8"
      >
        {chartData?.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
        ))}
      </Pie>

      {/* Display the tooltips */}
      <Tooltip content={renderCustomTooltip}/>
    </PieChart>
  );
}

export const ChartJSPie = ({ chartData, chartProductos, mostrarGrafico }) => {
  


  if(chartData != undefined){

    /*   const texto = chartData[0]?.labels
      const palabras = texto.split(",");
      const primeraPalabra = palabras[0]; */
  
      var doughnutBarData = {
          datasets: [{
            label: 'Recaudaciones',
            data: chartData[0]?.data,
            backgroundColor: [
              'rgba(255, 99, 132, 0.5)',
              'rgba(54, 162, 235, 0.5)',
              'rgba(255, 206, 86, 0.5)',
              'rgba(75, 192, 192, 0.5)',
              'rgba(153, 102, 255, 0.5)',
              'rgba(255, 159, 64, 0.5)'
            ],
            borderColor: [
              'rgba(255,99,132,1)',
              'rgba(54, 162, 235, 1)',
              'rgba(255, 206, 86, 1)',
              'rgba(75, 192, 192, 1)',
              'rgba(153, 102, 255, 1)',
              'rgba(255, 159, 64, 1)'
            ],
          }],
      
          // These labels appear in the legend and in the tooltips when hovering different arcs
          labels: chartData[0]?.labels
        };
  
      var doughnutBarOptions = {
          responsive: true,
          title: {
              display: true,
              text: 'Día que más se recaudó'
          },
          legend: {
              display: true,
              position: 'bottom'
          },
          animation: {
            animateScale: true,
            animateRotate: true
          },
          tooltips: {
              callbacks: {
                  label: function(tooltipItem, data) {
                    const texto = data.labels[tooltipItem.index]
                    const palabras = texto.split(",");
                    const primeraPalabra = palabras[0];
  
                      var label = data.labels[tooltipItem.index];
                      var value = data.datasets[tooltipItem.datasetIndex].data[tooltipItem.index];
                      return 'El Dia ' + primeraPalabra + ' se recuado: $ ' + formatNumber(value);
                  }
              }
          }
        };
  
  
      if ($("#barChart").length) {
          var barChartCanvas = $("#barChart").get(0).getContext("2d");
          var barChart = new Chart(barChartCanvas, {
            type: 'bar',
            data: doughnutBarData,
            options: doughnutBarOptions
          });
        }
    }
  
    if(chartProductos != undefined){

      /*   const texto = chartData[0]?.labels
        const palabras = texto.split(",");
        const primeraPalabra = palabras[0]; */
    
        var doughnutBarData = {
            datasets: [{
              label: 'Productos',
              data: chartProductos[0]?.data,
              backgroundColor: [
                'rgba(255, 99, 132, 0.5)',
                'rgba(54, 162, 235, 0.5)',
                'rgba(255, 206, 86, 0.5)',
                'rgba(75, 192, 192, 0.5)',
                'rgba(153, 102, 255, 0.5)',
                'rgba(255, 159, 64, 0.5)'
              ],
              borderColor: [
                'rgba(255,99,132,1)',
                'rgba(54, 162, 235, 1)',
                'rgba(255, 206, 86, 1)',
                'rgba(75, 192, 192, 1)',
                'rgba(153, 102, 255, 1)',
                'rgba(255, 159, 64, 1)'
              ],
            }],
        
            // These labels appear in the legend and in the tooltips when hovering different arcs
            labels: chartProductos[0]?.labels
          };
    
        var doughnutBarOptions = {
            responsive: true,
            title: {
                display: true,
                text: 'Producto Más Vendido De La Semana'
            },
            legend: {
                display: true,
                position: 'bottom'
            },
            animation: {
              animateScale: true,
              animateRotate: true
            },
            tooltips: {
                callbacks: {
                    label: function(tooltipItem, data) {
                      const texto = data.labels[tooltipItem.index]
                      const palabras = texto.split(",");
                      const primeraPalabra = palabras[0];
    
                        var label = data.labels[tooltipItem.index];
                        var value = data.datasets[tooltipItem.datasetIndex].data[tooltipItem.index];
                        return 'Se vendió ' + formatNumber(value) + " " + label + " esta semana";
                    }
                }
            }
          };
    
    
        if ($("#barChartProducos").length) {
            var barChartCanvas = $("#barChartProducos").get(0).getContext("2d");
            var barChartProducos = new Chart(barChartCanvas, {
              type: 'pie',
              data: doughnutBarData,
              options: doughnutBarOptions
            });
          }
      }
    return(
        <div>
                <div class="row">
                       

                        <div class="col-lg-6 grid-margin grid-margin-lg-0 stretch-card">
                            <div class="card">
                                <div class="card-body">
                                    {/* <h4 class="card-title">Recaudaciones Por Dia</h4> */}
                                      <canvas id="barChart"></canvas>
                                </div>
                            </div>
                        </div>

                        <div class="col-lg-6 grid-margin grid-margin-lg-0 stretch-card">
                            <div class="card">
                                <div class="card-body">
                                    {/* <h4 class="card-title">Recaudaciones Por Dia</h4> */}
                                      <canvas id="barChartProducos"></canvas>
                                </div>
                            </div>
                        </div>
                </div>
        </div>
    )
}

