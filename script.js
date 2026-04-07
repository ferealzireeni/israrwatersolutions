const reveals = document.querySelectorAll(".reveal");
const devaSpotlight = document.querySelector("[data-deva-spotlight]");
const processSequence = document.querySelector("[data-process-sequence]");
const executionSequence = document.querySelector("[data-execution-sequence]");
const applicationsSpotlight = document.querySelector("[data-applications-spotlight]");
const solutionsDomains = document.querySelector("[data-solutions-domains]");
const useCasesLibrary = document.querySelector("[data-use-cases-library]");
const technologyOrbit = document.querySelector("[data-technology-orbit]");
const technologyProcess = document.querySelector("[data-technology-process]");
const technologyArchitecture = document.querySelector("[data-technology-architecture]");
const technologyAdaptability = document.querySelector("[data-technology-adaptability]");
const solutionsFraming = document.querySelector("[data-solutions-framing]");
const aboutSequence = document.querySelector("[data-about-sequence]");
const aboutLifecycle = document.querySelector("[data-about-lifecycle]");
const aboutOutcomes = document.querySelector("[data-about-outcomes]");
const aboutApproach = document.querySelector("[data-about-approach]");
const challengeBreakdown = document.querySelector("[data-challenge-breakdown]");
const fixedBrand = document.querySelector(".site-brand-fixed");

if (fixedBrand) {
  const syncFixedBrand = () => {
    const isCompactViewport = window.matchMedia("(max-width: 640px)").matches;
    fixedBrand.style.position = "fixed";
    fixedBrand.style.top = isCompactViewport ? "0.5rem" : "0.35rem";
    fixedBrand.style.left = isCompactViewport ? "1rem" : "1.25rem";
    fixedBrand.style.right = "auto";
    fixedBrand.style.bottom = "auto";
    fixedBrand.style.zIndex = "40";
    fixedBrand.style.transform = "translate3d(0, 0, 0)";
    fixedBrand.style.pointerEvents = "auto";
  };

  document.body.appendChild(fixedBrand);
  syncFixedBrand();
  window.addEventListener("resize", syncFixedBrand, { passive: true });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

reveals.forEach((element, index) => {
  if (element.classList.contains("stagger-card")) {
    const staggerCards = Array.from(document.querySelectorAll(".stagger-card"));
    const staggerIndex = staggerCards.indexOf(element);
    element.style.transitionDelay = `${180 + staggerIndex * 160}ms`;
  } else {
    element.style.transitionDelay = `${Math.min(index * 90, 360)}ms`;
  }
  observer.observe(element);
});

if (processSequence) {
  const nodes = Array.from(processSequence.querySelectorAll(".process-node"));
  const label = processSequence.querySelector(".process-detail-label");
  const title = processSequence.querySelector(".process-detail-title");
  const text = processSequence.querySelector(".process-detail-text");
  let activeIndex = 0;
  let hasStarted = false;
  let processTimer = null;

  const setActiveProcess = (index) => {
    const node = nodes[index];
    if (!node) {
      return;
    }

    activeIndex = index;

    nodes.forEach((item, itemIndex) => {
      const isActive = itemIndex === index;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });

    processSequence.style.setProperty("--process-progress", `${index}`);

    if (label) {
      label.textContent = node.dataset.label || "";
    }

    if (title) {
      title.textContent = node.dataset.title || "";
    }

    if (text) {
      text.textContent = node.dataset.description || "";
    }
  };

  const queueNextProcess = () => {
    window.clearTimeout(processTimer);
    processTimer = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % nodes.length;
      setActiveProcess(nextIndex);
      queueNextProcess();
    }, 2400);
  };

  const startProcessSequence = () => {
    if (hasStarted || nodes.length === 0) {
      return;
    }

    hasStarted = true;
    setActiveProcess(0);
    queueNextProcess();
  };

  const processObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startProcessSequence();
          processObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.45 }
  );

  processObserver.observe(processSequence);

  nodes.forEach((node, index) => {
    node.addEventListener("click", () => {
      setActiveProcess(index);
      if (hasStarted) {
        queueNextProcess();
      }
    });
  });
}

