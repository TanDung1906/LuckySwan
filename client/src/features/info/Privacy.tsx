import { Link } from "react-router";
import "./info.css";

/** Keep this page true: change it together with what the server saves. */
export function Privacy() {
  return (
    <main className="wrap info">
      <title>Privacy - LuckySwan</title>
      <h1>Privacy</h1>
      <p className="lead">We save only what the site needs to work. We do not sell it and we show no ads.</p>
      <h2>What we save</h2>
      <ul>
        <li><strong>Your account:</strong> your name, your email, your phone number if you gave one, and the certificate you chose. We never save your password itself, only a scrambled form of it.</li>
        <li><strong>Your study:</strong> the tests you take, your answers and when you gave them.</li>
        <li><strong>Your messages:</strong> what you write on the Contact page and the email for our answer.</li>
        <li><strong>A record of actions:</strong> for example when you sign in or set a new password. It helps us find problems, and we remove it after about 90 days.</li>
      </ul>
      <h2>Cookies</h2>
      <p>We use one cookie. It keeps you signed in for up to 1 day, or 30 days if you choose “Keep me signed in”. We use no cookies to follow you.</p>
      <h2>Who else is involved</h2>
      <ul>
        <li>Gmail sends our emails, so Google handles your email address and the code in them.</li>
        <li>The letters on this site come from Google Fonts, so Google can see your IP address.</li>
      </ul>
      <h2>Who can see your data</h2>
      <p>The people who run LuckySwan can see your account and your study. Other learners cannot see anything about you.</p>
      <h2>Remove your data</h2>
      <p>Write to us on the <Link to="/contact">Contact</Link> page and we remove your account with everything in it.</p>
    </main>
  );
}
