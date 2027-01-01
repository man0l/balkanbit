import type { Metadata } from "next";
import { B, LegalPage, List, MailLink, OutLink, PageLink, Section } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Purrmit — Terms of Use | BalkanBit",
  description:
    "Terms of use for the Purrmit allergy diary for iPhone: it isn't medical advice, and how the yearly and weekly subscriptions work.",
};

export default function PurrmitTerms() {
  return (
    <LegalPage
      tag="Legal"
      title="Terms of Use"
      path="/purrmit/terms"
      intro="Effective date: January 1, 2027 · Applies to the Purrmit app for iPhone"
    >
      <Section title="1. Agreement">
        <p>
          These terms are an agreement between you and &ldquo;Pazaruvai Umno&rdquo; EOOD, UIC
          206373314, Sofia, Bulgaria (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By using Purrmit
          (&ldquo;the App&rdquo;) you accept them. Apple&rsquo;s{" "}
          <OutLink href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
            standard licence agreement
          </OutLink>{" "}
          also applies where it doesn&rsquo;t conflict with these terms.
        </p>
      </Section>

      <Section title="2. A diary, not medical advice">
        <div className="rounded-lg border border-border bg-surface-1 p-6">
          <p>
            <B>In an emergency, don&rsquo;t use the App. Get help.</B>{" "}For trouble breathing, a swollen
            throat or tongue, or feeling faint, call 911 in the US, 112 in Europe or your local emergency
            number. If your clinic gave you an adrenaline pen, use it as they showed you.
          </p>
        </div>
        <List>
          <li>
            The App records what you enter and reminds you. It doesn&rsquo;t diagnose or treat anything,
            and it can&rsquo;t tell you whether a reaction is safe.
          </li>
          <li>
            It never suggests a dose or a date. Follow your clinic&rsquo;s plan, even if the App shows
            something different, for example because a date was entered wrongly.
          </li>
          <li>
            Comparisons only put your own entries side by side. Seasons, colds and medicine change them
            too, so they can&rsquo;t prove that a treatment works. Talk to your allergist before you
            change or stop anything.
          </li>
          <li>
            Reminders can be late or missing, for example if notifications are off. Don&rsquo;t rely on
            them alone.
          </li>
        </List>
      </Section>

      <Section title="3. What is free and what is paid">
        <p>
          Logging doses, reactions and symptoms, reminders, history and safety information are free. A{" "}
          <B>Purrmit Plus</B>{" "}subscription adds side-by-side comparisons, long-term progress and the
          report for your allergist.
        </p>
      </Section>

      <Section title="4. Subscriptions">
        <List>
          <li>
            There is a{" "}<B>yearly</B>{" "}and a{" "}<B>weekly</B>{" "}plan. The App shows the price in your
            currency before you confirm.
          </li>
          <li>
            The yearly plan starts with a{" "}<B>7-day free trial</B>{" "}if you haven&rsquo;t had one before.
            If you don&rsquo;t cancel in time, you are charged when it ends.
          </li>
          <li>
            Apple charges your Apple Account.{" "}<B>The subscription renews automatically</B>{" "}for the same
            period unless you cancel at least 24 hours before the current period ends.
          </li>
          <li>
            To cancel, open your iPhone&rsquo;s{" "}<em>Settings</em>, tap your name, then{" "}
            <em>Subscriptions</em>. You keep Purrmit Plus until the period you paid for ends. Deleting the
            App doesn&rsquo;t cancel a subscription.
          </li>
          <li>
            If you cancel, your diary stays, and everything in the free part keeps working.
          </li>
          <li>
            On a new iPhone, tap{" "}<em>Restore</em>{" "}on the price screen, with the same Apple Account.
          </li>
          <li>If we change a price, Apple tells you first and asks for your agreement where required.</li>
          <li>If you are under 18, please ask a parent or guardian before subscribing.</li>
        </List>
      </Section>

      <Section title="5. Refunds">
        <p>
          Apple sells and bills all subscriptions, so refunds are handled by Apple at{" "}
          <OutLink href="https://reportaproblem.apple.com">reportaproblem.apple.com</OutLink>. If
          something you paid for doesn&rsquo;t work, write to us as well, and we will put it right.
        </p>
      </Section>

      <Section title="6. Your diary is in your hands">
        <p>
          The diary is stored only on your iPhone. If you delete the App, lose your iPhone or reset it
          without a backup, we can&rsquo;t bring the diary back. Please back up your iPhone if the diary
          matters to you.
        </p>
      </Section>

      <Section title="7. Fair use">
        <p>
          You may use the App for yourself and your family. Please don&rsquo;t copy, resell or take it
          apart, except where the law allows it, and don&rsquo;t get around its purchases.
        </p>
      </Section>

      <Section title="8. Test versions">
        <p>
          Versions you receive through TestFlight are unfinished. They can contain errors, and entries can
          be lost. Purchases in TestFlight are free and don&rsquo;t carry over to the App Store version.
        </p>
      </Section>

      <Section title="9. Updates and availability">
        <p>
          We may change the App to fix errors or add features. If we ever stop offering it, we will say so
          in advance in the App Store description where we can.
        </p>
      </Section>

      <Section title="10. Privacy">
        <p>
          The{" "}<PageLink href="/purrmit/privacy-policy">Privacy Policy</PageLink>{" "}explains what stays on
          your iPhone and what can reach us.
        </p>
      </Section>

      <Section title="11. Liability">
        <p>
          We make the App with care but can&rsquo;t promise that it is free of errors. To the extent the
          law allows, we are not liable for indirect damage or for lost diary entries. Nothing in these
          terms limits your rights as a consumer under Bulgarian or EU law, or our liability where the law
          doesn&rsquo;t allow it to be limited, including for death or personal injury that we cause.
        </p>
      </Section>

      <Section title="12. Changes, law and contact">
        <p>
          We may update these terms and will then change the date at the top. Changes don&rsquo;t take
          away what you have already paid for. These terms are governed by the law of the Republic of
          Bulgaria. If you live elsewhere in the EU, you also keep the protection of the consumer law of
          your country. Contact:{" "}<MailLink />.
        </p>
      </Section>
    </LegalPage>
  );
}
