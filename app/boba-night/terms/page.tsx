import type { Metadata } from "next";
import { LegalPage, List, MailLink, Section, Strong, TextLink } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Boba Night — Terms of Use | BalkanBit",
  description:
    "Terms of use for the Boba Night mobile game, including in-app purchases, virtual coins, optional ads and refunds.",
};

export default function BobaNightTerms() {
  return (
    <LegalPage
      path="/boba-night/terms"
      tag="Legal"
      title="Terms of Use"
      note="Effective date: December 30, 2026 · Applies to the Boba Night mobile game for iOS and Android"
    >
      <Section title="1. Agreement">
        <p>
          These terms are an agreement between you and &ldquo;Pazaruvai Umno&rdquo; EOOD, UIC
          206373314, Sofia, Bulgaria (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By playing Boba Night
          (&ldquo;the Game&rdquo;) you accept them. On iOS, Apple&rsquo;s standard{" "}
          <TextLink href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
            Licensed Application End User License Agreement
          </TextLink>{" "}
          also applies where it does not conflict with these terms.
        </p>
      </Section>

      <Section title="2. Who can play">
        <p>
          The Game is made for people aged 13 and over. If you are under 18, get permission from a
          parent or guardian before you buy anything.
        </p>
      </Section>

      <Section title="3. Your licence">
        <p>
          The Game is free to download. We give you a personal, non-transferable licence to play it on
          your own devices for non-commercial use. Recording, streaming and posting your play is
          welcome, including on channels that earn money.
        </p>
      </Section>

      <Section title="4. Purchases">
        <p>The Game offers these optional, one-time purchases. There are no subscriptions.</p>
        <List>
          <li>
            <Strong>Skip all ads</Strong>{" "}— gives you the reward of every optional ad without
            watching it. Kept for as long as the Game is available.
          </li>
          <li>
            <Strong>Starter pack</Strong>{" "}— coins, available once.
          </li>
          <li>
            <Strong>Bag of coins</Strong>{" "}and <Strong>Chest of coins</Strong>{" "}— coins, available as
            often as you like. The amount depends on your progress and is shown before you buy.
          </li>
          <li>
            Apple or Google charges your store account. The exact price for your country is shown
            before you confirm.
          </li>
          <li>
            <em>Shop → Restore purchases</em>{" "}brings back Skip all ads on another device that uses the
            same store account. Coins already delivered are not given again, and purchases do not move
            between iPhone and Android.
          </li>
        </List>
      </Section>

      <Section title="5. Coins">
        <p>
          Coins, Crowns, recipes, upgrades and other items exist only inside the Game. They have no
          cash value and cannot be sold, transferred or exchanged for money. Progress is saved on your
          device only: it is lost if you delete the Game or lose the device, and we cannot recover it.{" "}
          <em>Map → Start over</em>{" "}also erases your coins, including any you bought.
        </p>
      </Section>

      <Section title="6. Refunds">
        <p>
          Apple and Google handle payments and refunds under their own policies. Coins are delivered
          immediately, so where the law allows, you may lose the right to withdraw from the purchase
          once they are delivered. If something you paid for did not arrive, email <MailLink />{" "}and we
          will help. This does not limit your legal rights as a consumer.
        </p>
      </Section>

      <Section title="7. Ads">
        <p>
          You choose whether to watch an ad for a reward. Ads come from third parties, who are
          responsible for what they offer. An ad may not always be available, and closing one early
          gives no reward.
        </p>
      </Section>

      <Section title="8. Fair play">
        <p>
          Do not copy, resell or reverse engineer the Game except where the law allows it, tamper with
          purchases or ads, or use the Game to break the law.
        </p>
      </Section>

      <Section title="9. Changes to the Game">
        <p>
          We may update the Game, change its balance, or add and remove features. If we stop offering
          it, we will give reasonable notice where we can.
        </p>
      </Section>

      <Section title="10. Privacy">
        <p>
          The <TextLink href="/boba-night/privacy-policy">Privacy Policy</TextLink>{" "}explains what data
          the Game uses and the choices you have.
        </p>
      </Section>

      <Section title="11. Liability">
        <p>
          We work to keep the Game running well, but we provide it as it is and cannot promise it will
          always be available or free of errors. To the extent the law allows, we are not liable for
          indirect losses. Nothing here limits liability that cannot be limited by law, or your rights
          as a consumer under Bulgarian, EU or your local law.
        </p>
      </Section>

      <Section title="12. Law, changes and contact">
        <p>
          The law of the Republic of Bulgaria governs these terms. If you are a consumer, you keep the
          protection of the mandatory laws of the country where you live. We may update these terms and
          will announce important changes in the Game or on this page. Contact: <MailLink />.
        </p>
      </Section>
    </LegalPage>
  );
}
