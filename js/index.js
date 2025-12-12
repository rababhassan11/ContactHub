var addBtn = document.querySelector(".add-btn");
var outerBox = document.querySelector(".outer-box");
var closeIcon = document.querySelector(".close-icon");
var cancelBtn = document.querySelector(".cancel-btn");
var imageInput = document.querySelector("#upload");
var nameInput = document.querySelector("#name");
var phoneInput = document.querySelector("#phone");
var emailInput = document.querySelector("#email");
var addressInput = document.querySelector("#address");
var groupInput = document.querySelector("#group");
var notesInput = document.querySelector("#notes");
var favInput = document.querySelector("#favorite");
var emgInput = document.querySelector("#emergency");
var saveContactBtn = document.querySelector("#saveContact");
var noContactsFound = document.querySelector(".no-contacts");
var totalContacts = document.querySelector(".total");
var manageContacts = document.querySelector(".manage-contacts");
var searchInput = document.querySelector("#search");
var updateBtn = document.querySelector("#updateBtn");
var favoriteCount = document.querySelector(".fav-counter");
var emergencyCount = document.querySelector(".emg-counter");
var NoFavoritesYet = document.querySelector(".no-favorites-yet");
var favoriteCard = document.querySelector(".fav-card");
var noEmergencyContacts = document.querySelector(".no-emergency-contacts");
var emergencyCard = document.querySelector(".emg-card");

function displayContactForm() {
  outerBox.classList.remove("d-none");
}

addBtn.addEventListener("click", function () {
  displayContactForm();
});

function close() {
  outerBox.classList.add("d-none");
}

closeIcon.addEventListener("click", function () {
  close();
  clear()
});

cancelBtn.addEventListener("click", function () {
  close();
  clear();
});

var contactsList;
if (localStorage.getItem("contacts") == null) {
  contactsList = [];
} else {
  contactsList = JSON.parse(localStorage.getItem("contacts"));
  displayContact();
  totalContacts.innerHTML = contactsList.length;
  manageContacts.innerHTML = contactsList.length;
  updateFavoriteCount();
  displayFavoriteCards();
  updateEmergencyCount();
  displayEmergencyCards();
}

if (contactsList.length == 0) {
  noContactsFound.classList.remove("d-none");
} else {
  noContactsFound.classList.add("d-none");
}

function addContact() {
  if (nameInput.value == "") {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
      showConfirmButton: true,
    });
  } else if (nameInput.classList.contains("is-invalid")) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name should contain only letters and spaces (2-50 characters)",
      showConfirmButton: true,
    });
  } else if (phoneInput.value == "") {
    Swal.fire({
      icon: "error",
      title: "Missing phone",
      text: "Please enter phone number!",
      showConfirmButton: true,
    });
  } else if (phoneInput.classList.contains("is-invalid")) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
      showConfirmButton: true,
    });
  } else if (emailInput.classList.contains("is-invalid")) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address",
      showConfirmButton: true,
    });
  }

  if (
    nameInput.classList.contains("is-valid") &&
    phoneInput.classList.contains("is-valid") &&
    (emailInput.classList.contains("is-valid") || emailInput.value == "")
  ) {
    for (var i = 0; i < contactsList.length; i++) {
      if (contactsList[i].phone == phoneInput.value) {
        Swal.fire({
          icon: "error",
          title: "Duplicate Phone Number",
          text: `A contact with this phone number already exists: ${contactsList[i].name} `,
          showConfirmButton: true,
        });
        return;
      }
    }

    var contact = {
      image: `images/${imageInput.files[0]?.name || "name"}`,
      name: nameInput.value,
      phone: phoneInput.value,
      email: emailInput.value,
      address: addressInput.value,
      relationshipType: groupInput.value,
      notes: notesInput.value,
      favorite: favInput.checked,
      emergency: emgInput.checked,
    };

    contactsList.push(contact);
    localStorage.setItem("contacts", JSON.stringify(contactsList));
    updateFavoriteCount();
    displayFavoriteCards();
    updateEmergencyCount();
    displayEmergencyCards();
    noContactsFound.classList.add("d-none");
    clear();
    displayContact();
    close();
    totalContacts.innerHTML = contactsList.length;
    manageContacts.innerHTML = contactsList.length;
    nameInput.classList.remove("is-valid");
    phoneInput.classList.remove("is-valid");
    emailInput.classList.remove("is-valid");
    if (emailInput.classList.contains("is-invalid")) {
      emailInput.classList.remove("is-invalid");
      emailInput.nextElementSibling.classList.add("d-none");
    }
    Swal.fire({
      position: "center-center",
      icon: "success",
      title: "Added!",
      text: "Contact has been added successfully.",
      showConfirmButton: false,
      timer: 1500,
    });
  }
}

