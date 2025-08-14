var il2 = E((yg5, pl2) => {
    pl2.exports = uT1;

    function uT1() {
        this._listeners = {}
    }
    uT1.prototype.on = function A(B, Q, Z) {
        return (this._listeners[B] || (this._listeners[B] = [])).push({
            fn: Q,
            ctx: Z || this
        }), this
    };
    uT1.prototype.off = function A(B, Q) {
        if (B === void 0) this._listeners = {};
        else if (Q === void 0) this._listeners[B] = [];
        else {
            var Z = this._listeners[B];
            for (var D = 0; D < Z.length;)
                if (Z[D].fn === Q) Z.splice(D, 1);
                else ++D
        }
        return this
    };
    uT1.prototype.emit = function A(B) {
        var Q = this._listeners[B];
        if (Q) {
            var Z = [],
                D = 1;
            for (; D < arguments.length;) Z.push(arguments[D++]);
            for (D = 0; D < Q.length;) Q[D].fn.apply(Q[D++].ctx, Z)
        }
        return this
    }
});