var imageInput = document.getElementById("photoInput");
var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailAddressInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var isFavoriteInput = document.getElementById("isFavorite");
var isEmergencyInput = document.getElementById("isEmergency");
var searchInput = document.getElementById("searchInput");
var saveContactButton = document.getElementById("saveContactBtn");
var updateContactButton = document.getElementById("updateContactBtn");
var totalContacts = document.getElementById("totalContacts");
var favoritesCount = document.getElementById("favoritesCount");
var emergencyCount = document.getElementById("emergencyCount");
var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");

var contactsList = [];
if (localStorage.getItem("contactsList") !== null) {
  contactsList = JSON.parse(localStorage.getItem("contactsList"));
}
// ADD
function addContact() {
  if (validateForm() == false) {
    return;
  }
  var contact = {
    image:
      imageInput.files.length > 0
        ? imageInput.files[0].name
        : "placeholder.png",
    name: fullNameInput.value,
    phone: phoneNumberInput.value,
    email: emailAddressInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    favorite: isFavoriteInput.checked,
    emergency: isEmergencyInput.checked,
  };
  contactsList.push(contact);

  localStorage.setItem("contactsList", JSON.stringify(contactsList));
  displayData(contactsList);
  updateDashboard();
  resetAllInputs();
  Swal.fire({
    title: "Added!",
    text: "Contact has been added successfully.",
    showConfirmButton: false,
    timer: 1000,
    timerProgressBar: true,
    icon: "success",
  });
}
// DISPLAY

