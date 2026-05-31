var addContactBtn = document.getElementById("addContentBtn");
var contactModel = document.getElementById("contactModal");
var updateBtn = document.getElementById("updateBtn");

var contactName = document.getElementById("contactName");
var contactPhone = document.getElementById("contactPhone");
var contactEmail = document.getElementById("contactEmail");
var contactAddress = document.getElementById("contactAddress");
var contactGroup = document.getElementById("contactGroup");
var contactNotes = document.getElementById("contactNotes");
var contactFavorite = document.getElementById("contactFavorite");
var contactEmergency = document.getElementById("contactEmergency");
var inputSearch = document.getElementById("searchInput");
var submitModelBtn = document.getElementById("submitModelBtn");
var avatarInput = document.getElementById("avaterInput");

var contactNameError = document.getElementById("contactNameError");
var contactPhoneError = document.getElementById("contactPhoneError");
var contactEmailError = document.getElementById("contactEmailError");

// stats cards
var totalContact = document.getElementById("total-contact");
var totalFav = document.getElementById("fav-contact");
var totalEmergency = document.getElementById("emergency-contact");
var contactsCountText = document.getElementById("contactsCountText");

var contactList = [];
if (localStorage.getItem("contactsArray") != null) {
  contactList = JSON.parse(localStorage.getItem("contactsArray"));

  displayContacts(contactList);
  displayFavoriteSidebar();
  displayEmergencySidebar();
  updateStats();
}

