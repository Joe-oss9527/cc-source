var WM0 = E((XM3, H_B) => {
    H_B.exports = YM0;
    var UK8 = YW(),
        C_B = kF1();

    function YM0(A, B) {
        C_B.call(this), this.nodeType = UK8.COMMENT_NODE, this.ownerDocument = A, this._data = B
    }
    var xF1 = {
        get: function() {
            return this._data
        },
        set: function(A) {
            if (A === null || A === void 0) A = "";
            else A = String(A);
            if (this._data = A, this.rooted) this.ownerDocument.mutateValue(this)
        }
    };
    YM0.prototype = Object.create(C_B.prototype, {
        nodeName: {
            value: "#comment"
        },
        nodeValue: xF1,
        textContent: xF1,
        innerText: xF1,
        data: {
            get: xF1.get,
            set: function(A) {
                xF1.set.call(this, A === null ? "" : String(A))
            }
        },
        clone: {
            value: function A() {
                return new YM0(this.ownerDocument, this._data)
            }
        }
    })
});