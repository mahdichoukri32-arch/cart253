# _Reflective Journal_

## 2026/09/14

I have worked on this project little by little. I have discovered how to apply my HTML knowledge to a complety new markup language. I find the visual appearance of Markdown as a website prettier than HTML. I was surprised that when you write Markdown syntax, it shows the result while working on Visual Studio Code.

The part that annoys me the most is changing the size of the image. I always have a problem with that. I tried to use width and height to resize my image, but nothing that I wrote worked. Some of the instructions were difficult for me to understand, but English isn't my first language, and that could explain why. For example, I didn't understand at first what a subsection was supposed to be on the website. It was only when I talked to one of my classmates that I understood it. I think for my next project, I will immediately ask for help on the Discord server when I get stuck with my coding, instead of researching on the Internet, which I found exhausting.

I hope in the future I will be able to use my creativity as a way to interact with my audience. I want my work to always be a shared experience that at least one person can relate to. At the end of the day, we are all part of the human race, and when something happens to us, it has happened to someone before. Isn't it beautiful to be understood?
![A screenshot](./topics/Prototyping_Website_/Image/Screenshot.png)

## 2026/09/22

While making these three prototypes, I learned how changing variables can be used as a tool to express creative ideas. I found it cool to see how changing simple values could completely transform a simple drawing and make it more dynamic.
What surprised me the most happened while I was working on Keep the Pressure On. My original idea was to make the balloon grow while its color became lighter. However, when the balloon became extremely large, it started to take over the entire canvas. The background appeared pink and eventually white. This was not exactly what I had planned, but I found that it made the message about uncontrollable pressure more interesting.
I had another unexpected result while making Did You See the Time?. I used constrain() to control the changes in the colors of the sky, sun, and moon. However, the beach became much darker than I expected and seemed to disappear during the transition to day. It was not realistic, but I decided to keep it because it gave the scene an interesting atmosphere. It made me think about how some parts of an environment can disappear or become less visible as time changes.
Through these prototypes, I hope people can experience feelings that are not always pleasant, such as confusion or pressure, but are still part of life. If I developed these ideas further, I would focus more on the backgrounds and environments. I discovered that the background can become part of the story instead of only supporting the main subject.
![A screenshot](./topics/Instruction_Prototype/image_2/Weird_effect.png)

## 2026/09/29

Last week, I already trained myself to work with variables, so this week allowed me to push my skills further. I created three prototypes using new variables while also reusing what I had learned before.

My favourite prototype in terms of visuals was _Ad Out of Place_. It represents an advertisement about going to Mars because Earth is dying. However, while the ad is playing, the Sun grows until it takes over everything on the screen. I created this effect by continuously adding to the size of the Sun. I also experimented with random() to make the ad display shake around its original position. What surprised me was how changing simple numerical values could completely change the feeling of the scene. The shaking makes the environment feel unstable, while the growing Sun creates a sense that something uncontrollable is happening.

In _Do You Control It?_, I wanted the user to be directly involved. I changed the canvas size so that the activity takes up more space and used mouseX and mouseY to let the user try to reproduce a mouse that I had already drawn. However, they cannot reproduce it perfectly because the drawing tool is intentionally difficult to control. I experimented with random() and the stroke weight to reinforce this lack of control.

The most difficult part was understanding how to control movement without letting objects move completely away from their original positions. I would like to develop these experiments further by finding more ways to use variables to make the user's actions produce unexpected visual results.

![A screenshot](./topics/Variable_Prototype/image_3/Mouse.png)

## 2026/10/06

This week, I discovered conditional functions and used them as a tool for my new prototypes. I also continued some concepts from my previous projects, especially the passage of time and the feeling of having control over what happens on the screen.

The prototype that pleased me the most was the _Boom!_ project, but at the same time, it was the one I found the most annoying to make. The part that required the most work was the spark. I wanted it to move down the wick and stop when it reached the beginning of the bomb. At first, the spark did not correctly follow the line, or it disappeared behind the circle. At one point, I even created a spark that became wider and wider until it took over almost the whole screen. Even if this was not what I wanted, it was interesting to see how a small change in the code could completely change the result.

