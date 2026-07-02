const steps = document.querySelectorAll(".form-step");
const progress = document.querySelector(".progress-bar");
const stepText = document.querySelector(".step-text");

let currentStep = 0;

function showStep(index){

    steps.forEach(step=>{
        step.classList.remove("active");
    });

    steps[index].classList.add("active");

    const percent = ((index + 1) / steps.length) * 100;

    progress.style.width = percent + "%";

    stepText.textContent = `Passo ${index + 1} de ${steps.length}`;
}

function preencherResumo(){

    document.getElementById("rNome").textContent =
        document.getElementById("nome").value;

    document.getElementById("rEmail").textContent =
        document.getElementById("email").value;

    document.getElementById("rTelemovel").textContent =
        document.getElementById("telefone").value;

    document.getElementById("rMorada").textContent =
        document.getElementById("morada").value;

    document.getElementById("rCodigo").textContent =
        document.getElementById("codigo").value;

    document.getElementById("rLocalidade").textContent =
        document.getElementById("localidade").value;

    document.getElementById("rSituacao").textContent =
        document.getElementById("situacao").value;

    document.getElementById("rEscolaridade").textContent =
        document.getElementById("escolaridade").value;

    document.getElementById("rCurso").textContent =
        document.getElementById("curso").value;
}


// BOTÃO SEGUINTE
document.querySelectorAll(".next-btn").forEach(button=>{

    button.addEventListener("click",()=>{

        const inputs = steps[currentStep].querySelectorAll(
            "input, select, textarea"
        );

        let valido = true;

        inputs.forEach(input=>{

            if(input.hasAttribute("required")){

                if(!input.checkValidity()){

                    input.reportValidity();

                    valido = false;

                }

            }

        });

        if(!valido) return;

        if(currentStep < steps.length - 1){

            currentStep++;

            // Se chegou ao último passo, atualiza o resumo
            if(currentStep === steps.length - 1){

                preencherResumo();

            }

            showStep(currentStep);

        }

    });

});


// BOTÃO ANTERIOR
document.querySelectorAll(".prev-btn").forEach(button=>{

    button.addEventListener("click",()=>{

        if(currentStep > 0){

            currentStep--;

            showStep(currentStep);

        }

    });

});

showStep(0);