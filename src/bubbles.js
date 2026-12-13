export const reactions = {
  awesome: 1,
  hilarious: 1,
  enlightening: 1,
  solidarity: 1,
  scammy: -1,
  poopy: -1,
  hateful: -10,
};

const storageKey = 'bubbleList';
const defaultBubble = { id: 'bubble-777', title: 'Welcome to BBLY.IO!' };

function normalize({ id, title, ...bubble }) {
  const votes = Object.fromEntries(Object.keys(reactions).map((name) => [
    name, Number.isSafeInteger(bubble[name]) && bubble[name] >= 0 ? bubble[name] : 0,
  ]));
  return {
    ...bubble, id, title, ...votes,
    score: Object.entries(reactions).reduce((score, [name, weight]) => score + votes[name] * weight, 0),
  };
}

export function readBubbles(storage) {
  try {
    const data = JSON.parse(storage?.getItem(storageKey) ?? 'null');
    if (Array.isArray(data)) {
      const seen = new Set();
      return data.filter((item) => {
        if (!item || typeof item.id !== 'string' || typeof item.title !== 'string' || !item.title.trim() || seen.has(item.id)) return false;
        seen.add(item.id);
        return true;
      }).map(normalize);
    }
  } catch {
    // Missing or invalid browser storage shouldn't prevent a preview.
  }
  return [normalize(defaultBubble)];
}

export function saveBubbles(storage, bubbles) {
  try {
    storage.setItem(storageKey, JSON.stringify(bubbles));
    return true;
  } catch {
    return false;
  }
}

export function addBubble(bubbles, title, id) {
  title = title.trim();
  return title && !bubbles.some((bubble) => bubble.id === id)
    ? [...bubbles, normalize({ id, title: title.slice(0, 160) })]
    : bubbles;
}

export function vote(bubbles, id, reaction) {
  if (!Object.hasOwn(reactions, reaction)) return bubbles;
  return bubbles.map((bubble) => bubble.id === id
    ? normalize({ ...bubble, [reaction]: bubble[reaction] + 1 })
    : bubble);
}
