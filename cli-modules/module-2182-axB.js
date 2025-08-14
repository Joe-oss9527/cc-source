var axB = E((bM3, nxB) => {
    var kC8 = qf1(),
        _C8 = LM0();
    nxB.exports = fM0;

    function fM0(A, B) {
        this._window = A, this._href = B
    }
    fM0.prototype = Object.create(_C8.prototype, {
        constructor: {
            value: fM0
        },
        href: {
            get: function() {
                return this._href
            },
            set: function(A) {
                this.assign(A)
            }
        },
        assign: {
            value: function(A) {
                var B = new kC8(this._href),
                    Q = B.resolve(A);
                this._href = Q
            }
        },
        replace: {
            value: function(A) {
                this.assign(A)
            }
        },
        reload: {
            value: function() {
                this.assign(this.href)
            }
        },
        toString: {
            value: function() {
                return this.href
            }
        }
    })
});