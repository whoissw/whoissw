// Redraws the profile images from live GitHub data. No dependencies.
// Usage: GITHUB_TOKEN=... node scripts/build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { hero } from './lib/hero.mjs';
import { stack } from './lib/stack.mjs';
import { contact, work } from './lib/work.mjs';

const LOGIN = 'whoissw';

async function fetchCalendar() {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { Authorization: `bearer ${process.env.GITHUB_TOKEN}`, 'User-Agent': 'profile-readme' },
    body: JSON.stringify({
      query: `query($login: String!) {
        user(login: $login) {
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks { contributionDays { weekday contributionCount } }
            }
          }
        }
      }`,
      variables: { login: LOGIN },
    }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(`GitHub API: ${res.status} ${JSON.stringify(json.errors ?? json)}`);
  return json.data.user.contributionsCollection.contributionCalendar;
}

const calendar = await fetchCalendar();
mkdirSync('assets', { recursive: true });
for (const [suffix, small] of [['', false], ['-small', true]]) {
  writeFileSync(`assets/hero${suffix}.svg`, hero(calendar, small));
  writeFileSync(`assets/work${suffix}.svg`, work(small));
  writeFileSync(`assets/contact${suffix}.svg`, contact(small));
  for (const theme of ['light', 'dark']) writeFileSync(`assets/stack-${theme}${suffix}.svg`, stack(theme, small));
}
