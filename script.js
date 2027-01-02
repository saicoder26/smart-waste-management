const classForm = document.getElementById("classForm");
const setupCard = document.getElementById("setupCard");
const lessonCard = document.getElementById("lessonCard");
const topicSelect = document.getElementById("topic");
const difficultySelect = document.getElementById("difficulty");
const languageSelect = document.getElementById("language");
const questionText = document.getElementById("questionText");
const lessonTopic = document.getElementById("lessonTopic");
const answerStatus = document.getElementById("answerStatus");
const statusText = document.getElementById("statusText");
const statusIcon = document.getElementById("statusIcon");
const listeningIndicator = document.getElementById("listeningIndicator");
const retryButton = document.getElementById("retryButton");
const abacusDisplay = document.getElementById("abacusDisplay");
const progressFill = document.getElementById("progressFill");
const questionCount = document.getElementById("questionCount");
const progressPercent = document.getElementById("progressPercent");
const endButton = document.getElementById("endButton");
const newClassButton = document.getElementById("newClassButton");
const startButton = document.getElementById("startButton");
const teacherBubble = document.getElementById("teacherBubble");
const robot = document.getElementById("robot");
const humanTeacher = document.getElementById("humanTeacher");
const appearanceToggle = document.getElementById("appearanceToggle");
const characterToggle = document.getElementById("characterToggle");
const browserHint = document.getElementById("browserHint");

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const lessonLength = 10;
const answerReadyDelay = 700;
const questionTransitionDelay = 200;
const interimAnswerDelay = 1400;

const spellingWords = {
  easy: ["cat", "sun", "book", "fish", "tree", "milk", "green", "happy", "plant", "smile"],
  medium: ["garden", "rainbow", "picture", "morning", "teacher", "journey", "country", "library", "beautiful", "wonderful"],
  hard: ["adventure", "celebrate", "imagination", "knowledge", "environment", "independent", "extraordinary", "responsibility", "communication", "determination"]
};

const sentenceSets = {
  easy: ["The sun is bright.", "I like my book.", "Birds can fly high.", "We play in the park.", "My dog is very kind.", "The red ball rolled under the table.", "My friend has a yellow kite.", "We eat apples after school.", "A small fish swims in the pond.", "I can see stars at night."],
  medium: ["The little bird sang a happy song.", "We learn something new every day.", "My sister planted flowers in the garden.", "The bright moon shone over the quiet lake.", "Our class visited the library after lunch.", "Fresh snow covered the quiet garden overnight.", "Our teacher read an exciting story to the class.", "Several butterflies landed on the purple flowers.", "The friendly puppy followed us all the way home.", "We packed sandwiches before our afternoon trip."],
  hard: ["Curious students discover new ideas by asking thoughtful questions.", "The tiny seed grew into a beautiful flower after the spring rain.", "Working together helps our community become a kinder place.", "A good story can take your imagination on a wonderful journey.", "The scientist carefully recorded each result in her notebook.", "Although the rain had stopped, tiny drops still sparkled on every leaf.", "Careful planning helped the team finish the science project before Friday.", "Whenever we share ideas, we discover new ways to solve problems.", "The young astronomer recorded the planet’s movement in her notebook.", "Because the path was muddy, the hikers walked slowly toward the bridge."]
};

const abacusPrompts = [
  "Look at the abacus. How many beads can you count?",
  "Count the beads. How many are there?",
  "How many beads do you see on the abacus?",
  "Tell me the total number of beads.",
  "Can you count all the beads?",
  "How many beads are shown on the counting frame?",
  "Count each bead and tell me the total.",
  "How many beads are on the board?",
  "Look closely. What is the bead total?",
  "How many beads can you see altogether?"
];