The rays of sunlight also took me time to control in my _Forest_ project. They either became too long or did not visually affect the leaves enough compared to the colour changes. To change the colour of the leaves, I created a sunlight variable and used several if and else if statements to check its value. When the sunlight reaches certain values, the leaves change to another colour. This helped me represent the change of seasons through interaction.

What surprised me about conditionals is how they allow me to reuse ideas from variables while organizing different possibilities in my program. I also find the interactive aspect interesting because the user can make choices that directly affect what happens. Through these prototypes, I hope people can see how their decisions can have an impact, from controlling a small creature like a fish to changing an entire season. In the future, I would like to use conditionals to make the user part of the story instead of only being an observer.
![A screenshot](./topics/Conditionals_Prototype_/image/Autumn.png)

## 2026/10/20

Over the past two weeks, I have expanded my knowledge of conditionals by learning about events. They build on what we previously learned and introduce new ways for users to interact with a project, such as through the keyboard, mouse, or browser. I also discovered how to add custom fonts, sounds, and music to my projects, making them feel more alive and helping me express my ideas more clearly.

For these prototypes, I explored new concepts, focusing on gameplay for the first two projects and a more contemplative artwork for the last one.

In _Cooking Simulator_, the player has to cook an egg for the right amount of time to win the game. I used mouse events to allow the player to control the pan and cook the egg by holding down the mouse button. The player understands that the action is working when a frying sound starts playing.

The cooking process is represented by changes in the egg's colour. The yolk becomes yellow, while the egg white gradually turns golden brown. These changes depend on the score, which also acts as a timer. For example, below 5 points, the egg is still raw, while between 5 and 15 points, it is properly cooked. If the player continues cooking for too long, the egg becomes darker until it burns. The player loses if the egg is undercooked or overcooked, and the result appears on an ending screen after they release the mouse.

One difficulty I encountered was synchronizing the colour changes with the mouse interaction and the score. This exercise helped me understand how different variables and events can work together to create a functioning game. I also found it interesting how a simple action, such as holding down a mouse button, could create a feeling of pressure and responsibility.

On the other hand _Touch Grass_ project was more thoughtful and conceptual than practical. When I discovered window.addEventListener(), I started thinking about how the internet shapes our perception of reality. What we see online does not always represent what is real, and sometimes we need to disconnect to see things differently.

To express this idea, I drew a flower surrounded by shapes that resemble flames, creating the impression of danger in an environment where it does not belong. I chose grey because it creates a plain and lifeless atmosphere, where everything seems stagnant. I also added a dramatic message using a font that reminds me of serious or sad news, emphasizing the negative atmosphere.

However, when the user goes offline, the scene changes completely. A beautiful violet flower appears in a brighter environment. What previously looked like flames is revealed to be grass, which is actually part of the flower's natural surroundings. To emphasize this transformation, a peaceful nature sound begins playing. The message also changes to a more charming font, suggesting that there is still hope and that reality is not always as negative as it appears online.

One of my biggest difficulties was adding an image and adjusting its size to fit the canvas. I also struggled with triggering the sound through a browser event rather than a direct interaction with the canvas. This made me realize that events can create experiences that go beyond traditional mouse and keyboard interactions.

What I enjoyed most about learning events was discovering how they expand the possibilities of interaction. Unlike my previous projects, I can now create experiences where the user's actions have a more direct impact on what happens. At the same time, events can also be used in projects where the user is mainly an observer rather than an active participant.

I was surprised by how much these new functions allowed me to improve ideas I had explored since the beginning of the course. Some of my prototypes now feel closer to actual games that I would enjoy playing myself.

Through these projects, I hope people can first experience enjoyment and entertainment, especially through my mini-games. However, with Touch Grass, I want them to reflect on the importance of the real world and remember that life exists beyond what we see on the internet.

