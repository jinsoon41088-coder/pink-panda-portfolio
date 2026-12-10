
/* ========================================
   Pink Panda Portfolio
   JavaScript 기능 구현
======================================== */

// 1. JavaScript 연결 확인
console.log("🐼 핑크판다 포트폴리오 시작!");
console.log("💗 JavaScript 연결 성공!");

// 2. 포트폴리오 기본 정보
const portfolioName = "Pink Panda Portfolio";
const ownerName = "배진순";
let currentTheme = "light";

// 3. 기본 정보 출력
console.log("포트폴리오 이름:", portfolioName);
console.log("제작자:", ownerName);
console.log("현재 테마:", currentTheme);

// 4. HTML 요소 연결 확인
const heroSection = document.querySelector("#hero");
const navMenu = document.querySelector(".nav-menu");
const contactForm = document.querySelector("#contact-form");

// 5. HTML 요소 출력
console.log("Hero 영역:", heroSection);
console.log("네비게이션 메뉴:", navMenu);
console.log("문의 양식:", contactForm);


/* ========================================
   햄버거 메뉴 기능
======================================== */

// 6. 햄버거 메뉴 관련 HTML 요소 찾기
const hamburger = document.querySelector("#hamburger");
const navigation = document.querySelector("nav");
const navLinks = document.querySelectorAll(".nav-menu a");

// 7. 메뉴 상태 변경 함수
const setMenuState = (isOpen) => {
    hamburger.classList.toggle("active", isOpen);
    navMenu.classList.toggle("active", isOpen);

    hamburger.setAttribute("aria-expanded", String(isOpen));

    hamburger.setAttribute(
        "aria-label",
        isOpen ? "메뉴 닫기" : "메뉴 열기"
    );
};

// 8. 햄버거 메뉴 기능 초기화
if (hamburger && navigation && navMenu) {

    // 햄버거 버튼 표시 준비
    hamburger.hidden = false;
    navigation.classList.add("menu-ready");

    // 처음에는 메뉴 닫기
    setMenuState(false);

    // 9. 햄버거 버튼 클릭 이벤트
    hamburger.addEventListener("click", () => {
        const isOpen = hamburger.classList.toggle("active");

        setMenuState(isOpen);

        console.log(
            isOpen ? "🐼 메뉴 열림" : "🐼 메뉴 닫힘"
        );
    });

    // 10. 메뉴 링크 클릭 시 메뉴 닫기
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            setMenuState(false);
        });
    });

    // 11. PC 화면으로 변경하면 메뉴 초기화
    window.addEventListener("resize", () => {
        if (window.innerWidth >= 768) {
            setMenuState(false);
        }
    });

    console.log("💗 햄버거 메뉴 기능 연결 성공!");

} else {
    console.error("햄버거 메뉴 요소를 찾을 수 없습니다.");
}


/* ========================================
   부드러운 스크롤 기능
======================================== */

// 12. 페이지 내부 이동 링크 찾기
const scrollLinks = document.querySelectorAll('a[href^="#"]');

// 13. 내부 링크 클릭 이벤트
scrollLinks.forEach((link) => {
    link.addEventListener("click", (event) => {

        // 이동할 영역의 ID 가져오기
        const targetId = link.getAttribute("href");

        // 이동할 HTML 요소 찾기
        const targetSection = document.getElementById(
            targetId.slice(1)
        );

        // 이동할 영역이 존재하는지 확인
        if (targetSection) {

            // 기본 링크 이동 동작 막기
            event.preventDefault();

            // 화면 이동 효과 설정
            const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            // 해당 영역으로 이동하기
            targetSection.scrollIntoView({
                behavior: reduceMotion ? "instant" : "smooth",
                block: "start"
            });

            console.log("🐼 화면 이동:", targetId);
        }
    });
});

// 14. 스크롤 기능 연결 확인
console.log("💗 부드러운 스크롤 기능 연결 성공!");


/* ========================================
   맨 위로 이동 버튼 기능
======================================== */

// 15. 맨 위로 이동 버튼 찾기
const scrollTopButton = document.querySelector("#scroll-top");

