import type { FriendRoom } from '../data/friends';

export interface RoomLetter {
  letter: string[];
  sign?: string;
}

const bytes = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

export const giftPhoto = (friend: FriendRoom) => `/images/gifts/${friend.id}.webp`;

// Lets a birthday be typed as 0503, 05/03 or 05-03; all passcodes are lowercase.
export const tidyPasscode = (value: string) =>
  /^[\d\s/.-]+$/.test(value) ? value.replace(/\D/g, '') : value.trim().toLowerCase();

export async function unlockRoom(friend: FriendRoom, code: string): Promise<RoomLetter> {
  const base = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(code),
    'PBKDF2',
    false,
    ['deriveKey']
  );
  const key = await crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: bytes(friend.salt),
      iterations: 600000,
      hash: 'SHA-256',
    },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  );
  const buf = bytes(friend.box);
  const clear = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: buf.slice(0, 12) },
    key,
    buf.slice(12)
  );
  return JSON.parse(new TextDecoder().decode(clear)) as RoomLetter;
}

const noPrincess = (t: string) =>
  t
    .replace(
      /(^|[.!?…\n]\s*)(?:my\s+)?princess\b[,!.]?\s*(\p{L})?/giu,
      (_, a: string, c = '') => a + c.toUpperCase()
    )
    .replace(/,?[ \t]*(?:\b(?:my|a|the)[ \t]+)?\bprincess\b(?:['’]s)?/giu, '')
    .trim();

export function formatRoomWords(friend: FriendRoom, data: RoomLetter) {
  const sign = data.sign || 'With love, me';
  const clean = (t: string) => {
    let text = friend.keepPrincess || !/\bprincess\b/i.test(t) ? t : noPrincess(t);
    if (friend.fixPinkPrincess) {
      text = text.replace(/\bpink(?!\s+princess\b)(\s*🎀)/gi, 'pink princess$1');
    }
    return text;
  };

  const letter = data.letter.map(clean).filter(Boolean);
  const cleanedSign = clean(sign);
  const finalSign =
    friend.overrideSign ??
    (!friend.keepPrincess && cleanedSign !== sign && !/with love/i.test(cleanedSign)
      ? 'With love'
      : cleanedSign);

  const combined = [...letter, finalSign].join('\n');
  const hasMerry = /merry\s+christmas/i.test(combined);
  const hasNewYear = /happy\s+new\s+year/i.test(combined);

  if (!hasMerry && !hasNewYear) {
    letter.push('Merry Christmas and Happy New Year in advance!');
  } else if (!hasMerry) {
    letter.push('Merry Christmas!');
  } else if (!hasNewYear) {
    letter.push('Happy New Year in advance!');
  }

  return {
    letter,
    sign: finalSign,
  };
}

const FLECK_COLORS: Record<string, string[]> = {
  milk: ['#ffffff', '#b08ad6', '#cdb0ea', '#d9b978'],
  glitter: ['#ffffff', '#c9ccd4', '#9297a3'],
  bluegold: ['#ffffff', '#d4a32c', '#f3cf62', '#6f9fdc'],
  skyblue: ['#ffffff', '#2f7cf6', '#63b3ff'],
  cute: ['#ffffff', '#f06ca8', '#5b9bf0'],
  pink: ['#ffffff', '#f0468c', '#ff9cc6'],
  gothic: ['#f0dfe2', '#c0152f', '#ff5468'],
  choco: ['#ffffff', '#f3b6c8', '#e7a15f'],
  purple: ['#ffffff', '#8b4ee0', '#b98af5'],
  bluebrown: ['#ffffff', '#8a5a3b', '#3f78c5'],
};

const fleckCache: Record<string, string[]> = {};

function makeFleckTile(colors: string[]): string {
  const size = 300;
  const canvas = document.createElement('canvas');
  canvas.width = size * 2;
  canvas.height = size * 2;
  const g = canvas.getContext('2d');
  if (!g) return '';
  g.scale(2, 2);

  for (let n = 0; n < 48; n++) {
    const big = n < 4;
    const r = big ? 4 + Math.random() * 3 : 0.6 + Math.random() * 1.3;
    const pad = 10;
    g.save();
    g.translate(
      pad + Math.random() * (size - 2 * pad),
      pad + Math.random() * (size - 2 * pad)
    );
    g.fillStyle = g.shadowColor = colors[n % colors.length];
    if (big) {
      g.shadowBlur = 8;
      g.beginPath();
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4;
        const d = k % 2 ? r * 0.22 : r;
        g.lineTo(Math.cos(a) * d, Math.sin(a) * d);
      }
      g.fill();
    } else {
      g.rotate(Math.random() * 3);
      g.fillRect(-r, -r * 0.7, r * 2, r * 1.4);
    }
    g.restore();
  }

  return `url(${canvas.toDataURL()})`;
}

export function applyFleckTheme(effect: string) {
  if (!fleckCache[effect]) {
    const colors = FLECK_COLORS[effect] || FLECK_COLORS.milk;
    fleckCache[effect] = [1, 2, 3].map(() => makeFleckTile(colors));
  }
  fleckCache[effect].forEach((tile, index) => {
    document.body.style.setProperty(`--g${index + 1}`, tile);
  });
}
