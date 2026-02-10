import { useEffect, useState } from 'react'
import axios from 'axios'

const fetchRandomData = () => {
    return axios.get('https://randomuser.me/api')
        .then(response => {
            console.log(response);
            return response;
        })
        .catch(error => {
            console.log(error);
        });
}

const FetchData = () => {

    const [randomData, setRandomData] = useState({})
    useEffect(() => {
        fetchRandomData().then((reponse) => {
            setRandomData(reponse.data);
        });
    }, [])
    

  return (
    <>
        <pre>{JSON.stringify(randomData, null, 2)}</pre>
        <button onClick={async () => {
            const response = await fetchRandomData();
            setRandomData(response.data);
        }}>Fetch Random Data</button>
    </>
    
  )
}

export default FetchData