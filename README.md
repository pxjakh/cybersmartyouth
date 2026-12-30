# CyberSmart Youth website

The site is plain files with no build step.

- `index.html`: the home page
- `course.html`: sign-up, first quiz, video, final quiz and certificate
- `courses.js`: the questions, video links, pass mark and sign-up settings

## Opening the courses

In `courses.js`:

1. Paste each YouTube video id beside `video`.
2. Check the questions. The right answer is always the second item in the list.
3. Set up sign-ups, as below.
4. Paste the Google Form link for live sessions beside `liveForm`. The live dates are beside `live` in each course, and the sign-up deadline is beside `liveBy`. Families can join live sessions without taking a course, so the home page links to the form too.
5. Change `open` to `true` for each course that is ready. The other one stays "Coming soon" and cannot be signed up for.

## Saving sign-ups

Sign-ups go from the website into a private Google Form. While `action` or `email` is empty in `courses.js`, the course runs in practice mode and sends nothing.

1. The form needs these questions: parent's name, parent's email, student's first name (all short answer), grade (dropdown, 3rd to 8th), the parent confirmation (checkbox) and "How did you hear about us?" (short answer).
2. Do not require sign-in or collect email addresses in the form's settings. Publish it for anyone with the link.
3. Each question has an `entry.` number, which shows in the link from "Pre-fill form". Put the numbers in `courses.js`.
4. If you change the grade choices or the confirmation wording on the form, change them in `course.html` too. They must match exactly.
5. Send a test sign-up and check that it appears under Responses.

The site cannot tell whether Google accepted a sign-up, so test again after any change to the form. Never put sign-ups in this repository, because anyone can read it.

## Feedback

The feedback form on the home page goes to the program email. While `feedback` in `index.html` is empty, it opens the visitor's email app. To send it straight from the page, signed in to the program's Google account:

1. At script.google.com, make a new project and replace its code with `feedback-script.txt`.
2. Choose Deploy, New deployment, Web app. Set "Execute as" to yourself and "Who has access" to Anyone.
3. Paste the web app address, which ends in `/exec`, beside `feedback`, and send a test.

The script emails the feedback and saves nothing else. It never asks for names or contact details, because children use this site.

## Putting it online

In the repository, open Settings, then Pages. Under "Build and deployment", choose "Deploy from a branch", then `main` and `/ (root)`. On a free GitHub account the repository must be public first.
