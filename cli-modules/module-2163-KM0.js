var KM0 = E((KM3, $_B) => {
    $_B.exports = VM0;
    var NK8 = YW(),
        w_B = kF1();

    function VM0(A, B, Q) {
        w_B.call(this), this.nodeType = NK8.PROCESSING_INSTRUCTION_NODE, this.ownerDocument = A, this.target = B, this._data = Q
    }
    var vF1 = {
        get: function() {
            return this._data
        },
        set: function(A) {
            if (A === null || A === void 0) A = "";
            else A = String(A);
            if (this._data = A, this.rooted) this.ownerDocument.mutateValue(this)
        }
    };
    VM0.prototype = Object.create(w_B.prototype, {
        nodeName: {
            get: function() {
                return this.target
            }
        },
        nodeValue: vF1,
        textContent: vF1,
        innerText: vF1,
        data: {
            get: vF1.get,
            set: function(A) {
                vF1.set.call(this, A === null ? "" : String(A))
            }
        },
        clone: {
            value: function A() {
                return new VM0(this.ownerDocument, this.target, this._data)
            }
        },
        isEqual: {
            value: function A(B) {
                return this.target === B.target && this._data === B._data
            }
        }
    })
});