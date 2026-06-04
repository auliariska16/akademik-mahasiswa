const form = document.getElementById("formMahasiswa");

form.addEventListener("submit", async function(e){

    e.preventDefault();

    const data = {
        nama: document.getElementById("nama").value,
        nim: document.getElementById("nim").value,
        jurusan: document.getElementById("jurusan").value
    };

    try{

        const response = await fetch(
            "http://127.0.0.1:8000/mahasiswa",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify(data)
            }
        );

        const result = await response.json();

        document.getElementById("hasil").innerHTML =
            "✅ Data berhasil disimpan";

        console.log(result);

        form.reset();

    }catch(error){

        document.getElementById("hasil").innerHTML =
            "❌ Gagal mengirim data";

        console.error(error);

    }

});