In the future, I would like to develop more interactive experiences where the user becomes the main character of their own journey, making decisions that influence the story instead of simply observing it.

![A screenshot](./topics/Event_Prototype/Image/life.png)

# 2026/10/27

This week, I rediscovered the concept of functions and learned how they can expand my ability to create projects that I previously would have found difficult to code. Functions also helped me organize my code, reduce repetition, and make it easier to understand.

What surprised me the most was how quickly I could create multiple objects using functions. This was particularly useful in my Space Piano prototype. Instead of writing separate drawing instructions for every planet, I created a drawPlanet() function and called it with each planet's data. This made my code much more readable and easier to modify. I also used functions to generate stars in the background, allowing me to randomize their positions without rewriting the drawing instructions for each star.

The most challenging part of this week's work was understanding how to use functions with return values to generate data, especially in my final prototype, Alien Translator. I struggled to connect the HTML text input and button to my p5.js program because I wanted users to enter their own words and receive a fictional alien translation. I also discovered that positioning and styling HTML elements alongside a p5.js canvas required a different approach from drawing directly on the canvas. This project became an exercise in adaptation and problem-solving. By using randomized alien symbols and a function with a return value, I created a generator that produces fictional translations based on the user's interaction.

Beyond the technical aspects, I wanted each prototype to have its own artistic identity. For Space Piano, the arrangement of the planets inspired me to transform the solar system into a musical instrument. The visual changes when hovering over a planet make the interaction more intuitive and engaging.

In Spaceship, I decided to delay the beginning of the race so users would have time to choose which spaceship to support. Each spaceship has a different colour, making it easier to identify. By assigning random velocities, I made the outcome unpredictable, adding excitement to the competition.

Through these three projects, I hope users can rediscover some of the elements that make space fascinating: our solar system, spaceships, and the possibility of extraterrestrial life.

In the future, I would like to explore functions with parameters more deeply, not only to simplify my coding process but also to make more complex and interactive ideas easier to develop.
![A screenshot](./topics/Function_Prototype/Image/Example.png)

# 2026/11/3

This week, I learned how to use arrays, which allow us to create and manage multiple objects without having to write separate code for each one.

For example, in my prototype Are You Eating Yourself?, I created four Pac-Man characters moving in different directions. They represent a person who initially procrastinates, then rushes to finish their work, eventually losing themselves under pressure. Thanks to what I learned about arrays, I was able to control the direction, speed, and movement of each Pac-Man more easily. I made the first Pac-Man move slowly before disappearing, allowing the second one to appear at a faster speed. At the end of the animation, two Pac-Man characters move toward each other and gradually merge into one circle. I was able to create a smoother transition by using the distance between the characters rather than relying only on constrain(), which limits values within a specific range.

For my Bubble Tea prototype, I was surprised by how difficult it was to make the straw function properly. The straw needed to move while popping the tapioca pearls. Creating the popping interaction was challenging because it had to occur only when the straw was close enough to a pearl, without popping an entire row at once. The pearls were also randomly generated and restricted to the cup, creating the impression that they were accumulating inside it. However, the most difficult part was animating the straw realistically. I wanted it to bend as it moved, so I had to research how to recreate this movement using the arrow keys to change its direction. This added another challenge to the game, requiring players to use both dexterity and observation to control the straw and pop the pearls.

Lastly, in my Soap prototype, arrays helped me create more fluid bubble movements. I generated bubbles randomly and used the loop for (let bubble of bubbles) to control their movement. This allowed me to animate multiple bubbles without having to write individual instructions for each one, while still giving them different movements.

I would love to explore loops further because they become especially useful when combined with arrays to create and manage multiple objects. In the future, I want people interacting with my prototypes to experience something similar to a sandbox game, where they have the freedom to experiment and create, with their imagination being the only limit.

![A screenshot](./topics/Arrays_Prototype/Image/Buble_Tea.png)

# 2026/11/17

