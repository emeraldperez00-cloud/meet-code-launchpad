# Meet Code Launchpad

Build a responsive Google Meet-inspired homepage based on my uploaded reference screenshot.

### Design requirements

Recreate the same visual layout as the screenshot, using:
- White background.
- Google Meet-style colors.
- Clean, minimal UI.
- Rounded buttons and input fields.
- Light grey borders.
- Similar spacing, sizing, and alignment.

### 1. Header
Include:
- Hamburger menu icon.
- Meet camera logo.
- Help icon.
- Settings icon.
- Blue Upgrade button.
- Google apps grid icon.
- Circular profile icon.

### 2. Meeting input section
Create a horizontal rounded container with:
- Keyboard icon.
- Input placeholder: "Enter a code or link".
- Grey Join button.
- Green circular Plus (+) button.

Functionality:
- Allow users to enter text.
- Enable the Join button when text is entered.
- Clicking Join displays a small "Demo only" notification.
- Clicking Plus opens a dropdown containing:
  1. Start an instant meeting
  2. Create a meeting for later
  3. Schedule in calendar

These are visual demo interactions only. Do not create actual meetings.

### 3. Date section
Display the current date dynamically with a calendar icon.

### 4. Mobile responsiveness
Make the entire page fully responsive:
- Desktop should closely match the reference screenshot.
- Mobile should have properly aligned icons and controls.
- Input field must resize naturally.
- Buttons must remain accessible.
- No overlapping elements.
- No horizontal scrolling.

### 5. Technical requirements
- Use React and Tailwind CSS.
- Use Lucide React icons.
- Keep components clean and reusable.
- Make dropdowns and buttons interactive.
- Use responsive layouts for all screen sizes.

### STRICT INSTRUCTIONS
- Do not include the premium information card.
- Do not add any other cards or sections.
- Do not add a hero section.
- Do not add unnecessary content.
- Do not implement backend, authentication, database, or video calling.
- Do not change the overall design from my reference screenshot.

Build the complete working front-end demo directly in Lovable. Prioritize visual accuracy and mobile responsiveness.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c9f3e076-260a-4658-833f-c0ef4e0924eb).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
