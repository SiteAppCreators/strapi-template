import { Grid, Typography } from "@mui/material";
import styles from "./page.module.css";
import ConstructionIcon from '@mui/icons-material/Construction';

export const metadata = {
  title: 'Replace with title',
  description: 'Replace with description',
}

export default function AlgemeneVoorwaarden() {
  return (
    <Grid className={styles.page} p={10} px={{ xs: 2, md: 10 }} pt={{ xs: 2, md: 10 }}>
      <h1>Algemene Voorwaarden</h1>
      <p>Laatst bijgewerkt: 13 juni 2025<br />
        Lees deze algemene voorwaarden zorgvuldig door voordat u gebruik maakt van onze dienst.</p>
      <h2>Uitleg en Definities</h2>
      <h3>Uitleg</h3>
      <p>Woorden waarvan de eerste letter met een hoofdletter is geschreven hebben betekenissen zoals hieronder gedefinieerd. De volgende definities hebben dezelfde betekenis, ongeacht of ze in enkelvoud of meervoud voorkomen.</p>

      <h3>Definities</h3>
      <p>Voor de toepassing van deze Algemene Voorwaarden:</p>
      <ul>
        <li><strong>Gelieerde onderneming</strong>: een entiteit die een andere entiteit controleert, door wordt gecontroleerd of onder gezamenlijke controle staat. "Controle" betekent eigendom van 50% of meer van de aandelen of stemgerechtigde belangen.</li>
        <li><strong>Land</strong>: België</li>
        <li><strong>Bedrijf</strong>: verwijst naar xxx, xxx, xxx.</li>
        <li><strong>Apparaat</strong>: elk apparaat dat toegang heeft tot de Dienst zoals een computer, telefoon of tablet.</li> {/* adress */}
        <li><strong>Dienst</strong>: verwijst naar de Website.</li>
        <li><strong>Algemene Voorwaarden</strong>: deze overeenkomst tussen U en het Bedrijf. Deze is gegenereerd via de <a href="https://www.termsfeed.com/terms-conditions-generator/" target="_blank">Terms and Conditions Generator</a>.</li>
        <li><strong>Sociale Media van Derden</strong>: elke inhoud of dienst van derden die getoond of beschikbaar is via de Dienst.</li>
        <li><strong>Website</strong>: verwijst naar xxx, bereikbaar op <a href="https://www.example.be/" target="_blank">https://www.example.be/</a></li>
        <li><strong>U</strong>: de persoon of organisatie die gebruik maakt van de Dienst.</li>
      </ul>

      <h2>Erkenning</h2>
      <p>Deze voorwaarden bepalen de relatie tussen U en het Bedrijf. Door gebruik te maken van de Dienst gaat U akkoord met deze voorwaarden.<br />
        Indien U het hier niet mee eens bent, verzoeken wij u de Dienst niet te gebruiken. U bevestigt ook dat u ouder bent dan 18 jaar.<br />
        Gebruik van de Dienst valt ook onder ons Privacybeleid. Lees dit zorgvuldig door.</p>

      <h2>Links naar andere websites</h2>
      <p>Onze dienst kan links bevatten naar externe websites. Wij hebben geen controle over de inhoud of het beleid van deze websites en zijn daar niet verantwoordelijk voor.</p>

      <h2>Beëindiging</h2>
      <p>Wij kunnen uw toegang onmiddellijk beëindigen indien u deze voorwaarden schendt.</p>

      <h2>Beperking van aansprakelijkheid</h2>
      <p>Onze aansprakelijkheid is beperkt tot het bedrag dat u heeft betaald of $100 indien u niets heeft gekocht via de Dienst.<br />
        In geen geval zijn wij aansprakelijk voor gevolgschade of indirecte schade.</p>

      <h2>"AS IS" en "AS AVAILABLE" Disclaimer</h2>
      <p>De Dienst wordt geleverd "zoals deze is" zonder enige garantie van werking of foutloosheid. Gebruik is op eigen risico.</p>

      <h2>Toepasselijk recht</h2>
      <p>Deze voorwaarden vallen onder het Belgisch recht, met uitsluiting van conflictenrechtregels.</p>

      <h2>Geschillenbeslechting</h2>
      <p>Indien er een geschil is, stemt u ermee in eerst contact met ons op te nemen om het informeel op te lossen.</p>

      <h2>Voor EU-gebruikers</h2>
      <p>EU-consumenten behouden hun rechten onder de nationale wetgeving van hun woonland.</p>

      <h2>Onafdwingbaarheid en Afstand</h2>
      <h3>Onafdwingbaarheid</h3>
      <p>Indien een bepaling ongeldig blijkt, blijven de overige bepalingen geldig.</p>
      <h3>Afstand</h3>
      <p>Het niet afdwingen van een recht betekent geen afstand van dat recht in de toekomst.</p>

      <h2>Wijzigingen</h2>
      <p>Wij kunnen deze voorwaarden wijzigen. Bij ingrijpende wijzigingen zullen wij vooraf een melding doen.</p>

      <h2>Contact</h2>
      <p>Voor vragen kunt u terecht bij: <a href="mailto:example@gmail.com" target="_blank">example@gmail.com</a></p>
    </Grid>
  );
}
