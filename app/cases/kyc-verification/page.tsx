import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FunnelChart } from "./FunnelChart";
import { LoopVideo } from "./LoopVideo";
import { SiteFooter } from "../../SiteFooter";

export const metadata: Metadata = {
  title: "KYC Verification — Case Study · Maksim Karkach",
  description:
    "Conversion from registration to trading up 80%, with every regulatory step still in place.",
};

const STATS = [
  {
    value: "+80%",
    label: "Registration to trading unlocked",
    detail: "2.25% → 4.06%, total over the project",
  },
  {
    value: "+58%",
    label: "Reached the first KYC step",
    detail: "19.6% → 31%, after the new entry point",
  },
  {
    value: "−52%",
    label: "Biggest drop in time on a step",
    detail:
      "Several changes together, including the progress bar and the new entry point",
  },
];

/** `left`: share of registered users still in the flow, before the redesign. */
const REQUIRED_STEPS = [
  {
    title: "Personal data",
    asks: "Country of residence, citizenship, full home address",
    left: "19.6%",
  },
  {
    title: "Tax number",
    asks: "Country of tax residence and TIN",
    left: "8.57%",
  },
  {
    title: "Economic profile",
    asks: "Employment, sector, position, political exposure",
    left: "5.79%",
  },
  {
    title: "Appropriateness test",
    asks: "Questions that check whether you understand trading risks",
    left: "5.03%",
  },
  {
    title: "Proof of identity",
    asks: "ID document. Unlocks trading",
    left: "2.25%",
  },
  { title: "Proof of address", asks: "Second document. Unlocks withdrawals" },
];

