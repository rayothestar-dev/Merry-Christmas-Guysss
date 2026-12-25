import { type CSSProperties, type FormEvent, useEffect, useRef, useState } from 'react';
import { CrownedFlower } from './components/CrownedFlower';
import { ArrowDownIcon, ArrowLeftIcon, ArrowUpRightIcon, HeartSealIcon } from './components/Icons';
import { FRIENDS, type FriendRoom, USUAL_HINT } from './data/friends';
import {
  applyFleckTheme,
  formatRoomWords,
  giftPhoto,
  tidyPasscode,
  unlockRoom,
} from './utils/crypto';

function getRoomFromHash(): FriendRoom | undefined {
  return FRIENDS.find((friend) => `#${friend.id}` === window.location.hash);
}

export default function App() {
  const [activeFriend, setActiveFriend] = useState<FriendRoom | undefined>(() =>
    getRoomFromHash()
  );
  const [unlockedContent, setUnlockedContent] = useState<{
    letter: string[];
    sign: string;
  } | null>(null);
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const visitRef = useRef(0);
  const roomsRef = useRef<HTMLDivElement>(null);
  const roomHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const syncRoute = () => {
      visitRef.current += 1;
      const nextFriend = getRoomFromHash();
      setActiveFriend(nextFriend);
      setUnlockedContent(null);
      setPasscode('');
      setError('');
      setBusy(false);
      applyFleckTheme(nextFriend ? nextFriend.effect : 'milk');
      window.scrollTo(0, 0);
    };

    syncRoute();
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  useEffect(() => {
    if (unlockedContent && roomHeadingRef.current) {
      roomHeadingRef.current.focus({ preventScroll: true });
    }
  }, [unlockedContent]);

  const handleFindRoom = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    roomsRef.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  const handleUnlockSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!activeFriend || busy) return;

    const currentVisit = visitRef.current;
    setBusy(true);
    setError('');

    try {
      const decrypted = await unlockRoom(activeFriend, tidyPasscode(passcode));
      if (currentVisit !== visitRef.current) return;

      const source = activeFriend.updatedMessage ?? decrypted;
      setUnlockedContent(formatRoomWords(activeFriend, source));
      setBusy(false);
      window.scrollTo(0, 0);
    } catch {
      if (currentVisit !== visitRef.current) return;
      setBusy(false);
      setError("That passcode isn't right.");
    }
  };

  const roomStyle = activeFriend
    ? ({
        '--c': activeFriend.color,
        '--r': activeFriend.ribbon,
      } as CSSProperties)
    : undefined;

  return (
    <>
      <div className="flecks page" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <main className="app-main">
        {!activeFriend && (
          <section id="home">
            <div className="hero">
              <div>
                <h1>
                  Merry <em>Christmas</em>
                </h1>
                <p>
                  A little corner of the internet for the people who made my year. Pick your name
                  to open a note I wrote just for you.
                </p>
                <button className="btn" type="button" onClick={handleFindRoom}>
                  Find your room <ArrowDownIcon />
                </button>
              </div>
              <div className="photo">
                <img
                  src="/images/envelope-and-gift.webp"
                  width={1120}
                  height={895}
                  referrerPolicy="no-referrer"
                  alt="A lavender envelope with a heart wax seal beside a gift box tied in satin ribbon"
                />
              </div>
            </div>

            <div className="rooms" id="rooms" ref={roomsRef}>
              <h2>Pick your name</h2>
              <div className="rooms-grid">
                {FRIENDS.map((friend) => (
                  <a
                    key={friend.id}
                    className="card"
                    href={`#${friend.id}`}
                    aria-label={`Open ${friend.name}'s room`}
                  >
                    <img
                      className="box"
                      src={giftPhoto(friend)}
                      alt=""
                      width={400}
                      height={400}
                      referrerPolicy="no-referrer"
                    />
                    <span>
                      {friend.name}
                      <ArrowUpRightIcon />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="thanks">
              <div>
                <span className="seal" aria-hidden="true">
                  <HeartSealIcon />
                </span>
                <h2>Thank you guys for 2026.</h2>
                <p>I love you sm.</p>
              </div>
            </div>
          </section>
        )}

        {activeFriend && !unlockedContent && (
          <section id="lock">
            <a className="back" href="#home">
              <ArrowLeftIcon />
              Everyone
            </a>
            <form
              className={`gate${busy ? ' busy' : ''}`}
              onSubmit={handleUnlockSubmit}
            >
              <img
                className="box"
                src={giftPhoto(activeFriend)}
                alt=""
                width={400}
                height={400}
                referrerPolicy="no-referrer"
              />
              <h2>Hi, {activeFriend.name}</h2>
              <p className="hint" id="hint">
                {activeFriend.hint || USUAL_HINT}
              </p>
              <input
                id="code"
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Passcode"
                aria-label="Passcode"
                aria-describedby="hint error"
                autoComplete="off"
                autoCapitalize="none"
                required
              />
              <button className="btn" type="submit" disabled={busy}>
                Open my room
              </button>
              <p className="gate-error" id="error" role="alert">
                {error}
              </p>
            </form>
          </section>
        )}

        {activeFriend && unlockedContent && (
          <section className="room" id="room" style={roomStyle}>
            <a className="back" href="#home">
              <ArrowLeftIcon />
              Everyone
            </a>
            <div className="banner">
              <span className="flecks" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <h2 ref={roomHeadingRef} tabIndex={-1}>
                {activeFriend.name}
              </h2>
              {activeFriend.crownedFlower ? (
                <CrownedFlower />
              ) : (
                <img
                  className="box"
                  src={giftPhoto(activeFriend)}
                  alt=""
                  width={400}
                  height={400}
                  referrerPolicy="no-referrer"
                />
              )}
            </div>
            <article className="letter">
              <div className="page-in">
                {unlockedContent.letter.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
                <p className="sign">{unlockedContent.sign}</p>
              </div>
            </article>
          </section>
        )}
      </main>
    </>
  );
}
