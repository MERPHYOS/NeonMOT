const phraseElement = document.getElementById("phrase");
const generateBtn = document.getElementById("generateBtn");
const modeButtons = document.querySelectorAll(".mode-button");
const card = document.getElementById("card");
const soundToggle = document.getElementById("soundToggle");
const secretButton = document.getElementById("secretButton");

let currentMode = "motivation";
let typingTimer = null;
let soundEnabled = localStorage.getItem("neonSoundEnabled") === "true";

const sounds = {
  click: new Audio("sounds/click.mp3"),
  switch: new Audio("sounds/switch.mp3"),
  complete: new Audio("sounds/complete.mp3"),
  ambient: new Audio("sounds/ambient.mp3"),
  secret: new Audio("sounds/new.mp3")
};

sounds.click.volume = 0.34;
sounds.switch.volume = 0.28;
sounds.complete.volume = 0.32;
sounds.ambient.volume = 0.12;
sounds.ambient.loop = true;
sounds.secret.volume = 0.99;
sounds.secret.loop = false;

const phraseData = {
  motivation: {
    starts: [
      "Сегодня отличный момент, чтобы",
      "Даже маленький шаг способен",
      "Твоя энергия сегодня может",
      "Не жди идеальных условий, чтобы",
      "Каждое усилие помогает"
    ],
    actions: [
      "приблизиться к важной цели",
      "сделать то, что давно откладывалось",
      "почувствовать реальный прогресс",
      "превратить желание в действие",
      "доказать себе, что ты можешь больше"
    ],
    endings: [
      "и увидеть, что движение меняет многое.",
      "ведь результат начинается с первого шага.",
      "потому что твоя настойчивость уже работает.",
      "и этот день может стать точкой роста.",
      "даже если путь пока кажется непростым."
    ],
    accents: [
      "Продолжай.",
      "Ты справишься.",
      "Начни сейчас.",
      "Иди дальше.",
      "Действуй смелее."
    ]
  },

  focus: {
    starts: [
      "Сейчас лучшее время, чтобы",
      "Один спокойный фокус поможет",
      "Убери лишний шум, чтобы",
      "Сосредоточься на главном и попробуй",
      "Твоя внимательность способна"
    ],
    actions: [
      "закончить одну важную задачу",
      "направить силы в нужную точку",
      "сделать работу яснее и проще",
      "вернуть контроль над своим временем",
      "двигаться без лишней суеты"
    ],
    endings: [
      "и почувствовать уверенность в процессе.",
      "потому что ясность приходит через действие.",
      "ведь одна задача лучше десяти незавершённых.",
      "и результат станет заметнее.",
      "если дать вниманию правильное направление."
    ],
    accents: [
      "Держи фокус.",
      "Не распыляйся.",
      "Выбери главное.",
      "Работай спокойно.",
      "Один шаг за раз."
    ]
  },

  confidence: {
    starts: [
      "Ты уже способен на большее, чем",
      "Твоя уверенность растёт, когда",
      "Не сомневайся в себе, если",
      "Каждый новый шаг помогает",
      "Смелость появляется тогда, когда"
    ],
    actions: [
      "ты выбираешь действие",
      "ты продолжаешь несмотря на сомнения",
      "ты замечаешь свои сильные стороны",
      "ты пробуешь снова",
      "ты честно двигаешься вперёд"
    ],
    endings: [
      "и это постепенно меняет твоё ощущение себя.",
      "ведь опыт приходит только через практику.",
      "потому что уверенность создаётся делами.",
      "и твой внутренний стержень становится крепче.",
      "даже если сначала всё кажется новым."
    ],
    accents: [
      "Верь себе.",
      "Ты можешь.",
      "Держись увереннее.",
      "У тебя получится.",
      "Сделай шаг."
    ]
  },

  calm: {
    starts: [
      "Сделай вдох и позволь себе",
      "Иногда достаточно просто",
      "Ты можешь двигаться мягко и",
      "Не обязательно спешить, чтобы",
      "Сегодня можно выбрать спокойствие и"
    ],
    actions: [
      "вернуться к ровному состоянию",
      "сделать один небольшой шаг",
      "дать себе немного пространства",
      "сохранить внутреннюю ясность",
      "отпустить лишнее напряжение"
    ],
    endings: [
      "и продолжить в комфортном темпе.",
      "потому что спокойствие тоже даёт силу.",
      "ведь не всё нужно решать сразу.",
      "и этого уже может быть достаточно.",
      "если относиться к себе бережнее."
    ],
    accents: [
      "Дыши ровнее.",
      "Не спеши.",
      "Ты в порядке.",
      "Иди мягче.",
      "Сохраняй баланс."
    ]
  },

  productivity: {
    starts: [
      "Продуктивность начинается, когда",
      "Один понятный план поможет",
      "Раздели задачу на части, чтобы",
      "Сегодня стоит выбрать дело, которое",
      "Твой результат станет ближе, если"
    ],
    actions: [
      "ты делаешь первый конкретный шаг",
      "ты убираешь лишние отвлечения",
      "ты работаешь короткими рывками",
      "ты доводишь начатое до конца",
      "ты выбираешь действие вместо ожидания"
    ],
    endings: [
      "и постепенно набираешь рабочий темп.",
      "потому что порядок снижает нагрузку.",
      "ведь завершение даёт больше энергии.",
      "и день становится заметно эффективнее.",
      "если двигаться без лишнего давления."
    ],
    accents: [
      "Начни с малого.",
      "Закрой одну задачу.",
      "Держи темп.",
      "Сделай проще.",
      "Работай умнее."
    ]
  },

  morning: {
    starts: [
      "Этот день можно начать с того, чтобы",
      "Утро даёт шанс",
      "Сегодня перед тобой новая возможность",
      "Пусть первый шаг дня поможет",
      "Начни спокойно и попробуй"
    ],
    actions: [
      "задать себе правильный настрой",
      "выбрать одну главную цель",
      "собраться с мыслями",
      "войти в день уверенно",
      "сделать начало лёгким и ясным"
    ],
    endings: [
      "и двигаться дальше без лишней спешки.",
      "потому что хороший старт многое упрощает.",
      "и пусть день постепенно набирает силу.",
      "ведь настрой влияет на весь путь.",
      "и это создаст приятный импульс."
    ],
    accents: [
      "Хорошего старта.",
      "Начни уверенно.",
      "День твой.",
      "Вперёд спокойно.",
      "Задай ритм."
    ]
  },

  evening: {
    starts: [
      "Вечером важно позволить себе",
      "Сегодня ты уже сделал достаточно, чтобы",
      "Пусть этот вечер поможет",
      "Сейчас можно спокойно",
      "Заверши день с мыслью, что"
    ],
    actions: [
      "выдохнуть и отпустить напряжение",
      "заметить свой прогресс",
      "восстановить силы",
      "подвести мягкий итог",
      "поблагодарить себя за старание"
    ],
    endings: [
      "и перейти к отдыху без лишнего давления.",
      "потому что восстановление тоже важно.",
      "ведь завтра появятся новые силы.",
      "и это поможет начать следующий день легче.",
      "даже если день был неидеальным."
    ],
    accents: [
      "Отдохни.",
      "Ты молодец.",
      "Восстановись.",
      "Завтра продолжишь.",
      "Выдохни спокойно."
    ]
  }
};

