// Everything on the page lives here. Edit this file, not the markup.
// [text](url) becomes a link; everything else is plain text.
// Copy approved by Karan 2026-12-18.
// Sources: resume rev. 11, the project repos' READMEs, and the Personal Site project notes.
// The scroll-driven resume version of this site is saved in ../personal-site-scroll.

export const person = {
  name: 'Karan Sadiora',
  email: 'karan@virginia.edu',
  github: 'https://github.com/ksadiora',
  linkedin: 'https://linkedin.com/in/ksadiora',
  // Demos and code for everything built (projects/index.html). Opens in the same tab.
  projects: '/projects/',
  // The resume link shows only when this is set. Use a public copy of the resume (no phone number or
  // street address), saved in public/ and committed, e.g. public/resume.pdf → '/resume.pdf'.
  resumePdf: null,
};

export const hello = "hi, i'm karan.";

// ~~~ becomes a blurred bar. The company's name is left out on purpose (Karan, 2026-12-18): never write it here.
export const currently = [
  // Arcophos: signed 2026-12-11, starts 2027-01-04. Change "an incoming intern" to "an intern" then.
  "i study neuroscience at [uva](https://www.virginia.edu), and i'm an incoming intern at [arcophos](https://arcophos.com), training and testing healthcare ai in sf.",
  // "backed by telora" is Karan's call (2026-12-18); he'll say when it changes.
  "i'm also co-founding ~~~, something in healthcare, backed by [telora](https://telora.com).",
];

export const before = 'before this, i:';

// One line per dendrite, top branch first. Hovering a line sends an input down that branch.
export const previously = [
  // Janes Lab, UVA Biomedical Engineering, since Oct 2026.
  "learned how to image early breast cancer in uva's [janes lab](https://systemsbioe.org)",
  // ksadiora/aftercare README; VTHacks 14, Sep 2026.
  'took 3rd at vthacks with [aftercare](https://github.com/ksadiora/aftercare), which checks in on patients after they leave the hospital',
  // BI-CTSICN/Urea_Cycle_App (private repo), Children's National, 2025–26. Links to /urea-cycle/ (paper, poster, hub).
  "built a [research hub](/urea-cycle/) for urea cycle disorders at children's national",
  // Resume: NRL SEAP 2025 (lateral flow immunoassays); Computational Molecular Bioscience 14(3), 2024.
  'made drug tests at the naval research lab and [published a paper](https://doi.org/10.4236/cmb.2024.143005) on longer-lasting protein drugs',
  // MedicsUSA, summer 2026 (202 hours logged); CCMA effective 2026-10-18.
  'worked 200+ hours as a medical assistant and got my ccma',
];

export const also = [
  "i also started [stemleap](https://stemleap.us), a stem nonprofit that's taught 200+ students.",
];

// The five dendrites, in the same order as `previously`. Dark-mode color, light-mode color.
export const inputs = [
  { id: 'a', color: '#ff5fb0', light: '#d6247a' },
  { id: 'b', color: '#49e08a', light: '#12925a' },
  { id: 'c', color: '#ffb547', light: '#bf7400' },
  { id: 'd', color: '#b38cff', light: '#7348d8' },
  { id: 'e', color: '#4f8dff', light: '#2a5fd6' },
];
