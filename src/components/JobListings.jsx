import { useEffect, useState} from 'react'
import JobListing from './JobListing';
import axios from 'axios';
import Spinner from './Spinner';

const getJobs = (isHome) => {

  const params = {};
  if (isHome) {
    params._limit = 3;
  }
  return axios.get('/api/jobs', { params })
  .then(function (response) {
    console.log(response);
    return response;
  })
  .catch(function (error) {
    // handle error
    console.log(error);
  });
}

const JobListings = ({ isHome = false }) => {

  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    // const fetchJobs = async () => {

    //   const jobsUrl = isHome
    //   ? '/api/jobs?_limit=3'
    //   : '/api/jobs'

    //   try {
    //     const res = await fetch(jobsUrl);
    //     const data = await res.json();
    //     setJobs(data);
    //   } catch (error) {
    //     console.log('Error fetching data', error);
    //   } finally {
    //     setLoading(false);
    //   }
      
    // }

    // fetchJobs();

    getJobs(isHome).then((response) => {
      setJobs(response.data);
      setLoading(false);
    })
  
  }, [isHome])

  const title = isHome ? 'Recent Jobs' : 'Browse Jobs';

  return (
    <section className="bg-blue-50 px-4 py-10">
      <div className="container-xl lg:container m-auto">
        <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
          {title}
        </h2>
        {loading && <Spinner loading={loading} />}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {jobs.map((job) => <JobListing key={`job-${job.id}`}job={job} />)}
          </div>
        )}
      </div>
    </section>
  )
}

export default JobListings