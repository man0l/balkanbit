import type { Metadata } from "next";
import { B, LegalPage, MailLink, OutLink, PageLink, Section } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Purrmit — Support | BalkanBit",
  description:
    "Help with the Purrmit allergy diary for iPhone: contact us, reminders, editing entries, the report for your allergist, subscriptions and moving to a new iPhone.",
};

export default function PurrmitSupport() {
  return (
    <LegalPage
      tag="Support"
      title="Support"
      path="/purrmit/support"
      intro="Help with the Purrmit app for iPhone (iOS 17 or newer)"
    >
      <div className="mb-12 rounded-lg border border-border bg-surface-1 p-6">
        <h2 className="text-lg font-semibold text-text-1 mb-2">Contact us</h2>
        <p className="text-body text-text-3">
          Email{" "}<MailLink />{" "}and we will reply within 2 business days. Tell us your iPhone model and iOS
          version and add a screenshot if you can. Please cover any health details in it.
        </p>
      </div>

      <Section title="Is this an emergency?">
        <p>
          We can&rsquo;t give medical help.{" "}<B>For trouble breathing, a swollen throat or tongue, or
          feeling faint, call 911 in the US, 112 in Europe or your local emergency number.</B>{" "}For
          questions about a reaction or your next dose, call your clinic.
        </p>
      </Section>

      <Section title="Using the diary">
        <p>
          <B>What is Purrmit for?</B>{" "}It is a diary for people treating an allergy with shots, drops or
          tablets. You write down each dose, how you reacted and how you feel each week, and see how that
          changes over time.
        </p>
        <p>
          <B>What do the guard and the cat show?</B>{" "}The guard stands for your immune system. The better
          you have felt lately, the closer together they sit. It comes only from the scores you enter.
        </p>
        <p>
          <B>I don&rsquo;t get reminders.</B>{" "}Tap the gear on the Home tab and check that{" "}
          <em>Reminders</em>{" "}is on. Then open your iPhone&rsquo;s{" "}<em>Settings</em>,{" "}
          <em>Notifications</em>,{" "}<em>Purrmit</em>, and allow them. Dose reminders also need a date for
          your next dose, unless you take one every day.
        </p>
        <p>
          <B>I entered something wrong.</B>{" "}Open the{" "}<em>History</em>{" "}tab and tap the entry to change it. To
          delete it, swipe it to the left.
        </p>
      </Section>

      <Section title="Purrmit Plus">
        <p>
          <B>What do I get?</B>{" "}Side-by-side comparisons of your reactions, your progress against your
          starting point, and a one-page PDF report for your allergist. The diary and the reminders are
          free.
        </p>
        <p>
          <B>How do I cancel?</B>{" "}Open your iPhone&rsquo;s{" "}<em>Settings</em>, tap your name, then{" "}
          <em>Subscriptions</em>. Cancel at least 24 hours before the trial or the current period ends.
          Deleting the app doesn&rsquo;t cancel it.
        </p>
        <p>
          <B>I paid, but it is still locked.</B>{" "}Tap the gear on the Home tab, then{" "}
          <em>See the price or restore a purchase</em>, then{" "}<em>Restore</em>. Use the same Apple Account
          as before. If that doesn&rsquo;t help, email us.
        </p>
        <p>
          <B>Refunds.</B>{" "}Apple handles them at{" "}
          <OutLink href="https://reportaproblem.apple.com">reportaproblem.apple.com</OutLink>.
        </p>
      </Section>

      <Section title="Your data">
        <p>
          <B>Where is my diary?</B>{" "}Only on your iPhone. There is no account, and we can&rsquo;t see it.
        </p>
        <p>
          <B>Moving to a new iPhone.</B>{" "}The diary moves with an iPhone backup or with Apple&rsquo;s
          direct transfer when you set up the new iPhone. Without one of these it can&rsquo;t be brought
          back.
        </p>
        <p>
          <B>Deleting it.</B>{" "}Tap the gear on the Home tab, then{" "}<em>Delete everything</em>. This
          can&rsquo;t be undone, and it doesn&rsquo;t cancel a subscription.
        </p>
        <p>
          The{" "}<PageLink href="/purrmit/privacy-policy">Privacy Policy</PageLink>{" "}has the details.
        </p>
      </Section>
    </LegalPage>
  );
}
