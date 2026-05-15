import React, { useEffect, useState } from 'react';
import axios from 'axios';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';

const Home = () => {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    axios.get('http://localhost:3000/products')
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  return (

    <TableContainer component={Paper}>

      <Table sx={{ minWidth: 650 }} aria-label="simple table">

        <TableHead>

          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell align="right">Name</TableCell>
            <TableCell align="right">Rating</TableCell>
            <TableCell align="right">Edit</TableCell>
            <TableCell align="right">Delete</TableCell>
          </TableRow>

        </TableHead>

        <TableBody>

          {products.map((product) => (

            <TableRow key={product.productId}>

              <TableCell component="th" scope="row">
                {product.productId}
              </TableCell>

              <TableCell align="right">
                {product.productName}
              </TableCell>

              <TableCell align="right">
                {product.rating}
              </TableCell>

              <TableCell align="right">
                <Button variant="contained" color="success">
                  Edit
                </Button>
              </TableCell>

              <TableCell align="right">
                <Button variant="outlined" color="error">
                  Delete
                </Button>
              </TableCell>

            </TableRow>

          ))}

        </TableBody>

      </Table>

    </TableContainer>

  );
};

export default Home;