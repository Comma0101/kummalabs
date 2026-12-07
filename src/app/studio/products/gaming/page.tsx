import Image from "next/image";
import Link from "next/link";
import shelf from "@/assets/desktops/gaming-shelf.webp";
import filtered from "@/assets/desktops/gaming-filter.webp";
import running from "@/assets/desktops/gaming-running.webp";
import { getProduct } from "@/lib/studio-products";
import { ProfileAccess, ProfileIdentity, profileMetadata } from "../DesktopProfile";
import styles from "../profile.module.css";

const profile = getProduct("gaming");
const states = [
  { id: "browse", label: "Browse library", image: shelf, alt: "The Game library with Night Circuit selected above a row of fictional game covers.", caption: "Night Circuit is selected. The row holds the other installed titles." },
  { id: "search", label: "Find a title", image: filtered, alt: "The sample library filtered to Ember Line, with its upright cover, play history and Play button.", caption: "Typing “ember” narrows the shelf to Ember Line." },
  { id: "running", label: "Return to play", image: running, alt: "Quail Hunt marked Running. The native shelf offers Go to game for its existing window.", caption: "Quail Hunt has a window open. Go to game brings it forward." },
] as const;

export const metadata = profileMetadata(profile, shelf, states[0].alt);

export default function GamingPage() {
  return (
    <article className={`studio-wrap ${styles.page}`}>
      <ProfileIdentity product={profile} image={shelf} />
      <header className={styles.gameHead}>
        <div>
          <h1 className={styles.title}>{profile.name}</h1>
          <p className={styles.subtitle}>A shelf for the games on your machine.</p>
        </div>
        <div className={styles.gameSummary}>
          <p>Pick up your last game, type a title or go straight to a game that is already running. The shelf opens from the top bar.</p>
          <ProfileAccess product={profile} />
        </div>
      </header>
      <figure id="shelf" className={styles.shelf} aria-label="Three recorded states of the native game shelf">
        <fieldset className={styles.stateControls}>
          <legend className={styles.legend}>Recorded shelf views</legend>
          {states.map((state, index) => (
            <label key={state.id}>
              <input className="sr-only" type="radio" name="shelf-view" value={state.id} defaultChecked={index === 0} />
              <span>{state.label}</span>
            </label>
          ))}
        </fieldset>
        <div className={styles.shelfStage}>
          {states.map((state, index) => (
            <div key={state.id} data-view={state.id} className={styles.shelfFrame}>
              <Image src={state.image} alt={state.alt} unoptimized preload={index === 0} />
            </div>
          ))}
        </div>
        <figcaption className={styles.shelfCaption}>
          {states.map((state) => (
            <div key={state.id} className={styles.sceneInfo} data-view={state.id}>
              <p>{state.caption}</p>
              <a href={state.image.src} className={styles.link} aria-label={`View full capture: ${state.label}`}>View full capture <span aria-hidden="true">↗</span></a>
            </div>
          ))}
          <p className={styles.note}>Native Hyprland lab capture with fictional games and original test artwork.</p>
        </figcaption>
      </figure>
      <section className={styles.featureRow} aria-labelledby="game-play-mode">
        <div><p className={styles.eyebrow}>Play mode</p><h2 id="game-play-mode">While a game is in front.</h2></div>
        <dl className={styles.explanation}>
          <div><dt>Enter a session</dt><dd>A focused game or one filling a monitor activates play mode. Notifications wait in the notification centre and the desktop requests that the screen stay awake.</dd></div>
          <div><dt>Switch it for this game</dt><dd>The companion bar shows PLAY and the game’s name. Click the segment to release the hold, or click again to enable it.</dd></div>
          <div><dt>Leave the game</dt><dd>The hold lifts after the game leaves. The notification centre and idle timer return to their ordinary behaviour.</dd></div>
        </dl>
      </section>
      <section className={styles.featureRow} aria-labelledby="game-library">
        <h2 id="game-library">Inside the library.</h2>
        <div className={styles.prose}>
          <p>The shelf reads locally installed Steam games and desktop entries marked as games. It uses your custom Steam artwork first, then the cached cover or header. Where the title has no cover, the shelf can show its installed icon or a title monogram.</p>
          <p>Search by part of a name, initials or numbers. New launches show <strong>Starting…</strong> while the shelf waits for a game window. For a running Steam title, <strong>Go to game</strong> focuses its window.</p>
          <Link href="/products" className={styles.link}>All desktop profiles <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </article>
  );
}