if (challengeBreakdown) {
  const frames = Array.from(challengeBreakdown.querySelectorAll("[data-challenge-frame]"));
  const challengeStateLabel = challengeBreakdown.querySelector("[data-challenge-state-label]");
  const challengeVisualTitle = challengeBreakdown.querySelector("[data-challenge-visual-title]");

  const setActiveChallengeFrame = (activeFrame) => {
    if (!activeFrame) {
      return;
    }

    const activeIndex = frames.indexOf(activeFrame);

    frames.forEach((frame) => {
      const isActive = frame === activeFrame;
      frame.classList.toggle("is-active", isActive);
      frame.setAttribute("aria-current", String(isActive));
    });

    challengeBreakdown.dataset.state = activeFrame.dataset.state || "complex";
    challengeBreakdown.style.setProperty(
      "--challenge-progress",
      `${activeIndex / Math.max(frames.length - 1, 1)}`
    );

    if (challengeStateLabel) {
      challengeStateLabel.textContent = activeFrame.dataset.shellLabel || "";
    }

    if (challengeVisualTitle) {
      challengeVisualTitle.textContent = activeFrame.dataset.visualTitle || "";
    }
  };

  const challengeObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visibleEntries.length > 0) {
        setActiveChallengeFrame(visibleEntries[0].target);
      }
    },
    {
      threshold: [0.35, 0.55, 0.75],
      rootMargin: "-12% 0px -22% 0px",
    }
  );

  frames.forEach((frame) => {
    challengeObserver.observe(frame);
  });
}

if (executionSequence) {
  const phases = Array.from(executionSequence.querySelectorAll(".execution-phase"));
  const label = executionSequence.querySelector(".execution-panel-label");
  const title = executionSequence.querySelector(".execution-panel-title");
  const text = executionSequence.querySelector(".execution-panel-text");
  const subtext = executionSequence.querySelector(".execution-panel-subtext");
  const points = executionSequence.querySelector(".execution-panel-points");
  let activeIndex = 0;
  let executionTimer = null;

  const setActiveExecution = (index) => {
    const phase = phases[index];
    if (!phase) {
      return;
    }

    activeIndex = index;

    phases.forEach((item, itemIndex) => {
      const isActive = itemIndex === index;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-selected", String(isActive));
    });

    if (label) {
      label.textContent = phase.dataset.label || "";
    }

    if (title) {
      title.textContent = phase.dataset.title || "";
    }

    if (text) {
      text.textContent = phase.dataset.description || "";
    }

    if (subtext) {
      subtext.textContent = phase.dataset.subtext || "";
    }

    if (points) {
      const pointItems = JSON.parse(phase.dataset.points || "[]");
      points.innerHTML = "";

      pointItems.forEach((point) => {
        const item = document.createElement("li");
        item.textContent = point;
        points.appendChild(item);
      });

      points.hidden = pointItems.length === 0;
    }
  };

  const queueNextExecution = () => {
    window.clearTimeout(executionTimer);
    executionTimer = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % phases.length;
      setActiveExecution(nextIndex);
      queueNextExecution();
    }, 2500);
  };

  setActiveExecution(0);
  queueNextExecution();

  phases.forEach((phase, index) => {
    phase.addEventListener("click", () => {
      setActiveExecution(index);
      queueNextExecution();
    });
  });
}

if (devaSpotlight) {
  const tabs = Array.from(devaSpotlight.querySelectorAll(".deva-tab"));
  const detailTitle = devaSpotlight.querySelector(".deva-detail-title");
  const detailText = devaSpotlight.querySelector(".deva-detail-text");
  const detailList = devaSpotlight.querySelector(".deva-detail-list");

  const setActiveTab = (activeTab) => {
    tabs.forEach((tab) => {
      const isActive = tab === activeTab;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    detailTitle.textContent = activeTab.dataset.title || "";
    detailText.textContent = activeTab.dataset.description || "";

    const points = JSON.parse(activeTab.dataset.points || "[]");
    detailList.innerHTML = "";

    points.forEach((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      detailList.appendChild(item);
    });

    detailList.hidden = points.length === 0;
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setActiveTab(tab);
    });
  });
}

if (applicationsSpotlight) {
  const applicationCards = Array.from(applicationsSpotlight.querySelectorAll(".application-card"));
  const applicationTitle = applicationsSpotlight.querySelector(".application-detail-title");
  const applicationText = applicationsSpotlight.querySelector(".application-detail-text");
  const applicationList = applicationsSpotlight.querySelector(".application-detail-list");

  const setActiveApplication = (activeCard) => {
    applicationCards.forEach((card) => {
      card.classList.toggle("is-active", card === activeCard);
    });

    applicationTitle.textContent = activeCard.dataset.title || "";
    applicationText.textContent = activeCard.dataset.description || "";

    const points = JSON.parse(activeCard.dataset.points || "[]");
    applicationList.innerHTML = "";

    points.forEach((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      applicationList.appendChild(item);
    });
  };

  applicationCards.forEach((card) => {
    card.addEventListener("click", () => {
      setActiveApplication(card);
    });
  });
}