// 16. 스크롤 위치에 따른 버튼 표시 함수
const updateScrollTopButton = () => {

    if (window.scrollY > 300) {
        scrollTopButton.hidden = false;
    } else {
        scrollTopButton.hidden = true;
    }

};

// 17. 맨 위로 이동 버튼 기능 초기화
if (scrollTopButton) {

    // 현재 스크롤 위치 확인
    updateScrollTopButton();

    // 18. 스크롤 이벤트
    window.addEventListener(
        "scroll",
        updateScrollTopButton,
        { passive: true }
    );

    // 19. 버튼 클릭 이벤트
    scrollTopButton.addEventListener("click", () => {

        // 사용자의 동작 줄이기 설정 확인
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        // 웹사이트 맨 위로 이동
        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "instant" : "smooth"
        });

        console.log("🐼 맨 위로 이동 실행!");

    });

    // 20. 기능 연결 확인
    console.log("💗 맨 위로 이동 버튼 기능 연결 성공!");

} else {

    console.error("맨 위로 이동 버튼을 찾을 수 없습니다.");

}


/* ========================================
   스크롤에 따른 Header 변경 기능
======================================== */

// 21. Header HTML 요소 찾기
const headerElement = document.querySelector("header");

// 22. 스크롤 위치에 따른 Header 변경 함수
const updateHeader = () => {

    if (window.scrollY > 60) {

        // 60px 초과 시 scrolled 클래스 추가
        headerElement.classList.add("scrolled");

    } else {

        // 60px 이하일 때 scrolled 클래스 제거
        headerElement.classList.remove("scrolled");

    }

};

// 23. Header 기능 초기화
if (headerElement) {

    // 현재 스크롤 위치 확인
    updateHeader();

    // 24. 스크롤 이벤트 연결
    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );

    // 25. 기능 연결 확인
    console.log("💗 Header 스크롤 기능 연결 성공!");

} else {

    console.error("Header 요소를 찾을 수 없습니다.");

}



/* ========================================
   다크 모드 전환 및 테마 저장 기능
======================================== */

// 26. 다크 모드 관련 HTML 요소 찾기
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");
const rootElement = document.documentElement;

// 27. 테마 적용 함수
const applyTheme = (theme) => {

    currentTheme = theme;

    rootElement.dataset.theme = currentTheme;

    const isDark = currentTheme === "dark";

    themeIcon.textContent = isDark ? "☀️" : "🌙";

    themeToggle.setAttribute(
        "aria-pressed",
        String(isDark)
    );

    themeToggle.setAttribute(
        "aria-label",
        "다크 모드 전환"
    );

    themeToggle.title = isDark
        ? "라이트 모드로 전환"
        : "다크 모드로 전환";

    console.log("🐼 현재 테마:", currentTheme);

};

// 28. 테마 저장 공간의 이름
const themeStorageKey = "pink-panda-theme";

// 29. 선택한 테마 저장 함수
const saveTheme = (theme) => {

    try {

        localStorage.setItem(
            themeStorageKey,
            theme
        );

        console.log("💗 테마 저장 완료:", theme);

    } catch (error) {

        console.warn("테마 저장 실패:", error);

    }

};

// 30. 저장된 테마 불러오기 함수
const loadTheme = () => {

    try {

        const savedTheme = localStorage.getItem(
            themeStorageKey
        );

        if (savedTheme === "dark" ||
            savedTheme === "light") {

            console.log("💗 저장된 테마 복구:", savedTheme);

            return savedTheme;

        }

    } catch (error) {

        console.warn("테마 불러오기 실패:", error);

    }

    // 저장된 정보가 없으면 라이트 모드
    return "light";

};

// 31. 다크 모드 기능 초기화
if (themeToggle && themeIcon) {

    // 테마 전환 버튼 표시
    themeToggle.hidden = false;

    // 저장된 테마 불러오기
    const savedTheme = loadTheme();

    // 저장된 테마 적용
    applyTheme(savedTheme);

    // 32. 테마 버튼 클릭 이벤트
    themeToggle.addEventListener("click", () => {

        const nextTheme = currentTheme === "light"
            ? "dark"
            : "light";

        // 선택한 테마 적용
        applyTheme(nextTheme);

        // 선택한 테마 저장
        saveTheme(nextTheme);

    });

    // 33. 기능 연결 확인
    console.log("💗 다크 모드 전환 기능 연결 성공!");
    console.log("💗 localStorage 기능 연결 성공!");

} else {

    console.error("다크 모드 요소를 찾을 수 없습니다.");

}