function updateSoundButton() {
  if (soundEnabled) {
    soundToggle.textContent = "🔊 Звук вкл";
    soundToggle.classList.add("enabled");
  } else {
    soundToggle.textContent = "🔇 Звук выкл";
    soundToggle.classList.remove("enabled");
  }
}

function playAmbient() {
  if (!soundEnabled) {
    return;
  }

  sounds.ambient.play().catch(() => {});
}

function stopAmbient() {
  sounds.ambient.pause();
  sounds.ambient.currentTime = 0;
}

function toggleSecretTrack() {
  if (!sounds.secret.paused) {
    sounds.secret.pause();
    sounds.secret.currentTime = 0;

    if (soundEnabled) {
      playAmbient();
    }

    return;
  }

  sounds.ambient.pause();
  sounds.secret.currentTime = 0;
  sounds.secret.play().catch(() => {});
}

function playEffect(name) {
  if (!soundEnabled) {
    return;
  }

  const originalSound = sounds[name];

  if (!originalSound) {
    return;
  }

  const sound = originalSound.cloneNode();
  sound.volume = originalSound.volume;
  sound.play().catch(() => {});
}

function enableSound() {
  soundEnabled = true;
  localStorage.setItem("neonSoundEnabled", "true");
  updateSoundButton();
  playAmbient();
  playEffect("switch");
}

function disableSound() {
  soundEnabled = false;
  localStorage.setItem("neonSoundEnabled", "false");
  updateSoundButton();
  stopAmbient();
}

function getRandomItem(array) {
  const index = Math.floor(Math.random() * array.length);
  return array[index];
}

function generatePhrase() {
  const data = phraseData[currentMode];

  const start = getRandomItem(data.starts);
  const action = getRandomItem(data.actions);
  const ending = getRandomItem(data.endings);
  const accent = getRandomItem(data.accents);

  return `${start} ${action} ${ending} ${accent}`;
}

function softGlowCard() {
  card.classList.add("soft-glow");

  setTimeout(() => {
    card.classList.remove("soft-glow");
  }, 900);
}

function typeText(text) {
  clearInterval(typingTimer);

  phraseElement.textContent = "";
  phraseElement.classList.remove("typing-done");
  phraseElement.classList.remove("soft-appear");
  generateBtn.disabled = true;

  requestAnimationFrame(() => {
    phraseElement.classList.add("soft-appear");
  });

  let index = 0;

  typingTimer = setInterval(() => {
    phraseElement.textContent += text[index];
    index += 1;

    if (index >= text.length) {
      clearInterval(typingTimer);
      phraseElement.classList.add("typing-done");
      generateBtn.disabled = false;
      playEffect("complete");
    }
  }, 30);
}

function showNewPhrase() {
  const phrase = generatePhrase();

  softGlowCard();
  typeText(phrase);
}

soundToggle.addEventListener("click", () => {
  if (soundEnabled) {
    disableSound();
  } else {
    enableSound();
  }
});

secretButton.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleSecretTrack();
});

sounds.secret.addEventListener("ended", () => {
  if (soundEnabled) {
    playAmbient();
  }
});

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modeButtons.forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    currentMode = button.dataset.mode;

    playEffect("switch");
    showNewPhrase();
  });
});

generateBtn.addEventListener("click", () => {
  playEffect("click");
  showNewPhrase();
});

document.addEventListener("click", () => {
  playAmbient();
}, {
  once: true
});

updateSoundButton();