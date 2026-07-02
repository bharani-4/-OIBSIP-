function convertTemperature(){

    let temp = document.getElementById("temperature").value;
    let unit = document.getElementById("unit").value;

    let error = document.getElementById("error");

    error.innerHTML="";

    if(temp.trim()===""){
        error.innerHTML="Please enter a temperature.";
        return;
    }

    if(isNaN(temp)){
        error.innerHTML="Only numeric values are allowed.";
        return;
    }

    temp = parseFloat(temp);

    let celsius,fahrenheit,kelvin;

    if(unit==="celsius"){

        if(temp < -273.15){
            error.innerHTML="Temperature cannot be below absolute zero (-273.15°C).";
            return;
        }

        celsius=temp;
        fahrenheit=(temp*9/5)+32;
        kelvin=temp+273.15;
    }

    else if(unit==="fahrenheit"){

        if(temp < -459.67){
            error.innerHTML="Temperature cannot be below absolute zero (-459.67°F).";
            return;
        }

        celsius=(temp-32)*5/9;
        fahrenheit=temp;
        kelvin=celsius+273.15;
    }

    else{

        if(temp < 0){
            error.innerHTML="Temperature cannot be below absolute zero (0 K).";
            return;
        }

        celsius=temp-273.15;
        fahrenheit=(celsius*9/5)+32;
        kelvin=temp;
    }

    document.getElementById("celsiusResult").innerHTML =
    "Celsius : "+celsius.toFixed(2)+" °C";

    document.getElementById("fahrenheitResult").innerHTML =
    "Fahrenheit : "+fahrenheit.toFixed(2)+" °F";

    document.getElementById("kelvinResult").innerHTML =
    "Kelvin : "+kelvin.toFixed(2)+" K";
}