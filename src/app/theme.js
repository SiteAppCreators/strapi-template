import { alpha, createTheme } from "@mui/material";
import { Cinzel, Raleway } from "next/font/google";
import { DM_Serif_Display } from "next/font/google";

const raleway = Raleway({ weight: ['400', '700'], subsets: ['latin'] });
const serifDisplay = DM_Serif_Display({ weight: ['400'], subsets: ['latin'] });
const cinzel = Cinzel({ weight: ['400'], subsets: ['latin'] })

const bgColor = "#020202"

const textColor = "#ffffff"
const buttonHover = '#666666'

let theme = createTheme({
    palette: {
        background: {
            main: bgColor
        },
        text: {
            main: textColor
        },
        navbar: {
            main: bgColor
        },
        footer: {
            main: bgColor
        },
        primary: {
            main: "#FFFFFF",
        },
        secondary: {
            main: bgColor
        }
    },
    typography: {
        fontFamily: `${raleway.style.fontFamily}`,
        serifDisplay: {
            fontFamily: `${serifDisplay.style.fontFamily}`,
        },
        h1: {
            fontFamily: `${serifDisplay.style.fontFamily}`,
        },
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    backgroundColor: textColor,
                    color: bgColor,
                    border: 'none',
                    borderRadius: 25,
                    textTransform: "capitalize",
                    padding: '9px 20px',
                    transition: 'all 0.4s ease',
                    '&:hover': {
                        backgroundColor: buttonHover
                    }
                }
            }
        }
    },
    breakpoints: {
        values: {
            xs: 0,
            sm: 576,
            md: 768,
            lg: 992,
            xl: 1200,
            xxl: 1440
        }
    },
})

theme = createTheme(theme, {
    typography: {
        h2: {
            fontFamily: `${cinzel.style.fontFamily}`,
            fontSize: 42,
            [theme.breakpoints.down('md')]: {
                fontSize: 28
            },
            color: '#FFFFFF',
            textAlign: 'center'
        },
        h3: {
            fontFamily: `${serifDisplay.style.fontFamily}`,
            fontSize: 24,
            [theme.breakpoints.down('md')]: {
                fontSize: 18
            },
            color: textColor
        },
        body1: {
            fontFamily: `${raleway.style.fontFamily}`,
            fontSize: 18,
            [theme.breakpoints.down('md')]: {
                fontSize: 16
            },
            color: '#FFFFFF'
        },
        body2: {
            fontFamily: `${raleway.style.fontFamily}`,
            fontSize: 14,
            [theme.breakpoints.down('md')]: {
                fontSize: 14
            },
        }
    }
})

export default theme;