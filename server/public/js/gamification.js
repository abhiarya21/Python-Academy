// XP/streak formatting, badge computation, and a small canvas confetti burst
// for lesson-complete celebrations - no external deps.
(function () {
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');
  const COLORS = ['#ffd43b', '#306998', '#2ea043', '#d9455f', '#38c46f'];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function confettiBurst() {
    const pieces = [];
    const count = 90;
    for (let i = 0; i < count; i++) {
      pieces.push({
        x: canvas.width / 2 + (Math.random() - 0.5) * 200,
        y: canvas.height * 0.25,
        vx: (Math.random() - 0.5) * 8,
        vy: Math.random() * -6 - 4,
        size: Math.random() * 6 + 4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.3,
        life: 0
      });
    }

    let frame = 0;
    const maxFrames = 110;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;
      for (const p of pieces) {
        p.vy += 0.22; // gravity
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.spin;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = Math.max(0, 1 - frame / maxFrames);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      }
      if (frame < maxFrames) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  function computeBadges(tracks, lessonsProgress) {
    return tracks.map(track => {
      const allDone = track.lessons.every(l => lessonsProgress[l.id] && lessonsProgress[l.id].status === 'completed');
      return { id: track.id, title: track.badgeTitle || track.title, unlocked: allDone };
    });
  }

  window.Gamification = {
    confettiBurst,
    computeBadges
  };
})();
