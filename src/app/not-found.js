import { Button, Grid, Typography } from "@mui/material"
import theme from "./theme"

export default function NotFound() {
    return (
        <Grid 
        container 
        justifyContent={'center'} 
        alignItems={'center'} 
        sx={{ backgroundColor: theme.palette.background.main, p: { xs: 2, md: 10 } }} 
        height={'80vh'} 
        textAlign={'center'} 
        direction={'column'}
        spacing={3}
        >
            <Grid size={12}>
                <Typography variant="h1">
                    ...Oops
                </Typography>
            </Grid>
            <Grid>
                <Typography variant="h3">
                    Deze pagina werd niet gevonden
                </Typography>
            </Grid>
            <Grid>
                <Button href="/">
                    Ga naar de homepagina
                </Button>
            </Grid>
        </Grid>
    )
}