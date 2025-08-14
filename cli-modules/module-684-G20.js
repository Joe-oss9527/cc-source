var G20 = E((K65, VkA) => {
    function ovQ(A) {
        return A.indexOf("\x00") === -1
    }

    function tvQ(A) {
        if (A.length === 0) return !1;
        for (let B = 0; B < A.length; B++)
            if (A.charCodeAt(B) < 48 || A.charCodeAt(B) > 57) return !1;
        return !0
    }

    function evQ(A) {
        return new Promise((B) => {
            setTimeout(B, A).unref()
        })
    }
    VkA.exports = {
        isValidLastEventId: ovQ,
        isASCIINumber: tvQ,
        delay: evQ
    }
});