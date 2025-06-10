import {gsap} from "gsap";
import Lenis from "lenis";

import {Flip} from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, Flip);


document.addEventListener("DOMContentLoaded", () => {

	const initialBlur = "blur(5px)";
	const finalBlur = "blur(0px)";
	const animationInDuration = .8;
	const animationInDuration2 = .5;
	const animationOutDuration = animationInDuration * 0.8;
	const staggerAmount = 0.75;
	const staggerFromStart = "start"
	const staggerFromEnd =  "end"

	// ALPHA LETTERS
	function flipLetters() {
		let flipLettersTl = gsap.timeline();

		flipLettersTl.to(".letterN", {
			rotateX: "0deg",
			duration: animationInDuration2,
			delay: .2,
			ease: "power2.in"
		});
		flipLettersTl.to(".letterD", {
			rotateX: "0deg",
			duration: animationInDuration2,
			delay: .2,
			ease: "power2.in"
		});
		flipLettersTl.to(".letterC", {
			rotateX: "0deg",
			duration: animationInDuration2,
			delay: .2,
			ease: "power2.in"
		});
		flipLettersTl.to(".letters", {
			scaleY: 0,
			duration: animationInDuration2
		});

		return flipLettersTl;
	}



	// REVEALERS
	let revealTl = gsap.timeline();

	function runRevealers() {
		let runRevealersTl = gsap.timeline();

		runRevealersTl.to(".revealer-1", {
			clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
			duration: 1,
			delay: .2,
			ease: "power4.inOut"
		});
		runRevealersTl.to(".revealer-2", {
			clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)",
			duration: 1,
			// delay: .2,
			ease: "power4.inOut"
		}, "<");

		return runRevealersTl;
	}

	// Reveal Header
	function revealHeader() {
		let revealHeaderTl = gsap.timeline();
		let mainHeader = document.querySelector(".main-header");

		if (!mainHeader) {
			console.error(`There is no main header!`)
			return gsap.timeline();  // Return an empty timeline to prevent errors if element is missing
		}

		let headerElems = Array.from(mainHeader.querySelector(".header__cont").children);

		console.log(headerElems);
		headerElems.forEach(elem => {
			gsap.set(elem, {
				yPercent: "-50",
				filter: "blur(20px)",
				autoAlpha: 0
			});
		});

		// Reveal Logo
		revealHeaderTl.to(headerElems[0], {
			yPercent: 0,
			filter: "blur(0px)",
			autoAlpha: 1,
			duration: .3,
			ease: "back.inOut"
		});

		revealHeaderTl.to(headerElems[1], {
			yPercent: 0,
			filter: "blur(0px)",
			autoAlpha: 1,
			duration: .2,
			ease: "back.inOut"
		}, ">");

		// Reveal Navs
		let headerNavs = Array.from(headerElems[1].querySelectorAll(".nav-link"));
		console.log(headerNavs);
		headerNavs.forEach(nav => {
			gsap.set(nav, {
				yPercent: "-50",
				filter: "blur(20px)",
				autoAlpha: 0
			});
		});

		revealHeaderTl.to(headerNavs, {
			yPercent: 0,
			filter: "blur(0px)",
			autoAlpha: 1,
			stagger: {
				amount: .4
			},
			ease: "back.inOut",
		}, ">-.5");

		// Reveal Header cta
		revealHeaderTl.to(headerElems[2], {
			yPercent: 0,
			filter: "blur(0px)",
			autoAlpha: 1,
			duration: .2,
			ease: "back.inOut"
		}, ">-.2");


		return revealHeaderTl;
	}

	// Reveal Carousel
	function revealCarousel() {
		let revealCarouselTl = gsap.timeline();

		let carousels = Array.from(document.querySelectorAll(".carousel"));

		console.log(carousels);
		if (!carousels) {
			console.error(`There is no carousel in the document!`);
			return gsap.timeline();
		}
	
		carousels.forEach(carousel => {
			gsap.set(carousel, {
				clipPath: "polygon(0% 0%, 0% 100%, 0% 100%, 0%, 0%)",
				autoAlpha: 0
			});

			// Add the reveal animation to the timeline
			revealCarouselTl.to(carousel, {
				clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
				autoAlpha: 1,
				duration: .8,
				ease: "back.inOut"
			});
		});


		return revealCarouselTl;
	}

	// Clear Z-Index
	function clearzIndex() {
		let clearzIndexTl = gsap.timeline();

		clearzIndexTl.to(".revealers, .letters", {
			zIndex: -10
		});

		return clearzIndexTl;
	}

	function runRevealAnimations() {
		revealTl.add(flipLetters());
		revealTl.add(runRevealers());
		revealTl.add(clearzIndex());
		revealTl.add(revealHeader());
		revealTl.add(revealCarousel(), "<");
	}

	runRevealAnimations();



	// Initialize Lenis for smooth scrolling if you plan to use it
    const lenis = new Lenis();
    function raf(time) {
		lenis.raf(time);
		requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

	// CAROUSELS
	const carousels =  Array.from(document.querySelectorAll(".carousel"));

	if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
		addAnimation();
	}

	function addAnimation() {
		carousels.forEach(carousel => {
			carousel.setAttribute("data-animated", true);

			const carouselInner = carousel.querySelector(".carousel-inner");
			const carouselContent = Array.from(carouselInner.children);

			console.log(carouselContent);

			carouselContent.forEach(item => {
				const duplicateItem = item.cloneNode(true);  // Duplicate each child item

				duplicateItem.setAttribute("aria-hidden", true);  // Hides duplicated items from screen reader
				carouselInner.appendChild(duplicateItem);
			});
		});
	}


	
	// CENTER MANAGERS
	function centerMiddleManager() {
		const managerBox = document.querySelector(".managers");
		const managers = Array.from(document.querySelectorAll(".manager"));

		if (!managerBox || managers.length === 0) return;

		managers.forEach((manager, index) => {
			if (index % 2 === 0) {
				gsap.set(manager, {
					y: "10%"
				});
			}
		});

		const middleIndex = Math.floor(managers.length / 2);
		const middleManager = managers[middleIndex];
		const managerBoxWidth = managerBox.clientWidth;
		const managerWidth = middleManager.clientWidth

		managerBox.scrollLeft = middleManager.offsetLeft - (managerBoxWidth / 2) + (managerWidth / 2);
	}

	window.addEventListener("load", centerMiddleManager);
	window.addEventListener("resize", centerMiddleManager);


	// LAZY LOAD INTERSECTION OBSERVER
	const lazyImgs = document.querySelectorAll("[data-src]");

	// Function to Preload Image
	function preloadImg(img) {
		const src = img.getAttribute("data-src");

		if (!src) {
			return;
		}

		img.src = src;
	}
	
	const imgOptions = {
		threshold: 0,
		rootMargin: "600px 600px 600px 600px"
	}

	const lazyLoadObserver = new IntersectionObserver((entries, lazyLoadObserver) => {
		entries.forEach(entry => {
			if (!entry.isIntersecting) {
				return
			}

			else {
				preloadImg(entry.target);
				lazyLoadObserver.unobserve(entry.target);
			}
		});
	}, imgOptions);

	lazyImgs.forEach(img => {
		lazyLoadObserver.observe(img);
	});




	// NAVBAR POPUPS 

	/**
	 * Select all elems with popups
	 * Close all popups
	 * Toggle popups, open if closed and close if open
	 * Prevent bubbling up
	 * Prevent popup from closing when clicking inside it
	*/

	// const navs = Array.from(document.querySelectorAll(".nav-link")); // Keep if used for other nav-specific logic
	const navsWithPopup = Array.from(document.querySelectorAll(".nav-link:has(.pop-up), .faq"));
	const navPopups = Array.from(document.querySelectorAll(".nav-link .pop-up, .faq .faq-popup"));

	// console.log("navsWithPopup:", navsWithPopup);
	// console.log("navPopups:", navPopups);

	/**
	 * Retrieves the value of a CSS custom property (variable) from the root element.
	 * @param {string} variableName - The name of the CSS variable (e.g., '--clr-blue2').
	 * @returns {string} The value of the CSS variable.
	*/
	function getCssVariableValue(variableName) {
		return getComputedStyle(document.documentElement).getPropertyValue(variableName).trim();
	}

	// Close all popups
	function closeAllPopups() {
		navPopups.forEach((popup, index) => {
			// Check if this popup was actually open before trying to animate its corresponding icon
			const correspondingNavItem = navsWithPopup[index]; // The item that triggers/contains this popup

			if (popup.style.display === "flex" && correspondingNavItem && correspondingNavItem.classList.contains("faq")) {
				// Find the '+' span within this specific FAQ item
				const iconSpan = correspondingNavItem.querySelector('.icon');
				if (iconSpan) {
					gsap.to(iconSpan, {
						rotate: "0deg",
						color: '', // Resets to the original color defined in CSS
						duration: animationOutDuration
					});
				}
			}

			if (popup.style.display === "flex" && correspondingNavItem) {
				gsap.to(popup, {
					opacity: 0,
					yPercent: -10,
					duration: animationOutDuration,
					onComplete: () => {
						popup.style.display = "none";
					}
				});
			}

			correspondingNavItem.style.zIndex = '';
		});
	}

	// Toggle a specific popup (open if closed, close if open)
	function togglePopup(navItem, popupIndex) {
		const targetPopup = navPopups[popupIndex];
		const isFaqItem = navItem.classList.contains("faq");
		let iconSpan = null;

		if (isFaqItem) {
			// Find the '+' span within the clicked FAQ item (navItem)
			iconSpan = navItem.querySelector('.icon');
		}

		if (targetPopup.style.display === "flex") {
			// Popup is currently open, so close it
			gsap.to(targetPopup, {
				opacity: 0,
				yPercent: -10,
				duration: animationOutDuration,
				onComplete: () => {
					targetPopup.style.display = "none";
					navItem.style.zIndex = '';
				}
			});
			if (isFaqItem && iconSpan) {
				gsap.to(iconSpan, {
					rotate: "0deg",
					color: '', // Reset to original CSS color
					duration: animationOutDuration
				});
			}
		} else {
			// Popup is currently closed. Close all others first, then open this one.
			closeAllPopups();

			navItem.style.zIndex = "10";
			gsap.set(targetPopup, {
				opacity: 0,
				yPercent: -10
			});
			targetPopup.style.display = "flex";

			if (isFaqItem && iconSpan) {
				const activeColor = getCssVariableValue('--clr-blue2') || 'blue'; // Use CSS variable, fallback to 'blue'
				gsap.to(iconSpan, {
					rotate: "45deg",
					color: activeColor,
					duration: animationInDuration
				});
			}
			gsap.to(targetPopup, {
				opacity: 1,
				yPercent: 0,
				duration: animationInDuration
			});
		}
	}

	// Add Click event to each nav/faq item that has a popup
	navsWithPopup.forEach((navItem, index) => {
		navItem.addEventListener("click", (event) => {
			// console.log(`Item ${index} clicked:`, navItem);
			event.stopPropagation(); // Prevent click from bubbling up to the document
			togglePopup(navItem, index);
		});
	});

	// Close Popups when clicking outside
	document.addEventListener("click", () => {
		// console.log("Document clicked, closing all popups.");
		closeAllPopups();
	});

	// Prevent popup from closing when clicking inside it
	navPopups.forEach(popup => {
		popup.addEventListener("click", (event) => {
			event.stopPropagation(); // Prevent the click from bubbling up to the document
		});
	});



	// HEADER NAV COLOR
	const mainHeaderHeight = document.querySelector(".main-header").offsetHeight || 80;  // Default to 80px

	ScrollTrigger.create({
		trigger: ".events-page",
		start: `top top+=${mainHeaderHeight / 2}`,
		end: `bottom top+=${mainHeaderHeight / 2}`,
		scrub: false,
		toggleClass: {
			targets: ".main-header",
			className: "nav-dark"  // Class to add or remove
		},
		// markers: true
	});


	// FAQ POPUPS
	// const faqs = Array.from(document.querySelectorAll(".faq"));
	// const faqPopups = Array.from(document.querySelectorAll(".faq-popup"));

	// console.log(faqs);
	// console.log(faqPopups);

	// // Close all Popups
	// function closeAllPopups() {
	// 	faqPopups.forEach((popup) => {
	// 		popup.style.display = "none";
	// 	});
	// }

	// function openFaqPopup(index) {
	// 	// Hide all popups first
	// 	closeAllPopups();

	// 	// Open targeted popup
	// 	faqPopups[index].style.display = "flex";
	// }

	// // Add Click event to each FAQ
	// faqs.forEach((faq, index) => {
	// 	faq.addEventListener("click", (event) => {
	// 		console.log(`FAQ ${index} clicked`);

	// 		// Prevent the click from bubbling up to the document
	// 		event.stopPropagation();
	// 		openFaqPopup(index);
	// 	});
	// });

	// // Close Popups when clicking outside
	// document.addEventListener("click", () => {
	// 	closeAllPopups();
	// });

	// // Prevent popup from closing when clicking inside it
	// faqPopups.forEach(popup => {
	// 	popup.addEventListener("click", (event) => {
	// 		// Prevent the click from bubbling up to the document
	// 		event.stopPropagation();
	// 	});
	// });

});