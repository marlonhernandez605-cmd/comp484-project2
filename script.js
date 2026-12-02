$(function() {
  checkAndUpdatePetInfoInHtml();

  $('.treat-button').click(clickedTreatButton);
  $('.play-button').click(clickedPlayButton);
  $('.exercise-button').click(clickedExerciseButton);
  $('.sleep-button').click(clickedSleepButton);

  // before() inserts a new heading before the pet message.
  // This identifies who is speaking to the player.
  $('.pet-message').before('<strong>Chimp says:</strong>');
});

// Initial pet information
var pet_info = {
  name: "Chimp",
  weight: 30,
  happiness: 50
};

// Feed the chimp
function clickedTreatButton() {
  pet_info.happiness += 5;
  pet_info.weight += 2;
  $('.pet-message').text("Yummy! More bananas please!");
  checkAndUpdatePetInfoInHtml();
}

// Play with the chimp
function clickedPlayButton() {
  pet_info.happiness += 10;
  pet_info.weight -= 1;
  $('.pet-message').text("That was fun!");
  checkAndUpdatePetInfoInHtml();
}

// Exercise the chimp
function clickedExerciseButton() {
  pet_info.happiness -= 5;
  pet_info.weight -= 2;
  $('.pet-message').text("I'm tired now!");
  checkAndUpdatePetInfoInHtml();
}

// Let the chimp rest
function clickedSleepButton() {
  pet_info.happiness += 15;
  $('.pet-message').text("Goodnight! Zzz...");
  checkAndUpdatePetInfoInHtml();
}

// Validate and update pet information
function checkAndUpdatePetInfoInHtml() {
  checkWeightAndHappinessBeforeUpdating();
  updatePetInfoInHtml();
}

// Keep values within valid limits
function checkWeightAndHappinessBeforeUpdating() {
  if (pet_info.weight < 0) {
    pet_info.weight = 0;
  }

  if (pet_info.happiness < 0) {
    pet_info.happiness = 0;
  }

  if (pet_info.happiness > 100) {
    pet_info.happiness = 100;
  }
}

// Display current pet information
function updatePetInfoInHtml() {
  $('.name').text(pet_info.name);
  $('.weight').text(pet_info.weight);
  $('.happiness').text(pet_info.happiness);

  // width() changes the width of the happiness bar.
  // The percentage represents the chimp's current happiness.
  $('.happiness-bar').width(pet_info.happiness + '%');
}