saveContactBtn.addEventListener("click", function () {
  addContact();
});

function clear() {
  imageInput.value = null;
  nameInput.value = null;
  phoneInput.value = null;
  emailInput.value = null;
  addressInput.value = null;
  groupInput.value = null;
  notesInput.value = null;
  favInput.checked = false;
  emgInput.checked = false;
}

function displayContact() {
  var cartona = "";
  for (var i = 0; i < contactsList.length; i++) {
    cartona += `                <div class="col-md-6 mt-4">
                  <div class="bg-white rounded-4 px-0 overflow-hidden">
                    <div
                      class="d-flex justify-content-start align-items-center gap-3 ps-3 pt-3"
                    >
                      <div
                        class="contact-letter d-flex justify-content-center align-items-center"
                      >
                        <img class="w-100 rounded-3" src="${contactsList[i].image}" alt="${contactsList[i].name}"/>
                      </div>
                      <div>
                        <h3>${contactsList[i].name}</h3>
                        <div
                          class="d-flex justify-content-center align-items-center phone-number gap-2"
                        >
                          <div
                            class="phone-icon d-flex justify-content-center align-items-center"
                          >
                            <i class="fa-solid fa-phone"></i>
                          </div>
                          <span> ${contactsList[i].phone} </span>
                        </div>
                      </div>
                    </div>
                    <div
                      class="d-flex justify-content-start align-items-center email mt-3 gap-2 ps-3"
                    >
                      <div
                        class="email-icon d-flex justify-content-center align-items-center"
                      >
                        <i class="fa-solid fa-envelope"></i>
                      </div>
                      <span>${contactsList[i].email}</span>
                    </div>
                    <div
                      class="d-flex justify-content-start align-items-center address mt-3 gap-2 ps-3"
                    >
                      <div
                        class="address-icon d-flex justify-content-center align-items-center"
                      >
                        <i class="fa-solid fa-location-dot"></i>
                      </div>
                      <span>${contactsList[i].address}</span>
                    </div>
                    <div class="relationship mt-3 ms-3">
                      <span>${contactsList[i].relationshipType}</span>
                    </div>
                    <div
                      class="d-flex justify-content-between align-items-center mt-3 footer p-3"
                    >
                      <div
                        class="d-flex justify-content-start align-items-center gap-2"
                      >
                        <div class="">
                          <a href="tel:${
                            contactsList[i].phone
                          }" class="phone-link d-inline-block"
                            ><i class="fa-solid fa-phone"></i
                          ></a>
                        </div>
                        <div>
                          <a href="mailto:${
                            contactsList[i].email
                          }" class="address-link"
                            ><i class="fa-solid fa-envelope"></i
                          ></a>
                        </div>
                      </div>
                      <div
                        class="d-flex align-items-center justify-content-between footer-btns gap-1"
                      >
                        <div>
                          <button onclick="toggleFavorite(${i})" class="border-0 fav-btn">
  <i class="${
    contactsList[i].favorite
      ? "fa-solid fa-star text-warning"
      : "fa-regular fa-star"
  }"></i>
</button>
                        </div>
<button onclick="toggleEmergency(${i})" class="border-0 emg-btn">
  <i class="${
    contactsList[i].emergency
      ? "fa-solid fa-heart-pulse text-danger"
      : "fa-regular fa-heart"
  }"></i>
</button>
                        <div>
                          <button onclick="setFormForUpdate(${i})" class="border-0 update-btn"><i class="fa-solid fa-pen"></i></button>
                        </div>
                        <div>
                          <button onclick="deleteContact(${i})" class="border-0 delete-btn"><i class="fa-solid fa-trash"></i></button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>`;
  }
  document.querySelector(".contact-details").innerHTML = cartona;
}

