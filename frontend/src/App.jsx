import React,   { useState } from 'react';


function App() {
  const[data, setData] = useState({email:"",password:""});
  const[errors, setErrors] = useState({});

  const handleChange =(e) => {
    setData((prev) => ({...prev,[e.target.name]:e.target.value}));
  };

  const validate = () => {
    const errs = {};
    if(!data.email.includes("@")) errs.email = "Invalid email";
    if(data.password.length < 6) errs.password = "Atleast 6 characters required";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs =validate();
    if(Object.keys(errs).length) {

      setErrors(errs);
    } else {
      console.log("Registered",data);
      setErrors({});
    }
  };

  return(
    <form onSubmit={handleSubmit}>
      <input
      name="email"
      value={data.email}
      onChange={handleChange}
      placeholder='Email'/>

      {errors.email && <p style={{color:"red"}}>{errors.email}</p>}

      <input
      type="password"
      name="password"
      value={data.password}
      onChange={handleChange}
      placeholder='Password'/>

      {errors.password && <p style={{color:"red"}}>{errors.password}</p>}

      <button type="submit">Register</button>
    </form>
  );
}

export default App;
