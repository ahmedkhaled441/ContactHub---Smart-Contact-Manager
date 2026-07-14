var contactNameInput = document.getElementById("fullName");
var contactNumberInput = document.getElementById("phoneNumber");
var contactEmailInput = document.getElementById("emailAddress");
var contactAddressInput = document.getElementById("Address");
var contactGroupInput = document.getElementById("Group");
var contactNotesInput = document.getElementById("Notes");
var contactImageInput = document.getElementById("change-photo");
var contactFavInput = document.getElementById("fav");
var contactEmargInput = document.getElementById("emarg");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searcInput");
const contactsContainer = document.getElementById("contacts");
const favoriteContainer = document.getElementById("favorite");
const emergencyContainer = document.getElementById("emarj");
const totalCount = document.getElementById("total");
const favoriteCount = document.getElementById("favorite-count");
const emergencyCount = document.getElementById("Emar-count");
let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
let currentIndex = -1;
let imageBase64 = "images/contact-image.jpg";

const regex = {
    fullName: /^[A-Za-z\s]{3,20}$/,
    phoneNumber: /^01[0125][0-9]{8}$/,
    emailAddress: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/,
    Address: /^[A-Za-z0-9\u0600-\u06FF\s,.-]{5,50}$/
};

function saveContacts() {
    localStorage.setItem("contacts", JSON.stringify(contacts));
}

function refresh() {
    saveContacts();
    displayContacts();
    updateCounters();
}

contactImageInput.addEventListener("change", function () {
    if (!this.files.length) return;
    const reader = new FileReader();
    reader.onload = function () {
        imageBase64 = reader.result;
    };
    reader.readAsDataURL(this.files[0]);
});

function validate(input) {
    if (input.id == "emailAddress" && input.value == "") {
        input.classList.remove("is-valid", "is-invalid");
        return true;
    }
    if (input.id == "Address" && input.value == "") {
        input.classList.remove("is-valid", "is-invalid");
        return true;
    }
    if (regex[input.id] && regex[input.id].test(input.value)) {
        input.classList.add("is-valid");
        input.classList.remove("is-invalid");
        return true;
    }
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    return false;
}

contactNameInput.addEventListener("input", function () {
    validate(this);
});
contactNumberInput.addEventListener("input", function () {
    validate(this);
});
contactEmailInput.addEventListener("input", function () {
    validate(this);
});
contactAddressInput.addEventListener("input", function () {
    validate(this);
});

function getContactData() {
    return {
        name: contactNameInput.value.trim(),
        phone: contactNumberInput.value.trim(),
        email: contactEmailInput.value.trim(),
        address: contactAddressInput.value.trim(),
        group: contactGroupInput.value,
        notes: contactNotesInput.value.trim(),
        image: imageBase64,
        favorite: contactFavInput.checked,
        emergency: contactEmargInput.checked
    };
}
addBtn.addEventListener("click", function () {
    if (!validate(contactNameInput) || !validate(contactNumberInput)) {
        Swal.fire({
            icon: "error",
            title: "Invalid Data",
            text: "Please enter valid information."
        });
        return;
    }
    const contact = getContactData();
    if (currentIndex === -1) {
        contacts.push(contact);
        Swal.fire({
            icon: "success",
            title: "Contact Added",
            timer: 1200,
            showConfirmButton: false
        });
    } else {
        contacts[currentIndex] = contact;
        currentIndex = -1;
        addBtn.innerHTML =
            `<i class="fa-solid fa-check pe-4"></i>Save Contact`;
        document.getElementById("staticBackdropLabel").innerHTML =
            "Add New Contact";
        Swal.fire({
            icon: "success",
            title: "Contact Updated",
            timer: 1200,
            showConfirmButton: false
        });
    }
    clearInputs();
    refresh();
});

