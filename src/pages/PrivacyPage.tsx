import { Link } from "react-router-dom";

export function PrivacyPage() {
  return (
    <main className="privacy-page">
      <header className="privacy-intro">
        <span className="section-index">[ DATA / PLAIN LANGUAGE ]</span>
        <h1>YOUR TRIP DATA.<br/><i>WHAT IT DOES.</i></h1>
        <p>This overview describes the data flows visible in the current Drive Pulse app. Contact the team for account or data requests.</p>
      </header>
      <div className="privacy-sections">
        <section><span>01</span><div><h2>What the app collects</h2><p>During an active trip, Drive Pulse uses location and phone motion signals to form trip samples. Your driver profile can include vehicle details, years licensed, estimated driving routine, road context, and safety training. Profile questions are optional except for the vehicle category used to configure trip analysis.</p></div></section>
        <section><span>02</span><div><h2>Why it is used</h2><p>Trip samples support route history, event detection, safety scores, and trip explanations. Fleet accounts can use these details to review driver activity. Profile context is retained so future models can be evaluated against the conditions drivers actually report.</p></div></section>
        <section><span>03</span><div><h2>Model improvement is your choice</h2><p>Trip processing is needed to provide your own route history and safety results. Separately, you can opt in to allow trip records and optional driving context, without your account email or user ID, into future model training and evaluation datasets. This choice is optional and can be changed in your driver profile. Opting out does not stop your trip scoring.</p></div></section>
        <section><span>04</span><div><h2>When the connection is unavailable</h2><p>The app queues samples on the device and retries uploads when connectivity returns. Uploaded information is sent to the backend configured for the app.</p></div></section>
        <section><span>05</span><div><h2>Who can see fleet information</h2><p>Fleet administration is limited to accounts with an admin role. Partner API data is scoped to the organization associated with its company key.</p></div></section>
        <section><span>06</span><div><h2>Questions or data requests</h2><p>For questions about your account or to request access or deletion, contact <a href="mailto:sofoniaskidus@gmail.com">sofoniaskidus@gmail.com</a>. Include the account email so the team can identify the request.</p></div></section>
      </div>
      <p className="privacy-footnote">This product overview is not a complete legal privacy notice. <Link to="/faq">Read common product questions</Link> or <Link to="/download">return to downloads</Link>.</p>
    </main>
  );
}
