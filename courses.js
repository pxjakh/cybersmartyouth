// Everything you are likely to change about the courses is in this file.
const program = {
  // Where sign-ups go: a private Google Form. Each "entry" number is one question on that form.
  // While "action" or "email" is empty, the course runs in practice mode and sends nothing. See README.md.
  signup: {
    action: "https://docs.google.com/forms/d/e/1FAIpQLSdj6MsqWkPLedlJ3fbwbfTLQSyapd5M0E5LD4QZhPFGmlNfkg/formResponse",
    parent: "entry.1025829595",
    email: "entry.1880529609",
    student: "entry.1328055742",
    grade: "entry.1569263835",
    confirm: "entry.1452689032",
    heard: "entry.1663858590"
  },

  // Link to the Google Form for live sessions. It shows after the certificate once it is filled in.
  liveForm: "https://forms.gle/JvWAjDwWP6VHg3Ce7",
  liveBy: "Sunday, January 31, 2027",  // last day to sign up for live sessions

  passMark: 80
};

// Each question is: the question, the right answer, two wrong answers, and the clue shown afterwards.
// The page mixes up the order of the questions and answers.
const courses = {
  "3-5": {
    title: "Be the Boss of Your Info",
    open: true,  // false shows "Coming soon" and stops sign-ups
    name: "Grades 3 to 5",
    live: "February 7, February 21 and March 7, 2027",
    grades: [3, 4, 5],
    video: "a2vIopZJviQ",  // the YouTube video id, the part after youtu.be/ in its link
    first: [
      ["What is a scam?", "A trick to get something from you", "A hard level in a game", "A kind of computer", "A scammer wants your money, your account or your information."],
      ["Which one should you keep private online?", "Your home address", "Your favorite animal", "A joke you like", "Your address could help a stranger find you."],
      ["Which password would be hardest to guess?", "Four random words together", "Your pet’s name", "Your birthday", "Long passwords made from random words are much harder to guess."],
      ["You find a new game you want to download. What should you do first?", "Ask an adult", "Download it quickly", "Send it to your friends", "Ask first, before you download, buy or chat with someone new."],
      ["Something online makes you feel worried. What is the best thing to do?", "Tell an adult you trust", "Keep it a secret", "Wait a week to see what happens", "Trusted adults can help, and you are not in trouble."]
    ],
    final: [
      ["A pop-up says, “You won a bike! Type your address to get it.” What does it really want?", "Your information", "To give you a present", "To teach you to ride", "The prize is there to get you excited so you type before you think."],
      ["Someone says, “Tell me your game login and I’ll add free coins.” What could you lose?", "Your account", "Only one game", "Nothing, because coins are free", "With your login, someone can take over your account."],
      ["A player in your game asks, “What’s your favorite food?” What is true?", "It’s usually okay to share", "It tells them where you live", "It opens your account", "Lots of people like the same foods. It can’t help a stranger find you."],
      ["You took a photo by your front door, and the house number shows. What should you do?", "Ask a parent before you post it", "Post it right away", "Post it with your full name", "Photos can give away private facts, like where you live."],
      ["Which one is the best password idea?", "A few random words that don’t go together", "Your first name and your age", "The word “password”", "Random words are long, hard to guess and easy to picture."],
      ["Who should know your password?", "Only your parent or guardian", "Your best friend", "Your whole class", "Keep passwords secret, even from friends."],
      ["A game says, “Buy this hat for only 99 cents!” What should you do?", "Ask an adult first", "Buy it, because it’s cheap", "Use a friend’s account to buy it", "Even small things in games can cost real money."],
      ["Someone new in a game says, “Let’s chat on a different app.” What should you do?", "Stay where you are and show an adult", "Switch apps with them", "Give them your phone number instead", "You can’t see who is really typing, so ask before you chat with someone new."],
      ["Why should you pick three trusted adults, not just one?", "If one is busy, you can go to the next", "So they can guess your password", "So you never have to tell anyone", "Keep going until somebody listens."],
      ["You typed your phone number into a website, and now you’re worried. What should you do?", "Tell a trusted adult right away", "Hide it so you don’t get in trouble", "Type it in again", "Tricks fool grown-ups too. Telling someone quickly makes it easier to fix."]
    ]
  },
  "6-8": {
    title: "Lock Down Your Digital Life",
    open: true,
    name: "Grades 6 to 8",
    live: "February 14, February 28 and March 14, 2027",
    grades: [6, 7, 8],
    video: "VjsTbjv-JYg",
    first: [
      ["What are scammers usually after?", "Money, accounts or information", "Only cash", "Only famous people", "One stolen account or detail can help them get more."],
      ["What is a digital footprint?", "The trail you leave online", "A fitness app", "A type of password", "It includes your posts, photos, comments and usernames."],
      ["What does two-step sign-in do?", "Asks for something else after your password", "Makes you type your password twice", "Signs you in to two apps at once", "A stolen password alone isn’t enough to get in."],
      ["Which permission does a flashlight app need?", "The light", "Your contacts", "Your location", "Ask if the app needs it to do its job."],
      ["Why should you turn on automatic updates?", "They fix security holes", "They make your posts private", "They replace your passwords", "Updates close gaps that attackers could use."]
    ],
    final: [
      ["A message has perfect spelling and mentions your team’s name. What does that prove?", "Nothing on its own", "That it’s real", "That a friend sent it", "AI tools can write clean, personal messages. Look at what the message wants."],
      ["You get a link: “Your game account will be deleted. Log in here to save it.” What should you do?", "Open the game yourself and check", "Log in with the link", "Reply and ask if it’s real", "A fake login page can look real and save whatever you type."],
      ["Which username gives a stranger the fewest clues?", "PixelPancake", "emma_tennis_2013", "carlos.lincolnmiddle", "A good username leaves out your name, school, sport and birth year."],
      ["You’re at a concert and want to post about it. What is the safest choice?", "Post after you leave", "Post live with your location on", "Post your seat number", "Posting later doesn’t show strangers where you are right now."],
      ["A shopping site leaks your password, and you also used it for your email. What should you do?", "Change it everywhere you used it", "Change it only on the shopping site", "Add a 1 to the end of it", "Start with email, because password reset links usually go there."],
      ["Someone who says they’re from an app’s help team asks for your sign-in code. What should you do?", "Don’t share it with anyone", "Send it, because they’re from support", "Send only half of it", "The code is the second lock on your account."],
      ["A drawing app asks for your contacts and your location. What should you do?", "Don’t allow either one", "Allow both to be polite", "Allow only your contacts", "A drawing app doesn’t need them to do its job."],
      ["Which place is the safest choice for getting a new app?", "Your device’s official app store", "A link in a group chat", "A pop-up ad", "Apps there are checked. Still look at who made it, and ask a parent."],
      ["You’re checking your privacy settings. Which choice protects you most?", "Private profile, messages from people you know", "Public profile, messages from anyone", "Public profile, location always on", "Check it together with a parent."],
      ["You typed your password into a page that now looks fake. What should you do first?", "Tell a trusted adult and change the password", "Wait to see if anything happens", "Delete the page from your history and forget it", "Acting quickly makes it easier to fix, and it happens to adults too."]
    ]
  }
};
