const campusSlides = document.querySelectorAll("[data-campus-slide]");
const campusPrevButton = document.querySelector("[data-campus-prev]");
const campusNextButton = document.querySelector("[data-campus-next]");
const studentSlides = document.querySelectorAll("[data-student-slide]");
const studentPrevButton = document.querySelector("[data-student-prev]");
const studentNextButton = document.querySelector("[data-student-next]");

if (campusSlides.length && campusPrevButton && campusNextButton) {
  let campusIndex = 0;

  const showCampus = (nextIndex) => {
    campusSlides[campusIndex].classList.remove("is-active");
    campusIndex = (nextIndex + campusSlides.length) % campusSlides.length;
    campusSlides[campusIndex].classList.add("is-active");
  };

  campusPrevButton.addEventListener("click", () => {
    showCampus(campusIndex - 1);
  });

  campusNextButton.addEventListener("click", () => {
    showCampus(campusIndex + 1);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      showCampus(campusIndex - 1);
    }

    if (event.key === "ArrowRight") {
      showCampus(campusIndex + 1);
    }
  });
}

if (studentSlides.length && studentPrevButton && studentNextButton) {
  let studentIndex = 0;

  const showStudent = (nextIndex) => {
    studentSlides[studentIndex].classList.remove("is-active");
    studentIndex = (nextIndex + studentSlides.length) % studentSlides.length;
    studentSlides[studentIndex].classList.add("is-active");
  };

  studentPrevButton.addEventListener("click", () => {
    showStudent(studentIndex - 1);
  });

  studentNextButton.addEventListener("click", () => {
    showStudent(studentIndex + 1);
  });
}
