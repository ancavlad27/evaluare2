
document.addEventListener("DOMContentLoaded", () => {

    
    const zonaMonitorizare = document.querySelector('#monitorizare-resurse .imagini-monitorizare');


    const imagini = zonaMonitorizare.querySelectorAll('.res-img');
    const numarImagini = imagini.length;

    let indexCurent = 0;    
    const delay = 3000;      
    let interval = null;     
    let ruleaza = false;     

    function ascundeToate() {
        imagini.forEach(img => img.style.display = "none");
    }
    function afiseazaImagine(index) {
        ascundeToate();
        imagini[index].style.display = "block";
    }
    function ruleazaSlideshow() {
        indexCurent = (indexCurent + 1) % numarImagini;
        afiseazaImagine(indexCurent);
    }
    zonaMonitorizare.addEventListener("dblclick", () => {

        if (ruleaza) {
            clearInterval(interval);
            ruleaza = false;
            zonaMonitorizare.style.border = "2px dashed #ccc";
            afiseazaImagine(0);      

        } else {
            // PORNIRE
            ruleaza = true;
            zonaMonitorizare.style.border = "2px solid #28a745";
            afiseazaImagine(indexCurent);

            interval = setInterval(ruleazaSlideshow, delay);
        }

    });
    afiseazaImagine(0);

});