function toggleFavorite(index) {
  contactsList[index].favorite = !contactsList[index].favorite;
  localStorage.setItem("contacts", JSON.stringify(contactsList));
  displayContact();
  updateFavoriteCount();
  displayFavoriteCards();
}

function updateFavoriteCount() {
  var count = 0;
  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].favorite === true) {
      count++;
    }
  }
  favoriteCount.innerText = count;
}

function displayFavoriteCards() {
  cartona = "";
  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].favorite == true) {
      NoFavoritesYet.classList.add("d-none");
      cartona += `<div class="col-6 col-xl-12">    <div class="fav-contact-card d-flex justify-content-between align-items-center p-3 mb-2 rounded-4">
                      <div class="d-flex justify-content-start align-items-center gap-2">
                        <div class="fav-contact-letter d-flex justify-content-center align-items-center">
                        <img class="w-100 rounded-3" src="${contactsList[i].image}" alt="${contactsList[i].name}"/>
                        </div>
                        <div>
                          <h4 class="m-0">${contactsList[i].name}</h4>
                          <p class="m-0">${contactsList[i].phone}</p>
                        </div>
                      </div>
                      <div>
                        <div class="phone-fav-card">
                          <a href="tel:${contactsList[i].phone}" class="d-flex justify-content-center align-items-center text-decoration-none"><i class="fa-solid fa-phone"></i></a>
                        </div>
                      </div>
                    </div></div>`;
    }
  }

  if (cartona == "") {
    NoFavoritesYet.classList.remove("d-none");
    favoriteCard.innerHTML = "";
  } else {
    NoFavoritesYet.classList.add("d-none");
    favoriteCard.innerHTML = cartona;
  }
}

function toggleEmergency(index) {
  contactsList[index].emergency = !contactsList[index].emergency;
  localStorage.setItem("contacts", JSON.stringify(contactsList));
  displayContact();
  updateEmergencyCount();
  displayEmergencyCards();
}

function updateEmergencyCount() {
  var count = 0;
  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].emergency === true) {
      count++;
    }
  }
  emergencyCount.innerText = count;
}

function displayEmergencyCards() {
  cartona = "";
  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].emergency == true) {
      noEmergencyContacts.classList.add("d-none");
      cartona += `<div class="col-6 col-xl-12">    <div class="fav-contact-card emg-contact-card d-flex justify-content-between align-items-center p-3 mb-2 rounded-4">
                      <div class="d-flex justify-content-start align-items-center gap-2">
                        <div class="fav-contact-letter d-flex justify-content-center align-items-center">
                          <img class="w-100 rounded-3" src="${contactsList[i].image}" alt="${contactsList[i].name}"/>
                        </div>
                        <div>
                          <h4 class="m-0">${contactsList[i].name}</h4>
                          <p class="m-0">${contactsList[i].phone}</p>
                        </div>
                      </div>
                      <div>
                        <div class="phone-fav-card">
                          <a href="tel:${contactsList[i].phone}" class="d-flex justify-content-center align-items-center text-decoration-none"><i class="fa-solid fa-phone"></i></a>
                        </div>
                      </div>
                    </div></div>`;
    }
  }

  if (cartona == "") {
    noEmergencyContacts.classList.remove("d-none");
    emergencyCard.innerHTML = "";
  } else {
    noEmergencyContacts.classList.add("d-none");
    emergencyCard.innerHTML = cartona;
  }
}

