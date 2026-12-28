# The Morning Button

Up to ten good news stories a day, behind one big button, in 14 languages: **https://themorningbutton.com**. Each press of the button shows the next story, and the **Previous** and **Next** buttons under each story go back and forth (so do the arrow keys, or a sideways swipe on a phone).

Every night (Rome time), GitHub runs a small job that:

1. reads a few good-news websites through their RSS feeds,
2. keeps the articles from the last 24 hours (on quiet days, up to 4 days back) and drops ads and stories already shown,
3. asks Claude to choose up to 10 stories, best first, following the rules in `config/rules.md` (progress on social problems, health and the environment comes first), and to write a two-sentence summary of each using only the feed's text,
4. asks Claude to translate the headlines and summaries into the languages in `config/languages.txt`,
5. checks Claude's answers, saves the stories, and publishes the website.

If anything goes wrong, or no story is good enough, yesterday's stories stay online. When something actually breaks, the run is marked as failed and GitHub emails you.

The website only shows the headline, our own summary, the source, the date and a link to the original article. It never copies article text or images. It has no ads, no tracking and no accounts.

## Where things are

| File | What it is |
|---|---|
| `config/feeds.txt` | The news feeds to read. **Edit me.** |
| `config/rules.md` | What makes a good story. **Edit me.** |
| `config/languages.txt` | The languages the stories are translated into. **Edit me.** |
| `config/skip-words.txt` | Words that mark an advert. Edit if ads slip through. |
| `data/log.md` | What Claude chose each day, the two runners-up, and why. |
| `data/history.json` | Every story shown so far (so none is repeated). |
| `site/` | The website: `index.html`, `style.css`, `app.js`, `i18n.js` (the page's texts in every language) and `story.json` (today's stories, best first, with their translations). `robots.txt` and `sitemap.xml` help search engines find it. |
| `scripts/morning.py` | The daily job. |
| `.github/workflows/daily.yml` | When and how GitHub runs the job. |

You can edit any file directly on github.com: open it, click the pencil icon, make your change, then click **Commit changes**.

## Change the feeds

Open `config/feeds.txt`. Each line is `Name | feed address`. The name is what the website shows as the source.

- To **switch a feed off**, put `#` at the start of its line.
- To **add a feed**, add a new line. Most news sites have a feed at `/feed` or `/rss`.
- Keep between 5 and 20 feeds switched on (the self-check complains otherwise). More feeds mean more stories to choose from.
- Feeds with the same name (like the three ScienceDaily feeds) count as one source, which may give Claude at most 8 articles a day.
- Before adding a site, look at its terms of use. Some sites only allow personal use of their feeds.
- The job asks each site for a fresh copy of its feed (it adds `mb=` and the current hour to the address), because some sites keep old copies in a cache for many hours. If a site refuses that address, the plain one is used.

## Change the rules

Open `config/rules.md` and write in plain English, like a note to an editor. Claude reads this file every morning.

The rules put progress on the big challenges of humankind first (social problems, health, the environment), then solutions others can copy, then kindness stories, and pure science last. They avoid stories that matter only to one city or country (such as local laws). Every few days, look at `data/log.md`. If Claude keeps choosing something you don't like, or turns down stories you would have liked, add a line to the rules that says so.

## Change the languages

Visitors choose a language with the 🌐 menu at the top of the page. The first time, the page uses their browser's language if it is available, and otherwise English. The headlines and summaries are translated by Claude every morning. If a translation fails the checks twice, that story is shown in English in that language. The buttons and other page texts are fixed translations, stored in `site/i18n.js`. The link always leads to the original article, which is in English.

- To **switch a language off**, put `#` at the start of its line in `config/languages.txt`. Fewer languages use a little less of your Claude plan.
- To **switch it back on**, remove the `#`. Then translate today's stories too (see "Try it on your own computer"), or wait for tomorrow's.
- To **add a new language**, two things are needed: a line in `config/languages.txt` (for example `ko | Korean`), and its page texts in `site/i18n.js`. Copy the whole English block, change the code, name, locale and texts, and set `"dir": "rtl"` for right-to-left languages. The self-check tells you if anything is missing. Claude can write the texts for you if you ask.

## Change the time

GitHub often starts scheduled jobs late, sometimes by several hours. So the job is started five times each night, Rome time: **00:47, 02:17, 03:47, 05:17 and 06:17**. The first run that actually starts picks the stories. The later ones see that today's stories are already chosen and stop within seconds, without asking Claude. If a run fails or finds no good story, the next one tries again.

The times are in `.github/workflows/daily.yml`, one pair of lines each:

```yaml
    - cron: '47 0 * * *'
      timezone: 'Europe/Rome'
```

The first two numbers are the **minute** and the **hour**: `'47 0 * * *'` means 00:47. To add a time, copy a pair of lines and change the numbers; to remove one, delete its pair. Keep the times between midnight and morning, because "today" means the date in Rome. Avoid minute `0`, because GitHub is busiest on the hour.

If you change the time zone, also change `TIMEZONE` near the top of `scripts/morning.py` so that "today" means the same day in both places.

## Your web address and Google

The site lives at **https://themorningbutton.com**. The old address, https://allesini99.github.io/the-morning-button/, sends visitors there automatically.

