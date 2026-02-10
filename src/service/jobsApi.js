import axios from "axios";

export const submitJob = (data) => {
    const axiosMethod = data.id && axios.put || axios.post;
    const url = data.id && `/api/jobs/${data.id}` || "/api/jobs";
    return axiosMethod(url, data)
        .then((response) => {
            console.log("retrieved axios post/put response", response);
            return response.data.id;
        })
        .catch((error) => {
            // handle error
            console.log(error);
        });
}


export const getJob = async({ params }) => {
  console.log('loader called', params);
  const response = await axios.get(`/api/jobs/${params.id}`)
    .then((response) => {
      console.log("Successfully retrieved job:", response.data);
      return response.data;
    })
    .catch((error) => {
      console.error("Failed to retrieve job: ", error);
      // would throw some error and handle it in component
      // but don't have time for that
    });
    
  return response;
}

export const deleteJob = (id) => {
    return axios.delete(`/api/jobs/${id}`)
        .then((response) => {
            console.log(`Successfully deleted job ${id}: `, response);
        })
        .catch((error) => {
            console.log(`Failed to delete job ${id}: `, error);
        });
}