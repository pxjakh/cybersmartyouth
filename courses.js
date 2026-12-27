// Everything you are likely to change about the courses is in this file.
const program = {
  // Change to true when the videos, quizzes and sign-up are ready. The home page then links to the courses.
  open: false,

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
  liveForm: "",

  passMark: 80
};

// The questions below are placeholders until the final ones are written.
// Each question is: the question, the right answer, two wrong answers, and the clue shown afterwards.
// The page mixes up the order of the questions and answers.
const courses = {
  "3-5": {
    title: "Be the Boss of Your Info",
    name: "Grades 3 to 5",
    grades: [3, 4, 5],
    video: "",  // the YouTube video id, for example "dQw4w9WgXcQ"
    first: [
      ["A pop-up says you won a free tablet and must tap in 60 seconds. What is the best thing to do?", "Close it and tell an adult", "Tap fast before it is gone", "Send it to a friend to try", "A surprise prize with a countdown is a common trick."],
      ["Someone in a game says they work there and need your password. What do you do?", "Keep it secret and tell an adult", "Give it, because they work there", "Give them half of it", "Real game helpers do not need your password."],
      ["Which of these should stay private?", "Your home address", "Your favorite color", "The best pizza topping", "An address tells a stranger where to find you."],
      ["You get a voice message that sounds like your aunt, but it asks for something strange. What do you do?", "Ask a parent to call your aunt", "Do what it says, because it is your aunt's voice", "Reply with your address", "Computers can copy a voice, so check another way."],
      ["You tapped something and now you think it was a trick. What comes first?", "Stop and tell a trusted adult", "Keep it a secret", "Tap more to see what happens", "Telling someone quickly makes it easier to fix."]
    ],
    final: [
      ["An ad says, \"Get 5,000 free gems! Just log in here.\" What is it most likely to be?", "A trick to get your login", "A gift from the game", "A prize you earned", "Free game money is common bait."],
      ["Why do tricks say \"Hurry\"?", "So you act before you think", "So you do not miss dinner", "Because the prize is heavy", "A rush is meant to stop you from checking."],
      ["A player you do not know says, \"I'm your friend from school. What's your password?\" What do you do?", "Say no and ask your friend in person", "Send it, because friends share", "Ask for their password first", "People online can pretend to be someone you know."],
      ["Who should know your passwords?", "Only you and your parent or guardian", "Your best friend", "Anyone who asks nicely", "Even good friends should not have your password."],
      ["A picture online looks very real. What does that prove?", "Nothing by itself, because AI can make pictures", "That it happened", "That the person who posted it is honest", "Looking real is not proof."],
      ["\"Grandma\" sends a message from a new number asking for a gift card code. What is a good way to check?", "Call Grandma on the number your family already has", "Reply to the new number and ask if it is her", "Send the code and ask later", "Use a number you already know, not the one in the message."],
      ["What are the three steps after you spot a trick?", "Stop, block, tell", "Tap, reply, share", "Laugh, copy, send", "Stop, block the sender and tell a trusted adult."],
      ["What can a family code word help you do?", "Check that a caller is really family", "Win more games", "Make your tablet faster", "A copied voice will not know the secret word."],
      ["A message from the library says your book is ready. It has no link and asks for nothing. What does it look like?", "It looks fine, and you can check at the library", "It must be a trick", "You need to send your password", "It asks for nothing secret, and it is easy to check."],
      ["Your friend was fooled by a trick and feels silly. What is the best thing to say?", "It can happen to anyone. Let's tell an adult", "Do not tell anybody", "That would never happen to me", "Tricks are built to fool people, so asking for help is smart."]
    ]
  },
  "6-8": {
    title: "Lock Down Your Digital Life",
    name: "Grades 6 to 8",
    grades: [6, 7, 8],
    video: "",
    first: [
      ["A text says your account will be deleted in 10 minutes unless you log in. Which pressure is it using?", "Urgency", "Friendship", "Reward", "A short deadline pushes you to act before you check."],
      ["A message has perfect spelling and a real-looking logo. What does that tell you?", "Very little, because AI and copying make that easy", "It is safe to open", "It came from the real company", "Check the sender, the link and the request instead."],
      ["A friend's account sends \"vote for me\" with a link to sign in. What is the safest check?", "Ask your friend in person or by phone", "Ask in the same chat", "Open the link to see if it looks real", "If the account was taken over, the same chat reaches the scammer."],
      ["A trader offers a rare game item if you go first. What is the biggest warning sign?", "They want you to give something before you get anything", "The item is rare", "They play the same game as you", "Going first leaves you with no way to get it back."],
      ["You typed your password into a fake page. What should you do first?", "Tell an adult and change the password", "Wait to see if anything happens", "Delete the game", "Acting quickly limits the damage."]
    ],
    final: [
      ["\"This is the principal. Send me the class login now.\" Which pressure tactic is this?", "Authority", "Reward", "Humor", "It uses an important person's title so you will not question it."],
      ["\"You're our 1,000th visitor! Claim your phone.\" Which pressure tactic is this?", "Reward", "Fear", "Authority", "An exciting prize makes people skip the checks."],
      ["Which web address most likely belongs to a company called Bluefox at bluefox.example?", "help.bluefox.example", "bluefox-help.login.example", "bluef0x.example", "Read the end of the address. Extra words and swapped letters are clues."],
      ["You get a call that sounds exactly like your brother asking for money. What should you do?", "Hang up and call him on the number you know", "Ask the caller to prove it by talking more", "Send a small amount to be safe", "AI can clone a voice, so a familiar voice is not proof."],
      ["A video shows a celebrity giving away money. What is the best check?", "Look for it on the celebrity's official account or trusted news", "Look closely at the face", "Read the comments", "Faces can be faked, so check the source."],
      ["Why is it risky to use one password everywhere?", "One stolen password opens all your accounts", "Websites do not allow it", "It is harder to remember", "Thieves try a stolen password on other sites."],
      ["What does two-step sign-in do?", "Asks for a second proof besides your password", "Makes you type your password twice", "Shares your password with a parent", "A thief with only your password is still locked out."],
      ["A site offers a free cheat download and tells you to turn off your antivirus. What is it most likely to be?", "A way to put harmful software on your device", "A faster way to install", "A normal step for games", "Being told to turn off protection is a strong warning sign."],
      ["Someone sends you a sign-in code by mistake and asks you to read it back. What do you do?", "Do not share it, and tell an adult", "Read it back to be polite", "Post it so the owner can find it", "The code may be the key to your own account."],
      ["A friend clicked a bad link and is embarrassed. What helps most?", "Help them tell an adult and change the password now", "Agree to keep it quiet", "Tell them to make a new account and forget it", "Quick help without shame limits the damage."]
    ]
  }
};
