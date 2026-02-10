const TOPIC_DATA = {
  children: [
    {
      reference: "Matthew 19:14 (NIV)",
      text: "Jesus said, 'Let the little children come to me, and do not hinder them, for the kingdom of heaven belongs to such as these.'",
    },
    {
      reference: "Mark 10:16 (NIV)",
      text: "And he took the children in his arms, placed his hands on them and blessed them.",
    },
    {
      reference: "Matthew 18:3 (NIV)",
      text: "And he said: 'Truly I tell you, unless you change and become like little children, you will never enter the kingdom of heaven.'",
    },
  ],
  charity: [
    {
      reference: "Luke 6:38 (NIV)",
      text: "Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will be poured into your lap.",
    },
    {
      reference: "Matthew 25:40 (NIV)",
      text: "The King will reply, 'Truly I tell you, whatever you did for one of the least of these brothers and sisters of mine, you did for me.'",
    },
    {
      reference: "Luke 12:33 (NIV)",
      text: "Sell your possessions and give to the poor. Provide purses for yourselves that will not wear out, a treasure in heaven that will never fail.",
    },
  ],
  anxiety: [
    {
      reference: "Matthew 6:34 (NIV)",
      text: "Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own.",
    },
    {
      reference: "John 14:27 (NIV)",
      text: "Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.",
    },
    {
      reference: "Matthew 11:28 (NIV)",
      text: "Come to me, all you who are weary and burdened, and I will give you rest.",
    },
  ],
  forgiveness: [
    {
      reference: "Matthew 6:14 (NIV)",
      text: "For if you forgive other people when they sin against you, your heavenly Father will also forgive you.",
    },
    {
      reference: "Luke 23:34 (NIV)",
      text: "Jesus said, 'Father, forgive them, for they do not know what they are doing.'",
    },
    {
      reference: "Matthew 18:21-22 (NIV)",
      text: "Jesus answered, 'I tell you, not seven times, but seventy-seven times.'",
    },
  ],
};

const topicGrid = document.querySelector("#topic-grid");
const verseList = document.querySelector("#verse-list");
const versesHelper = document.querySelector("#verses-helper");

function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function clearPressedStates() {
  topicGrid.querySelectorAll("button").forEach((button) => {
    button.setAttribute("aria-pressed", "false");
  });
}

function showTopic(topic) {
  const verses = TOPIC_DATA[topic] ?? [];
  verseList.innerHTML = "";

  versesHelper.textContent = `Showing ${titleCase(topic)} verses (${verses.length}).`;

  verses.forEach((verse) => {
    const item = document.createElement("li");
    item.className = "verse";
    item.innerHTML = `
      <blockquote>${verse.text}</blockquote>
      <cite>${verse.reference}</cite>
    `;
    verseList.appendChild(item);
  });
}

Object.keys(TOPIC_DATA).forEach((topic, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "topic-btn";
  button.textContent = titleCase(topic);
  button.setAttribute("role", "listitem");
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => {
    clearPressedStates();
    button.setAttribute("aria-pressed", "true");
    showTopic(topic);
  });

  topicGrid.appendChild(button);

  if (index === 0) {
    button.click();
  }
});