if (solutionsDomains) {
  const tabs = Array.from(solutionsDomains.querySelectorAll(".solutions-domain-tab"));
  const detailKicker = solutionsDomains.querySelector(".solutions-domain-detail-kicker");
  const detailTitle = solutionsDomains.querySelector(".solutions-domain-detail-title");
  const detailText = solutionsDomains.querySelector(".solutions-domain-detail-text");
  const detailNote = solutionsDomains.querySelector(".solutions-domain-detail-note");

  const setActiveDomain = (activeTab) => {
    tabs.forEach((tab) => {
      const isActive = tab === activeTab;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    detailKicker.textContent = activeTab.dataset.kicker || "";
    detailTitle.textContent = activeTab.dataset.title || "";
    detailText.textContent = activeTab.dataset.text || "";
    detailNote.textContent = activeTab.dataset.note || "";
  };

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setActiveDomain(tab);
    });
  });
}

if (solutionsFraming) {
  const slides = Array.from(solutionsFraming.querySelectorAll(".solutions-framing-slide"));
  let activeIndex = 0;
  let framingTimer = null;

  const setActiveFraming = (index) => {
    activeIndex = index;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === index);
    });
    solutionsFraming.style.setProperty("--solutions-framing-progress", `${index}`);
  };

  const queueFraming = () => {
    window.clearTimeout(framingTimer);
    framingTimer = window.setTimeout(() => {
      setActiveFraming((activeIndex + 1) % slides.length);
      queueFraming();
    }, 2800);
  };

  const framingObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveFraming(0);
          queueFraming();
          framingObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  framingObserver.observe(solutionsFraming);
}

if (useCasesLibrary) {
  const useCaseFilters = Array.from(useCasesLibrary.querySelectorAll(".use-case-filter"));
  const useCaseLinks = Array.from(useCasesLibrary.querySelectorAll(".use-case-entry"));
  const useCaseReadMoreButtons = Array.from(useCasesLibrary.querySelectorAll(".use-case-entry-cta"));
  const prevButton = useCasesLibrary.querySelector("[data-use-cases-prev]");
  const nextButton = useCasesLibrary.querySelector("[data-use-cases-next]");
  const progressBar = useCasesLibrary.querySelector("[data-use-cases-progress]");
  const documentTitle = useCasesLibrary.querySelector(".use-case-document-title");
  const documentSummary = useCasesLibrary.querySelector(".use-case-document-summary");
  const documentContext = useCasesLibrary.querySelector(".use-case-document-context");
  const documentFocus = useCasesLibrary.querySelector(".use-case-document-focus");
  const documentDelivery = useCasesLibrary.querySelector(".use-case-document-delivery");
  const documentList = useCasesLibrary.querySelector(".use-case-document-list");
  const activeFilters = {
    industry: "all",
    water: "all",
    challenge: "all",
  };
  let visibleUseCases = [...useCaseLinks];
  let activePage = 0;

  const getUseCasesPerPage = () => {
    return 4;
  };

  const setActiveUseCase = (activeLink) => {
    useCaseLinks.forEach((link) => {
      const isActive = link === activeLink;
      link.classList.toggle("is-active", isActive);
      link.setAttribute("aria-selected", String(isActive));
    });

    documentTitle.textContent = activeLink.dataset.title || "";
    documentSummary.textContent = activeLink.dataset.outcomeLine || "";
    documentContext.textContent = activeLink.dataset.context || "";
    documentFocus.textContent = activeLink.dataset.challengeDetail || "";
    documentDelivery.textContent = activeLink.dataset.approach || "";

    const points = JSON.parse(activeLink.dataset.points || "[]");
    documentList.innerHTML = "";

    points.forEach((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      documentList.appendChild(item);
    });
  };

  const renderUseCasePage = () => {
    const perPage = getUseCasesPerPage();
    const totalPages = Math.max(1, Math.ceil(visibleUseCases.length / perPage));
    activePage = Math.min(activePage, totalPages - 1);

    useCaseLinks.forEach((link) => {
      if (!visibleUseCases.includes(link)) {
        link.hidden = true;
      }
    });

    visibleUseCases.forEach((link, index) => {
      const pageIndex = Math.floor(index / perPage);
      link.hidden = pageIndex !== activePage;
    });

    if (prevButton) {
      prevButton.disabled = activePage === 0;
    }

    if (nextButton) {
      nextButton.disabled = activePage >= totalPages - 1;
    }

    if (progressBar) {
      progressBar.style.width = `${(totalPages === 0 ? 0 : ((activePage + 1) / totalPages) * 100)}%`;
    }
  };

  const applyUseCaseFilters = () => {
    visibleUseCases = useCaseLinks.filter((link) => {
      const industryMatch = activeFilters.industry === "all" || link.dataset.industry === activeFilters.industry;
      const waterMatch = activeFilters.water === "all" || link.dataset.water === activeFilters.water;
      const challengeMatch = activeFilters.challenge === "all" || link.dataset.challenge === activeFilters.challenge;
      return industryMatch && waterMatch && challengeMatch;
    });

    activePage = 0;
    renderUseCasePage();

    const activeVisibleLink = visibleUseCases.find((link) => link.classList.contains("is-active"));
    const nextActiveLink = activeVisibleLink || visibleUseCases[0];

    if (nextActiveLink) {
      setActiveUseCase(nextActiveLink);
    }
  };

  useCaseFilters.forEach((filter) => {
    filter.addEventListener("click", () => {
      const { filterGroup, filterValue } = filter.dataset;
      activeFilters[filterGroup] = filterValue;

      useCaseFilters
        .filter((item) => item.dataset.filterGroup === filterGroup)
        .forEach((item) => item.classList.toggle("is-active", item === filter));

      applyUseCaseFilters();
    });
  });

  useCaseLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setActiveUseCase(link);
    });
  });

  useCaseReadMoreButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const parentEntry = button.closest(".use-case-entry");
      if (parentEntry) {
        setActiveUseCase(parentEntry);
      }
    });
  });

  prevButton?.addEventListener("click", () => {
    activePage = Math.max(0, activePage - 1);
    renderUseCasePage();
  });

  nextButton?.addEventListener("click", () => {
    const totalPages = Math.max(1, Math.ceil(visibleUseCases.length / getUseCasesPerPage()));
    activePage = Math.min(totalPages - 1, activePage + 1);
    renderUseCasePage();
  });

  window.addEventListener("resize", renderUseCasePage);

  applyUseCaseFilters();
}

