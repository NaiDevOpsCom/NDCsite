import {gsap} from "gsap";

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

	const mainHeader = document.querySelector(".main-header");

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

	
	const mainMenuBtn = document.querySelector(".main-header .btn-menu");
	const mainNav = document.querySelector(".main-header nav");
	const menuIcon = mainMenuBtn ? mainMenuBtn.querySelector("i") : null;

	if (mainMenuBtn && mainNav && menuIcon) {
		let isMenuOpen = false;

		mainMenuBtn.addEventListener("click", () => {
			isMenuOpen = !isMenuOpen;

			gsap.to(menuIcon, {
				rotateY: isMenuOpen ? 180 : 0,
				duration: animationInDuration,
				ease: "power2.inOut"
			});

			if (isMenuOpen) {
				mainNav.style.display = "block";

				gsap.fromTo(mainNav, {
					scaleY: 0
				}, {
					scaleY: 1,
					duration: animationInDuration,
					ease: "expo.out"
				});
			}

			else {
				gsap.to(mainNav, {
					scaleY: 0,
					duration: animationOutDuration,
					ease: "expo.in",
					onComplete: () => {
						mainNav.style.display = "none";
					}
				});
			}
		});


		// Close Menu on Clicking Link
		mainNav.addEventListener("click", (event) => {
			if (isMenuOpen) {
				// event.stopPropagation();

				const linkClicked = event.target.closest('a');

				if (linkClicked) {
					isMenuOpen = false;
					gsap.to(menuIcon, {
						rotateY: 0,
						duration: animationInDuration,
						ease: "power2.inOut"
					});

					gsap.to(mainNav, {
						scaleY: 0,
						duration: animationOutDuration,
						ease: "expo.in",
						onComplete: () => {
							mainNav.style.display = "none";
						}
					});
				}
			}
		});

	}

	else {
        console.error("One or more critical menu elements were NOT found. The menu toggle will not work.");
        if (!mainMenuBtn) console.error("Reason: mainMenuBtn not found.");
        if (!mainNav) console.error("Reason: mainNav not found. Check selector and HTML structure.");
        if (!menuIcon) console.error("Reason: menuIcon (the <i> tag inside btn-menu) not found.");
    }

});