export default function KycVerificationCase() {
  return (
    <div className="mx-auto max-w-[1280px] px-[15px] md:px-[30px]">
      <header className="flex items-center justify-between gap-[15px] pt-[20px]">
        <Link
          href="/"
          className="link-underline text-[20px] font-semibold tracking-[-1px]"
        >
          maksim karkach
        </Link>
      </header>

      <main className="@container">
        <section className="flex flex-col gap-[30px] pt-[50px] md:gap-[45px] md:pt-[75px]">
          <div className="flex flex-col gap-[15px] md:gap-[20px]">
            <h1 className="max-w-[1080px] text-pretty text-[30px] font-semibold leading-[1.12] tracking-[-0.04em] text-ink md:text-[52px]">
              KYC verification.{" "}
              <span className="font-medium text-body">
                Conversion to trading up 80%, with every regulatory step still in
                place.
              </span>
            </h1>
            <p className="text-[15px] font-medium leading-[22px] tracking-[-0.02em] text-muted md:text-[18px] md:leading-[28px]">
              Product designer · 2 months · 2025
            </p>
          </div>

          <dl className="grid border-b border-line md:grid-cols-3 md:gap-x-[20px] md:border-b-0">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="grid grid-cols-[112px_1fr] items-center gap-x-[15px] border-t border-line py-[15px] md:flex md:flex-col md:items-stretch md:gap-[18px] md:border-t-0 md:py-0"
              >
                <dt className="order-2 border-line text-[15px] font-medium leading-[20px] tracking-[-0.02em] text-ink md:border-t md:pt-[14px] md:text-[17px] md:leading-[24px]">
                  {stat.label}
                  <span className="block text-[14px] font-normal leading-[20px] tracking-[-0.01em] text-muted">
                    {stat.detail}
                  </span>
                </dt>
                <dd className="order-1 text-[38px] font-medium leading-none tracking-[-0.05em] tabular-nums text-ink md:-ml-[3px] md:text-[64px]">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-surface md:aspect-[2/1]">
            <Image
              src="/images/case-kyc-cover-v2.jpg"
              alt="Phone showing the first verification screen: steps needed for trading, and proof of address needed for withdrawal"
              fill
              preload
              quality={90}
              sizes="(max-width: 1280px) 100vw, 1220px"
              className="object-cover"
            />
          </div>
        </section>

        <Section title="In short">
          <Text lead>
            New users of a European trading platform have to verify their
            identity before they can trade. Only 2.25% of them got that far.
          </Text>
          <Text>
            The regulator decides how much data we collect, so I couldn’t
            shorten the form. I changed how people get into it and the terms it
            uses, then made the case for replacing manual document review.
          </Text>
        </Section>

        <Section title="Problem">
          <Text lead>
            Four out of five new users never reached the first KYC step.
          </Text>
          <Text>
            After sign-up they landed in the trading terminal. They opened
            instruments, tried to trade and hit a block. Nothing told them that
            verification came first. Without it nobody could start trading, so
            every unfinished step was a lost customer.
          </Text>
          <div
            className={`mt-[15px] flex flex-col gap-[12px] md:mt-[20px] lg:gap-[20px] ${FULL_WIDTH}`}
          >
            <FunnelChart />
            <UnderFigure caption="Share of registered users at each stage, before the redesign.">
              <Text>
                I looked for causes in Amplitude and GA4 funnels, support
                tickets, NPS and in-product errors, then ran a UX audit and
                compared six brokers.
              </Text>
            </UnderFigure>
          </div>
        </Section>

        <Section title="Constraints">
          <Text lead>
            Six mandatory steps, and I couldn’t remove any of them.
          </Text>
          <Text>
            ESMA and CySEC define what a broker has to collect. Before the first
            trade, people share their address, tax details, job and ID, and take
            a test. Almost nine in ten of those who started left before the end.
          </Text>
          <div
            className={`mt-[15px] flex flex-col gap-[12px] md:mt-[20px] lg:gap-[20px] ${FULL_WIDTH}`}
          >
            <ol className="border-b border-line">
              {REQUIRED_STEPS.map((step, i) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[28px_1fr_auto] gap-x-[10px] border-t border-line py-[12px] text-[16px] leading-[25px] tracking-[-0.01em] md:grid-cols-[28px_240px_1fr_80px] md:py-[14px] md:text-[18px] md:leading-[28px] lg:grid-cols-[28px_minmax(0,1fr)_590px_80px]"
                >
                  <span className="tabular-nums text-muted">{i + 1}</span>
                  <span className="font-medium text-ink">{step.title}</span>
                  <span className="order-1 col-start-2 text-body md:order-none md:col-start-auto">
                    {step.asks}
                  </span>
                  {step.left && (
                    <span className="text-right font-medium tabular-nums text-ink">
                      {step.left}
                    </span>
                  )}
                </li>
              ))}
            </ol>
            <UnderFigure caption="Share of registered users still in the flow at each step up to trading, before the redesign.">
              <Text>
                With the content fixed, I looked for growth around it: the
                moment people enter the flow, the words it uses, and what
                happens when a document fails.
              </Text>
            </UnderFigure>
          </div>
        </Section>

        <Decision
          label="Key decision 1"
          title="Verification comes first"
          caption="Before, people met the block inside the terminal. Now registration leads straight to verification."
          notes={[
            {
              label: "Result",
              text: "I A/B tested the new entry point. The share of users reaching the first step grew from 19.6% to 31%.",
            },
          ]}
          figure={
            <Loop
              name="kyc-flow-v3"
              mobile={{ name: "kyc-flow-v4-m", aspect: "aspect-[720/1328]" }}
              alt="Before: registration led to the trading terminal, where trading was blocked and deposits could get stuck. After: registration leads to verification, then deposit, then trading"
              aspect="aspect-[16/9]"
            />
          }
        >
          <Text>
            The terminal opened right after registration, even though nobody
            could trade in it yet. Deposits did work, though. If verification
            failed later, the money got stuck.
          </Text>
          <Text>
            I changed the navigation: right after registration, people now land
            on verification instead of the terminal. The terminal is still open
            to them, but the next step is clear from the start.
          </Text>
          <Text>
            The first screen explains how the product works: five steps unlock
            trading, and the sixth, proof of address, is only needed to
            withdraw. People see what to do and why.
          </Text>
        </Decision>

        <Decision
          label="Key decision 2"
          title="Call the tax number by its local name"
          caption="The generic TIN field, the localized version, and the prefill concept."
          notes={[
            {
              label: "Result",
              text: "Time on the step fell 14%, alongside the other changes.",
            },
            {
              label: "Next",
              text: "Prefill the code: it can be worked out from the name, date and place of birth people have already entered. Designed and handed off to development.",
            },
          ]}
          figure={
            <Loop
              name="kyc-tax-v3"
              mobile={{ name: "kyc-tax-v4-m", aspect: "aspect-[720/1240]" }}
              alt="Three versions of the tax step: a generic TIN field where the user ticks “I have no TIN”, a Tax Code field with a picture of the document, and a suggested code worked out from the user’s details"
              aspect="aspect-[16/9]"
            />
          }
        >
          <Text>
            75% of Italian users said they had no TIN. They didn’t know we meant
            their Codice Fiscale. They could skip the field, so the problem
            surfaced later: support asked for the document by email, only about
            30% of emails were opened, and accounts got blocked.
          </Text>
          <Text>
            I gave the field its local name for each country and showed where to
            find the number on the document. People could see what to enter the
            first time, with no emails from support.
          </Text>
        </Decision>

        <Decision
          label="Key decision 3"
          title="Replace manual document review"
          caption="How identity and address documents are checked."
          notes={[
            {
              label: "Status",
              text: "Handed off to development, so there are no numbers yet.",
            },
          ]}
          figure={<DocumentCheckTable />}
        >
          <Text>
            This was more product work than UI. Between the test and a verified
            ID, more than half of the people still in the flow dropped out:
            5.03% became 2.25%. Both documents, ID and proof of address, were
            reviewed by hand, and a failed upload ended the process. A better
            screen couldn’t fix that.
          </Text>
          <Text>
            I ran a competitive analysis and made the case for handing the
            review to Sumsub. Then I designed the new flow: the check is built
            into the form, a failed document can be uploaded again, and the
            status updates in real time.
          </Text>
        </Decision>

        <Section title="Smaller fixes" wide>
          <div className="grid gap-x-[20px] gap-y-[40px] md:grid-cols-2">
            <SmallFix
              title="Progress that moves"
              loop={{
                name: "kyc-progress-v3",
                mobile: { name: "kyc-progress-v3-m", aspect: "aspect-[720/1090]" },
                alt: "Economic profile step before and after: one continuous progress bar, then six segments with a step counter",
              }}
            >
              The old bar only moved after a whole group of questions, so people
              couldn’t tell how much was left and felt stuck. Now there are six
              segments, one per step, each filling as you answer. You see the
              whole path and that you are moving along it.
            </SmallFix>
            <SmallFix
              title="A pause before hard steps"
              loop={{
                name: "kyc-sheets-v2",
                mobile: { name: "kyc-sheets-v2-m", aspect: "aspect-[2/3]" },
                alt: "Three bottom sheets with short messages and a Continue button, shown over the verification form",
              }}
            >
              The brand wasn’t well known, yet the product asked for sensitive
              data without saying why. A short sheet explains what the data is
              for, what it unlocks and how it is protected. I tried it before
              three steps with the highest drop-off. It helped most before the
              ID check and added friction before Personal data.
            </SmallFix>
          </div>
        </Section>

        <Section title="What I learned">
          <Text lead>
            The biggest gain came from the entry point, not from new screens.
          </Text>
          <Text>
            When a form can’t change, the things around it still can: when
            people meet it and the words it uses. Extra explanation has a limit,
            though. A sheet that helped before the ID check got in the way before
            Personal data.
          </Text>
          <Text>
            The form itself is still hard. Of the people who start it, about 13%
            now unlock trading, up from 11.5%. The document check is the next
            thing to fix, and the Sumsub flow is designed for it.
          </Text>
        </Section>

        <div className="flex flex-wrap gap-[10px] pt-[60px] pb-[60px] md:pt-[100px] md:pb-[100px] lg:pl-[calc(100%-680px)]">
          <a
            href="https://t.me/maksay17"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[8px] bg-[#161616] px-[15px] py-[10px] text-[15px] font-medium tracking-[-0.03em] text-white transition-colors duration-300 ease-out hover:bg-[#333333] md:text-[18px]"
          >
            Message me on Telegram
          </a>
          <Link
            href="/"
            className="rounded-[8px] bg-surface px-[15px] py-[10px] text-[15px] font-medium tracking-[-0.03em] text-ink transition-colors duration-300 ease-out hover:bg-[#ebebeb] md:text-[18px]"
          >
            All projects
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

/** The page grid: titles and captions on the left, a readable text column on the right. */
const COLUMNS = "lg:grid-cols-[minmax(0,1fr)_680px] lg:gap-x-[20px]";

/** Lets a figure break out of the text column on the right and take the whole container. */
const FULL_WIDTH = "lg:ml-[calc(100%-100cqw)] lg:w-[100cqw]";

function Section({
  title,
  wide = false,
  children,
}: {
  title: string;
  /** Title on its own row, content across the whole container. */
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`grid gap-[15px] pt-[60px] md:pt-[100px] ${
        wide ? "lg:gap-[30px]" : `lg:items-baseline lg:gap-[20px] ${COLUMNS}`
      }`}
    >
      <h2 className="text-[13px] font-medium uppercase leading-[20px] tracking-[0.06em] text-ink md:text-[14px]">
        {title}
      </h2>
      <div className="flex min-w-0 flex-col gap-[15px] md:gap-[20px]">
        {children}
      </div>
    </section>
  );
}

function Text({
  lead = false,
  children,
}: {
  lead?: boolean;
  children: React.ReactNode;
}) {
  return (
    <p
      className={
        lead
          ? "max-w-[720px] text-pretty text-[21px] font-medium leading-[1.3] tracking-[-0.03em] text-ink md:text-[28px]"
          : "max-w-[680px] text-pretty text-[16px] leading-[25px] tracking-[-0.01em] text-body md:text-[18px] md:leading-[28px]"
      }
    >
      {children}
    </p>
  );
}

/** Row below a full-width figure: caption on the left, text on the right. */
function UnderFigure({
  caption,
  children,
}: {
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`grid gap-y-[20px] md:gap-y-[25px] ${COLUMNS}`}>
      <p className="max-w-[400px] text-pretty text-[14px] leading-[20px] text-muted lg:pt-[4px]">
        {caption}
      </p>
      {children}
    </div>
  );
}

