import React from "react";
const Login=()=>{
    const name = useRef();
    const password = useRef();
    

    return(<>
    <div>
        <h2>Login Form</h2>
        <form action="">
            Name : <input type="text" ref={name} required />
            Password : <input type="password" ref={password} required />
            <button onClick={submit}>Submit</button>
        </form>
    </div>
    </>);
};

export default Login;