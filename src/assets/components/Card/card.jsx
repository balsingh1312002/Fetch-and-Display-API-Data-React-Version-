import { useEffect, useState } from 'react';

const Card = () => {
  const[data, setData]=useState([]);
  const[loading, setLoading]=useState(true);
  const[error, setError]=useState("");
  useEffect(()=>{
        async function fetchData() {
    try{
      console.log('Fetching started');
      const response= await fetch("https://jsonplaceholder.typicode.com/users");
    const result= await response.json();
    console.log('Data Received',result);
    setData(result); 
}catch(err){
    console.log("Error",err);
    setError(err.message);  
}finally{
  console.log('Fetching completed');
  setLoading(false);
}
};
fetchData();
      },[]);
      if (loading) {return <h2>Loading...</h2>;}
      if(error) {return <h2>{error}</h2>;}
      return (
            <>
              <h1>USER DETAILS</h1>
              <div id="userList">
              {data.map((user)=>
    (
    <div id="user" key={user.id}>
        <h2>Name : {user.name}</h2>
        <p><strong>phone :</strong>{user.phone}</p>   
        <p><strong>Company name :</strong>{user.company.name}</p>  
        <p><strong>email:</strong>{user.email}</p>
        <p><strong>City:</strong>{user.address.city}</p>
    </div>)
        )}
        </div>
        </>
      );
    };



export default Card;
