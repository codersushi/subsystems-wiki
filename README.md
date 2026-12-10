<a href="https://subsystems-wiki.pages.dev">
  <img width="3840" height="1440" alt="GitHub Banner (5)" src="https://github.com/user-attachments/assets/141bad60-cab8-47b7-953e-820930f5a875" />
</a>

# Subsystems Wiki

A free, all-in-one **VEX IQ Robotics Competition (VIQRC)** wiki created so student teams don't have to rely on guesswork and trial and error across **building, coding, CAD, driving, engineering notebooking, and other topics**, this wiki aims to teach teams the engineering principles and unspoken rules and tricks that top teams use!

> [!IMPORTANT]
> **Currently in Beta:** Guides, CAD renders, code walkthroughs, and interactive diagrams are actively being expanded. Check the **[GitHub Releases](https://github.com/codersushi/subsystems-wiki/releases)** page for the latest beta version and changelog, or visit **[subsystems-wiki.pages.dev](https://subsystems-wiki.pages.dev)** to read the live wiki.
> 
>[![Current Release](https://img.shields.io/github/v/release/codersushi/subsystems-wiki?include_prereleases&label=Beta%20Release&color=ff9100&style=flat)](https://github.com/codersushi/subsystems-wiki/releases) 

---

## Wiki Roadmap

> [!NOTE]
> This roadmap is **NOT** in order, it is just a working list that will be modified and worked on later!

- [x] **Drivetrains** — Game requirements, Tank / H-Drive / X-Drive comparisons, gear ratios, and chassis design
- [ ] **Intakes** — *Planned*
- [ ] **Lifts** — *Planned*
- [ ] **PTO's** — *Planned*
- [ ] **Pneumatics** — *Planned*
- [ ] **Claws/Grippers** — *Planned*
- [ ] **Alignment Tools** — *Planned*
- [ ] **Programming & Sensors (Block Coding, Python, & C++)** — *Planned*
- [ ] **Advanced Programming & Sensors (PID & DSAA)** — *Planned*
- [ ] **CAD & Digital Prototyping** — *Planned*
- [ ] **Driver Practice & Match Strategy** — *Planned*
- [ ] **Engineering Notebook & Judging** — *Planned*

---
## Repository & Build Architecture

[![Hosted on Cloudflare Pages](https://img.shields.io/badge/Hosted_on-Cloudflare_Pages-f38020?style=flat&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)
[![Built with Material for MkDocs](https://img.shields.io/badge/Built_with-Material_for_MkDocs-526cfe?style=flat&logo=materialformkdocs&logoColor=white)](https://squidfunk.github.io/mkdocs-material/)

> [!NOTE]
> To keep the wiki's visual theme transparent while protecting original written drafts and media assets, this project uses a **two-repository build setup**:
> - **This Public Repository (`subsystems-wiki`):** Hosts the global MkDocs Material configuration, custom CSS styling, and auto-injected glossary definitions.
> - **Private Content Repository:** Stores the raw Markdown articles, code examples, and high-resolution robot photography, which are securely cloned into `docs/` during automated Cloudflare Pages deployments.
>
> 
> 
> ```text
> .
> ├── mkdocs.yml
> ├── 404.html
> ├── error.png
> ├── _headers
> ├── drivetrains/
> │   ├── mkdocs.yml
> │   └── includes/
> │       └── abbreviations.md
> ├── intakes/
> │   ├── mkdocs.yml
> │   └── includes/
> │       └── abbreviations.md
> └── README.md
> ```

---

## Tech Stack & Custom Features

| Component | Tooling | Purpose |
| :--- | :--- | :--- |
| **Static Generator** | MkDocs + Material for MkDocs | Compiles Markdown into a fast, responsive competition wiki |
| **Hosting & CI/CD** | Cloudflare Pages | Automated multi-repo builds and global edge delivery |
| **Smart Glossary** | `abbr` + `pymdownx.snippets` | Case-insensitive hover definitions across building, coding, CAD, and judging terms |
| **Inline Footnotes** | `content.footnote.tooltips` | Baseline pill badges with hoverable engineering and strategy notes |
| **Adaptive Theme** | Custom CSS (`extra.css`) | Full-box admonitions, framed robot galleries, and light/dark mode |

---

## Frequently Asked Questions

<details>
<summary><strong>Why aren't the Markdown (<code>.md</code>) article files in this repository?</strong></summary>

While the site's theme, configuration, and CSS are public here, the raw Markdown articles and media assets are kept in a separate private repository to prevent unauthorized re-hosting or scraping of the original text. You can read every published page for free on the [live site](https://subsystems-wiki.pages.dev).

</details>

<details>
<summary><strong>How can I suggest a topic or report a typo?</strong></summary>

Even though the article source files are private, feedback is always welcome! Open an [Issue](../../issues) with the page name and what you'd like to see added or fixed.

</details>

---

## Contributing & Credits

- **Issues & Suggestions:** Open an [Issue](../../issues) in this repository with the page title and details.
- **Robot & Media Credits:** All featured competition robots and photos are credited directly beneath each image on their respective wiki pages.
