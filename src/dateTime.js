
document.addEventListener("DOMContentLoaded", () => {
	const eventCards = document.querySelectorAll(".event-card");

	// Initialize EventCardTimeUpdater
	eventCards.forEach(card => {
		// Create updater instance for each card
		new EventCardTimeUpdater(card);
	});
});


/**
 * A class to manage and update the timezone for a single event card
*/

class EventCardTimeUpdater {
	/**
	 * The constructor receives one specific event card element to manage 
	 * @param {HTMLElement} cardElement - The .event-card element.
	*/

	constructor(cardElement) {
		// All queries are now scoped to the specific card provided
		this.card = cardElement;
		this.dateTimeContainer = this.card.querySelector(".date-time");

		if (!this.dateTimeContainer) {
			console.error(`Date-time container not found in a card.`, this.card);
			return;
		}

		// Find the display elements within the card
		this.dateElement = this.card.querySelector(".dynamic-date");
		this.startTimeElement = this.card.querySelector(".dynamic-start-time");
		this.endTimeElement = this.card.querySelector(".dynamic-end-time");

		this.init();
	}

	/**
	 * Gathers data from card attributes and triggers the update 
	*/
	init() {
		try {
			const startTimeISO = this.dateTimeContainer.dataset.startTime;
			const endTimeISO = this.dateTimeContainer.dataset.endTime;

			if (!startTimeISO || !endTimeISO) {
				throw new Error("Data attributes for start or end time are missing.");
			}

			this.startDate = new Date(startTimeISO);
			this.endDate = new Date(endTimeISO);

			if (isNaN(this.startDate) || isNaN(this.endDate)) {
				throw new Error("Invalid date format in data attributes.");
			}

			this.updateDisplay();
		}
		catch(e) {
			console.error(`Failed to initialize timezone for card:`, e, this.card);
		}
	}

	/**
	 * Updates the card's HTML with the user's localized date and time
	*/
	updateDisplay() {
		// Use "undefined" to respect the user's locale and formatting preferences.
		const timeOptions = { hour: "numeric", minute: "2-digit", hour12: true };
		const dateOptions = { month: "long", day: "numeric"}  // Year is often not needed if it's the same

		// Convert start and end times to the user's local time string
		this.startTimeElement.textContent = this.startDate.toLocaleTimeString(undefined, timeOptions);
		this.endTimeElement.textContent = this.endDate.toLocaleTimeString(undefined, timeOptions);
		// this.endTimeElement.textContent = this.endDate.toLocaleTimeString(undefined, dateOptions);

		// Check if the date changes for the user
		const localStartDateStr = this.startDate.toLocaleDateString();
		const localEndDateStr = this.endDate.toLocaleDateString();

		if (localStartDateStr !== localEndDateStr) {
			// Dates are different: Display a date Range.
			// e.g., "June 24 - June 25, 2025"
			const startFormatted = this.startDate.toLocaleDateString(undefined, dateOptions);
			const endFormatted = this.endDate.toLocaleDateString(undefined, dateOptions);
			const year = this.endDate.toLocaleDateString(undefined, {year: "numeric"});
			this.dateElement.innerHTML = `${startFormatted} - ${endFormatted}, ${year}`;
		}
		else {
			// Dates are the same: Display a single date.
			const formattedDate = this.startDate.toLocaleDateString(undefined, {
				month: "long",
				day: "numeric",
				year: "numeric"
			}).split(' ');

			this.dateElement.innerHTML = `
				<span class="month">${formattedDate[0]}</span>
				<span class="day">${formattedDate[1].replace(',', '')}</span>
				<span class="year">${formattedDate[2]}</span>
			`;
		}
	}
}