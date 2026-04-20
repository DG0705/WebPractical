from flask import Flask, render_template, request
import requests

app = Flask(__name__)

API_KEY = "72c30ea95347eff3ca395615cea0c7fc"  # Replace with your API key

@app.route("/", methods=["GET", "POST"])
def home():
    weather = None

    if request.method == "POST":
        city = request.form["city"]
        url = f"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"
        response = requests.get(url)
        data = response.json()

        if data["cod"] == 200:
            weather = {
                "city": city,
                "temperature": data["main"]["temp"],
                "description": data["weather"][0]["description"],
                "humidity": data["main"]["humidity"],
                "icon": data["weather"][0]["icon"]
            }
        else:
            weather = {"error": data.get("message", "City not found")}

    return render_template("index.html", weather=weather)

if __name__ == "__main__":
    app.run(debug=True)
    
    
    
    