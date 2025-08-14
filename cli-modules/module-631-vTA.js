var vTA = E((z45, xTA) => {
    var tSQ = yQ1(),
        eSQ = wU1();
    class _TA extends tSQ {
        #A = null;
        #B = null;
        constructor(A, B = {}) {
            super(B);
            this.#A = A, this.#B = B
        }
        dispatch(A, B) {
            let Q = new eSQ({
                ...A,
                retryOptions: this.#B
            }, {
                dispatch: this.#A.dispatch.bind(this.#A),
                handler: B
            });
            return this.#A.dispatch(A, Q)
        }
        close() {
            return this.#A.close()
        }
        destroy() {
            return this.#A.destroy()
        }
    }
    xTA.exports = _TA
});