if (technologyOrbit) {
  const slides = Array.from(technologyOrbit.querySelectorAll(".technology-orbit-slide"));
  const dots = Array.from(technologyOrbit.querySelectorAll(".technology-orbit-dots span"));
  let activeIndex = 0;
  let orbitTimer = null;

  const setActiveOrbit = (index) => {
    activeIndex = index;

    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === index);
    });

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === index);
    });
  };

  const startOrbit = () => {
    window.clearInterval(orbitTimer);
    orbitTimer = window.setInterval(() => {
      const nextIndex = (activeIndex + 1) % slides.length;
      setActiveOrbit(nextIndex);
    }, 2800);
  };

  const orbitObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveOrbit(0);
          startOrbit();
          orbitObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  orbitObserver.observe(technologyOrbit);
}

if (technologyProcess) {
  const tabs = Array.from(technologyProcess.querySelectorAll(".technology-process-tab"));
  const panel = technologyProcess.querySelector(".technology-process-panel");
  const panelTitle = technologyProcess.querySelector(".technology-process-panel-title");
  const panelText = technologyProcess.querySelector(".technology-process-panel-text");
  let activeIndex = 0;
  let processTimer = null;

  const setActiveProcess = (index) => {
    activeIndex = index;
    const focusPosition = `${((index + 0.5) / tabs.length) * 100}%`;
    technologyProcess.style.setProperty("--technology-process-focus", focusPosition);

    tabs.forEach((tab, tabIndex) => {
      const isActive = tabIndex === index;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    const activeTab = tabs[index];
    panel.classList.add("is-transitioning");

    window.setTimeout(() => {
      panelTitle.textContent = activeTab.dataset.title || "";
      panelText.textContent = activeTab.dataset.description || "";
      panel.classList.remove("is-transitioning");
    }, 160);
  };

  const queueTechnologyProcess = () => {
    window.clearTimeout(processTimer);
    processTimer = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % tabs.length;
      setActiveProcess(nextIndex);
      queueTechnologyProcess();
    }, 2600);
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      setActiveProcess(index);
      queueTechnologyProcess();
    });
  });

  const technologyProcessObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveProcess(0);
          queueTechnologyProcess();
          technologyProcessObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  technologyProcessObserver.observe(technologyProcess);
}

