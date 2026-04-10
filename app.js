// Utility function to handle status messages
function updateStatus(elementId, message, type = 'normal') {
    const statusEl = document.getElementById(elementId);
    statusEl.innerHTML = message;
    statusEl.className = 'status-message'; // reset classes
    
    if (type === 'error') {
        statusEl.classList.add('status-error');
    } else if (type === 'success') {
        statusEl.classList.add('status-success');
    }
}

// 1. Dog Finder API
const btnGetDog = document.getElementById('btn-get-dog');
const btnCopyDog = document.getElementById('btn-copy-dog');
const dogMedia = document.getElementById('dog-media');
const dogBreed = document.getElementById('dog-breed');
let currentDogUrl = '';

btnGetDog.addEventListener('click', async () => {
    try {
        // Set loading state
        btnGetDog.innerHTML = '<i class="fa-solid fa-spinner spinning"></i> Fetching...';
        btnGetDog.disabled = true;
        btnCopyDog.disabled = true;
        updateStatus('dog-status', 'Fetching dog...');
        
        // Fetch API
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        
        if (!response.ok) throw new Error('Failed to fetch dog image');
        
        const data = await response.json();
        
        if (data.status === "success") {
            currentDogUrl = data.message;
            
            // Extract breed from URL
            // URL format typically: https://images.dog.ceo/breeds/hound-afghan/n02085465_705.jpg
            const urlParts = data.message.split('/');
            const breedPart = urlParts[4]; // Gets the breed folder part
            // Format breed (e.g., hound-afghan -> afghan hound)
            const breedName = breedPart.split('-').reverse().join(' ');
            
            // Update UI
            dogMedia.innerHTML = `<img src="${currentDogUrl}" alt="${breedName} dog">`;
            dogBreed.textContent = breedName;
            
            updateStatus('dog-status', 'Found a good boy!', 'success');
            btnCopyDog.disabled = false;
        } else {
            throw new Error('API returned an error status');
        }
    } catch (error) {
        console.error('Error fetching dog:', error);
        updateStatus('dog-status', `Error: ${error.message}`, 'error');
    } finally {
        // Reset button
        btnGetDog.innerHTML = 'Get Dog';
        btnGetDog.disabled = false;
    }
});

btnCopyDog.addEventListener('click', () => {
    if (currentDogUrl) {
        navigator.clipboard.writeText(currentDogUrl)
            .then(() => {
                const originalText = btnCopyDog.innerHTML;
                btnCopyDog.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
                setTimeout(() => {
                    btnCopyDog.innerHTML = originalText;
                }, 2000);
            })
            .catch(err => {
                console.error('Failed to copy: ', err);
                updateStatus('dog-status', 'Failed to copy URL to clipboard', 'error');
            });
    }
});

// 2. Joke Generator API
const btnGetJoke = document.getElementById('btn-get-joke');
const btnRevealJoke = document.getElementById('btn-reveal-joke');
const jokeSetup = document.getElementById('joke-setup');
const jokePunchline = document.getElementById('joke-punchline');
let currentJoke = null;

btnGetJoke.addEventListener('click', async () => {
    try {
        // Set loading state
        btnGetJoke.innerHTML = '<i class="fa-solid fa-spinner spinning"></i> Fetching...';
        btnGetJoke.disabled = true;
        btnRevealJoke.disabled = true;
        jokePunchline.classList.add('hidden');
        updateStatus('joke-status', 'Finding a joke...');
        
        // Fetch API
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        
        if (!response.ok) throw new Error('Failed to fetch joke');
        
        currentJoke = await response.json();
        
        // Update UI
        jokeSetup.textContent = currentJoke.setup;
        jokePunchline.textContent = currentJoke.punchline;
        
        updateStatus('joke-status', 'Joke loaded.', 'success');
        btnRevealJoke.disabled = false;
        btnGetJoke.innerHTML = 'Next Joke';
        
    } catch (error) {
        console.error('Error fetching joke:', error);
        jokeSetup.textContent = 'Oops, the comedian took a break.';
        updateStatus('joke-status', `Error: ${error.message}`, 'error');
        btnGetJoke.innerHTML = 'Try Again';
    } finally {
        btnGetJoke.disabled = false;
    }
});

btnRevealJoke.addEventListener('click', () => {
    jokePunchline.classList.remove('hidden');
    btnRevealJoke.disabled = true; // Disable after revealing
});

// 3. Random User API
const btnGetUser = document.getElementById('btn-get-user');
const userProfile = document.getElementById('user-profile');
const userPlaceholder = document.getElementById('user-placeholder');

const userAvatar = document.getElementById('user-avatar');
const userName = document.getElementById('user-name');
const userEmail = document.getElementById('user-email');
const userCountry = document.getElementById('user-country');
const userPhone = document.getElementById('user-phone');
const userAge = document.getElementById('user-age');

btnGetUser.addEventListener('click', async () => {
    try {
        // Set loading state
        btnGetUser.innerHTML = '<i class="fa-solid fa-spinner spinning"></i> Loading...';
        btnGetUser.disabled = true;
        updateStatus('user-status', 'Generating random user...');
        
        // Fetch API
        const response = await fetch('https://randomuser.me/api/');
        
        if (!response.ok) throw new Error('Failed to fetch user');
        
        const data = await response.json();
        const user = data.results[0];
        
        // Update UI
        userPlaceholder.classList.add('hidden');
        userProfile.classList.remove('hidden');
        
        userAvatar.src = user.picture.large;
        userName.textContent = `${user.name.first} ${user.name.last}`;
        userEmail.textContent = user.email;
        userCountry.textContent = user.location.country;
        userPhone.textContent = user.phone;
        userAge.textContent = user.dob.age;
        
        updateStatus('user-status', 'Profile generated.', 'success');
    } catch (error) {
        console.error('Error fetching user:', error);
        updateStatus('user-status', `Error: ${error.message}`, 'error');
    } finally {
        btnGetUser.innerHTML = 'Get Another User';
        btnGetUser.disabled = false;
    }
});

// 4. JSONPlaceholder API
const btnGetPost = document.getElementById('btn-get-post');
const postContainer = document.getElementById('post-container');
const postPlaceholder = document.getElementById('post-placeholder');

const postTitle = document.getElementById('post-title');
const postBody = document.getElementById('post-body');
const postId = document.getElementById('post-id');
const postUserId = document.getElementById('post-user-id');

btnGetPost.addEventListener('click', async () => {
    try {
        // Set loading state
        btnGetPost.innerHTML = '<i class="fa-solid fa-spinner spinning"></i> Fetching...';
        btnGetPost.disabled = true;
        updateStatus('post-status', 'Fetching random post...');
        
        // Fetch API - getting a random post from 1 to 100
        const randomPostId = Math.floor(Math.random() * 100) + 1;
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${randomPostId}`);
        
        if (!response.ok) throw new Error('Failed to fetch post');
        
        const post = await response.json();
        
        // Update UI
        postPlaceholder.classList.add('hidden');
        postContainer.classList.remove('hidden');
        
        postTitle.textContent = post.title;
        postBody.textContent = post.body;
        postId.textContent = `#${post.id}`;
        postUserId.textContent = `#${post.userId}`;
        
        updateStatus('post-status', 'Post fetched successfully.', 'success');
    } catch (error) {
        console.error('Error fetching post:', error);
        updateStatus('post-status', `Error: ${error.message}`, 'error');
    } finally {
        btnGetPost.innerHTML = 'Get Random Post';
        btnGetPost.disabled = false;
    }
});