/* ========================================
   스크롤 등장 애니메이션 기능
======================================== */

// 34. 등장 효과를 적용할 요소 찾기
const revealElements = document.querySelectorAll(
    ".about-profile, " +
    ".about-text, " +
    ".skill-card, " +
    ".project-card, " +
    "#contact-form"
);

// 35. IntersectionObserver 지원 확인
if ("IntersectionObserver" in window) {

    // 36. 관찰 설정
    const revealOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.2
    };

    // 37. 콘텐츠 등장 관찰자 만들기
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                    console.log(
                        "🐼 콘텐츠 등장 완료:",
                        entry.target
                    );

                }

            });

        },
        revealOptions
    );

    // 38. 콘텐츠 관찰 시작
    revealElements.forEach((element) => {

        revealObserver.observe(element);

        element.classList.add("reveal");

        element.addEventListener("focusin", () => {

            element.classList.add("visible");

            revealObserver.unobserve(element);

        });

    });

    // 39. 기능 연결 확인
    console.log("💗 스크롤 등장 애니메이션 연결 성공!");

    console.log(
        "관찰 대상 개수:",
        revealElements.length
    );

} else {

    // 40. 미지원 브라우저에서도 콘텐츠 표시
    revealElements.forEach((element) => {

        element.classList.remove("reveal");
        element.classList.add("visible");

    });

}


/* ========================================
   문의 양식 유효성 검사 기능
======================================== */

// 41. 문의 양식 입력 요소 찾기
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");

// 42. 오류 메시지 요소 찾기
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");

// 43. 성공 메시지 요소 찾기
const formSuccess = document.querySelector("#form-success");

// 44. 문의 양식 요소 연결 확인
if (
    contactForm &&
    nameInput &&
    emailInput &&
    messageInput &&
    nameError &&
    emailError &&
    messageError &&
    formSuccess
) {

    console.log("💗 문의 양식 요소 연결 성공!");

    console.log("이름 입력 요소:", nameInput);
    console.log("이메일 입력 요소:", emailInput);
    console.log("메시지 입력 요소:", messageInput);

    console.log("이름 오류 요소:", nameError);
    console.log("이메일 오류 요소:", emailError);
    console.log("메시지 오류 요소:", messageError);

    console.log("성공 메시지 요소:", formSuccess);

} else {

    console.error("문의 양식 요소를 찾을 수 없습니다.");

}


/* ========================================
   문의 양식 입력값 유효성 검사
======================================== */

// 45. 이름 유효성 검사 함수
const validateName = (name) => {

    return name.trim().length > 0;

};

// 46. 이메일 유효성 검사 함수
const validateEmail = (email) => {

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email.trim());

};

// 47. 메시지 유효성 검사 함수
const validateMessage = (message) => {

    return message.trim().length > 0;

};

// 48. 유효성 검사 함수 연결 확인
console.log("💗 입력값 유효성 검사 함수 연결 성공!");

// 49. 이름 검사 테스트
console.log("이름 정상 테스트:", validateName("배진순"));
console.log("이름 빈칸 테스트:", validateName(""));

// 50. 이메일 검사 테스트
console.log("이메일 정상 테스트:", validateEmail("panda@example.com"));
console.log("이메일 오류 테스트:", validateEmail("panda"));

// 51. 메시지 검사 테스트
console.log("메시지 정상 테스트:", validateMessage("안녕하세요!"));
console.log("메시지 빈칸 테스트:", validateMessage(""));


/* ========================================
   문의 양식 오류 메시지 표시 기능
======================================== */

// 52. 오류 메시지 표시 함수
const showError = (input, errorElement, message) => {

    // 입력창에 오류 클래스 추가
    input.classList.add("invalid");

    // 접근성 오류 상태 설정
    input.setAttribute("aria-invalid", "true");

    // 오류 메시지 표시
    errorElement.textContent = message;

};