// add contact
function addContact() {
  if (!validateName()) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name should contain only letters and spaces (2-50 characters)",
    });
    return;
  }

  if (!validateEmail()) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address",
    });
    return;
  }

  if (!validatePhone()) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
    });
    return;
  }

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].phone == contactPhone.value) {
      Swal.fire({
        icon: "error",
        title: "Duplicate Phone Number",
        html: `A contact with this phone number already exists:<br><b>${contactList[i].name}</b>`,
      });
      return;
    }
  }

  if (avatarInput.files.length > 0) {
    var reader = new FileReader();

    reader.onload = function (e) {
      var contacts = {
        image: e.target.result,
        name: contactName.value,
        phone: contactPhone.value,
        email: contactEmail.value,
        address: contactAddress.value,
        notes: contactNotes.value,
        group: contactGroup.value,
        favorite: contactFavorite.checked,
        emergency: contactEmergency.checked,
      };

      contactList.push(contacts);

      localStorage.setItem("contactsArray", JSON.stringify(contactList));

      Swal.fire({
        position: "center",
        icon: "success",
        title: "Added!",
        html: "Contact has been added successfully.",
        showConfirmButton: false,
        timer: 1500,
      });

      displayContacts(contactList);
      displayFavoriteSidebar();
      displayEmergencySidebar();
      updateStats();

      clearInputs();
      closeModel();
    };

    reader.readAsDataURL(avatarInput.files[0]);
  } else {
    var contacts = {
      image: "",
      name: contactName.value,
      phone: contactPhone.value,
      email: contactEmail.value,
      address: contactAddress.value,
      notes: contactNotes.value,
      group: contactGroup.value,
      favorite: contactFavorite.checked,
      emergency: contactEmergency.checked,
    };

    contactList.push(contacts);

    localStorage.setItem("contactsArray", JSON.stringify(contactList));

    Swal.fire({
      position: "center",
      icon: "success",
      title: "Added!",
      html: "Contact has been added successfully.",
      showConfirmButton: false,
      timer: 1500,
    });

    displayContacts(contactList);
    displayFavoriteSidebar();
    displayEmergencySidebar();
    updateStats();

    clearInputs();
    closeModel();
  }
}
// display contacts
function displayContacts(array) {
  var cartona = "";

  for (var i = 0; i < array.length; i++) {
    // group
    var group = "";
    if (array[i].group != "") {
      group = `
        <span class="group d-inline-flex align-items-center fw-medium">
          ${array[i].group}
        </span>
      `;
    }

    // emergency text
    var emergency = "";
    if (array[i].emergency == true) {
      emergency = `
        <span class="emergcy d-inline-flex align-items-center fw-medium">
          <i class="fa-solid fa-heart-pulse me-1"></i>
          Emergency
        </span>
      `;
    }

    // favorite icon
    var favoriteIcon = "";
    if (array[i].favorite == true) {
      favoriteIcon = `
        <div class="position-absolute icon-star-avater d-flex justify-content-center align-items-center rounded-circle">
          <i class="fa-solid fa-star text-white"></i>
        </div>
      `;
    }

    // emergency icon
    var emergencyIcon = "";
    if (array[i].emergency == true) {
      emergencyIcon = `
        <div class="position-absolute icon-heart-avater d-flex justify-content-center align-items-center rounded-circle">
          <i class="fa-solid fa-heart-pulse text-white"></i>
        </div>
      `;
    }

    // avatar
    var avatar = "";

    if (array[i].image != "") {
      avatar = `
        <img src="${array[i].image}" class="avater-name rounded-circle" alt="">
      `;
    } else {
      avatar = `
        <div class="avater-name text-uppercase d-flex justify-content-center align-items-center shadow-sm text-white fw-semibold">
          ${
            array[i].name.split(" ")[0][0].toUpperCase() +
            (array[i].name.split(" ")[1]
              ? array[i].name.split(" ")[1][0].toUpperCase()
              : "")
          }
        </div>
      `;
    }

    // email (NEW)
    var email = "";
    if (array[i].email.trim() != "") {
      email = `
        <div class="d-flex align-items-center gap-2">
          <div class="contact-icon icon-mail d-flex align-items-center justify-content-center flex-shrink-0">
            <i class="fa-solid fa-envelope"></i>
          </div>
          <span class="text-truncate">
            ${array[i].email}
          </span>
        </div>
      `;
    }

    // address (NEW)
    var address = "";
    if (array[i].address.trim() != "") {
      address = `
        <div class="d-flex align-items-center gap-2">
          <div class="contact-icon icon-location d-flex align-items-center justify-content-center flex-shrink-0">
            <i class="fa-solid fa-location-dot"></i>
          </div>
          <span class="text-truncate text-capitalize">
            ${array[i].address}
          </span>
        </div>
      `;
    }

    // footer email button (NEW)
    var footerEmail = "";
    if (array[i].email.trim() != "") {
      footerEmail = `
        <button class="btn d-flex justify-content-center border-0 align-items-center">
          <i class="fa-solid fa-envelope"></i>
        </button>
      `;
    }

    cartona += `
      <div class="col-md-6 col-12">

        <div class="contact-card bg-white h-100 overflow-hidden d-flex flex-column">

          <div class="header-card">

            <div class="d-flex align-items-start gap-3">

              <div class="flex-shrink-0 position-relative">

                ${avatar}
                ${favoriteIcon}
                ${emergencyIcon}

              </div>

              <div class="contact-name">

                <h3 class="text-capitalize fw-semibold lh-base text-truncate">
                  ${array[i].name}
                </h3>

                <div class="contact-phone d-flex align-items-center gap-2">
                  <div class="d-flex align-items-center justify-content-center flex-shrink-0">
                    <i class="fa-solid fa-phone"></i>
                  </div>
                  <span class="text-truncate">
                    ${array[i].phone}
                  </span>
                </div>

              </div>

            </div>

            <!-- details -->
            <div class="contact-details mt-3 d-flex flex-column gap-2">
              ${email}
              ${address}
            </div>

            <!-- group -->
            <div class="mt-3 d-flex flex-wrap gap-2 contact-grouped">
              ${group}
              ${emergency}
            </div>

          </div>

          <!-- footer -->
          <div class="footer-card d-flex justify-content-between align-items-center mt-auto">

            <div class="d-flex align-items-center gap-2 left-actions">

              <a href="tel:${array[i].phone}" class="d-flex justify-content-center align-items-center">
                <i class="fa-solid fa-phone"></i>
              </a>

              ${footerEmail}

            </div>

            <div class="d-flex align-items-center gap-2 right-actions">

              <button onclick="toggleFavorite(${i})" class="btn btn-fav d-flex justify-content-center border-0 align-items-center">
                <i class="fa-solid fa-star ${
                  array[i].favorite ? "text-warning" : "text-secondary"
                }"></i>
              </button>

              <button onclick="toggleEmergency(${i})" class="btn btn-heart d-flex justify-content-center border-0 align-items-center">
                <i class="fa-solid fa-heart-pulse ${
                  array[i].emergency ? "text-danger" : "text-secondary"
                }"></i>
              </button>

              <button onclick="getContactToUpdate(${i})" class="btn btn-edit d-flex justify-content-center border-0 align-items-center">
                <i class="fa-solid fa-pen"></i>
              </button>

              <button onclick="deleteContact(${i})" class="btn btn-del d-flex justify-content-center border-0 align-items-center">
                <i class="fa-solid fa-trash"></i>
              </button>

            </div>

          </div>

        </div>

      </div>
    `;
  }

  document.getElementById("contacts").innerHTML = cartona;
}

