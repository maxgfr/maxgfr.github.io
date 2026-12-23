+++
title = "DevOps: from commit to production"
description = "Freelance DevOps: continuous integration and delivery, Docker, Kubernetes, AWS and GitHub Actions. My pipeline explained step by step, with a real run."
template = "devops.html"

[extra]
seo_title = "Freelance DevOps: CI/CD, Docker, Kubernetes | Maxime Golfier"
lede = "Writing the code is not enough: it has to be tested, shipped, and rolled back when needed. I set up the pipeline that goes from the commit to production, and I use it every day on my own projects."
cta = "Tell me about your project"
cta_more = "What I do as a freelancer"
chain_title = "The pipeline, step by step"
run_title = "A real run"

[[extra.chain]]
name = "Commit"
text = "One change, one clear message. The message will decide the version number."
proof = "Signed commits, in the Conventional Commits format."

[[extra.chain]]
name = "Check"
text = "Types, lint, unit tests and tests in real browsers, all at the same time."
proof = "All my public repositories, over 120 of them, have automatic checks."

[[extra.chain]]
name = "Secure"
branch = true
text = "Meanwhile: dependencies kept current, compromised packages spotted, secrets that stay in."
proof = "Dependabot, and my own tools: [package-checker.sh](https://github.com/maxgfr/package-checker.sh), [secretgate](https://github.com/maxgfr/secretgate), [ultrasec](https://github.com/maxgfr/ultrasec)."

[[extra.chain]]
name = "Build"
text = "The same result on every machine: a Docker image, a binary, a package or a static site."
proof = "For Linux, macOS and Windows depending on the project."

[[extra.chain]]
name = "Release"
text = "The version, its notes and the packages leave together, with no step done by hand."
proof = "npm, [Homebrew](https://github.com/maxgfr/homebrew-tap), GitHub Releases, container images, GitHub Pages. 90 of my projects have published versions."

[extra.run]
longest = 427
caption = "[Cursus](https://maxgfr.github.io/cursus/), 23 December 2026: the whole suite before shipping [version 1.27.2](https://github.com/maxgfr/cursus/releases/tag/v1.27.2). 1 h 15 of checks split into 13 jobs, the longest taking 7 minutes."
jobs = [
  { name = "types, lint, units, build", seconds = 427, time = "7 min 07" },
  { name = "Chrome, desktop 1/3", seconds = 274, time = "4 min 34" },
  { name = "Chrome, desktop 2/3", seconds = 245, time = "4 min 05" },
  { name = "Chrome, desktop 3/3", seconds = 273, time = "4 min 33" },
  { name = "Safari, desktop 1/3", seconds = 353, time = "5 min 53" },
  { name = "Safari, desktop 2/3", seconds = 404, time = "6 min 44" },
  { name = "Safari, desktop 3/3", seconds = 384, time = "6 min 24" },
  { name = "Safari, iPad 1/3", seconds = 369, time = "6 min 09" },
  { name = "Safari, iPad 2/3", seconds = 340, time = "5 min 40" },
  { name = "Safari, iPad 3/3", seconds = 342, time = "5 min 42" },
  { name = "Safari, iPhone 1/3", seconds = 352, time = "5 min 52" },
  { name = "Safari, iPhone 2/3", seconds = 375, time = "6 min 15" },
  { name = "Safari, iPhone 3/3", seconds = 395, time = "6 min 35" },
]
+++

---

## What I can set up for you

- **Continuous integration that tells the truth**: fast, repeatable, and red only when something is broken
- **Releases without ceremony**: merging is enough, and so is rolling back
- **Containers and a cloud that fit you**: Docker first, Kubernetes when it earns its place
- **A clean supply chain**: dependencies followed, narrow permissions, secrets out of the code

---

## Where I did it

- **IBM France**: client prototypes in containers, deployed on IBM Cloud's Kubernetes
- **Sinaps**: architecture, infrastructure and security of the platform on AWS, with CI/CD
- **beta.gouv.fr**: unit, integration and end-to-end tests of the French labour code online, in CI/CD
- **My projects**: some sixty apps online, some forty tools on Homebrew, kept current by automatic jobs

---

## My tools

Docker, Kubernetes, GitHub Actions, AWS, IBM Cloud, OVH, semantic-release, Trivy, Semgrep, gitleaks, PostgreSQL, MongoDB, Bash.