This week, I started developing my final prototype, _free-Dom_, inspired by the well-known dinosaur game created by Google, _Chrome Dino_. In my game, the player controls a creature using the mouse, which is connected to the creature by a rope. Along the way, the player must guide it through obstacles. However, the further the player progresses, the harder it becomes to control the creature, as it gradually develops its own independence. The main obstacle is no longer the environment, but the relationship between the player and the creature. This raises an important question: will you let the creature be free, or will you force it to obey you?

For my first attempt, I tried to create a simpler version of the first level. The creature is currently represented by a circle that the player can move using the mouse. Its movement is connected to a line that follows the cursor, representing the rope. I also created two rectangular obstacles placed in different positions. They move back and forth across the canvas, and the player must guide the creature to avoid colliding with them. If the creature touches one of the obstacles, the game ends.

My main difficulty was translating the ideas I had imagined into an actual interactive game. At first, I wanted to create a line that followed the cursor to help the player understand the connection between their movements and the creature. However, I struggled to make the rope and the creature move together naturally. I wanted the creature to look as if it was being dragged by the player rather than simply following the mouse directly.

To solve this problem, I experimented with the **lerp()** function, which allowed me to connect the creature's movement to the rope while controlling how smoothly it moved. I chose a value of **0.1**, as it created a movement that was neither too fast nor too slow. This helped me communicate the idea of guidance and made the interaction feel more natural. I was happy to finally find a solution because it allowed me to transform an important part of my concept into something functional.

However, I still have some technical problems to solve. Currently, when the creature collides with an obstacle, the game ends and an ending message appears. When the player tries to restart, the creature returns to the same position where the collision happened, causing the game to end again immediately. I will need to figure out how to reset the creature's coordinates to its starting position and make sure the game can restart properly.

Another aspect I want to explore is the visual design of the creature. I am considering using a caterpillar instead of a simple circle. My inspiration comes from the Japanese emperor caterpillar, which I find visually remarkable and memorable. Its antennae resemble plants growing from its head, which I think could connect symbolically to my game's theme of growth and independence. I also like how expressive its face looks without requiring too many details, which could make it easier to adapt into a simple animated character.

For the next stage, I want to improve the creature's appearance and continue developing the movement system. I will also need to think about how the obstacles can gradually disappear without the player immediately noticing. This is important because I want the player to slowly realize that the creature no longer needs their protection. Through this first week, I learned that even a simple interaction, such as connecting a circle to a line, can become challenging when trying to communicate a specific idea through programming. It also helped me understand how technical decisions can influence the player's experience and the meaning of the game.

![Japanese Emperor Caterpillar](./topics/Final_Prototype/free-DOM/assets/images/caterpillar.jpg)
![free-Dom demo screenshot](./topics/Final_Prototype/free-DOM/assets/images/free-Dom-demo.png)

# 2026/11/24

This week, I continued developing my final project, _Free-DOM_, by focusing on the gameplay of the first two levels. My main objective was to establish a functional game before progressively introducing changes in the relationship between the player and the creature.

One of the first problems I solved was the restarting system that I mentioned in my previous journal entry. By creating a `resetGame()` function, I was able to reset the creature's position, the obstacles, and the score, allowing the player to restart the game after losing.

Inspired by _Chrome Dino_, I wanted to create the impression that the creature was moving through an environment where new obstacles continuously appeared. To achieve this, I used arrays and loops instead of creating each obstacle individually. However, I encountered several errors because some of my functions were still referring to my original two obstacles. I had to adapt these functions by using parameters, which helped me better understand how arrays, loops, and functions can work together.

Another difficulty was the distribution of the obstacles. At first, I used random values for their positions, but several obstacles were overlapping, making the game difficult to play. To solve this problem, I used a loop to identify the obstacle located furthest to the right before repositioning another obstacle after it. This helped me understand that randomness needs to be controlled depending on the experience I want to create.

I also improved the collision system by including the radius of the creature in my conditions. Previously, the game did not always end immediately when the creature touched an obstacle. I then introduced a scoring system and a progress bar to give the player an objective. Each time an obstacle completely leaves the canvas, the player receives one point, and the progress bar gradually fills until the score reaches fifteen.