const teluguAbacusPrompts = [
  "లెక్కల పలకపై ఉన్న పూసలు ఎన్ని?",
  "పలకలోని పూసలను లెక్కించి చెప్పండి.",
  "ఇక్కడ మొత్తం ఎన్ని పూసలు కనిపిస్తున్నాయి?",
  "ఈ లెక్కల పలకలో పూసల సంఖ్య ఎంత?",
  "పూసలన్నీ కలిపి ఎన్ని ఉన్నాయి?",
  "కనిపిస్తున్న పూసలను లెక్కించండి. ఎన్ని?",
  "ఈ పలకపై ఎన్ని పూసలున్నాయి?",
  "పూసలను ఒక్కొక్కటిగా లెక్కిస్తే మొత్తం ఎంత?",
  "లెక్కల పలకలోని పూసలు ఎన్ని ఉన్నాయో చెప్పండి.",
  "మొత్తం పూసల సంఖ్యను చెప్పండి."
];

const numberWords = {
  zero: 0, oh: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
  ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16,
  seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50,
  sixty: 60, seventy: 70, eighty: 80, ninety: 90, hundred: 100
};

const teluguNumberWords = {
  "సున్నా": 0, "ఒకటి": 1, "ఒక్కటి": 1, "రెండు": 2, "మూడు": 3, "నాలుగు": 4,
  "ఐదు": 5, "ఆరు": 6, "ఏడు": 7, "ఎనిమిది": 8, "తొమ్మిది": 9, "పది": 10,
  "పదకొండు": 11, "పన్నెండు": 12, "పదమూడు": 13, "పద్నాలుగు": 14, "పదిహేను": 15,
  "పదహారు": 16, "పదిహేడు": 17, "పద్దెనిమిది": 18, "పంతొమ్మిది": 19, "ఇరవై": 20,
  "ముప్పై": 30, "నలభై": 40, "యాభై": 50, "అరవై": 60, "డెబ్బై": 70, "ఎనభై": 80,
  "తొంభై": 90, "వంద": 100, "వందల": 100, "నూట": 100
};

const teluguUnits = [
  "సున్నా", "ఒకటి", "రెండు", "మూడు", "నాలుగు", "ఐదు", "ఆరు", "ఏడు", "ఎనిమిది", "తొమ్మిది",
  "పది", "పదకొండు", "పన్నెండు", "పదమూడు", "పద్నాలుగు", "పదిహేను", "పదహారు", "పదిహేడు", "పద్దెనిమిది", "పంతొమ్మిది"
];
const teluguTens = ["", "", "ఇరవై", "ముప్పై", "నలభై", "యాభై", "అరవై", "డెబ్బై", "ఎనభై", "తొంభై"];

const letterNames = {
  ay: "a", bee: "b", be: "b", see: "c", sea: "c", cee: "c", dee: "d", eee: "e", ef: "f",
  gee: "g", aitch: "h", haitch: "h", eye: "i", jay: "j", kay: "k", el: "l", ell: "l",
  em: "m", en: "n", oh: "o", pee: "p", cue: "q", queue: "q", are: "r", ess: "s",
  tee: "t", you: "u", vee: "v", doubleyou: "w", ex: "x", why: "y", zee: "z", zed: "z"
};

