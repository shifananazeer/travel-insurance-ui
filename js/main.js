document.addEventListener("DOMContentLoaded", () => {

  /* -------------------------
     COMMENTS DATA (Mock)
  -------------------------- */

  const comments = [
    { name: "Kai Shao", initial: "K", color: "green" },
    { name: "Selastin George", initial: "S", color: "yellow" },
    { name: "GentleMan", initial: "G", color: "gray" },
    { name: "Alex Morgan", initial: "A", color: "blue" }
  ];

  /* -------------------------
     AVATAR RENDER (LATEST 3)
  -------------------------- */

  const avatarGroup = document.getElementById("avatarGroup");

  // Safety check
  if (avatarGroup) {
    avatarGroup.innerHTML = "";

    const latestThree = comments.slice(-3);

    latestThree.forEach(user => {
      const avatar = document.createElement("div");
      avatar.className = `avatar avatar-${user.color}`;
      avatar.textContent = user.initial;
      avatar.title = user.name;

      avatarGroup.appendChild(avatar);
    });
  }

  /* -------------------------
     ELEMENT REFERENCES
  -------------------------- */

  const hoverModal = document.getElementById("hoverModal");
  const openReplies = document.getElementById("openReplies");
  const commentModal = document.getElementById("commentModal");
  const overlay = document.getElementById("overlay");
  const closeModal = document.getElementById("closeModal");

  let closeTimer;

  /* -------------------------
     HOVER MODAL LOGIC
  -------------------------- */

  if (avatarGroup && hoverModal) {
    avatarGroup.addEventListener("mouseenter", () => {
      clearTimeout(closeTimer);
      hoverModal.classList.add("active");
    });

    avatarGroup.addEventListener("mouseleave", () => {
      closeWithDelay();
    });

    hoverModal.addEventListener("mouseenter", () => {
      clearTimeout(closeTimer);
    });

    hoverModal.addEventListener("mouseleave", () => {
      closeWithDelay();
    });
  }

  function closeWithDelay() {
    closeTimer = setTimeout(() => {
      hoverModal.classList.remove("active");
    }, 150);
  }

  /* -------------------------
     COMMENT MODAL LOGIC
  -------------------------- */

  if (openReplies && commentModal && overlay && closeModal) {
    openReplies.addEventListener("click", (e) => {
      e.stopPropagation();          // prevent hover close
      clearTimeout(closeTimer);
      commentModal.classList.add("active");
      overlay.classList.add("active");
    });

    closeModal.addEventListener("click", closeCommentModal);
    overlay.addEventListener("click", closeCommentModal);
  }

  function closeCommentModal() {
    commentModal.classList.remove("active");
    overlay.classList.remove("active");
  }

});
fetch("partials/mega-menu.html")
  .then(res => res.text())
  .then(html => {
    document.getElementById("mainNav")
      .insertAdjacentHTML("afterbegin", html);
  })
  .catch(err => console.error("Mega menu load failed", err));