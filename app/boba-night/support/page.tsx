import type { Metadata } from "next";
import { LegalPage, MailLink, Section, Strong, TextLink } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Boba Night — Support | BalkanBit",
  description:
    "Help with the Boba Night mobile game: how to play, purchases and refunds, restoring Skip all ads, ads, and deleting your data.",
};

export default function BobaNightSupport() {
  return (
    <LegalPage
      path="/boba-night/support"
      tag="Support"
      title="Support"
      note="Help with the Boba Night mobile game for iOS and Android"
    >
      <div className="mb-12 rounded-lg border border-border bg-surface-1 p-6">
        <h2 className="text-lg font-semibold text-text-1 mb-2">Contact us</h2>
        <p className="text-body text-text-3">
          Email <MailLink />{" "}and we will reply within 2 business days. Tell us your phone model, your iOS
          or Android version and what happened. A screenshot helps.
        </p>
      </div>

      <Section title="How to play">
        <p>
          <Strong>Making a drink.</Strong>{" "}Tap <em>Make drink</em>, follow the customer&rsquo;s order for
          tea, milk, sugar and topping, then shake and serve. A correct drink earns a tip.
        </p>
        <p>
          <Strong>The manager.</Strong>{" "}Hire one in <em>Upgrades</em>{" "}to serve customers for you, even
          while the game is closed. Away time pays half your usual income, for up to 2 hours.
        </p>
        <p>
          <Strong>Winning a district.</Strong>{" "}The seven bars at the top show who holds each spot. Outsell
          your rival during a two-minute night to take one. Take all seven and the district is yours.
        </p>
        <p>
          <Strong>I keep losing nights.</Strong>{" "}Answer the rival&rsquo;s tricks instead of letting the
          timer run out, and make some drinks yourself: they count double.
        </p>
      </Section>

      <Section title="Purchases">
        <p>
          <Strong>Something I bought did not arrive.</Strong>{" "}Check your connection, then close and reopen
          the game. If it is still missing, email us the date and product of the purchase.
        </p>
        <p>
          <Strong>Getting Skip all ads back.</Strong>{" "}On a new or reset phone, use{" "}
          <em>Shop → Restore purchases</em>{" "}with the store account you bought it with. Coins already
          delivered are not given again, and purchases do not move between iPhone and Android.
        </p>
        <p>
          <Strong>Refunds.</Strong>{" "}Apple and Google handle these. On iPhone, use{" "}
          <TextLink href="https://reportaproblem.apple.com">reportaproblem.apple.com</TextLink>. On
          Android, follow{" "}
          <TextLink href="https://support.google.com/googleplay/answer/2479637">
            Google Play&rsquo;s refund steps
          </TextLink>
          .
        </p>
      </Section>

      <Section title="Ads">
        <p>
          <Strong>The ad button is missing.</Strong>{" "}It appears only when an ad is ready, so check your
          connection and try again later. The 2x boost can be used six times a day.
        </p>
        <p>
          <Strong>Changing your ad choices.</Strong>{" "}Where the law requires it, you will find{" "}
          <em>Privacy choices</em>{" "}in the Shop. The{" "}
          <TextLink href="/boba-night/privacy-policy">Privacy Policy</TextLink>{" "}lists the settings on your
          phone.
        </p>
      </Section>

      <Section title="Progress and data">
        <p>
          <Strong>My progress is gone.</Strong>{" "}There are no accounts, so progress lives only on your
          phone. It is erased if you delete the game, and we cannot recover it.
        </p>
        <p>
          <Strong>Starting again.</Strong>{" "}<em>Map → Start over</em>{" "}erases your progress and coins. Skip
          all ads stays yours.
        </p>
        <p>
          <Strong>Deleting your data.</Strong>{" "}Delete the game to remove your progress. To delete your
          purchase record too, email <MailLink />{" "}with the date and product of a purchase.
        </p>
      </Section>
    </LegalPage>
  );
}
