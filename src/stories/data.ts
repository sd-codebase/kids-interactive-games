/**
 * The Story Library. Old fables and new science stories, told in our own plain words.
 * Short sentences. Small words. A moving picture sits above each part of the story.
 *
 * Pictures are ids from src/data/pics.ts (emojis first).
 * src/stories/stories.test.ts checks every id and keeps sentences short.
 */

/** How a picture moves. Each one is a CSS animation in stories.css. */
export type Move = "bounce" | "float" | "sway" | "walk" | "spin" | "grow" | "fall" | "shake" | "fly" | "still";

/** Where it happens. Sets the colours behind the pictures. */
export type Place = "sky" | "grass" | "sea" | "night" | "home" | "snow" | "farm" | "woods";

/** One picture in a scene. x and y are % from the left and top. size 1 = normal. */
export type Actor = { pic: string; move: Move; x: number; y: number; size?: number };

export type Scene = { place: Place; actors: Actor[] };

/**
 * One part of the story: a moving picture, then a short paragraph.
 * `art` (optional) is a hand-drawn scene id from src/stories/art. It shows in place of the emoji scene.
 */
export type Part = { scene: Scene; text: string; art?: string };

export type Story = {
  id: string;
  title: string;
  /** The picture on the book cover. */
  pic: string;
  /** The book cover colour. */
  color: string;
  /** "short" stories sit on the first shelf. "long" ones on the second. */
  shelf: "short" | "long";
  parts: Part[];
  /**
   * What the story teaches, in 1 or 2 short sentences. It shows after the last part.
   * Rules for every story (stories.test.ts checks the first two):
   *   - no God or religion
   *   - no superstition, magic or luck
   *   - favour stories where a child asks why, tests an idea, and finds out
   */
  moral: string;
};

const a = (pic: string, move: Move, x: number, y: number, size?: number): Actor => ({ pic, move, x, y, size });