// 53. 오류 메시지 제거 함수
const clearError = (input, errorElement) => {

    // 입력창의 오류 클래스 제거
    input.classList.remove("invalid");

    // 접근성 오류 상태 해제
    input.setAttribute("aria-invalid", "false");

    // 오류 메시지 제거
    errorElement.textContent = "";

};

// 54. 모든 오류 메시지 초기화 함수
const clearAllErrors = () => {

    clearError(nameInput, nameError);

    clearError(emailInput, emailError);

    clearError(messageInput, messageError);

};

// 55. 기능 연결 확인
console.log("💗 오류 메시지 표시 함수 연결 성공!");

console.log("💗 오류 메시지 제거 함수 연결 성공!");

console.log("💗 전체 오류 초기화 함수 연결 성공!");


/* ========================================
   문의 양식 실시간 입력값 검사 기능
======================================== */

// 56. 문의 양식 요소 확인
if (
    contactForm &&
    nameInput &&
    emailInput &&
    messageInput &&
    nameError &&
    emailError &&
    messageError &&
    formSuccess
) {

    // 57. 이름 실시간 검사
    nameInput.addEventListener("input", () => {

        if (validateName(nameInput.value)) {

            clearError(nameInput, nameError);

        } else {

            showError(
                nameInput,
                nameError,
                "이름을 입력해주세요."
            );

        }

        formSuccess.hidden = true;

    });

    // 58. 이메일 실시간 검사
    emailInput.addEventListener("input", () => {

        if (validateEmail(emailInput.value)) {

            clearError(emailInput, emailError);

        } else {

            showError(
                emailInput,
                emailError,
                "올바른 이메일을 입력해주세요."
            );

        }

        formSuccess.hidden = true;

    });

    // 59. 메시지 실시간 검사
    messageInput.addEventListener("input", () => {

        if (validateMessage(messageInput.value)) {

            clearError(messageInput, messageError);

        } else {

            showError(
                messageInput,
                messageError,
                "메시지를 입력해주세요."
            );

        }

        formSuccess.hidden = true;

    });

    // 60. 기능 연결 확인
    console.log("💗 이름 실시간 검사 기능 연결 성공!");

    console.log("💗 이메일 실시간 검사 기능 연결 성공!");

    console.log("💗 메시지 실시간 검사 기능 연결 성공!");

} else {

    console.error("실시간 검사 요소를 찾을 수 없습니다.");

}


/* ========================================
   문의 양식 제출 및 성공 메시지 기능
======================================== */

// 61. 문의 양식 요소 확인
if (
    contactForm &&
    nameInput &&
    emailInput &&
    messageInput &&
    nameError &&
    emailError &&
    messageError &&
    formSuccess
) {

    // 62. 문의 양식 제출 이벤트
    contactForm.addEventListener("submit", (event) => {

        // 기본 제출 및 새로고침 방지
        event.preventDefault();

        // 기존 오류 및 성공 메시지 초기화
        clearAllErrors();

        formSuccess.hidden = true;

        // 63. 모든 입력값 검사
        const isNameValid = validateName(nameInput.value);

        const isEmailValid = validateEmail(emailInput.value);

        const isMessageValid = validateMessage(messageInput.value);

        // 64. 이름 오류 표시
        if (!isNameValid) {

            showError(
                nameInput,
                nameError,
                "이름을 입력해주세요."
            );

        }

        // 65. 이메일 오류 표시
        if (!isEmailValid) {

            showError(
                emailInput,
                emailError,
                "올바른 이메일을 입력해주세요."
            );

        }

        // 66. 메시지 오류 표시
        if (!isMessageValid) {

            showError(
                messageInput,
                messageError,
                "메시지를 입력해주세요."
            );

        }

        // 67. 모든 입력값이 올바른 경우
        if (
            isNameValid &&
            isEmailValid &&
            isMessageValid
        ) {

            // 입력창 초기화
            contactForm.reset();

            // 오류 메시지 초기화
            clearAllErrors();

            // 성공 메시지 표시
            formSuccess.textContent =
                "문의 양식이 정상적으로 작성되었습니다.";

            formSuccess.hidden = false;

            console.log("🐼 문의 양식 검사 성공!");

        } else {

            // 68. 첫 번째 오류 입력창으로 이동
            const firstInvalidInput =
                contactForm.querySelector(".invalid");

            if (firstInvalidInput) {

                firstInvalidInput.focus();

            }

            console.log("🐼 문의 양식 입력값 확인 필요!");

        }

    });

    // 69. 기능 연결 확인
    console.log("💗 문의 양식 제출 기능 연결 성공!");

    console.log("💗 성공 메시지 기능 연결 성공!");

} else {

    console.error("문의 양식 제출 요소를 찾을 수 없습니다.");

}


