var SL0 = E((dL3, QkB) => {
    var BkB = TL0();
    QkB.exports = PL0;

    function PL0() {
        BkB.call(this), this.screenX = this.screenY = this.clientX = this.clientY = 0, this.ctrlKey = this.altKey = this.shiftKey = this.metaKey = !1, this.button = 0, this.buttons = 1, this.relatedTarget = null
    }
    PL0.prototype = Object.create(BkB.prototype, {
        constructor: {
            value: PL0
        },
        initMouseEvent: {
            value: function(A, B, Q, Z, D, G, F, I, Y, W, J, X, V, K, C) {
                switch (this.initEvent(A, B, Q, Z, D), this.screenX = G, this.screenY = F, this.clientX = I, this.clientY = Y, this.ctrlKey = W, this.altKey = J, this.shiftKey = X, this.metaKey = V, this.button = K, K) {
                    case 0:
                        this.buttons = 1;
                        break;
                    case 1:
                        this.buttons = 4;
                        break;
                    case 2:
                        this.buttons = 2;
                        break;
                    default:
                        this.buttons = 0;
                        break
                }
                this.relatedTarget = C
            }
        },
        getModifierState: {
            value: function(A) {
                switch (A) {
                    case "Alt":
                        return this.altKey;
                    case "Control":
                        return this.ctrlKey;
                    case "Shift":
                        return this.shiftKey;
                    case "Meta":
                        return this.metaKey;
                    default:
                        return !1
                }
            }
        }
    })
});