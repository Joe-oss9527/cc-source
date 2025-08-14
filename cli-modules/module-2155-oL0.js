var oL0 = E((GM3, akB) => {
    var nkB = YW(),
        DK8 = {
            nextElementSibling: {
                get: function() {
                    if (this.parentNode) {
                        for (var A = this.nextSibling; A !== null; A = A.nextSibling)
                            if (A.nodeType === nkB.ELEMENT_NODE) return A
                    }
                    return null
                }
            },
            previousElementSibling: {
                get: function() {
                    if (this.parentNode) {
                        for (var A = this.previousSibling; A !== null; A = A.previousSibling)
                            if (A.nodeType === nkB.ELEMENT_NODE) return A
                    }
                    return null
                }
            }
        };
    akB.exports = DK8
});