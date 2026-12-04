
let modelURL = "https://teachablemachine.withgoogle.com/models/g6h0NJklV/";

let model;

let picture;

let plastic = 0;
let paper = 0;
let metal = 0;

let history = [];

Webcam.set({
    width: 350,
    height: 300,
    image_format: "png",
    png_quality: 90
});

function start_camera() {

    Webcam.attach("#camera");

}

function stop_camera() {

    Webcam.reset();

}

function loadModel() {

    model = tmImage.load(
        modelURL + "model.json",
        modelURL + "metadata.json"
    );

}

function take_snapshot() {

    Webcam.snap(function(data_uri) {

        picture = new Image();

        picture.src = data_uri;

        document.getElementById("result").innerHTML =
            "<img src='" + data_uri + "' width='200'>";

    });

}

function check() {

    if (picture == null) {

        alert("Please take a snapshot first!");

        return;

    }

    model.then(function(loadedModel) {

        loadedModel.predict(picture).then(function(predictions) {

            let highest = predictions[0];

            for (let i = 1; i < predictions.length; i++) {

                if (predictions[i].probability > highest.probability) {

                    highest = predictions[i];

                }

            }

            let object = highest.className;

            let accuracy = highest.probability * 100;

            document.getElementById("result_object_name").innerHTML =
                "Material: " + object;

            document.getElementById("result_object_accuracy").innerHTML =
                "Confidence: " + accuracy.toFixed(2) + "%";

            document.getElementById("plastic_bin").style.backgroundColor = "#dcedc8";
            document.getElementById("paper_bin").style.backgroundColor = "#bbdefb";
            document.getElementById("metal_bin").style.backgroundColor = "#ffe0b2";

            if (accuracy < 60) {

                object = "Unknown";

            }

            if (object == "Plastic") {

                plastic++;

                document.getElementById("plastic_count").innerHTML = plastic;

                document.getElementById("plastic_bin").style.backgroundColor = "lightgreen";

                document.getElementById("facts").innerHTML =
                    "Plastic bottles can be recycled into new products!";

            }

            else if (object == "Paper") {

                paper++;

                document.getElementById("paper_count").innerHTML = paper;

                document.getElementById("paper_bin").style.backgroundColor = "lightgreen";

                document.getElementById("facts").innerHTML =
                    "Recycling paper helps save trees and water!";

            }

            else if (object == "Metal") {

                metal++;

                document.getElementById("metal_count").innerHTML = metal;

                document.getElementById("metal_bin").style.backgroundColor = "lightgreen";

                document.getElementById("facts").innerHTML =
                    "Aluminium cans can be recycled repeatedly!";

            }

            else {

                document.getElementById("facts").innerHTML =
                    "This item is not recognized. Please try another item!";

            }

            history.unshift(object);

            if (history.length > 5) {

                history.pop();

            }

            document.getElementById("history").innerHTML =
                history.join("<br>");

        });

    });

}

loadModel();
