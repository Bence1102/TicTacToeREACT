import { useState } from "react"
import './App.css';
import JatekTer from './Componens/JatekTer';

function App() {
  //const lista=["🤏"," ","🔑"," ","🤏"," ","🤏","","🔑"];
  //Állapot kezelés rteac-tal useState hook-ok, statekkel kezeljük az állapotot
  const [lista, setLista] = useState([" ", " ", " ", " ", " ", " ", " ", " ", " "])
  /*useState hook egy függvény aminek a visszatérési értéke egy kételemő lista
  a lista első elemének az értéke a változó, a második pedig
  a változó függvény
  a változóü értékét mindig csak a beállító függvényén keresztül változtathatjuk meg
  */
  const [allapot, setAllapot] = useState("🤏")
  const [lepes,setLepes]= useState(1)
  function katt(index) {
    console.log(index);
    /* statek változása
    1.lépés eé,emte, az aktuális állapotot 
    2. módosíttom az elmentett változót
    3.frisítem a statet az új értékkel
    */
    const sl = [...lista]
    sl[index] = allapot;
    let sa = allapot
    if (sa === "🤏") {
      setAllapot("🔑")
    } else {
      setAllapot("🤏")
    }
    /*
    Masképpen megoldva a lépés:
    let sv = lepes
    sv++
    Setlepes(sv)
    */

    setLista([...sl])
    setLepes(lepes +1)
    console.log(lista)
  }
  return (
    <div className="App">
      <header className="App-header">
        <h1 className="cim">Tic-Tac-Toe</h1>
      </header>
      <article>
        <JatekTer lista={lista} katt={katt} />
      </article>
      {
        /*ide,irasd ki az hogy hányadik lépésnél tartunk, és hogy kio következik*/

        <h3>{`lépés: ${lepes} következik: ${allapot}` }</h3>
      }
    </div>
  );

}

export default App;
