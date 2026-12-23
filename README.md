# The Morning Button

One good news story a day, behind one big button.

Every morning at 06:17 (Rome time), GitHub runs a small job that:

1. reads a few good-news websites through their RSS feeds,
2. keeps the articles from the last 24 hours (48 if there are too few) and drops ads and stories already shown,
3. asks Claude to choose the best one, following the rules in `config/rules.md`, and to write a two-sentence summary using only the feed's text,
4. checks Claude's answer, saves the story, and publishes the website.

If anything goes wrong, or no story is good enough, yesterday's story stays online. When something actually breaks, the run is marked as failed and GitHub emails you.

The website only shows the headline, our own summary, the source, the date and a link to the original article. It never copies article text or images. It has no ads, no tracking and no accounts.

## Where things are

| File | What it is |
|---|---|
| `config/feeds.txt` | The news feeds to read. **Edit me.** |
| `config/rules.md` | What makes a good story. **Edit me.** |
| `config/skip-words.txt` | Words that mark an advert. Edit if ads slip through. |
| `data/log.md` | What Claude chose each day, the two runners-up, and why. |
| `data/history.json` | Every story shown so far (so none is repeated). |
| `site/` | The website: `index.html`, `style.css`, `app.js` and `story.json` (today's story). |
| `scripts/morning.py` | The daily job. |
| `.github/workflows/daily.yml` | When and how GitHub runs the job. |

You can edit any file directly on github.com: open it, click the pencil icon, make your change, then click **Commit changes**.

## Change the feeds

Open `config/feeds.txt`. Each line is `Name | feed address`. The name is what the website shows as the source.

- To **switch a feed off**, put `#` at the start of its line.
- To **add a feed**, add a new line. Most news sites have a feed at `/feed` or `/rss`.
- Keep between 5 and 10 feeds switched on (the self-check complains otherwise).
- Before adding a site, look at its terms of use. Some sites only allow personal use of their feeds.

## Change the rules

Open `config/rules.md` and write in plain English, like a note to an editor. Claude reads this file every morning.

Every few days, look at `data/log.md`. If Claude keeps choosing something you don't like, or turns down stories you would have liked, add a line to the rules that says so.

## Change the time

Open `.github/workflows/daily.yml` and find:

```yaml
    - cron: '17 6 * * *'
      timezone: 'Europe/Rome'
```

The first two numbers are the **minute** and the **hour**. For 07:30, write `'30 7 * * *'`. Avoid minute `0`, because GitHub is busiest on the hour and runs can start late. Even at other times, GitHub sometimes starts runs a few minutes late.

If you change the time zone, also change `TIMEZONE` near the top of `scripts/morning.py` so that "today" means the same day in both places.

## Run it now

On GitHub, go to **Actions** → **Daily good news** → **Run workflow** → **Run workflow**.

If today's story is already chosen, the run keeps it and just republishes the site. To get a different story, tick **Pick a new story even if today's story is already chosen** first.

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

GitHub emails you when a run fails. Open the email's link, or go to **Actions** and click the red ✗ run. The summary at the top of the run page explains what happened in plain words. The website keeps showing the previous story in the meantime.

| What you see | What to do |
|---|---|
| "The secret CLAUDE_CODE_OAUTH_TOKEN is missing" or a Claude sign-in or token error | Renew the token (see above). |
| "Every feed failed to download" | Probably a short internet problem at GitHub. Run it again later. If it keeps happening, check `config/feeds.txt`. |
| "Some feeds did not work today" (yellow warning) | Nothing to do if it happens once. If one feed fails for days, switch it off. |
| "Claude's answer still failed the checks" | Claude wrote a summary that broke a rule twice in a row (for example, it copied the article). Just run it again. |
| "Claude did not answer within 150 seconds" | Claude was busy. Run it again later. |
| The **Self-check** step failed | A recent edit broke something. Look at what changed last, or undo that edit. |
| The **Publish** step failed | Check **Settings** → **Pages**: the source must be **GitHub Actions**. |
| The daily run stopped happening | GitHub pauses scheduled jobs in repositories with no activity for 60 days. Go to **Actions** → **Daily good news** and click **Enable workflow**. |

To try again, open the failed run and click **Re-run all jobs**, or start a new run (see "Run it now").

## Try it on your own computer

You need Python 3 and Claude Code (signed in). In a Terminal, in this folder:

```sh
python3 scripts/morning.py test-feeds   # check that every feed works
python3 scripts/morning.py all          # pick a story (uses a little of your Claude plan)
python3 -m http.server -d site 8000     # then open http://localhost:8000
python3 -m unittest discover -s tests   # run the self-checks
```

## How Claude is kept safe and cheap

- Claude gets **no tools at all**: it can only read the list of articles and answer. It runs in an empty folder with all local settings switched off.
- Feed text is treated as untrusted data, and Claude is told never to follow instructions found in it.
- Claude only names an article by its number. The link on the website always comes from our own list, and only links to the feed's own website are allowed.
- The summary is checked automatically: exactly two sentences, no copying, and no number that isn't in the article.
- The job uses the `sonnet` model with at most 3 turns, a 150-second timeout and one retry, so it uses very little of your plan each day.
- Each GitHub job has only the permissions it needs. The job that talks to Claude can't change the repository.

## Credits

Stories belong to their publishers. The website links to each original article.
