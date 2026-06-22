const cameraBtn = document.getElementById("cameraBtn");
const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const preview = document.getElementById("preview");
const uploadImage = document.getElementById("uploadImage");
const scanBtn = document.getElementById("scanBtn");
const backBtn = document.getElementById("backBtn");
const results = document.getElementById("results");

let imageSelected = false;

// CAMERA
cameraBtn.addEventListener("click", async () => {

    try {

        const stream = await navigator.mediaDevices.getUserMedia({
            video:true
        });

        video.srcObject = stream;
        video.style.display = "block";

        setTimeout(() => {

            const ctx = canvas.getContext("2d");

            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            ctx.drawImage(
                video,
                0,
                0,
                canvas.width,
                canvas.height
            );

            preview.src = canvas.toDataURL("image/png");
            preview.style.display = "block";

            stream.getTracks().forEach(track => track.stop());

            video.style.display = "none";

            imageSelected = true;
scanBtn.style.display = "inline-block";
backBtn.style.display = "inline-block";

        },3000);

    }

    catch(err){
        alert("Camera Permission Denied!");
    }

});

// PHOTO UPLOAD

uploadImage.addEventListener("change",(e)=>{

    const file = e.target.files[0];

    if(file){

        const reader = new FileReader();

        reader.onload = function(event){

            preview.src = event.target.result;
            preview.style.display = "block";

            imageSelected = true;
scanBtn.style.display = "inline-block";
backBtn.style.display = "inline-block";
        }

        reader.readAsDataURL(file);
    }

});

// SCAN

scanBtn.addEventListener("click",()=>{

    if(!imageSelected){
        alert("Please select a photo first.");
        return;
    }

    results.innerHTML = `
<h2>💕 Scan Result 💕</h2>
❤️ Love : ${random()}% <br>
🤗 Caring : ${random()}% <br>
😡 Angry Level : ${random()}% <br>
👫 Friendship : ${random()}% <br>
💋 Romantic : ${random()}% <br>
😘 Loyalty : ${random()}% <br>
💍 Future Marriage Chance : ${random()}% <br>
💖 Marriage Type : ${marriageType()} <br><br>

<p style="color:#ff4d88;font-weight:bold;text-align:center;">
✨ Made for My Pookie ❤️ ✨

</p>
`;

});

function random(){
    return Math.floor(Math.random()*41)+60;
}

function marriageType(){

    const types = [
        "Love Marriage ❤️",
        "Arrange Marriage👨‍👩‍👧",
        "Love + Arrange Marriage💕",
        "Complicated Story First😅",
        "Soulmate Marriage💍"
    ];

    return types[Math.floor(Math.random() * types.length)];
}

backBtn.addEventListener("click", () => {

    preview.style.display = "none";

    scanBtn.style.display = "none";

    backBtn.style.display = "none";

    results.innerHTML = "";

    uploadImage.value = "";

    imageSelected = false;
});