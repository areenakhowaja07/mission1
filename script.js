// ================= ELEMENTS =================
let number = 3;

const count = document.getElementById("count");

const loading = document.getElementById("loading");
const birthdayPage = document.getElementById("birthdayPage");
const cratePage = document.getElementById("cratePage");
const pickPage = document.getElementById("pickPage");

const story1Page = document.getElementById("story1Page");
const story2Page = document.getElementById("story2Page");
const story3Page = document.getElementById("story3Page");

const envelopePage = document.getElementById("envelopePage");
const letterPage = document.getElementById("letterPage");

const cakePage = document.getElementById("cakePage");

const startBtn = document.getElementById("startBtn");
const openCrate = document.getElementById("openCrate");

const crate1 = document.getElementById("crate1");
const crate2 = document.getElementById("crate2");
const crate3 = document.getElementById("crate3");

const story1Next = document.getElementById("story1Next");
const story2Next = document.getElementById("story2Next");
const story3Next = document.getElementById("story3Next");

const envelope = document.getElementById("envelope");

const wishNext = document.getElementById("wishNext");

const blowBtn = document.getElementById("blowBtn");
const blessingText = document.getElementById("duaBox");
const nextBtn = document.getElementById("cakeNext");

const confetti = document.getElementById("confetti");

const reviewPage = document.getElementById("reviewPage");
const cakeNext = document.getElementById("cakeNext");

const music = document.getElementById("bgMusic");
// ================= COUNTDOWN =================
const timer = setInterval(() => {
    number--;
    if (number > 0) {
        count.textContent = number;
    } else {
        clearInterval(timer);
        count.textContent = "✔";
        setTimeout(() => {
            loading.style.display = "none";
            birthdayPage.style.display = "flex";
        }, 1000);
    }
}, 1000);
// ================= START =================
startBtn.onclick = () => {
    if (music) {
        music.volume = 0.5;
        music.play().catch(() => {});
    }
    birthdayPage.style.display = "none";
    cratePage.style.display = "flex";
};
// ================= BIG CRATE =================
openCrate.onclick = () => {
    cratePage.style.display = "none";
    pickPage.style.display = "flex";
};
// ================= CRATE 1 =================
crate1.onclick = () => {
    pickPage.style.display = "none";
    story1Page.style.display = "flex";
};
story1Next.onclick = () => {
    story1Page.style.display = "none";
    pickPage.style.display = "flex";

    crate1.style.opacity = "0.4";
    crate1.style.pointerEvents = "none";
};
// ================= CRATE 2 =================
crate2.onclick = () => {
    pickPage.style.display = "none";
    story2Page.style.display = "flex";
};
story2Next.onclick = () => {
    story2Page.style.display = "none";
    pickPage.style.display = "flex";

    crate2.style.opacity = "0.4";
    crate2.style.pointerEvents = "none";
};
// ================= CRATE 3 =================
crate3.onclick = () => {
    pickPage.style.display = "none";
    story3Page.style.display = "flex";
};
story3Next.onclick = () => {
    story3Page.style.display = "none";

    crate3.style.opacity = "0.4";
    crate3.style.pointerEvents = "none";

    envelopePage.style.display = "flex";
};
// ================= OPEN ENVELOPE =================
envelope.onclick = () => {
    envelope.classList.add("open");
    setTimeout(() => {
        envelopePage.style.display = "none";
        letterPage.style.display = "flex";
    }, 900);
};
// Show button after reading the full letter
const letterText = document.getElementById("letterText");
letterText.addEventListener("scroll", function () {
    if (this.scrollTop + this.clientHeight >= this.scrollHeight - 5) {
        wishNext.style.display = "inline-block";
    }
});
wishNext.onclick = () => {
    letterPage.style.display = "none";
    cakePage.style.display = "flex";
};
// ================= BLOW CANDLES =================
blowBtn.onclick = () => {
    // Blow all candle flames
    document.querySelectorAll(".flame").forEach((flame) => {
        flame.style.opacity = "0";
    });
    // Show confetti
    confetti.style.display = "block";
    // Show dua and next button after 2.5 sec
    setTimeout(() => {
        blessingText.style.display = "block";
        nextBtn.style.display = "inline-block";
    }, 2500);
};
// ================= REVIEW PAGE =================

cakeNext.onclick = () => {

    cakePage.style.display = "none";

    reviewPage.style.display = "flex";

};
// ================= SEND REVIEW =================

function sendReview(review){

    if(review.trim()===""){

        review = document.getElementById("customReview").value;

    }

    if(review.trim()===""){

        alert("Please write your review ❤️");
        return;

    }

    emailjs.send(
        "service_cvsqcks",
        "template_6jm9anp",
        {
            name: "Ali ❤️",
            message: review
        }
    )
    .then(function(){

        reviewPage.innerHTML = `

        <div class="reviewBox">

            <h1>❤️ MISSION COMPLETE ❤️</h1>

            <p class="reviewText">

                Your Review:

                <br><br>

                <b>${review}</b>

                <br><br>

                Thank you Husband Jeeeee. 🥹❤️

                <br><br>

                I Love You Byeee ❤️

            </p>

        </div>

        `;

    })
    .catch(function(error){

        alert("Review couldn't be sent 😢");

        console.log(error);

    });

}