function contactCard(contact, index) {
    return `
    
    <div class="contact-card col-12 col-sm-6 p-2">
        <div class="inner p-3 shadow rounded-4">
            <div>
                <div class="d-flex gap-3 align-items-start">
                    <img src="${contact.image}"
                         class="rounded-4"
                         style="width:80px;height:80px;object-fit:cover;">
                    <div>
                        <h3 class="fs-5 mb-1">${contact.name}</h3>
                        <div class="d-flex align-items-center gap-2">
                            <div class="bg-primary bg-opacity-10 py-1 px-2 rounded-3">
                                <i class="fa-solid fa-phone text-primary small"></i>
                            </div>
                            <span class="text-secondary fw-medium">
                                ${contact.phone}
                            </span>
                        </div>
                    </div>
                </div>
                <div class="pt-2 d-flex align-items-center gap-2">
                    <div class="bg-main p-1 px-2 rounded-2">
                        <i class="fa-solid fa-envelope text-purple small"></i>
                    </div>
                    <span class="text-secondary">
                        ${contact.email || "------"}
                    </span>
                </div>
                <div class="pt-2 d-flex align-items-center gap-2">
                    <div class="bg-success bg-opacity-10 p-1 px-2 rounded-2">
                        <i class="fa-solid fa-location-dot text-success small"></i>
                    </div>
                    <span class="text-secondary">
                        ${contact.address || "------"}
                    </span>
                </div>
                <div class="py-3">
                    <div class="bg-main p-1 px-2 rounded-2 fit-content">
                        <span class="small text-purple">
                            ${contact.group}
                        </span>
                    </div>
                </div>
            </div>
            <div class="border-top pt-3">
                <div class="d-flex justify-content-between align-items-center">
                    <div class="d-flex gap-3">
                        <a href="tel:${contact.phone}"
                           class="bg-success bg-opacity-10 py-1 px-2 rounded-2 text-success">
                            <i class="fa-solid fa-phone"></i>
                        </a>
                        <a href="mailto:${contact.email}"
                           class="bg-main py-1 px-2 rounded-2 text-purple">
                            <i class="fa-solid fa-envelope"></i>
                        </a>
                    </div>
                    <div class="d-flex gap-3">
                        <button onclick="toggleFavorite(${index})"
                                class="border-0 bg-transparent">
                            <i class="${contact.favorite ? "fa-solid text-warning" : "fa-regular text-secondary"} fa-star"></i>
                        </button>
                        <button onclick="toggleEmergency(${index})"
                                class="border-0 bg-transparent">
                            <i class="${contact.emergency ? "fa-solid text-danger" : "fa-regular text-secondary"} fa-heart"></i>
                        </button>
                        <button onclick="editContact(${index})"
                                class="border-0 bg-transparent">
                            <i class="fa-solid fa-pen text-secondary"></i>
                        </button>
                        <button onclick="deleteContact(${index})"
                                class="border-0 bg-transparent">
                            <i class="fa-solid fa-trash text-danger"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;
}
function displayContacts() {
    let cartona = "";
    for (let i = 0; i < contacts.length; i++) {
        cartona += contactCard(contacts[i], i);
    }
    contactsContainer.innerHTML = cartona;
    displayFavorites();
    displayEmergency();
    updateCounters();
}

function editContact(index) {
    currentIndex = index;
    contactNameInput.value = contacts[index].name;
    contactNumberInput.value = contacts[index].phone;
    contactEmailInput.value = contacts[index].email;
    contactAddressInput.value = contacts[index].address;
    contactGroupInput.value = contacts[index].group;
    contactNotesInput.value = contacts[index].notes;
    contactFavInput.checked = contacts[index].favorite;
    contactEmargInput.checked = contacts[index].emergency;
    imageBase64 = contacts[index].image;
    document.getElementById("staticBackdropLabel").innerHTML = "Update Contact";
    addBtn.innerHTML =
        `<i class="fa-solid fa-check pe-4"></i>Update Contact`;
    const modal = new bootstrap.Modal(
        document.getElementById("staticBackdrop")
    );
    modal.show();
}
function deleteContact(index) {
    Swal.fire({
        title: "Delete Contact?",
        text: "Are you sure you want to delete this contact?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Delete"
    }).then((result) => {
        if (result.isConfirmed) {
            contacts.splice(index, 1);
            refresh();
            Swal.fire({
                icon: "success",
                title: "Deleted Successfully",
                timer: 1200,
                showConfirmButton: false
            });
        }
    });
}

function clearInputs() {
    contactNameInput.value = "";
    contactNumberInput.value = "";
    contactEmailInput.value = "";
    contactAddressInput.value = "";
    contactGroupInput.selectedIndex = 0;
    contactNotesInput.value = "";
    contactFavInput.checked = false;
    contactEmargInput.checked = false;
    imageBase64 = "images/contact-image.jpg";
    currentIndex = -1;
    addBtn.innerHTML =
        `<i class="fa-solid fa-check pe-4"></i>Save Contact`;
    document.getElementById("staticBackdropLabel").innerHTML =
        "Add New Contact";
    const inputs = document.querySelectorAll(".form-control");
    for (let i = 0; i < inputs.length; i++) {
        inputs[i].classList.remove("is-valid");
        inputs[i].classList.remove("is-invalid");
    }
}

function toggleFavorite(index) {
    contacts[index].favorite = !contacts[index].favorite;
    refresh();
}

function toggleEmergency(index) {
    contacts[index].emergency = !contacts[index].emergency;
    refresh();
}
function displayFavorites() {
    let cartona = "";
    for (let i = 0; i < contacts.length; i++) {
        if (contacts[i].favorite) {
            cartona += `
            
            <div class="p-2 col-6 col-xl-12">
                <div class="contact p-2 d-flex align-items-center justify-content-between gap-2 rounded-3">
                    <img src="${contacts[i].image}"
                         class="rounded-2"
                         style="width:55px;height:55px;object-fit:cover;">
                    <div class="contact-info me-auto">
                        <h6 class="small fw-bold m-0">
                            ${contacts[i].name}
                        </h6>
                        <p class="text-secondary m-0">
                            ${contacts[i].phone}
                        </p>
                    </div>
                    <a href="tel:${contacts[i].phone}"
                       class="call-bg bg-success bg-opacity-25 rounded-2 d-flex align-items-center justify-content-center text-success"
                       style="width:35px;height:35px;">
                        <i class="fa-solid fa-phone"></i>
                    </a>
                </div>
            </div>
            `;
        }
    }
    favoriteContainer.innerHTML = cartona;
}

function displayEmergency() {
    let cartona = "";
    for (let i = 0; i < contacts.length; i++) {
        if (contacts[i].emergency) {
            cartona += `
            
            <div class="p-2 col-6 col-xl-12">
                <div class="contact p-2 d-flex align-items-center justify-content-between gap-2 rounded-3">
                    <img src="${contacts[i].image}"
                         class="rounded-2"
                         style="width:55px;height:55px;object-fit:cover;">
                    <div class="contact-info me-auto">
                        <h6 class="small fw-bold m-0">
                            ${contacts[i].name}
                        </h6>
                        <p class="text-secondary m-0">
                            ${contacts[i].phone}
                        </p>
                    </div>
                    <a href="tel:${contacts[i].phone}"
                       class="call-bg bg-danger bg-opacity-25 rounded-2 d-flex align-items-center justify-content-center text-danger"
                       style="width:35px;height:35px;">
                        <i class="fa-solid fa-phone"></i>
                    </a>
                </div>
            </div>
            `;
        }
    }
    emergencyContainer.innerHTML = cartona;
}

function updateCounters() {
    totalCount.innerHTML = contacts.length;
    let favCount = 0;
    let emCount = 0;
    for (let i = 0; i < contacts.length; i++) {
        if (contacts[i].favorite) {
            favCount++;
        }
        if (contacts[i].emergency) {
            emCount++;
        }
    }
    favoriteCount.innerHTML = favCount;
    emergencyCount.innerHTML = emCount;
}
searchInput.addEventListener("keyup", function () {
    let searchValue = this.value.toLowerCase().trim();
    let cartona = "";
    for (let i = 0; i < contacts.length; i++) {
        let name = contacts[i].name.toLowerCase();
        let phone = contacts[i].phone;
        let email = (contacts[i].email || "").toLowerCase();
        if (
            name.includes(searchValue) ||
            phone.includes(searchValue) ||
            email.includes(searchValue)
        ) {
            cartona += contactCard(contacts[i], i);
        }
    }
    contactsContainer.innerHTML = cartona;
});
displayContacts();
updateCounters();