![Level 2 of the game](./topics/Final_Prototype/free-DOM/assets/images/level_2.png)
_Screenshot of the second level of Free-DOM._

For the second level, I wanted the player to experience the first signs of resistance from the creature. With the help of the professor, I explored how to modify the creature's movement using the `lerp()` and `random()` functions. Unlike the first level, where the value of `lerp()` remained constant at 0.1, it can now occasionally change to a random value between 0.002 and 0.15. This allows the creature to react more slowly or more quickly to the player's movements.

I also added a slight shaking movement by introducing random variations between -1 and 1 to its coordinates. Since the obstacles are now larger and have different dimensions, I did not want the creature's movements to become too unpredictable. My intention is to make the player gradually experience difficulties controlling the creature without making the game unnecessarily frustrating.

Through this week's work, I realized that programming a game requires more than making its mechanics functional. I also need to consider how each technical decision influences the player's experience. In this project, even a small change in the creature's movement can help communicate its growing resistance.

For the next stage, I want to develop the creature's independence and explore how the obstacles can gradually disappear without the player immediately noticing. I also still need to work on the creature's visual appearance. Ultimately, I want to transform the experience from a traditional obstacle game into a reflection on the difference between guiding and controlling someone.

# 2026/11/30

This week, I continued developing my final project, _free-DOM_, by completing the third and fourth levels of my prototype. My main objective was to create a progressive transition between a traditional obstacle-avoidance game and an experience that questions the relationship between the player and the creature, particularly the distinction between guidance and domination.

### Programming process

For Level 3, I introduced a new property called `independent` to alternate between two different behaviours. The creature can either follow the player's mouse through the `lerp()` function or move independently using its own velocity. I used conditionals and random values to make the transition between these behaviours unpredictable. I thought that moving directly from a creature that occasionally resists the player's guidance in Level 2 to a completely uncontrollable creature would be too destabilizing. Therefore, I designed Level 3 as the calm before the storm. The creature begins to express its independence, but the player can still complete the level with some effort.

Another important mechanic was the progressive disappearance of the obstacles. I based this idea on my previous prototype, _Cooking Simulator_, in which I used different score thresholds to represent the different cooking stages of an egg through changes in colour. In _free-DOM_, I adapted this principle to deactivate an obstacle every three points.

However, programming the disappearance of the obstacles was more challenging than I expected. I needed to prevent certain obstacles from being repositioned while maintaining the movement and varied positioning of the remaining ones. By introducing an `active` property and combining arrays, loops, and conditionals, I was able to gradually reduce the number of obstacles without removing them from the array itself.

During my playtesting, I also realized that Level 3 was initially almost impossible to complete unless I positioned the creature in a corner of the canvas, which felt like cheating. I decided to reduce the dimensions and speed of the obstacles and adjust the range of random interpolation values. These modifications allowed me to preserve the unpredictability of the creature's behaviour without preventing the player from enjoying the game.

For Level 4, I introduced a variable called `tension`, which increases when the player holds down the mouse button and decreases when they release it. I used conditionals to create three different stages of resistance, represented by increasingly intense random movements. The tension symbolizes the domination imposed on a creature that has become more independent than ever. Its shaking becomes an expression of its desire for freedom.

I also replaced the traditional victory and defeat system with two possible endings. Since there are no longer any obstacles, the real conflict is no longer between the player and the environment but between the player and the creature. The ending is therefore determined by the player's decision to maintain control or let the creature follow its own path.

### User experience and artistic intentions

I wanted the transition toward the actual purpose of the game to be gradual rather than abrupt. Ideally, the player will not immediately realize that the external obstacles are disappearing and that the main challenge is becoming their relationship with the creature they initially controlled.

When the player reaches the final level, I would like them to experience frustration and confusion because of the creature's behaviour. Throughout the previous levels, they have been encouraged to protect and control it. However, these actions are no longer necessarily beneficial to the creature.

