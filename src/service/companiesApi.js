import axios from "axios";

export const getCompanies = async() => {
  console.log('companies loader called', params);
  const response = await axios.get('/api/companies')
    .then((response) => {
      console.log("Successfully retrieved companies:", response.data);
      return response.data;
    })
    .catch((error) => {
      console.error("Failed to retrieve job: ", error);
      // would throw some error and handle it in component
      // but don't have time for that
    });
    
  return response;
}
