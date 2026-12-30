import type { Metadata } from "next";
import { B, LegalPage, List, MailLink, OutLink, PageLink, Section } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Vetonomics — Terms of Use | BalkanBit",
  description:
    "Terms of use for the Vetonomics iPhone game, including one-time purchases, skipped months, optional videos and refunds.",
};

export default function VetonomicsTerms() {
  return (
    <LegalPage
      tag="Legal"
      title="Terms of Use"
      path="/vetonomics/terms"
      intro="Effective date: December 30, 2026 · Applies to the Vetonomics game for iPhone"
    >
      <Section title="1. Agreement">
        <p>
          These terms are an agreement between you and &ldquo;Pazaruvai Umno&rdquo; EOOD, UIC
          206373314, Sofia, Bulgaria (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By playing Vetonomics
          (&ldquo;the Game&rdquo;) you accept them. Apple&rsquo;s{" "}
          <OutLink href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
            standard licence agreement
          </OutLink>{" "}
          also applies where it doesn&rsquo;t conflict with these terms.
        </p>
      </Section>

      <Section title="2. The Game">
        <p>
          Vetonomics is a game about running a veterinary clinic. You may play it for your own,
          non-commercial enjoyment.
        </p>
        <List>
          <li>
            <B>It isn&rsquo;t financial advice.</B>{" "}Loans, investments and profits in the Game are
            simplified for fun. Don&rsquo;t base real money decisions on them.
          </li>
          <li>
            <B>It isn&rsquo;t veterinary advice.</B>{" "}If your pet is ill, please see a real vet.
          </li>
          <li>
            <B>Game money isn&rsquo;t real money.</B>{" "}Coins, clinics, skips and everything else in the
            Game have no cash value and can&rsquo;t be exchanged, sold or paid out.
          </li>
        </List>
      </Section>

      <Section title="3. Purchases">
        <p>
          The Game is free to play and can be finished without paying. The shop can offer one-time
          purchases.{" "}<B>There are no subscriptions.</B>
        </p>
        <List>
          <li>
            <B>Skipped months:</B>{" "}packs of skips. Each one moves the Game forward by one month and is
            used up. Skips don&rsquo;t expire.
          </li>
          <li>
            <B>No Ads Pass:</B>{" "}gives you the two daily bonuses without watching videos, plus a few
            skips once. It is permanent.
          </li>
          <li>
            <B>Starter pack:</B>{" "}skips and a different look for your clinic. You can buy it once, and
            the look is permanent.
          </li>
          <li>
            The shop shows the exact contents and the price in your currency before you confirm. Not
            every product is available at all times.
          </li>
          <li>Apple charges your Apple Account when you confirm the purchase.</li>
          <li>If you are under 18, please ask a parent or guardian before buying anything.</li>
        </List>
      </Section>

      <Section title="4. Restoring purchases and moving to a new iPhone">
        <List>
          <li>
            <B>Permanent purchases</B>{" "}come back with &ldquo;Restore purchases&rdquo; in the shop, if
            you use the same Apple Account.
          </li>
          <li>
            <B>Unused skips</B>{" "}are kept on your iPhone and in your iCloud. Please leave iCloud on. If
            it is off and you delete the Game or lose your iPhone, unused skips can&rsquo;t be brought
            back automatically. Write to us if this happens, and we will try to help.
          </li>
        </List>
      </Section>

      <Section title="5. Refunds">
        <p>
          Apple sells and bills all purchases, so refunds are handled by Apple at{" "}
          <OutLink href="https://reportaproblem.apple.com">reportaproblem.apple.com</OutLink>. If
          something you bought didn&rsquo;t arrive or doesn&rsquo;t work, write to us as well, and we
          will put it right.
        </p>
      </Section>

      <Section title="6. Optional videos">
        <p>
          The Game may offer a bonus for watching a video. Watching is always your choice. A bonus is
          given when the video has been watched to the end, and we can&rsquo;t promise that a video is
          available at any moment. The advertisers are responsible for what they advertise.
        </p>
      </Section>

      <Section title="7. Fair play">
        <p>
          Please don&rsquo;t copy, resell or take apart the Game, except where the law allows it, and
          don&rsquo;t get around its purchases or videos, for example with modified copies or automated
          viewing.
        </p>
      </Section>

      <Section title="8. Test versions">
        <p>
          Versions you receive through TestFlight are unfinished. They can contain errors, and progress
          or test purchases can be lost. Purchases in TestFlight are free and don&rsquo;t carry over to
          the App Store version.
        </p>
      </Section>

      <Section title="9. Updates and availability">
        <p>
          We may change the Game to fix errors, rebalance it or add content. If we ever stop offering
          it, we will say so in advance in the App Store description where we can.
        </p>
      </Section>

      <Section title="10. Privacy">
        <p>
          The{" "}<PageLink href="/vetonomics/privacy-policy">Privacy Policy</PageLink>{" "}explains which data
          is processed when you play.
        </p>
      </Section>

      <Section title="11. Liability">
        <p>
          We make the Game with care but can&rsquo;t promise that it is free of errors. To the extent
          the law allows, we are not liable for indirect damage or for lost progress in the Game.
          Nothing in these terms limits your rights as a consumer under Bulgarian or EU law, or our
          liability where the law doesn&rsquo;t allow it to be limited.
        </p>
      </Section>

      <Section title="12. Changes, law and contact">
        <p>
          We may update these terms and will then change the date at the top. Changes don&rsquo;t take
          away what you have already bought. These terms are governed by the law of the Republic of
          Bulgaria. If you live elsewhere in the EU, you also keep the protection of the consumer law of
          your country. Contact:{" "}<MailLink />.
        </p>
      </Section>
    </LegalPage>
  );
}
