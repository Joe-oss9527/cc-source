var bkB = E((QM3, vkB) => {
    vkB.exports = xkB;
    var pV8 = YW();

    function xkB(A, B) {
        this.root = A, this.filter = B, this.lastModTime = A.lastModTime, this.done = !1, this.cache = [], this.traverse()
    }
    xkB.prototype = Object.create(Object.prototype, {
        length: {
            get: function() {
                if (this.checkcache(), !this.done) this.traverse();
                return this.cache.length
            }
        },
        item: {
            value: function(A) {
                if (this.checkcache(), !this.done && A >= this.cache.length) this.traverse();
                return this.cache[A]
            }
        },
        checkcache: {
            value: function() {
                if (this.lastModTime !== this.root.lastModTime) {
                    for (var A = this.cache.length - 1; A >= 0; A--) this[A] = void 0;
                    this.cache.length = 0, this.done = !1, this.lastModTime = this.root.lastModTime
                }
            }
        },
        traverse: {
            value: function(A) {
                if (A !== void 0) A++;
                var B;
                while ((B = this.next()) !== null)
                    if (this[this.cache.length] = B, this.cache.push(B), A && this.cache.length === A) return;
                this.done = !0
            }
        },
        next: {
            value: function() {
                var A = this.cache.length === 0 ? this.root : this.cache[this.cache.length - 1],
                    B;
                if (A.nodeType === pV8.DOCUMENT_NODE) B = A.documentElement;
                else B = A.nextElement(this.root);
                while (B) {
                    if (this.filter(B)) return B;
                    B = B.nextElement(this.root)
                }
                return null
            }
        }
    })
});