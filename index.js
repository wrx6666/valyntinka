document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("open-valentine");
  const heartsContainer = document.querySelector(".hearts-bg");
  const overlay = document.getElementById("question-overlay");
  const questionText = document.getElementById("question-text");
  const answerYes = document.getElementById("answer-yes");
  const answerNo = document.getElementById("answer-no");

  let noClickCount = 0;

  // Кнопка "открыть"
  if (btn) {
    btn.addEventListener("click", () => {
      if (!overlay) return;
      overlay.classList.add("visible");
    });
  }

  const blackScreen = document.getElementById("black-screen");

  // Ответы на вопрос
  if (overlay && questionText && answerYes && answerNo) {
    answerYes.addEventListener("click", () => {
      // Закрываем модалку
      overlay.classList.remove("visible");
      
      // Запускаем анимацию засасывания
      document.body.classList.add("sucking");
      
      // После анимации показываем черный экран
      setTimeout(() => {
        if (blackScreen) {
          blackScreen.classList.add("visible");
          // Человечки появятся автоматически через CSS анимацию
          
          // Генерируем сердечки на черном экране
          const heartsBlackContainer = blackScreen.querySelector(".hearts-bg-black");
          if (heartsBlackContainer) {
            const HEART_COUNT = 35;
            
            for (let i = 0; i < HEART_COUNT; i++) {
              const span = document.createElement("span");
              span.classList.add("heart");
              span.textContent = "♥";
              
              const left = Math.random() * 100;
              const delay = Math.random() * 16;
              const duration = 12 + Math.random() * 12;
              const size = 12 + Math.random() * 18;
              const opacity = 0.15 + Math.random() * 0.25;
              
              span.style.left = `${left}%`;
              span.style.fontSize = `${size}px`;
              span.style.opacity = opacity.toFixed(2);
              span.style.animationDelay = `-${delay.toFixed(2)}s`;
              span.style.animationDuration = `${duration.toFixed(2)}s`;
              
              heartsBlackContainer.appendChild(span);
            }
          }

          // Диалог: реплики по очереди
          const svgScene = blackScreen.querySelector(".animation-scene");
          const speechLines = Array.from(
            blackScreen.querySelectorAll(".speech-line")
          ).sort((a, b) => {
            const stepA = Number(a.getAttribute("data-step") || "0");
            const stepB = Number(b.getAttribute("data-step") || "0");
            return stepA - stepB;
          });

          const storyIntro = document.getElementById("story-intro");
          function startPhotosSlideshow() {
            const photosStory = document.getElementById("photos-story");
            const storyPhotos = photosStory
              ? Array.from(photosStory.querySelectorAll(".story-photo"))
              : [];

            if (!photosStory || storyPhotos.length === 0) return;

            let currentPhoto = 0;
            photosStory.classList.add("visible");
            // Убедимся, что только первая фотка видима
            storyPhotos.forEach((img, index) => {
              if (index === 0) {
                img.classList.add("visible");
              } else {
                img.classList.remove("visible");
              }
            });

            setInterval(() => {
              const prev = storyPhotos[currentPhoto];
              currentPhoto = (currentPhoto + 1) % storyPhotos.length;
              const next = storyPhotos[currentPhoto];
              if (prev) prev.classList.remove("visible");
              if (next) next.classList.add("visible");
            }, 4500);
          }

          function startStoryTransition() {
            if (!svgScene) return;

            // Появляется фраза "Так началась наша история..."
            if (storyIntro) {
              storyIntro.classList.add("visible");
            }

            // Немного подержать текст и затем увести сцену вверх
            setTimeout(() => {
              if (svgScene) {
                svgScene.classList.add("shrink-to-top");
              }
              blackScreen.classList.add("story-mode");

              // После ухода сцены — показываем фотографии
              setTimeout(() => {
                // Полностью убираем сцену и текст, чтобы остались только фото
                if (svgScene) {
                  svgScene.style.display = "none";
                }
                if (storyIntro) {
                  storyIntro.classList.remove("visible");
                  storyIntro.style.display = "none";
                }
                startPhotosSlideshow();
              }, 1500);
            }, 2000);
          }

          if (svgScene && speechLines.length > 0) {
            let currentStep = 0;
            let dialogActive = false;

            // Запускаем диалог, когда они уже почти встретились
            setTimeout(() => {
              dialogActive = true;
              // Показываем первую фразу автоматически
              if (speechLines[currentStep]) {
                speechLines[currentStep].classList.add("visible");
                currentStep += 1;
              }
            }, 14500); // после появления черного экрана

            svgScene.addEventListener("click", () => {
              if (!dialogActive) return;

              if (currentStep < speechLines.length) {
                const line = speechLines[currentStep];
                if (line) {
                  line.classList.add("visible");
                  currentStep += 1;
                }

                // Если только что показали последнюю реплику — запускаем развязку
                if (currentStep === speechLines.length) {
                  startStoryTransition();
                }
              }
            });
          }
        }
      }, 2200); // Время анимации засасывания
    });

    answerNo.addEventListener("click", () => {
      noClickCount += 1;

      if (noClickCount === 1) {
        questionText.textContent = "Ещё раз подумай, любимая 🥺";
      } else if (noClickCount === 2) {
        questionText.textContent = "Точно?....";
      } else {
        questionText.textContent = "У тебя нету выбора ))";
        answerNo.style.display = "none";
      }
    });
  }

  // МНОГО сердечек
  if (heartsContainer) {
    const HEART_COUNT = 35; // можешь увеличить ещё сильнее, если хочешь

    for (let i = 0; i < HEART_COUNT; i++) {
      const span = document.createElement("span");
      span.classList.add("heart");
      span.textContent = "♥";

      const left = Math.random() * 100; // 0–100%
      const delay = Math.random() * 16; // 0–16s
      const duration = 12 + Math.random() * 12; // 12–24s
      const size = 12 + Math.random() * 18; // 12–30px
      const opacity = 0.15 + Math.random() * 0.25;

      span.style.left = `${left}%`;
      span.style.fontSize = `${size}px`;
      span.style.opacity = opacity.toFixed(2);
      span.style.animationDelay = `-${delay.toFixed(2)}s`; // чтобы анимация уже шла
      span.style.animationDuration = `${duration.toFixed(2)}s`;

      heartsContainer.appendChild(span);
    }
  }
});