/* ========================================
   GitHub API 데이터 불러오기 기능
======================================== */

// 70. GitHub 사용자 이름 설정
const githubUsername = "jinsoon41088-coder";

// 71. GitHub API 주소 설정
const githubApiUrl =
    `https://api.github.com/users/${githubUsername}/repos`;

// 72. GitHub 프로젝트 데이터 저장 변수
let githubProjects = [];

// 73. GitHub 데이터 불러오기 함수
const fetchGithubProjects = async () => {

    try {

        // 74. GitHub API 데이터 요청
        console.log("🐼 GitHub 프로젝트 불러오는 중...");

        const response = await fetch(githubApiUrl);

        // 75. API 응답 상태 확인
        console.log("GitHub API 응답 상태:", response.status);

        if (response.status === 403 || response.status === 429) {

            throw new Error(
                "GitHub API 요청 제한 또는 접근 제한이 발생했습니다."
            );

        }

        if (!response.ok) {

            throw new Error(
                `GitHub API 오류: ${response.status}`
            );

        }

        // 76. JSON 데이터 변환
        const data = await response.json();

        // 77. 데이터 형식 확인
        if (!Array.isArray(data)) {

            throw new Error(
                "저장소 목록 데이터 형식이 올바르지 않습니다."
            );

        }

        // 78. 프로젝트 데이터 저장
        githubProjects = data;

        // 79. 데이터 불러오기 결과 확인
        console.log("💗 GitHub API 데이터 불러오기 성공!");

        console.log("GitHub 사용자 이름:", githubUsername);

        console.log("프로젝트 개수:", githubProjects.length);

        console.log("프로젝트 전체 데이터:", githubProjects);

        // 80. 프로젝트 주요 정보 표로 출력
        console.table(
            githubProjects.map((project) => ({

                name: project.name,

                description: project.description,

                language: project.language,

                url: project.html_url

            }))
        );

  } catch (error) {

    // 81. 오류 발생 시 처리
    console.error(
        "GitHub 프로젝트 불러오기 실패:",
        error.message
    );

    githubProjects = [];

    throw error;

}
};
// 82. GitHub 데이터 불러오기 함수 실행


/* ========================================
   GitHub 프로젝트 데이터 가공 기능
======================================== */

// 83. 가공된 프로젝트 데이터 저장 변수
let processedProjects = [];

// 84. 프로젝트 데이터 가공 함수
const processGithubProjects = (projects) => {

    return projects.map((project) => {

        // 85. 구조 분해 할당
        const {
            name,
            description,
            language,
            html_url,
            stargazers_count,
            updated_at
        } = project;

        // 86. 필요한 데이터만 반환
        return {

            name: name,

            description:
                description || "프로젝트 설명이 없습니다.",

            language:
                language || "사용 언어 미등록",

            url: html_url,

            stars: stargazers_count,

            updatedAt: updated_at

        };

    });

};

// 87. GitHub 데이터 불러오기 및 가공
const initializeGithubProjects = async () => {

    await fetchGithubProjects();

    processedProjects =
        processGithubProjects(githubProjects);

    // 88. 데이터 가공 결과 확인
    console.log("💗 GitHub 프로젝트 데이터 가공 완료!");

    console.log(
        "가공된 프로젝트 개수:",
        processedProjects.length
    );

    console.log(
        "가공된 프로젝트 데이터:",
        processedProjects
    );

    console.table(processedProjects);

};

