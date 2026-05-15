import React from 'react'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
const Add = () => {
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
          id="outlined-required"
          label="Required"
          defaultValue="enter product id"
        />
        </div>
        <div>
        <TextField
          required
          id="outlined-required"
          label="Required"
          defaultValue="enter product name"
        />
        </div>
        <Stack spacing={2} direction="row">
      <Button variant="contained">enter</Button>
    </Stack>
      </Box>
  )
}

export default Add
