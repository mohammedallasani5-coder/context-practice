import React from 'react'
import {Link} from "react-router";

const NotFound = () => {
  return (
    <>
        <h1>401 (Not Found)</h1>
        <h3>The url you Visited is not define </h3>

<Link to="/home">
        <button>Return Back To The Home Page</button>
</Link>
    </>
  )
}

export default NotFound