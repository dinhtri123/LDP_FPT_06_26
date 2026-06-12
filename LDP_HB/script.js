const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".header-nav");
const modal = document.querySelector("#admissionModal");
const popupOpenButtons = document.querySelectorAll(".header-nav a:nth-child(2)");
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
  const openScholarshipPopup = () => {
    scholarshipModal.classList.add("is-open");
    scholarshipModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  };

  const closeScholarshipPopup = () => {
    scholarshipModal.classList.remove("is-open");
    scholarshipModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  scholarshipOpenButtons.forEach((button) => {
    button.addEventListener("click", openScholarshipPopup);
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

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && majorModal.classList.contains("is-open")) {
      closeMajorPopup();
    }
  });
}
