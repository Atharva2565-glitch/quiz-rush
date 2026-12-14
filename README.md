# Quiz Rush

A timed trivia game in vanilla JavaScript — 10 questions against the clock, streak bonuses, lifelines, sounds and a leaderboard. Pick a category, answer fast, and chase the perfect 10/10.

![Gameplay: General Knowledge Q2, Hard question worth up to 788 pts, correct answer highlighted green with "Correct! +638 pts streak ×2"](docs/screenshot.png)

**Live demo:** https://atharva2565-glitch.github.io/quiz-rush/

## How to play

1. Enter your name (saved for the leaderboard) and pick a difficulty:
   - **Easy** — 20s per question · score ×1
   - **Medium** — 15s per question · score ×1.5
   - **Hard** — 10s per question · score ×2
2. Choose one of 6 categories — General Knowledge, Science, History, Geography, Technology, Sports (12 questions each, built in)
3. Answer before the timer bar empties. Keys **1–4** also work.

## Scoring

- Question values: Easy 100 · Medium 200 · Hard 300 points
- **Time bonus** — +5 points per second left on the clock
- **Streak bonus** — +25 per consecutive correct answer (up to +150); a wrong answer or timeout resets it
- Everything is multiplied by your difficulty multiplier — a perfect Hard run with fast answers crosses 10,000 points

## Lifelines (one each per game)

- 🆘 **50-50** — eliminates two wrong options
- ⏱️ **+10 seconds** — adds time to the current question

## More

- Instant feedback (correct turns green, wrong shakes rose), auto-advance, timeout counts as wrong
- Timer pauses fairly when the tab is hidden
- Results screen: score count-up, accuracy, best streak, average answer time, full answer review — and confetti cannons on 60%+
- 🏆 **Leaderboard** (top 10) and per-category bests, persisted in `localStorage`; WebAudio sound effects with mute toggle
- Fully responsive, keyboard accessible, `prefers-reduced-motion` respected

## Run locally

No build step, no dependencies:

```bash
git clone https://github.com/Atharva2565-glitch/quiz-rush.git
cd quiz-rush
python -m http.server 8000
# visit http://localhost:8000
```

## Project structure

```
index.html   # home (setup + categories + leaderboard), game, results screens
styles.css   # indigo/amber arcade theme, timer bars, animations
script.js    # 72-question bank, game loop + timer, scoring/streaks/lifelines,
             # sounds, confetti, localStorage scores
docs/        # screenshot used above
```

## Tech

HTML · CSS · Vanilla JavaScript (WebAudio + Canvas confetti) — no dependencies.

## Author

**Atharva Suryawanshi** — BCA student & developer
Portfolio: https://atharva2565-glitch.github.io/code-with-atharva-portfolio/

## License

MIT — see [LICENSE](LICENSE).
