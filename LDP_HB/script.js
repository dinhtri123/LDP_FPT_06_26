const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".header-nav");
const modal = document.querySelector("#admissionModal");
const popupOpenButtons = document.querySelectorAll("[data-popup-open]");
const popupCloseButtons = document.querySelectorAll("[data-popup-close]");
const majorModal = document.querySelector("#majorModal");
const majorModalTitle = document.querySelector("#majorModalTitle");
const majorModalDesc = document.querySelector("#majorModalDesc");
const majorModalSubtitle = document.querySelector("#majorModalSubtitle");
const majorModalItems = document.querySelector("#majorModalItems");
const majorModalImage = document.querySelector("#majorModalImage");
const majorHotspots = document.querySelectorAll(".map-hotspot");
const majorCloseButtons = document.querySelectorAll("[data-major-close]");
const scholarshipModal = document.querySelector("#scholarshipModal");
const scholarshipOpenButtons = document.querySelectorAll("[data-scholarship-open]");
const scholarshipCloseButtons = document.querySelectorAll("[data-scholarship-close]");
const scholarshipStack = document.querySelector(".scholarship-stack");
const scholarshipCards = document.querySelectorAll(".scholarship-card");
const majorConsultButton = document.querySelector(".major-modal__button");
let openAdmissionPopup = null;

if (header && menuButton && nav) {
  const closeMenu = () => {
    header.classList.remove("is-menu-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Mở menu");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-menu-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Đóng menu" : "Mở menu");
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      closeMenu();
    }
  });
}

if (modal) {
  const openPopup = () => {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  };
  openAdmissionPopup = openPopup;

  const closePopup = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  popupOpenButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      openPopup();
    });
  });

  popupCloseButtons.forEach((button) => {
    button.addEventListener("click", closePopup);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closePopup();
    }
  });
}

