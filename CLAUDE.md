# Project Guidelines

## About The Project

- This project is my personal portofolio site that should be minimal looking
- This project should support both mobile and desktop view
- Any kind of changes made should be as minimal changes as possible
- There should be typecheck at every last step that is allowed to run automatically but the build itself shouldn't be run with claude but manually on the terminal

## Code Style

- Use camelCase for all variables.
- Use SCREAMING_SNAKE_CASE (CAPS with underscores) for constants.
- Never abbreviate variable names (e.g. don't shorten `tableRow` to `tr`) — always use the full, descriptive name in camelCase.
- always use prettier as a formatter when doing the code

## Stack

- Stack: React + React-Router.
- Prefer Tailwind for styling. Only fall back to `.css` files or `<style>` tags when Tailwind can't achieve the desired style.

## Folder Structure

This project only have Frontends

- Frontend: `/`

## Writing Spec Files

- on the top of the spec files, describe what you do in here briefly, max 3 sentence.
- Before implementing or running any code for a feature, write the spec first and get it approved.
- Spec should include simple explanation that can be understood easily by high school student
- If a spec is long, split it into multiple phases, one file per phase.
- Place spec files in `/docs/specs/<featurename>/<name><phase>.md`.

## Markdown File Naming

- Prefix all markdown filenames with a Unix epoch timestamp: `<timestamp><featurename>.md`.

## Target Device

- This project is built for use on tablets (iPad). Every style must work in both portrait and landscape orientation.
