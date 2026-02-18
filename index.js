const reviewText = document.getElementById('reviewText');
const readMoreBtn = document.getElementById('readMore');
let isExpanded = false;

const testimonials = [
    {
        name: "Madison Sullivan",
        photo: "https://images.unsplash.com/photo-1615349807043-d1d0c1f61504?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        text: "Okay so I'm literally obsessed and need to tell everyone about this! Like, when I first saw it online I was into it, but in person? It's giving everything I wanted and more. The quality is actually insane you can tell they didn't cut any corners. It's been in my space for like two weeks now and I still catch myself just staring at it. My friends have been asking nonstop where I got it, and honestly it's become such a vibe in my room. The way it ties everything together is chef's kiss. I was lowkey nervous about spending this much, but it's so worth it. Already planning what else I'm gonna get because the quality is just that good! 😍✨",
        star: "⭐⭐⭐⭐⭐"
    },
    {
        name: "Yuki Tanaka",
        photo: "https://images.unsplash.com/photo-1586605727662-351fdccd6bf9?q=80&w=677&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        text: "This is so kawaii and beautiful! I'm really happy with this purchase ne~ The quality is amazing and it matches perfectly with my room's aesthetic. When my friends came over, everyone was like 'sugoi!' and asking where I bought it. The design is so elegant and refined, exactly the kind of sophisticated style I was looking for. The craftsmanship is really detailed and you can feel the quality when you see it in person. It completely elevated my space and now everything feels more cohesive. Definitely worth it! I'm already thinking about what to get next! 💕✨",
        star: "⭐⭐⭐⭐⭐"
    },
    {
        name: "Jake Rodriguez",
        photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        text: "Dude, I'm not even exaggerating - this is straight up one of the best purchases I've made this year. The design is clean AF and the quality? Chef's kiss. It's giving exactly what I wanted for my room and honestly elevated the whole vibe. My roommates were hating at first but now they're all asking about it lol. The attention to detail is crazy good and it photographs so well too. If you're on the fence about getting this, just do it bro. You won't regret it, trust! 💪✨",
        star: "⭐⭐⭐⭐"
    },
];

const imgEl = document.querySelector("img");
const textEl = document.querySelector(".text");
const usernameEl = document.querySelector(".username");
const starEl = document.querySelector(".stars");

let idx = 0;

updateTestimonial();

function updateTestimonial(){
    const{name, photo, text, star} = testimonials[idx];
    imgEl.src = photo;
    textEl.innerText = text;
    usernameEl.innerText = name;
    starEl.innerText = star;
    idx++;

    if(idx === testimonials.length){
        idx = 0;
    }
    setTimeout(() => {
        updateTestimonial();
    }, 5000);
}
// Set initial truncated state
reviewText.classList.add('truncated');

// Function untuk toggle expand/collapse
function toggleText() {
    if (!isExpanded) {
        reviewText.classList.remove('truncated');
        readMoreBtn.textContent = 'Lebih sedikit';
        isExpanded = true;
    } else {
        reviewText.classList.add('truncated');
        readMoreBtn.textContent = 'Selengkapnya...';
        isExpanded = false;
    }
}

// Event listener untuk tombol "Selengkapnya"
readMoreBtn.addEventListener('click', toggleText);

// Event listener untuk text (klik text juga bisa expand/collapse)
reviewText.addEventListener('click', toggleText);