let active = false;
let showingRobot = false;
let currentQuestion = null;
let recognition = null;
let recognitionStarted = false;
let listeningForAnswer = false;
let recognitionError = "";
let answerArmTimer = null;
let recognitionRestartTimer = null;
let interimAnswerTimer = null;
let latestTranscript = "";
let answered = 0;
let promptToken = 0;
let retryTimer = null;
let handlingAnswer = false;
let askedQuestionKeys = new Set();
let abacusPromptDeck = [];
let teluguAbacusPromptDeck = [];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(items) {
  const result = items.slice();
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = randomInt(0, index);
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function getDifficultyRange() {
  return {
    easy: { max: 10, table: 5, abacus: 10 },
    medium: { max: 20, table: 10, abacus: 15 },
    hard: { max: 50, table: 20, abacus: 20 }
  }[difficultySelect.value];
}

function numberInTelugu(value) {
  if (!Number.isInteger(value) || value < 0 || value > 999) return String(value);
  if (value < 20) return teluguUnits[value];
  if (value < 100) {
    const tens = teluguTens[Math.floor(value / 10)];
    const units = value % 10;
    return units ? `${tens} ${teluguUnits[units]}` : tens;
  }

  const hundreds = Math.floor(value / 100);
  const remainder = value % 100;
  const hundredText = hundreds === 1 ? "నూట" : `${teluguUnits[hundreds]} వందల`;
  if (remainder) return `${hundredText} ${numberInTelugu(remainder)}`;
  return hundreds === 1 ? "వంద" : `${teluguUnits[hundreds]} వందలు`;
}

function makeQuestion() {
  const topic = topicSelect.value;
  const difficulty = difficultySelect.value;
  const range = getDifficultyRange();
  let first;
  let second;
  let answer;
  let prompt;
  let teluguPrompt;

  if (topic === "addition") {
    first = randomInt(1, range.max);
    second = randomInt(1, range.max);
    answer = first + second;
    prompt = `What is ${first} plus ${second}?`;
    teluguPrompt = `${numberInTelugu(first)} కు ${numberInTelugu(second)} కలిపితే ఎంత?`;
  } else if (topic === "subtraction") {
    first = randomInt(1, range.max);
    second = randomInt(1, first);
    answer = first - second;
    prompt = `What is ${first} minus ${second}?`;
    teluguPrompt = `${numberInTelugu(first)} లో నుంచి ${numberInTelugu(second)} తీసేస్తే ఎంత?`;
  } else if (topic === "multiplication") {
    first = randomInt(2, difficulty === "easy" ? 5 : difficulty === "medium" ? 10 : 20);
    second = randomInt(2, difficulty === "easy" ? 5 : difficulty === "medium" ? 10 : 20);
    answer = first * second;
    prompt = `What is ${first} times ${second}?`;
    teluguPrompt = `${numberInTelugu(first)} సార్లు ${numberInTelugu(second)} అంటే ఎంత?`;
  } else if (topic === "division") {
    second = randomInt(2, difficulty === "easy" ? 5 : difficulty === "medium" ? 10 : 12);
    answer = randomInt(2, difficulty === "hard" ? 20 : 12);
    first = second * answer;
    prompt = `What is ${first} divided by ${second}?`;
    teluguPrompt = `${numberInTelugu(first)} ను ${numberInTelugu(second)} తో భాగిస్తే ఫలితం ఎంత?`;
  } else if (topic === "tables") {
    first = randomInt(1, 20);
    second = randomInt(1, range.table);
    answer = first * second;
    prompt = `In the ${first} times table, what is ${first} times ${second}?`;
    teluguPrompt = `${numberInTelugu(first)} గుణకార పట్టికలో, ${numberInTelugu(first)} సార్లు ${numberInTelugu(second)} అంటే ఎంత?`;
  } else if (topic === "abacus") {
    answer = randomInt(1, range.abacus);
    prompt = "";
    teluguPrompt = "";
  } else if (topic === "spelling") {
    answer = spellingWords[difficulty][randomInt(0, spellingWords[difficulty].length - 1)];
    prompt = `Spell the word ${answer}. Say the letters aloud.`;
    teluguPrompt = `ఈ ఇంగ్లీష్ పదాన్ని అక్షరాలుగా చెప్పండి: ${answer}.`;
  } else {
    const sentence = sentenceSets[difficulty][randomInt(0, sentenceSets[difficulty].length - 1)];
    answer = sentence;
    const words = sentence.replace(/[.!?]/g, "").split(" ");
    const scrambledWords = shuffle(words).join(", ");
    prompt = `Make a sentence with these words: ${scrambledWords}.`;
    teluguPrompt = `ఈ పదాలను సరైన క్రమంలో చెప్పి ఇంగ్లీష్ వాక్యం చేయండి: ${scrambledWords}.`;
  }

  let key;
  if (topic === "addition" || topic === "multiplication") {
    key = `${topic}:${Math.min(first, second)}:${Math.max(first, second)}`;
  } else if (topic === "subtraction" || topic === "division" || topic === "tables") {
    key = `${topic}:${first}:${second}`;
  } else {
    key = `${topic}:${answer}`;
  }
  return { topic, answer, prompt, teluguPrompt, key };
}

function makeUniqueQuestion() {
  for (let attempt = 0; attempt < 1000; attempt += 1) {
    const question = makeQuestion();
    if (askedQuestionKeys.has(question.key)) continue;
    askedQuestionKeys.add(question.key);
    if (question.topic === "abacus") {
      question.prompt = abacusPromptDeck.pop();
      question.teluguPrompt = teluguAbacusPromptDeck.pop();
    }
    return question;
  }
  return null;
}

function resetQuestionHistory() {
  askedQuestionKeys.clear();
  abacusPromptDeck = shuffle(abacusPrompts);
  teluguAbacusPromptDeck = shuffle(teluguAbacusPrompts);
}

function getPrompts(question) {
  if (languageSelect.value === "te") return [{ text: question.teluguPrompt, lang: "te-IN" }];
  if (languageSelect.value === "bi") {
    return [
      { text: question.prompt, lang: "en-US" },
      { text: question.teluguPrompt, lang: "te-IN" }
    ];
  }
  return [{ text: question.prompt, lang: "en-US" }];
}

function setStatus(message, kind) {
  answerStatus.classList.remove("is-correct", "is-wrong", "is-error");
  if (kind) answerStatus.classList.add(`is-${kind}`);
  statusIcon.textContent = kind === "correct" ? "✓" : kind === "wrong" ? "↻" : kind === "error" ? "!" : "✦";
  statusText.textContent = message;
}

function setTeacherCharacter(useRobot) {
  showingRobot = useRobot;
  robot.hidden = !useRobot;
  humanTeacher.hidden = useRobot;
  characterToggle.setAttribute("aria-pressed", String(useRobot));
  characterToggle.innerHTML = useRobot
    ? 'Meet teacher <span aria-hidden="true">↗</span>'
    : 'Meet Robo <span aria-hidden="true">↗</span>';
  document.querySelector(".teacher-stage").setAttribute(
    "aria-label",
    useRobot ? "Your friendly robot teacher" : "Your friendly cartoon AI teacher"
  );
}

function toggleAppearance() {
  const isDark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  appearanceToggle.setAttribute("aria-pressed", String(isDark));
  appearanceToggle.setAttribute("aria-label", isDark ? "Switch to light appearance" : "Switch to dark appearance");
  appearanceToggle.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
  appearanceToggle.querySelector(".theme-label").textContent = isDark ? "Day" : "Night";
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#17162a" : "#f4f2ff";
}

function selectVoice(lang) {
  if (!("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  const languagePrefix = lang.toLowerCase().split("-")[0];
  if (languagePrefix === "te") {
    return voices.find(voice => voice.lang.toLowerCase() === "te-in") ||
      voices.find(voice => voice.lang.toLowerCase().startsWith("te")) ||
      null;
  }
  return voices.find(voice => voice.lang.toLowerCase().startsWith(languagePrefix)) || null;
}

function pauseRecognitionForSpeech() {
  listeningForAnswer = false;
  window.clearTimeout(answerArmTimer);
  window.clearTimeout(recognitionRestartTimer);
  window.clearTimeout(interimAnswerTimer);
  latestTranscript = "";
  setListening(false);
}

function speakSequence(lines, onComplete, allowInactive) {
  const token = ++promptToken;
  pauseRecognitionForSpeech();
  if (!("speechSynthesis" in window)) {
    document.body.classList.remove("is-speaking");
    onComplete();
    return;
  }

  window.speechSynthesis.cancel();
  document.body.classList.add("is-speaking");
  let index = 0;

  function speakNext() {
    if ((!active && !allowInactive) || token !== promptToken) return;
    if (index >= lines.length) {
      document.body.classList.remove("is-speaking");
      onComplete();
      return;
    }

    const line = lines[index];
    const utterance = new SpeechSynthesisUtterance(line.text);
    utterance.lang = line.lang;
    const voice = selectVoice(line.lang);
    if (voice) utterance.voice = voice;
    const isTelugu = line.lang.toLowerCase().startsWith("te");
    utterance.rate = isTelugu ? 0.84 : 1;
    utterance.pitch = isTelugu ? 1 : 1.08;
    if (isTelugu && !voice) {
      browserHint.textContent = "No Telugu text-to-speech voice is available in this browser. Add a Telugu voice in Chrome or your device’s speech settings for clearer pronunciation.";
      browserHint.classList.add("is-warning");
    } else if (isTelugu && voice) {
      browserHint.classList.remove("is-warning");
    }
    utterance.onend = () => {
      index += 1;
      speakNext();
    };
    utterance.onerror = () => {
      index += 1;
      speakNext();
    };
    window.speechSynthesis.speak(utterance);
  }

  speakNext();
}

function setListening(isListening) {
  listeningIndicator.hidden = !isListening;
  if (isListening) retryButton.hidden = true;
  document.body.classList.toggle("is-listening", isListening);
}

function startListening() {
  if (!active || handlingAnswer) return;
  if (!SpeechRecognition) {
    setStatus("Voice recognition isn't available here. Try Chrome or Edge.", "error");
    browserHint.textContent = "This browser does not support voice recognition. Open the page in Chrome or Edge to take a voice lesson.";
    return;
  }

  listeningForAnswer = false;
  setListening(false);
  setStatus("Get ready. Speak when the listening indicator appears.", "");

  if (!recognition) {
    recognition = new SpeechRecognition();
    const englishAnswer = topicSelect.value === "spelling" || topicSelect.value === "sentences";
    recognition.lang = languageSelect.value === "te" && !englishAnswer ? "te-IN" : "en-IN";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.maxAlternatives = 3;

    recognition.onresult = event => {
      if (!active || !listeningForAnswer || handlingAnswer) return;
      const result = event.results[event.resultIndex];
      const transcripts = Array.from(result).map(alternative => alternative.transcript);
      const studentAnswers = transcripts.filter(transcript => !isTeacherSpeech(transcript));
      if (studentAnswers.length === 0) return;
      latestTranscript = studentAnswers.find(candidate => isCorrect(candidate, currentQuestion)) || studentAnswers[0];
      setStatus(`I hear: “${latestTranscript}”`, "");
      window.clearTimeout(interimAnswerTimer);

      if (result.isFinal) {
        submitRecognizedAnswer(latestTranscript);
      } else {
        interimAnswerTimer = window.setTimeout(() => {
          if (listeningForAnswer && !handlingAnswer && latestTranscript) {
            submitRecognizedAnswer(latestTranscript);
          }
        }, interimAnswerDelay);
      }
    };

    recognition.onerror = event => {
      recognitionError = event.error || "unknown";
      if (recognitionError === "no-speech" || recognitionError === "aborted") return;
      recognitionStarted = false;
      listeningForAnswer = false;
      setListening(false);
      if (recognitionError === "not-allowed" || recognitionError === "service-not-allowed") {
        setStatus("Microphone access was blocked. Allow it in your browser settings, then tap Listen again.", "error");
        retryButton.hidden = false;
        teacherBubble.textContent = "Allow your microphone to join class.";
      } else {
        if (recognitionError === "network") {
          setStatus("The browser’s speech service couldn’t connect. Check your internet and try again.", "error");
        } else {
          setStatus("I couldn’t use the microphone. Check its permission and connection, then try again.", "error");
        }
        retryButton.hidden = false;
        teacherBubble.textContent = "Let’s check your microphone.";
      }
    };

    recognition.onend = () => {
      recognitionStarted = false;
      if (!active || handlingAnswer || !listeningForAnswer) return;
      if (recognitionError && recognitionError !== "no-speech" && recognitionError !== "aborted") return;
      setStatus("Still listening — reconnecting the microphone…", "");
      window.clearTimeout(recognitionRestartTimer);
      recognitionRestartTimer = window.setTimeout(() => {
        if (!active || handlingAnswer || !listeningForAnswer || recognitionStarted) return;
        recognitionError = "";
        try {
          recognition.start();
          recognitionStarted = true;
        } catch {
          listeningForAnswer = false;
          setListening(false);
          setStatus("The microphone couldn’t restart. Tap Listen again to retry.", "error");
          retryButton.hidden = false;
        }
      }, 300);
    };
  }

  if (!recognitionStarted) {
    recognitionError = "";
    try {
      recognition.start();
      recognitionStarted = true;
    } catch {
      recognitionStarted = false;
      setStatus("The microphone couldn’t start. Check its permission, then tap Listen again.", "error");
      retryButton.hidden = false;
      return;
    }
  }

  window.clearTimeout(answerArmTimer);
  answerArmTimer = window.setTimeout(() => {
    if (!active || handlingAnswer) return;
    if (!recognitionStarted) {
      recognitionError = "";
      try {
        recognition.start();
        recognitionStarted = true;
      } catch {
        setStatus("The microphone couldn’t restart. Tap Listen again to retry.", "error");
        retryButton.hidden = false;
        return;
      }
    }
    listeningForAnswer = true;
    setListening(true);
    setStatus("I’m listening. Say your answer out loud!", "");
  }, answerReadyDelay);
}

function submitRecognizedAnswer(transcript) {
  if (!active || !listeningForAnswer || handlingAnswer || !transcript) return;
  window.clearTimeout(answerArmTimer);
  window.clearTimeout(recognitionRestartTimer);
  window.clearTimeout(interimAnswerTimer);
  latestTranscript = "";
  listeningForAnswer = false;
  handlingAnswer = true;
  setListening(false);
  checkAnswer(transcript);
}

function renderAbacus(count) {
  abacusDisplay.replaceChildren();
  abacusDisplay.hidden = currentQuestion.topic !== "abacus";
  if (currentQuestion.topic !== "abacus") return;

  const rowCount = Math.ceil(count / 10);
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
    const row = document.createElement("div");
    row.className = "abacus-row";
    const beadsOnRow = Math.min(10, count - rowIndex * 10);
    for (let beadIndex = 0; beadIndex < beadsOnRow; beadIndex += 1) {
      const bead = document.createElement("span");
      bead.className = "abacus-bead";
      bead.setAttribute("aria-hidden", "true");
      row.appendChild(bead);
    }
    abacusDisplay.appendChild(row);
  }
  abacusDisplay.setAttribute("aria-label", `Abacus with ${count} beads`);
}

function updateProgress() {
  const percent = Math.round((answered / lessonLength) * 100);
  progressFill.style.width = `${percent}%`;
  progressPercent.textContent = `${percent}%`;
  questionCount.textContent = answered >= lessonLength ? "Class complete!" : `Question ${answered + 1} of ${lessonLength}`;
}

function askCurrentQuestion() {
  if (!active) return;
  window.clearTimeout(retryTimer);
  handlingAnswer = false;
  if (answered >= lessonLength) {
    finishClass();
    return;
  }

  currentQuestion = makeUniqueQuestion();
  if (!currentQuestion) {
    active = false;
    setStatus("I couldn’t make a new question. Please end class and start again.", "error");
    teacherBubble.textContent = "Let’s try a new class.";
    return;
  }
  retryButton.hidden = true;
  questionText.textContent = languageSelect.value === "te"
    ? currentQuestion.teluguPrompt
    : languageSelect.value === "bi"
      ? `${currentQuestion.prompt}\n${currentQuestion.teluguPrompt}`
      : currentQuestion.prompt;
  lessonTopic.textContent = `${topicSelect.options[topicSelect.selectedIndex].text.replace(/^[^A-Za-z]+/, "").toUpperCase()} · ${difficultySelect.value.toUpperCase()}`;
  teacherBubble.textContent = "Your turn — say it out loud!";
  if (currentQuestion.topic === "abacus") renderAbacus(currentQuestion.answer);
  else abacusDisplay.hidden = true;
  updateProgress();
  setStatus("Your teacher is asking…", "");

  speakSequence(getPrompts(currentQuestion), startListening);
}

function normalizeText(text) {
  return text.toLocaleLowerCase().replace(/[.,!?;:'"“”‘’()[\]{}]/g, " ").replace(/\s+/g, " ").trim();
}

function isTeacherSpeech(text) {
  const normalized = normalizeText(text);
  const teacherPhrases = [
    "what is", "plus", "minus", "times", "divided by", "table", "spell the word",
    "spell", "letters", "say the letters", "make a sentence", "these words", "look at the abacus",
    "how many beads", "beads", "brilliant", "that's right", "thats right", "nice try",
    "the answer was", "కలిపి", "ఎంత", "గుణకార", "భాగిస్తే", "తీసేస్తే",
    "అబాకస్", "పదాలను", "చెప్పండి", "సరైన సమాధానం", "మంచి ప్రయత్నం"
  ];
  return teacherPhrases.some(phrase => normalized.includes(normalizeText(phrase)));
}

function spokenNumber(text) {
  const normalized = normalizeText(text);
  const digitMatch = normalized.match(/-?\d+(?:\.\d+)?/);
  if (digitMatch) return Number(digitMatch[0]);

  const tokens = normalized.split(/[\s-]+/).filter(token => token && token !== "and");
  let total = 0;
  let current = 0;
  let found = false;
  for (const token of tokens) {
    if (Object.prototype.hasOwnProperty.call(numberWords, token)) {
      const value = numberWords[token];
      found = true;
      if (value === 100) current = (current || 1) * 100;
      else if (value >= 20) current += value;
      else current += value;
    } else if (Object.prototype.hasOwnProperty.call(teluguNumberWords, token)) {
      const value = teluguNumberWords[token];
      found = true;
      if (value === 100) current = (current || 1) * 100;
      else current += value;
    } else if (token === "score" || token === "answer" || token === "is" || token === "equals") {
      continue;
    }
  }
  if (found) total += current;
  return found ? total : null;
}

function spelledText(text) {
  const words = normalizeText(text).split(" ").filter(word => word && !["the", "word", "is", "it", "spelling"].includes(word));
  if (words.length === 1 && words[0].length > 1) return words[0];
  return words.map(word => letterNames[word] || (word.length === 1 ? word : "")).join("");
}

function isCorrect(transcript, question) {
  if (question.topic === "spelling") {
    return normalizeText(transcript).replace(/\s/g, "") === normalizeText(question.answer) ||
      spelledText(transcript) === normalizeText(question.answer);
  }
  if (question.topic === "sentences") {
    return normalizeText(transcript) === normalizeText(question.answer);
  }
  return spokenNumber(transcript) === question.answer;
}

function feedbackLines(correctAnswer) {
  const english = correctAnswer ? ["Brilliant! That’s right."] : [`Nice try! The answer was ${currentQuestion.answer}.`];
  const spokenAnswer = typeof currentQuestion.answer === "number"
    ? numberInTelugu(currentQuestion.answer)
    : currentQuestion.answer;
  const telugu = correctAnswer ? ["చాలా బాగుంది! సరైన సమాధానం."] : [`మంచి ప్రయత్నం! సరైన సమాధానం ${spokenAnswer}.`];
  if (languageSelect.value === "te") return [{ text: telugu[0], lang: "te-IN" }];
  if (languageSelect.value === "bi") {
    return [{ text: english[0], lang: "en-US" }, { text: telugu[0], lang: "te-IN" }];
  }
  return [{ text: english[0], lang: "en-US" }];
}

function checkAnswer(transcript) {
  const wasCorrect = isCorrect(transcript, currentQuestion);
  answered += 1;
  if (wasCorrect) {
    setStatus(`I heard “${transcript}” — brilliant, that’s right!`, "correct");
    teacherBubble.textContent = "Brilliant! You got it!";
  } else {
    setStatus(`I heard “${transcript}”. The answer was ${currentQuestion.answer}.`, "wrong");
    teacherBubble.textContent = "Nice try. Keep going!";
  }

  updateProgress();
  speakSequence(feedbackLines(wasCorrect), () => {
    handlingAnswer = false;
    if (answered >= lessonLength) finishClass();
    else {
      retryTimer = window.setTimeout(askCurrentQuestion, questionTransitionDelay);
    }
  });
}

function finishClass() {
  active = false;
  handlingAnswer = false;
  listeningForAnswer = false;
  recognitionStarted = false;
  window.clearTimeout(answerArmTimer);
  window.clearTimeout(recognitionRestartTimer);
  promptToken += 1;
  if (recognition) {
    recognition.onend = null;
    recognition.onerror = null;
    recognition.onresult = null;
    recognition.stop();
    recognition = null;
  }
  retryButton.hidden = true;
  setListening(false);
  setStatus("Class complete! You’ve finished all 10 questions. Great work!", "correct");
  questionText.textContent = "You did a wonderful job!";
  teacherBubble.textContent = "Hooray! What a great class!";
  abacusDisplay.hidden = true;
  endButton.hidden = true;
  newClassButton.hidden = false;
  speakSequence(feedbackLines(true), () => {}, true);
}

function resetClass() {
  active = false;
  resetQuestionHistory();
  handlingAnswer = false;
  listeningForAnswer = false;
  recognitionStarted = false;
  window.clearTimeout(answerArmTimer);
  window.clearTimeout(recognitionRestartTimer);
  promptToken += 1;
  window.clearTimeout(retryTimer);
  if (recognition) {
    recognition.onend = null;
    recognition.onerror = null;
    recognition.onresult = null;
    recognition.stop();
    recognition = null;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  document.body.classList.remove("is-speaking");
  setListening(false);
  lessonCard.hidden = true;
  setupCard.hidden = false;
  newClassButton.hidden = true;
  endButton.hidden = false;
  teacherBubble.textContent = "Hello, explorer! Ready to learn?";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

classForm.addEventListener("submit", async event => {
  event.preventDefault();
  if (startButton.disabled) return;
  if (!SpeechRecognition) {
    setStatus("Voice recognition isn’t supported in this browser. Try Chrome or Edge.", "error");
    browserHint.textContent = "Use Chrome or Edge over HTTPS (or localhost) and allow microphone access for voice lessons.";
    browserHint.classList.add("is-error");
    setupCard.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  startButton.disabled = true;
  startButton.querySelector("span").textContent = "Checking microphone…";
  browserHint.classList.remove("is-error");
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      const error = new Error("Microphone access requires HTTPS or localhost.");
      error.name = "SecureContextRequired";
      throw error;
    }
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach(track => track.stop());
  } catch (error) {
    if (error.name === "NotAllowedError" || error.name === "PermissionDeniedError" || error.name === "SecurityError") {
      browserHint.textContent = "Microphone permission is blocked. Allow it in your browser’s site settings, then click Start class again.";
    } else if (error.name === "NotFoundError" || error.name === "DevicesNotFoundError") {
      browserHint.textContent = "No microphone was found. Connect a microphone, then click Start class again.";
    } else if (error.name === "SecureContextRequired") {
      browserHint.textContent = "Microphone access needs HTTPS or localhost. Open the GitHub Pages URL or serve this site locally.";
    } else {
      browserHint.textContent = "The microphone couldn’t be opened. Check your device and browser permissions, then try again.";
    }
    browserHint.classList.add("is-error");
    startButton.disabled = false;
    startButton.querySelector("span").textContent = "Start class";
    return;
  }

  startButton.disabled = false;
  startButton.querySelector("span").textContent = "Start class";
  answered = 0;
  resetQuestionHistory();
  active = true;
  setupCard.hidden = true;
  lessonCard.hidden = false;
  newClassButton.hidden = true;
  endButton.hidden = false;
  browserHint.classList.remove("is-error");
  browserHint.textContent = "Your microphone stays active during class. Speak after the teacher finishes; speech recognition is provided by your browser.";
  updateProgress();
  askCurrentQuestion();
  lessonCard.scrollIntoView({ behavior: "smooth", block: "center" });
});

endButton.addEventListener("click", resetClass);
newClassButton.addEventListener("click", resetClass);
appearanceToggle.addEventListener("click", toggleAppearance);
characterToggle.addEventListener("click", () => setTeacherCharacter(!showingRobot));
retryButton.addEventListener("click", () => {
  if (!active || !currentQuestion) return;
  retryButton.hidden = true;
  speakSequence(getPrompts(currentQuestion), startListening);
});

if (!SpeechRecognition) {
  browserHint.textContent = "Voice recognition needs Chrome or Edge. Open this site there and allow microphone access.";
}
