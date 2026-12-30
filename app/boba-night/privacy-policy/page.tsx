import type { Metadata } from "next";
import { LegalPage, List, MailLink, Section, Strong, TextLink } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Boba Night — Privacy Policy | BalkanBit",
  description:
    "Privacy policy for the Boba Night mobile game: what stays on your device, what our ad and purchase providers receive, and your choices and rights.",
};

export default function BobaNightPrivacyPolicy() {
  return (
    <LegalPage
      path="/boba-night/privacy-policy"
      tag="Legal"
      title="Privacy Policy"
      note="Effective date: December 30, 2026 · Applies to the Boba Night mobile game for iOS and Android (com.balkanbit.bobanight)"
    >
      <Section title="1. The short version">
        <List>
          <li>Boba Night has no accounts. We never ask for your name, email address or phone number.</li>
          <li>Your game progress stays on your device.</li>
          <li>
            Ads are optional: one plays only when you tap to watch it for a reward. Google AdMob
            provides them and receives device and ad data to do so.
          </li>
          <li>
            Purchases go through Apple or Google. We receive a record of what was bought, never your
            card details.
          </li>
        </List>
      </Section>

      <Section title="2. Who we are">
        <p>
          Boba Night (&ldquo;the Game&rdquo;) is published by &ldquo;Pazaruvai Umno&rdquo; EOOD
          (&ldquo;ПАЗАРУВАЙ УМНО&rdquo; ЕООД), a company registered in the Republic of Bulgaria with
          Unified Identification Code (UIC/ЕИК) 206373314, with registered address at Sofia 1343,
          Lyulin 2, bl. 235, vh. V, et. 2, ap. 81, Republic of Bulgaria (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;, &ldquo;our&rdquo;). We are the data controller under the EU General Data
          Protection Regulation (GDPR) and the Bulgarian Personal Data Protection Act. The Game is
          developed and operated through the BalkanBit venture studio.
        </p>
        <p>
          Questions about this policy or your data: <MailLink />.
        </p>
      </Section>

      <Section title="3. Data the Game uses">
        <List>
          <li>
            <Strong>Game progress</Strong>{" "}— your coins, upgrades, recipes, districts, the time you
            last played, and which purchases have been delivered. This is saved in a file on your
            device and is not sent to us. If you back up your device, the backup may include it.
          </li>
          <li>
            <Strong>Advertising data</Strong>{" "}— to offer and show ads, Google AdMob collects your IP
            address (which can indicate your approximate location), your device&rsquo;s advertising
            identifier where you and your device allow it, device and app information, how you
            interact with ads, and diagnostic information.
          </li>
          <li>
            <Strong>Purchase data</Strong>{" "}— our purchase provider, RevenueCat, creates a random
            identifier for your installation and receives the products bought, the time, price and
            currency, the store&rsquo;s transaction reference, your country, and basic device and app
            information. We have switched off its collection of advertising identifiers.
          </li>
          <li>
            <Strong>Technical data</Strong>{" "}— the Game is built with the Unity engine, which may send
            Unity basic information about the device it runs on, such as model, operating system and
            graphics hardware.
          </li>
          <li>
            <Strong>Messages you send us</Strong>{" "}— if you email support, we receive your email
            address and whatever you choose to include.
          </li>
        </List>
        <p>
          The Game does not use your camera, microphone, contacts, photos or precise location, and we
          have not added any analytics service to it.
        </p>
      </Section>

      <Section title="4. Ads and your choices">
        <p>
          Ads never interrupt play. You see one only if you tap an offer, such as doubling the coins
          you earned while away. An ad is loaded in the background beforehand so that it is ready,
          which means Google may receive the advertising data above even if you never watch one.
        </p>
        <List>
          <li>
            <Strong>Europe, the UK and other places that require it</Strong>{" "}— before requesting ads,
            the Game shows Google&rsquo;s consent form when your choice is needed. You can change
            your answer later in <em>Shop → Privacy choices</em>, which appears where this applies.
            If you refuse, ads may be less relevant or not available.
          </li>
          <li>
            <Strong>iPhone</Strong>{" "}— the Game may use your advertising identifier only if you allow
            tracking when iOS asks. You can change this in{" "}
            <em>Settings → Privacy &amp; Security → Tracking</em>.
          </li>
          <li>
            <Strong>Android</Strong>{" "}— you can delete or reset your advertising ID in your
            device&rsquo;s privacy settings, under <em>Ads</em>.
          </li>
        </List>
        <p>
          The Game plays the same whatever you choose. Google explains how it uses this data in{" "}
          <TextLink href="https://policies.google.com/technologies/partner-sites">
            How Google uses information from sites or apps that use our services
          </TextLink>
          .
        </p>
      </Section>

      <Section title="5. Why we may use this data">
        <List>
          <li>
            <Strong>To perform our contract with you (Art. 6(1)(b) GDPR)</Strong>{" "}— delivering and
            restoring what you buy.
          </li>
          <li>
            <Strong>Your consent (Art. 6(1)(a) GDPR)</Strong>{" "}— storing or reading advertising
            identifiers on your device and showing personalized ads, where consent is required. You
            can withdraw it at any time.
          </li>
          <li>
            <Strong>Our legitimate interests (Art. 6(1)(f) GDPR)</Strong>{" "}— keeping the Game working,
            preventing purchase and ad fraud, and answering your messages.
          </li>
          <li>
            <Strong>Legal obligation (Art. 6(1)(c) GDPR)</Strong>{" "}— keeping records that tax and
            accounting law requires.
          </li>
        </List>
      </Section>

      <Section title="6. Who receives it">
        <List>
          <li>
            <Strong>Google (AdMob)</Strong>{" "}— advertising, consent forms and ad measurement. Google
            and its advertising partners also use this data under{" "}
            <TextLink href="https://policies.google.com/privacy">Google&rsquo;s privacy policy</TextLink>.
          </li>
          <li>
            <Strong>RevenueCat, Inc.</Strong>{" "}— checking and recording purchases, under{" "}
            <TextLink href="https://www.revenuecat.com/privacy">RevenueCat&rsquo;s privacy policy</TextLink>.
          </li>
          <li>
            <Strong>Apple App Store and Google Play</Strong>{" "}— downloads, payments and refunds, under
            their own privacy policies.
          </li>
          <li>
            <Strong>Unity Technologies</Strong>{" "}— the game engine, under{" "}
            <TextLink href="https://unity.com/legal/privacy-policy">Unity&rsquo;s privacy policy</TextLink>.
          </li>
        </List>
        <p>
          We do not sell your data for money. Some US state laws treat sharing data for personalized
          advertising as a &ldquo;sale&rdquo; or &ldquo;sharing&rdquo;. You can limit it with the
          device settings in section 4 or by emailing us.
        </p>
        <p>
          These companies may process data outside the European Economic Area, including in the
          United States. Such transfers rely on an adequacy decision, such as the EU–US Data Privacy
          Framework, or on the European Commission&rsquo;s Standard Contractual Clauses.
        </p>
      </Section>

      <Section title="7. How long it is kept">
        <List>
          <li>
            <Strong>Game progress</Strong>{" "}— on your device until you delete the Game.{" "}
            <em>Map → Start over</em>{" "}erases your progress but keeps a record of what you bought.
          </li>
          <li>
            <Strong>Purchase records</Strong>{" "}— while the Game is offered and afterwards for as long
            as Bulgarian tax and accounting law requires, up to 10 years.
          </li>
          <li>
            <Strong>Advertising data</Strong>{" "}— for the periods set out in Google&rsquo;s privacy
            policy. We see only reports about ads, not about you.
          </li>
          <li>
            <Strong>Support emails</Strong>{" "}— for as long as needed to help you, and no longer than
            two years after our last message.
          </li>
        </List>
      </Section>

      <Section title="8. Deleting your data and other rights">
        <p>
          Deleting the Game removes your progress from your device. To have your purchase record
          deleted from RevenueCat, email <MailLink />{" "}with the date and product of a purchase, so we
          can find it: we do not know who you are. Purchases may no longer be restorable afterwards,
          and we may have to keep some records by law.
        </p>
        <p>Under the GDPR you also have the right to:</p>
        <List>
          <li>access your personal data and receive a copy in a portable format;</li>
          <li>have inaccurate data corrected and restrict or object to processing;</li>
          <li>withdraw consent at any time, without affecting earlier processing;</li>
          <li>have your data erased, subject to legal retention duties.</li>
        </List>
        <p>We answer within one month. Residents of other places may have similar rights.</p>
      </Section>

      <Section title="9. Children">
        <p>
          Boba Night is made for teenagers and adults. It is not directed at children under 13, and we
          do not knowingly collect their personal data. Where consent is needed, people under the age
          set by their country&rsquo;s law (14 in Bulgaria) need a parent or guardian to give it. If
          you believe a child has given us personal data, email us and we will delete it.
        </p>
      </Section>

      <Section title="10. Security">
        <p>
          Data sent by our providers&rsquo; software travels over encrypted connections, and your save
          file is protected by your device&rsquo;s operating system. We keep as little data as
          possible, because no system is perfectly secure.
        </p>
      </Section>

      <Section title="11. Complaints">
        <p>
          You can complain to the Bulgarian Commission for Personal Data Protection, 2 Prof. Tsvetan
          Lazarov Blvd., 1592 Sofia, Bulgaria,{" "}
          <TextLink href="https://www.cpdp.bg">www.cpdp.bg</TextLink>, or to the authority where you
          live. We would appreciate the chance to help first.
        </p>
      </Section>

      <Section title="12. Changes to this policy">
        <p>
          We may update this policy as the Game changes. The date at the top shows the current
          version, and we will announce important changes in the Game or on this page before they take
          effect.
        </p>
      </Section>
    </LegalPage>
  );
}