- **The domain name** is rented from a domain company, and the rent is paid once a year. Keep automatic renewal switched on: if it expires, the address stops working (the github.io one keeps working).
- **At the domain company**, these DNS records point the address to GitHub. Don't delete them:

  | Type | Name | Value |
  |---|---|---|
  | A | @ | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (one record each) |
  | AAAA | @ | 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153 (one record each) |
  | CNAME | www | allesini99.github.io |
  | TXT | _github-pages-challenge-alleSini99 | the code GitHub gave you (proves to GitHub that the domain is yours) |
  | TXT | @ | `google-site-verification=…` (proves to Google that the site is yours) |

- **On GitHub**, the address is set in the repository under **Settings → Pages → Custom domain**, with **Enforce HTTPS** ticked.
- **In Google Search Console** (https://search.google.com/search-console), you can see how people find the site in Google searches. The sitemap `https://themorningbutton.com/sitemap.xml` is registered there.
- **To change the address**, change it in `site/index.html` (two places), `site/robots.txt` and `site/sitemap.xml`, and in the GitHub setting above. The self-check makes sure the files agree.

## Run it now

On GitHub, go to **Actions** → **Daily good news** → **Run workflow** → **Run workflow**.

If today's stories are already chosen, the run keeps them and just republishes the site. To get new ones, tick **Pick new stories even if today's are already chosen** first.

## Renew the Claude token

The job signs in to Claude with your subscription, using a token that lasts about one year. When the token is close to expiring, the daily run shows a yellow warning. Once it has expired, the run fails.

To renew it:

1. In the **Terminal** app on your Mac (not in a chat with Claude), run `claude setup-token`.
2. Approve the request in the browser window that opens. The Terminal then prints a long token. Copy it, and don't share it with anyone.
3. On GitHub, open your repository → **Settings** → **Secrets and variables** → **Actions**.
4. Click the pencil next to **CLAUDE_CODE_OAUTH_TOKEN**, paste the new token, and click **Update secret**.
5. Start a run by hand (see "Run it now") to check that it works.

The token is stored only as a GitHub secret. GitHub hides it in the logs, and it is never saved in the repository.

## Fix a failed run

GitHub emails you when a run fails. If the site already shows today's stories, a later backup run has fixed it and you can ignore the email. Otherwise, open the email's link, or go to **Actions** and click the red ✗ run. The summary at the top of the run page explains what happened in plain words. The website keeps showing the previous stories in the meantime.

| What you see | What to do |
|---|---|
| "The secret CLAUDE_CODE_OAUTH_TOKEN is missing" or a Claude sign-in or token error | Renew the token (see above). |
| "Every feed failed to download" | Probably a short internet problem at GitHub. Run it again later. If it keeps happening, check `config/feeds.txt`. |
| "Some feeds did not work today" (yellow warning) | Nothing to do if it happens once. If one feed fails for days, switch it off. |
| "Claude's answer still failed the checks" | No summary passed the checks, even after Claude was asked to fix them (for example, they copied the article). Just run it again. When only some summaries still fail, those stories are simply left out. |
| "Claude did not answer within 300 seconds" | Claude was busy. Run it again later. |
| "translations are still missing" (yellow warning) | Some translations failed the checks twice, so those stories show in English in those languages. Nothing to do if it happens now and then. If one language keeps failing, switch it off for a while in `config/languages.txt`. |
| The **Self-check** step failed | A recent edit broke something. Look at what changed last, or undo that edit. |
| The **Publish** step failed | GitHub sometimes cannot find the site package for a moment. The job tries three times, and the next backup run publishes the site if the website still shows older stories, so usually there is nothing to do. If it keeps failing, check **Settings** → **Pages**: the source must be **GitHub Actions**. |
| A red note "No artifacts named github-pages" on a green run | The first publish attempt hit the same GitHub hiccup, and a later attempt worked. Nothing to do. |
| The daily run stopped happening | GitHub pauses scheduled jobs in repositories with no activity for 60 days. Go to **Actions** → **Daily good news** and click **Enable workflow**. |

To try again, open the failed run and click **Re-run all jobs**, or start a new run (see "Run it now").

## Try it on your own computer

You need Python 3 and Claude Code (signed in). In a Terminal, in this folder:

```sh
python3 scripts/morning.py test-feeds   # check that every feed works
python3 scripts/morning.py all          # pick and translate today's stories (uses some of your Claude plan)
python3 scripts/morning.py translate    # translate today's stories again, e.g. after adding a language
python3 -m http.server -d site 8000     # then open http://localhost:8000
python3 -m unittest discover -s tests   # run the self-checks
```

## How Claude is kept safe and cheap

- Claude gets **no tools at all**: it can only read the list of articles and answer. It runs in an empty folder with all local settings switched off.
- Feed text is treated as untrusted data, and Claude is told never to follow instructions found in it.
- Claude only names an article by its number. The link on the website always comes from our own list, and only links to the feed's own website are allowed.
- Every summary is checked automatically: exactly two sentences, no copying, and no number that isn't in the article. When a summary fails, Claude is asked once to rewrite it, and a story whose summary still fails is left out.
- Every translation is checked too: written in the right script, with no links and no numbers that aren't in the English. Failed translations are asked for once more.
- The job uses the `sonnet` model with at most 3 turns. Each day there is one call to choose and summarise up to 10 stories (plus one more if a summary needs fixing), then five calls side by side to translate them (three languages each), each with a 5-minute limit. That is about ten times the translation work of a single story, but still a small part of a subscription. To use less, switch off languages in `config/languages.txt`, or lower `MAX_STORIES` in `scripts/morning.py`. The backup runs ask Claude only if no stories have been chosen yet that day.
- Each GitHub job has only the permissions it needs. The job that talks to Claude can't change the repository.

## Credits

Stories belong to their publishers. The website links to each original article.
