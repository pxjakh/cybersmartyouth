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
4. Paste the Google Form link for live sessions beside `liveForm`.
5. Change `open` to `true`.

## Saving sign-ups

Sign-ups go from the website into a private Google Form owned by a parent. While `action` is empty, the course runs in practice mode and sends nothing.

1. In the parent's Google account, make a form with four short-answer questions: Parent name, Parent email, Student first name, Grade. Do not require sign-in or collect email addresses.
2. Publish the form so that anyone with the link can respond.
3. Choose "Get pre-filled link", type a word in each box and copy the link. It contains the form id and an `entry.` number for each question.
4. In `courses.js`, set `action` to `https://docs.google.com/forms/d/e/FORM_ID/formResponse` and fill in the four `entry.` numbers.
5. Send a test sign-up and check that it appears under Responses.

The site cannot tell whether Google accepted a sign-up, so test again after any change to the form. Never put sign-ups in this repository, because anyone can read it.

## Putting it online

In the repository, open Settings, then Pages. Under "Build and deployment", choose "Deploy from a branch", then `main` and `/ (root)`. On a free GitHub account the repository must be public first.
