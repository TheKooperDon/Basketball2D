// main.js
import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";

kaplay({
  width: 960,
  height: 540,
  background: "#112233",
});

loadSprite("hoop", "path/to/hoop.png"); // optionally get fancy
scene("game", () => {
  const player = add([ rect(20, 20), pos(480, 500), area(), body({ isStatic: true }), "player" ]);

  onKeyDown("a", () => player.move(-200, 0));
  onKeyDown("d", () => player.move(200, 0));
  
  onKeyPress("space", () => {
    const ball = add([ circle(8), pos(player.pos.x, player.pos.y), area(), body(), "ball" ]);
    ball.vel = vec2(0, -400);
  });

  onCollide("ball", "hoop", (b) => {
    destroy(b);
    // score up, spawn defenders, ramp difficulty, etc.
  });

  // spawn defenders, add loops, score labels...
});

go("game");