function displayData(contacts) {
  var box = "";

  for (var i = 0; i < contacts.length; i++) {
    var contactIndex =
      contacts[i].oldindex !== undefined ? contacts[i].oldindex : i;

    box += `
      <div class="col-md-6 col-lg-6 mb-4">
        <div class="contact-card">

          <!-- Header -->
          <div class="contact-header">
            <div class="contact-avatar position-relative">
              ${
                contacts[i].image && contacts[i].image !== "placeholder.png"
                  ? `<img src="${contacts[i].image}" alt="Contact" class="contact-card-image">`
                  : contacts[i].name.charAt(0).toUpperCase()
              }

              ${
                contacts[i].favorite
                  ? `<span class="favorite-badge">
                       <i class="fas fa-star"></i>
                     </span>`
                  : ""
              }

              ${
                contacts[i].emergency
                  ? `<span class="emergency-badge">
                       <i class="fas fa-heart"></i>
                     </span>`
                  : ""
              }
            </div>

            <div class="contact-info">
              <h4>${contacts[i].name}</h4>
              <span class="contact-group">${contacts[i].group || "Other"}</span>
            </div>
          </div>

          <!-- Contact Details -->
          <div class="contact-details">

            <div class="contact-detail">
              <i class="fas fa-phone"></i>
              <span>${contacts[i].phone}</span>
            </div>

            <div class="contact-detail">
              <i class="fas fa-envelope"></i>
              <span>${contacts[i].email || "No email added"}</span>
            </div>

            <div class="contact-detail">
              <i class="fas fa-map-marker-alt"></i>
              <span>${contacts[i].address || "No address added"}</span>
            </div>

          </div>

          <!-- Tags -->
          <div class="contact-tags">
            ${
              contacts[i].group
                ? `<span class="tag other">${contacts[i].group}</span>`
                : ""
            }

            ${
              contacts[i].emergency
                ? `<span class="tag emergency">
                     <i class="fas fa-heartbeat"></i> Emergency
                   </span>`
                : ""
            }
          </div>

          <!-- Actions -->
          <div class="contact-actions">

            <a href="tel:${contacts[i].phone}"
               class="contact-action call" title="Call">
              <i class="fas fa-phone"></i>
            </a>

            <a href="mailto:${contacts[i].email}"
               class="contact-action email" title="Email">
              <i class="fas fa-envelope"></i>
            </a>

            <button onclick="toggleFavorite(${contactIndex})"
                    class="contact-action favorite" title="Favorite">
              <i class="${contacts[i].favorite ? "fas" : "far"} fa-star"></i>
            </button>

            <button onclick="toggleEmergency(${contactIndex})"
                    class="contact-action emergency ${contacts[i].emergency ? "active" : ""}"
                    title="Emergency">
              <i class="${contacts[i].emergency ? "fas" : "far"} fa-heart"></i>
            </button>

            <button onclick="setDataToInputs(${contactIndex})"
                    class="contact-action" title="Edit">
              <i class="fas fa-edit"></i>
            </button>

            <button onclick="deleteContact(${contactIndex})"
                    class="contact-action delete" title="Delete">
              <i class="fas fa-trash"></i>
            </button>

          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("rowData").innerHTML = box;
}

updateDashboard();
updateSidebar();
saveContactButton.addEventListener("click", addContact);
updateContactButton.addEventListener("click", updateContact);

// RESET
function resetAllInputs() {
  imageInput.value = "";
  fullNameInput.value = "";
  phoneNumberInput.value = "";
  emailAddressInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";
  isFavoriteInput.checked = false;
  isEmergencyInput.checked = false;
}
displayData(contactsList);
// DELETE
function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete(index)? This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contactsList.splice(index, 1);
      localStorage.setItem("contactsList", JSON.stringify(contactsList));
      displayData(contactsList);
      Swal.fire({
        title: "Deleted!",
        text: "Your contact has been deleted.",
        icon: "success",
      });
    }
  });
  updateDashboard();
  updateSidebar();
}
// SEARCH
function search() {
  var searchValue = searchInput.value;
  var filteredContacts = [];
  for (var i = 0; i < contactsList.length; i++) {
    if (
      contactsList[i].name.toLowerCase().includes(searchValue.toLowerCase()) ||
      contactsList[i].phone.toLowerCase().includes(searchValue.toLowerCase()) ||
      contactsList[i].email.toLowerCase().includes(searchValue.toLowerCase())
    ) {
      contactsList[i].oldindex = i;
      filteredContacts.push(contactsList[i]);
    }
  }
  displayData(filteredContacts);
}
searchInput.addEventListener("input", search);

// UPDATE
var updateIndex = 0;

function setDataToInputs(index) {
  updateIndex = index;

  fullNameInput.value = contactsList[index].name;
  phoneNumberInput.value = contactsList[index].phone;
  emailAddressInput.value = contactsList[index].email;
  addressInput.value = contactsList[index].address;
  groupInput.value = contactsList[index].group;
  notesInput.value = contactsList[index].notes;
  isFavoriteInput.checked = contactsList[index].favorite;
  isEmergencyInput.checked = contactsList[index].emergency;

  saveContactButton.classList.add("d-none");
  updateContactButton.classList.remove("d-none");

  // Open Modal
  var modalElement = document.getElementById("addContactModal");
  var modal = bootstrap.Modal.getOrCreateInstance(modalElement);
  modal.show();
}

function updateContact() {
  if (validateForm() == false) {
    return;
  }
  contactsList[updateIndex].name = fullNameInput.value;
  contactsList[updateIndex].phone = phoneNumberInput.value;
  contactsList[updateIndex].email = emailAddressInput.value;
  contactsList[updateIndex].address = addressInput.value;
  contactsList[updateIndex].group = groupInput.value;
  contactsList[updateIndex].notes = notesInput.value;
  contactsList[updateIndex].favorite = isFavoriteInput.checked;
  contactsList[updateIndex].emergency = isEmergencyInput.checked;

  if (imageInput.files.length > 0) {
    contactsList[updateIndex].image = imageInput.files[0].name;
  }

  localStorage.setItem("contactsList", JSON.stringify(contactsList));

  displayData(contactsList);
  updateDashboard();
  updateSidebar();

  resetAllInputs();

  saveContactButton.classList.remove("d-none");
  updateContactButton.classList.add("d-none");

  // Close Modal
  var modalElement = document.getElementById("addContactModal");
  var modal = bootstrap.Modal.getOrCreateInstance(modalElement);
  modal.hide();

  Swal.fire({
    title: "Updated!",
    text: "Contact updated successfully",
    icon: "success",
    timer: 2000,
    showConfirmButton: false,
  });
}

function toggleFavorite(index) {
  contactsList[index].favorite = !contactsList[index].favorite;

  localStorage.setItem("contactsList", JSON.stringify(contactsList));

  displayData(contactsList);
  updateDashboard();
  updateSidebar();
}
function toggleEmergency(index) {
  contactsList[index].emergency = !contactsList[index].emergency;

  localStorage.setItem("contactsList", JSON.stringify(contactsList));

  displayData(contactsList);
  updateDashboard();
  updateSidebar();
}

function updateDashboard() {
  var total = contactsList.length;
  var favorites = 0;
  var emergency = 0;
  for (var i = 0; i < contactsList.length; i++) {
    if (contactsList[i].favorite == true) {
      favorites++;
    }
    if (contactsList[i].emergency == true) {
      emergency++;
    }
  }
  totalContacts.innerHTML = total;
  favoritesCount.innerHTML = favorites;
  emergencyCount.innerHTML = emergency;
}

function updateSidebar() {
  var favoritesBox = "";
  var emergencyBox = "";
  for (var i = 0; i < contactsList.length; i++) {
    // favorites
    if (contactsList[i].favorite == true) {
      favoritesBox += `  <div class="sidebar-contact-card">
                  <div class="sidebar-contact-avatar" style="background: #3b82f6">
                      ${contactsList[i].name.charAt(0).toUpperCase()}
                  </div>
                  <div class="sidebar-contact-info">
                    <h5>${contactsList[i].name}</h5>
                    <p>${contactsList[i].phone}</p>
                  </div>
                  <a href="tel:${contactsList[i].phone}"
   class="sidebar-call-btn text-decoration-none d-inline-flex">
  <i class="fas fa-phone"></i>
</a>
                </div>`;
    }
    if (contactsList[i].emergency == true) {
      emergencyBox += `  <div class="sidebar-contact-card">
          <div class="sidebar-contact-avatar" style="background: red">
            ${contactsList[i].name.charAt(0).toUpperCase()}
          </div>

          <div class="sidebar-contact-info">
            <h5>${contactsList[i].name}</h5>
            <p>${contactsList[i].phone}</p>
          </div>

          <button class="sidebar-call-btn">
            <i class="fas fa-phone"></i>
          </button>
        </div>`;
    }
  }
  favoritesList.innerHTML = favoritesBox;
  emergencyList.innerHTML = emergencyBox;
}
function validateForm() {
  var nameRegex = /^[a-zA-Z ]{2,}$/;
  var phoneRegex = /^01[0125][0-9]{8}$/;

  if (!nameRegex.test(fullNameInput.value.trim())) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Please enter a valid name",
    });
    return false;
  }

  if (!phoneRegex.test(phoneNumberInput.value.trim())) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number",
    });
    return false;
  }

  return true;
}
