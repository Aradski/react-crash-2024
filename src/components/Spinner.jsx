import React from 'react'
import { ClipLoader } from 'react-spinners';

const override = {
  display: "block",
  margin: "100px auto",
};

const Spinner = ({ color = '#4338ca', loading = false }) => {
  return (
    <ClipLoader
        color={color}
        loading={loading}
        cssOverride={override}
        size={150}
        aria-label="Loading Spinner"
        data-testid="loader"
    />
  )
}

export default Spinner