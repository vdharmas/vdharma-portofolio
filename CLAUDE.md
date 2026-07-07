# Project Guidelines

## Code Style

- Use camelCase for all variables.
- Use SCREAMING_SNAKE_CASE (CAPS with underscores) for constants.
- Never abbreviate variable names (e.g. don't shorten `tableRow` to `tr`) — always use the full, descriptive name in camelCase.

## Stack

- Stack: React + React-Router.
- Prefer SSR whenever possible.
- Prefer Tailwind for styling. Only fall back to `.css` files or `<style>` tags when Tailwind can't achieve the desired style.

## Folder Structure

This project only have Frontends

- Frontend: `/`

## Writing Spec Files

- on the top of the spec files, describe what you do in here briefly, max 3 sentence.
- Before implementing or running any code for a feature, write the spec first and get it approved.
- Specs should be as detailed as possible, including code samples, and written to be readable by users.
- If a spec is long, split it into multiple phases, one file per phase.
- Place spec files in `/docs/specs/<featurename>/<name><phase>.md`.
- Always include clear explanation why and what are you doing

## Markdown File Naming

- Prefix all markdown filenames with a Unix epoch timestamp: `<timestamp><featurename>.md`.

## Target Device

- This project is built for use on tablets (iPad). Every style must work in both portrait and landscape orientation.
