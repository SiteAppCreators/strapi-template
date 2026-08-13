import { Grid, Typography } from "@mui/material";
import styles from "./page.module.css";
import ConstructionIcon from '@mui/icons-material/Construction';

export const metadata = {
  title: 'Replace with title',
  description: 'Replace with description',
}

export default function Privacybeleid() {
  return (
    <Grid className={styles.page} p={10} px={{ xs: 2, md: 10 }} pt={{ xs: 2, md: 10}}>
      <h1>Privacyverklaring</h1>
      <p>xxx, gevestigd aan xxx, is verantwoordelijk voor de verwerking van persoonsgegevens zoals weergegeven in deze privacyverklaring.</p>
      <h2>Contactgegevens</h2>
      <p>https://www.example.be/<br />xxx<br />3244444444</p>
      <h2>Persoonsgegevens die wij verwerken</h2>
      <p>xxx verwerkt je persoonsgegevens doordat je gebruik maakt van onze diensten en/of omdat je deze gegevens zelf aan ons verstrekt.</p>
      <p>Hieronder vind je een overzicht van de persoonsgegevens die wij verwerken:<br />
        - Voor- en achternaam<br />
        - Telefoonnummer<br />
        - E-mailadres<br />
        - Gegevens over jouw activiteiten op onze website</p>
      <h2>Bijzondere en/of gevoelige persoonsgegevens</h2>
      <p>Onze website en/of dienst heeft niet de intentie gegevens te verzamelen over websitebezoekers die jonger zijn dan 16 jaar. Tenzij ze toestemming hebben van ouders of voogd. We kunnen echter niet controleren of een bezoeker ouder dan 16 is. Wij raden ouders dan ook aan betrokken te zijn bij de online activiteiten van hun kinderen, om zo te voorkomen dat er gegevens over kinderen verzameld worden zonder ouderlijke toestemming. Als je er van overtuigd bent dat wij zonder die toestemming persoonlijke gegevens hebben verzameld over een minderjarige, neem dan contact met ons op via example@gmail.com, dan verwijderen wij deze informatie.</p>
      <h2>Doeleinden van verwerking</h2>
      <p>- Je te kunnen bellen of e-mailen indien dit nodig is om onze dienstverlening uit te kunnen voeren<br />
        - xxx analyseert jouw gedrag op de website om daarmee de website te verbeteren en het aanbod van producten en diensten af te stemmen op jouw voorkeuren.</p>
      <h2>Bewaartermijn persoonsgegevens</h2>
      <p>xxx bewaart je persoonsgegevens niet langer dan strikt nodig is om de doelen te realiseren waarvoor je gegevens worden verzameld. Wij hanteren de volgende bewaartermijnen voor de volgende (categorieën) van persoonsgegevens:</p>
      <p>365 dagen</p>
      <h2>Delen met derden</h2>
      <p>xxx verstrekt uitsluitend aan derden en alleen als dit nodig is voor de uitvoering van onze overeenkomst met jou of om te voldoen aan een wettelijke verplichting.</p>
      <h2>Cookies</h2>
      <p>xxx gebruikt geen cookies of vergelijkbare technieken.</p>
      <h2>Gegevens inzien, aanpassen of verwijderen</h2>
      <p>Je hebt het recht om je persoonsgegevens in te zien, te corrigeren of te verwijderen. Daarnaast heb je het recht om je eventuele toestemming voor de gegevensverwerking in te trekken of bezwaar te maken tegen de verwerking van jouw persoonsgegevens door xxx en heb je het recht op gegevensoverdraagbaarheid. Dat betekent dat je bij ons een verzoek kan indienen om de persoonsgegevens die wij van jou beschikken in een computerbestand naar jou of een ander, door jou genoemde organisatie, te sturen.</p>
      <p>Je kunt een verzoek tot inzage, correctie, verwijdering, gegevensoverdraging van je persoonsgegevens of verzoek tot intrekking van je toestemming of bezwaar op de verwerking van jouw persoonsgegevens sturen naar example@gmail.com.</p>
      <p>Om er zeker van te zijn dat het verzoek tot inzage door jou is gedaan, vragen wij jou een kopie van je identiteitsbewijs met het verzoek mee te sturen. Maak in deze kopie je pasfoto, MRZ (machine readable zone, de strook met nummers onderaan het paspoort), paspoortnummer en Burgerservicenummer (BSN) zwart. Dit ter bescherming van je privacy. We reageren zo snel mogelijk, maar binnen vier weken, op jouw verzoek .</p>
      <p>xxx wil je er tevens op wijzen dat je de mogelijkheid hebt om een klacht in te dienen bij de nationale toezichthouder, de Autoriteit Persoonsgegevens. Dat kan via de volgende link: https://autoriteitpersoonsgegevens.nl/nl/contact-met-de-autoriteit-persoonsgegevens/tip-ons</p>
      <h2>Beveiliging van persoonsgegevens</h2>
      <p>xxx neemt de bescherming van jouw gegevens serieus en neemt passende maatregelen om misbruik, verlies, onbevoegde toegang, ongewenste openbaarmaking en ongeoorloofde wijziging tegen te gaan. Als jij het idee hebt dat jouw gegevens toch niet goed beveiligd zijn of er aanwijzingen zijn van misbruik, neem dan contact op met onze klantenservice of via example@gmail.com</p>
    </Grid>
  );
}