export const STORIES: Story[] = [
  // ================= Short stories =================
  {
    id: "thirsty-crow",
    title: "The Thirsty Crow",
    pic: "bird",
    color: "#38bdf8",
    shelf: "short",
    moral: "If you keep trying, you can find a way.",
    parts: [
      {
        scene: { place: "sky", actors: [a("sun", "spin", 80, 24, 0.8), a("bird", "fly", 40, 45)] },
        text: "It was a very hot day. A crow flew over the fields. He was so thirsty. He looked and looked for water.",
        art: "crow-1",
      },
      {
        scene: { place: "grass", actors: [a("pot", "still", 50, 60, 1.2), a("bird", "bounce", 25, 45, 0.8)] },
        text: "At last, he saw a pot. There was a little water in it. But the water was at the bottom. His beak could not reach it.",
        art: "crow-2",
      },
      {
        scene: { place: "grass", actors: [a("pot", "still", 60, 60, 1.1), a("rock", "fall", 60, 30, 0.5), a("bird", "sway", 28, 50, 0.8)] },
        text: "The crow did not give up. He had an idea! He picked up a small stone. Plop! He dropped it into the pot. Then he dropped another, and another.",
        art: "crow-3",
      },
      {
        scene: { place: "grass", actors: [a("water", "grow", 55, 40, 0.7), a("bird", "bounce", 35, 55), a("happy", "float", 78, 28, 0.5)] },
        text: "Slowly, the water came up and up. Now the crow could drink. He drank and drank. Then he flew away, happy.",
        art: "crow-4",
      },
    ],
  },
  {
    id: "lion-and-mouse",
    title: "The Lion and the Mouse",
    pic: "lion",
    color: "#f59e0b",
    shelf: "short",
    moral: "A small friend can be a big help.",
    parts: [
      {
        scene: { place: "woods", actors: [a("lion", "still", 45, 58, 1.3), a("sleep", "float", 64, 30, 0.5), a("mouse", "walk", 78, 70, 0.5)] },
        text: "A big lion was asleep under a tree. A little mouse ran by. She ran right over his nose!",
        art: "lion-1",
      },
      {
        scene: { place: "woods", actors: [a("lion", "shake", 42, 55, 1.3), a("mouse", "shake", 70, 45, 0.5)] },
        text: "The lion woke up. He grabbed the mouse with his big paw. \"Please let me go,\" said the mouse. \"One day I will help you.\" The lion laughed. But he let her go.",
        art: "lion-2",
      },
      {
        scene: { place: "woods", actors: [a("lion", "shake", 50, 58, 1.2), a("net", "sway", 50, 50, 1.4)] },
        text: "The next day, the lion was caught in a net. He pulled and pulled. He could not get out. He gave a loud roar.",
        art: "lion-3",
      },
      {
        scene: { place: "woods", actors: [a("lion", "bounce", 38, 58, 1.2), a("mouse", "bounce", 68, 66, 0.6), a("heart", "grow", 54, 26, 0.5)] },
        text: "The mouse heard him. She ran to the net. She chewed the rope with her sharp teeth. Snip, snip! The lion was free.",
        art: "lion-4",
      },
    ],
  },
  {
    id: "ant-and-dove",
    title: "The Ant and the Dove",
    pic: "dove",
    color: "#a78bfa",
    shelf: "short",
    moral: "Be kind, and kindness comes back to you.",
    parts: [
      {
        scene: { place: "sea", actors: [a("ant", "shake", 50, 50, 0.7)] },
        text: "A little ant went to the river for a drink. Oh no! She slipped and fell into the water. \"Help!\" she cried.",
        art: "ant-1",
      },
      {
        scene: { place: "sea", actors: [a("dove", "fly", 30, 28, 0.8), a("leaf", "fall", 55, 45, 0.8), a("ant", "float", 55, 60, 0.5)] },
        text: "A dove sat in a tree. She saw the ant. She dropped a leaf into the water. The ant climbed onto the leaf. She floated to the side. She was safe.",
        art: "ant-2",
      },
      {
        scene: { place: "woods", actors: [a("man", "walk", 30, 58), a("dove", "sway", 75, 30, 0.7)] },
        text: "The next day, a man came with a net. He wanted to catch the dove. He crept up very quietly.",
        art: "ant-3",
      },
      {
        scene: { place: "woods", actors: [a("ant", "bounce", 35, 70, 0.5), a("surprised", "shake", 35, 40, 0.7), a("dove", "fly", 72, 30, 0.8)] },
        text: "The ant saw him. She bit his foot. Ouch! The man jumped. The dove heard him and flew away.",
        art: "ant-4",
      },
    ],
  },
  {
    id: "little-red-hen",
    title: "The Little Red Hen",
    pic: "hen",
    color: "#ef4444",
    shelf: "short",
    moral: "If you want to share the reward, share the work too.",
    parts: [
      {
        scene: { place: "farm", actors: [a("hen", "bounce", 30, 60), a("wheat", "sway", 60, 58, 0.8)] },
        text: "A little red hen found some wheat. \"Who will help me plant it?\" she asked. \"Not I,\" said the dog. \"Not I,\" said the cat. \"Not I,\" said the duck.",
        art: "hen-1",
      },
      {
        scene: { place: "farm", actors: [a("hen", "sway", 28, 60), a("seedling", "grow", 55, 64, 0.7), a("sun", "spin", 82, 22, 0.6)] },
        text: "So she planted it all by herself. The sun shone. The rain fell. The wheat grew tall and gold.",
        art: "hen-2",
      },
      {
        scene: { place: "home", actors: [a("hen", "bounce", 30, 58), a("bread", "grow", 62, 58)] },
        text: "\"Who will help me make bread?\" she asked. \"Not I,\" said the dog, the cat and the duck. So she made the bread all by herself.",
        art: "hen-3",
      },
      {
        scene: { place: "home", actors: [a("bread", "still", 50, 60, 0.9), a("dog", "bounce", 22, 60, 0.7), a("cat", "bounce", 78, 60, 0.7)] },
        text: "The bread smelled so good. \"Who will help me eat it?\" asked the hen. \"I will!\" said everyone. \"No,\" said the hen. \"I did all the work. I will eat it.\" And she did.",
        art: "hen-4",
      },
    ],
  },

  // ================= Longer stories =================
  {
    id: "tortoise-and-hare",
    title: "The Tortoise and the Hare",
    pic: "turtle",
    color: "#22c55e",
    shelf: "long",
    moral: "Slow and steady wins the race.",
    parts: [
      {
        scene: { place: "grass", actors: [a("rabbit", "bounce", 35, 58), a("turtle", "walk", 68, 66, 0.8)] },
        text: "Hare was very fast. He liked to show off. \"Tortoise, you are so slow!\" he said. He laughed and laughed.",
        art: "race-1",
      },
      {
        scene: { place: "grass", actors: [a("turtle", "sway", 40, 62, 0.9), a("flag", "sway", 72, 50, 0.8)] },
        text: "Tortoise smiled. \"Let us have a race,\" he said. All the animals came to watch. Fox waved the flag. Ready, steady, go!",
        art: "race-2",
      },
      {
        scene: { place: "grass", actors: [a("rabbit", "walk", 70, 58), a("turtle", "walk", 22, 66, 0.7)] },
        text: "Hare ran off like the wind. Soon Tortoise was far behind. Hare looked back. He could not even see Tortoise.",
        art: "race-3",
      },
      {
        scene: { place: "woods", actors: [a("tree", "sway", 38, 46, 1.4), a("rabbit", "still", 62, 66, 0.8), a("sleep", "float", 75, 44, 0.5)] },
        text: "\"I have lots of time,\" said Hare. \"I will have a little nap.\" He lay down under a tree. Soon he was fast asleep.",
        art: "race-4",
      },
      {
        scene: { place: "grass", actors: [a("turtle", "walk", 45, 62)] },
        text: "Tortoise kept going. Step, step, step. He did not stop. He walked past the tree. He walked past the sleeping Hare.",
        art: "race-5",
      },
      {
        scene: { place: "grass", actors: [a("flag", "sway", 70, 46, 0.8), a("turtle", "bounce", 50, 62), a("prize", "grow", 25, 34, 0.6)] },
        text: "Hare woke up. He ran as fast as he could. But it was too late! Tortoise was over the line. He had won.",
        art: "race-6",
      },
    ],
  },
  {
    id: "three-little-pigs",
    title: "The Three Little Pigs",
    pic: "pig",
    color: "#f472b6",
    shelf: "long",
    moral: "Hard work today keeps you safe tomorrow.",
    parts: [
      {
        scene: { place: "farm", actors: [a("pig", "bounce", 28, 62, 0.8), a("pig", "bounce", 50, 62, 0.8), a("pig", "bounce", 72, 62, 0.8)] },
        text: "Once there were three little pigs. They were all grown up. So they went off to build a house each.",
        art: "pigs-1",
      },
      {
        scene: { place: "farm", actors: [a("wheat", "sway", 60, 56), a("pig", "bounce", 30, 62, 0.8)] },
        text: "The first pig was lazy. He made a house of straw. It was quick. Then he played all day.",
        art: "pigs-2",
      },
      {
        scene: { place: "woods", actors: [a("log", "still", 60, 62), a("pig", "bounce", 30, 62, 0.8)] },
        text: "The second pig made a house of sticks. It was quick too. Then he sat in the sun.",
        art: "pigs-3",
      },
      {
        scene: { place: "farm", actors: [a("wall", "grow", 60, 58), a("pig", "sway", 28, 62, 0.8)] },
        text: "The third pig worked hard. He made a house of bricks. It took a long time. But it was very strong.",
        art: "pigs-4",
      },
      {
        scene: { place: "woods", actors: [a("wolf", "shake", 35, 56, 1.1), a("wind", "walk", 65, 46, 0.8)] },
        text: "Then a big bad wolf came. He huffed and he puffed. He blew down the straw house! He blew down the stick house! The two pigs ran to their brother.",
        art: "pigs-5",
      },
      {
        scene: { place: "farm", actors: [a("house", "still", 55, 52, 1.3), a("wolf", "walk", 20, 62, 0.8), a("happy", "float", 82, 26, 0.5)] },
        text: "The wolf huffed and puffed at the brick house. He blew and blew. But the house stood strong. The wolf gave up and ran away. The three pigs were safe.",
        art: "pigs-6",
      },
    ],
  },
  {
    id: "goldilocks",
    title: "Goldilocks and the Three Bears",
    pic: "bear",
    color: "#eab308",
    shelf: "long",
    moral: "Do not go into a home or take things without asking.",
    parts: [
      {
        scene: { place: "woods", actors: [a("girl", "walk", 35, 62), a("house", "still", 72, 54)] },
        text: "A girl called Goldilocks went for a walk in the woods. She found a little house. The door was open. Nobody was home.",
        art: "goldi-1",
      },
      {
        scene: { place: "home", actors: [a("spoon", "spin", 30, 50, 0.7), a("spoon", "spin", 50, 50, 0.7), a("spoon", "spin", 70, 50, 0.7)] },
        text: "On the table were three bowls. The first was too hot. The second was too cold. The third was just right. She ate it all up!",
        art: "goldi-2",
      },
      {
        scene: { place: "home", actors: [a("chair", "shake", 50, 58, 1.1), a("girl", "bounce", 25, 58, 0.8)] },
        text: "Then she saw three chairs. The big chair was too hard. The middle chair was too soft. The little chair was just right. But crack! It broke.",
        art: "goldi-3",
      },
      {
        scene: { place: "night", actors: [a("bed", "still", 50, 62, 1.3), a("sleep", "float", 66, 36, 0.5)] },
        text: "Goldilocks was tired. She went upstairs. She tried the big bed and the middle bed. The little bed was just right. She fell fast asleep.",
        art: "goldi-4",
      },
      {
        scene: { place: "home", actors: [a("bear", "sway", 25, 56, 1.2), a("bear", "sway", 50, 58, 1), a("bear", "bounce", 72, 62, 0.7)] },
        text: "Then the three bears came home. \"Someone ate my food!\" cried Baby Bear. \"Someone broke my chair!\" They went upstairs. \"Someone is in my bed!\"",
        art: "goldi-5",
      },
      {
        scene: { place: "woods", actors: [a("girl", "walk", 50, 62), a("surprised", "shake", 80, 30, 0.5)] },
        text: "Goldilocks woke up. She saw the three bears. She jumped out of bed. She ran all the way home. She never went back again.",
        art: "goldi-6",
      },
    ],
  },
  {
    id: "ugly-duckling",
    title: "The Ugly Duckling",
    pic: "swan",
    color: "#60a5fa",
    shelf: "long",
    moral: "Do not judge anyone by how they look.",
    parts: [
      {
        scene: { place: "farm", actors: [a("egg", "shake", 35, 62, 0.7), a("egg", "shake", 50, 62, 0.7), a("egg", "shake", 65, 62, 0.9), a("duck", "sway", 18, 58, 0.8)] },
        text: "A mother duck sat on her eggs. Crack, crack! Out came her yellow ducklings. But one egg was big. It was the last to hatch.",
        art: "duck-1",
      },
      {
        scene: { place: "farm", actors: [a("duck", "bounce", 30, 62, 0.6), a("duck", "bounce", 45, 62, 0.6), a("goose", "sway", 70, 60)] },
        text: "Out came a big grey duckling. He did not look like the others. \"You are ugly!\" they said. Nobody would play with him.",
        art: "duck-2",
      },
      {
        scene: { place: "sea", actors: [a("sad", "float", 50, 42, 0.8), a("rain", "fall", 30, 30, 0.5), a("rain", "fall", 72, 28, 0.5)] },
        text: "The grey duckling was very sad. So he went away. He swam all alone. Nobody wanted to be his friend.",
        art: "duck-3",
      },
      {
        scene: { place: "snow", actors: [a("snow", "fall", 30, 35, 0.5), a("snow", "fall", 68, 30, 0.5), a("cold", "shake", 50, 60, 0.8)] },
        text: "Then winter came. It was cold and icy. The duckling hid in the reeds. He waited for the warm days to come.",
        art: "duck-4",
      },
      {
        scene: { place: "sea", actors: [a("swan", "float", 30, 56), a("swan", "float", 70, 56), a("sun", "spin", 82, 20, 0.6)] },
        text: "At last, spring came. He saw some big white birds on the lake. They were so pretty. \"Come and swim with us,\" they said.",
        art: "duck-5",
      },
      {
        scene: { place: "sea", actors: [a("swan", "float", 50, 56, 1.2), a("happy", "grow", 50, 24, 0.5)] },
        text: "He looked down into the water. He saw a big white bird! He was not a duck at all. He was a swan. He was happy at last.",
        art: "duck-6",
      },
    ],
  },
  {
    id: "fox-and-grapes",
    title: "The Fox and the Grapes",
    pic: "fox",
    color: "#a855f7",
    shelf: "short",
    moral: "Do not say mean things just because you cannot have them.",
    parts: [
      {
        scene: { place: "woods", actors: [a("sun", "spin", 82, 22, 0.7), a("fox", "walk", 40, 58)] },
        text: "It was a hot day. A hungry fox went for a walk. He walked and walked. His tummy went grumble, grumble.",
        art: "grapes-1",
      },
      {
        scene: { place: "woods", actors: [a("grapes", "sway", 62, 22, 0.8), a("fox", "bounce", 35, 60)] },
        text: "Then he saw some grapes. They hung high up on a vine. They were big, purple and sweet. Yum! He wanted them so much.",
        art: "grapes-2",
      },
      {
        scene: { place: "woods", actors: [a("grapes", "sway", 55, 20, 0.8), a("fox", "bounce", 50, 58)] },
        text: "The fox jumped up. But he could not reach them. He jumped again and again. Still he could not get them. Now he was very tired.",
        art: "grapes-3",
      },
      {
        scene: { place: "woods", actors: [a("grapes", "sway", 70, 22, 0.7), a("fox", "walk", 30, 60)] },
        text: "At last, the fox gave up. He walked away with his nose up high. \"Those grapes are sour anyway,\" he said.",
        art: "grapes-4",
      },
    ],
  },
  {
    id: "town-and-country-mouse",
    title: "The Town Mouse and the Country Mouse",
    pic: "mouse",
    color: "#14b8a6",
    shelf: "long",
    moral: "A simple, safe life can be better than a rich, scary one.",
    parts: [
      {
        scene: { place: "farm", actors: [a("corn", "sway", 65, 50), a("mouse", "bounce", 35, 62, 0.8)] },
        text: "Country Mouse lived in a little hole in a field. He ate seeds and corn. Life was quiet and calm. He was happy.",
        art: "mice-1",
      },
      {
        scene: { place: "farm", actors: [a("mouse", "bounce", 30, 62, 0.8), a("mouse", "sway", 60, 62, 0.8)] },
        text: "One day his cousin came to visit. She was Town Mouse. She looked at the seeds. \"Is this all you eat?\" she said. \"Come to town with me!\"",
        art: "mice-2",
      },
      {
        scene: { place: "home", actors: [a("cake", "grow", 55, 45), a("cheese", "float", 75, 50, 0.7), a("mouse", "bounce", 28, 62, 0.7)] },
        text: "So the two mice went to town. Town Mouse lived in a big house. There was cake, cheese and jam on the table. \"Let us eat!\" she said.",
        art: "mice-3",
      },
      {
        scene: { place: "home", actors: [a("cat", "shake", 65, 55, 1.1), a("mouse", "walk", 25, 62, 0.7)] },
        text: "They began to eat. Then the door opened with a bang! A big cat ran in. The two mice ran and hid. Country Mouse shook with fear.",
        art: "mice-4",
      },
      {
        scene: { place: "home", actors: [a("dog", "shake", 65, 55, 1.1), a("mouse", "walk", 25, 62, 0.7)] },
        text: "The cat went away. So they came out to eat again. Then a big dog barked. Woof! The mice ran and hid again.",
        art: "mice-5",
      },
      {
        scene: { place: "farm", actors: [a("corn", "sway", 65, 50), a("mouse", "bounce", 35, 62, 0.8), a("happy", "float", 80, 25, 0.5)] },
        text: "Country Mouse said, \"Thank you, but I will go home now.\" He went back to his quiet field. \"Seeds in peace are better than cake in fear,\" he said.",
        art: "mice-6",
      },
    ],
  },
  {
    id: "dog-and-bone",
    title: "The Dog and the Bone",
    pic: "dog",
    color: "#f97316",
    shelf: "short",
    moral: "Do not be greedy.",
    parts: [
      {
        scene: { place: "grass", actors: [a("bone", "sway", 62, 50, 0.7), a("dog", "bounce", 35, 58)] },
        text: "A dog found a big bone. He was so happy. He held it in his mouth. Then he ran off to eat it at home.",
        art: "bone-1",
      },
      {
        scene: { place: "sea", actors: [a("dog", "walk", 40, 40), a("water", "float", 55, 75, 0.8)] },
        text: "On the way, he walked over a little bridge. He looked down into the water. He saw another dog with a bone!",
        art: "bone-2",
      },
      {
        scene: { place: "sea", actors: [a("dog", "shake", 45, 40), a("bone", "sway", 60, 70, 0.6)] },
        text: "That bone looked even bigger. \"I want that bone too,\" he thought. So he opened his mouth to bark. Woof!",
        art: "bone-3",
      },
      {
        scene: { place: "sea", actors: [a("bone", "fall", 55, 55, 0.6), a("dog", "sway", 35, 40), a("sad", "float", 75, 25, 0.5)] },
        text: "Splash! His own bone fell into the water. It sank down, down, down. The other dog was just his own picture in the water. Now he had no bone at all.",
        art: "bone-4",
      },
    ],
  },
  {
    id: "monkey-and-crocodile",
    title: "The Monkey and the Crocodile",
    pic: "monkey",
    color: "#84cc16",
    shelf: "long",
    moral: "Good friends do not trick friends.",
    parts: [
      {
        scene: { place: "woods", actors: [a("tree", "sway", 60, 45, 1.3), a("monkey", "bounce", 45, 30, 0.8), a("mango", "float", 70, 28, 0.5)] },
        text: "A monkey lived in a tall tree by a river. The tree had sweet red fruit. The monkey ate the fruit all day long.",
        art: "croc-1",
      },
      {
        scene: { place: "sea", actors: [a("crocodile", "float", 40, 65), a("monkey", "bounce", 70, 30, 0.8)] },
        text: "One day a crocodile swam up to the tree. \"I am so hungry,\" he said. The kind monkey threw him some fruit. Soon they were good friends.",
        art: "croc-2",
      },
      {
        scene: { place: "sea", actors: [a("crocodile", "float", 35, 62), a("crocodile", "float", 65, 62, 0.8), a("mango", "bounce", 50, 40, 0.5)] },
        text: "The crocodile took some fruit home to his wife. She loved it. \"That monkey eats sweet fruit all day,\" she said. \"His heart must be so sweet. I want to eat it!\"",
        art: "croc-3",
      },
      {
        scene: { place: "sea", actors: [a("crocodile", "walk", 50, 65), a("monkey", "sway", 50, 48, 0.7)] },
        text: "The next day the crocodile said, \"Come to my home for dinner.\" The monkey sat on his back. They swam out into the deep river.",
        art: "croc-4",
      },
      {
        scene: { place: "sea", actors: [a("crocodile", "float", 50, 65), a("monkey", "shake", 50, 48, 0.7)] },
        text: "They got to the middle of the river. Then the crocodile said, \"My wife wants to eat your heart!\" The monkey was scared. But he had an idea. \"Oh no! I left my heart in my tree,\" he said.",
        art: "croc-5",
      },
      {
        scene: { place: "woods", actors: [a("tree", "sway", 60, 45, 1.3), a("monkey", "bounce", 58, 28, 0.8), a("crocodile", "walk", 25, 70, 0.8)] },
        text: "So the crocodile swam back to the tree. The monkey jumped off and climbed up high. \"A heart does not live in a tree, silly!\" he laughed. The clever monkey was safe.",
        art: "croc-6",
      },
    ],
  },
  {
    id: "riya-rainbow",
    title: "Riya Makes a Rainbow",
    pic: "rainbow",
    color: "#0ea5e9",
    shelf: "short",
    moral: "When you wonder why, ask a question. Then test it and find out.",
    parts: [
      {
        scene: { place: "sky", actors: [a("rainbow", "grow", 50, 30, 1.4), a("girl", "bounce", 30, 70), a("rain", "fall", 75, 40, 0.6)] },
        text: "After the rain, the sun came out. Riya looked up at the sky. She saw a big rainbow! Violet, indigo, blue, green, yellow, orange and red. \"Where do rainbows come from?\" she asked.",
        art: "rainbow-1",
      },
      {
        scene: { place: "home", actors: [a("man", "walk", 35, 55), a("water", "float", 60, 60, 0.7), a("sun", "spin", 80, 22, 0.8)] },
        text: "\"Let us find out,\" said Papa. \"First we ask a question. Then we do a test.\" Papa filled a clear glass with water. He put it on the sunny window.",
        art: "rainbow-2",
      },
      {
        scene: { place: "home", actors: [a("rainbow", "grow", 55, 75, 0.7), a("girl", "bounce", 30, 55), a("sun", "spin", 80, 20, 0.7)] },
        text: "Riya looked down at the floor. A tiny rainbow was there! \"We made a rainbow!\" she said. \"Sunlight has many colours in it,\" said Papa. \"The water bends the light. Then the colours spread out.\"",
        art: "rainbow-3",
      },
      {
        scene: { place: "sky", actors: [a("rainbow", "grow", 50, 30, 1.4), a("rain", "fall", 30, 35, 0.6), a("girl", "bounce", 40, 72), a("man", "sway", 62, 70)] },
        text: "Riya thought hard. \"So each raindrop is like a tiny glass of water!\" \"Yes!\" said Papa. \"Lots of raindrops bend the sunlight. That makes a big rainbow.\" Riya smiled. Now she knew how a rainbow is made.",
        art: "rainbow-4",
      },
    ],
  },
  {
    id: "aarav-ice",
    title: "Aarav's Ice Test",
    pic: "ice",
    color: "#38bdf8",
    shelf: "short",
    moral: "A fair test changes only one thing. Then you can trust the answer.",
    parts: [
      {
        scene: { place: "home", actors: [a("boy", "bounce", 35, 60), a("ice", "float", 60, 45, 0.8), a("woman", "still", 75, 58)] },
        text: "Aarav had two ice cubes. \"Which one will melt first?\" he asked. Amma smiled. \"Let us find out with a test.\"",
        art: "ice-1",
      },
      {
        scene: { place: "grass", actors: [a("ice", "shake", 30, 65, 0.7), a("sun", "spin", 25, 20, 0.9), a("tree", "sway", 75, 45, 1.2), a("ice", "still", 75, 70, 0.7)] },
        text: "Aarav put one ice cube in the hot sun. He put the other one in the cool shade. Both cubes were the same size.",
        art: "ice-2",
      },
      {
        scene: { place: "grass", actors: [a("boy", "bounce", 50, 60), a("water", "float", 30, 72, 0.6), a("sun", "spin", 25, 20, 0.9)] },
        text: "Aarav waited and watched. The ice in the sun got small fast. Soon it was just a puddle of water.",
        art: "ice-3",
      },
      {
        scene: { place: "grass", actors: [a("ice", "bounce", 72, 68, 0.7), a("boy", "bounce", 45, 60), a("woman", "still", 20, 58)] },
        text: "The ice in the shade was still there. \"Heat makes ice melt faster!\" said Aarav. Amma clapped. \"You did a fair test.\"",
        art: "ice-4",
      },
    ],
  },
  {
    id: "one-leaf",
    title: "One Leaf for Two",
    pic: "leaf",
    color: "#22c55e",
    shelf: "short",
    moral: "A true friend shares, even when there is not much.",
    parts: [
      {
        scene: { place: "woods", actors: [a("rabbit", "still", 45, 65), a("leaf", "sway", 45, 40, 1.4), a("rain", "fall", 75, 30, 0.6)] },
        text: "A little rabbit sat under a big green leaf. Drip, drop, the rain began to fall.",
        art: "leaf-1",
      },
      {
        scene: { place: "woods", actors: [a("squirrel", "shake", 70, 65), a("rabbit", "still", 35, 65), a("rain", "fall", 55, 25, 0.6)] },
        text: "A wet squirrel ran by. She was cold and shaking. \"Can I sit with you?\" she asked.",
        art: "leaf-2",
      },
      {
        scene: { place: "woods", actors: [a("rabbit", "bounce", 42, 65), a("squirrel", "walk", 58, 65), a("leaf", "sway", 50, 40, 1.4)] },
        text: "The leaf was small for two. But the rabbit moved over. \"Come in, friend,\" he said.",
        art: "leaf-3",
      },
      {
        scene: { place: "grass", actors: [a("rabbit", "bounce", 40, 65), a("squirrel", "bounce", 60, 65), a("sun", "spin", 80, 20, 0.9)] },
        text: "They sat close and stayed warm. When the sun came out, they played together all day.",
        art: "leaf-4",
      },
    ],
  },
  {
    id: "papa-tired",
    title: "Papa's Tired Day",
    pic: "man",
    color: "#f97316",
    shelf: "short",
    moral: "Our parents work hard for us. We can help them too.",
    parts: [
      {
        scene: { place: "night", actors: [a("man", "walk", 40, 60), a("house", "still", 70, 55, 1.1), a("moon", "float", 80, 20, 0.7)] },
        text: "Papa came home late from work. His feet hurt. His eyes looked tired.",
        art: "papa-1",
      },
      {
        scene: { place: "home", actors: [a("girl", "walk", 35, 60), a("water", "float", 50, 55, 0.6), a("man", "still", 70, 60)] },
        text: "Kavya saw him. She brought Papa a glass of cool water. Then she put his slippers by the chair.",
        art: "papa-2",
      },
      {
        scene: { place: "home", actors: [a("girl", "bounce", 40, 60), a("ball", "bounce", 60, 72, 0.6), a("man", "still", 75, 60)] },
        text: "Kavya picked up her toys from the floor. She set the plates for dinner. Papa looked at her and smiled.",
        art: "papa-3",
      },
      {
        scene: { place: "home", actors: [a("man", "still", 45, 60), a("girl", "bounce", 58, 62), a("heart", "float", 52, 30, 0.8)] },
        text: "\"Thank you, Kavya,\" said Papa. \"You made my tired day happy.\" Kavya gave him a big hug.",
        art: "papa-4",
      },
    ],
  },
  {
    id: "meera-moon",
    title: "Meera Asks the Moon",
    pic: "moon",
    color: "#6366f1",
    shelf: "long",
    moral: "When something seems strange, ask why. A simple test can show the answer.",
    parts: [
      {
        scene: { place: "night", actors: [a("moon", "float", 65, 25, 1.2), a("girl", "still", 35, 65), a("star", "spin", 20, 20, 0.5)] },
        text: "One night, Meera saw a round, bright moon. A week later, the moon was only half. \"Who is eating the moon?\" she asked.",
        art: "moon-1",
      },
      {
        scene: { place: "home", actors: [a("man", "bounce", 40, 60), a("girl", "still", 60, 62), a("moon", "float", 80, 25, 0.6)] },
        text: "Papa laughed. \"Nobody eats the moon,\" he said. \"Let us find out why it changes. We will make a test.\"",
        art: "moon-2",
      },
      {
        scene: { place: "home", actors: [a("sun", "spin", 30, 40, 0.9), a("ball", "float", 65, 45, 0.7), a("man", "still", 75, 62)] },
        text: "Papa put a lamp on the table. \"This lamp is the sun,\" he said. He gave Meera a white ball on a stick. \"This ball is the moon.\"",
        art: "moon-3",
      },
      {
        scene: { place: "home", actors: [a("girl", "spin", 50, 60), a("ball", "float", 65, 40, 0.6), a("sun", "spin", 20, 40, 0.8)] },
        text: "\"Your head is the Earth,\" said Papa. \"Now hold the moon and turn around slowly.\" Meera turned and watched the ball.",
        art: "moon-4",
      },
      {
        scene: { place: "home", actors: [a("ball", "grow", 50, 40, 0.9), a("sun", "spin", 20, 40, 0.8), a("girl", "still", 50, 70)] },
        text: "Meera saw the lamp light up one half of the ball. As she turned, she saw more light, then less light. Once it looked full. Once it looked half.",
        art: "moon-5",
      },
      {
        scene: { place: "night", actors: [a("moon", "float", 60, 25, 1.1), a("girl", "bounce", 35, 65), a("man", "still", 50, 63)] },
        text: "\"The sun always lights half the moon!\" said Meera. \"We just see different parts as it goes around us.\" Papa smiled. \"That is right.\"",
        art: "moon-6",
      },
    ],
  },
  {
    id: "sink-float",
    title: "Sink or Float?",
    pic: "water",
    color: "#0891b2",
    shelf: "long",
    moral: "Guess first, then test. A good friend helps you learn when you are wrong.",
    parts: [
      {
        scene: { place: "grass", actors: [a("girl", "bounce", 35, 60), a("boy", "bounce", 65, 60), a("water", "float", 50, 72, 0.8)] },
        text: "Zoya and her friend Kabir had a tub of water. They also had a box of things. \"Let us play a game,\" said Zoya.",
        art: "float-1",
      },
      {
        scene: { place: "grass", actors: [a("boy", "still", 35, 60), a("leaf", "float", 60, 65, 0.7), a("water", "still", 60, 75, 0.8)] },
        text: "\"First we guess. Then we test,\" said Kabir. He held up a big leaf. \"I think it will float.\" He put it in. It floated!",
        art: "float-2",
      },
      {
        scene: { place: "grass", actors: [a("girl", "still", 35, 60), a("coin", "fall", 60, 60, 0.5), a("water", "still", 60, 75, 0.8)] },
        text: "Zoya held up a small coin. \"It is tiny, so it will float,\" she said. She dropped it in. Plop! The coin sank to the bottom.",
        art: "float-3",
      },
      {
        scene: { place: "grass", actors: [a("girl", "still", 35, 60), a("boy", "bounce", 65, 60), a("heart", "float", 50, 30, 0.6)] },
        text: "\"My guess was wrong,\" said Zoya. Kabir did not laugh. \"That is fine,\" he said. \"A wrong guess helps us learn.\"",
        art: "float-4",
      },
      {
        scene: { place: "grass", actors: [a("spoon", "fall", 35, 60, 0.6), a("water", "still", 50, 75, 0.8), a("boy", "still", 75, 60)] },
        text: "They tested a cork, a stone and a spoon. They wrote down every answer. The cork floated. The stone and spoon sank.",
        art: "float-5",
      },
      {
        scene: { place: "grass", actors: [a("girl", "bounce", 40, 60), a("boy", "bounce", 60, 60), a("star", "spin", 50, 25, 0.6)] },
        text: "\"Size does not tell us,\" said Zoya. \"The stuff it is made of matters too.\" They shook hands. \"Good test, partner!\"",
        art: "float-6",
      },
    ],
  },
  {
    id: "golu-bunty",
    title: "Golu and Bunty Say Sorry",
    pic: "elephant",
    color: "#a855f7",
    shelf: "long",
    moral: "Saying sorry makes a friendship strong. Sharing keeps it happy.",
    parts: [
      {
        scene: { place: "grass", actors: [a("elephant", "walk", 35, 60, 1.2), a("monkey", "bounce", 62, 55), a("tree", "sway", 80, 45, 1.2)] },
        text: "Golu the elephant and Bunty the monkey were best friends. Every day they played by the river.",
        art: "golu-1",
      },
      {
        scene: { place: "grass", actors: [a("elephant", "shake", 30, 60, 1.2), a("mango", "float", 50, 45, 0.7), a("monkey", "shake", 70, 58)] },
        text: "One day they found one big, sweet mango. \"It is mine!\" said Golu. \"No, it is mine!\" said Bunty.",
        art: "golu-2",
      },
      {
        scene: { place: "sea", actors: [a("mango", "float", 50, 60, 0.6), a("elephant", "walk", 20, 55, 1.1), a("monkey", "still", 80, 55)] },
        text: "They pulled and pulled. The mango fell in the river and floated away. Golu walked off angry. Bunty sat alone.",
        art: "golu-3",
      },
      {
        scene: { place: "grass", actors: [a("elephant", "still", 30, 60, 1.2), a("monkey", "still", 70, 60), a("tree", "sway", 50, 45, 1)] },
        text: "The next day, Golu felt sad. Playing alone was no fun. Bunty felt sad too. He missed his big friend.",
        art: "golu-4",
      },
      {
        scene: { place: "grass", actors: [a("monkey", "walk", 60, 60), a("elephant", "still", 35, 60, 1.2), a("heart", "float", 48, 30, 0.7)] },
        text: "Bunty went to Golu. \"I am sorry,\" he said. \"I was greedy.\" Golu lowered his trunk. \"I am sorry too,\" he said.",
        art: "golu-5",
      },
      {
        scene: { place: "grass", actors: [a("monkey", "bounce", 60, 55), a("elephant", "bounce", 35, 60, 1.2), a("mango", "float", 48, 40, 0.6)] },
        text: "Bunty climbed a tree and found two mangoes. He gave one to Golu. They ate together and laughed again.",
        art: "golu-6",
      },
    ],
  },
  {
    id: "amma-sick",
    title: "When Amma Was Sick",
    pic: "bed",
    color: "#ec4899",
    shelf: "long",
    moral: "When someone we love is sick, we help them. Doctors, medicine and rest make us well.",
    parts: [
      {
        scene: { place: "home", actors: [a("bed", "still", 50, 62, 1.2), a("woman", "still", 50, 50), a("sun", "spin", 80, 20, 0.7)] },
        text: "One morning, Amma did not get up. Her head felt very hot. \"Amma has a fever,\" said Papa.",
        art: "sick-1",
      },
      {
        scene: { place: "home", actors: [a("thermometer", "shake", 45, 45, 0.8), a("man", "still", 30, 60), a("bed", "still", 65, 62, 1)] },
        text: "Papa used a thermometer. \"It is a little high,\" he said. \"We will call the doctor.\"",
        art: "sick-2",
      },
      {
        scene: { place: "home", actors: [a("doctor", "walk", 35, 58), a("bed", "still", 65, 62, 1), a("heart", "float", 50, 25, 0.6)] },
        text: "The doctor came and checked Amma. \"It is a germ that makes fever,\" she said. \"She needs medicine, water and rest.\"",
        art: "sick-3",
      },
      {
        scene: { place: "home", actors: [a("boy", "walk", 35, 60), a("water", "float", 55, 55, 0.6), a("bed", "still", 72, 62, 1)] },
        text: "Rohan wanted to help. He filled Amma's water glass. He played quietly so she could sleep.",
        art: "sick-4",
      },
      {
        scene: { place: "home", actors: [a("boy", "bounce", 35, 60), a("man", "still", 60, 60), a("water", "float", 80, 50, 0.6)] },
        text: "Rohan and Papa made soft rice and dal. Rohan washed his hands first. \"Clean hands stop germs,\" he said.",
        art: "sick-5",
      },
      {
        scene: { place: "home", actors: [a("woman", "bounce", 45, 60), a("boy", "bounce", 58, 62), a("heart", "float", 52, 30, 0.8)] },
        text: "After three days, Amma felt better. She hugged Rohan tight. \"You took such good care of me,\" she said.",
        art: "sick-6",
      },
    ],
  },
];

export const findStory = (id: string | undefined): Story | undefined => STORIES.find((s) => s.id === id);
