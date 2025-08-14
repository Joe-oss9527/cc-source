var TwB = E((d93, OwB) => {
    function Jw0(A) {
        var B = (A / 8 | 0) + (A % 8 === 0 ? 0 : 1);
        return B
    }
    var J28 = {
        ES256: Jw0(256),
        ES384: Jw0(384),
        ES512: Jw0(521)
    };

    function X28(A) {
        var B = J28[A];
        if (B) return B;
        throw new Error('Unknown algorithm "' + A + '"')
    }
    OwB.exports = X28
});