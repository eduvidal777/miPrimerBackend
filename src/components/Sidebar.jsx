import {useState} from "react";


const Sidebar = () => {
    const [contador, setContador] = useState(0)

    function aumentarContador(){
        setContador((numeroActual) => numeroActual + 1 )
    }

    function reinicioContador(){
        setContador(0)
    }

    function restarContador(){
        if (contador > 0){
            setContador((numeroActual) => numeroActual -1 )
        
            }
    }

    return(
        <aside className="bg-white p-6 shadow-sm border-r-gray-200">
            <h2 className="text-xl font-semibold py-8">Sidebar</h2>
            <p className="t">este sidebar regitra la cantidad de click </p>
            
            <div>
                <p>cantidad de click </p>
                <p>{contador}</p>

            </div>

            <div className="justyfy">
            <button
            onClick={aumentarContador} 
            className="w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-black transition">
            
                aumentar
            </button>
            
            <button
           
           onClick={reinicioContador} 
            className="w-full bg-blue-700 text-white py-5 rounded-lg hover:bg-black transition">
                reinicioContador
            </button>

            <button
           
           onClick={restarContador} 
            className="w-full bg-blue-700 text-white py-5 rounded-lg hover:bg-black transition">
                Restar contador
            </button>

            


            </div>
        </aside>


    );
};

export default Sidebar 