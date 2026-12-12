export const cv = {
  name: 'Heah Hung Xun',
  affiliation: 'Xiamen University Malaysia',
  email: 'PHY2409025@xmu.edu.my',
  github: 'https://github.com/hhungxun',
  pdf: '/cv.pdf',
  updated: '2026-12',

  summary:
    'B.Sc. Physics undergraduate at Xiamen University Malaysia studying gravity-induced entanglement and the quantum–classical interface. My work combines theoretical modelling with numerical simulations in Python.',

  projects: [
    {
      title: 'Gravity-Induced Entanglement',
      period: 'Undergraduate research · 2026',
      bullets: [
        'Investigate how gravity can generate entanglement between two masses using Gaussian quantum optics.',
        'Use covariance-matrix models to study how noise affects the ability to observe entanglement.',
      ],
    },
    {
      title: 'Phase-Space Quantum Mechanics and Semiclassical Limits',
      period: 'January 2026',
      link: '/blog/weyl-wigner-moyal-classical-limit',
      bullets: [
        'Wrote a pedagogical monograph on the Weyl–Wigner correspondence and derived the classical Poisson bracket as the leading-order limit of the Moyal bracket.',
      ],
    },
    {
      title: 'Angular Momentum Algebra and the Hydrogen Atom',
      period: 'December 2025',
      link: '/blog/so3-su2-angular-momentum',
      bullets: [
        'Used rotation symmetry, Lie algebras, and ladder operators to develop the theory of angular momentum and apply it to the hydrogen atom.',
      ],
    },
    {
      title: 'Quantum Walks',
      period: 'April–September 2025',
      link: '/blog/quantum-walk-spreading',
      bullets: [
        'Studied discrete- and continuous-time quantum walks and simulated the difference between quantum ballistic spreading and classical diffusion in Python.',
      ],
    },
  ],

  directions: [
    {
      title: 'Gaussian quantum systems',
      text: 'Covariance-matrix methods for modelling continuous-variable dynamics and entanglement.',
    },
    {
      title: 'Quantum–classical correspondence',
      text: 'Phase-space formulations of quantum mechanics and the emergence of classical dynamics in semiclassical limits.',
    },
  ],

  education: [
    {
      period: '2023 – present',
      degree: 'B.Sc. in Physics',
      institution: 'Xiamen University Malaysia',
      coursework:
        'Quantum Mechanics I, Electrodynamics, Mathematical Methods, Theoretical Mechanics, Linear Algebra, Differential Equations, Numerical Methods, Optics',
    },
  ],

  activities: [
    {
      title: 'Vice President, Physics Student Council',
      period: 'September 2025 – present',
      bullets: [
        'Coordinate academic events and peer mentoring; founded and host the departmental Physics Forum student journal club.',
        'Delivered the departmental talk A Year in Physics.',
      ],
      link: 'https://forum.physicsxmum.my/',
    },
    {
      title: 'Vice President, Astronomy Club',
      period: 'September 2025 – present',
      bullets: ['Organise telescope sessions and member-led knowledge sharing.'],
    },
  ],

  skills: [
    {
      area: 'Mathematical methods',
      text: 'Gaussian quantum optics, symplectic and covariance-matrix methods, phase-space quantum mechanics, Lie algebras, and representation theory',
    },
    {
      area: 'Scientific computing',
      text: 'Python (NumPy, SciPy, QuTiP, Matplotlib), Octave/MATLAB, and numerical integration',
    },
    {
      area: 'Programming & tools',
      text: 'Python, C++, LaTeX/TikZ, Git, Linux, GitHub, Jupyter',
    },
  ],
} as const;
