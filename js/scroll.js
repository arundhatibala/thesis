export function initScrolly(onStepChange) {
  const steps = document.querySelectorAll(".step");

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const step = entry.target.dataset.step;
          onStepChange(step);
        }
      });
    },
    { threshold: 0.6 }
  );

  steps.forEach(step => observer.observe(step));
}
