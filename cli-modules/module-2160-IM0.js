var IM0 = E((JM3, K_B) => {
    K_B.exports = FM0;
    var J_B = RD(),
        X_B = YW(),
        V_B = kF1();

    function FM0(A, B) {
        V_B.call(this), this.nodeType = X_B.TEXT_NODE, this.ownerDocument = A, this._data = B, this._index = void 0
    }
    var _F1 = {
        get: function() {
            return this._data
        },
        set: function(A) {
            if (A === null || A === void 0) A = "";
            else A = String(A);
            if (A === this._data) return;
            if (this._data = A, this.rooted) this.ownerDocument.mutateValue(this);
            if (this.parentNode && this.parentNode._textchangehook) this.parentNode._textchangehook(this)
        }
    };
    FM0.prototype = Object.create(V_B.prototype, {
        nodeName: {
            value: "#text"
        },
        nodeValue: _F1,
        textContent: _F1,
        innerText: _F1,
        data: {
            get: _F1.get,
            set: function(A) {
                _F1.set.call(this, A === null ? "" : String(A))
            }
        },
        splitText: {
            value: function A(B) {
                if (B > this._data.length || B < 0) J_B.IndexSizeError();
                var Q = this._data.substring(B),
                    Z = this.ownerDocument.createTextNode(Q);
                this.data = this.data.substring(0, B);
                var D = this.parentNode;
                if (D !== null) D.insertBefore(Z, this.nextSibling);
                return Z
            }
        },
        wholeText: {
            get: function A() {
                var B = this.textContent;
                for (var Q = this.nextSibling; Q; Q = Q.nextSibling) {
                    if (Q.nodeType !== X_B.TEXT_NODE) break;
                    B += Q.textContent
                }
                return B
            }
        },
        replaceWholeText: {
            value: J_B.nyi
        },
        clone: {
            value: function A() {
                return new FM0(this.ownerDocument, this._data)
            }
        }
    })
});