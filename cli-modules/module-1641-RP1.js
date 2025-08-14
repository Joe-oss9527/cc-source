var RP1 = E((Om5, wr2) => {
    wr2.exports = FM;
    var zC6 = QM();

    function FM(A) {
        if (A)
            for (var B = Object.keys(A), Q = 0; Q < B.length; ++Q) this[B[Q]] = A[B[Q]]
    }
    FM.create = function A(B) {
        return this.$type.create(B)
    };
    FM.encode = function A(B, Q) {
        return this.$type.encode(B, Q)
    };
    FM.encodeDelimited = function A(B, Q) {
        return this.$type.encodeDelimited(B, Q)
    };
    FM.decode = function A(B) {
        return this.$type.decode(B)
    };
    FM.decodeDelimited = function A(B) {
        return this.$type.decodeDelimited(B)
    };
    FM.verify = function A(B) {
        return this.$type.verify(B)
    };
    FM.fromObject = function A(B) {
        return this.$type.fromObject(B)
    };
    FM.toObject = function A(B, Q) {
        return this.$type.toObject(B, Q)
    };
    FM.prototype.toJSON = function A() {
        return this.$type.toObject(this, zC6.toJSONOptions)
    }
});