window.onscroll = function() {
    const mybutton = document.getElementById("backToTop")
    if (mybutton) {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            mybutton.style.display = "block"
        } else {
            mybutton.style.display = "none"
        }
    }
}
// Shows the back to top button on scroll

window.scrollToTop = function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
}
// Scrolls the page to the top

let activeCategory = 'all'
let activeTag = 'all'
let projectsExpanded = false

window.toggleProjects = function() {
    const moreProjects = document.getElementById("more-projects")
    const viewMoreWrapper = document.getElementById("view-more-wrapper")
    const btn = document.getElementById("view-more-btn")

    if (moreProjects && btn) {
        if (moreProjects.style.display === "none" || moreProjects.style.display === "") {
            projectsExpanded = true
            moreProjects.style.display = "block"
            if (viewMoreWrapper) viewMoreWrapper.style.display = "none"
            btn.style.display = "none"
        }
    }
}
// Toggles the visibility of additional projects

window.filterProjects = function(category, tabButton) {
    activeCategory = category
    document.querySelectorAll('.filter-tab').forEach(btn => {
        btn.classList.toggle('active', btn === tabButton)
    })
    window.searchAndFilterProjects()
}
// Switches between All, Research, and Projects filter tabs

window.filterByTag = function(tag) {
    const normalized = tag.toLowerCase()
    if (normalized !== 'all' && activeTag === normalized) {
        activeTag = 'all'
    } else {
        activeTag = normalized
    }

    document.querySelectorAll('.tag-filter-btn').forEach(btn => {
        const btnTag = (btn.dataset.tag || '').toLowerCase()
        btn.classList.toggle('active', btnTag === activeTag)
    })

    window.searchAndFilterProjects()
}
// Filters research and projects by clicking a tag pill

window.searchAndFilterProjects = function() {
    const researchSection = document.getElementById("research")
    const projectsSection = document.getElementById("projects")
    if (!researchSection && !projectsSection) return

    const searchInput = document.getElementById("projectSearch")
    const query = searchInput ? searchInput.value.trim().toLowerCase() : ""
    const moreProjects = document.getElementById("more-projects")
    const viewMoreWrapper = document.getElementById("view-more-wrapper")
    const noResultsMsg = document.getElementById("noProjectResults")
    const isFiltering = query !== "" || activeTag !== "all"

    if (moreProjects && viewMoreWrapper) {
        if (isFiltering) {
            moreProjects.style.display = "block"
            viewMoreWrapper.style.display = "none"
        } else {
            moreProjects.style.display = projectsExpanded ? "block" : "none"
            viewMoreWrapper.style.display = projectsExpanded ? "none" : "block"
        }
    }

    let totalMatches = 0

    const updateSection = (section, categoryName) => {
        if (!section) return
        const categoryVisible = activeCategory === "all" || activeCategory === categoryName
        if (!categoryVisible) {
            section.style.display = "none"
            return
        }

        const cards = section.querySelectorAll(".project-card")
        let sectionMatches = 0
        cards.forEach(card => {
            const cardTags = (card.dataset.tags || "")
                .split("|")
                .map(t => t.trim().toLowerCase())
                .filter(Boolean)
            const matchesTag = activeTag === "all" || cardTags.includes(activeTag)
            const matchesQuery = query === "" || card.textContent.toLowerCase().includes(query)
            const matches = matchesTag && matchesQuery
            card.style.display = matches ? "" : "none"
            if (matches) sectionMatches++
        })

        section.style.display = sectionMatches > 0 || !isFiltering ? "" : "none"
        totalMatches += sectionMatches
    }

    updateSection(researchSection, "research")
    updateSection(projectsSection, "projects")

    if (noResultsMsg) {
        noResultsMsg.style.display = totalMatches === 0 ? "block" : "none"
    }
}
// Filters research and project cards by active tab, tag, and search query

const RESUME_LINKS = [
    {
        href: "https://www.linkedin.com/in/-jacobyousif/",
        label: "Open Jacob Yousif LinkedIn Profile",
        title: "LinkedIn — https://www.linkedin.com/in/-jacobyousif/",
        external: true,
        rect: { left: 44.83, top: 5.90, width: 7.14, height: 2.16 }
    },
    {
        href: "https://jacob-yousif.github.io",
        label: "Open Portfolio Website",
        title: "Portfolio — https://jacob-yousif.github.io",
        external: true,
        rect: { left: 52.71, top: 5.90, width: 6.95, height: 2.16 }
    },
    {
        href: "https://github.com/jacob-yousif",
        label: "Open Jacob Yousif GitHub Profile",
        title: "GitHub — https://github.com/jacob-yousif",
        external: true,
        rect: { left: 60.41, top: 5.90, width: 5.99, height: 2.16 }
    },
    {
        href: "mailto:Yousifjs@udmercy.edu",
        label: "Email Yousifjs@udmercy.edu",
        title: "Email — Yousifjs@udmercy.edu",
        external: false,
        rect: { left: 67.06, top: 5.90, width: 18.20, height: 2.16 }
    },
    {
        href: "https://jacobi27.itch.io/",
        label: "Open Jacob Yousif Itch.io Game Development Projects",
        title: "Game Development — https://jacobi27.itch.io/",
        external: true,
        rect: { left: 39.77, top: 88.22, width: 17.79, height: 2.16 }
    }
]

