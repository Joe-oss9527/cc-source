var Kx1 = E((J93, ZEB) => {
    var je6 = new TextEncoder,
        ye6 = new TextDecoder("utf-8", {
            ignoreBOM: !0
        });

    function ke6(A) {
        return je6.encode(A)
    }

    function _e6(A) {
        return ye6.decode(A)
    }
    ZEB.exports = {
        utf8Encode: ke6,
        utf8DecodeWithoutBOM: _e6
    }
});