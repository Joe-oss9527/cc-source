var uM0 = E((gM3, AvB) => {
    var bC8 = mF1(),
        fC8 = jL0(),
        hC8 = axB(),
        cF1 = RD();
    AvB.exports = ff1;

    function ff1(A) {
        this.document = A || new bC8(null).createHTMLDocument(""), this.document._scripting_enabled = !0, this.document.defaultView = this, this.location = new hC8(this, this.document._address || "about:blank")
    }
    ff1.prototype = Object.create(fC8.prototype, {
        console: {
            value: console
        },
        history: {
            value: {
                back: cF1.nyi,
                forward: cF1.nyi,
                go: cF1.nyi
            }
        },
        navigator: {
            value: rxB()
        },
        window: {
            get: function() {
                return this
            }
        },
        self: {
            get: function() {
                return this
            }
        },
        frames: {
            get: function() {
                return this
            }
        },
        parent: {
            get: function() {
                return this
            }
        },
        top: {
            get: function() {
                return this
            }
        },
        length: {
            value: 0
        },
        frameElement: {
            value: null
        },
        opener: {
            value: null
        },
        onload: {
            get: function() {
                return this._getEventHandler("load")
            },
            set: function(A) {
                this._setEventHandler("load", A)
            }
        },
        getComputedStyle: {
            value: function A(B) {
                return B.style
            }
        }
    });
    cF1.expose(txB(), ff1);
    cF1.expose(gM0(), ff1)
});