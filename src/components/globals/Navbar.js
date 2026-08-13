'use client';

import React, { useEffect, useState } from "react";
import { AppBar, Box, Grid, Toolbar, Button, IconButton, styled, Badge, Drawer, Slide, useScrollTrigger, Typography } from "@mui/material";
import theme from "../../app/theme";
import Image from "next/image";
import Link from "next/link";
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import { KeyboardReturnTwoTone, Phone } from "@mui/icons-material";
import { usePathname, useRouter } from "next/navigation";
import PropTypes from 'prop-types';

// CustomLink for handling active route
const CustomLink = styled(({ link, currentPath, ...props }) => <Link {...props} />)(
    ({ link, currentPath }) => ({
        fontWeight: (currentPath === link) ? 'bolder' : '',
        fontFamily: `${theme.typography.fontFamily}`,
        fontSize: '0.9rem',
        '&:hover': {
            fontWeight: 600,
        }
    })
);

const MobileLink = styled(({ link, currentPath, ...props }) => <Link {...props} />)(
    ({ link, currentPath }) => ({
        fontWeight: (currentPath === link) ? 'bolder' : '',
        fontFamily: `${theme.typography.fontFamily}`,
        fontSize: '0.95rem',
        '&:hover': {
            fontWeight: 500,
        }
    })
);

function HideOnScroll(props) {
    const { children, window } = props;
    // Note that you normally won't need to set the window ref as useScrollTrigger
    // will default to window.
    // This is only being set here because the demo is in an iframe.
    const trigger = useScrollTrigger({
        target: window ? window() : undefined,
    });

    return (
        <Slide appear={false} direction="down" in={!trigger}>
            {children ?? <div />}
        </Slide>
    );
}

export default function Navbar(props) {
    const pathname = usePathname()
    const router = useRouter()

    const [open, setOpen] = useState(false)

    const count = 0

    function toggleDrawer(newOpen) {
        setOpen(newOpen)
    }

    const navLinks = [
        {
            'route': '/',
            'title': 'Home'
        },
        {
            'route': '/aanbod',
            'title': 'Ons Aanbod'
        },
        {
            'route': '/over-ons',
            'title': 'Over Ons'
        }
    ];

    return (
        <Grid sx={{ flexGrow: 1, mb: 8 }}>
            {/* <HideOnScroll {...props}> */}
            <AppBar sx={{ backgroundColor: theme.palette.navbar.main, color: theme.palette.text.main }} elevation={0}>
                <Toolbar sx={{
                    height: 100,
                    ml: {
                        'lg': theme.spacing(2)
                    },
                    mr: {
                        'lg': theme.spacing(2)
                    },
                    display: 'flex',
                    justifyContent: 'space-between'
                }}>
                    <Grid container direction={'row'} alignItems={'center'} spacing={10}>
                        <Grid size={4}>
                            <Box
                                sx={{
                                    width: { xs: 170, xl: 200 },
                                    height: { xs: 45, xl: 60 },
                                    position: 'relative',
                                    cursor: 'pointer',
                                }}>
                                <Image
                                    src="/logo.svg"
                                    alt="Transparent logo van xxx"
                                    fill
                                    priority
                                    quality={75}
                                    onClick={() => router.push('/')}
                                    style={{
                                        cursor: 'pointer',
                                        objectFit: 'contain'
                                    }}
                                />
                            </Box>
                        </Grid>
                        {/* Center: Navigation Buttons */}
                        <Grid sx={{ display: { xs: 'none', xl: "flex" }, gap: 5 }}>
                            {navLinks.map((link, index) => (
                                <CustomLink key={index} link={link.route} currentPath={pathname} href={link.route}>
                                    {link.title}
                                </CustomLink>
                            ))}
                        </Grid>
                    </Grid>

                    {/* Right: Icons */}
                    <Grid sx={{ display: "flex" }}>
                        <Box sx={{ display: { xs: 'none', xl: 'inherit' } }} gap={3}>
                            <Button href="/contact">
                                <Typography fontSize={'0.9rem'} color={theme.palette.background.main}>
                                    Contacteer Ons
                                </Typography>
                            </Button>
                            <Button href="tel:+324444444" sx={{
                                backgroundColor: 'transparent', border: `solid 1px ${theme.palette.text.main}`, transition: 'all 0.4s ease',
                                '&:hover': {
                                    backgroundColor: '#25354F'
                                },
                                gap: 1
                            }}>
                                <Phone sx={{ color: theme.palette.text.main }} />
                                <Typography fontSize={'0.9rem'} color={theme.palette.text.main}>
                                   +32 444 44 44
                                </Typography>
                            </Button>
                        </Box>
                        {
                            <Box display={{ xs: 'inherit', xl: 'none' }} gap={2}>
                                <IconButton href="tel:+324444444">
                                    <Phone sx={{ fontSize: '1.5rem', color: theme.palette.text.main }} />
                                </IconButton>
                                <IconButton onClick={() => toggleDrawer(true)}>
                                    <MenuRoundedIcon sx={{ fontSize: '1.8rem', color: theme.palette.text.main }} />
                                </IconButton>
                                <Drawer anchor="right" open={open} onClose={() => toggleDrawer(false)} sx={{ textAlign: 'center' }} slotProps={{ paper: { sx: { padding: 2, pt: 3, backgroundColor: theme.palette.background.main, color: theme.palette.text.main } } }}>
                                    {navLinks.map((link, index) => (
                                        <Box key={index} m={1.5}>
                                            <MobileLink key={index} link={link.route} currentPath={pathname} href={link.route} onClick={() => setOpen(false)}>
                                                {link.title}
                                            </MobileLink>
                                        </Box>
                                    ))}
                                    <Box m={1.5}>
                                        <MobileLink link={'/contact'} currentPath={pathname} href={'/contact'} onClick={() => setOpen(false)}>
                                            Contact
                                        </MobileLink>
                                    </Box>
                                </Drawer>
                            </Box>
                        }
                    </Grid>
                </Toolbar>
            </AppBar>
            {/* </HideOnScroll> */}
        </Grid>
    );
}