var Pf1 = E((_M3, wxB) => {
    wxB.exports = Tf1;
    var FC8 = YW(),
        UxB = GM0(),
        IC8 = zf1();

    function Tf1(A, B, Q, Z) {
        UxB.call(this), this.nodeType = FC8.DOCUMENT_TYPE_NODE, this.ownerDocument = A || null, this.name = B, this.publicId = Q || "", this.systemId = Z || ""
    }
    Tf1.prototype = Object.create(UxB.prototype, {
        nodeName: {
            get: function() {
                return this.name
            }
        },
        nodeValue: {
            get: function() {
                return null
            },
            set: function() {}
        },
        clone: {
            value: function A() {
                return new Tf1(this.ownerDocument, this.name, this.publicId, this.systemId)
            }
        },
        isEqual: {
            value: function A(B) {
                return this.name === B.name && this.publicId === B.publicId && this.systemId === B.systemId
            }
        }
    });
    Object.defineProperties(Tf1.prototype, IC8)
});