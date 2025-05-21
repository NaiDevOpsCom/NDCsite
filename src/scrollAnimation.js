import {gsap} from "gsap";

import {Flip} from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, Flip);

document.addEventListener("DOMContentLoaded", () => {

	const initialBlur = "blur(5px)";
	const finalBlur = "blur(0px)";
	const animationInDuration = .8;
	const animationOutDuration = animationInDuration * 0.8;
	const staggerAmount = 0.75;
	const staggerFromStart = "start"
	const staggerFromEnd =  "end"

	// ANIMATE FROM LEFT AND RIGHT USING SCROLLTRIGGER
	let hiddenLefts = gsap.utils.toArray(".card-1");
	let hiddenRights = gsap.utils.toArray(".card-2, .card-3");
	let hiddenElems = [...hiddenLefts, ...hiddenRights];
	
	hiddenLefts.forEach(elem => {
		elem.classList.add("hiddenLeft");
	});

	hiddenRights.forEach(elem => {
		elem.classList.add("hiddenRight");
	});

	console.log(hiddenElems);

	// Function to animate Elemment in
	function animateIn(elem, transformOrigin) {
		gsap.to(elem, {
			x: 0,
			y: 0,
			// scale: 1,
			filter: "blur(0px)",
			transformOrigin: transformOrigin,
			autoAlpha: 1,
			duration: animationInDuration,
			overwrite: "auto",
			ease: "power2.in"
		});
	}

	// Function to animate Elemment Out
	function animateOut(elem, targetX, targetY, transformOrigin) {
		gsap.to(elem, {
			x: targetX,
			y: targetY,
			// scale: 0,
			filter: "blur(5px)",
			transformOrigin: transformOrigin,
			autoAlpha: 0,
			duration: animationOutDuration,
			overwrite: "auto",
			ease: "power2.out"
		});
	}

	hiddenElems.forEach((elem, index) => {
		let isLeft = elem.classList.contains("hiddenLeft");
		console.log(isLeft);

		let config = {
			initialX: isLeft ? "100%" : "-100%",
			initialY: isLeft ? "100" : "100",
			transformOrigin: isLeft ? "center" : "center"
		}

		// Set Initial state
		gsap.set(elem, {
			x: config.initialX,
			y: config.initialY,
			// scale: 0,
			transformOrigin: config.transformOrigin,
			filter: "blur(5px)",
			autoAlpha: 0
		});

		// ScrollTrigger instance for each elem
		ScrollTrigger.create({
			trigger: elem,
			start: "top 90%",
			end: "bottom 5%",
			// markers: true,
			onEnter: () => animateIn(elem, config.transformOrigin),
			onLeave: () => animateOut(elem, config.initialX, config.initialY, config.transformOrigin),
			onEnterBack: () => animateIn(elem, config.transformOrigin),
			onLeaveBack: () => animateOut(elem, config.initialX, config.initialY, config.transformOrigin)
		});
	});



	// MANAGER CARDS USING SCROLL TRIGGER
	const managers = gsap.utils.toArray(".why-partner > div:nth-child(2) > div");
	const managersContainer = document.querySelector(".why-partner > div:nth-child(2)");

	// Function to animate manager in
	function animateManagerIn(manager, targetY) {
		gsap.to(manager, {
			y: targetY,
			opacity: 1,
			duration: animationInDuration,
			filter: finalBlur,
			ease: "power2.out",
			overwrite: "auto"
		});
	}
	
	// Function to animate manager out
	function animateManagerOut(manager, targetY) {
		gsap.to(manager, {
			y: targetY,
			opacity: 0,
			duration: animationOutDuration,
			filter: initialBlur,
			ease: "power2.in",
			overwrite: "auto"
		});
	}

	if(managers.length > 0) {
		managers.forEach((manager, index) => {
			// Check if it's even indexed
			let isEven = index % 2 === 0;
	
			// Configuration based on whether the index is even or odd
			let config = {
				initialY: isEven ? "-90%" : "100%",
				enterY: isEven ? "10%" : "0%",
			}
	
			// Set initial state
			gsap.set(manager, {
				y: config.initialY,
				opacity: 0,
				filter: initialBlur
			});
	
			// ScrollTrigger instance for each manager
			ScrollTrigger.create({
				trigger: managersContainer,
				start: "top 85%",
				end: "bottom 15%",
				// markers: true,
				onEnter: () => animateManagerIn(manager, config.enterY),
				onLeave: () => animateManagerOut(manager, config.initialY),
				onEnterBack: () => animateManagerIn(manager, config.enterY),
				onLeaveBack: () => animateManagerOut(manager, config.initialY)
			});
		});
	}

	else {
		console.warn(`No '.manager' elements found on the page. Skipping manager animations setup.`);
	}



	// MANAGER CARDS ANIMATION USING INTERSECTION OBSERVER
	// const managers = gsap.utils.toArray(".manager");

	// managers.forEach((manager, index) => {
	// // Set initial state
	// if (index % 2 === 0) {
	// 	gsap.set(manager, {
	// 	y: "-30%",
	// 	opacity: 0
	// 	});
	// } else {
	// 	gsap.set(manager, {
	// 	y: "40%",
	// 	opacity: 0
	// 	});
	// }

	// // Create IntersectionObserver
	// const observer = new IntersectionObserver((entries) => {
	// 	entries.forEach(entry => {
	// 	if (entry.isIntersecting) {
	// 		// Animate in
	// 		if (index % 2 === 0) {
	// 			gsap.to(manager, {
	// 				y: "10%", opacity: 1, 
	// 				duration: 1,
	// 				ease: "power4.inOut"
	// 			});
	// 		} else {
	// 			gsap.to(manager, {
	// 				y: 0, opacity: 1, 
	// 				duration: 1,
	// 				ease: "power4.inOut"
	// 			});
	// 		}
	// 	} else {
	// 		// Animate out
	// 		if (index % 2 === 0) {
	// 			gsap.to(manager, {
	// 				y: "-10%", 
	// 				opacity: 0, 
	// 				duration: 1,
	// 				ease: "power4.inOut"
	// 			});
	// 		} else {
	// 			gsap.to(manager, {
	// 				y: "20%", 
	// 				opacity: 0, 
	// 				duration: 1,
	// 				ease: "power4.inOut"
	// 			});
	// 		}
	// 	}
	// 	});
	// }, { threshold: 0 });

	// observer.observe(manager);
	// });


	// EVENT CATEGORIES USING SCROLLTRIGGER
	const categoriesContainer = document.querySelector(".events-categories");
	const categories = gsap.utils.toArray(".category");


	console.log(categories);

	// Function to animate Category in
	function animateCatIn(cats) {
		gsap.to(cats, {
			x: 0,
			autoAlpha: 1,
			filter: finalBlur,
			duration: animationInDuration,
			ease: "power2.out",
			stagger: {
				amount: staggerAmount,
				from: "start"
			}
		});
	}

	// Function to animate Category out
	function animateCatOut(cats, targetX) {
		gsap.to(cats, {
			x: targetX,
			autoAlpha: 0,
			filter: initialBlur,
			duration: animationOutDuration,
			ease: "power2.in",
			stagger: {
				amount: staggerAmount,
				from: "end"
			}
		});
	}

	let initialCatX = "-100%"
	categories.forEach((cat, index) => {
		// Set initial state
		gsap.set(cat, {
			x: initialCatX,
			autoAlpha: 0,
			filter: initialBlur
		});
	});

	// ScrollTrigger instance for each element
	if (categoriesContainer && categories.length > 0) {
		ScrollTrigger.create({
			trigger: categoriesContainer,
			start: "top 85%",
			end: "bottom 10%",
			// markers: true,
			onEnter: () => animateCatIn(categories),
			onLeave: () => animateCatOut(categories, initialCatX),
			onEnterBack: () => animateCatIn(categories),
			onLeaveBack: () => animateCatOut(categories, initialCatX)
		});
	}

	else {
		if (!categoriesContainer) console.error(`Categories container ".events-categories" not found in the document`);
		if (categories.length === 0) console.error(`No ".category" elements found`);
	}


	// EVENTS OVERVIEW CONTENT USING SCROLLTRIGGER
	const overviewContents = gsap.utils.toArray(".events-overview .content, .partnership-intro .content, .partner-types, .partner-form .form, .why-partner > div:nth-child(1)");

	console.log(overviewContents);

	// Function to animate content in
	function animateContentIn(contentElems, staggerDirection) {
		gsap.to(contentElems, {
			autoAlpha: 1,
			filter: finalBlur,
			duration: animationInDuration,
			ease: "power2.out",
			stagger: {
				amount: animationInDuration,
				from: staggerDirection
			}
		});
	}

	// Function to animate content Out
	function animateContentOut(contentElems, staggerDirection) {
		gsap.to(contentElems, {
			autoAlpha: 0,
			filter: initialBlur,
			duration: animationOutDuration,
			ease: "power2.in",
			stagger: {
				amount: animationOutDuration,
				from: staggerDirection
			}
		});
	}

	overviewContents.forEach(content => {
		let contentElems = Array.from(content.children);

		console.log(contentElems);

		// Set initial state
		contentElems.forEach(elem => {
			gsap.set(elem, {
				autoAlpha: 0,
				filter: initialBlur
			});
		});

		ScrollTrigger.create({
			trigger: content,
			start: "top 85%",
			end: "bottom 15%",
			onEnter: () => animateContentIn(contentElems, staggerFromStart),
			onLeave: () => animateContentOut(contentElems, staggerFromEnd),
			onEnterBack: () => animateContentIn(contentElems, staggerFromEnd),
			onLeaveBack: () => animateContentOut(contentElems, staggerFromStart)
		});
	});



});