if (scholarshipModal) {
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const setScholarshipStackHeight = () => {
    if (!scholarshipStack || scholarshipCards.length === 0) {
      return;
    }

    if (window.innerWidth <= 900) {
      scholarshipStack.style.removeProperty("--scholarship-stack-height");
      return;
    }

    scholarshipStack.style.removeProperty("--scholarship-stack-height");
    const maxCardHeight = Math.max(...Array.from(scholarshipCards).map((card) => card.scrollHeight));
    scholarshipStack.style.setProperty("--scholarship-stack-height", `${Math.ceil(maxCardHeight)}px`);
  };

  const updateScholarshipStack = () => {
    if (!scholarshipStack) {
      return;
    }

    const isMobile = window.innerWidth <= 900;
    const maxScroll = Math.max(scholarshipStack.scrollHeight - scholarshipStack.clientHeight, 1);
    const stackProgress = clamp(scholarshipStack.scrollTop / maxScroll, 0, 1);
    const firstStepEnd = isMobile ? 0.3 : 0.5;
    const secondRevealEnd = isMobile ? 0.48 : firstStepEnd;
    const secondStepEnd = isMobile ? 0.7 : 1;
    const firstProgress = clamp(stackProgress / firstStepEnd, 0, 1);
    const secondRevealProgress = isMobile
      ? clamp((stackProgress - firstStepEnd) / (secondRevealEnd - firstStepEnd), 0, 1)
      : 0;
    const secondProgress = clamp((stackProgress - secondRevealEnd) / (secondStepEnd - secondRevealEnd), 0, 1);
    const finalProgress = isMobile ? clamp((stackProgress - secondStepEnd) / (1 - secondStepEnd), 0, 1) : 0;
    const exitOffset = isMobile ? 118 : 112;
    const stackGap = isMobile ? 18 : 28;
    const secondCardRestScale = isMobile ? 0.8 : 0.9;
    const thirdCardRestScale = isMobile ? 0.7 : 0.8;
    const secondCard = scholarshipCards[1];
    const secondCardReveal = isMobile && secondCard
      ? Math.max(secondCard.scrollHeight - scholarshipStack.clientHeight + 28, 0)
      : 0;
    const finalCard = scholarshipCards[2];
    const finalCardReveal = isMobile && finalCard
      ? Math.max(finalCard.scrollHeight - scholarshipStack.clientHeight + 28, 0)
      : 0;

    scholarshipCards.forEach((card, index) => {
      if (index === 0) {
        card.style.setProperty("--scholarship-stack-scale", "1");
        card.style.setProperty("--scholarship-stack-offset", `${(-exitOffset * firstProgress).toFixed(2)}%`);
        card.style.setProperty("--scholarship-sticky-index", "3");
        return;
      }

      if (index === 1) {
        const firstEase = 1 - Math.pow(1 - firstProgress, 3);
        const offset = stackGap * (1 - firstEase);
        const scale = secondCardRestScale + (1 - secondCardRestScale) * firstEase;

        if (secondProgress > 0) {
          card.style.setProperty("--scholarship-stack-scale", "1");
          card.style.setProperty(
            "--scholarship-stack-offset",
            `calc(${(-exitOffset * secondProgress).toFixed(2)}% - ${(secondCardReveal * (1 - secondProgress)).toFixed(1)}px)`
          );
          card.style.setProperty("--scholarship-sticky-index", secondProgress >= 0.98 ? "1" : "2");
          return;
        }

        card.style.setProperty("--scholarship-stack-scale", scale.toFixed(3));
        card.style.setProperty("--scholarship-stack-offset", `${(offset - secondCardReveal * secondRevealProgress).toFixed(1)}px`);
        card.style.setProperty("--scholarship-sticky-index", "2");
        return;
      }

      const firstEase = 1 - Math.pow(1 - firstProgress, 3);
      const secondEase = 1 - Math.pow(1 - secondProgress, 3);
      const restingScale = thirdCardRestScale + (secondCardRestScale - thirdCardRestScale) * firstEase;
      const restingOffset = stackGap * (2 - firstEase);
      const activeScale = secondCardRestScale + (1 - secondCardRestScale) * secondEase;
      const activeOffset = stackGap * (1 - secondEase) - finalCardReveal * finalProgress;

      card.style.setProperty("--scholarship-stack-scale", (secondProgress > 0 ? activeScale : restingScale).toFixed(3));
      card.style.setProperty(
        "--scholarship-stack-offset",
        `${(secondProgress > 0 ? activeOffset : restingOffset).toFixed(1)}px`
      );
      card.style.setProperty("--scholarship-sticky-index", finalProgress > 0 ? "3" : "1");
    });
  };

  const openScholarshipPopup = () => {
    scholarshipModal.classList.add("is-open");
    scholarshipModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    scholarshipModal.scrollTop = 0;
    if (scholarshipStack) {
      scholarshipStack.scrollTop = 0;
    }
    requestAnimationFrame(() => {
      setScholarshipStackHeight();
      updateScholarshipStack();
    });
  };

  const closeScholarshipPopup = () => {
    scholarshipModal.classList.remove("is-open");
    scholarshipModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  scholarshipOpenButtons.forEach((button) => {
    button.addEventListener("click", openScholarshipPopup);
  });

  scholarshipModal.addEventListener("scroll", updateScholarshipStack);

  if (scholarshipStack) {
    scholarshipStack.addEventListener("scroll", updateScholarshipStack);
  }

  window.addEventListener("resize", () => {
    setScholarshipStackHeight();
    updateScholarshipStack();
  });

  scholarshipCloseButtons.forEach((button) => {
    button.addEventListener("click", closeScholarshipPopup);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && scholarshipModal.classList.contains("is-open")) {
      closeScholarshipPopup();
    }
  });
}