// clear inputs
function clearInputs() {
  contactName.value = "";
  contactPhone.value = "";
  contactEmail.value = "";
  contactAddress.value = "";
  contactNotes.value = "";
  contactGroup.value = "";

  contactFavorite.checked = false;
  contactEmergency.checked = false;

  avatarInput.value = "";
}

// modal
function displayModel() {
  contactModel.classList.remove("d-none");
}

function closeModel() {
  contactModel.classList.add("d-none");
}

// stats
function updateStats() {
  var favCount = 0;
  var emergencyCount = 0;

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].favorite) favCount++;
    if (contactList[i].emergency) emergencyCount++;
  }

  totalContact.innerHTML = contactList.length;
  totalFav.innerHTML = favCount;
  totalEmergency.innerHTML = emergencyCount;

  contactsCountText.innerHTML = `Manage and organize your ${contactList.length} contacts`;
}

// favorite sidebar
function displayFavoriteSidebar() {
  var favCartona = "";

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].favorite) {
      favCartona += `
        <div class="contact-mini-card d-flex align-items-center gap-3">

          <div class="flex-shrink-0">
            <div class="mini-avatar shadow-sm d-flex justify-content-center align-items-center fw-semibold text-white">
              ${
                contactList[i].name.split(" ")[0][0].toUpperCase() +
                (contactList[i].name.split(" ")[1]
                  ? contactList[i].name.split(" ")[1][0].toUpperCase()
                  : "")
              }
            </div>
          </div>

          <div class="flex-grow-1">
            <h4 class="fw-medium lh-base text-truncate text-capitalize">
              ${contactList[i].name}
            </h4>
            <p>${contactList[i].phone}</p>
          </div>

          <a href="tel:${contactList[i].phone}" class="mini-btn flex-shrink-0 d-flex justify-content-center align-items-center">
            <i class="fa-solid fa-phone"></i>
          </a>

        </div>
      `;
    }
  }

  if (favCartona == "") {
    favCartona = `<div class="empty-sidebar"><p>No Favorites Yet</p></div>`;
  }

  document.querySelector("#favourite-section .side-card-body").innerHTML =
    favCartona;
}

// emergency sidebar
function displayEmergencySidebar() {
  var emergencyCartona = "";

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].emergency) {
      emergencyCartona += `
        <div class="contact-mini-card d-flex align-items-center gap-3">

          <div class="flex-shrink-0">
            <div class="mini-avatar shadow-sm d-flex justify-content-center align-items-center fw-semibold text-white">
              ${
                contactList[i].name.split(" ")[0][0].toUpperCase() +
                (contactList[i].name.split(" ")[1]
                  ? contactList[i].name.split(" ")[1][0].toUpperCase()
                  : "")
              }
            </div>
          </div>

          <div class="flex-grow-1">
            <h4 class="fw-medium lh-base text-truncate text-capitalize">
              ${contactList[i].name}
            </h4>
            <p>${contactList[i].phone}</p>
          </div>

          <a href="tel:${contactList[i].phone}" class="emergency-btn flex-shrink-0 d-flex justify-content-center align-items-center">
            <i class="fa-solid fa-phone"></i>
          </a>

        </div>
      `;
    }
  }

  if (emergencyCartona == "") {
    emergencyCartona = `<div class="empty-sidebar"><p>No Emergency Contacts</p></div>`;
  }

  document.querySelector(".emergency-card .side-card-body").innerHTML =
    emergencyCartona;
}

// toggle favorite
function toggleFavorite(index) {
  contactList[index].favorite = !contactList[index].favorite;

  localStorage.setItem("contactsArray", JSON.stringify(contactList));

  displayContacts(contactList);
  displayFavoriteSidebar();
  updateStats();
}

// toggle emergency
function toggleEmergency(index) {
  contactList[index].emergency = !contactList[index].emergency;

  localStorage.setItem("contactsArray", JSON.stringify(contactList));

  displayContacts(contactList);
  displayEmergencySidebar();
  updateStats();
}