function Decision({
  label,
  title,
  caption,
  notes,
  figure,
  children,
}: {
  label: string;
  title: string;
  caption: string;
  notes: { label: string; text: string }[];
  figure: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Section title={label}>
      <h3 className="text-[21px] font-medium leading-[1.3] tracking-[-0.03em] text-ink md:text-[28px]">
        {title}
      </h3>
      {children}
      <div
        className={`mt-[5px] flex flex-col gap-[12px] lg:mt-[10px] lg:gap-[20px] ${FULL_WIDTH}`}
      >
        {figure}
        <UnderFigure caption={caption}>
          <dl className="flex flex-col gap-[15px] md:gap-[20px]">
            {notes.map((note) => (
              <div
                key={note.label}
                className="flex flex-col gap-[2px] text-[16px] leading-[25px] tracking-[-0.01em] md:text-[18px] md:leading-[28px]"
              >
                <dt className="text-[14px] leading-[20px] text-muted lg:pt-[4px]">
                  {note.label}
                </dt>
                <dd className="text-ink">{note.text}</dd>
              </div>
            ))}
          </dl>
        </UnderFigure>
      </div>
    </Section>
  );
}

function SmallFix({
  title,
  loop,
  children,
}: {
  title: string;
  loop: Omit<LoopProps, "aspect" | "sizes">;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-[15px]">
      <Loop
        {...loop}
        aspect="aspect-[5/4]"
        sizes="(max-width: 767px) 100vw, 600px"
      />
      <div className="flex flex-col gap-[5px]">
        <h3 className="text-[16px] font-semibold leading-[25px] tracking-[-0.02em] text-ink md:text-[18px] md:leading-[28px]">
          {title}
        </h3>
        <p className="text-pretty text-[16px] leading-[25px] tracking-[-0.01em] text-body md:text-[18px] md:leading-[28px]">
          {children}
        </p>
      </div>
    </div>
  );
}

