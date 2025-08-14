var XM0 = E((VM3, U_B) => {
    U_B.exports = JM0;
    var wK8 = YW(),
        $K8 = Od(),
        E_B = Jf1(),
        $f1 = P01(),
        qK8 = Hf1(),
        z_B = RD();

    function JM0(A) {
        E_B.call(this), this.nodeType = wK8.DOCUMENT_FRAGMENT_NODE, this.ownerDocument = A
    }
    JM0.prototype = Object.create(E_B.prototype, {
        nodeName: {
            value: "#document-fragment"
        },
        nodeValue: {
            get: function() {
                return null
            },
            set: function() {}
        },
        textContent: Object.getOwnPropertyDescriptor($f1.prototype, "textContent"),
        innerText: Object.getOwnPropertyDescriptor($f1.prototype, "innerText"),
        querySelector: {
            value: function(A) {
                var B = this.querySelectorAll(A);
                return B.length ? B[0] : null
            }
        },
        querySelectorAll: {
            value: function(A) {
                var B = Object.create(this);
                B.isHTML = !0, B.getElementsByTagName = $f1.prototype.getElementsByTagName, B.nextElement = Object.getOwnPropertyDescriptor($f1.prototype, "firstElementChild").get;
                var Q = qK8(A, B);
                return Q.item ? Q : new $K8(Q)
            }
        },
        clone: {
            value: function A() {
                return new JM0(this.ownerDocument)
            }
        },
        isEqual: {
            value: function A(B) {
                return !0
            }
        },
        innerHTML: {
            get: function() {
                return this.serialize()
            },
            set: z_B.nyi
        },
        outerHTML: {
            get: function() {
                return this.serialize()
            },
            set: z_B.nyi
        }
    })
});