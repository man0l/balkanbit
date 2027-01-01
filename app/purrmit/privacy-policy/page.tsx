import type { Metadata } from "next";
import { B, LegalPage, List, MailLink, OutLink, Section } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Purrmit — Privacy Policy | BalkanBit",
  description:
    "Privacy policy for the Purrmit allergy diary for iPhone: your diary stays on your iPhone, with no account, no server, no ads and no tracking.",
};

export default function PurrmitPrivacyPolicy() {
  return (
    <LegalPage
      tag="Legal"
      title="Privacy Policy"
      path="/purrmit/privacy-policy"
      intro="Effective date: January 1, 2027 · Applies to the Purrmit app for iPhone (com.balkanbit.purrmit), on the App Store and in TestFlight"
    >
      <Section title="1. Who we are">
        <p>
          Purrmit (&ldquo;the App&rdquo;) is published by &ldquo;Pazaruvai Umno&rdquo; EOOD
          (&ldquo;ПАЗАРУВАЙ УМНО&rdquo; ЕООД), a company registered in the Republic of Bulgaria with
          Unified Identification Code (UIC/ЕИК) 206373314 and registered address at Sofia 1343,
          Lyulin 2, bl. 235, vh. V, et. 2, ap. 81, Republic of Bulgaria (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;). Where we process personal data, we are the Data Controller under the EU
          General Data Protection Regulation (GDPR) and the Bulgarian Personal Data Protection Act. The
          App is developed and operated through the BalkanBit venture studio.
        </p>
        <p>
          Questions about this policy or your data:{" "}<MailLink />.
        </p>
      </Section>

      <Section title="2. The short version">
        <List>
          <li>
            Your diary stays{" "}<B>on your iPhone</B>. We have no server for it and can&rsquo;t see it.
          </li>
          <li>
            There is{" "}<B>no account and no sign-in</B>.
          </li>
          <li>
            There are{" "}<B>no ads, no analytics and no tracking</B>, and the App contains no code from
            advertising or analytics companies.
          </li>
          <li>Apple handles payments. We never get your name or card details from them.</li>
        </List>
      </Section>

      <Section title="3. What the App keeps on your iPhone">
        <p>The App saves what you enter:</p>
        <List>
          <li>the names you give the guard and the cat, and the cat&rsquo;s colour;</li>
          <li>your treatment type, how often you take it, and the date of your next dose;</li>
          <li>
            each dose you log, with the arm, the reaction, the size of the bump, other effects, whether
            you took allergy medicine, and your notes;
          </li>
          <li>your symptoms and weekly scores;</li>
          <li>your reminder settings.</li>
        </List>
        <p>
          Some of this is information about your health. It is stored only on your iPhone, and the App
          doesn&rsquo;t send it to us or to anyone else.
        </p>
        <p>
          <B>iPhone backups.</B>{" "}If you back up your iPhone to iCloud or to a computer, Apple includes
          the diary in that backup. We have no access to it.
        </p>
        <p>
          <B>Reminders</B>{" "}are created by your iPhone itself and aren&rsquo;t sent from a server. Their
          text doesn&rsquo;t mention your health, because it can appear on the lock screen.
        </p>
      </Section>

      <Section title="4. Reports you share">
        <p>
          The App can turn your diary into a PDF for your allergist. It is made on your iPhone and leaves
          it only if you share it. From then on, the person or service you send it to is responsible for
          that copy.
        </p>
      </Section>

      <Section title="5. Subscriptions">
        <p>
          Apple sells the subscription and processes the payment. The App asks Apple whether a
          subscription is active, and that check takes place between your iPhone and Apple. We receive
          sales reports from Apple that don&rsquo;t name buyers. See{" "}
          <OutLink href="https://www.apple.com/legal/privacy/">Apple&rsquo;s privacy policy</OutLink>.
        </p>
      </Section>

      <Section title="6. What can reach us">
        <List>
          <li>
            <B>Email.</B>{" "}If you write to us, we receive your address and what you send. Please
            don&rsquo;t include health details unless we need them to help you.
          </li>
          <li>
            <B>Crash reports.</B>{" "}If you agreed in your iPhone&rsquo;s settings to share analytics with
            app developers, Apple gives us crash reports. They don&rsquo;t identify you and don&rsquo;t
            contain your diary.
          </li>
          <li>
            <B>TestFlight.</B>{" "}If you test the App before release, Apple shares with us the name and
            email address you were invited with, your device model and iOS version, how often you use the
            test version, crash reports, and any feedback or screenshots you send.
          </li>
        </List>
      </Section>

      <Section title="7. Why we may use this data">
        <List>
          <li>
            <B>Performance of a contract (Art. 6(1)(b) GDPR)</B>: to answer you about a subscription.
          </li>
          <li>
            <B>Legitimate interest (Art. 6(1)(f) GDPR)</B>: to answer other messages. You can object to
            this at any time by writing to{" "}<MailLink />.
          </li>
          <li>
            <B>Consent (Art. 6(1)(a) GDPR)</B>: for crash reports and TestFlight data. You can withdraw
            it in your iPhone&rsquo;s settings or by leaving the test.
          </li>
          <li>
            <B>Explicit consent (Art. 9(2)(a) GDPR)</B>: for health details, if you choose to send us any
            in an email. You can withdraw it by asking us to delete the email.
          </li>
          <li>
            <B>Legal obligation (Art. 6(1)(c) GDPR)</B>: to keep the sales records that tax and
            accounting law requires.
          </li>
        </List>
        <p>
          We don&rsquo;t sell your data, and we make no automated decisions about you that have legal or
          similarly significant effects.
        </p>
      </Section>

      <Section title="8. Who else receives it">
        <p>
          Nobody receives your diary from us, because we don&rsquo;t have it. Emails are stored by our
          email provider, which works for us and may process data outside the European Economic Area. Such
          transfers rely on the European Commission&rsquo;s Standard Contractual Clauses or on an adequacy
          decision, including the EU–US Data Privacy Framework where it applies.
        </p>
      </Section>

      <Section title="9. How long data is kept">
        <List>
          <li>
            <B>On your iPhone:</B>{" "}until you delete it.{" "}<em>Settings</em>, then{" "}
            <em>Delete everything</em>, removes the whole diary. Deleting the App removes it too. Copies in
            your own backups stay until you delete those.
          </li>
          <li>
            <B>Emails and test feedback:</B>{" "}as long as we need them to help you or to fix the problem.
          </li>
          <li>
            <B>Sales records:</B>{" "}up to 10 years where Bulgarian tax and accounting law requires it.
          </li>
        </List>
      </Section>

      <Section title="10. Your rights">
        <p>Under the GDPR you can ask us to:</p>
        <List>
          <li>show you the personal data we hold about you and give you a copy;</li>
          <li>correct or delete it, or limit how it is used;</li>
          <li>stop using it where we rely on legitimate interest.</li>
        </List>
        <p>
          Write to{" "}<MailLink />{" "}and we will answer within one month. We can&rsquo;t show, correct or
          delete your diary for you, because only your iPhone has it. You can do all three in the App.
        </p>
      </Section>

      <Section title="11. Children">
        <p>
          The App isn&rsquo;t directed to children. A parent can keep a diary for a child, and it stays on
          the parent&rsquo;s iPhone like any other. We don&rsquo;t knowingly collect personal data from
          children. If you believe a child has written to us, tell us and we will delete the message.
        </p>
      </Section>

      <Section title="12. Security">
        <p>
          The diary is protected by your iPhone&rsquo;s own passcode and encryption, so please use a
          passcode. We have no accounts and no server, so there is no copy of your diary that could leak
          from us.
        </p>
      </Section>

      <Section title="13. Complaints">
        <p>
          You can complain to the data protection authority where you live, or to the Bulgarian
          Commission for Personal Data Protection:
        </p>
        <List>
          <li>Address: 2 Prof. Tsvetan Lazarov Blvd., 1592 Sofia, Bulgaria</li>
          <li>
            Email:{" "}
            <a href="mailto:kzld@cpdp.bg" className="text-accent hover:text-accent-link-hover hover:underline">
              kzld@cpdp.bg
            </a>
          </li>
          <li>
            Web:{" "}<OutLink href="https://www.cpdp.bg">www.cpdp.bg</OutLink>
          </li>
        </List>
      </Section>

      <Section title="14. Changes to this policy">
        <p>
          We will update this page when the App changes and change the date at the top. We will mention
          important changes in the App Store release notes.
        </p>
      </Section>
    </LegalPage>
  );
}
