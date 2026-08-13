'use client'

import React, { useState } from "react";
import { Box, Divider, Grid, IconButton, TextField, Typography } from "@mui/material";
import Image from "next/image";
import theme from "@/app/theme";
import { FiPhone, FiMail } from "react-icons/fi";
import Form from "./Sections/Form";
import { FacebookRounded, Instagram, WhatsApp } from "@mui/icons-material";


export default function ContactPage(props) {

    function onSocialMediaClick(url) {
        window.open(url);
    }

    return (
        <Grid container direction={'column'} mt={{ xs: 8, lg: 15 }} mx={{ xs: 2, lg: 15 }} mb={{ xs: 12, xl: 10 }} >
            <Grid>
                <Form />
            </Grid>
        </Grid>
    )
}

