import type { Metadata } from "next";
import { B, LegalPage, MailLink, OutLink, PageLink, Section } from "../_components/LegalPage";

export const metadata: Metadata = {
  title: "Vetonomics — Support | BalkanBit",
  description:
    "Help with the Vetonomics iPhone game: contact us, how to reach Freedom, restoring purchases, missing skips, videos, iCloud and refunds.",
};

export default function VetonomicsSupport() {
  return (
    <LegalPage
      tag="Support"
      title="Support"
      path="/vetonomics/support"
      intro="Help with the Vetonomics game for iPhone (iOS 16 or newer)"
    >
      <div className="mb-12 rounded-lg border border-border bg-surface-1 p-6">
        <h2 className="text-lg font-semibold text-text-1 mb-2">Contact us</h2>
        <p className="text-body text-text-3">
          Email{" "}<MailLink />{" "}and we will reply within 2 business days. Tell us your iPhone model and iOS
          version and add a screenshot if you can. For a purchase, please add the order number from
          Apple&rsquo;s receipt.
        </p>
      </div>

      <Section title="How to play">
        <p>
          <B>What is the goal?</B>{" "}Each clinic has two: reach Freedom, which means that your passive
          income covers your bills, and finish the clinic&rsquo;s Dream. With both done and no debts,
          you can open the next clinic.
        </p>
        <p>
          <B>Why did my Freedom bar go down?</B>{" "}Upgrading a room raises its bills too. Buy investments
          or hand rooms to partner vets, and the bar fills up again.
        </p>
        <p>
          <B>How do I get a better reputation?</B>{" "}Mostly with your answers to letters. Each answer shows
          its effect before you choose. Treating all three patients correctly in one round also helps a
          little.
        </p>
        <p>
          <B>Why can&rsquo;t I borrow more?</B>{" "}The bank gives one loan at a time. Pay it back in full,
          then you can borrow again.
        </p>
      </Section>

      <Section title="Purchases">
        <p>
          <B>Something I bought is missing.</B>{" "}Please don&rsquo;t buy it again. Check your connection,
          then close the Game completely and reopen it. A purchase that was paid for arrives by itself.
          If it doesn&rsquo;t, email us.
        </p>
        <p>
          <B>Restoring purchases.</B>{" "}Tap the gear icon, then{" "}<em>Shop and restore purchases</em>, then{" "}
          <em>Restore purchases</em>. This brings back the No Ads Pass and the starter pack&rsquo;s look.
          Use the same Apple Account as before.
        </p>
        <p>
          <B>My skips after changing iPhone.</B>{" "}Unused skips come back through iCloud, not through
          Restore. Turn on iCloud for the same Apple Account, open the Game and give it a few minutes.
        </p>
        <p>
          <B>Refunds.</B>{" "}Apple handles them at{" "}
          <OutLink href="https://reportaproblem.apple.com">reportaproblem.apple.com</OutLink>. There are
          no subscriptions, so there is nothing to cancel.
        </p>
      </Section>

      <Section title="Videos">
        <p>
          <B>No video is available.</B>{" "}Sometimes there is none to show. Your bonus isn&rsquo;t used up,
          so try again later.
        </p>
        <p>
          <B>I watched a video and got nothing.</B>{" "}The video has to run to the end. If it did and the
          bonus is still missing, email us with the time it happened.
        </p>
        <p>
          <B>Can I play without videos?</B>{" "}Yes. You never have to watch one. The No Ads Pass, when the
          shop offers it, gives you the same bonuses without them.
        </p>
      </Section>

      <Section title="Progress and data">
        <p>
          <B>Where is my clinic saved?</B>{" "}On your iPhone, with a copy in your own iCloud. There is no
          account and no password. On a new iPhone the Game asks whether you want to continue your old
          clinic.
        </p>
        <p>
          <B>Starting again.</B>{" "}<em>Settings</em>, then{" "}<em>Start a new career</em>, deletes your current
          clinic. It can&rsquo;t be undone, but what you bought stays yours.
        </p>
        <p>
          <B>Your data.</B>{" "}The{" "}
          <PageLink href="/vetonomics/privacy-policy">Privacy Policy</PageLink>{" "}explains what is
          processed and how to have it deleted.
        </p>
      </Section>
    </LegalPage>
  );
}
