const technologyDetails = {
  'HTML5': ['The structure for clear, accessible web pages.', 'Used in Theobroma, Perfume Bella and Techora.', 'Used in completed projects'],
  'CSS3': ['Layout, typography and responsive visual styling.', 'Used across Theobroma, Perfume Bella and Techora.', 'Used in completed projects'],
  'JavaScript ES6+': ['Browser interactions, DOM behaviour and client-side logic.', 'Used in Theobroma and the Perfume Bella web experience.', 'Used in completed projects'],
  'React.js': ['Component-based interfaces for interactive web views.', 'Used in Techora and the frontend-only DevForge AI interface.', 'Used in completed projects'],
  'Next.js': ['React application structure and routing.', 'Used for the DevForge AI frontend concept.', 'Used in a completed project'],
  'TypeScript': ['Typed application code for React-based interfaces.', 'Used in Techora and DevForge AI.', 'Used in completed projects'],
  'Tailwind CSS': ['Utility-based styling for consistent interface systems.', 'Used in the DevForge AI frontend interface.', 'Used in a completed project'],
  'Python': ['Scripting and backend service development.', 'Used for Perfume Bella backend work.', 'Used in a completed project'],
  'FastAPI': ['HTTP APIs and backend routes.', 'Used for API work in Perfume Bella.', 'Used in a completed project'],
  'Node.js': ['Server-side JavaScript and application backends.', 'Used in the Techora client project.', 'Used in a completed project'],
  'Express.js': ['Routing and HTTP service structure for Node.js.', 'Used as part of the Techora client project.', 'Used in a completed project'],
  'Supabase': ['Hosted data and backend services.', 'Used for data handling in Perfume Bella.', 'Used in a completed project'],
  'Firebase': ['Application backend and service integrations.', 'Used in the Techora client project.', 'Used in a completed project'],
  'SQL': ['Relational data querying and structure.', 'Working knowledge for application data needs.', 'Working knowledge'],
  'REST APIs': ['Structured request and response interfaces.', 'Used to connect application features with external services.', 'Working knowledge'],
  'Razorpay API': ['Payment order creation and verification flows.', 'Used for payment integration in Perfume Bella.', 'Used in a completed project'],
  'Delhivery API': ['Delivery and shipping integration.', 'Used for the Perfume Bella delivery workflow.', 'Used in a completed project'],
  'Postman': ['Testing and debugging API requests.', 'Used while working with API integrations.', 'Working knowledge'],
  'Payment integration': ['Payment requests, verification and order workflow connections.', 'Used in Perfume Bella.', 'Used in a completed project'],
  'Webhook integration': ['Receiving event updates from connected services.', 'Used for the verified Razorpay webhook workflow in Perfume Bella.', 'Used in a completed project'],
  'Git': ['Version history, branching and local project management.', 'Because Ctrl + Z is not enough.', 'Working knowledge'],
  'GitHub': ['Repository hosting and source control.', 'Used to store and share portfolio work.', 'Working knowledge'],
  'VS Code': ['The primary editor for frontend and backend development.', 'Used across portfolio and project work.', 'Working knowledge'],
  'npm': ['JavaScript package and script management.', 'Used for project dependencies and local builds.', 'Working knowledge'],
  'Vercel': ['Deployment and hosting for web applications.', 'Used for portfolio and web project deployments.', 'Working knowledge'],
  'Terminal / Command Line': ['Running local tools, scripts and package workflows.', 'Used in everyday development work.', 'Working knowledge']
};

const annotationMap = {
  'HTML5': 'The skeleton. Please don’t remove it.',
  'CSS3': 'Responsible for making things look expensive.',
  'JavaScript ES6+': 'Things get interesting here.',
  'React.js': 'Everything is a component. EVERYTHING.',
  'FastAPI': 'The backstage crew.',
  'Supabase': 'Where the data hangs out.',
  'Git': 'Because Ctrl + Z isn’t enough.'
};

let expandedNode = null;
const detail = document.querySelector('.technology-detail');
const detailStatus = detail.querySelector('.detail-status');
const detailTitle = detail.querySelector('h3');
const detailRole = detail.querySelector('.detail-role');
const detailProject = detail.querySelector('.detail-project');

function closeTechnology() {
  if (!expandedNode) return;
  expandedNode.classList.remove('is-expanded');
  expandedNode.setAttribute('aria-expanded', 'false');
  expandedNode = null;
  detail.classList.remove('is-open');
  detailStatus.textContent = 'NO SIGNAL SELECTED';
  detailTitle.textContent = 'Select a node.';
  detailRole.textContent = 'Technology details will appear here without leaving the map.';
  detailProject.textContent = '';
}

function selectTechnology(node) {
  if (expandedNode === node) {
    closeTechnology();
    return;
  }
  if (expandedNode) {
    expandedNode.classList.remove('is-expanded');
    expandedNode.setAttribute('aria-expanded', 'false');
  }
  expandedNode = node;
  node.classList.add('is-expanded');
  node.setAttribute('aria-expanded', 'true');
  const key = node.dataset.tech;
  const item = technologyDetails[key];
  if (!item) return;
  detail.classList.add('is-open');
  detailStatus.textContent = item[2];
  detailTitle.textContent = key;
  detailRole.textContent = `${item[0]} ${annotationMap[key] ? ` / ${annotationMap[key]}` : ''}`;
  detailProject.textContent = `CONTEXT / ${item[1]}`;
}

