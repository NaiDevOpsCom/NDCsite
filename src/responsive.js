import {gsap} from "gsap";

import {Flip} from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, Flip);

document.addEventListener("DOMContentLoaded", () => {
	
	// Initial Variable Declarations
	const animationInDuration = .8;
	const animationOutDuration = animationInDuration * 0.8;

	// DOM Element Selections
	const mainHeader = document.querySelector(".main-header");
	const mainMenuBtn = document.querySelector(".main-header .btn-menu");
	const mainNav = document.querySelector(".main-header nav");
	const menuIcon = mainMenuBtn ? mainMenuBtn.querySelector("i") : null;

	// Function to dynamically update header height
	function updateHeaderHeight() {
		if (mainHeader) {
			const headerHeight = mainHeader.offsetHeight;
			// Set the height as a CSS custom property on the root element
			document.documentElement.style.setProperty(`--header-height`, `${headerHeight}px`);
		}
	}

	// Call on DOMContentLoaded
	updateHeaderHeight();

	// Call on window resize
	window.addEventListener("resize", updateHeaderHeight);

	// This array will store objects, each containing a reference to an interactive element (link or button)
	// and the specific event handler function attached to it.
	let isMenuOpen = false;
	let activeInteractiveElementHandlers = [];


	// centralized function to handle all aspects of closing the mobile menu.
	function closeMenuAndCleanup() {
		// If menu is closing or already closed
		if (!isMenuOpen && mainNav.style.display === "none") return;

		// Update the global state variable for the menu
		isMenuOpen = false;

		// Animate the menu icon on close
		gsap.to(menuIcon, {
			rotateY: 0,
			duration: animationOutDuration,
			ease: "power4.inOut"
		});

		// Animate the nav menu to close
		gsap.to(mainNav, {
			scaleY: 0,
			duration: animationOutDuration,
			ease: "power4.inOut",
			onComplete: () => {
				mainNav.style.display = "none";

				// Crucial cleanup step to remove event listeners from links/buttons
				activeInteractiveElementHandlers.forEach(({element, handler}) => {
					element.removeEventListener("click", handler);
				});
				activeInteractiveElementHandlers  = [];
			}
		});
	}
	

	// Conditional block and listener for menu toggle
	if (mainMenuBtn && mainNav && menuIcon) {

		mainMenuBtn.addEventListener("click", () => {
			isMenuOpen = !isMenuOpen;

			
			if (isMenuOpen) {
				gsap.to(menuIcon, {
					rotateY: 180,
					duration: animationOutDuration,
					ease: "power4.inOut"
				});

				mainNav.style.display = "block";

				gsap.fromTo(mainNav, {
					scaleY: 0
				}, {
					scaleY: 1,
					duration: animationInDuration,
					ease: "power4.inOut",
					onComplete: () => {
						// Once menu is fully open, add event listeners to the interactive content
						// Defensive clear
						activeInteractiveElementHandlers.forEach(({element, handler}) => {
							element.removeEventListener("click", handler);
						});
						activeInteractiveElementHandlers  = [];

						const interactiveElementsInNav = mainNav.querySelectorAll("a, button");

						interactiveElementsInNav.forEach(element => {
							const elementClickHandler = (event) => {
								closeMenuAndCleanup();
							}

							element.addEventListener("click", elementClickHandler);

							// Store the element and its specific handler for later removal.
							activeInteractiveElementHandlers.push({element: element, handler: elementClickHandler});
						});

					}
				});
			}

			else {
				closeMenuAndCleanup();
			}
		});


		// Close Menu on Clicking Link
		// mainNav.addEventListener("click", (event) => {
		// 	if (isMenuOpen) {
		// 		// event.stopPropagation();

		// 		const linkClicked = event.target.closest('a');

		// 		if (linkClicked) {
		// 			isMenuOpen = false;
		// 			gsap.to(menuIcon, {
		// 				rotateY: 0,
		// 				duration: animationInDuration,
		// 				ease: "power2.inOut"
		// 			});

		// 			gsap.to(mainNav, {
		// 				scaleY: 0,
		// 				duration: animationOutDuration,
		// 				ease: "expo.in",
		// 				onComplete: () => {
		// 					mainNav.style.display = "none";
		// 				}
		// 			});
		// 		}
		// 	}
		// });

	}

	else {
        console.error("One or more critical menu elements were NOT found. The menu toggle will not work.");
        if (!mainMenuBtn) console.error("Reason: mainMenuBtn not found.");
        if (!mainNav) console.error("Reason: mainNav not found. Check selector and HTML structure.");
        if (!menuIcon) console.error("Reason: menuIcon (the <i> tag inside btn-menu) not found.");
    }

});