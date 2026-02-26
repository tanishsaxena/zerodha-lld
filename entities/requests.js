class Requests {
    #requests = [];

    addRequest(request) {
        this.#requests.push(request);
    }
}


module.exports = Requests;