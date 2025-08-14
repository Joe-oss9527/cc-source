var kF1 = E((WM3, W_B) => {
    W_B.exports = wf1;
    var Y_B = GM0(),
        I_B = RD(),
        zK8 = zf1(),
        EK8 = oL0();

    function wf1() {
        Y_B.call(this)
    }
    wf1.prototype = Object.create(Y_B.prototype, {
        substringData: {
            value: function A(B, Q) {
                if (arguments.length < 2) throw new TypeError("Not enough arguments");
                if (B = B >>> 0, Q = Q >>> 0, B > this.data.length || B < 0 || Q < 0) I_B.IndexSizeError();
                return this.data.substring(B, B + Q)
            }
        },
        appendData: {
            value: function A(B) {
                if (arguments.length < 1) throw new TypeError("Not enough arguments");
                this.data += String(B)
            }
        },
        insertData: {
            value: function A(B, Q) {
                return this.replaceData(B, 0, Q)
            }
        },
        deleteData: {
            value: function A(B, Q) {
                return this.replaceData(B, Q, "")
            }
        },
        replaceData: {
            value: function A(B, Q, Z) {
                var D = this.data,
                    G = D.length;
                if (B = B >>> 0, Q = Q >>> 0, Z = String(Z), B > G || B < 0) I_B.IndexSizeError();
                if (B + Q > G) Q = G - B;
                var F = D.substring(0, B),
                    I = D.substring(B + Q);
                this.data = F + Z + I
            }
        },
        isEqual: {
            value: function A(B) {
                return this._data === B._data
            }
        },
        length: {
            get: function() {
                return this.data.length
            }
        }
    });
    Object.defineProperties(wf1.prototype, zK8);
    Object.defineProperties(wf1.prototype, EK8)
});