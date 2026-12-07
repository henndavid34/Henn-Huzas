const db = supabase.createClient(
    "https://sberrilzhehyzhwqotrf.supabase.co",
    "sb_publishable_V1sieqhUW5Y5Kt3-GxXMig_Idaczg3c"
);
const buttons = document.querySelectorAll(".button");
const submit = document.querySelector("#submit");
const message = document.querySelector("#message");

let selectedName = null;

buttons.forEach(button => {
    button.addEventListener("click", () => {
        buttons.forEach(btn => {
            btn.classList.remove("selected");
        });

        button.classList.add("selected");
        selectedName = button.textContent;
        submit.disabled = false;
    });
});

submit.addEventListener("click", async () => {
    const code = new URLSearchParams(window.location.hash.slice(1)).get("code");

    if (!selectedName || !code) {
        alert("Hiányzó hozzáférési kód vagy nincs kiválasztott név!");
        return;
    }

    submit.disabled = true;

    const { data, error } = await db.rpc("submit_vote", {
        chosen_name: selectedName,
        access_code: code
    });

    if (error || !data) {
        alert("Érvénytelen vagy már felhasznált kód.");
        submit.disabled = false;
        return;
    }

    document.body.innerHTML = '<h1 class="title">Sikeres beküldés! 🎄</h1>';
});