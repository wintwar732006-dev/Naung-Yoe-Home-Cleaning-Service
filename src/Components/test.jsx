import React, {useState} from "react"; 


function Text(){

    const [ phone, setPhone ] = useState(""); 
    const [ error, setError ] = useState(""); 

    function submitForm(e){
        e.preventDefault(); 
        if(phone.trim().length < 3){
            setError("your number should have 3 words.")
        }
        else{
            setError(""); 
        }
    }

    return(
        <div>

       <form onSubmit={submitForm}>
        <label>
            Number-{phone}
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0987654321" type="tel" />
        </label>
        <button type="submit">poz yan</button>
        {error && <p style={{color: "red"}}>{error}</p>}
       </form>

        </div>
    )
}

export default Text