import React from "react";

const Register=()=>{

    return(<>
        <form action="">
        Name : <input type="text" name="uname"  /> <br /><br />
        Password : <input type="text" name='psw' /> <br /><br />
        Email : <input type="text"  name="mail" /> <br /><br />
        Address : <input type="text" name="address" /> <br /><br />
        <button>Submit</button>
    </form>
    </>);
};
export default Register;