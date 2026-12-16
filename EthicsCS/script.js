
// Select all tile buttons
const tileButtons = document.querySelectorAll(".tile-title");

// Add a click event to each button
tileButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Find the tile containing the clicked button
        const tile = this.closest(".tile");

        // Toggle the active class
        tile.classList.toggle("active");

        //update screen reader information
        const isExpanded = tile.classList.contains("active");
        this.setAttribute("aria-expanded", isExpanded);
    });

});



const commentsList = document.getElementById("commentsList");
const postButton = document.getElementById("postComment");

// Store comments while the page is open
let comments = [];

// Display all comments
function displayComments() {

    commentsList.replaceChildren();

    comments.forEach((comment, index) => {

        const commentDiv = document.createElement("div");
        commentDiv.className = "comment";

        const author = document.createElement("div");
        author.className = "comment-author";
        author.textContent = comment.author;

        const text = document.createElement("p");
        text.className = "comment-text";
        text.textContent = comment.text;

        const replyButton = document.createElement("button");
        replyButton.className = "reply-button";
        replyButton.textContent = "Reply";

        replyButton.addEventListener("click", () => {
            showReplyForm(commentDiv, index);
        });

        commentDiv.append(author, text, replyButton);

        // Display replies
        const repliesDiv = document.createElement("div");
        repliesDiv.className = "replies";

        comment.replies.forEach(reply => {

            const replyDiv = document.createElement("div");
            replyDiv.className = "comment";

            const replyAuthor = document.createElement("div");
            replyAuthor.className = "comment-author";
            replyAuthor.textContent = reply.author;

            const replyText = document.createElement("p");
            replyText.className = "comment-text";
            replyText.textContent = reply.text;

            replyDiv.append(replyAuthor, replyText);
            repliesDiv.appendChild(replyDiv);

        });

        commentDiv.appendChild(repliesDiv);
        commentsList.appendChild(commentDiv);

    });
}

// Post a new comment
postButton.addEventListener("click", () => {

    const username = document.getElementById("username").value.trim();
    const commentText = document.getElementById("commentInput").value.trim();

    if (username === "" || commentText === "") {
        alert("Please enter your name and a comment.");
        return;
    }

    comments.push({
        author: username,
        text: commentText,
        replies: []
    });

    document.getElementById("commentInput").value = "";

    displayComments();

});

// Create a reply form under a comment
function showReplyForm(parent, commentIndex) {

    // Avoid opening multiple reply forms
    if (parent.querySelector(".reply-form")) {
        return;
    }

    const form = document.createElement("div");
    form.className = "reply-form";

    const nameInput = document.createElement("input");
    nameInput.placeholder = "Your name";
    nameInput.setAttribute("aria-label", "Your name");

    const replyInput = document.createElement("textarea");
    replyInput.placeholder = "Write your reply...";
    replyInput.setAttribute("aria-label", "Write your reply");

    const submitButton = document.createElement("button");
    submitButton.textContent = "Post Reply";

    submitButton.addEventListener("click", () => {

        const name = nameInput.value.trim();
        const replyText = replyInput.value.trim();

        if (name === "" || replyText === "") {
            alert("Please enter your name and reply.");
            return;
        }

        comments[commentIndex].replies.push({
            author: name,
            text: replyText
        });

        displayComments();

    });

    form.append(nameInput, replyInput, submitButton);
    parent.appendChild(form);

}



// Sidebar navigation
const sidebarLinks = document.querySelectorAll(".sidebar a");

const navigationTiles = document.querySelectorAll(".tile");

// Click a sidebar link
sidebarLinks.forEach(link => {

    link.addEventListener("click", function() {

        const targetId = this.getAttribute("href");
        const targetTile = document.querySelector(targetId);

        // Close ALL currently expanded tiles
        navigationTiles.forEach(tile => {
            tile.classList.remove("active");
        });

        // Expand ONLY the selected tile
        if (targetTile) {
            targetTile.classList.add("active");
        }

        // Update the highlighted sidebar tab
        sidebarLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});

// Highlight the tile currently being viewed
const tileObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const tileId = entry.target.id;

            sidebarLinks.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + tileId) {
                    link.classList.add("active");
                }

            });

        }

    });

}, {
    threshold: 0.1
});

// Observe each tile
navigationTiles.forEach(tile => {
    tileObserver.observe(tile);
});