// 89. GitHub 프로젝트 초기화 실행


/* ========================================
   GitHub 프로젝트 카드 자동 생성 기능
======================================== */

// 90. 프로젝트 관련 HTML 요소 찾기
const projectsContainer =
    document.querySelector("#projects-container");

const projectsStatus =
    document.querySelector("#projects-status");

  // 프로젝트 필터링 요소 연결
const projectFilters =
    document.querySelector("#project-filters");

const filterButtons =
    document.querySelectorAll(".filter-btn");

// 현재 선택된 프로젝트 필터
let currentProjectFilter = "all";  

// 선택한 언어에 맞는 프로젝트 필터링
const getFilteredProjects = (projects) => {
    if (currentProjectFilter === "all") {
        return projects;
    }

    return projects.filter((project) => {
        return project.language === currentProjectFilter;
    });
};

// 프로젝트 필터링 버튼 선택 상태 변경
const updateFilterButtons = () => {
    filterButtons.forEach((button) => {
        const isActive =
            button.dataset.filter === currentProjectFilter;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );
    });
};

// 필터링된 프로젝트 화면 출력
const renderFilteredProjects = () => {
    if (!projectsContainer || !projectsStatus) {
        return;
    }

    const filteredProjects =
        getFilteredProjects(processedProjects);

    if (processedProjects.length === 0) {
        showEmptyProjects();
        return;
    }

    if (filteredProjects.length === 0) {
        projectsContainer.innerHTML = "";

        projectsStatus.textContent =
            `🐼 ${currentProjectFilter} 프로젝트가 없습니다.`;

        return;
    }

    renderGithubProjects(filteredProjects);
    observeGithubProjectCards();

    projectsStatus.textContent =
        `🐼 전체 ${processedProjects.length}개 중 ${filteredProjects.length}개의 프로젝트를 표시합니다.`;
};

// 프로젝트 필터링 버튼 클릭 이벤트
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {

        // 로딩 및 오류 상태에서 필터링 방지
        if (
            isProjectsLoading ||
            (retryButton && !retryButton.hidden)
        ) {
            return;
        }

        // 선택한 언어 저장
        currentProjectFilter = button.dataset.filter;

        // 버튼 선택 상태 변경
        updateFilterButtons();

        // 필터링된 프로젝트 화면 출력
        renderFilteredProjects();

        console.log(
            "🐼 선택한 프로젝트 필터:",
            currentProjectFilter
        );
    });
});




// HTML 특수문자 보호 함수
const escapeHtml = (value) => {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
};
// GitHub 링크 주소 보호 함수
const getSafeGithubUrl = (value) => {
    try {
        const parsedUrl = new URL(value);

        if (
            parsedUrl.protocol === "https:" &&
            parsedUrl.hostname === "github.com"
        ) {
            return parsedUrl.href;
        }
    } catch (error) {
        console.warn("올바르지 않은 GitHub 주소입니다.");
    }

    return "https://github.com/";
};
const createProjectCard = (project) => {
    const {
        name,
        description,
        language,
        url,
        stars,
        updatedAt
    } = project;

    const card = document.createElement("article");

    card.classList.add("project-card");

    const safeUrl = getSafeGithubUrl(url);

    const formattedDate =
        new Date(updatedAt).toLocaleDateString("ko-KR");

    // 템플릿 리터럴을 활용한 HTML 카드 생성
    card.innerHTML = `
        <h3>🐼 ${escapeHtml(name)}</h3>

        <p>${escapeHtml(description)}</p>

        <p>💻 사용 언어: ${escapeHtml(language)}</p>

        <p>⭐ Stars: ${escapeHtml(stars)}</p>

        <p>📅 업데이트: ${escapeHtml(formattedDate)}</p>

        <a href="${escapeHtml(safeUrl)}"
           target="_blank"
           rel="noopener noreferrer"
           class="btn btn-primary">
            GitHub 저장소 보기
        </a>
    `;

    return card;
};

