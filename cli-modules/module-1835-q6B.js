var q6B = E((Sn5, $6B) => {
    var OM = NM(),
        EP6 = {
            and: "and",
            or: "or",
            eor: "eor"
        };

    function UP6() {
        return this.options.removeAlpha = !0, this
    }

    function wP6(A) {
        if (OM.defined(A))
            if (OM.number(A) && OM.inRange(A, 0, 1)) this.options.ensureAlpha = A;
            else throw OM.invalidParameterError("alpha", "number between 0 and 1", A);
        else this.options.ensureAlpha = 1;
        return this
    }

    function $P6(A) {
        let B = {
            red: 0,
            green: 1,
            blue: 2,
            alpha: 3
        };
        if (Object.keys(B).includes(A)) A = B[A];
        if (OM.integer(A) && OM.inRange(A, 0, 4)) this.options.extractChannel = A;
        else throw OM.invalidParameterError("channel", "integer or one of: red, green, blue, alpha", A);
        return this
    }

    function qP6(A, B) {
        if (Array.isArray(A)) A.forEach(function(Q) {
            this.options.joinChannelIn.push(this._createInputDescriptor(Q, B))
        }, this);
        else this.options.joinChannelIn.push(this._createInputDescriptor(A, B));
        return this
    }

    function NP6(A) {
        if (OM.string(A) && OM.inArray(A, ["and", "or", "eor"])) this.options.bandBoolOp = A;
        else throw OM.invalidParameterError("boolOp", "one of: and, or, eor", A);
        return this
    }
    $6B.exports = function(A) {
        Object.assign(A.prototype, {
            removeAlpha: UP6,
            ensureAlpha: wP6,
            extractChannel: $P6,
            joinChannel: qP6,
            bandbool: NP6
        }), A.bool = EP6
    }
});