document.querySelectorAll('.node').forEach(node => {
  node.addEventListener('mouseenter', () => {
    const annotation = annotationMap[node.dataset.tech];
    if (annotation) node.title = annotation;
  });
  node.addEventListener('click', () => selectTechnology(node));
});
detail.querySelector('button').addEventListener('click', closeTechnology);

const combinations = {
  theobroma: {
    technologies: ['HTML5', 'CSS3', 'JavaScript ES6+'],
    title: 'Client website development',
    description: 'A real 2024 freelance client website for Theobroma. The verified association is limited to HTML, CSS and JavaScript.',
    project: 'Theobroma',
    link: '../project/index.html#theobroma'
  },
  bella: {
    technologies: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Python', 'FastAPI', 'Supabase', 'Razorpay API', 'Delhivery API', 'Webhook integration', 'Payment integration', 'REST APIs'],
    title: 'Integrated e-commerce experience',
    description: 'Perfume Bella connects a web storefront with backend functionality, Supabase data, Razorpay payment verification, webhooks and Delhivery delivery workflows.',
    project: 'Perfume Bella',
    link: '../project/index.html#perfume-bella'
  },
  techora: {
    technologies: ['HTML5', 'CSS3', 'JavaScript ES6+', 'Node.js', 'Express.js', 'Firebase'],
    title: 'Client-facing lead-generation website',
    description: 'Techora is a real startup client project for website-related services, with clear service presentation and appointment or project-enquiry actions.',
    project: 'Techora',
    link: '../project/index.html#techora'
  },
  devforge: {
    technologies: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS'],
    title: 'Developer workspace interface',
    description: 'A frontend-only interface built with Next.js, React, TypeScript, Tailwind CSS, shadcn/ui and Framer Motion. It uses mock data; no backend, authentication, database or live AI is implemented.',
    project: 'DevForge AI',
    link: null
  }
};

const output = document.querySelector('.combination-output');
const outputLabel = output.querySelector('.output-label');
const outputTitle = output.querySelector('h3');
const outputCopy = output.querySelector('.output-copy');
const outputProject = output.querySelector('.output-project');
const outputLink = output.querySelector('.output-link');
const recipeButtons = document.querySelectorAll('.recipe');
const mobileLayout = window.matchMedia('(max-width: 700px)');
const combinationSystem = document.querySelector('.combination-system');

function placeOutputForLayout() {
  if (!mobileLayout.matches && output.parentElement !== combinationSystem) {
    combinationSystem.appendChild(output);
  } else if (mobileLayout.matches && output.parentElement === document.querySelector('.combination-inputs')) {
    combinationSystem.appendChild(output);
  }
}

function placeOutputAfterRecipe(button) {
  if (mobileLayout.matches) button.insertAdjacentElement('afterend', output);
  else placeOutputForLayout();
}

function clearCombination() {
  recipeButtons.forEach(button => {
    button.classList.remove('is-selected');
    button.setAttribute('aria-expanded', 'false');
  });
  document.querySelectorAll('.node').forEach(node => node.classList.remove('is-highlighted', 'is-dimmed'));
  outputLabel.textContent = 'OUTPUT / NO SIGNAL SELECTED';
  outputTitle.textContent = 'Choose a recipe.';
  outputCopy.textContent = 'The matching technology nodes will mark themselves on the signal map.';
  outputProject.textContent = '';
  outputLink.hidden = true;
  outputLink.removeAttribute('href');
  placeOutputForLayout();
}

function selectCombination(button) {
  if (button.classList.contains('is-selected')) {
    clearCombination();
    return;
  }
  closeTechnology();
  clearCombination();
  const item = combinations[button.dataset.combination];
  button.classList.add('is-selected');
  button.setAttribute('aria-expanded', 'true');
  document.querySelectorAll('.node').forEach(node => {
    if (item.technologies.includes(node.dataset.tech)) node.classList.add('is-highlighted');
    else node.classList.add('is-dimmed');
  });
  outputLabel.textContent = `OUTPUT / ${item.project.toUpperCase()}`;
  outputTitle.textContent = item.title;
  outputCopy.textContent = item.description;
  outputProject.textContent = `PROJECT / ${item.project}`;
  if (item.link) {
    outputLink.href = item.link;
    outputLink.hidden = false;
  }
  placeOutputAfterRecipe(button);
}

recipeButtons.forEach(button => button.addEventListener('click', () => selectCombination(button)));
output.querySelector('.clear-combination').addEventListener('click', clearCombination);
mobileLayout.addEventListener('change', placeOutputForLayout);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeTechnology();
    clearCombination();
  }
});

const toTop = document.querySelector('.skills-to-top');
const updateToTop = () => {
  const isVisible = window.scrollY > 600;
  toTop.classList.toggle('is-visible', isVisible);
  toTop.tabIndex = isVisible ? 0 : -1;
};
toTop.addEventListener('click', () => window.scrollTo({
  top: 0,
  behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}));
window.addEventListener('scroll', updateToTop, { passive: true });
updateToTop();
