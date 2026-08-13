'use client';

import React from "react";
import { Box, Button, Grid, IconButton, Typography } from "@mui/material";
import theme from "../../app/theme";
import Image from "next/image";
import { alpha } from "@mui/material";
import Link from "next/link";
import { Email, Facebook, FacebookRounded, Instagram, Phone, WhatsApp } from "@mui/icons-material";
import { useRouter } from "next/navigation";

export default function Footer() {
    const router = useRouter()

    const navLinks = [
        {
            'route': '/',
            'title': 'Home'
        },
        {
            'route': '/aanbod',
            'title': 'Aanbod'
        },
        {
            'route': '/over-ons',
            'title': 'Over Ons'
        },
        {
            'route': '/contact',
            'title': 'Contact'
        }
        //add other if needed
    ];

    const socialMedia = [
        {
            url: "https://www.instagram.com/", //Replace with actual Instagram URL
            logo: <Instagram />
        },
        {
            url: "https://www.facebook.com/", // Replace with actual Facebook URL
            logo: <FacebookRounded />
        },
        {
            url: "https://wa.me/", // Replace with actual WhatsApp URL
            logo: <WhatsApp />
        }
    ]

    function onSocialMediaClick(url) {
        window.open(url);
    }

    return (
        <Box sx={{
            flexGrow: 1,
            backgroundColor: theme.palette.footer.main,
            color: theme.palette.text.main,
            fontSize: { xs: '1rem', xl: '0.9rem' }
        }}>
            {/* Mobile */}
            <Grid container direction={'column'} display={{ xs: 'flex', xl: 'none' }} justifyContent={'center'}>
                <Grid container mb={5} justifyContent={'center'} display={{ xs: 'flex', sm: 'none' }}>
                    <Image
                        src="/logo.svg"
                        alt="Logo in de footer"
                        width={280}
                        height={100}
                        onClick={() => router.push('/')}
                        priority
                        style={{
                            cursor: 'pointer',
                            objectFit: 'contain'
                        }}
                    />
                </Grid>
                <Grid container mb={5} justifyContent={'center'} display={{ xs: 'none', sm: 'flex' }}>
                    <Image
                        src="/logo.svg"
                        alt="Logo in de footer"
                        width={400}
                        height={100}
                        onClick={() => router.push('/')}
                        priority
                        style={{
                            cursor: 'pointer',
                            objectFit: 'contain'
                        }}
                    />
                </Grid>
                <Grid mb={3}>
                    <Typography fontSize={'1.125rem'} fontFamily={theme.typography.serifDisplay.fontFamily} textAlign={'center'}>
                        Neem vrijblijvend contact op
                    </Typography>
                    <Grid container direction={'row'} justifyContent={'center'} gap={2}>
                        <IconButton href="tel:+324444444">
                            <Phone sx={{ color: theme.palette.text.main }} />
                        </IconButton>
                        <IconButton href="mailto:example@gmail.com">
                            <Email sx={{ color: theme.palette.text.main }} />
                        </IconButton>
                    </Grid>
                </Grid>
                <Typography fontSize={'1.125rem'} fontFamily={theme.typography.serifDisplay.fontFamily} textAlign={'center'} mb={1}>
                    Snelle navigatie
                </Typography>
                <Grid container direction={'column'} justifyContent={'center'} alignItems={'center'} gap={1}>
                    {navLinks.map((link, index) => {
                        return (
                            <Link key={index} href={link.route}>
                                {link.title}
                            </Link>
                        )
                    })}
                    <Link href={'/privacybeleid'}>
                        Privacy Policy
                    </Link>
                    <Link href={'/algemene-voorwaarden'}>
                        Terms and Conditions
                    </Link>
                </Grid>
            </Grid>

            {/* Laptop */}
            <Grid display={{ xs: 'none', xl: 'flex' }} container direction={'row'} justifyContent={'space-between'} p={10}>
                <Grid size={3}>
                    <Grid container direction={'column'} spacing={2}>
                        <Typography fontSize={'1.125rem'} fontFamily={theme.typography.serifDisplay.fontFamily}>
                            Neem vrijblijvend contact op:
                        </Typography>
                        <Button href="tel:+324444444" //replace with actual phone number 
                        sx={{
                            backgroundColor: 'transparent', border: `solid 1px ${theme.palette.text.main}`, transition: 'all 0.4s ease',
                            '&:hover': {
                                backgroundColor: '#25354F'
                            },
                            gap: 1,
                            maxWidth: '200px',
                            justifyContent: 'start'
                        }}>
                            <Phone sx={{ color: theme.palette.text.main }} />
                            <Typography fontSize={'0.9rem'} color={theme.palette.text.main}>
                                +32444444444 
                            </Typography>
                        </Button>
                        <Button href="mailto:" // replace with actual email address  
                        sx={{
                            backgroundColor: 'transparent', border: `solid 1px ${theme.palette.text.main}`, transition: 'all 0.4s ease',
                            '&:hover': {
                                backgroundColor: '#25354F'
                            },
                            gap: 1,
                            justifyContent: 'start',
                            textTransform: "initial"
                        }}>
                            <Email sx={{ color: theme.palette.text.main }} />
                            <Typography fontSize={'0.9rem'} color={theme.palette.text.main}>
                                example-mail@gmail.com
                            </Typography>
                        </Button>
                        <Grid container direction={'row'} spacing={0} ml={1.5}>
                            {
                                socialMedia.map((social, index) => {
                                    return (
                                        <Typography
                                            m={`0 ${theme.spacing(1)}`}
                                            sx={{ fontSize: { md: '1em' }, paddingTop: { md: '10px' }, cursor: { md: 'pointer' } }}
                                            key={index}
                                            onClick={() => onSocialMediaClick(social.url)}
                                            color={theme.palette.text.main}
                                        >
                                            {social.logo}
                                        </Typography>
                                    )
                                })
                            }
                        </Grid>
                    </Grid>
                </Grid>
                <Grid size={6}>
                    <Grid container mb={3} justifyContent={'center'}>
                        <Image
                            src="/logo.svg"
                            alt="Logo in de footer"
                            width={400}
                            height={120}
                            onClick={() => router.push('/')}
                            priority
                            style={{
                                cursor: 'pointer',
                                objectFit: 'contain'
                            }}
                        />
                    </Grid>
                </Grid>
                <Grid size={3}>
                    <Grid container direction={'column'} spacing={2}>
                        <Typography fontSize={'1.125rem'} fontFamily={theme.typography.serifDisplay.fontFamily}>
                            Snelle navigatie:
                        </Typography>
                        {navLinks.map((link, index) => {
                            return (
                                <Link key={index} href={link.route}>
                                    {link.title}
                                </Link>
                            )
                        })}
                    </Grid>
                </Grid>
            </Grid>
            {/* Mobile */}
            <Box p={5} display={{ xs: 'flex', xl: 'none' }} justifyContent={'center'}>
                <Grid container direction={'column'} justifyContent={'center'}>
                    <Grid container direction={'row'} justifyContent={'center'} alignItems={'center'} gap={1} mb={3}>
                        {
                            socialMedia.map((social, index) => {
                                return (
                                    <Typography
                                        m={`0 ${theme.spacing(1)}`}
                                        sx={{ fontSize: { md: '1em' }, paddingTop: { md: '10px' }, cursor: { md: 'pointer' } }}
                                        key={index}
                                        onClick={() => onSocialMediaClick(social.url)}
                                        color={theme.palette.text.main}
                                    >
                                        {social.logo}
                                    </Typography>
                                )
                            })
                        }
                    </Grid>
                    <Typography variant="body2" sx={{ opacity: 0.7, textAlign: 'center' }} mb={1}>
                        BTW xxxxxxxxxx
                    </Typography>
                    <Grid container direction={'row'} justifyContent={'center'}>
                        <Typography variant="body2" sx={{ opacity: 0.7 }} mr={'0.2rem'}>
                            Powered by
                        </Typography>
                        <Typography variant="body2" mr={'0.2rem'}>
                            <a href={'https://www.siteappcreators.com'} target="_blank">SiteApp Creators</a>
                        </Typography>
                    </Grid>
                </Grid>
            </Box>

            {/* Laptop */}
            <Box p={5} pl={2} pr={2} display={{ xs: 'none', xl: 'inherit' }}>
                <Grid container display={"flex"} justifyContent={"space-between"}>
                    <Grid size={3} display={"flex"} justifyContent={"left"}>
                        <Grid container direction={'row'} alignItems={'center'}>
                            <Link href={'/privacybeleid'}>
                                <Typography variant="body2" sx={{ opacity: 0.7, display: 'flex', alignItems: 'center', ml: 4 }}>
                                    Privacy Policy
                                </Typography>
                            </Link>
                            <Typography variant="body2" sx={{ opacity: 0.7, mx: '0.5rem' }}>
                                |
                            </Typography>
                            <Link href={'/algemene-voorwaarden'}>
                                <Typography variant="body2" sx={{ opacity: 0.7, display: 'flex', alignItems: 'center' }}>
                                    Terms and Conditions
                                </Typography>
                            </Link>
                        </Grid>
                    </Grid>
                    <Grid size={6} display={"flex"} justifyContent={"center"} alignItems={"center"}>
                        <Typography variant="body2" sx={{ opacity: 0.7, display: 'flex', alignItems: 'center', ml: 4 }}>
                            BTW xxxxxxxxxx
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.7, mx: '0.5rem' }}>
                            |
                        </Typography>
                        <Typography variant="body2" sx={{ opacity: 0.7 }} mr={'0.2rem'}>
                            Powered by
                        </Typography>
                        <Typography variant="body2" mr={'0.2rem'}>
                            <a href={'https://www.siteappcreators.com'} target="_blank">SiteApp Creators</a>
                        </Typography>
                    </Grid>
                    <Grid size={3} justifyContent={"left"} >
                    </Grid>
                </Grid>
            </Box>
        </Box>
    );
}