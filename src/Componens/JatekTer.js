import "./jatekTer.css"
import React from 'react'
import Elem from './Elem'

export default function JatekTer(props) {
    return (
    <>
    <h1 className="jatekcim">JatekTer</h1>
    <div className="jatekter">
        {
            props.lista.map((adat,index) => {
                    return (
                            <Elem adat={adat} key={index} katt={props.katt} index={index}/>
                    )
                }
            )
        } 
    </div>

    </>    
  )
}