// 100. 프로젝트 화면 출력 함수
const renderGithubProjects = (projects) => {

    if (!projectsContainer || !projectsStatus) {

        console.error(
            "프로젝트 HTML 요소를 찾을 수 없습니다."
        );

        return;

    }

    // 기존 프로젝트 카드 제거
    projectsContainer.innerHTML = "";

    // 프로젝트마다 새로운 카드 생성
    projects.forEach((project) => {

        const card = createProjectCard(project);

        projectsContainer.appendChild(card);

    });

    // 프로젝트 개수 표시
    projectsStatus.textContent =
        `🐼 GitHub 프로젝트 ${projects.length}개를 불러왔습니다.`;

    console.log("💗 프로젝트 카드 자동 생성 성공!");

    console.log(
        "생성된 프로젝트 카드 개수:",
        projectsContainer.children.length
    );

};

// 101. 데이터 불러오기 및 화면 출력
const displayGithubProjects = async () => {

    await initializeGithubProjects();

   updateFilterButtons();
   renderFilteredProjects();
};
// 102. GitHub 프로젝트 화면 출력 실행

/* ========================================
   GitHub 프로젝트 로딩 상태 표시 기능
======================================== */

// 103. 프로젝트 로딩 상태 변수
let isProjectsLoading = false;

// 104. 로딩 상태 변경 함수
const setProjectsLoading = (isLoading) => {

    isProjectsLoading = isLoading;

    if (!projectsContainer || !projectsStatus) {

        return;

    }

    projectsContainer.setAttribute(
        "aria-busy",
        String(isLoading)
    );

    if (isLoading) {

        projectsStatus.textContent =
            "🐼 GitHub 프로젝트를 불러오는 중입니다... 잠시만 기다려주세요.";

        projectsContainer.hidden = true;

        console.log("🐼 프로젝트 로딩 시작!");

    } else {

        projectsContainer.hidden = false;

        console.log("💗 프로젝트 로딩 종료!");

    }

};

// 105. 로딩 상태와 프로젝트 출력 연결
const loadGithubProjects = async () => {

    if (isProjectsLoading) {

        return;

    }

    // 106. 로딩 시작
    setProjectsLoading(true);

    try {

        // 107. GitHub 프로젝트 불러오기
        await displayGithubProjects();

    } finally {

        // 108. 로딩 종료
        setProjectsLoading(false);

    }

};

// 109. 로딩 기능 연결 확인
console.log("💗 프로젝트 로딩 기능 연결 성공!");

// 110. GitHub 프로젝트 불러오기 실행

/* ========================================
   GitHub API 오류 처리 및 다시 시도 기능
======================================== */

// 111. 다시 시도 버튼 찾기
const retryButton =
    document.querySelector("#retry-button");

// 112. 프로젝트 오류 표시 함수
const showProjectsError = (error) => {

    if (!projectsContainer || !projectsStatus) {

        return;

    }

    // 이전 프로젝트 데이터 초기화
    githubProjects = [];

    processedProjects = [];

    // 기존 프로젝트 카드 제거
    projectsContainer.innerHTML = "";

    // 113. 오류 메시지 표시
    if (
        error.message.includes("요청 제한") ||
        error.message.includes("접근 제한")
    ) {

        projectsStatus.textContent =
            "⚠️ GitHub API 요청 또는 접근 제한이 발생했습니다. 잠시 후 다시 시도해주세요.";

    } else {

        projectsStatus.textContent =
            "⚠️ 프로젝트를 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 시도해주세요.";

    }

    // 114. 다시 시도 버튼 표시
    if (retryButton) {

        retryButton.hidden = false;

    }

    console.log("🐼 프로젝트 오류 상태 표시 완료!");

};

// 115. 안전한 프로젝트 불러오기 함수
const safeLoadGithubProjects = async () => {

    if (isProjectsLoading) {

        return;

    }

    // 다시 시도 버튼 숨기기
    if (retryButton) {

        retryButton.hidden = true;

    }

    try {

        await loadGithubProjects();

    } catch (error) {

        showProjectsError(error);

    }

};

// 116. 다시 시도 버튼 클릭 이벤트
if (retryButton) {

    retryButton.addEventListener("click", () => {

        console.log("🐼 GitHub 프로젝트 다시 시도!");

        safeLoadGithubProjects();

    });

    console.log("💗 다시 시도 버튼 기능 연결 성공!");

} else {

    console.error("다시 시도 버튼을 찾을 수 없습니다.");

}

