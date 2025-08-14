var qi0 = E((Yp8, $i0) => {
    $i0.exports = TT9;

    function TT9(A) {
        var B = typeof setImmediate == "function" ? setImmediate : typeof process == "object" && typeof process.nextTick == "function" ? process.nextTick : null;
        if (B) B(A);
        else setTimeout(A, 0)
    }
});