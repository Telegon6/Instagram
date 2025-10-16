const feedEl = document.getElementById("feed");
const userNameEl = document.getElementById("username");
const nameEl = document.getElementById("name");
const logoutbtn = document.getElementById("logout");

const uploadArea = document.getElementById("uploadArea");
const photoInput = document.getElementById("photoInput");
const imagePreview = document.getElementById("imagePreview");
const previewImg = document.getElementById("previewImg");
const uploadText = document.getElementById("uploadText");

const users = JSON.parse(localStorage.getItem("users"));
const user = JSON.parse(localStorage.getItem("singleUser"));

let checkContent = false;

function displayFeed() {
    users.forEach(element => {
        if (!element.imageData) {
            return;
        }
        feedEl.innerHTML += `
            <article class="bg-white border border-gray-300 mb-6">
                <div class="flex items-center px-4 py-3">
                    <div class="w-8 h-8 bg-gray-300 rounded-full mr-3"></div>
                    <div>
                        <p class="font-semibold text-sm">${element.firstName}_${element.lastName}</p>
                        <p class="text-gray-500 text-xs">2 hours ago</p>
                    </div>
                </div>
                <img src="${element.imageData}" class="w-full aspect-square object-cover">
                <div class="px-4 py-3">
                    <div class="flex space-x-4 mb-3">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                        </svg>
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
                        </svg>
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"></path>
                        </svg>
                    </div>
                    <p class="font-semibold text-sm mb-1">124 likes</p>
                    <p class="text-sm">
                        <span class="font-semibold">${element.firstName}_${element.lastName}</span> 
                        ${element.caption}! 🌅
                    </p>
                    <p class="text-gray-500 text-sm mt-1">View all 12 comments</p>
                </div>
            </article>
        `;
    });
}

function profile() {
    userNameEl.textContent = `${user.email}`;
    nameEl.textContent = `${user.firstName} ${user.lastName}`;
}

uploadArea.addEventListener('input', (e) => {
const file = e.target.value; // Get the selected file
    if (file) {
            previewImg.src = file;
            imagePreview.classList.remove('hidden');
            // uploadText.textContent = "Change photo";
    }});

// photoInput.addEventListener('change', (e) => {
//     const file = e.target.files[0]; // Get the selected file
//     if (file) {
//         console.log("File selected:", file.name); // Just log it for now

//         const reader = new FileReader();
//         reader.onload = (e) => {
//             previewImg.src = e.target.result;
//             imagePreview.classList.remove('hidden');
//             uploadText.textContent = "Change photo";
//         };
//         reader.readAsDataURL(file);
//     }
// });

postForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const caption = captionInput.value || "No caption"; // Use "No caption" if empty
    const imageData = previewImg.src; // Get the image data
    if (!uploadArea.value) {
        return
    }
    
    // Create the HTML for the new post
    const newPostHTML = `
        <article class="bg-white border border-gray-300 mb-6">
            <div class="flex items-center px-4 py-3">
                <div class="w-8 h-8 bg-blue-500 rounded-full mr-3"></div>
                <div>
                    <p class="font-semibold text-sm">${user.firstName}_${user.lastName}</p>
                    <p class="text-gray-500 text-xs">Just now</p>
                </div>
            </div>
            <img src="${imageData}" class="w-full aspect-square object-cover">
            <div class="px-4 py-3">
                <div class="flex space-x-4 mb-3">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                    </svg>
                </div>
                <p class="font-semibold text-sm mb-1">124 likes</p>
                <p class="text-sm">
                    <span class="font-semibold">${user.firstName}_${user.lastName}</span> 
                    ${caption}
                </p>
            </div>
        </article>
    `;
    users.forEach(element => {
        if (!element.imageData) {
            const currentUser = users.find(u => u.email == user.email);
            console.log(currentUser);
            if (currentUser) {
                currentUser.imageData = uploadArea.value;
                currentUser.caption = caption;
                localStorage.setItem("users", JSON.stringify(users));
            }   
            console.log(users);
            
            // Add the new post to the top of the feed
            feedEl.insertAdjacentHTML('afterbegin', newPostHTML);
            
            // Clear the form
            captionInput.value = '';
            uploadArea.value = '';
            previewImg.src = '';
            imagePreview.classList.add('hidden');
            checkContent = true;
        }
    });
    if (checkContent) {
        checkContent = false;
        return;
    }
    users.push({
        caption: caption,
        email: user.email,
        firstName: user.firstName ,
        imageData: uploadArea.value,
        lastName: user.lastName,
        password: user.password
    });
    localStorage.setItem("users", JSON.stringify(users));
    // const currentUser = users.find(u => u.email == user.email);
    // console.log(currentUser);
    // if (currentUser) {
    //     currentUser.imageData = uploadArea.value;
    //     currentUser.caption = caption;
    //     users.unshift(currentUser);
    //     localStorage.setItem("users", JSON.stringify(users));
    // }   
    // console.log(users);
    
    // Add the new post to the top of the feed
    feedEl.insertAdjacentHTML('afterbegin', newPostHTML);
    
    // Clear the form
    captionInput.value = '';
    uploadArea.value = '';
    previewImg.src = '';
    imagePreview.classList.add('hidden');
    // uploadText.textContent = 'Click to upload photo';
});

logoutbtn.addEventListener('click', () => {
    window.location.replace("../pages/login.html");
});

displayFeed();
profile();