// delete Function
function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    html: `Are you sure you want to delete <b>${contactList[index].name}</b>? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc3545",
    cancelButtonColor: "#6c757d",
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "Cancel",
  }).then((result) => {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      displayContacts(contactList);
      displayFavoriteSidebar();
      displayEmergencySidebar();
      updateStats();
      localStorage.setItem("contactsArray", JSON.stringify(contactList));

      Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted successfully.",
        icon: "success",
      });
    }
  });
}

// search
function searchContacts() {
  var searchArray = [];

  for (var i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name
        .toLowerCase()
        .includes(inputSearch.value.trim().toLowerCase()) ||
      contactList[i].email
        .toLowerCase()
        .includes(inputSearch.value.trim().toLowerCase()) ||
      contactList[i].phone.includes(inputSearch.value.trim())
    ) {
      searchArray.push(contactList[i]);
    }
  }

  displayContacts(searchArray);
}
// update

var updateIndex;

function getContactToUpdate(index) {
  updateIndex = index;

  submitModelBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");

  displayModel();

  contactName.value = contactList[index].name;
  contactPhone.value = contactList[index].phone;
  contactEmail.value = contactList[index].email;
  contactAddress.value = contactList[index].address;
  contactNotes.value = contactList[index].notes;
  contactGroup.value = contactList[index].group;
  contactFavorite.checked = contactList[index].favorite;
  contactEmergency.checked = contactList[index].emergency;
}

function updateContact() {
  if (!validateName()) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name should contain only letters and spaces (2-50 characters)",
    });
    return;
  }

  if (!validateEmail()) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address",
    });
    return;
  }

  if (!validatePhone()) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number",
    });
    return;
  }

  // منع تكرار رقم الموبايل
  for (var i = 0; i < contactList.length; i++) {
    if (i != updateIndex && contactList[i].phone == contactPhone.value) {
      Swal.fire({
        icon: "error",
        title: "Duplicate Phone Number",
        html: `A contact with this phone number already exists:<br><b>${contactList[i].name}</b>`,
      });
      return;
    }
  }

  contactList[updateIndex].name = contactName.value;
  contactList[updateIndex].phone = contactPhone.value;
  contactList[updateIndex].email = contactEmail.value;
  contactList[updateIndex].address = contactAddress.value;
  contactList[updateIndex].notes = contactNotes.value;
  contactList[updateIndex].group = contactGroup.value;
  contactList[updateIndex].favorite = contactFavorite.checked;
  contactList[updateIndex].emergency = contactEmergency.checked;

  if (avatarInput.files.length > 0) {
    var reader = new FileReader();

    reader.onload = function (e) {
      contactList[updateIndex].image = e.target.result;

      localStorage.setItem("contactsArray", JSON.stringify(contactList));

      displayContacts(contactList);
      displayFavoriteSidebar();
      displayEmergencySidebar();
      updateStats();

      showUpdateAlert();

      clearInputs();
      closeModel();

      updateBtn.classList.add("d-none");
      submitModelBtn.classList.remove("d-none");
    };

    reader.readAsDataURL(avatarInput.files[0]);
  } else {
    localStorage.setItem("contactsArray", JSON.stringify(contactList));

    displayContacts(contactList);
    displayFavoriteSidebar();
    displayEmergencySidebar();
    updateStats();

    showUpdateAlert();

    clearInputs();
    closeModel();

    updateBtn.classList.add("d-none");
    submitModelBtn.classList.remove("d-none");
  }
}

function showUpdateAlert() {
  Swal.fire({
    position: "center",
    icon: "success",
    title: "Updated!",
    html: "Contact has been updated successfully.",
    showConfirmButton: false,
    timer: 1500,
  });
}


// validation
function validateName() {
  var contactNameRegex = /^[A-Za-z ]{2,50}$/;

  if (contactNameRegex.test(contactName.value)) {
    contactNameError.classList.add("d-none");
    return true;
  } else {
    contactNameError.classList.remove("d-none");
    return false;
  }
}

function validateEmail() {
  var contactEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (contactEmailRegex.test(contactEmail.value)) {
    contactEmailError.classList.add("d-none");
    return true;
  } else {
    contactEmailError.classList.remove("d-none");
    return false;
  }
}

function validatePhone() {
  var contactPhoneRegex = /^01[0125][0-9]{8}$/;

  if (contactPhoneRegex.test(contactPhone.value)) {
    contactPhoneError.classList.add("d-none");
    return true;
  } else {
    contactPhoneError.classList.remove("d-none");
    return false;
  }
}





updateStats();
displayFavoriteSidebar();
displayEmergencySidebar();