// 117. 오류 처리 기능 연결 확인
console.log("💗 GitHub API 오류 처리 기능 연결 성공!");

// 118. GitHub 프로젝트 불러오기 실행

/* ========================================
   GitHub 빈 저장소 상태 처리 기능
======================================== */

// 119. 빈 저장소 안내 함수
const showEmptyProjects = () => {

    if (!projectsContainer || !projectsStatus) {

        return;

    }

    // 120. 기존 프로젝트 카드 제거
    projectsContainer.innerHTML = "";

    // 121. 빈 저장소 안내 메시지 표시
    projectsStatus.textContent =
        "🐼 아직 등록된 GitHub 프로젝트가 없습니다.";

    // 122. 빈 저장소 안내 카드 만들기
    const emptyCard = document.createElement("article");

    emptyCard.classList.add("project-card");

    const emptyTitle = document.createElement("h3");

    emptyTitle.textContent = "📂 새로운 도전 준비 중";

    const emptyDescription = document.createElement("p");

    emptyDescription.textContent =
        "새로운 배움과 도전을 준비하고 있습니다.";

    emptyCard.appendChild(emptyTitle);

    emptyCard.appendChild(emptyDescription);

    projectsContainer.appendChild(emptyCard);

    // 123. 다시 시도 버튼 숨기기
    if (retryButton) {

        retryButton.hidden = true;

    }

    console.log("💗 빈 저장소 상태 표시 완료!");

};

// 124. 프로젝트 데이터 상태에 따른 화면 출력
const renderProjectsByState = (projects) => {

    if (projects.length === 0) {

        showEmptyProjects();

    } else {

        renderGithubProjects(projects);

       observeGithubProjectCards(); 

    }

};

// 125. 빈 저장소 처리 기능 연결 확인
console.log("💗 빈 저장소 처리 기능 연결 성공!");

// 126. GitHub 프로젝트 불러오기 실행

/* ========================================
   GitHub 프로젝트 카드 등장 애니메이션
======================================== */

// 127. 프로젝트 카드 애니메이션 함수
const observeGithubProjectCards = () => {

    const cards = document.querySelectorAll(
        "#projects-container .project-card"
    );

    // 128. 브라우저 기능 지원 확인
    if (!("IntersectionObserver" in window)) {

        return;

    }

    // 129. 프로젝트 카드 관찰 설정
    const projectObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                    console.log(
                        "🐼 GitHub 프로젝트 카드 등장 완료!"
                    );

                }

            });

        },
        {
            threshold: 0.2
        }
    );

    // 130. 프로젝트 카드 관찰 시작
    cards.forEach((card) => {

        card.classList.add("reveal");

        projectObserver.observe(card);

        card.addEventListener("focusin", () => {

            card.classList.add("visible");

            projectObserver.unobserve(card);

        });

    });

    // 131. 애니메이션 연결 확인
    console.log(
        "💗 GitHub 프로젝트 카드 애니메이션 연결 성공!"
    );

    console.log("관찰 대상 카드 개수:", cards.length);

};

// 132. GitHub 프로젝트 불러오기 실행
safeLoadGithubProjects();

// ========================================
// 타이핑 애니메이션
// ========================================

// 타이핑 애니메이션 요소 연결
const typingText =
    document.querySelector("#typing-text");

// 기존 자기소개 문구 저장
const originalTypingText =
    typingText ? typingText.textContent.trim() : "";

// 현재 타이핑 글자 위치
let typingIndex = 0;

// 타이핑 애니메이션 실행 함수
const runTypingAnimation = () => {
    if (!typingText) {
        return;
    }

    if (typingIndex < originalTypingText.length) {
        typingIndex++;

        typingText.textContent =
            originalTypingText.slice(0, typingIndex);

        setTimeout(runTypingAnimation, 120);
    }
};

// 타이핑 애니메이션 자동 시작
if (
    typingText &&
    originalTypingText.length > 0 &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
    typingText.textContent = "";
    typingIndex = 0;
    runTypingAnimation();
}
