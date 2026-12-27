# Digital Pal 👾

[![Deploy to Netlify](https://github.com/leon-luna-ray/digital-pal/actions/workflows/deploy.yml/badge.svg?branch=master)](https://github.com/leon-luna-ray/digital-pal/actions/workflows/deploy.yml)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Fdigital-pal.rayluna.app&label=website)](https://digital-pal.rayluna.app/)
[![Last commit](https://img.shields.io/github/last-commit/leon-luna-ray/digital-pal/master)](https://github.com/leon-luna-ray/digital-pal/commits/master)
[![Node version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fleon-luna-ray%2Fdigital-pal%2Fmaster%2Fpackage.json&query=%24.engines.node&label=node&color=339933)](./package.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-yellow)](https://opensource.org/licenses/MIT)

A retro virtual pet for your browser, inspired by the digital pets of the 90s. Feed your pal or take it outside!

[🚀 https://digital-pal.rayluna.app/](https://digital-pal.rayluna.app/)

![Digital Pal in dark mode, enjoying some cherries](./docs/images/digital-pal.png)

## Features

- **Four commands:** feed your pal, play, put it to sleep, or go outside and back in.
- **Moods:** your pal can be hungry, bored or sleepy, and turns you down when it isn't in the mood. Playing makes it hungry, going outside and back in makes it sleepy, and a nap leaves it hungry and ready to play again.
- **Light and dark:** starts with your device's setting, and remembers your choice in local storage.
- **Keyboard and screen readers:** every control works by keyboard, and your pal's replies are announced.

## Setup

You need [pnpm](https://pnpm.io/installation) and the Node version in `.nvmrc`.

```sh
nvm install
pnpm install
pnpm dev
```

`pnpm build` writes the site to `dist`, and `pnpm preview` serves that build.

## Next Steps

- Age and birthdays
- House condition
- Score
- Notifications
- Game over

## Technologies

- React
- React Bootstrap
- Vite
- CSS
- Netlify
- GitHub Actions

## Links

- Live site: [https://digital-pal.rayluna.app/](https://digital-pal.rayluna.app/)
- App: [https://digital-pal.netlify.app/](https://digital-pal.netlify.app/)
- Repo: [https://github.com/leon-luna-ray/digital-pal/](https://github.com/leon-luna-ray/digital-pal/)

## License

This project is licensed under the [MIT](https://opensource.org/licenses/MIT) license.

## Contact

Author: Ray Luna

- E-Mail: leon.luna.ray@gmail.com
- GitHub: [leon-luna-ray](https://github.com/leon-luna-ray/)
- Website: [https://www.rayluna.dev/](https://www.rayluna.dev/)
