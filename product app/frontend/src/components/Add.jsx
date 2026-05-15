import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

const Add = () => {

  const [form, setForm] = useState({
    productId: "",
    productName: "",
    rating: 0
  });

  const navigate = useNavigate();

  const updatevalue = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submitInfo = () => {
    axios.post('http://localhost:3000/newproduct', form)
      .then((res) => {
        alert("Product Added");
        navigate('/');
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >

      <div>
        <TextField
          required
          label="productId"
          name="productId"
          value={form.productId}
          onChange={updatevalue}
        />
      </div>

      <div>
        <TextField
          required
          label="productName"
          name="productName"
          value={form.productName}
          onChange={updatevalue}
        />
      </div>

      <div>
        <TextField
          required
          label="rating"
          name="rating"
          value={form.rating}
          onChange={updatevalue}
        />
      </div>

      <Stack spacing={2} direction="row">
        <Button variant="contained" onClick={submitInfo}>
          Enter
        </Button>
      </Stack>

    </Box>
  );
};

export default Add;