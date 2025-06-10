import {gsap} from "gsap";

document.addEventListener("DOMContentLoaded", () => {

	const initialBlur = "blur(5px)";
	const finalBlur = "blur(0px)";
	const animationInDuration = .8;
	const animationInDuration2 = .5;
	const animationOutDuration = animationInDuration * 0.8;
	const staggerAmount = 0.75;
	const staggerFromStart = "start"
	const staggerFromEnd =  "end"


	// Funtion to reveal page
	function revealPage(btn) {
		btn.disabled = true;
		btn.style.pointerEvents = "none";

		let pageRevealer = document.querySelector(".page-revealers");
		let slats1 = Array.from(document.querySelectorAll(".page-revealer-1 .slat"));
		let slats2 = Array.from(document.querySelectorAll(".page-revealer-2 .slat"));
		let slats = [...slats1, ...slats2];
		let revealPageTl = gsap.timeline({
			onComplete: () => {
				btn.disabled = false;
				btn.style.pointerEvents = "auto";
			}
		});

		console.log(slats);

		revealPageTl.fromTo(pageRevealer, {
			opacity: 0,
			display: "none"
		}, {
			opacity: 1,
			display: "flex",
			duration: 0
		});

		revealPageTl.fromTo(slats, {
			opacity: 0,
			display: "none",
			scaleY: 0
		}, {
			display: "block",
			opacity: 1,
			scaleY: 1,
			duration: 0,
		}, "<");

		revealPageTl.to(slats1, {
			scaleY: 0,
			transformOrigin: "top center",
			delay: .8,
			duration: animationInDuration,
			stagger: {
				amount: animationInDuration,
				from: "center"
			}
		});

		revealPageTl.to(slats2, {
			scaleY: 0,
			transformOrigin: "bottom center",
			duration: animationInDuration,
			stagger: {
				amount: animationInDuration,
				from: "center"
			}
		}, "<");

		revealPageTl.to(pageRevealer, {
			opacity: 0,
			display: "none"
		})

		return revealPageTl;
	}
	
	let joinBtn = document.querySelector(".main-header .main-header__buttons .btn-cta");

	joinBtn.addEventListener("click", () => revealPage(joinBtn));

	let headerNavs = Array.from(document.querySelectorAll(".main-header a, .category a, .overview-left a, .overview-right a"));

	headerNavs.forEach(nav => {
		nav.addEventListener("click", () => revealPage(nav));
	});

});