if (technologyArchitecture) {
  const steps = Array.from(technologyArchitecture.querySelectorAll(".technology-architecture-step"));
  const slides = Array.from(technologyArchitecture.querySelectorAll(".technology-architecture-slide"));
  const spotlight = technologyArchitecture.querySelector(".technology-architecture-spotlight");
  let activeIndex = 0;
  let architectureTimer = null;

  const setActiveArchitecture = (index) => {
    activeIndex = index;
    const focusMap = [
      { x: "50%", y: "24%" },
      { x: "92%", y: "50%" },
      { x: "50%", y: "83%" },
      { x: "8%", y: "50%" },
    ];
    const focus = focusMap[index] || focusMap[0];
    technologyArchitecture.style.setProperty("--technology-architecture-focus-x", focus.x);
    technologyArchitecture.style.setProperty("--technology-architecture-focus-y", focus.y);

    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === index);
    });

    steps.forEach((step, stepIndex) => {
      const isActive = stepIndex === index;
      step.classList.toggle("is-active", isActive);
      step.setAttribute("aria-selected", String(isActive));
    });

    if (spotlight) {
      spotlight.classList.add("is-transitioning");
      window.setTimeout(() => {
        spotlight.classList.remove("is-transitioning");
      }, 520);
    }
  };

  const queueArchitecture = () => {
    window.clearTimeout(architectureTimer);
    architectureTimer = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % slides.length;
      setActiveArchitecture(nextIndex);
      queueArchitecture();
    }, 2800);
  };

  steps.forEach((step, index) => {
    step.addEventListener("click", () => {
      setActiveArchitecture(index);
      queueArchitecture();
    });
  });

  const architectureObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveArchitecture(0);
          queueArchitecture();
          architectureObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  architectureObserver.observe(technologyArchitecture);
}

if (aboutSequence) {
  const sequenceItems = Array.from(aboutSequence.querySelectorAll(".about-intro-sequence-item"));
  let hasStarted = false;

  const startAboutSequence = () => {
    if (hasStarted || sequenceItems.length === 0) {
      return;
    }

    hasStarted = true;

    sequenceItems.forEach((item, index) => {
      window.setTimeout(() => {
        item.classList.add("is-visible");

        window.setTimeout(() => {
          item.classList.add("is-active");
        }, 80);
      }, index * 360);
    });
  };

  const aboutObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startAboutSequence();
          aboutObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  aboutObserver.observe(aboutSequence);
}

if (aboutLifecycle) {
  const tabs = Array.from(aboutLifecycle.querySelectorAll(".about-lifecycle-tab"));
  const panel = aboutLifecycle.querySelector(".about-lifecycle-panel");
  const panelTitle = aboutLifecycle.querySelector(".about-lifecycle-panel-title");
  const panelText = aboutLifecycle.querySelector(".about-lifecycle-panel-text");
  const trackProgress = aboutLifecycle.querySelector(".about-lifecycle-track-progress");
  let activeIndex = 0;
  let hasStarted = false;
  let cycleTimer = null;

  const setActiveLifecycle = (index) => {
    activeIndex = index;

    tabs.forEach((tab, tabIndex) => {
      const isActive = tabIndex === index;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    const activeTab = tabs[index];
    panel.classList.add("is-transitioning");

    window.setTimeout(() => {
      panelTitle.textContent = activeTab.dataset.title || "";
      panelText.textContent = activeTab.dataset.description || "";
      trackProgress.style.transform = `translateX(${index * 100}%)`;
      panel.classList.remove("is-transitioning");
    }, 180);
  };

  const queueCycle = () => {
    window.clearTimeout(cycleTimer);
    cycleTimer = window.setTimeout(() => {
      const nextIndex = (activeIndex + 1) % tabs.length;
      setActiveLifecycle(nextIndex);
      queueCycle();
    }, 2500);
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      setActiveLifecycle(index);
      queueCycle();
    });
  });

  const lifecycleObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasStarted) {
          hasStarted = true;
          setActiveLifecycle(0);
          queueCycle();
          lifecycleObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  lifecycleObserver.observe(aboutLifecycle);
}

if (aboutOutcomes) {
  const outcomesObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          aboutOutcomes.classList.add("is-visible");
          outcomesObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.45 }
  );

  outcomesObserver.observe(aboutOutcomes);
}

if (aboutApproach) {
  const approachObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          aboutApproach.classList.add("is-visible");
          approachObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.68,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  approachObserver.observe(aboutApproach);
}
