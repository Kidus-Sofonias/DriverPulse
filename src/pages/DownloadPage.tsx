import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Check, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import { CinematicPhone } from "../components/marketing/DeviceShowcase";
import { Toast } from "../components/ui/Toast";

const installSteps = [
  "Download the APK on your Android phone.",
  "Open the downloaded file and allow your browser or file manager to install apps when Android asks.",
  "Review the install prompt, install Drive Pulse, then open it.",
  "Sign in or create an account, choose your vehicle, and allow location access while using the app.",
];

export function DownloadPage() {
  const [downloadStarted, setDownloadStarted] = useState(false);
  const [toastVersion, setToastVersion] = useState(0);
  const iconResetTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (iconResetTimer.current !== null) {
      window.clearTimeout(iconResetTimer.current);
    }
  }, []);

  const handleDownload = useCallback(() => {
    setDownloadStarted(true);
    setToastVersion((version) => version + 1);
    if (iconResetTimer.current !== null) {
      window.clearTimeout(iconResetTimer.current);
    }
    iconResetTimer.current = window.setTimeout(() => setDownloadStarted(false), 4500);
  }, []);

  const dismissToast = useCallback(() => setDownloadStarted(false), []);

  return (
    <main className="download-page">
      <section className="download-hero">
        <div>
          <span className="section-index">[ DOWNLOAD / ANDROID ]</span>
          <h1>YOUR NEXT<br /><i>SAFER MILE.</i></h1>
          <p>Drive Pulse turns your phone’s motion and location signals into a clear trip story.</p>
          <a className="button-acid button-large" href="/drivepulse%20sample%20collection.apk" download="drivepulse sample collection.apk" onClick={handleDownload}>
            DOWNLOAD APK {downloadStarted ? <Check size={18} aria-hidden="true" /> : <ArrowDownToLine size={18} aria-hidden="true" />}
          </a>
          <small>ANDROID APP · APK DOWNLOAD · 61.4 MiB</small>
          <p className="download-privacy-note">Trip location and motion data are used to build trip history and results. <Link to="/privacy">Read the privacy and data overview.</Link></p>
        </div>
        <CinematicPhone src="/media/trip-score-mobile.png" alt="Drive Pulse driver trip result screen" label="DRIVER APP / TRIP RESULT"/>
      </section>
      <section className="download-checks" aria-labelledby="install-title">
        <h2 id="install-title">INSTALL<br/><i>DRIVE PULSE.</i></h2>
        <div>{installSteps.map((item,i)=><div key={item}><span>0{i+1}</span><p>{item}</p><Check size={17}/></div>)}</div>
      </section>
      <section className="release-card" id="release" aria-labelledby="release-title">
        <div><span className="section-index">[ CURRENT ANDROID RELEASE ]</span><h2 id="release-title">DRIVE PULSE <i>0.2.0</i></h2><p>Android APK · 61.4 MiB · Current app version, built December 19, 2026.</p>
          <h3>Included in this build</h3><ul><li>Driver trip tracking, vehicle setup, history, and score explanations.</li><li>Fleet review, driver oversight, and trip route review for admin accounts.</li><li>English, Amharic, and Oromo language options.</li></ul>
          <h3>Known limitations</h3><p>Android APK distribution only. The app configuration does not publish a minimum Android version. Background location is enabled for trip detection, subject to Android permissions and battery restrictions.</p>
        </div>
        <a className="button-acid" href="/drivepulse%20sample%20collection.apk" download="drivepulse sample collection.apk" onClick={handleDownload}>
          DOWNLOAD 0.2.0 {downloadStarted ? <Check size={16} aria-hidden="true" /> : <ArrowDownToLine size={16} aria-hidden="true" />}
        </a>
      </section>
      <section className="download-bottom"><Smartphone size={28}/><p>Want to understand the app first?</p><Link className="learn-more-link" to="/driver">LEARN MORE: DRIVER EXPERIENCE <ArrowUpRight size={15}/></Link></section>
      <Toast
        key={toastVersion}
        visible={downloadStarted}
        message="Download requested. Check your browser’s downloads if it doesn’t appear."
        onClose={dismissToast}
      />
    </main>
  );
}