const majorPopupData = [
  {
    title: "Ngành Công nghệ thông tin",
    desc: [
      "Chuyên ngành Công nghệ thông tin tại FPT Polytechnic cung cấp kiến thức thực tiễn, kỹ năng lập trình và tư duy công nghệ, giúp sinh viên tự tin bước vào kỷ nguyên AI.",
      'Với triết lý đào tạo "Thực học - Thực nghiệm giúp sinh viên tiếp cận sớm các công nghệ như AI, trí tuệ nhân tạo,  và giải quyết bài toán thực tế của doanh nghiệp ngay từ giảng đường'
    ],
    items: [
      "Lập trình Web",
      "Lập trình Mobile",
      "Lập trình Game",
      "Phát triển phần mềm",
      "Ứng dụng phần mềm",
      "Lập trình Ứng dụng trí tuệ nhân tạo (AI)"
    ],
    image: "images/img-decor1.png"
  },
  {
    title: "Ngành Quản trị kinh doanh",
    desc: [
      "Chuyên ngành Quản trị kinh doanh tại FPT Polytechnic trang bị cho sinh viên kiến thức về quản lý, marketing, tài chính và kỹ năng lãnh đạo. Giúp sinh viên thích nghi nhanh với môi trường kinh doanh hiện đại và sẵn sàng đảm nhận các vị trí quản lý hoặc khởi nghiệp sau khi tốt nghiệp "
    ],
    items: [
      "Digital Marketing",
      "Marketing & Sales",
      "Truyền thông và tổ chức sự kiện",
      "Quản trị khách sạn Nhà hàng",
      "Quản lý vận tải và dịch vụ Logistic"
    ],
    image: "images/img-decor4.png"
  },
  {
    title: "Ngành khác",
    desc: [
      "Ngoài các ngành như Công nghệ thông tin, Quản trị kinh doanh, Công nghệ kỹ thuật Cơ khí...., FPT Polytechnic còn đào tạo các ngành khác, mở ra nhiều cơ hội nghề nghiệp và phát triển sự nghiệp cho sinh viên "
    ],
    items: [
      "Kế toán Doanh nghiệp",
      "Công nghệ kỹ thuật Ô tô",
      "Thiết kế đồ họa",
      "Dược",
      "Chăm sóc sắc đẹp"
    ],
    image: "images/img-decor6.png"
  },
  {
    title: "Ngành Ngôn ngữ",
    desc: [
      "Nhóm ngành Ngôn ngữ tại FPT Polytechnic giúp sinh viên phát triển khả năng ngoại ngữ, giao tiếp quốc tế và kỹ năng làm việc trong môi trường toàn cầu  "
    ],
    items: [
      "Ngôn ngữ Anh",
      "Ngôn ngữ Trung",
      "Ngôn ngữ Nhật",
      "Ngôn ngữ Hàn"
    ],
    image: "images/img-decor2.png"
  },
  {
    title: "Ngành Công nghệ kỹ thuật Cơ khí",
    desc: [
      "Chuyên ngành Công nghệ Kỹ thuật Cơ khí tại FPT Polytechnic đào tạo kỹ năng thiết kế, gia công và vận hành máy móc theo hướng thực hành thực tế. Từ đó giúp sinh viên làm chủ công nghệ sản xuất hiện đại, sẵn sàng đáp ứng nhu cầu nhân lực thời đại công nghiệp 5.0."
    ],
    items: [],
    image: "images/img-decor3.png"
  },
  {
    title: "Ngành Công nghệ kỹ thuật điều khiển và Tự động hoá",
    desc: [
      "Chuyên ngành tập trung vào việc đào tạo sinh viên về thiết kế và vận hành các hệ thống điện tử tự động. Sinh viên học về điều khiển, iOT và Ai, mở ra nhiều cơ hội về các ngành như sản xuất, viễn thông và ô tô "
    ],
    items: [
      "Công nghệ kỹ thuật Điện - Điện tử",
      "Công nghệ kỹ thuật Điều khiển và Tự động hoá",
      "Công nghệ Chip và Bán dẫn"
    ],
    image: "images/img-decor5.png"
  }
];

const hotspotPopupIndexes = [0, 1, 2, 3, 4, 1, 1, 2, 2, 5, 1, 2];

if (majorModal && majorModalTitle && majorModalDesc && majorModalSubtitle && majorModalItems && majorModalImage) {
  const openMajorPopup = (button) => {
    const buttonIndex = Array.from(majorHotspots).indexOf(button) % hotspotPopupIndexes.length;
    const popupIndex = hotspotPopupIndexes[buttonIndex] || 0;
    const popup = majorPopupData[popupIndex] || majorPopupData[0];

    majorModalTitle.textContent = popup.title;
    majorModalDesc.replaceChildren(
      ...popup.desc.map((text) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        return paragraph;
      })
    );
    majorModalItems.replaceChildren(
      ...popup.items.map((item) => {
        const chip = document.createElement("span");
        chip.textContent = `#${item}`;
        return chip;
      })
    );
    majorModalSubtitle.hidden = popup.items.length === 0;
    majorModalItems.hidden = popup.items.length === 0;
    majorModalImage.src = popup.image;
    majorModalImage.alt = popup.title;
    majorModal.classList.add("is-open");
    majorModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  };

  const closeMajorPopup = () => {
    majorModal.classList.remove("is-open");
    majorModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  majorHotspots.forEach((button) => {
    button.addEventListener("click", () => {
      openMajorPopup(button);
    });
  });

  majorCloseButtons.forEach((button) => {
    button.addEventListener("click", closeMajorPopup);
  });

  if (majorConsultButton && openAdmissionPopup) {
    majorConsultButton.addEventListener("click", (event) => {
      event.preventDefault();
      closeMajorPopup();
      openAdmissionPopup();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && majorModal.classList.contains("is-open")) {
      closeMajorPopup();
    }
  });
}
