# Forest Focus

A Pomodoro-style focus timer with a calm forest theme. Work in focused blocks, take short breaks, and track tasks—all with a single-page web app.

## Features

- **Pomodoro timer** — Deep Work (work) and Forest Rest (short break) phases
- **Configurable durations** — Set work and break lengths in minutes
- **Task list** — Add tasks, mark them done, and remove them (persisted in browser storage)
- **Keyboard shortcut** — Press **Space** to start/pause the timer (when not typing in the task input)
- **Responsive layout** — Glass-style UI that works on different screen sizes

## Project Structure

```
pomodoro/
├── index.html          # Main HTML structure
├── css/
│   └── styles.css      # All styles (variables, layout, components)
├── js/
│   └── app.js          # Timer logic, task list, and event handlers
├── images/
│   └── thick-forest-3840x2160-14776.jpg   # Background image
└── README.md
```

## How to Run

No build step required. Open `index.html` in a browser, or serve the folder with any static file server:

```bash
# Example with Python
python3 -m http.server 8000

# Example with Node (npx)
npx serve .
```

Then visit `http://localhost:8000` (or the URL your server shows).

## Usage

1. **Start / Pause** — Use the buttons or press **Space**.
2. **Reset** — Resets the current phase to the configured work duration.
3. **Adjust Environment** — Opens settings to change work and break lengths (in minutes).
4. **Tasks** — Type in the input and click **Add** or press **Enter**. Check off or delete tasks as needed. Tasks are saved in `localStorage`.

## Tech Stack

- Plain HTML, CSS, and JavaScript (no frameworks)
- Google Fonts: Nunito, Quicksand
- CSS custom properties for theming (moss, bark, leaf, glass colors)
- `localStorage` for persisting the task list

## Next Steps

- Adding spotify widget and sound playing with toggle buttons on top
- fixing the settings bug
- adding task historu
- notification sound
- theme change button and a list of new themes ( city, cafe etc.)

## License

Use and modify as you like.

