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

window.toggleProjects = function() {
    const moreProjects = document.getElementById("more-projects")
    const btn = document.getElementById("view-more-btn")

    if (moreProjects && btn) {
        if (moreProjects.style.display === "none" || moreProjects.style.display === "") {
            moreProjects.style.display = "block"
            btn.style.display = "none"
        }
    }
}
// Toggles the visibility of additional projects

window.openModal = function(imgElement) {
    const modal = document.getElementById("imageModal")
    const modalImg = document.getElementById("expandedImg")
    const captionText = document.getElementById("caption")

    if (modal && modalImg && captionText) {
        modal.style.display = "flex"
        modalImg.src = imgElement.src
        modalImg.alt = imgElement.alt
        captionText.textContent = imgElement.alt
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
    if (event.target === modal) {
        modal.style.display = "none"
    }
}
// Closes the image modal if the user clicks outside the content

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        window.closeModal()
    }
})
// Closes the image modal when pressing Escape

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
}

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
        }
    })
}, observerOptions)
// Creates an intersection observer to trigger scroll animations

document.querySelectorAll('.scroll-reveal').forEach(element => {
    observer.observe(element)
})
// Attaches the observer to all elements with the scroll reveal class

document.querySelectorAll('.nav-links a').forEach(link => {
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