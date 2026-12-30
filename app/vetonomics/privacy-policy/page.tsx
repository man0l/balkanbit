import type { Metadata } from "next";
import { B, LegalPage, List, MailLink, OutLink, Section } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Vetonomics — Privacy Policy | BalkanBit",
  description:
    "Privacy policy for the Vetonomics iPhone game: what stays on your device, what our purchase and video partners receive, and your rights under the GDPR.",
};

export default function VetonomicsPrivacyPolicy() {
  return (
    <LegalPage
      tag="Legal"
      title="Privacy Policy"
      path="/vetonomics/privacy-policy"
      intro="Effective date: December 30, 2026 · Applies to the Vetonomics game for iPhone (com.balkanbit.vetclinic), on the App Store and in TestFlight"
    >
      <Section title="1. Who we are">
        <p>
          Vetonomics (&ldquo;the Game&rdquo;) is published by &ldquo;Pazaruvai Umno&rdquo; EOOD
          (&ldquo;ПАЗАРУВАЙ УМНО&rdquo; ЕООД), a company registered in the Republic of Bulgaria with
          Unified Identification Code (UIC/ЕИК) 206373314 and registered address at Sofia 1343,
          Lyulin 2, bl. 235, vh. V, et. 2, ap. 81, Republic of Bulgaria (&ldquo;we&rdquo;,
          &ldquo;us&rdquo;). We are the Data Controller under the EU General Data Protection
          Regulation (GDPR) and the Bulgarian Personal Data Protection Act. The Game is developed and
          operated through the BalkanBit venture studio.
        </p>
        <p>
          Questions about this policy or your data:{" "}<MailLink />.
        </p>
      </Section>

      <Section title="2. The short version">
        <List>
          <li>
            The Game has{" "}<B>no account and no sign-in</B>. It never asks for your name, email address,
            phone number, contacts, photos or precise location.
          </li>
          <li>
            Your clinic is saved{" "}<B>on your iPhone and in your own iCloud</B>. We can&rsquo;t see it.
          </li>
          <li>
            Apple handles payments. Our purchase partner knows you only as a{" "}<B>random ID</B>.
          </li>
          <li>
            Videos are optional and shown by Unity. The Game{" "}<B>doesn&rsquo;t ask to track you</B>{" "}and
            tells Unity not to use your data for personalised ads and not to sell it.
          </li>
        </List>
      </Section>

      <Section title="3. What stays with you">
        <List>
          <li>
            <B>Your progress and settings</B>{" "}are stored on your iPhone.
          </li>
          <li>
            <B>A copy of your clinic and of what you bought</B>, including unused skips, is stored in
            your own iCloud if iCloud is on. It lets you continue on a new iPhone. Apple stores it
            under its own privacy policy, and we have no access to it.
          </li>
        </List>
      </Section>

      <Section title="4. Purchases">
        <p>
          If you buy something, Apple processes the payment. We never receive your card details, your
          name or your Apple Account email.
        </p>
        <p>
          We use{" "}<B>RevenueCat, Inc.</B>{" "}(USA) to check purchases with Apple and to restore them. The
          Game connects to RevenueCat when it loads the shop, even if you never buy anything.
          RevenueCat receives:
        </p>
        <List>
          <li>a random ID that it creates for your copy of the Game;</li>
          <li>your purchase history in the Game: product, date, price and Apple&rsquo;s receipt;</li>
          <li>
            basic technical information: device type, iOS and Game version, language or store country,
            and the time of the last connection. Your IP address is used to work out the country.
          </li>
        </List>
        <p>
          RevenueCat processes this for us, as our processor. We have turned off the collection of
          device and advertising identifiers in RevenueCat. See{" "}
          <OutLink href="https://www.revenuecat.com/privacy">RevenueCat&rsquo;s privacy policy</OutLink>.
        </p>
      </Section>

      <Section title="5. Optional videos">
        <p>
          The Game can offer a short video in return for a bonus. A video plays only if you choose it.
          Videos come from{" "}<B>Unity LevelPlay and Unity Ads</B>, services of Unity Technologies SF
          (USA) and its group companies. The ad system starts when the Game first has a video to offer
          you, usually from the third month of your career. If you own the No Ads Pass, it never
          starts.
        </p>
        <p>When the ad system runs, Unity receives or collects:</p>
        <List>
          <li>your IP address and the approximate location it points to, at country level;</li>
          <li>
            device information such as model, iOS version, language, screen size and connection type;
          </li>
          <li>identifiers for your device or your copy of the Game;</li>
          <li>which videos were shown and how you interacted with them;</li>
          <li>performance and diagnostic information about the ads.</li>
        </List>
        <p>
          <B>No tracking across apps.</B>{" "}The Game doesn&rsquo;t show Apple&rsquo;s tracking question,
          so iOS doesn&rsquo;t give Unity your advertising identifier. Before the ad system starts, the
          Game tells it that you have not agreed to personalised ads and that your data must not be
          sold or shared. Videos can therefore be less relevant to you.
        </p>
        <p>
          Unity also uses this data under its own policy, for example to measure ads and prevent fraud.
          Read{" "}
          <OutLink href="https://unity.com/legal/game-player-and-app-user-privacy-policy">
            Unity&rsquo;s privacy policy for players
          </OutLink>{" "}
          and{" "}
          <OutLink href="https://docs.unity.com/en-us/grow/ads/privacy/apple-privacy-survey">
            its list of the data Unity Ads collects
          </OutLink>
          . If you open an advertised app or website, that company&rsquo;s own policy applies.
        </p>
      </Section>

      <Section title="6. Other technical data">
        <List>
          <li>
            <B>Game engine.</B>{" "}The Game is made with Unity, whose engine may send Unity basic hardware
            information, such as the device model and iOS version, when the Game first starts.
          </li>
          <li>
            <B>Crash reports.</B>{" "}If you agreed in your iPhone&rsquo;s settings to share analytics with
            app developers, Apple gives us crash reports. They don&rsquo;t identify you.
          </li>
          <li>
            <B>TestFlight.</B>{" "}If you test the Game before release, Apple shares with us the name and
            email address you were invited with, your device model and iOS version, how often you use
            the test version, crash reports, and any feedback or screenshots you send.
          </li>
          <li>
            <B>Email.</B>{" "}If you write to us, we receive your address and what you send.
          </li>
        </List>
      </Section>

      <Section title="7. Why we may use this data">
        <List>
          <li>
            <B>Performance of a contract (Art. 6(1)(b) GDPR)</B>: to deliver and restore what you buy
            and to answer you about it.
          </li>
          <li>
            <B>Legitimate interest (Art. 6(1)(f) GDPR)</B>: to pay for a free game with optional videos
            that aren&rsquo;t personalised, to prevent fraud, to fix crashes and to answer other
            messages. You can object to this at any time by writing to{" "}<MailLink />.
          </li>
          <li>
            <B>Consent (Art. 6(1)(a) GDPR)</B>: for crash reports and TestFlight data. You can withdraw
            it in your iPhone&rsquo;s settings or by leaving the test.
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

      <Section title="8. Data outside the EU">
        <p>
          RevenueCat and Unity process data in the United States and possibly in other countries
          outside the European Economic Area. Such transfers rely on the European Commission&rsquo;s
          Standard Contractual Clauses or on an adequacy decision, including the EU–US Data Privacy
          Framework where it applies.
        </p>
      </Section>

      <Section title="9. How long data is kept">
        <List>
          <li>
            <B>On your iPhone:</B>{" "}until you delete the Game. &ldquo;Start a new career&rdquo; in
            Settings deletes your current clinic.
          </li>
          <li>
            <B>In your iCloud:</B>{" "}until a new career replaces the copy of your clinic. The record of
            what you bought stays, so that you don&rsquo;t lose it.
          </li>
          <li>
            <B>Purchase history at RevenueCat:</B>{" "}as long as we need it to restore your purchases, or
            until you ask us to delete it.
          </li>
          <li>
            <B>Sales records:</B>{" "}up to 10 years where Bulgarian tax and accounting law requires it.
            The reports we get from Apple don&rsquo;t name buyers.
          </li>
          <li>
            <B>Emails and test feedback:</B>{" "}as long as we need them to help you or to fix the problem.
          </li>
          <li>
            <B>Data held by Unity:</B>{" "}as described in Unity&rsquo;s own policy.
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
          Write to{" "}<MailLink />{" "}and we will answer within one month. We don&rsquo;t know who you are in
          the Game, so for questions about a purchase please add the{" "}<B>order number</B>{" "}from
          Apple&rsquo;s receipt. It lets us find the random ID that belongs to it. If you ask us to
          delete your purchase history, we may no longer be able to help you restore those purchases.
        </p>
        <p>
          For data that Unity holds, you can also contact Unity directly, as described in its policy.
        </p>
      </Section>

      <Section title="11. Children">
        <p>
          The Game is made for a general audience and isn&rsquo;t directed to children. We don&rsquo;t
          knowingly collect personal data from children under 13, or under 14 in Bulgaria. If you
          believe a child has given us personal data, write to us and we will delete it. Parents can
          block purchases in the iPhone&rsquo;s Screen Time settings.
        </p>
      </Section>

      <Section title="12. Security">
        <p>
          The Game connects to our partners over encrypted connections. It has no servers of its own
          and no accounts, so there is no password or profile of yours that could leak from us.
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
          We will update this page when the Game changes, for example if we add another ad network, and
          change the date at the top. We will mention important changes in the App Store release notes.
        </p>
      </Section>
    </LegalPage>
  );
}