const DOCUMENT_CHECK = [
  {
    label: "Review",
    before: "By hand, 4–12 hours, not on weekends",
    after: "Automated check inside the form",
  },
  {
    label: "Failed upload",
    before: "No second try",
    after: "Upload again right away",
  },
];

function DocumentCheckTable() {
  return (
    <table className="w-full table-fixed border-b border-line text-left text-[16px] leading-[22px] tracking-[-0.01em] md:text-[18px] md:leading-[28px]">
      <thead className="text-[14px] leading-[20px] text-muted">
        <tr>
          <th className="w-[26%] pb-[10px] font-normal lg:w-[calc(100cqw-680px)]">
            <span className="sr-only">Aspect</span>
          </th>
          <th className="pr-[15px] pb-[10px] font-normal">Before</th>
          <th className="pb-[10px] font-normal">With Sumsub</th>
        </tr>
      </thead>
      <tbody>
        {DOCUMENT_CHECK.map((row) => (
          <tr key={row.label} className="border-t border-line align-top">
            <th className="py-[14px] pr-[10px] font-medium text-ink">
              {row.label}
            </th>
            <td className="py-[14px] pr-[15px] text-body">{row.before}</td>
            <td className="py-[14px] text-ink">{row.after}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

type LoopProps = {
  name: string;
  alt: string;
  aspect: string;
  sizes?: string;
  mobile?: { name: string; aspect: string };
};

/** Side-by-side screens are too small for a phone, so a loop can have its own portrait cut. */
function Loop({
  name,
  alt,
  aspect,
  sizes = "(max-width: 1280px) 100vw, 1220px",
  mobile,
}: LoopProps) {
  return (
    <>
      <LoopVideo
        name={name}
        alt={alt}
        sizes={sizes}
        className={mobile ? `max-sm:hidden ${aspect}` : aspect}
      />
      {mobile && (
        <LoopVideo
          name={mobile.name}
          alt={alt}
          sizes="100vw"
          className={`sm:hidden ${mobile.aspect}`}
        />
      )}
    </>
  );
}
