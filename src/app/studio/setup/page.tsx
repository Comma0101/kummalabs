import type { Metadata } from "next";
import Link from "next/link";
import { ARCH_HYPRLAND_COMMAND, SHUIMO_SETUP_COMMAND } from "@/lib/studio-desktop-setup";
import { DESKTOP_PATH } from "@/lib/desktop-preview";
import { entryPath, themeEntries } from "@/lib/catalogue";
import { buying, getProduct } from "@/lib/studio-products";
import { EditionBuyLink } from "@/components/studio/exhibit/EditionBuyLink";
import { WatchDemo } from "@/components/studio/desktop/PreviewDialog";
import { CommandLine } from "./CommandLine";
import styles from "./setup.module.css";

const title = "Set up Hyprland";
const description = "Install Hyprland on Arch Linux, set up the Shuimo writing edition, and switch installed KummaLabs profiles from the keyboard.";
const shuimo = getProduct("shuimo");
const offer = buying(shuimo);
const share = { url: "/kummalabs-studio.png", width: 1200, height: 630, alt: "KummaLabs workspaces for Hyprland" };

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/setup" },
  openGraph: { type: "website", siteName: "KummaLabs", title, description, url: "/setup", images: [share] },
  twitter: { card: "summary_large_image", title, description, images: [share.url] },
};

export default function SetupPage() {
  return (
    <div className={`studio-wrap ${styles.page}`}>
      <header className={styles.head}>
        <p className={styles.crumb}><Link href="/shop">Shop</Link> <span aria-hidden="true">/</span> Setup</p>
        <div className={styles.headGrid}>
          <h1>Set up Hyprland</h1>
          <div className={styles.intro}>
            <p>Start with the compositor on Arch Linux, or go straight to workspace setup if you already use Hyprland.</p>
            <nav className={styles.paths} aria-label="Setup paths">
              <a href="#hyprland">Install on Arch <span aria-hidden="true">↓</span></a>
              <a href="#existing">Already on Hyprland <span aria-hidden="true">↓</span></a>
              <Link href={DESKTOP_PATH + "#compatibility"}>Kumma Desktop requirements <span aria-hidden="true">→</span></Link>
            </nav>
          </div>
        </div>
      </header>

      <section id="hyprland" className={styles.step} aria-labelledby="hyprland-title">
        <div>
          <p className={styles.context}>Arch Linux · System packages</p>
          <h2 id="hyprland-title">Install the compositor.</h2>
          <p className={styles.body}>On an installed Arch Linux system, this single pacman command installs Hyprland and its required packages from the Arch repositories.</p>
          <a href="https://archlinux.org/packages/extra/x86_64/hyprland/" className={styles.link}>Arch package record <span aria-hidden="true">↗</span></a>
        </div>
        <div className={styles.instructions}>
          <CommandLine command={ARCH_HYPRLAND_COMMAND} label="Arch package installation" />
          <p>After installation, start your first Hyprland session. The upstream guide covers login and the applications a minimal desktop needs.</p>
          <div className={styles.sources}>
            <a href="https://wiki.hypr.land/getting-started/installation/">Hyprland installation guide <span aria-hidden="true">↗</span></a>
            <a href="https://wiki.hypr.land/getting-started/master-tutorial/">First session <span aria-hidden="true">↗</span></a>
          </div>
          <details className={styles.detail}>
            <summary>Guided Arch desktop installation</summary>
            <p>JaKooLit maintains a separate Arch setup with package choices and its own desktop configuration. <a href="https://github.com/JaKooLit/Arch-Hyprland">Read JaKooLit’s installer guide <span aria-hidden="true">↗</span></a></p>
          </details>
        </div>
      </section>

      <section id="existing" className={styles.step} aria-labelledby="shuimo-title">
        <div id="shuimo">
          <p className={styles.context}>KummaLabs · {offer.onSale ? shuimo.name : offer.label}</p>
          <h2 id="shuimo-title">Set up the writing desk.</h2>
          <p className={styles.body}>With Hyprland already running, open a terminal in your verified, unpacked Shuimo archive. Start with the writing desk and add optional desktop components after reviewing their setup plans.</p>
          <div id="watch">
            <WatchDemo film="install" className={styles.link}>Watch setup and restore · 1 min</WatchDemo>
          </div>
          {offer.onSale
            ? <EditionBuyLink product={shuimo} offer={offer} className={styles.link} />
            : <Link className={styles.link} href={`${shuimo.href}#get`}>Shuimo availability <span aria-hidden="true">→</span></Link>}
        </div>
        <div className={styles.instructions}>
          <CommandLine command={SHUIMO_SETUP_COMMAND} label="Shuimo edition setup" />
          <p>This installs only the writing desk and its three color looks. Review the proposed changes, then enter <kbd>y</kbd> to apply them or press <kbd>Enter</kbd> to cancel.</p>
          <details className={styles.detail}>
            <summary>Optional integrations and restoration</summary>
            <p>When you want Shuimo’s top bar, use the installed copy to review its plan. You can do this after the download is gone.</p>
            <CommandLine command={`python3 ~/.local/share/shuimo/current/manage.py plan --activate waybar
python3 ~/.local/share/shuimo/current/manage.py install --activate waybar`} label="Review and add Shuimo Waybar" />
            <p>The first command previews the change. The second applies it. You can add other compatible integrations the same way. To restore the recorded setup, run <code>python3 ~/.local/share/shuimo/current/manage.py uninstall</code>. If you changed a managed file, the installer identifies it before restoration.</p>
            <Link href={`${shuimo.href}#safe`}>Read the setup and restore record <span aria-hidden="true">→</span></Link>
          </details>
        </div>
      </section>

      <section id="picker" className={styles.step} aria-labelledby="picker-title">
        <div>
          <p className={styles.context}>KummaLabs · Installed profile picker</p>
          <h2 id="picker-title">Switch workspaces.</h2>
          <p className={styles.body}>On a desktop with the KummaLabs picker installed, open the list, type a profile name and press <kbd>Enter</kbd>. Select your previous profile to switch back. Your choice persists across logins.</p>
        </div>
        <div className={styles.instructions}>
          <p className={styles.shortcut} aria-label="Super plus Alt plus T"><kbd>Super</kbd><span aria-hidden="true">+</span><kbd>Alt</kbd><span aria-hidden="true">+</span><kbd>T</kbd></p>
          <p>You can also open the picker from a terminal with <code>desktop-theme pick</code>. Press <kbd>Esc</kbd> to close it and keep your current profile.</p>
          <details className={styles.detail}>
            <summary>Change Shuimo’s colors</summary>
            <p>Choose a swatch in the writing desk, or select <strong>Colors</strong> on the Shuimo bar. Rice Paper, Celadon and Night Ink are looks for the same writing workspace. <strong>Undo</strong> in the desk’s palette menu returns to the previous look from that session.</p>
          </details>
        </div>
      </section>

      <nav className={styles.editions} aria-label="Hyprland themes">
        <h2>The themes</h2>
        {themeEntries().map((entry) => (
          <Link key={entry.slug} href={entryPath(entry.slug)}>{entry.name} <span aria-hidden="true">→</span></Link>
        ))}
      </nav>
    </div>
  );
}