The two ending messages represent the double meaning of the title _free-DOM_. The word **free** represents freedom and liberation, while **DOM** refers to domination. Through these endings, I want the player to reflect on the position they have chosen: whether to respect the creature's freedom or maintain control despite its resistance.

### Personal reflection and learning

Through this project, I discovered how relatively simple programming concepts, such as velocity, mouse coordinates, interpolation, and random values, can be adapted to communicate more complex ideas.

For example, using `constrain()` allowed me to limit the creature's unpredictable movements without completely removing its irregular behaviour. Combining arrays and loops also helped me generate multiple obstacles and manage their dimensions, positions, and disappearance more efficiently.

What I particularly appreciate about this project is that programming is not simply a way to make the game functional. It also allows me to express an artistic intention through the behaviour of an object. The creature's movement, its resistance, and the gradual disappearance of the obstacles all contribute to communicating the concept of freedom.

I am very satisfied with my current prototype because I have successfully translated my original idea into functional gameplay mechanics. The main concept I imagined at the beginning of the project is now present in my code.

### Next steps

For the final version, I would like to develop a visual identity inspired by nature. I imagine the environment from the perspective of a small creature surrounded by tall grass. The rectangular obstacles will become rocks, with darker colours and slightly rounded shapes.

The creature will become a colourful caterpillar with a more playful and childlike appearance, rounded antennae, and a simple smiling face. I am also considering visually representing the consequences of the player's final decision by transforming the caterpillar into a butterfly in one ending and showing a sick or possibly dead caterpillar in the other.

Finally, I would like to improve the visual design of the title, defeat, victory, and ending screens to create a more consistent artistic universe. I am also considering adding background music and sound effects to emphasize specific events, such as collisions with obstacles.
![Level 3 of the game](./topics/Final_Prototype/free-DOM/assets/images/level_3.png)
![Level 4 of the game](./topics/Final_Prototype/free-DOM/assets/images/level_4.png)
![Caterpillar](./topics/Final_Prototype/free-DOM/assets/images/cute.jpg)

# 2026/12/08

# 2026/12/08

This week, I focused on finalizing the visual identity of my final project, _free-DOM_. As I explained in my previous journal entry, I wanted to establish the gameplay mechanics of the four levels before developing their visual appearance. My objective this week was to create an artistic environment that would support the original concept of my game and reinforce the relationship between the player and the creature.

### Visual inspiration and artistic development

When I first started developing this project, I was inspired by the Japanese Emperor Caterpillar, particularly because of its unusual appearance and expressive facial features. However, for the final design of my creature, I found another source of inspiration in a caterpillar plush toy that I have at home.

I used photographs of my plush toy as visual references, particularly for the colours of its body, its rounded shapes, its eyes, its red nose, and its antennae. I wanted to preserve its playful and childlike appearance while adapting it to the geometric shapes that I could create using p5.js.

What I particularly appreciate about this visual choice is the contrast between the innocent appearance of the creature and the more serious subject of the game. I want the player to develop a certain affection for the caterpillar and feel responsible for protecting it. This emotional connection is important because the player will eventually have to question whether their protection is still necessary or has become a form of domination.

As I mentioned last week, I also wanted to create an environment inspired by nature. I replaced the original background with an illustration representing the sky, grass, and soil. I transformed the rectangular obstacles into rocks by changing their colours, adding outlines, and rounding their corners. I also replaced the original purple colour palette with colours that were more consistent with the natural environment.

For the typography, I chose the Schoolbell font because its handwritten appearance complements the childlike design of the caterpillar. I wanted the title, instructions, progress bar, and different ending screens to belong to the same visual universe.

### Programming process

The most challenging part of this week's work was creating and animating the caterpillar's body. Drawing its appearance was not necessarily the most difficult aspect. The real challenge was making the different parts of its body follow the movement of its head while maintaining a coherent shape.

