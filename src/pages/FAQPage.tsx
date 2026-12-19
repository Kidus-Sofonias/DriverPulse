import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const faqs = [
  ["What does Drive Pulse measure?", "The mobile app can collect GPS, accelerometer, and gyroscope signals during a trip. The backend uses those signals to derive driving events and trip results."],
  ["Does the app need extra hardware?", "No extra sensor hardware is required. The app uses the sensors already present in a compatible smartphone."],
  ["How is a trip scored?", "The scoring pipeline combines rule-based event detection and a 0–100 safety score. Optional machine-learning risk estimates can add context when enabled."],
  ["What if the connection drops?", "The mobile app keeps a durable on-device upload queue so sensor batches can retry when network access returns."],
  ["Who can use fleet administration?", "Fleet tools are limited to accounts that already have the admin role. Standard registration creates driver accounts."],
  ["Can a company keep its own driver logins?", "Yes. The Partner API is designed for a company’s server to share compact trip summaries using a company-specific API key. Driver passwords do not need to migrate."],
  ["Which languages are supported?", "The app supports English, Amharic, and Oromo."],
  ["How do I install the Android app?", "Download the APK to your Android phone, open the downloaded file, and follow Android’s install prompt. The download page has the current version and step-by-step instructions."],
  ["How is trip and location data used?", "Location and phone motion signals support trip routes, event detection, scores, and explanations. See the privacy overview for the current data flow and contact details for account requests."],
];

export function FAQPage() {
  return <main className="faq-page"><div className="faq-intro"><span className="section-index">[ QUICK ANSWERS ]</span><h1>GOOD<br/><i>QUESTIONS.</i></h1><p>Clear answers about the app, fleet tools, and trip results.</p></div><div className="faq-list">{faqs.map(([question,answer],i)=><details key={question}><summary><span>{String(i+1).padStart(2,"0")}</span><b>{question}</b><i>+</i></summary><p>{answer}</p></details>)}<Link to="/system" className="faq-link">READ THE SYSTEM GUIDE <ArrowUpRight size={16}/></Link><Link to="/privacy" className="faq-link">PRIVACY AND DATA OVERVIEW <ArrowUpRight size={16}/></Link><Link to="/download#release" className="faq-link">CURRENT APP RELEASE <ArrowUpRight size={16}/></Link></div></main>;
}
