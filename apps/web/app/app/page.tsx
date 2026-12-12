import type { Metadata } from "next";
import { GlobalHeader } from "../../components/global-header";
import { withPublicBasePath } from "../../lib/public-path";
import { androidQaRelease } from "../../lib/native-download";

export const metadata: Metadata = {
  title: "Last ned Fysen",
  description: "Fysen for Android, iPhone og iPad. Se tilgjengelige testversjoner og bruk nettappen.",
};

export default function DownloadPage() {
  return (
    <div className="aboutPage">
      <GlobalHeader />
      <main className="aboutMain" lang="nb">
        <p className="aboutEyebrow">Fysen Mobile</p>
        <h1>Last ned Fysen</h1>
        <p className="aboutLead">Søk etter retter, utforsk Matlyst og matleksikonet, finn restauranter på kartet og ta med deg matfavorittene dine.</p>
        <section className="aboutSection" aria-labelledby="android-download">
          <h2 id="android-download">Android – offentlig testversjon</h2>
          <p>Versjon {androidQaRelease.version} · {androidQaRelease.date}. En egen Android-app, ikke en snarvei til nettsiden.</p>
          <p><a className="minMatPrimary" href={androidQaRelease.apkUrl}>Last ned Fysen for Android (.apk)</a></p>
          <p>Dette er en utviklersignert testversjon, ikke en Google Play-utgivelse. Last bare ned fra den offisielle GitHub-utgivelsen. Android kan be om tillatelse til å installere appen fra nettleseren eller filbehandleren. Ikke slå av sikkerhetskontroller; avbryt dersom telefonen varsler om et konkret sikkerhetsproblem.</p>
          <p><a href={androidQaRelease.releaseUrl}>Se utgivelsen og kildeversjonen på GitHub</a>. Nettforbindelse kreves for menydata, søk og kart.</p>
        </section>
        <section className="aboutSection" aria-labelledby="ios-download">
          <h2 id="ios-download">iPhone og iPad</h2>
          <p>Den native iOS-appen er bygget og simulatortestet. Apple-signering og TestFlight-distribusjon gjenstår. Det finnes foreløpig ingen installerbar iOS-utgave.</p>
          <p><a className="minMatPrimary" href={withPublicBasePath("/")}>Bruk Fysen i nettleseren</a></p>
          <p>På iPhone og iPad kan du åpne Fysen i Safari, velge Del og Legg til på Hjem-skjermen. Dette åpner nettappen, ikke den native iOS-appen.</p>
        </section>
        <section className="aboutSection" aria-labelledby="download-data">
          <h2 id="download-data">Favoritter og matdagbok</h2>
          <p>Android-testappen lagrer disse lokalt på enheten. De synkroniseres ikke med nettappen. Menyarkivet viser dokumenterte observasjoner; en arkivert pris er ikke nødvendigvis dagens pris.</p>
        </section>
        <a className="aboutHomeLink" href={withPublicBasePath("/")}>Tilbake til Fysen</a>
      </main>
    </div>
  );
}