To achieve this, I explored the p5.js tutorial _Repeating with Loops_, which helped me further develop my knowledge of arrays and loops. Instead of drawing and controlling each circle individually, I created an array containing the different segments of the caterpillar's body.

What I found particularly interesting was that I could reuse the `lerp()` function, which I had already used to create the relationship between the rope and the creature during the first week of this project. This time, I applied the same principle to the relationship between the different segments of its body. Each segment gradually follows the position of the previous one, creating a more fluid movement.

However, using interpolation alone was not sufficient to maintain the shape of the caterpillar. When the creature moved quickly, the distance between its segments could become too large. To prevent this, I used the `dist()` function to calculate the distance between consecutive segments and introduced a maximum distance between them.

This reminded me of my _Bubble Tea_ prototype, in which I struggled to make the straw bend naturally as it moved. Although both projects involved creating more organic movements, the challenge was different in _free-DOM_. Instead of controlling the movement of a single object, I had to manage the relationship between multiple segments forming the caterpillar's body. By combining arrays, loops, interpolation, and distance calculations, I was able to make these segments move together while maintaining the overall shape of the creature.

I also experimented with the order in which the segments were drawn. By drawing them in reverse order, I was able to place the caterpillar's head in front of the other parts of its body. I then created a separate function for its facial features, positioning each element relative to the coordinates of its head.

Another modification I made concerned the transition at the end of Level 3. Since the obstacles gradually disappear throughout this level, I wanted the player to have enough time to experience the absence of obstacles before moving to the next level. I introduced a timer that delays the victory screen after the progress bar becomes full.

This modification was important to me because I did not want the disappearance of the obstacles to become insignificant due to an immediate transition. I wanted to give the player a moment to experience the environment without the dangers that had previously justified their control over the creature.

### Final endings and artistic intentions

For the fourth level, I developed the visual representations of the two endings that I had imagined during the previous weeks.

If the player chooses to release the caterpillar, a butterfly appears. Its transformation represents the possibility of growing and developing independently when given the freedom to do so. On the other hand, if the player continues to impose their control, an image of a dead caterpillar appears.

I wanted these two endings to communicate different emotional experiences. I chose a light green background for the ending associated with freedom and a dark red background for the ending associated with domination. I also experimented with different butterfly illustrations before choosing one that was more consistent with the playful visual identity of my game.

The purpose of these visual changes was not to introduce a new meaning to the project but to reinforce the concept that I had imagined from the beginning. Throughout the four levels, the player is encouraged to protect the creature. However, the creature gradually develops its own independence, and the actions that were initially beneficial can eventually become harmful.

### Personal reflection

Looking back at my work throughout the semester, I can see several connections between my final project and my previous prototypes. In _Do You Control It?_, I explored the frustration of trying to control something that does not respond exactly as expected. In _Cooking Simulator_, I explored how maintaining an action for too long can lead to negative consequences. With _free-DOM_, I was able to bring these ideas together within a more developed interactive experience.

What I appreciate most about this final project is that I was able to maintain my original artistic intention while progressively finding technical solutions to express it. The programming concepts that I learned throughout the semester gave me more possibilities to represent ideas that I initially found difficult to translate into an interactive experience.

I hope that people playing _free-DOM_ will reflect on their own relationship with control. Sometimes, we become so accustomed to protecting someone that we do not realize when our protection is no longer necessary. I want the player to question whether caring for someone means continuing to guide them or accepting that they can eventually follow their own path.

In the future, I would like to continue developing interactive experiences in which the user's actions are not only part of the gameplay but also contribute to the meaning of the artwork.
[Caterpillar_Face](./topics/Final_Prototype/free-DOM/assets/images/caterpillar_face.png)
[Caterpillar_Body](./topics/Final_Prototype/free-DOM/assets/images/caterpillar_body.png)
[Visual_all_levels](./topics/Final_Prototype/free-DOM/assets/images/level_1_gameplay.png)
[Gameplay_level_3](./topics/Final_Prototype/free-DOM/assets/images/level_3_ending.png)
