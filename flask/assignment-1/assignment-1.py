from flask import Flask, jsonify

app = Flask(__name__)

def check_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True

@app.route('/prime_number/<int:number>', methods=['GET'])
def prime_number(number):
    prime = check_prime(number)
    return jsonify({"Number": number, "isPrime": prime})

if __name__ == '__main__':
    app.run(port=3000, debug=True)