'use client'

import React, { useEffect, useState } from 'react'
import { Grid, Stack, TextField, Typography, Box, Button, Select, MenuItem, FormControl, InputLabel, useMediaQuery } from '@mui/material'
import axios from 'axios'
import Image from 'next/image'
import theme from '@/app/theme'
import { sendMail } from '@/app/lib/sendMail'

export default function Form() {
  const emptyForm = {
    firstName: '',
    surName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  }

  const [formData, setFormData] = useState(emptyForm);

  //button is "Bestellen" is disabled until all fields are filled in
  const [disabled, setDisabled] = useState(true);
  //set the initial state of the errors
  const [errors, setErrors] = useState({});

  const [inTouch, setInTouch] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target;
    if (value.trim() === '') {
      setErrors((prev) => ({ ...prev, [name]: true }))
    } else {
      setErrors((prev) => ({ ...prev, [name]: false }))
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  //check change in disabled state of button based on formData
  useEffect(() => {
    if (
      formData.firstName.trim() &&
      formData.surName.trim() &&
      formData.email.trim() &&
      /\S+@\S+\.\S+/.test(formData.email) &&
      formData.subject.trim() &&
      formData.message.trim()
    ) {
      setDisabled(false);
    } else {
      setDisabled(true);
    }
  }, [formData])

  async function handleSubmit(e) {
    e.preventDefault();

    const cleanedData = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value])
    );

    const result = await sendMail(formData);

    setInTouch(true)
    if (result.success) {
      setTimeout(() => {
        setInTouch(false)
      }, 10000)
    } else {
      setInTouch(false)
    }
  };

  return (
    <Grid container direction={'row'} spacing={2} justifyContent={'center'} my={{ xs: 10, md: 12 }} mx={{ xs: 2, xl: 15 }}>
      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          name="firstName"
          hiddenLabel
          placeholder='Voornaam'
          variant="outlined"
          color="text"
          fullWidth
          margin="normal"
          value={formData.firstName ?? ''}
          onChange={handleChange}
          required
          error={errors.firstName}
          helperText={errors.firstName ? 'Voornaam is verplicht' : null}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: '#ffffff'
            }
          }}
        />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          name="surName"
          hiddenLabel
          placeholder='Familienaam'
          variant="outlined"
          color="text"
          fullWidth
          margin="normal"
          value={formData.surName}
          onChange={handleChange}
          required
          error={errors.surName}
          helperText={errors.surName ? 'Familienaam is verplicht' : null}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: '#ffffff'
            }
          }}
        />
      </Grid>
      <Grid size={12}>
        <TextField
          name="email"
          hiddenLabel
          placeholder="E-mail"
          variant="outlined"
          color="text"
          type="email"
          fullWidth
          margin="normal"
          value={formData.email}
          onChange={handleChange}
          required
          error={errors.email ? true : (formData.email && !/\S+@\S+\.\S+/.test(formData.email))}
          helperText={errors.email ? 'E-mail is verplicht' : (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) ? 'Ongeldig E-mailadres' : null}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: '#ffffff'
            }
          }}
        />
      </Grid>
      <Grid size={12}>
        <TextField
          name="phone"
          hiddenLabel
          placeholder="Telefoonnummer (optioneel)"
          type="tel"
          variant="outlined"
          color="text"
          fullWidth
          margin="normal"
          value={formData.phone}
          onChange={handleChange}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: '#ffffff'
            }
          }}
        />
      </Grid>
      <Grid size={12}>
        <TextField
          name="subject"
          hiddenLabel
          placeholder="Onderwerp"
          type="tel"
          variant="outlined"
          color="text"
          fullWidth
          margin="normal"
          value={formData.subject}
          onChange={handleChange}
          error={errors.subject}
          helperText={errors.subject ? 'Onderwerp is verplicht' : null}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: '#ffffff'
            }
          }}
        />
      </Grid>
      <Grid size={12}>
        <TextField
          name="message"
          hiddenLabel
          placeholder="Bericht"
          multiline
          rows={4}
          variant="outlined"
          color="text"
          fullWidth
          margin="normal"
          value={formData.message}
          onChange={handleChange}
          error={errors.message}
          helperText={errors.message ? 'Bericht is verplicht' : null}
          sx={{
            '& .MuiOutlinedInput-root': {
              backgroundColor: '#ffffff'
            }
          }}
        />
      </Grid>
      <Grid size={12} display={'flex'} justifyContent={'center'}>
        {
          !inTouch ?
            <Box sx={{ width: { md: 'unset' }, display: 'flex', justifyContent: 'center' }}>
              <Button type='submit' variant="contained" disabled={disabled} style={{ backgroundColor: disabled ? "#73737350" : theme.palette.text.main, color: disabled ? '#a8a8a8' : theme.palette.background.main, borderRadius: 30, width: '100%' }} onClick={handleSubmit}>
                Verzenden
              </Button>
            </Box> :
            <Box sx={{ minWidth: { xs: '40vw', md: 'unset' }, display: 'flex', justifyContent: 'center' }}>
              <Button variant="contained" disabled style={{ backgroundColor: '#73737350', color: "#a8a8a8", borderRadius: 30 }}>
                Je mail werd verstuurd!
              </Button>
            </Box>
        }
      </Grid>
    </Grid>
  )
}
