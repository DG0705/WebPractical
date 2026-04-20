from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/submit', methods=['POST'])
def submit():
    name = request.form['name']
    email = request.form['email']
    feedback = request.form['feedback']
    rating = request.form['rating']

    return f"""
    <h2>Feedback Submitted Successfully</h2>
    <p><b>Name:</b> {name}</p>
    <p><b>Email:</b> {email}</p>
    <p><b>Rating:</b> {rating}</p>
    <p><b>Feedback:</b> {feedback}</p>
    <br>
    <a href="/">Go Back</a>
    """

if __name__ == '__main__':
    app.run(debug=True)