function deleteContact(deletedIndex) {
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${contactsList[deletedIndex].name} This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactsList.splice(deletedIndex, 1);
      displayContact();
      localStorage.setItem("contacts", JSON.stringify(contactsList));
      manageContacts.innerHTML = contactsList.length;
      updateFavoriteCount();
      displayFavoriteCards();
      updateEmergencyCount();
      displayEmergencyCards();
      clear();
      if (contactsList.length == 0) {
        noContactsFound.classList.remove("d-none");
      }

      if (contactsList.length == 0) {
        totalContacts.innerHTML = "0";
      } else {
        totalContacts.innerHTML = contactsList.length;
      }

      Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });
    }
  });
}

function searchContact() {
  var searchedContact = searchInput.value;
  cartona = "";
  for (var i = 0; i < contactsList.length; i++) {
    if (
      contactsList[i].name
        .toLowerCase()
        .includes(searchedContact.toLowerCase()) ||
      contactsList[i].phone.includes(searchedContact) ||
      contactsList[i].email
        .toLowerCase()
        .includes(searchedContact.toLowerCase())
    ) {
      cartona += `                <div class="col-md-6 mt-4">
                  <div class="bg-white rounded-4 px-0 overflow-hidden">
                    <div
                      class="d-flex justify-content-start align-items-center gap-3 ps-3 pt-3"
                    >
                      <div
                        class="contact-letter d-flex justify-content-center align-items-center"
                      >
                        <img class="w-100 rounded-3" src="${contactsList[i].image}" alt="${contactsList[i].name}"/>
                      </div>
                      <div>
                        <h3>${contactsList[i].name}</h3>
                        <div
                          class="d-flex justify-content-center align-items-center phone-number gap-2"
                        >
                          <div
                            class="phone-icon d-flex justify-content-center align-items-center"
                          >
                            <i class="fa-solid fa-phone"></i>
                          </div>
                          <span> ${contactsList[i].phone} </span>
                        </div>
                      </div>
                    </div>
                    <div
                      class="d-flex justify-content-start align-items-center email mt-3 gap-2 ps-3"
                    >
                      <div
                        class="email-icon d-flex justify-content-center align-items-center"
                      >
                        <i class="fa-solid fa-envelope"></i>
                      </div>
                      <span>${contactsList[i].email}</span>
                    </div>
                    <div
                      class="d-flex justify-content-start align-items-center address mt-3 gap-2 ps-3"
                    >
                      <div
                        class="address-icon d-flex justify-content-center align-items-center"
                      >
                        <i class="fa-solid fa-location-dot"></i>
                      </div>
                      <span>${contactsList[i].address}</span>
                    </div>
                    <div class="relationship mt-3 ms-3">
                      <span>${contactsList[i].relationshipType}</span>
                    </div>
                    <div
                      class="d-flex justify-content-between align-items-center mt-3 footer p-3"
                    >
                      <div
                        class="d-flex justify-content-start align-items-center gap-2"
                      >
                        <div class="">
                          <a href="tel:${
                            contactsList[i].phone
                          }" class="phone-link d-inline-block"
                            ><i class="fa-solid fa-phone"></i
                          ></a>
                        </div>
                        <div>
                          <a href="mailto:${
                            contactsList[i].email
                          }" class="address-link"
                            ><i class="fa-solid fa-envelope"></i
                          ></a>
                        </div>
                      </div>
                      <div
                        class="d-flex align-items-center justify-content-between footer-btns gap-1"
                      >
                        <div>
                          <button onclick="toggleFavorite(${i})" class="border-0 fav-btn">
  <i class="${
    contactsList[i].favorite
      ? "fa-solid fa-star text-warning"
      : "fa-regular fa-star"
  }"></i>
</button>
                        </div>
                        <div>
<button onclick="toggleEmergency(${i})" class="border-0 emg-btn">
  <i class="${
    contactsList[i].emergency
      ? "fa-solid fa-heart-pulse text-danger"
      : "fa-regular fa-heart"
  }"></i>
</button>
                        </div>
                        <div>
                          <button onclick="setFormForUpdate(${i})" class="border-0 update-btn"><i class="fa-solid fa-pen"></i></button>
                        </div>
                        <div>
                          <button onclick="deleteContact(${i})" class="border-0 delete-btn"><i class="fa-solid fa-trash"></i></button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>`;
    }
  }

  if (cartona == "") {
    noContactsFound.classList.remove("d-none");
    document.querySelector(".contact-details").classList.add("d-none");
  } else {
    noContactsFound.classList.add("d-none");
    document.querySelector(".contact-details").classList.remove("d-none");
    document.querySelector(".contact-details").innerHTML = cartona;
  }
}

