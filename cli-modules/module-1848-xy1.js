var xy1 = E((Le5, p5B) => {
    var KH0 = _y1();
    p5B.exports = {
        Validation: l5B(ty6),
        MissingRef: l5B(CH0)
    };

    function ty6(A) {
        this.message = "validation failed", this.errors = A, this.ajv = this.validation = !0
    }
    CH0.message = function(A, B) {
        return "can't resolve reference " + B + " from id " + A
    };

    function CH0(A, B, Q) {
        this.message = Q || CH0.message(A, B), this.missingRef = KH0.url(A, B), this.missingSchema = KH0.normalizeId(KH0.fullPath(this.missingRef))
    }

    function l5B(A) {
        return A.prototype = Object.create(Error.prototype), A.prototype.constructor = A, A
    }
});