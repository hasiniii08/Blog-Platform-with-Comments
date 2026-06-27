let posts = JSON.parse(localStorage.getItem("posts")) || [];

function savePosts() {
    localStorage.setItem("posts", JSON.stringify(posts));
}

function addPost() {
    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    if (title === "" || content === "") {
        alert("Please fill all fields.");
        return;
    }

    const post = {
        id: Date.now(),
        title,
        content,
        comments: []
    };

    posts.unshift(post);
    savePosts();
    displayPosts();

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}

function addComment(postId) {
    const input = document.getElementById(`comment-${postId}`);
    const text = input.value;

    if (text === "") return;

    const post = posts.find(p => p.id === postId);
    post.comments.push(text);

    savePosts();
    displayPosts();
}

function deletePost(postId) {
    posts = posts.filter(post => post.id !== postId);
    savePosts();
    displayPosts();
}

function displayPosts() {
    const container = document.getElementById("postsContainer");
    container.innerHTML = "";

    posts.forEach(post => {
        const div = document.createElement("div");
        div.className = "post";

        let commentsHTML = "";
        post.comments.forEach(comment => {
            commentsHTML += `
                <div class="comment">${comment}</div>
            `;
        });

        div.innerHTML = `
            <h2>${post.title}</h2>
            <p>${post.content}</p>

            <button class="delete-btn"
                onclick="deletePost(${post.id})">
                Delete
            </button>

            <div class="comments">
                <h3>Comments</h3>
                ${commentsHTML}

                <div class="comment-input">
                    <input type="text"
                        id="comment-${post.id}"
                        placeholder="Write a comment...">
                    <button
                        onclick="addComment(${post.id})">
                        Add
                    </button>
                </div>
            </div>
        `;

        container.appendChild(div);
    });
}

displayPosts();