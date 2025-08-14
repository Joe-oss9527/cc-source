var TL0 = E((mL3, AkB) => {
    var eyB = q01();
    AkB.exports = OL0;

    function OL0() {
        eyB.call(this), this.view = null, this.detail = 0
    }
    OL0.prototype = Object.create(eyB.prototype, {
        constructor: {
            value: OL0
        },
        initUIEvent: {
            value: function(A, B, Q, Z, D) {
                this.initEvent(A, B, Q), this.view = Z, this.detail = D
            }
        }
    })
});