function renderResumeHotspots(container) {
    if (!container) return
    container.querySelectorAll('.resume-hotspot').forEach(el => el.remove())

    RESUME_LINKS.forEach(item => {
        const link = document.createElement('a')
        link.className = 'resume-hotspot'
        link.href = item.href
        link.setAttribute('aria-label', item.label)
        link.title = item.title
        if (item.external) {
            link.target = '_blank'
            link.rel = 'noopener noreferrer'
        }
        link.style.left = `${item.rect.left}%`
        link.style.top = `${item.rect.top}%`
        link.style.width = `${item.rect.width}%`
        link.style.height = `${item.rect.height}%`
        container.appendChild(link)
    })
}
// Renders interactive link overlays aligned to the resume PDF coordinates

function ensureImageModal() {
    let modal = document.getElementById("imageModal")
    if (modal) return modal

    modal = document.createElement("div")
    modal.id = "imageModal"
    modal.className = "modal"
    modal.innerHTML = `
        <span class="close" onclick="closeModal()">&times;</span>
        <div class="modal-stage" id="modalStage">
            <img class="modal-content" id="expandedImg">
        </div>
        <div id="caption"></div>
    `
    document.body.appendChild(modal)
    return modal
}
// Lazily creates the shared modal element on body so it always centers in the viewport

window.openModal = function(imgElement) {
    const modal = ensureImageModal()
    const modalStage = document.getElementById("modalStage")
    const modalImg = document.getElementById("expandedImg")
    const captionText = document.getElementById("caption")

    if (modal && modalImg && captionText) {
        modal.style.display = "flex"
        modalImg.src = imgElement.src
        modalImg.alt = imgElement.alt
        captionText.textContent = imgElement.alt

        if (modalStage) {
            const isResume = Boolean(imgElement.closest('[data-resume-hotspots]'))
            modalStage.classList.toggle('is-resume', isResume)
            if (isResume) {
                renderResumeHotspots(modalStage)
            } else {
                modalStage.querySelectorAll('.resume-hotspot').forEach(el => el.remove())
            }
        }
    }
}
// Opens the image modal popup

window.closeModal = function() {
    const modal = document.getElementById("imageModal")
    if (modal) {
        modal.style.display = "none"
    }
}
// Closes the image modal popup

window.onclick = function(event) {
    const modal = document.getElementById("imageModal")
    if (modal && (event.target === modal || event.target === document.getElementById("modalStage"))) {
        window.closeModal()
    }
}
// Closes the image modal if the user clicks outside the content

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        window.closeModal()
    }
})
// Closes the image modal when pressing Escape

const CONTACT_LINKS = [
    {
        href: "mailto:jacobyousif10@gmail.com",
        label: "jacobyousif10@gmail.com",
        external: false,
        icon: '<rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/>'
    },
    {
        href: "https://www.linkedin.com/in/-jacobyousif/",
        label: "LinkedIn Profile",
        external: true,
        icon: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>'
    },
    {
        href: "https://github.com/jacob-yousif",
        label: "GitHub Profile",
        external: true,
        icon: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>'
    }
]

function renderContactSidebar() {
    const sidebar = document.getElementById("contact")
    if (!sidebar || sidebar.children.length > 0) return

    const linksHtml = CONTACT_LINKS.map(item => `
        <a href="${item.href}"${item.external ? ' target="_blank"' : ''} class="contact-link">
            <svg class="contact-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                ${item.icon}
            </svg>
            <span>${item.label}</span>
        </a>
    `).join("")

    sidebar.innerHTML = `
        <h2>Contact</h2>
        <p class="contact-status">Currently open to full-time jobs and research opportunities.</p>
        <div class="contact-links">${linksHtml}</div>
    `
}

renderContactSidebar()
// Populates the shared Contact sidebar across all pages

document.querySelectorAll('[data-resume-hotspots]').forEach(renderResumeHotspots)
// Adds clickable links matching the embedded URLs in ResumeJacobYousif.png

const scrollRevealElements = document.querySelectorAll('.scroll-reveal')
if (scrollRevealElements.length > 0) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible')
                obs.unobserve(entry.target)
            }
        })
    }, { root: null, rootMargin: '0px', threshold: 0.1 })

    scrollRevealElements.forEach(element => observer.observe(element))
}
// Attaches an intersection observer when scroll-reveal elements are present

document.querySelectorAll('.nav-links a, .nav-brand').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href')
        const isAnchor = href.startsWith('#')
        
        if (!isAnchor && this.target !== "_blank") {
            e.preventDefault()
            const targetLocation = this.href
            document.body.classList.add('fade-out')
            
            setTimeout(() => {
                window.location.href = targetLocation
            }, 300)
        }
    })
})
// Intercepts navigation clicks to trigger a fade out animation before loading the next HTML file