searchInput.addEventListener("input", function () {
  searchContact();
});

var myIndex;
function setFormForUpdate(updatedIndex) {
  nameInput.classList.add("is-valid");
  phoneInput.classList.add("is-valid");

  myIndex = updatedIndex;
  displayContactForm();
  nameInput.value = contactsList[updatedIndex].name;
  phoneInput.value = contactsList[updatedIndex].phone;
  emailInput.value = contactsList[updatedIndex].email;
  addressInput.value = contactsList[updatedIndex].address;
  groupInput.value = contactsList[updatedIndex].relationshipType;
  notesInput.value = contactsList[updatedIndex].notes;
  favInput.checked = contactsList[updatedIndex].favorite;
  emgInput.checked = contactsList[updatedIndex].emergency;
  updateBtn.classList.remove("d-none");
  saveContactBtn.classList.add("d-none");
}

function updateContact() {
  if (nameInput.value == "") {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
      showConfirmButton: true,
    });
  } else if (nameInput.classList.contains("is-invalid")) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name should contain only letters and spaces (2-50 characters)",
      showConfirmButton: true,
    });
  } else if (phoneInput.value == "") {
    Swal.fire({
      icon: "error",
      title: "Missing phone",
      text: "Please enter phone number!",
      showConfirmButton: true,
    });
  } else if (phoneInput.classList.contains("is-invalid")) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
      showConfirmButton: true,
    });
  } else if (emailInput.classList.contains("is-invalid")) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address",
      showConfirmButton: true,
    });
  }

  if (
    nameInput.classList.contains("is-valid") &&
    phoneInput.classList.contains("is-valid") &&
    (emailInput.value === "" || emailInput.classList.contains("is-valid"))
  ) {
    contactsList[myIndex].name = nameInput.value;
    contactsList[myIndex].phone = phoneInput.value;
    contactsList[myIndex].email = emailInput.value;
    contactsList[myIndex].address = addressInput.value;
    contactsList[myIndex].relationshipType = groupInput.value;
    contactsList[myIndex].notes = notesInput.value;
    contactsList[myIndex].favorite = favInput.checked;
    contactsList[myIndex].emergency = emgInput.checked;
    updateBtn.classList.add("d-none");
    saveContactBtn.classList.remove("d-none");
    displayContact();
    clear();
    localStorage.setItem("contacts", JSON.stringify(contactsList));
    updateFavoriteCount();
    displayFavoriteCards();
    updateEmergencyCount();
    displayEmergencyCards();
    close();
    nameInput.classList.remove("is-valid");
    phoneInput.classList.remove("is-valid");
    emailInput.classList.remove("is-valid");
    if (emailInput.classList.contains("is-invalid")) {
      emailInput.classList.remove("is-invalid");
      emailInput.nextElementSibling.classList.add("d-none");
    }
    Swal.fire({
      position: "center-center",
      icon: "success",
      title: "Updated!",
      text: "Contact has been updated successfully.",
      showConfirmButton: false,
      timer: 1500,
    });
  }
}

updateBtn.addEventListener("click", function () {
  updateContact();
});

function validateInputs(element) {
  var regex = {
    name: /^[A-Za-z ]{2,50}$/,
    phone: /^(\+20|20|0)1[0125][0-9]{8}$/,
    email: /^[A-Za-z0-9_]{1,}@(gmail|icloud)\.com$/,
  };

  var result = regex[element.id].test(element.value);

  if (result == true) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    element.nextElementSibling.classList.remove("d-none");
  }
}
