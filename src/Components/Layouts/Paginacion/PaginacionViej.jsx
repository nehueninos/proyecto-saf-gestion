import React, { useEffect, useState } from "react";


const Paginacion2 = ({nroPagina, cambiarPagina, totalPaginas}) => {

  console.log(totalPaginas.length)
  /* console.log() */

    const [pagesTotal, setPagesTotal] = useState()
    //const [estado, setEstado] = useState(false)
    const tamanoPage = totalPaginas?.length
    const pages = [...Array(tamanoPage).keys()].map(page => page + 1);
   
/*     console.log(totalPaginas?.length) */

    useEffect(()=>{
      setPagesTotal(pages)
    },[])

    useEffect(()=>{
      if(totalPaginas){
        setPagesTotal(pages)
      }
    },[totalPaginas])

    /* console.log(pagesTotal) */

  return (
    <>
      {pagesTotal?.map((page) => (
       <div className="paginationDiv">
         <li
          key={page}
          className={page === nroPagina ? "page-item active" : "page-item"}
        >
          <a
            className="page-link"
            onClick={(e) => {
              cambiarPagina(e, page);
            }}
          >
            {page}
          </a>
        </li>
       </div>
      ))}
    </>
  );
};

export default Paginacion2;
