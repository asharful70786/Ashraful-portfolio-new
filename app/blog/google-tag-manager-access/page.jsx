import Image from "next/image";
import { siteName } from "../../site-config";
import PostReactions from "../google-analytics-access/post-reactions";
import styles from "../google-analytics-access/post.module.css";

const title = "How to share Google Tag Manager access";
const description = "Give our team access to your Google Tag Manager container with this simple step-by-step guide.";
const tagManagerUrl = "https://tagmanager.google.com/";
const email = "contact@mediagirii.com";
const screenshots = "/Google%20Tag%20Manager%20Access/ss";

export const metadata = {
  title: `${title} | ${siteName}`,
  description,
  alternates: { canonical: "/blog/google-tag-manager-access" },
  openGraph: { title, description, type: "article", url: "/blog/google-tag-manager-access", siteName },
  twitter: { card: "summary", title, description },
};

const steps = [
  ["open", "Open Google Tag Manager", <>Sign in to <a href={tagManagerUrl} target="_blank" rel="noreferrer">Google Tag Manager</a> and choose your website’s account.</>, null, ""],
  ["settings", "Click the settings icon", <>On the account list, click the <strong>settings icon</strong> beside your account.</>, 2, "Account settings icon"],
  ["user-management", "Open User Management", <>Under <strong>Account</strong>, select <strong>User Management</strong>.</>, 3, "Account User Management option"],
  ["add", "Click the add button", <>Click the blue <strong>+</strong> button in Account permissions.</>, 4, "Add access button"],
  ["add-user", "Choose Add users", <>From the menu, choose <strong>Add users</strong>.</>, 5, "Add users menu item"],
  ["email", "Enter our email address", <>Enter <strong>{email}</strong> in the Email addresses field.</>, 6, "Email address field"],
  ["administrator", "Select Administrator", <>Under <strong>Account permissions</strong>, select <strong>Administrator</strong> so our team can manage access.</>, 7, "Administrator account permission"],
  ["container", "Open container permissions", <>Select your website container under <strong>Container permissions</strong>.</>, 8, "Container permission selector"],
  ["publish", "Select Publish", <>Choose <strong>Publish</strong> for the container.</>, 9, "Publish container permission"],
  ["done", "Click Done", <>Click <strong>Done</strong> to save your container permissions.</>, 10, "Done button for container permissions"],
  ["invite", "Send the invitation", <>Review <strong>{email}</strong> and the permissions, then click <strong>Invitation</strong>.</>, 11, "Send invitation button"],
  ["verify", "Check the invitation", <>Confirm that <strong>{email}</strong> appears in Account permissions with <strong>Invitation pending</strong>.</>, 12, "Pending invitation in account permissions"],
];

export default function GoogleTagManagerAccessPost() {
  return <div className={styles.page}><main className={styles.main}>
    <div className={styles.hero}><h1>{title}</h1><p className={styles.intro}>Share your website’s Tag Manager container with MediaGiri so we can configure tags, analytics, and conversion tracking safely.</p><a className={styles.analyticsLink} href={tagManagerUrl} target="_blank" rel="noreferrer">Open Google Tag Manager</a><p className={styles.note}><strong>Before you start</strong><br />You’ll need Administrator access to the Tag Manager account or container. Use <strong>{email}</strong> when inviting us; the email visible in some example screenshots is different.</p></div>
    <div className={styles.layout}><nav aria-label="Guide steps" className={styles.navigation}><h2>On this page</h2><ol>{steps.map(([id, heading]) => <li key={id}><a href={`#${id}`}>{heading}</a></li>)}</ol></nav>
      <article aria-label={title} className={styles.article}>{steps.map(([id, heading, instruction, number, alt], index) => { const src = number ? `${screenshots}/img${number - 1}.png` : null; return <section id={id} key={id} className={styles.step}><span className={styles.number} aria-hidden="true">{index + 1}</span><h2>{heading}</h2><p>{instruction}</p>{src && <a href={src} target="_blank" rel="noreferrer" className={styles.screenshot} aria-label={`Open full-size screenshot. ${alt}`}><Image src={src} width={number === 2 ? 2169 : 1913} height={number === 2 ? 725 : 822} alt={alt} sizes="(max-width: 800px) 92vw, (max-width: 1200px) 68vw, 850px" /></a>}</section>; })}
        <footer className={styles.footer}><p><strong>Need help?</strong> If the menu looks different, make sure you selected the correct Tag Manager account and container.</p><div className={styles.completion}><p>Please inform us in the WhatsApp group after completing, thank you.</p><p>We’ll revert back to you within 24 hours.</p><PostReactions /></div></footer>
      </article></div>
  </main></div>;
}
