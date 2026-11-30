import Image from "next/image";
import { analyticsPostPath, siteName } from "../../site-config";
import PostReactions from "./post-reactions";
import styles from "./post.module.css";

const title = "How to share Google Analytics 4 access";
const description =
  "Invite someone to a Google Analytics 4 property, choose their role, and verify their access with this step-by-step screenshot guide.";
const screenshots = "/Google%20Analytics%20Access%20(G4)";
const analyticsUrl = "https://analytics.google.com/";

export const metadata = {
  title: `${title} | ${siteName}`,
  description,
  alternates: { canonical: analyticsPostPath },
  openGraph: { title, description, type: "article", url: analyticsPostPath, siteName },
  twitter: { card: "summary", title, description },
};

const steps = [
  {
    id: "open-admin",
    title: "Open Google Analytics and go to Admin",
    instruction: <>Sign in to <a href={analyticsUrl} target="_blank" rel="noreferrer">Google Analytics</a>, select the GA4 property for your website, then click <strong>Admin</strong> in the lower-left corner.</>,
    image: [1, 1913, 822, "Google Analytics home with Admin at the bottom of the left menu"],
  },
  {
    id: "expand-property",
    title: "Expand Property settings",
    instruction: <>In the Admin sidebar, find <strong>Property settings</strong> and expand <strong>Property</strong>.</>,
    image: [2, 1914, 822, "Admin sidebar showing the Property menu under Property settings"],
  },
  {
    id: "access-management",
    title: "Open Property access management",
    instruction: <>Select <strong>Property access management</strong> to see who can access the selected GA4 property.</>,
    image: [3, 1913, 822, "Property access management highlighted in the Admin sidebar"],
  },
  {
    id: "add-users",
    title: "Choose Add users",
    instruction: <>Click the blue <strong>+</strong> button in the upper-right corner, then choose <strong>Add users</strong>.</>,
    image: [4, 1916, 821, "Blue plus button at the top right of Property access management"],
  },
  {
    id: "enter-email",
    title: "Enter the recipient’s email",
    instruction: <>Use the Google account email your project team provided. Keep <strong>Notify new users by email</strong> selected to let them know they have access.</>,
    image: [6, 1910, 822, "Google Analytics email field and the checked email notification option"],
  },
  {
    id: "choose-role",
    title: "Choose a role and click Add",
    instruction: <>Choose <strong>Viewer</strong> for reporting, <strong>Editor</strong> for updating property settings, or <strong>Administrator</strong> if the recipient needs to manage users. Review the email and role, then click <strong>Add</strong>.</>,
    image: [7, 1914, 822, "Example with the Administrator role selected and the Add button in the upper right"],
  },
  {
    id: "verify-access",
    title: "Verify the new access",
    instruction: <>Back in <strong>Property access management</strong>, search for the recipient’s email and confirm the role.</>,
    image: [5, 1915, 821, "Property access management table showing user emails and their assigned roles"],
  },
];

export default function GoogleAnalyticsAccessPost() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.hero}>
          <h1>{title}</h1>
          <p className={styles.intro}>Give a teammate or agency access to a single GA4 property and check that they have the right permissions.</p>
          <a className={styles.analyticsLink} href={analyticsUrl} target="_blank" rel="noreferrer">Open Google Analytics</a>
          <p className={styles.note}><strong>Before you start</strong><br />You’ll need Administrator access to the property and the recipient’s Google account email.</p>
        </div>
        <div className={styles.layout}>
          <nav aria-label="Guide steps" className={styles.navigation}>
            <h2>On this page</h2>
            <ol>
              {steps.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`}>{title}</a></li>
              ))}
            </ol>
          </nav>
          <article aria-label={title} className={styles.article}>
            {steps.map(({ id, title, instruction, image }, index) => {
              const [number, width, height, alt] = image;
              const src = `${screenshots}/img${number}.jpg`;

              return (
                <section id={id} key={id} className={styles.step}>
                  <span className={styles.number} aria-hidden="true">{index + 1}</span>
                  <h2>{title}</h2>
                  <p>{instruction}</p>
                  <a href={src} target="_blank" rel="noreferrer" className={styles.screenshot}
                    aria-label={`Open full-size screenshot in a new tab. ${alt}`}>
                    <Image src={src} width={width} height={height} alt={alt}
                      sizes="(max-width: 800px) 92vw, (max-width: 1200px) 68vw, 850px" />
                  </a>
                </section>
              );
            })}
            <footer className={styles.footer}>
              <p><strong>Can’t add a user?</strong> Check that you selected the intended property and that your account has the Administrator role there.</p>
              <a href="https://support.google.com/analytics/answer/9305788">Google Analytics Help</a>
              <div className={styles.completion}>
                <p>Please let us know in the WhatsApp group once you’ve shared access. Thank you!</p>
                <p>We’ll get back to you within 24 hours.</p>
                <PostReactions />
              </div>
            </footer>
          </article>
        </div>
      </main>
    </div>
  );
}
